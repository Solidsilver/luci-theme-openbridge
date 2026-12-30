/**
 * OpenBridge LuCI Shell Entry Point
 *
 * Registers only the tree-shaken @oicl/openbridge-webcomponents custom elements
 * required for the persistent app shell and wires palette/dimming + sidebar state.
 * Zero external network/CDN requests — safe for offline OpenWrt routers.
 */

import '@oicl/openbridge-webcomponents/dist/components/top-bar/top-bar.js';
import '@oicl/openbridge-webcomponents/dist/components/brilliance-menu/brilliance-menu.js';
import '@oicl/openbridge-webcomponents/dist/components/toggle-switch/toggle-switch.js';
import '@oicl/openbridge-webcomponents/dist/components/icon-button/icon-button.js';
import '@oicl/openbridge-webcomponents/dist/icons/icon-palette-day-night-iec.js';

import { createPaletteManager } from './palette.js';
import { createSidebarManager } from './sidebar.js';
import { watchValidationState } from './a11y.js';
import { watchLuciIcons } from './icons.js';
import { watchResourceBars } from './status.js';

const paletteManager = createPaletteManager();
const sidebarManager = createSidebarManager();

// On phones the full "Section / Page" breadcrumb wraps onto two lines in the
// 48px top bar, so show only the last segment there.
const narrowMql =
  typeof window.matchMedia === 'function' ? window.matchMedia('(max-width: 539.98px)') : null;
let fullPageName = null;
let shortPageName = null;
let pageCrumbs = null;

function isNarrow() {
  return Boolean(narrowMql && narrowMql.matches);
}

function displayPageName(name) {
  if (!isNarrow() || !shortPageName) return name;
  return shortPageName;
}

/*
 * Structured breadcrumb for the top bar's page-name slot. obc-top-bar renders
 * `${this.pageName}` as a Lit child part, so a DOM node is rendered as-is.
 * Styles are inline because the node lives inside the component's shadow root;
 * they only reference inherited OpenBridge custom properties so all palettes work.
 * Layout: a hairline divider after the hostname, ancestors muted/regular,
 * only the leaf keeps the bar's bold page-name weight.
 */
function buildCrumbNode(titles) {
  const root = document.createElement('span');
  root.className = 'ob-crumbs';
  root.style.cssText =
    'display:inline;border-left:1px solid var(--border-divider-color);' +
    'padding-left:12px;margin-left:2px;';
  titles.forEach((title, i) => {
    const isLeaf = i === titles.length - 1;
    if (i > 0) {
      const sep = document.createElement('span');
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = ' / ';
      sep.style.cssText =
        'color:var(--element-inactive-color);font-weight:var(--typography-font-weight-regular,400);';
      root.appendChild(sep);
    }
    const crumb = document.createElement('span');
    crumb.textContent = title;
    crumb.className = isLeaf ? 'ob-crumb ob-crumb-leaf' : 'ob-crumb';
    if (!isLeaf) {
      crumb.style.cssText =
        'color:var(--element-neutral-color);font-weight:var(--typography-font-weight-regular,400);';
    } else {
      crumb.setAttribute('aria-current', 'page');
    }
    root.appendChild(crumb);
  });
  return root;
}

function applyPageName() {
  const topBar = document.getElementById('ob-topbar');
  if (!topBar) return;
  if (fullPageName === null) {
    fullPageName = topBar.getAttribute('pagename') || topBar.pageName || '';
  }
  const shown = displayPageName(fullPageName);
  // Attribute first: attributeChangedCallback resets the property from it.
  topBar.setAttribute('pagename', shown);
  if (!isNarrow() && pageCrumbs && pageCrumbs.length) {
    topBar.pageName = buildCrumbNode(pageCrumbs);
  } else {
    topBar.pageName = shown;
  }
}

if (narrowMql) {
  const onChange = () => applyPageName();
  if (typeof narrowMql.addEventListener === 'function') {
    narrowMql.addEventListener('change', onChange);
  } else if (typeof narrowMql.addListener === 'function') {
    narrowMql.addListener(onChange);
  }
}

function updatePageMeta({ appTitle, pageName, pageTitles } = {}) {
  const topBar = document.getElementById('ob-topbar');
  if (!topBar) return;

  if (typeof appTitle === 'string' && appTitle.length > 0) {
    topBar.appTitle = appTitle;
    topBar.setAttribute('apptitle', appTitle);
  }
  if (typeof pageName === 'string') {
    fullPageName = pageName;
    // Use the menu's own segments so titles like "Backup / Flash Firmware" stay intact
    shortPageName =
      Array.isArray(pageTitles) && pageTitles.length ? String(pageTitles[pageTitles.length - 1]) : null;
    pageCrumbs = Array.isArray(pageTitles) && pageTitles.length ? pageTitles.map(String) : null;
    applyPageName();
  }
}

let validationObserver = null;
let iconObserver = null;
let barObserver = null;

function syncUI() {
  paletteManager.bindDom();
  sidebarManager.bindDom();
  if (!validationObserver) {
    validationObserver = watchValidationState(document.body);
  }
  if (!iconObserver) {
    iconObserver = watchLuciIcons(document.body);
  }
  if (!barObserver) {
    barObserver = watchResourceBars(document.body);
  }
  applyPageName();
}

const OpenBridgeLuCI = {
  setTheme(pref) {
    return paletteManager.setTheme(pref);
  },
  getTheme() {
    return paletteManager.getTheme();
  },
  getPreference() {
    return paletteManager.getPreference();
  },
  toggleBrilliancePopover(force) {
    return paletteManager.togglePopover(force);
  },
  toggleSidebar() {
    return sidebarManager.toggleSidebar();
  },
  setSidebarOpen(open) {
    return sidebarManager.setSidebarOpen(open);
  },
  isSidebarOpen() {
    return sidebarManager.isSidebarOpen();
  },
  updatePageMeta,
  syncUI,
};

window.OpenBridgeLuCI = OpenBridgeLuCI;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', syncUI, { once: true });
} else {
  syncUI();
}

export default OpenBridgeLuCI;
