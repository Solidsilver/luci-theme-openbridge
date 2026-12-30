/**
 * Authentic LuCI 24.10 / 26.x DOM views for the local OpenBridge theme preview harness.
 * Matches real LuCI markup classes from cascade.css & core luci-mod-* views.
 */

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  if (attrs && typeof attrs === 'object') {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v === true) node.setAttribute(k, '');
      else node.setAttribute(k, String(v));
    }
  }
  const list = Array.isArray(children) ? children : [children];
  for (const child of list) {
    if (child === null || child === undefined || child === false) continue;
    if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(document.createTextNode(String(child)));
    } else if (child instanceof Node) {
      node.appendChild(child);
    }
  }
  return node;
}

function svgIcon(svgMarkup, size = 20) {
  const span = document.createElement('span');
  span.style.display = 'inline-flex';
  span.style.alignItems = 'center';
  span.style.justifyContent = 'center';
  span.style.width = `${size}px`;
  span.style.height = `${size}px`;
  span.style.flexShrink = '0';
  span.innerHTML = svgMarkup;
  return span;
}

const ICONS = {
  ethernet: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 18v2h10v-2M7 9v3M10.3 9v3M13.7 9v3M17 9v3"/></svg>',
  bridge: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18M4 16V9a8 8 0 0 1 16 0v7M9 16v-4M15 16v-4"/></svg>',
  vpn: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z"/><path d="M9.5 12.2l1.8 1.8 3.6-3.8"/></svg>',
  wifiHigh: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 8.5a14.5 14.5 0 0 1 20 0"/><path d="M5.5 12a9.8 9.8 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
  wifiMed: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 8.5a14.5 14.5 0 0 1 20 0" opacity="0.28"/><path d="M5.5 12a9.8 9.8 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg>',
};

function makeProgressBar(label, percent) {
  return el('div', { class: 'cbi-progressbar', title: label }, [
    el('div', { style: { width: `${percent}%` } }),
  ]);
}

function makeZoneBadge(name, rgb, ifaces = []) {
  const parts = [el('strong', {}, [name])];
  for (const iface of ifaces) {
    parts.push(el('span', { class: 'ifacebadge' }, [iface]));
  }
  return el('span', {
    class: 'zonebadge',
    style: `--zone-color-rgb:${rgb};background-color:rgb(${rgb})`,
  }, parts);
}

function makePageActions(ctx) {
  return el('div', { class: 'cbi-page-actions' }, [
    el('button', {
      type: 'button',
      class: 'btn cbi-button cbi-button-apply important',
      onClick: () => ctx.openUciModal(),
    }, ['Save & Apply']),
    ' ',
    el('button', {
      type: 'button',
      class: 'btn cbi-button cbi-button-save',
      onClick: () => ctx.notify('Configuration saved to staging (3 unsaved changes).', 'info'),
    }, ['Save']),
    ' ',
    el('button', {
      type: 'button',
      class: 'btn cbi-button cbi-button-reset',
      onClick: () => ctx.notify('Form fields reset to last saved UCI values.', 'notice'),
    }, ['Reset']),
  ]);
}

/* ============================================================================
 * 1. STATUS -> OVERVIEW
 * ========================================================================== */
