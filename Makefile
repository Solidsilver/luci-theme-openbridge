#
# Copyright (C) 2026 luci-theme-openbridge contributors
#
# This is free software, licensed under the Apache License, Version 2.0.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=OpenBridge Theme
LUCI_DESCRIPTION:=Tool-grade OpenBridge Design System theme for modern OpenWrt LuCI
LUCI_DEPENDS:=+luci-base

PKG_VERSION:=0.2.0
PKG_RELEASE:=1

PKG_LICENSE:=Apache-2.0

define Package/luci-theme-openbridge/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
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
