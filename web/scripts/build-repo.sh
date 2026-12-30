#!/usr/bin/env bash
# Build the signed package repository that is served from GitHub Pages.
#
#   ./web/scripts/build-repo.sh <packages-dir> <output-dir>
#
# <packages-dir> holds one .apk and one .ipk. The private keys come from
# APK_PRIVATE_KEY and USIGN_PRIVATE_KEY (file contents). The result is checked
# against the public keys in keys/ (or KEYS_DIR), which routers install.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
KEYS="${KEYS_DIR:-$ROOT/keys}"
PACKAGES="$1"
OUT="$2"
: "${APK_PRIVATE_KEY:?}" "${USIGN_PRIVATE_KEY:?}"
export APK_PRIVATE_KEY USIGN_PRIVATE_KEY

RUN=(docker run --rm -i)
if command -v podman >/dev/null; then
	RUN=(podman run --rm -i --image-volume=ignore)
	if ! podman info >/dev/null 2>&1 && command -v docker >/dev/null; then
		CONTAINER_HOST="$(docker context inspect --format '{{.Endpoints.docker.Host}}')"
		export CONTAINER_HOST
	fi
fi

stage="$(mktemp -d)"
trap 'rm -r "$stage"' EXIT
mkdir "$stage/apk" "$stage/ipk"
cp "$PACKAGES"/luci-theme-openbridge-*.apk "$stage/apk/"
cp "$PACKAGES"/luci-theme-openbridge_*.ipk "$stage/ipk/"
cp "$KEYS/openbridge.pem" "$KEYS/openbridge.pub" "$stage/"

mkdir -p "$OUT"
COPYFILE_DISABLE=1 tar -C "$stage" -cf - . |
	"${RUN[@]}" --platform linux/amd64 -e APK_PRIVATE_KEY -e USIGN_PRIVATE_KEY \
		docker.io/openwrt/sdk:x86-64-25.12.7 bash -c '
			set -euo pipefail
			exec 3>&1 >&2
			umask 077
			bin="$PWD/staging_dir/host/bin"
			index="$PWD/scripts/ipkg-make-index.sh"
			mkdir /tmp/secret /tmp/trusted /tmp/site
			printf "%s\n" "$APK_PRIVATE_KEY" > /tmp/secret/apk.pem
			printf "%s\n" "$USIGN_PRIVATE_KEY" > /tmp/secret/usign
			tar -C /tmp/site -xf -
			cp /tmp/site/openbridge.pem /tmp/trusted/

			cd /tmp/site/apk
			"$bin/apk" mkndx --allow-untrusted --sign /tmp/secret/apk.pem --output packages.adb ./*.apk
			"$bin/apk" verify --keys-dir /tmp/trusted packages.adb

			cd /tmp/site/ipk
			MKHASH="$bin/mkhash" "$index" . > Packages
			# usign gets SHA-512 wrong at these lengths; OpenWrt pads its indexes too
			case "$(((64 + $(stat -c %s Packages)) % 128))" in
				110 | 111) printf "\n\n" >> Packages ;;
			esac
			gzip -9nk Packages
			"$bin/usign" -S -m Packages -s /tmp/secret/usign
			"$bin/usign" -V -m Packages -p ../openbridge.pub

			chmod -R a+rX /tmp/site
			tar -C /tmp/site -cf - . >&3
		' | tar -C "$OUT" -xf -
cat > "$OUT/index.html" <<'HTML'
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>luci-theme-openbridge packages</title>
<p>Package repository for <a href="https://github.com/Solidsilver/luci-theme-openbridge#install">luci-theme-openbridge</a>.
HTML
find "$OUT" -type f | sort
