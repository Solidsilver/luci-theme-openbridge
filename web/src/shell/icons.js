/**
 * OpenBridge icon normalization for LuCI.
 *
 * LuCI views render colored, gradient-filled raster-style SVGs via
 *   <img src=".../luci-static/resources/icons/<name>.svg">
 * (wifi, ethernet, bridge, signal-*, port_*, *_disabled …). Those cannot be
 * recolored per palette, so this module swaps each known <img> for an inline
 * monochrome line icon (24px viewBox, stroke 1.8, round caps — the same set
 * language as the sidebar) wrapped in <span class="ob-icon ob-icon-<name>">.
 * Color comes from `currentColor`, so every palette (incl. night) tints it via
 * CSS tokens. Title/alt are preserved for tooltips and assistive tech.
 *
 * Unknown icon names are left untouched.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICON_SRC_RE = /\/icons\/([a-z0-9_-]+)\.(?:svg|png|gif)(?:[?#].*)?$/i;

// Stroked line glyphs (fill: none, stroke: currentColor)
const LINE_ICONS = {
  wifi: [
    ['path', { d: 'M2.5 9a13.5 13.5 0 0 1 19 0' }],
    ['path', { d: 'M5.8 12.4a8.8 8.8 0 0 1 12.4 0' }],
    ['path', { d: 'M9.1 15.8a4.1 4.1 0 0 1 5.8 0' }],
    ['path', { d: 'M12 19.5h.01' }],
  ],
  ethernet: [
    ['rect', { x: '3', y: '5', width: '18', height: '14', rx: '2' }],
    ['path', { d: 'M7.5 15.5v-4h2v-2h5v2h2v4z' }],
  ],
  bridge: [
    ['path', { d: 'M3 17h18' }],
    ['path', { d: 'M4.5 17v-5.5a7.5 7.5 0 0 1 15 0V17' }],
    ['path', { d: 'M9 17v-4.5M15 17v-4.5' }],
  ],
  wireguard: [
    ['path', { d: 'M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z' }],
    ['circle', { cx: '12', cy: '10.5', r: '2' }],
    ['path', { d: 'M12 12.5v3.5' }],
  ],
  tunnel: [
    ['path', { d: 'M3 20v-8a9 9 0 0 1 18 0v8' }],
    ['path', { d: 'M7.5 20v-7.5a4.5 4.5 0 0 1 9 0V20' }],
    ['path', { d: 'M2 20h20' }],
  ],
  vlan: [
    ['path', { d: 'M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.7 6.7a1.4 1.4 0 0 1-2 0z' }],
    ['path', { d: 'M8 8h.01' }],
  ],
  switch: [
    ['rect', { x: '2.5', y: '7', width: '19', height: '10', rx: '2' }],
    ['path', { d: 'M6.5 12h.01M10 12h.01M13.5 12h.01M17 12h.01' }],
  ],
  alias: [
    ['path', { d: 'M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.1 1.1' }],
    ['path', { d: 'M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.1-1.1' }],
  ],
  vrf: [
    ['circle', { cx: '5.5', cy: '5.5', r: '2' }],
    ['circle', { cx: '18.5', cy: '18.5', r: '2' }],
    ['path', { d: 'M7.5 5.5H15a3.25 3.25 0 0 1 0 6.5H9a3.25 3.25 0 0 0 0 6.5h7.5' }],
  ],
  port: [
    ['rect', { x: '3.5', y: '4', width: '17', height: '16', rx: '2' }],
    ['path', { d: 'M7.5 16v-4.5h2.2V9h4.6v2.5h2.2V16z' }],
  ],
  port_pse: [
    ['rect', { x: '3.5', y: '4', width: '17', height: '16', rx: '2' }],
    ['path', { d: 'M13 7.5l-3 5h4l-3 5' }],
  ],
};

// name → [glyph, modifier classes]
const ICON_ALIASES = {
  wifi: ['wifi'],
  ethernet: ['ethernet'],
  bridge: ['bridge'],
  wireguard: ['wireguard'],
  tunnel: ['tunnel'],
  vlan: ['vlan'],
  switch: ['switch'],
  alias: ['alias'],
  vrf: ['vrf'],
  port_up: ['port', 'is-up'],
  port_down: ['port', 'is-down'],
  port_pse_up: ['port_pse', 'is-up'],
  port_pse_down: ['port_pse', 'is-down'],
};

// Signal meter levels: number of filled bars (of 4); -1 = no signal / disabled
const SIGNAL_LEVELS = {
  'signal-none': -1,
  'signal-000-000': 0,
  'signal-0-0': 0,
  'signal-000-025': 1,
  'signal-0-25': 1,
  'signal-025-050': 2,
  'signal-25-50': 2,
  'signal-050-075': 3,
  'signal-50-75': 3,
  'signal-075-100': 4,
  'signal-75-100': 4,
};

function svgRoot(extra) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '24');
  svg.setAttribute('height', '24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  if (extra) {
    for (const key of Object.keys(extra)) svg.setAttribute(key, extra[key]);
  }
  return svg;
}

function appendShapes(svg, shapes) {
  for (const [tag, attrs] of shapes) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const key of Object.keys(attrs)) el.setAttribute(key, attrs[key]);
    svg.appendChild(el);
  }
  return svg;
}

function lineIcon(glyph) {
  return appendShapes(
    svgRoot({
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.8',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
    LINE_ICONS[glyph]
  );
}

function signalIcon(level) {
  const svg = svgRoot({ fill: 'currentColor' });
  const bars = [
    { x: 3, h: 5 },
    { x: 8, h: 9 },
    { x: 13, h: 13 },
    { x: 18, h: 17 },
  ];
  bars.forEach((bar, i) => {
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', String(bar.x));
    rect.setAttribute('y', String(20 - bar.h));
    rect.setAttribute('width', '3.2');
    rect.setAttribute('height', String(bar.h));
    rect.setAttribute('rx', '0.8');
    rect.setAttribute('class', i < level ? 'ob-bar is-on' : 'ob-bar');
    svg.appendChild(rect);
  });
  if (level < 0) {
    appendShapes(svg, [
      [
        'path',
        {
          d: 'M4 4l16 16',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '1.8',
          'stroke-linecap': 'round',
          class: 'ob-slash',
        },
      ],
    ]);
  }
  return svg;
}

/**
 * Build a replacement span for a LuCI icon name, or null if unknown.
 */
