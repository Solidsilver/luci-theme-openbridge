#
# Copyright (C) 2026 luci-theme-openbridge contributors
#
# This is free software. The package is AGPL-3.0-only because it bundles
# OpenBridge Web Components; the theme's own source is Apache-2.0. See NOTICE.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=OpenBridge Theme
LUCI_DESCRIPTION:=Tool-grade OpenBridge Design System theme for modern OpenWrt LuCI
LUCI_DEPENDS:=+luci-base

PKG_VERSION:=0.4.0
PKG_RELEASE:=1

PKG_LICENSE:=AGPL-3.0-only
PKG_LICENSE_FILES:=htdocs/luci-static/openbridge/licenses/LICENSE

define Package/luci-theme-openbridge/postrm
#!/bin/sh
# opkg also runs this when upgrading; keep the active theme then
[ -n "$${IPKG_INSTROOT}" ] || [ "$${PKG_UPGRADE}" = 1 ] || {
	if [ "$$(uci -q get luci.main.mediaurlbase)" = "/luci-static/openbridge" ]; then
		uci set luci.main.mediaurlbase='/luci-static/bootstrap'
	fi
	uci -q delete luci.themes.OpenBridge
	uci commit luci
}
endef

# htdocs/ is already minified by Vite. csstidy and jsmin predate the modern
# CSS functions and JS template literals used here and could corrupt them.
LUCI_MINIFY_CSS:=0
LUCI_MINIFY_JS:=0

include ../../luci.mk

# call BuildPackage - OpenWrt buildroot signature
