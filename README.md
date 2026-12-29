# luci-theme-openbridge

An [OpenBridge Design System](https://www.openbridge.no/) theme for LuCI, the OpenWrt web interface. Works with OpenWrt 24.10 and 25.12.

- Four palettes, Bright, Day, Dusk and Night, or automatic to match your device
- Sidebar menu with a filter, and a phone layout
- An icon that matches your router
- No outside requests: fonts, icons and scripts are all served by the router

![Status overview in the Day palette](docs/screenshots/overview-day.png)

| Dusk | Night |
|---|---|
| ![Network interfaces in the Dusk palette](docs/screenshots/interfaces-dusk.png) | ![Login page in the Night palette](docs/screenshots/login-night.png) |

## Install

1. In LuCI, apply or revert any unsaved changes. Installing a package can save them.
2. Download the package for your OpenWrt version from [Releases](../../releases) and copy it to the router. The same file works on every model.

   ```sh
   scp -O luci-theme-openbridge* root@192.168.1.1:/tmp/
   ```
3. Install it over SSH:

   ```sh
   # OpenWrt 25.12
   apk add --allow-untrusted /tmp/luci-theme-openbridge-*.apk

   # OpenWrt 24.10
   opkg install /tmp/luci-theme-openbridge_*.ipk
   ```
4. Choose **OpenBridge** under **System → System → Language and Style → Design**.

The packages aren't signed, which is why `apk` needs `--allow-untrusted`. Each release includes SHA-256 checksums.

To upgrade, install the newer package the same way. To remove the theme, run `apk del luci-theme-openbridge` or `opkg remove luci-theme-openbridge`.

If LuCI ever fails to load, switch back to the default theme over SSH:

```sh
uci set luci.main.mediaurlbase='/luci-static/bootstrap'
uci commit luci
```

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

To release, set the new version in `Makefile` and `web/package.json`, run `npm run build`, commit, and push a matching tag such as `v0.3.0`. CI then drafts the release.

## AI use

<a href="https://0rwx.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/ai-use/AI-X-dark.svg"><img src="docs/ai-use/AI-X-light.svg" alt="0rwx: X, AI made" width="96"></picture></a>

This project is rated **X (AI made)** on the [0rwx scale](https://0rwx.com/). The code was written with Claude Opus 5.6, GPT 6.3 Astra and Gemini 4 Neon, directed and tried out by a person but not reviewed line by line.

The packages are tested in OpenWrt 24.10 and 25.12 containers, and the theme is used on a GL.iNet GL-MT6000.

## License

The packages are [AGPL-3.0-only](LICENSE), because they bundle OpenBridge Web Components 2.1.1. The theme's own source is also available under [Apache-2.0](LICENSES/Apache-2.0.txt), and contributions are accepted under Apache-2.0. The packages can switch to Apache-2.0 around 11 May 2027, when that OpenBridge version does.

See [NOTICE](NOTICE) for third-party credits. This project is not affiliated with or endorsed by OpenWrt or OpenBridge. OpenWrt is a trademark owned by Software Freedom Conservancy ([openwrt.org](https://openwrt.org)).
