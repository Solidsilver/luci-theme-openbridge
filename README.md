<div align="center">

<img src="docs/icon.svg" width="64" height="64" alt="">

# luci-theme-openbridge

An [OpenBridge Design System](https://www.openbridge.no/) theme for LuCI, the OpenWrt web interface.

[![Release](https://img.shields.io/github/v/release/Solidsilver/luci-theme-openbridge)](https://github.com/Solidsilver/luci-theme-openbridge/releases/latest) [![Build](https://img.shields.io/github/actions/workflow/status/Solidsilver/luci-theme-openbridge/build.yml?branch=main&label=build)](https://github.com/Solidsilver/luci-theme-openbridge/actions/workflows/build.yml) ![OpenWrt 24.10 and 25.12](https://img.shields.io/badge/OpenWrt-24.10%20%7C%2025.12-blue) [![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)

[Install](#install) · [Troubleshooting](#troubleshooting) · [Development](#development) · [AI use](#ai-use) · [Changelog](CHANGELOG.md)

</div>

- Four palettes, Bright, Day, Dusk and Night, or automatic to match your device
- Sidebar menu with a filter that collapses to icons, and a phone layout
- An icon that matches your router
- Realtime graphs and warnings styled to match OpenBridge
- No outside requests: fonts, icons and scripts are all served by the router

![Status overview in the Day palette](docs/screenshots/overview-day.png)

| Dusk | Night |
|---|---|
| ![Network interfaces in the Dusk palette](docs/screenshots/interfaces-dusk.png) | ![Login page in the Night palette](docs/screenshots/login-night.png) |

[More screenshots](docs/screenshots/README.md), including phones and the collapsed sidebar

## Install

First, apply or revert any unsaved changes in LuCI, because installing a package can save them. Then run the commands for your OpenWrt version on the router, over SSH. They add this project's signed package repository, so updates come through the package manager. The same package works on every model.

<details open>
<summary><strong>OpenWrt 25.12</strong></summary>

```sh
wget -O /etc/apk/keys/openbridge.pem https://solidsilver.github.io/luci-theme-openbridge/openbridge.pem
echo https://solidsilver.github.io/luci-theme-openbridge/apk/packages.adb > /etc/apk/repositories.d/openbridge.list
printf '%s\n' /etc/apk/keys/openbridge.pem /etc/apk/repositories.d/openbridge.list >> /etc/sysupgrade.conf
apk update
apk add luci-theme-openbridge
```

The `printf` line keeps the repository through firmware upgrades.

To upgrade: `apk update && apk add --upgrade luci-theme-openbridge`

To remove: `apk del luci-theme-openbridge`

</details>

<details>
<summary><strong>OpenWrt 24.10</strong></summary>

```sh
wget -O /tmp/openbridge.pub https://solidsilver.github.io/luci-theme-openbridge/openbridge.pub
opkg-key add /tmp/openbridge.pub
echo 'src/gz openbridge https://solidsilver.github.io/luci-theme-openbridge/ipk' >> /etc/opkg/customfeeds.conf
opkg update
opkg install luci-theme-openbridge
```

To upgrade: `opkg update && opkg upgrade luci-theme-openbridge`

To remove: `opkg remove luci-theme-openbridge`

</details>

Then choose **OpenBridge** under **System → System → Language and Style → Design**.

The package files and their SHA-256 checksums are also attached to each [release](https://github.com/Solidsilver/luci-theme-openbridge/releases).

## Troubleshooting

**A page looks wrong after an upgrade.** Reload it with Ctrl+Shift+R (Cmd+Shift+R on a Mac).

**LuCI doesn't load.** Switch back to the default theme over SSH:

```sh
uci set luci.main.mediaurlbase='/luci-static/bootstrap'
uci commit luci
```

If a page works in Bootstrap but not in OpenBridge, please [report it](https://github.com/Solidsilver/luci-theme-openbridge/issues/new/choose).

## Development

The styles and scripts are in `web/src/`, and the page templates are in `ucode/`. `htdocs/` is generated, so don't edit it by hand.

```sh
cd web
npm ci
npm run dev      # preview at http://localhost:5173/preview/, no router needed
npm run build    # regenerate htdocs/
```

To try a build on a router, or to build the packages (needs Docker or Podman):

```sh
./web/scripts/deploy-router.sh root@192.168.1.1 --build --activate
./web/scripts/build-package.sh    # writes to dist/
```

To add an icon match for your router, add its board name to a rule in [`device-icon.ut`](ucode/template/themes/openbridge/device-icon.ut). `ubus call system board` shows the name.

To release, add it to `CHANGELOG.md`, set the new version in `Makefile` and `web/package.json`, run `npm run build`, commit, and push a matching tag such as `v0.3.0`. CI then drafts the release, and publishing it updates the package repository.

## AI use

<a href="https://0rwx.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/ai-use/AI-X-dark.svg"><img src="docs/ai-use/AI-X-light.svg" alt="0rwx: X, AI made" width="96"></picture></a>

This project is rated **X (AI made)** on the [0rwx scale](https://0rwx.com/). The code was written with Claude Opus 5.6, GPT 6.3 Astra and Gemini 4 Neon, directed and tried out by a person but not reviewed line by line.

The packages are tested in OpenWrt 24.10 and 25.12 containers, and the theme is used on a GL.iNet GL-MT6000.

## License

The packages are [AGPL-3.0-only](LICENSE), because they bundle OpenBridge Web Components 2.1.1. The theme's own source is also available under [Apache-2.0](LICENSES/Apache-2.0.txt), and contributions are accepted under Apache-2.0. The packages can switch to Apache-2.0 around 11 May 2027, when that OpenBridge version does.

See [NOTICE](NOTICE) for third-party credits. This project is not affiliated with or endorsed by OpenWrt or OpenBridge. OpenWrt is a trademark owned by Software Freedom Conservancy ([openwrt.org](https://openwrt.org)).
