#!/usr/bin/env bash
# Deploy or uninstall luci-theme-openbridge directly on an OpenWrt router over SSH.
# Compatible with OpenWrt BusyBox ash and Dropbear SSH (no sftp-server or GNU flags required).

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
PKG_DIR="$(cd "$WEB_DIR/.." && pwd)"

TARGET=""
ACTIVATE=0
UNINSTALL=0
RUN_BUILD=0
SSH_PORT=""
SSH_IDENTITY=""

usage() {
	cat <<'EOF'
Usage:
  ./web/scripts/deploy-router.sh <user@host> [options]

Options:
  --activate          Set OpenBridge as the active LuCI theme (luci.main.mediaurlbase)
  --uninstall         Remove OpenBridge theme files and UCI registration (reverts to bootstrap if active)
  --build             Run `npm run build` before deploying
  -p, --port PORT     SSH port (default: 22)
  -i, --identity KEY  SSH identity file
  -h, --help          Show this help message

Examples:
  ./web/scripts/deploy-router.sh root@192.168.1.1
  ./web/scripts/deploy-router.sh root@192.168.1.1 --build --activate
  ./web/scripts/deploy-router.sh root@192.168.1.1 --uninstall
EOF
}

while [ $# -gt 0 ]; do
	case "$1" in
		--activate)
			ACTIVATE=1
			shift
			;;
		--uninstall)
			UNINSTALL=1
			shift
			;;
		--build)
			RUN_BUILD=1
			shift
			;;
		-p|--port)
			if [ $# -lt 2 ]; then
				echo "Error: $1 requires a port number" >&2
				exit 1
			fi
			SSH_PORT="$2"
			shift 2
			;;
		-i|--identity)
			if [ $# -lt 2 ]; then
				echo "Error: $1 requires a path to an SSH key" >&2
				exit 1
			fi
			SSH_IDENTITY="$2"
			shift 2
			;;
		-h|--help)
			usage
			exit 0
			;;
		-*)
			echo "Error: unknown option '$1'" >&2
			usage >&2
			exit 1
			;;
		*)
			if [ -n "$TARGET" ]; then
				echo "Error: unexpected argument '$1'" >&2
				usage >&2
				exit 1
			fi
			TARGET="$1"
			shift
			;;
	esac
done

if [ -z "$TARGET" ]; then
	echo "Error: missing router SSH target (e.g. root@192.168.1.1)" >&2
	usage >&2
	exit 1
fi

if [ "$UNINSTALL" = 1 ] && [ "$ACTIVATE" = 1 ]; then
	echo "Error: --uninstall and --activate cannot be used together" >&2
	exit 1
fi

SSH_OPTS=()
if [ -n "$SSH_PORT" ]; then
	SSH_OPTS+=(-p "$SSH_PORT")
fi
if [ -n "$SSH_IDENTITY" ]; then
	SSH_OPTS+=(-i "$SSH_IDENTITY")
fi

if [ "$UNINSTALL" = 1 ]; then
	echo "Uninstalling luci-theme-openbridge from $TARGET..."
	# BusyBox-compatible POSIX sh on remote OpenWrt router
	ssh ${SSH_OPTS[@]+"${SSH_OPTS[@]}"} "$TARGET" 'sh -s' <<'EOF'
set -e
current_theme="$(uci -q get luci.main.mediaurlbase || true)"
if [ "$current_theme" = "/luci-static/openbridge" ]; then
	uci set luci.main.mediaurlbase='/luci-static/bootstrap'
	echo "Reverted active LuCI theme to /luci-static/bootstrap"
fi
uci -q delete luci.themes.OpenBridge || true
uci commit luci

rm -rf /usr/share/ucode/luci/template/themes/openbridge
rm -rf /www/luci-static/openbridge
rm -f /www/luci-static/resources/menu-openbridge.js
rm -f /tmp/luci-indexcache*
rm -rf /tmp/luci-modulecache/

echo "Uninstalled luci-theme-openbridge and cleared LuCI caches."
EOF
	exit 0
fi

if [ "$RUN_BUILD" = 1 ]; then
	echo "Building production theme assets..."
	(cd "$WEB_DIR" && npm run build)
fi

TPL_SRC="$PKG_DIR/ucode/template/themes/openbridge"
STATIC_SRC="$PKG_DIR/htdocs/luci-static/openbridge"
MENU_SRC="$PKG_DIR/htdocs/luci-static/resources/menu-openbridge.js"

REQUIRED_FILES=(
	"$TPL_SRC/header.ut"
	"$TPL_SRC/footer.ut"
	"$TPL_SRC/sysauth.ut"
	"$TPL_SRC/device-icon.ut"
	"$STATIC_SRC/cascade.css"
	"$STATIC_SRC/openbridge-shell.js"
	"$MENU_SRC"
)

missing=0
for f in "${REQUIRED_FILES[@]}"; do
	if [ ! -f "$f" ]; then
		echo "Missing required file: $f" >&2
		missing=1
	fi
done

if [ "$missing" = 1 ]; then
	echo "Error: built theme assets are missing. Run 'npm run build' in web/ first or pass --build." >&2
	exit 1
fi

STAGE_DIR="$(mktemp -d)"
cleanup() {
	rm -rf "$STAGE_DIR"
}
trap cleanup EXIT

mkdir -p \
	"$STAGE_DIR/usr/share/ucode/luci/template/themes/openbridge" \
	"$STAGE_DIR/www/luci-static/openbridge" \
	"$STAGE_DIR/www/luci-static/resources"

cp "$TPL_SRC"/*.ut "$STAGE_DIR/usr/share/ucode/luci/template/themes/openbridge/"
cp -R "$STATIC_SRC"/. "$STAGE_DIR/www/luci-static/openbridge/"
cp "$MENU_SRC" "$STAGE_DIR/www/luci-static/resources/menu-openbridge.js"

# Normalize permissions before packing for OpenWrt
find "$STAGE_DIR" -type d -exec chmod 755 {} +
find "$STAGE_DIR" -type f -exec chmod 644 {} +

echo "Deploying luci-theme-openbridge to $TARGET..."

# Stream a clean POSIX ustar archive over a single SSH session (works with Dropbear without sftp-server)
REMOTE_CMD="set -e
rm -rf /www/luci-static/openbridge
mkdir -p /usr/share/ucode/luci/template/themes/openbridge /www/luci-static/openbridge /www/luci-static/resources
tar -C / -xf -
uci set luci.themes.OpenBridge='/luci-static/openbridge'"

if [ "$ACTIVATE" = 1 ]; then
	REMOTE_CMD="$REMOTE_CMD
uci set luci.main.mediaurlbase='/luci-static/openbridge'"
fi

REMOTE_CMD="$REMOTE_CMD
uci commit luci
rm -f /tmp/luci-indexcache*
rm -rf /tmp/luci-modulecache/"

COPYFILE_DISABLE=1 tar --format=ustar -cf - -C "$STAGE_DIR" . \
	| ssh ${SSH_OPTS[@]+"${SSH_OPTS[@]}"} "$TARGET" "$REMOTE_CMD"

echo "Deployed luci-theme-openbridge to $TARGET."
if [ "$ACTIVATE" = 1 ]; then
	echo "Activated OpenBridge theme (luci.main.mediaurlbase=/luci-static/openbridge)."
	echo "Reload LuCI in your browser to see the new theme."
else
	echo "Registered OpenBridge in System -> System -> Language and Style."
	echo "Tip: re-run with --activate to switch immediately."
fi