export function createLuciIcon(rawName) {
  const name = String(rawName || '').toLowerCase();
  let disabled = false;
  let base = name;
  if (base.endsWith('_disabled')) {
    disabled = true;
    base = base.slice(0, -'_disabled'.length);
  }

  const span = document.createElement('span');
  span.className = 'ob-icon';
  span.setAttribute('data-ob-icon', name);

  if (Object.prototype.hasOwnProperty.call(SIGNAL_LEVELS, base)) {
    const level = SIGNAL_LEVELS[base];
    span.classList.add('ob-icon-signal', `ob-signal-${Math.max(level, 0)}`);
    if (level < 0) span.classList.add('ob-signal-none');
    span.appendChild(signalIcon(level));
    return span;
  }

  const alias = ICON_ALIASES[base];
  if (!alias) return null;

  const [glyph, ...mods] = alias;
  span.classList.add(`ob-icon-${base.replace(/_/g, '-')}`);
  mods.forEach((m) => span.classList.add(m));
  if (disabled) span.classList.add('is-disabled');
  span.appendChild(lineIcon(glyph));
  return span;
}

function replaceImg(img) {
  if (!img || img.nodeName !== 'IMG' || !img.parentNode) return;
  const src = img.getAttribute('src') || '';
  const match = ICON_SRC_RE.exec(src);
  if (!match) return;

  const icon = createLuciIcon(match[1]);
  if (!icon) return;

  // Preserve LuCI-provided sizing hooks/classes (e.g. `middle`, inline 32px)
  if (img.className) {
    String(img.className)
      .split(/\s+/)
      .filter(Boolean)
      .forEach((c) => icon.classList.add(c));
  }
  const style = img.getAttribute('style');
  if (style) icon.setAttribute('style', style);
  const widthAttr = img.getAttribute('width');
  const heightAttr = img.getAttribute('height');
  if (widthAttr && !/width/i.test(style || '')) icon.style.width = /^\d+$/.test(widthAttr) ? `${widthAttr}px` : widthAttr;
  if (heightAttr && !/height/i.test(style || ''))
    icon.style.height = /^\d+$/.test(heightAttr) ? `${heightAttr}px` : heightAttr;
  if (img.id) icon.id = img.id;

  const title = img.getAttribute('title');
  const alt = img.getAttribute('alt');
  const label = (title || alt || '').trim();
  if (title) icon.setAttribute('title', title);
  if (label) {
    icon.setAttribute('role', 'img');
    icon.setAttribute('aria-label', label);
  } else {
    icon.setAttribute('aria-hidden', 'true');
  }

  img.parentNode.replaceChild(icon, img);
}

const IMG_SELECTOR = 'img[src*="/icons/"]';

function scan(root) {
  if (!root || root.nodeType !== 1) return;
  if (root.nodeName === 'IMG') {
    replaceImg(root);
    return;
  }
  const imgs = root.querySelectorAll(IMG_SELECTOR);
  for (let i = 0; i < imgs.length; i++) replaceImg(imgs[i]);
}

/**
 * Normalize existing icons under `root` and keep doing so for anything LuCI
 * renders later (views render async and status pages re-render on poll).
 * MutationObserver callbacks run as microtasks, so swaps land before paint.
 */
export function watchLuciIcons(root) {
  const target = root || document.body;
  if (!target) return null;
  scan(target);

  if (typeof MutationObserver !== 'function') return null;

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes') {
        replaceImg(m.target);
        continue;
      }
      for (let i = 0; i < m.addedNodes.length; i++) scan(m.addedNodes[i]);
    }
  });
  observer.observe(target, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['src'],
  });
  return observer;
}