function renderStatusOverview(ctx) {
  const frag = document.createDocumentFragment();
  const nowStr = new Date().toUTCString().replace('GMT', 'UTC');

  frag.appendChild(el('h2', { name: 'content' }, ['Status']));

  // System section
  const sysRows = [
    ['Hostname', 'GL-MT6000'],
    ['Model', 'GL.iNet GL-MT6000'],
    ['Architecture', 'ARMv8 Processor rev 4'],
    ['Target Platform', 'mediatek/filogic'],
    ['Firmware Version', 'OpenWrt 25.12.7 r33553-be3d18fc70 / LuCI openwrt-25.12 branch 26.328.42100~a4e91c0'],
    ['Kernel Version', '6.12.122'],
    ['Local Time', nowStr],
    ['Uptime', '14d 7h 42m 18s'],
    ['Load Average', '0.18, 0.24, 0.21'],
  ];

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['System']),
    el('div', { class: 'table' }, sysRows.map(([k, v]) =>
      el('div', { class: 'tr' }, [
        el('div', { class: 'td left', width: '33%' }, [k]),
        el('div', { class: 'td left' }, [v]),
      ])
    )),
  ]));

  // Memory section
  const memRows = [
    ['Total Available', '681.75 MiB / 994.20 MiB (68%)', 68.6],
    ['Used', '248.10 MiB / 994.20 MiB (25%)', 25.0],
    ['Buffered', '64.35 MiB / 994.20 MiB (6%)', 6.5],
    ['Cached', '192.80 MiB / 994.20 MiB (19%)', 19.4],
  ];

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Memory']),
    el('div', { class: 'table' }, memRows.map(([k, title, pct]) =>
      el('div', { class: 'tr' }, [
        el('div', { class: 'td left', width: '33%' }, [k]),
        el('div', { class: 'td left' }, [makeProgressBar(title, pct)]),
      ])
    )),
  ]));

  // Storage section
  const storageRows = [
    ['Disk space', '1.14 GiB / 7.28 GiB (16%)', 15.7],
    ['Temp space', '14.20 MiB / 497.10 MiB (3%)', 2.9],
  ];

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Storage']),
    el('div', { class: 'table' }, storageRows.map(([k, title, pct]) =>
      el('div', { class: 'tr' }, [
        el('div', { class: 'td left', width: '33%' }, [k]),
        el('div', { class: 'td left' }, [makeProgressBar(title, pct)]),
      ])
    )),
  ]));

  // Network ifacebox cards
  function makeStatusCard(title, rgb, badgeText, details, iconSvg) {
    return el('div', { class: 'ifacebox' }, [
      el('div', {
        class: 'ifacebox-head center',
        style: `--zone-color-rgb:${rgb};background-color:rgb(${rgb})`,
      }, [el('strong', {}, [title])]),
      el('div', { class: 'ifacebox-body left' }, [
        el('div', {}, [
          el('span', { class: 'ifacebadge large' }, [
            svgIcon(iconSvg, 18),
            el('span', {}, [badgeText]),
          ]),
        ]),
        el('span', {}, details.flatMap(([k, v]) => [
          el('strong', {}, [`${k}: `]),
          v,
          el('br'),
        ])),
      ]),
    ]);
  }

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Network']),
    el('div', { class: 'network-status-table' }, [
      makeStatusCard('IPv4 Upstream', '240, 144, 144', 'wan · eth1 (2.5G)', [
        ['Protocol', 'DHCP client'],
        ['Address', '203.0.113.42/24'],
        ['Gateway', '203.0.113.1'],
        ['DNS 1', '1.1.1.1'],
        ['DNS 2', '9.9.9.9'],
        ['Connected', '14d 7h 41m 52s'],
      ], ICONS.ethernet),
      makeStatusCard('IPv6 Upstream', '240, 144, 144', 'wan6 · eth1', [
        ['Protocol', 'DHCPv6 client'],
        ['Prefix Delegated', '2001:db8:4a10::/56'],
        ['Address', '2001:db8:4a10::1/64'],
        ['Gateway', 'fe80::1%eth1'],
        ['Connected', '14d 7h 41m 50s'],
      ], ICONS.ethernet),
      makeStatusCard('WireGuard VPN', '144, 200, 240', 'wg0 · 51820/udp', [
        ['Protocol', 'WireGuard VPN'],
        ['Address', '10.66.0.1/24'],
        ['Active Peers', '3 / 4 connected'],
        ['Latest Handshake', '18s ago'],
        ['Transfer', '4.82 GiB RX / 1.91 GiB TX'],
      ], ICONS.vpn),
    ]),
  ]));

  // Active DHCP Leases
  const leases = [
    ['macbook-pro.lan', '192.168.1.104', 'A4:83:E7:21:9C:4B', '11h 42m 10s'],
    ['synology-nas.lan', '192.168.1.20', '00:11:32:B8:4F:10', 'static'],
    ['home-assistant.lan', '192.168.1.30', 'DC:A6:32:7E:09:22', 'static'],
    ['apple-tv.lan', '192.168.1.118', 'F0:B3:EC:55:1A:89', '09h 18m 44s'],
    ['pixel-9.lan', '192.168.1.142', '6C:4A:85:D1:33:E0', '07h 51m 05s'],
  ];

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Active DHCP Leases']),
    el('div', { class: 'table lases' }, [
      el('div', { class: 'tr table-titles' }, [
        el('div', { class: 'th' }, ['Hostname']),
        el('div', { class: 'th' }, ['IPv4 address']),
        el('div', { class: 'th' }, ['MAC address']),
        el('div', { class: 'th' }, ['Lease time remaining']),
      ]),
      ...leases.map(([host, ip, mac, rem], i) =>
        el('div', { class: `tr cbi-rowstyle-${(i % 2) + 1}` }, [
          el('div', { class: 'td', 'data-title': 'Hostname' }, [host]),
          el('div', { class: 'td', 'data-title': 'IPv4 address' }, [ip]),
          el('div', { class: 'td', 'data-title': 'MAC address' }, [el('code', {}, [mac])]),
          el('div', { class: 'td', 'data-title': 'Lease time remaining' }, [rem]),
        ])
      ),
    ]),
  ]));

  // Associated Wireless Stations
  const stations = [
    ['OpenWrt-5G', 'phy1-ap0 · 5 GHz (Ch 36)', 'macbook-pro.lan (192.168.1.104)', 'A4:83:E7:21:9C:4B', '-49 dBm / -95 dBm', '1201.0 Mbit/s, 80 MHz, HE-MCS 11', '1201.0 Mbit/s, 80 MHz, HE-MCS 11', true],
    ['OpenWrt-5G', 'phy1-ap0 · 5 GHz (Ch 36)', 'pixel-9.lan (192.168.1.142)', '6C:4A:85:D1:33:E0', '-56 dBm / -95 dBm', '960.8 Mbit/s, 80 MHz, HE-MCS 9', '864.7 Mbit/s, 80 MHz, HE-MCS 8', true],
    ['OpenWrt-5G', 'phy1-ap0 · 5 GHz (Ch 36)', 'apple-tv.lan (192.168.1.118)', 'F0:B3:EC:55:1A:89', '-61 dBm / -95 dBm', '720.6 Mbit/s, 80 MHz, HE-MCS 7', '648.5 Mbit/s, 80 MHz, HE-MCS 7', true],
    ['OpenWrt-IoT', 'phy0-ap1 · 2.4 GHz (Ch 6)', 'thermostat.iot (192.168.20.14)', '3C:61:05:19:AB:72', '-69 dBm / -94 dBm', '72.2 Mbit/s, 20 MHz, MCS 7', '65.0 Mbit/s, 20 MHz, MCS 7', false],
  ];

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Associated Stations']),
    el('div', { class: 'table assoclist' }, [
      el('div', { class: 'tr table-titles' }, [
        el('div', { class: 'th' }, ['Network']),
        el('div', { class: 'th' }, ['Host']),
        el('div', { class: 'th' }, ['Signal / Noise']),
        el('div', { class: 'th' }, ['RX Rate']),
        el('div', { class: 'th' }, ['TX Rate']),
        el('div', { class: 'th right' }, ['Disconnect']),
      ]),
      ...stations.map(([ssid, dev, host, mac, sig, rx, tx, strong], i) =>
        el('div', { class: `tr cbi-rowstyle-${(i % 2) + 1}` }, [
          el('div', { class: 'td', 'data-title': 'Network' }, [
            el('span', { class: 'ifacebadge' }, [
              svgIcon(strong ? ICONS.wifiHigh : ICONS.wifiMed, 18),
              el('strong', {}, [ssid]),
              el('small', {}, [dev]),
            ]),
          ]),
          el('div', { class: 'td', 'data-title': 'Host' }, [
            host, el('br'), el('code', {}, [mac]),
          ]),
          el('div', { class: 'td', 'data-title': 'Signal / Noise' }, [sig]),
          el('div', { class: 'td', 'data-title': 'RX Rate' }, [rx]),
          el('div', { class: 'td', 'data-title': 'TX Rate' }, [tx]),
          el('div', { class: 'td right', 'data-title': 'Disconnect' }, [
            el('button', {
              type: 'button',
              class: 'btn cbi-button cbi-button-remove',
              onClick: () => ctx.notify(`Deauthenticated ${mac} from ${ssid}.`, 'warning'),
            }, ['Disconnect']),
          ]),
        ])
      ),
    ]),
  ]));

  // Realtime Traffic SVG graph preview
  const svgGraph = document.createElement('div');
  svgGraph.setAttribute('style', 'width:100%;height:220px;position:relative;border:1px solid var(--border-color-medium, #888);border-radius:4px;overflow:hidden;');
  svgGraph.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 220" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
      <line x1="0" y1="55" x2="900" y2="55" style="stroke:#888;stroke-width:1;stroke-opacity:0.25" />
      <line x1="0" y1="110" x2="900" y2="110" style="stroke:#888;stroke-width:1;stroke-opacity:0.25" />
      <line x1="0" y1="165" x2="900" y2="165" style="stroke:#888;stroke-width:1;stroke-opacity:0.25" />
      <polyline fill="rgba(45, 130, 215, 0.22)" stroke="#2d82d7" stroke-width="2"
        points="0,220 0,168 45,152 90,160 135,134 180,126 225,142 270,95 315,72 360,84 405,64 450,76 495,112 540,98 585,82 630,54 675,68 720,92 765,84 810,74 855,88 900,78 900,220" />
      <polyline fill="rgba(46, 160, 96, 0.20)" stroke="#2ea060" stroke-width="2"
        points="0,220 0,202 45,196 90,198 135,190 180,188 225,194 270,180 315,172 360,178 405,168 450,174 495,184 540,179 585,174 630,166 675,172 720,182 765,176 810,174 855,180 900,175 900,220" />
      <text x="12" y="20" fill="currentColor" font-size="11" font-family="monospace" opacity="0.8">1.0 Gbit/s</text>
      <text x="12" y="72" fill="currentColor" font-size="11" font-family="monospace" opacity="0.65">750 Mbit/s</text>
      <text x="12" y="126" fill="currentColor" font-size="11" font-family="monospace" opacity="0.65">500 Mbit/s</text>
      <text x="12" y="180" fill="currentColor" font-size="11" font-family="monospace" opacity="0.65">250 Mbit/s</text>
    </svg>
  `;

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Realtime Traffic (eth1 · 2.5G WAN)']),
    svgGraph,
    el('div', { class: 'table', style: { marginTop: '8px' } }, [
      el('div', { class: 'tr' }, [
        el('div', { class: 'td left' }, [el('strong', { style: { color: '#2d82d7' } }, ['Inbound (RX):']), ' 412.8 Mbit/s']),
        el('div', { class: 'td left' }, [el('strong', {}, ['Average:']), ' 348.2 Mbit/s']),
        el('div', { class: 'td left' }, [el('strong', {}, ['Peak:']), ' 846.2 Mbit/s']),
      ]),
      el('div', { class: 'tr' }, [
        el('div', { class: 'td left' }, [el('strong', { style: { color: '#2ea060' } }, ['Outbound (TX):']), ' 68.4 Mbit/s']),
        el('div', { class: 'td left' }, [el('strong', {}, ['Average:']), ' 54.1 Mbit/s']),
        el('div', { class: 'td left' }, [el('strong', {}, ['Peak:']), ' 142.0 Mbit/s']),
      ]),
    ]),
  ]));

  return frag;
}

/* ============================================================================
 * 2. NETWORK -> INTERFACES
 * ========================================================================== */
function renderNetworkInterfaces(ctx) {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', { name: 'content' }, ['Interfaces']));
  frag.appendChild(el('div', { class: 'cbi-map-descr' }, [
    'On this page you can configure the network interfaces. You can bridge several interfaces by ticking the "bridge interfaces" field and enter the names of several network interfaces separated by spaces.',
  ]));

  const ifaces = [
    {
      name: 'lan',
      device: 'br-lan',
      rgb: '144, 240, 144',
      icon: ICONS.bridge,
      protocol: 'Static address',
      uptime: '14d 7h 42m 15s',
      mac: '94:83:C4:A1:20:01',
      rx: '142.84 GiB (108.4M Pkts.)',
      tx: '38.12 GiB (44.2M Pkts.)',
      ipv4: '192.168.1.1/24',
      ipv6: '2001:db8:4a10::1/60',
      ports: ['lan1 (2.5G)', 'lan2 (1G)', 'lan3 (1G)', 'phy1-ap0'],
      up: true,
    },
    {
      name: 'wan',
      device: 'eth1',
      rgb: '240, 144, 144',
      icon: ICONS.ethernet,
      protocol: 'DHCP client',
      uptime: '14d 7h 41m 52s',
      mac: '94:83:C4:A1:20:02',
      rx: '618.42 GiB (492.1M Pkts.)',
      tx: '94.65 GiB (118.7M Pkts.)',
      ipv4: '203.0.113.42/24',
      ipv6: null,
      ports: ['eth1 (2.5G Full)'],
      up: true,
    },
    {
      name: 'wan6',
      device: 'eth1',
      rgb: '240, 144, 144',
      icon: ICONS.ethernet,
      protocol: 'DHCPv6 client',
      uptime: '14d 7h 41m 50s',
      mac: '94:83:C4:A1:20:02',
      rx: '84.19 GiB (62.8M Pkts.)',
      tx: '12.40 GiB (18.9M Pkts.)',
      ipv4: null,
      ipv6: '2001:db8:4a10:ff00::42/128',
      ports: ['eth1 (2.5G Full)'],
      up: true,
    },
    {
      name: 'wg0',
      device: 'wg0',
      rgb: '144, 200, 240',
      icon: ICONS.vpn,
      protocol: 'WireGuard VPN',
      uptime: '6d 11h 09m 34s',
      mac: '00:00:00:00:00:00',
      rx: '4.82 GiB (4.1M Pkts.)',
      tx: '1.91 GiB (2.6M Pkts.)',
      ipv4: '10.66.0.1/24',
      ipv6: 'fd66::1/64',
      ports: ['UDP :51820 · 3 peers'],
      up: true,
    },
  ];

  const table = el('div', { class: 'table cbi-section-table valign-middle' }, [
    el('div', { class: 'tr cbi-section-table-titles' }, [
      el('div', { class: 'th' }, ['Network']),
      el('div', { class: 'th' }, ['Status']),
      el('div', { class: 'th cbi-section-actions' }, ['Actions']),
    ]),
  ]);

  ifaces.forEach((iface, idx) => {
    const statusLabel = el('span', {}, [iface.up ? iface.uptime : 'Interface is marked down']);
    const toggleBtn = el('button', {
      type: 'button',
      class: 'btn cbi-button cbi-button-neutral',
      onClick: () => {
        iface.up = !iface.up;
        toggleBtn.textContent = iface.up ? 'Stop' : 'Start';
        statusLabel.textContent = iface.up ? iface.uptime : 'Interface is marked down';
        ctx.notify(`Interface "${iface.name}" ${iface.up ? 'started' : 'stopped'}.`, iface.up ? 'success' : 'warning');
      },
    }, ['Stop']);

    table.appendChild(el('div', { class: `tr cbi-section-table-row cbi-rowstyle-${(idx % 2) + 1}` }, [
      el('div', { class: 'td', 'data-title': 'Network' }, [
        el('div', { class: 'ifacebox' }, [
          el('div', {
            class: 'ifacebox-head',
            style: `--zone-color-rgb:${iface.rgb};background-color:rgb(${iface.rgb})`,
          }, [el('strong', {}, [iface.name.toUpperCase()])]),
          el('div', { class: 'ifacebox-body' }, [
            svgIcon(iface.icon, 22),
            el('br'),
            el('small', {}, [iface.device]),
          ]),
        ]),
      ]),
      el('div', { class: 'td', 'data-title': 'Status' }, [
        el('div', {}, [
          el('strong', {}, ['Protocol: ']), iface.protocol, el('br'),
          el('strong', {}, ['Uptime: ']), statusLabel, el('br'),
          el('strong', {}, ['MAC: ']), el('code', {}, [iface.mac]), el('br'),
          el('strong', {}, ['RX: ']), iface.rx, ' · ',
          el('strong', {}, ['TX: ']), iface.tx, el('br'),
          iface.ipv4 ? el('span', {}, [el('strong', {}, ['IPv4: ']), iface.ipv4, el('br')]) : null,
          iface.ipv6 ? el('span', {}, [el('strong', {}, ['IPv6: ']), iface.ipv6, el('br')]) : null,
          el('div', { style: { marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '4px' } },
            iface.ports.map((p) => el('span', { class: 'ifacebadge' }, [p]))
          ),
        ]),
      ]),
      el('div', { class: 'td cbi-section-actions', 'data-title': 'Actions' }, [
        el('div', {}, [
          el('button', {
            type: 'button',
            class: 'btn cbi-button cbi-button-action',
            onClick: () => ctx.notify(`Restarted interface "${iface.name}".`, 'info'),
          }, ['Restart']),
          toggleBtn,
          el('button', {
            type: 'button',
            class: 'btn cbi-button cbi-button-edit',
            onClick: () => ctx.openInterfaceModal(iface),
          }, ['Edit']),
          el('button', {
            type: 'button',
            class: 'btn cbi-button cbi-button-negative',
            onClick: () => ctx.notify(`Marked "${iface.name}" for removal (preview only).`, 'warning'),
          }, ['Delete']),
        ]),
      ]),
    ]));
  });

  frag.appendChild(el('div', { id: 'cbi-network-interface', class: 'cbi-section' }, [
    table,
    el('div', { class: 'cbi-section-create' }, [
      el('button', {
        type: 'button',
        class: 'btn cbi-button cbi-button-add',
        onClick: () => ctx.openInterfaceModal({ name: 'iot', device: 'eth0.20', protocol: 'Static address', ipv4: '192.168.20.1/24' }),
      }, ['Add new interface...']),
    ]),
  ]));

  frag.appendChild(makePageActions(ctx));
  return frag;
}

/* ============================================================================
 * 3. NETWORK -> FIREWALL (with #tabmenu sub-tabs)
 * ========================================================================== */
function renderNetworkFirewall(ctx, activeSubtab = 'zones') {
  const frag = document.createDocumentFragment();
  const titles = {
    zones: 'Firewall - Zone Settings',
    forwards: 'Firewall - Port Forwards',
    rules: 'Firewall - Traffic Rules',
    nat: 'Firewall - NAT Rules',
    custom: 'Firewall - Custom Rules',
  };
  frag.appendChild(el('h2', { name: 'content' }, [titles[activeSubtab] || 'Firewall']));
  frag.appendChild(el('div', { class: 'cbi-map-descr' }, [
    'The firewall creates zones over your network interfaces to control network traffic flow on GL-MT6000 (nftables fw4).',
  ]));

  // Always show Zones on zones tab (and summary on others so testers see both zones + rules cleanly)
  if (activeSubtab === 'zones' || activeSubtab === 'rules') {
    const zoneRows = [
      {
        src: makeZoneBadge('lan', '144, 240, 144', ['br-lan']),
        dests: [makeZoneBadge('wan', '240, 144, 144'), makeZoneBadge('wg0', '144, 200, 240')],
        input: 'accept', output: 'accept', forward: 'accept', masq: false, mss: false,
      },
      {
        src: makeZoneBadge('wan', '240, 144, 144', ['eth1']),
        dests: [el('span', { class: 'zonebadge zonebadge-empty' }, ['REJECT'])],
        input: 'reject', output: 'accept', forward: 'reject', masq: true, mss: true,
      },
      {
        src: makeZoneBadge('wg0', '144, 200, 240', ['wg0']),
        dests: [makeZoneBadge('lan', '144, 240, 144'), makeZoneBadge('wan', '240, 144, 144')],
        input: 'accept', output: 'accept', forward: 'accept', masq: false, mss: true,
      },
    ];

    frag.appendChild(el('div', { class: 'cbi-section' }, [
      el('h3', {}, ['Zones']),
      el('div', { class: 'table cbi-section-table valign-middle' }, [
        el('div', { class: 'tr cbi-section-table-titles' }, [
          el('div', { class: 'th' }, ['Zone ⇒ Forwardings']),
          el('div', { class: 'th' }, ['Input']),
          el('div', { class: 'th' }, ['Output']),
          el('div', { class: 'th' }, ['Forward']),
          el('div', { class: 'th center' }, ['Masquerading']),
          el('div', { class: 'th center' }, ['MSS clamping']),
          el('div', { class: 'th cbi-section-actions' }, ['Actions']),
        ]),
        ...zoneRows.map((z, i) =>
          el('div', { class: `tr cbi-section-table-row cbi-rowstyle-${(i % 2) + 1}` }, [
            el('div', { class: 'td', 'data-title': 'Zone ⇒ Forwardings' }, [
              el('div', { class: 'zone-forwards' }, [
                el('div', { class: 'zone-src' }, [z.src]),
                el('span', {}, ['⇒']),
                el('div', { class: 'zone-dest' }, z.dests),
              ]),
            ]),
            el('div', { class: 'td', 'data-title': 'Input' }, [
              el('select', {}, ['accept', 'reject', 'drop'].map((o) => el('option', { value: o, selected: o === z.input }, [o]))),
            ]),
            el('div', { class: 'td', 'data-title': 'Output' }, [
              el('select', {}, ['accept', 'reject', 'drop'].map((o) => el('option', { value: o, selected: o === z.output }, [o]))),
            ]),
            el('div', { class: 'td', 'data-title': 'Forward' }, [
              el('select', {}, ['accept', 'reject', 'drop'].map((o) => el('option', { value: o, selected: o === z.forward }, [o]))),
            ]),
            el('div', { class: 'td center', 'data-title': 'Masquerading' }, [
              el('input', { type: 'checkbox', checked: z.masq }),
            ]),
            el('div', { class: 'td center', 'data-title': 'MSS clamping' }, [
              el('input', { type: 'checkbox', checked: z.mss }),
            ]),
            el('div', { class: 'td cbi-section-actions', 'data-title': 'Actions' }, [
              el('div', {}, [
                el('button', { type: 'button', class: 'btn cbi-button cbi-button-edit', onClick: () => ctx.notify('Zone editor opened (preview).', 'info') }, ['Edit']),
                el('button', { type: 'button', class: 'btn cbi-button cbi-button-remove', onClick: () => ctx.notify('Zone deletion blocked in preview.', 'warning') }, ['Delete']),
              ]),
            ]),
          ])
        ),
      ]),
    ]));
  }

  // Traffic Rules dense table
  if (activeSubtab === 'zones' || activeSubtab === 'rules' || activeSubtab === 'forwards' || activeSubtab === 'nat') {
    const rules = [
      { name: 'Allow-DHCP-Renew', src: ['wan', '240, 144, 144'], dest: ['Device (input)', '200, 200, 200'], proto: 'IPv4 UDP · port 68', action: 'Accept input', enabled: true },
      { name: 'Allow-Ping', src: ['wan', '240, 144, 144'], dest: ['Device (input)', '200, 200, 200'], proto: 'IPv4 ICMP · echo-request', action: 'Accept input', enabled: true },
      { name: 'Allow-WireGuard-51820', src: ['wan', '240, 144, 144'], dest: ['Device (input)', '200, 200, 200'], proto: 'IPv4+6 UDP · port 51820', action: 'Accept input', enabled: true },
      { name: 'Allow-DNS-DoT', src: ['lan', '144, 240, 144'], dest: ['wan', '240, 144, 144'], proto: 'IPv4+6 TCP · port 853', action: 'Accept forward', enabled: true },
      { name: 'Block-IoT-to-LAN', src: ['iot', '240, 200, 120'], dest: ['lan', '144, 240, 144'], proto: 'Any traffic', action: 'Drop forward', enabled: true },
      { name: 'Allow-SSH-Rescue', src: ['wan', '240, 144, 144'], dest: ['Device (input)', '200, 200, 200'], proto: 'IPv4 TCP · port 2222', action: 'Accept input', enabled: false },
    ];

    frag.appendChild(el('div', { class: 'cbi-section' }, [
      el('h3', {}, [activeSubtab === 'forwards' ? 'Port Forwards' : activeSubtab === 'nat' ? 'NAT Rules' : 'Traffic Rules']),
      el('div', { class: 'table cbi-section-table valign-middle' }, [
        el('div', { class: 'tr cbi-section-table-titles' }, [
          el('div', { class: 'th' }, ['Name']),
          el('div', { class: 'th' }, ['Match']),
          el('div', { class: 'th' }, ['Action']),
          el('div', { class: 'th center' }, ['Enable']),
          el('div', { class: 'th cbi-section-actions' }, ['Actions']),
        ]),
        ...rules.map((r, i) =>
          el('div', { class: `tr cbi-section-table-row cbi-rowstyle-${(i % 2) + 1}` }, [
            el('div', { class: 'td', 'data-title': 'Name' }, [el('strong', {}, [r.name])]),
            el('div', { class: 'td', 'data-title': 'Match' }, [
              el('small', {}, [r.proto]),
              el('br'),
              'From ', makeZoneBadge(r.src[0], r.src[1]),
              ' to ', makeZoneBadge(r.dest[0], r.dest[1]),
            ]),
            el('div', { class: 'td', 'data-title': 'Action' }, [r.action]),
            el('div', { class: 'td center', 'data-title': 'Enable' }, [
              el('input', { type: 'checkbox', checked: r.enabled }),
            ]),
            el('div', { class: 'td cbi-section-actions', 'data-title': 'Actions' }, [
              el('div', {}, [
                el('button', { type: 'button', class: 'btn cbi-button cbi-button-up', title: 'Move up' }, ['▲']),
                el('button', { type: 'button', class: 'btn cbi-button cbi-button-down', title: 'Move down' }, ['▼']),
                el('button', { type: 'button', class: 'btn cbi-button cbi-button-edit', onClick: () => ctx.notify(`Editing rule "${r.name}".`, 'info') }, ['Edit']),
                el('button', { type: 'button', class: 'btn cbi-button cbi-button-remove', onClick: () => ctx.notify(`Deleted rule "${r.name}" (preview).`, 'warning') }, ['Delete']),
              ]),
            ]),
          ])
        ),
      ]),
      el('div', { class: 'cbi-section-create' }, [
        el('button', { type: 'button', class: 'btn cbi-button cbi-button-add', onClick: () => ctx.notify('New firewall rule staged.', 'success') }, ['Add']),
      ]),
    ]));
  }

  if (activeSubtab === 'custom') {
    frag.appendChild(el('div', { class: 'cbi-section' }, [
      el('h3', {}, ['Custom nftables Include (/etc/nftables.d/99-custom.nft)']),
      el('textarea', { rows: '10', style: { width: '100%' } }, [
        '# Custom nftables rules for GL-MT6000\nchain user_postrouting {\n    type nat hook postrouting priority srcnat; policy accept;\n    # Masquerade WireGuard client traffic\n    oifname "eth1" ip saddr 10.66.0.0/24 masquerade\n}\n',
      ]),
    ]));
  }

  frag.appendChild(makePageActions(ctx));
  return frag;
}

/* ============================================================================
 * 4. SYSTEM -> SYSTEM (tabs, form widgets, dropdown, dynlist, alerts)
 * ========================================================================== */
function renderSystemSettings(ctx) {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', { name: 'content' }, ['System']));
  frag.appendChild(el('div', { class: 'cbi-map-descr' }, [
    'Here you can configure the basic aspects of your device like its hostname or the timezone.',
  ]));

  // All 4 alert-message variants
  frag.appendChild(el('div', { class: 'alert-message info' }, [
    el('strong', {}, ['Info: ']),
    'OpenWrt 25.12.7 (mediatek/filogic) is running the latest stable kernel 6.12.122.',
  ]));
  frag.appendChild(el('div', { class: 'alert-message success' }, [
    el('strong', {}, ['Success: ']),
    'WireGuard peer handshakes verified and hardware flow offloading is active.',
  ]));
  frag.appendChild(el('div', { class: 'alert-message warning' }, [
    el('strong', {}, ['Warning: ']),
    'There are 3 unsaved UCI configuration changes pending. ',
    el('button', {
      type: 'button',
      class: 'btn cbi-button cbi-button-action',
      style: { marginLeft: '8px' },
      onClick: () => ctx.openUciModal(),
    }, ['Review Changes']),
  ]));
  frag.appendChild(el('div', { class: 'alert-message error' }, [
    el('strong', {}, ['Error: ']),
    'Upstream NTP server 2.openwrt.pool.ntp.org timed out — falling back to backup peers.',
  ]));

  frag.appendChild(el('div', { class: 'alert-message' }, [
    'A message without a class, as some apps send.',
  ]));

  // Interactive .cbi-tabmenu
  const tabs = [
    { id: 'general', label: 'General Settings' },
    { id: 'logging', label: 'Logging' },
    { id: 'timesync', label: 'Time Synchronization' },
    { id: 'language', label: 'Language and Style' },
  ];

  const tabBar = el('ul', { class: 'cbi-tabmenu' });
  const panes = {};

  function activateTab(id) {
    for (const li of tabBar.children) {
      const isMatch = li.dataset.tab === id;
      li.className = isMatch ? 'cbi-tab' : 'cbi-tab-disabled';
    }
    for (const [paneId, pane] of Object.entries(panes)) {
      pane.setAttribute('data-tab-active', paneId === id ? 'true' : 'false');
    }
  }

  tabs.forEach((t, idx) => {
    const li = el('li', {
      class: idx === 0 ? 'cbi-tab' : 'cbi-tab-disabled',
      'data-tab': t.id,
      ...(t.id === 'logging' ? { 'data-errors': '1' } : {}),
    }, [
      el('a', {
        href: `#tab-${t.id}`,
        onClick: (e) => {
          e.preventDefault();
          activateTab(t.id);
        },
      }, [t.label]),
    ]);
    tabBar.appendChild(li);
  });

  // Custom interactive LuCI .cbi-dropdown (Timezone)
  const timezones = ['UTC', 'America/Los_Angeles', 'America/New_York', 'Europe/Oslo', 'Europe/London', 'Asia/Tokyo'];
  let selectedTz = 'America/Los_Angeles';
  const dropdownUl = el('ul', { class: 'dropdown' });
  const dropdown = el('div', { class: 'cbi-dropdown', tabindex: '0' }, [
    dropdownUl,
    el('span', { class: 'open' }, ['▾']),
  ]);

  function renderDropdownItems() {
    dropdownUl.innerHTML = '';
    for (const tz of timezones) {
      const isSel = tz === selectedTz;
      const item = el('li', {
        'data-value': tz,
        ...(isSel ? { selected: true, display: '0' } : {}),
        onClick: (e) => {
          e.stopPropagation();
          selectedTz = tz;
          dropdown.removeAttribute('open');
          renderDropdownItems();
        },
      }, [tz]);
      dropdownUl.appendChild(item);
    }
  }
  renderDropdownItems();
  dropdown.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dropdown.hasAttribute('open')) dropdown.removeAttribute('open');
    else dropdown.setAttribute('open', '');
  });

  // Interactive .cbi-dynlist (NTP servers)
  const ntpServers = ['0.openwrt.pool.ntp.org', '1.openwrt.pool.ntp.org', 'time.cloudflare.com'];
  const dynlist = el('div', { class: 'cbi-dynlist' });
  const addInput = el('input', { type: 'text', class: 'cbi-input-text', placeholder: 'Add NTP host…' });

  function renderDynlist() {
    dynlist.innerHTML = '';
    ntpServers.forEach((srv, i) => {
      const remove = () => {
        ntpServers.splice(i, 1);
        renderDynlist();
        const next = dynlist.querySelectorAll('.item')[Math.min(i, ntpServers.length - 1)];
        (next || addInput).focus();
      };
      const chip = el('div', {
        class: 'item',
        tabindex: '0',
        'aria-label': `${srv} (press Delete to remove)`,
        onClick: (e) => {
          // The × is the ::after strip on the right edge (24px)
          const rect = chip.getBoundingClientRect();
          if (e.clientX >= rect.right - 24) remove();
        },
        onKeydown: (e) => {
          if (e.key === 'Delete' || e.key === 'Backspace') {
            e.preventDefault();
            remove();
          }
        },
      }, [el('span', {}, [srv])]);
      dynlist.appendChild(chip);
    });
    const addBtn = el('button', {
      type: 'button',
      class: 'btn cbi-button cbi-button-add',
      onClick: () => {
        const val = addInput.value.trim();
        if (val) {
          ntpServers.push(val);
          addInput.value = '';
          renderDynlist();
        }
      },
    }, ['+']);
    dynlist.appendChild(el('div', { class: 'add-item control-group' }, [addInput, addBtn]));
  }
  renderDynlist();

  // Password field with visibility toggle
  const pwInput = el('input', { type: 'password', id: 'ob-pw-sample', value: 'gl-mt6000-bridge-key' });
  const pwToggle = el('button', {
    type: 'button',
    class: 'btn cbi-button cbi-button-neutral',
    onClick: () => {
      const showing = pwInput.type === 'text';
      pwInput.type = showing ? 'password' : 'text';
      pwToggle.textContent = showing ? 'Show' : 'Hide';
    },
  }, ['Show']);

  // Pane 1: General Settings
  const localtimeInput = el('input', { id: 'localtime', type: 'text', readonly: true, value: new Date().toUTCString() });
  panes.general = el('div', { class: 'cbi-tabcontainer', 'data-tab-title': 'General Settings', 'data-tab-active': 'true' }, [
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'localtime' }, ['Local Time']),
      el('div', { class: 'cbi-value-field' }, [
        el('div', { class: 'control-group' }, [
          localtimeInput,
          el('button', {
            type: 'button',
            class: 'btn cbi-button cbi-button-action',
            onClick: () => {
              localtimeInput.value = new Date().toUTCString();
              ctx.notify('Router clock synchronized with browser.', 'success');
            },
          }, ['Sync with browser']),
        ]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.system.hostname' }, ['Hostname']),
      el('div', { class: 'cbi-value-field' }, [
        el('input', { id: 'cbid.system.hostname', type: 'text', value: 'GL-MT6000' }),
        el('div', { class: 'cbi-value-description' }, ['Identifies this device on the LAN and in LuCI header chrome.']),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.system.notes' }, ['Description']),
      el('div', { class: 'cbi-value-field' }, [
        el('textarea', { id: 'cbid.system.notes', rows: '3', placeholder: 'Optional device notes…' }, [
          'Primary core gateway · 2.5G WAN + WireGuard + MediaTek Filogic 830',
        ]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title' }, ['Timezone']),
      el('div', { class: 'cbi-value-field' }, [
        dropdown,
        el('div', { class: 'cbi-value-description' }, ['Click the custom LuCI .cbi-dropdown control above to test open menu styling.']),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'ob-pw-sample' }, ['Management Token']),
      el('div', { class: 'cbi-value-field' }, [
        el('div', { class: 'control-group' }, [pwInput, pwToggle]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.system.hw_offload' }, ['Hardware Offloading']),
      el('div', { class: 'cbi-value-field' }, [
        el('div', { class: 'cbi-checkbox' }, [
          el('input', { id: 'cbid.system.hw_offload', type: 'checkbox', checked: true }),
          el('label', { for: 'cbid.system.hw_offload', style: { marginLeft: '6px' } }, ['Enable MediaTek PPE flow offloading']),
        ]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title' }, ['NTP Server Candidates']),
      el('div', { class: 'cbi-value-field' }, [
        dynlist,
        el('div', { class: 'cbi-value-description' }, ['Click × (or press Delete) to remove a server. Enter a host and click + to add one.']),
      ]),
    ]),
    el('div', { class: 'cbi-value cbi-value-error' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.system.invalid' }, ['Backup Syslog Host']),
      el('div', { class: 'cbi-value-field' }, [
        el('input', { id: 'cbid.system.invalid', type: 'text', class: 'cbi-input-invalid', value: 'bad host name!' }),
        el('div', { class: 'cbi-value-description' }, ['Invalid hostname: whitespace and exclamation marks are not allowed.']),
      ]),
    ]),
  ]);

  // Pane 2: Logging
  panes.logging = el('div', { class: 'cbi-tabcontainer', 'data-tab-title': 'Logging', 'data-tab-active': 'false' }, [
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.log.size' }, ['System log buffer size']),
      el('div', { class: 'cbi-value-field' }, [
        el('input', { id: 'cbid.log.size', type: 'text', value: '128' }),
        el('div', { class: 'cbi-value-description' }, ['Size in KiB of the ring buffer (default 64 KiB).']),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.log.proto' }, ['External log protocol']),
      el('div', { class: 'cbi-value-field' }, [
        el('select', { id: 'cbid.log.proto' }, [
          el('option', { value: 'udp', selected: true }, ['UDP']),
          el('option', { value: 'tcp' }, ['TCP']),
        ]),
      ]),
    ]),
  ]);

  // Pane 3: Time Synchronization
  panes.timesync = el('div', { class: 'cbi-tabcontainer', 'data-tab-title': 'Time Synchronization', 'data-tab-active': 'false' }, [
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.ntp.enable' }, ['Enable NTP client']),
      el('div', { class: 'cbi-value-field' }, [
        el('div', { class: 'cbi-checkbox' }, [
          el('input', { id: 'cbid.ntp.enable', type: 'checkbox', checked: true }),
        ]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.ntp.server' }, ['Provide NTP server']),
      el('div', { class: 'cbi-value-field' }, [
        el('div', { class: 'cbi-checkbox' }, [
          el('input', { id: 'cbid.ntp.server', type: 'checkbox', checked: true }),
        ]),
      ]),
    ]),
  ]);

  // Pane 4: Language and Style
  const palettes = ['auto', 'night', 'dusk', 'day', 'bright'];
  panes.language = el('div', { class: 'cbi-tabcontainer', 'data-tab-title': 'Language and Style', 'data-tab-active': 'false' }, [
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.luci.lang' }, ['Language']),
      el('div', { class: 'cbi-value-field' }, [
        el('select', { id: 'cbid.luci.lang' }, [
          el('option', { value: 'auto', selected: true }, ['auto']),
          el('option', { value: 'en' }, ['English']),
        ]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title', for: 'cbid.luci.design' }, ['Design']),
      el('div', { class: 'cbi-value-field' }, [
        el('select', { id: 'cbid.luci.design' }, [
          el('option', { value: '/luci-static/openbridge', selected: true }, ['OpenBridge']),
          el('option', { value: '/luci-static/bootstrap' }, ['Bootstrap']),
        ]),
      ]),
    ]),
    el('div', { class: 'cbi-value' }, [
      el('label', { class: 'cbi-value-title' }, ['Day/Night']),
      el('div', { class: 'cbi-value-field' }, [
        el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '6px' } },
          palettes.map((p) => el('button', {
            type: 'button',
            class: 'btn cbi-button cbi-button-action',
            onClick: () => {
              if (window.OpenBridgeLuCI && typeof window.OpenBridgeLuCI.setTheme === 'function') {
                window.OpenBridgeLuCI.setTheme(p);
              } else {
                const resolved = p === 'auto'
                  ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dusk' : 'day')
                  : p;
                document.documentElement.setAttribute('data-obc-theme', resolved);
                document.documentElement.setAttribute('data-darkmode', String(resolved === 'dusk' || resolved === 'night'));
              }
              ctx.notify(`Day/Night set to "${p}".`, 'info');
            },
          }, [p.charAt(0).toUpperCase() + p.slice(1)]))
        ),
      ]),
    ]),
  ]);

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['System Properties']),
    tabBar,
    el('div', { class: 'cbi-section-node' }, Object.values(panes)),
  ]));

  frag.appendChild(makePageActions(ctx));
  return frag;
}

/* ============================================================================
 * 5. SECONDARY VIEWS (for all other sidebar links)
 * ========================================================================== */
function renderGenericView(title, path, ctx) {
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', { name: 'content' }, [title]));
  frag.appendChild(el('div', { class: 'cbi-map-descr' }, [
    `Interactive LuCI preview route: `,
    el('code', {}, [path]),
  ]));

  if (path.includes('syslog') || path.includes('dmesg')) {
    frag.appendChild(el('div', { class: 'cbi-section' }, [
      el('h3', {}, [path.includes('dmesg') ? 'Kernel Log' : 'System Log']),
      el('textarea', { id: 'syslog', rows: '14', readonly: true }, [
        'Sun Dec  7 05:01:02 2026 daemon.info dnsmasq-dhcp[2410]: DHCPREQUEST(br-lan) 192.168.1.104 a4:83:e7:21:9c:4b\n' +
        'Sun Dec  7 05:01:02 2026 daemon.info dnsmasq-dhcp[2410]: DHCPACK(br-lan) 192.168.1.104 a4:83:e7:21:9c:4b macbook-pro\n' +
        'Sun Dec  7 05:02:14 2026 kern.info kernel: [1237310.142] mtk_soc_eth 15100000.ethernet eth1: Link is Up - 2.5Gbps/Full\n' +
        'Sun Dec  7 05:03:40 2026 daemon.notice netifd: Interface \'wg0\' is now up\n' +
        'Sun Dec  7 05:05:11 2026 authpriv.info dropbear[6182]: Pubkey auth succeeded for \'root\' from 192.168.1.104:54812\n',
      ]),
    ]));
    return frag;
  }

  frag.appendChild(el('div', { class: 'cbi-section' }, [
    el('h3', {}, ['Preview Controls']),
    el('p', {}, [
      'Select any of the primary showcase views from the sidebar to inspect full LuCI widget coverage: ',
      el('strong', {}, ['Status → Overview']), ', ',
      el('strong', {}, ['Network → Interfaces']), ', ',
      el('strong', {}, ['Network → Firewall']), ', ',
      el('strong', {}, ['System → System']), ', or ',
      el('strong', {}, ['Logout (Login Screen)']), '.',
    ]),
    el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' } }, [
      el('button', { type: 'button', class: 'btn cbi-button cbi-button-action', onClick: () => ctx.navigate('admin/status/overview') }, ['Go to Status → Overview']),
      el('button', { type: 'button', class: 'btn cbi-button cbi-button-positive', onClick: () => ctx.openUciModal() }, ['Open UCI Changes Modal']),
      el('button', { type: 'button', class: 'btn cbi-button cbi-button-neutral', onClick: () => ctx.enterLoginPreview() }, ['Preview Login (sysauth.ut)']),
    ]),
  ]));
  return frag;
}

/* ============================================================================
 * 6. MODALS (UCI Changes + Interface Edit)
 * ========================================================================== */
export function buildUciChangesModalBody(ctx) {
  return [
    el('p', {}, ['The following changes have been committed to staging and are waiting to be applied:']),
    el('div', { class: 'uci-change-legend' }, [
      el('div', { class: 'uci-change-legend-label' }, [el('ins', {}, [' ']), 'Section / option added']),
      el('div', { class: 'uci-change-legend-label' }, [el('del', {}, [' ']), 'Section / option removed']),
      el('div', { class: 'uci-change-legend-label' }, [el('var', {}, [el('ins', {}, [' ']), el('del', {}, [' '])]), 'Option changed']),
    ]),
    el('div', { class: 'uci-change-list' }, [
      el('div', {}, [
        el('strong', {}, ['# /etc/config/network']),
        el('ins', {}, ["+ uci set network.wg0.mtu='1420'"]),
      ]),
      el('div', {}, [
        el('strong', {}, ['# /etc/config/firewall']),
        el('var', {}, [
          el('del', {}, ["- uci set firewall.@rule[4].enabled='0'"]),
          el('ins', {}, ["+ uci set firewall.@rule[4].enabled='1'"]),
        ]),
      ]),
      el('div', {}, [
        el('strong', {}, ['# /etc/config/system']),
        el('var', {}, [
          el('del', {}, ["- uci set system.@system[0].hostname='OpenWrt'"]),
          el('ins', {}, ["+ uci set system.@system[0].hostname='GL-MT6000'"]),
        ]),
      ]),
      el('div', {}, [
        el('strong', {}, ['# /etc/config/dhcp']),
        el('del', {}, ['- uci delete dhcp.@host[2]']),
      ]),
    ]),
    el('div', { class: 'button-row' }, [
      el('button', {
        type: 'button',
        class: 'btn cbi-button cbi-button-neutral',
        onClick: () => ctx.hideModal(),
      }, ['Dismiss']),
      el('button', {
        type: 'button',
        class: 'btn cbi-button cbi-button-negative',
        onClick: () => {
          ctx.setUnsavedCount(0);
          ctx.hideModal();
          ctx.notify('All 3 staged UCI changes reverted.', 'warning');
        },
      }, ['Revert']),
      el('button', {
        type: 'button',
        class: 'btn cbi-button cbi-button-apply important',
        onClick: () => {
          ctx.setUnsavedCount(0);
          ctx.hideModal();
          ctx.notify('Applied 3 UCI changes to GL-MT6000.', 'success');
        },
      }, ['Save & Apply']),
    ]),
  ];
}

export function buildInterfaceModalBody(iface, ctx) {
  return [
    el('div', { class: 'cbi-section' }, [
      el('div', { class: 'cbi-value' }, [
        el('label', { class: 'cbi-value-title' }, ['Protocol']),
        el('div', { class: 'cbi-value-field' }, [
          el('select', {}, ['Static address', 'DHCP client', 'DHCPv6 client', 'WireGuard VPN'].map((p) =>
            el('option', { value: p, selected: p === iface.protocol }, [p])
          )),
        ]),
      ]),
      el('div', { class: 'cbi-value' }, [
        el('label', { class: 'cbi-value-title' }, ['Device']),
        el('div', { class: 'cbi-value-field' }, [
          el('input', { type: 'text', value: iface.device || 'br-lan' }),
        ]),
      ]),
      el('div', { class: 'cbi-value' }, [
        el('label', { class: 'cbi-value-title' }, ['IPv4 address']),
        el('div', { class: 'cbi-value-field' }, [
          el('input', { type: 'text', value: iface.ipv4 || '192.168.1.1/24' }),
        ]),
      ]),
    ]),
    el('div', { class: 'button-row' }, [
      el('button', { type: 'button', class: 'btn cbi-button cbi-button-neutral', onClick: () => ctx.hideModal() }, ['Dismiss']),
      el('button', {
        type: 'button',
        class: 'btn cbi-button cbi-button-positive important',
        onClick: () => {
          ctx.hideModal();
          ctx.setUnsavedCount(3);
          ctx.notify(`Staged changes for interface "${iface.name}".`, 'success');
        },
      }, ['Save']),
    ]),
  ];
}

/* ============================================================================
 * ROUTER DISPATCH
 * ========================================================================== */
/* Same markup as LuCI's status/load.js, status/bandwidth.js and their SVG files */
function renderRealtime() {
  const graph = (colors, rows) => {
    const lines = colors.map(([color], n) => {
      let points = '0,300';
      for (let i = 0; i <= 120; i++) {
        const y = 215 - n * 28 - (70 - n * 22) * Math.abs(Math.sin(i / 9 + n) * Math.sin(i / 23));
        points += ` ${i * 10},${y.toFixed(1)}`;
      }
      return `<polyline points="${points} 1200,300" style="fill:${color};fill-opacity:0.4;stroke:${color};stroke-width:1" />`;
    });
    const grid = [25, 50, 75].map((y) => `<line x1="0" y1="${y}%" x2="100%" y2="${y}%" style="stroke:black;stroke-width:0.1" />
      <text x="20" y="${y - 1}%" style="fill:#eee; font-size:9pt; font-family:sans-serif; text-shadow:1px 1px 1px #000">${(100 - y) / 50}</text>`);
    const table = rows.map(([name, id, cur, avg, peak], n) => `<tr class="tr">
      <td class="td right top"><strong style="border-bottom:2px solid ${colors[n][1]}">${name}</strong></td><td class="td" id="${id}_cur">${cur}</td>
      <td class="td right top"><strong>Average:</strong></td><td class="td" id="${id}_avg">${avg}</td>
      <td class="td right top"><strong>Peak:</strong></td><td class="td" id="${id}_peak">${peak}</td></tr>`);
    const box = document.createElement('div');
    box.innerHTML = `<div style="width:100%;height:300px;border:1px solid #000;background:#fff"><svg width="100%" height="100%" version="1.1">${lines.join('')}${grid.join('')}</svg></div>
      <div class="right"><small>(3 minute window, 3 second interval)</small></div>
      <table class="table" style="width:100%;table-layout:fixed">${table.join('')}</table>`;
    return box;
  };
  const frag = document.createDocumentFragment();
  frag.appendChild(el('h2', {}, ['Realtime Graphs']));
  frag.appendChild(graph([['#ff0000', '#f00'], ['#ff6600', '#f60'], ['#ffaa00', '#fa0']], [
    ['1 Minute Load:', 'lb_load01', '0.18', '0.21', '0.64'],
    ['5 Minute Load:', 'lb_load05', '0.24', '0.22', '0.41'],
    ['15 Minute Load:', 'lb_load15', '0.21', '0.20', '0.28'],
  ]));
  frag.appendChild(graph([['blue', 'blue'], ['green', 'green']], [
    ['Inbound:', 'rx_bw', '42.18 Mbit/s<br>(5.27 MB/s)', '18.02 Mbit/s<br>(2.25 MB/s)', '61.44 Mbit/s<br>(7.68 MB/s)'],
    ['Outbound:', 'tx_bw', '3.91 Mbit/s<br>(500.48 KB/s)', '2.75 Mbit/s<br>(352.00 KB/s)', '9.02 Mbit/s<br>(1.13 MB/s)'],
  ]));
  return frag;
}

export function renderRouteView(path, title, ctx) {
  if (path === 'admin/status/overview' || path === 'admin/status' || path === '') {
    return renderStatusOverview(ctx);
  }
  if (path === 'admin/network/network') {
    return renderNetworkInterfaces(ctx);
  }
  if (path.startsWith('admin/network/firewall')) {
    const sub = path.split('/')[3] || 'zones';
    return renderNetworkFirewall(ctx, sub);
  }
  if (path === 'admin/status/realtime') {
    return renderRealtime();
  }
  if (path === 'admin/system/system') {
    return renderSystemSettings(ctx);
  }
  return renderGenericView(title || path, path, ctx);
}
