#!/usr/bin/env bash
# Build installable packages with the official OpenWrt SDK images.
#
#   ./web/scripts/build-package.sh [release...]     default: 24.10.8 25.12.7
#
# 24.10 releases produce .ipk, 25.12 and later .apk. Output goes to dist/.
# Requires Docker or Podman. Run `npm run build` in web/ first: htdocs/ is packaged as is.

set -euo pipefail

PKG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
RELEASES=("${@:-24.10.8}")
[ $# -gt 0 ] || RELEASES+=(25.12.7)

mkdir -p "$PKG_DIR/dist"

# The SDK image declares its 2 GB /builder as a volume, which gets copied on
# every start. Podman can skip that; with plain Docker, allow for the space.
RUN=(docker run --rm -i)
if command -v podman >/dev/null; then
	RUN=(podman run --rm -i --image-volume=ignore)
	if ! podman info >/dev/null 2>&1 && command -v docker >/dev/null; then
		# Podman machine reachable only through its Docker-compatible socket
		CONTAINER_HOST="$(docker context inspect --format '{{.Endpoints.docker.Host}}')"
		export CONTAINER_HOST
	fi
fi

build() {
	# Only the package itself goes in, not web/ or its node_modules.
	#
	# The theme compiles nothing, so instead of cloning the base and luci feeds
	# (~1.6 GB) this fetches the one file it needs from them: luci.mk, at the
	# commit the SDK pins. The build dependencies luci.mk declares (Lua and
	# translation tools) are then reported as missing, which is harmless here.
	# COPYFILE_DISABLE keeps macOS tar from adding ._* files, which would be
	# installed, and in uci-defaults even executed, on the router.
	#
	# Packages come back as a tar stream on stdout (the log goes to stderr), as
	# the container's user often may not write to a mounted dist/, e.g. in CI.
	COPYFILE_DISABLE=1 tar -C "$PKG_DIR" -cf - Makefile htdocs root ucode |
		"${RUN[@]}" --platform linux/amd64 \
			"docker.io/openwrt/sdk:x86-64-$1" sh -c '
				set -e
				exec 3>&1 >&2
				mkdir -p package/luci/themes/luci-theme-openbridge
				tar -C package/luci/themes/luci-theme-openbridge -xf -
				commit="$(sed -n "s/^src-git luci .*^//p" feeds.conf.default)"
				wget -qO package/luci/luci.mk \
					"https://raw.githubusercontent.com/openwrt/luci/$commit/luci.mk"
				make defconfig
				make package/luci-theme-openbridge/compile V=s
				mkdir /tmp/out
				find bin -name "luci-theme-openbridge[-_]*" -exec cp {} /tmp/out/ \;
				tar -C /tmp/out -cf - . >&3
			' | tar -C "$PKG_DIR/dist" -xf -
}

pids=()
for release in "${RELEASES[@]}"; do
	log="$PKG_DIR/dist/build-$release.log"
	echo "Building for OpenWrt $release (log: $log)"
	build "$release" >"$log" 2>&1 &
	pids+=("$!")
done

failed=0
for i in "${!pids[@]}"; do
	if ! wait "${pids[$i]}"; then
		echo "Error: build for ${RELEASES[$i]} failed; see its log" >&2
		failed=1
	fi
done

ls -l "$PKG_DIR/dist"
exit "$failed"
