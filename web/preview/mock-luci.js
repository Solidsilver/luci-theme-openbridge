/**
 * Lightweight LuCI 24.10 / 26.x runtime mock for local Vite preview.
 * Exposes `L`, `_()`, `E()`, `baseclass`, and `L.require()` so the REAL
 * `src/shell/menu-openbridge.js` executes completely unmodified.
 */

import {
  renderRouteView,
  buildUciChangesModalBody,
  buildInterfaceModalBody,
} from './views.js';

/* ============================================================================
 * 1. LuCI Global Helpers: String.prototype.format, _(), E()
 * ========================================================================== */
if (!String.prototype.format) {
  String.prototype.format = function (...args) {
    let i = 0;
    return this.replace(/%([sd%])/g, (_, spec) => {
      if (spec === '%') return '%';
      const val = args[i++];
      return val === undefined || val === null ? '' : String(val);
    });
  };
}

function _(str, ...args) {
  if (str === null || str === undefined) return '';
  const text = String(str);
  return args.length ? text.format(...args) : text;
}

function appendChildSafe(parent, child) {
  if (child === null || child === undefined || child === false) return;
  if (Array.isArray(child)) {
    for (const item of child) appendChildSafe(parent, item);
  } else if (child instanceof Node) {
    parent.appendChild(child);
  } else {
    parent.appendChild(document.createTextNode(String(child)));
  }
}

function E(tag, attrs, children) {
  // Real LuCI supports E([]) -> empty DocumentFragment
  if (Array.isArray(tag)) {
    const frag = document.createDocumentFragment();
    for (const item of tag) appendChildSafe(frag, item);
    return frag;
  }

  if (tag instanceof Node) {
    return tag;
  }

  const el = document.createElement(String(tag));

  // Signature E('div', children) without attrs object
  if (
    attrs !== null &&
    attrs !== undefined &&
    (typeof attrs !== 'object' || Array.isArray(attrs) || attrs instanceof Node)
  ) {
    children = attrs;
    attrs = null;
  }

  if (attrs && typeof attrs === 'object') {
    for (const [key, val] of Object.entries(attrs)) {
      if (val === null || val === undefined || val === false) continue;
      if (key === 'style' && typeof val === 'object') {
        Object.assign(el.style, val);
      } else if (typeof val === 'function') {
        el.addEventListener(key.replace(/^on/, '').toLowerCase(), val);
      } else if (val === true) {
        el.setAttribute(key, '');
      } else {
        el.setAttribute(key, String(val));
      }
    }
  }

  appendChildSafe(el, children);
  return el;
}

window._ = _;
window.E = E;

/* ============================================================================
 * 2. LuCI baseclass implementation
 * ========================================================================== */
const baseclass = {
  extend(props) {
    function Subclass(...args) {
      if (typeof this.__init__ === 'function') {
        this.__init__(...args);
      }
    }
    Subclass.prototype = Object.assign(Object.create(this.prototype || {}), props);
    Subclass.prototype.constructor = Subclass;
    Subclass.extend = baseclass.extend;
    Subclass.instantiate = function (args) {
      return new Subclass(...(args || []));
    };
    return Subclass;
  },
};

/* ============================================================================
 * 3. Realistic OpenWrt GL-MT6000 Menu Tree
 * ========================================================================== */
const MENU_TREE = {
  title: 'Root',
  children: {
    admin: {
      title: 'Administration',
      order: 1,
      children: {
        status: {
          title: 'Status',
          order: 10,
          children: {
            overview: { title: 'Overview', order: 1 },
            routes: { title: 'Routes', order: 20 },
            syslog: { title: 'System Log', order: 30 },
            dmesg: { title: 'Kernel Log', order: 40 },
            processes: { title: 'Processes', order: 50 },
            realtime: { title: 'Realtime Graphs', order: 60 },
          },
        },
        system: {
          title: 'System',
          order: 20,
          children: {
            system: { title: 'System', order: 1 },
            admin: { title: 'Administration', order: 10 },
            'package-manager': { title: 'Software', order: 20 },
            startup: { title: 'Startup', order: 30 },
            crontab: { title: 'Scheduled Tasks', order: 40 },
            mounts: { title: 'Mount Points', order: 50 },
            leds: { title: 'LED Configuration', order: 60 },
            flash: { title: 'Backup / Flash Firmware', order: 70 },
            reboot: { title: 'Reboot', order: 90 },
          },
        },
        network: {
          title: 'Network',
          order: 30,
          children: {
            network: { title: 'Interfaces', order: 10 },
            wireless: { title: 'Wireless', order: 20 },
            switch: { title: 'Switch', order: 30 },
            dhcp: { title: 'DHCP and DNS', order: 40 },
            hosts: { title: 'Hostnames', order: 50 },
            routes: { title: 'Static Routes', order: 60 },
            diagnostics: { title: 'Diagnostics', order: 70 },
            firewall: {
              title: 'Firewall',
              order: 80,
              children: {
                zones: { title: 'General Settings', order: 10 },
                forwards: { title: 'Port Forwards', order: 20 },
                rules: { title: 'Traffic Rules', order: 30 },
                nat: { title: 'NAT Rules', order: 40 },
                custom: { title: 'Custom Rules', order: 50 },
              },
            },
          },
        },
        services: {
          title: 'Services',
          order: 40,
          children: {
            adguardhome: { title: 'AdGuard Home', order: 10 },
            ddns: { title: 'Dynamic DNS', order: 20 },
            sqm: { title: 'SQM QoS', order: 30 },
          },
        },
        vpn: {
          title: 'VPN',
          order: 50,
          children: {
            wireguard: { title: 'WireGuard', order: 10 },
          },
        },
        logout: {
          title: 'Logout',
          order: 90,
          action: { type: 'call' },
        },
      },
    },
  },
};

/* ============================================================================
 * 4. LuCI Mock Runtime (`window.L`)
 * ========================================================================== */
const dom = {
  create: E,
  content(node, content) {
    if (!node) return node;
    node.innerHTML = '';
    appendChildSafe(node, content);
    return node;
  },
  append(node, content) {
    if (!node) return node;
    appendChildSafe(node, content);
    return node;
  },
  elem(e) {
    return e instanceof Node;
  },
  isEmpty(node) {
    return !node || !node.firstChild;
  },
};

const ui = {
  menu: {
    load() {
      return Promise.resolve(MENU_TREE);
    },
    getChildren(node) {
      if (!node || !node.children) return [];
      return Object.entries(node.children)
        .filter(([, child]) => child && child.title)
        .map(([name, child]) => Object.assign({}, child, { name }))
        .sort((a, b) => (a.order ?? 1000) - (b.order ?? 1000));
    },
    flushCache() {
      return Promise.resolve();
    },
  },

  showModal(title, children, ...extraClasses) {
    const overlay = document.getElementById('modal_overlay');
    if (!overlay) return null;

    const modal = E('div', {
      class: ['modal', ...extraClasses.filter(Boolean)].join(' '),
      role: 'dialog',
    });

    if (title) {
      modal.appendChild(E('h4', {}, [title]));
    }
    appendChildSafe(modal, children);

    overlay.innerHTML = '';
    overlay.appendChild(modal);
    document.body.classList.add('modal-overlay-active');
    return modal;
  },

  hideModal() {
    const overlay = document.getElementById('modal_overlay');
    document.body.classList.remove('modal-overlay-active');
    if (overlay) {
      overlay.innerHTML = '';
    }
  },

  showIndicator(id, label, handler, style) {
    const container = document.getElementById('indicators');
    if (!container) return null;

    let badge = container.querySelector(`[data-indicator="${CSS.escape(id)}"]`);
    if (!badge) {
      badge = E('span', { 'data-indicator': id });
      container.appendChild(badge);
    }

    badge.textContent = label;
    badge.setAttribute('data-style', style || 'inactive');

    if (typeof handler === 'function') {
      badge.setAttribute('data-clickable', '');
      badge.setAttribute('role', 'button');
      badge.setAttribute('tabindex', '0');
      badge.onclick = handler;
      badge.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler(e);
        }
      };
    } else {
      badge.removeAttribute('data-clickable');
      badge.removeAttribute('role');
      badge.removeAttribute('tabindex');
      badge.onclick = null;
      badge.onkeydown = null;
    }

    return badge;
  },

  hideIndicator(id) {
    const container = document.getElementById('indicators');
    if (!container) return;
    const badge = container.querySelector(`[data-indicator="${CSS.escape(id)}"]`);
    if (badge) badge.remove();
  },

  addNotification(title, children, ...classes) {
    const host = document.getElementById('ob-preview-banner');
    if (!host) return null;

    const alert = E('div', {
      class: ['alert-message', ...classes.filter(Boolean)].join(' '),
    }, [
      E('button', {
        type: 'button',
        class: 'close',
        'aria-label': 'Dismiss',
        click: () => alert.remove(),
      }, ['×']),
      title ? E('h4', {}, [title]) : null,
      E('p', {}, children),
    ]);

    host.innerHTML = '';
    host.appendChild(alert);
    return alert;
  },
};

const env = {
  dispatchpath: ['admin', 'status', 'overview'],
  requestpath: ['admin', 'status', 'overview'],
  lang: 'en',
  hostname: 'GL-MT6000',
  scriptname: '/cgi-bin/luci',
  media_base: '/src/styles',
  resource_base: '/src/shell',
};

const moduleCache = new Map();

function loadLuciModule(name, source) {
  const deps = [];
  const requireRegex = /['"]require\s+([a-zA-Z0-9_.-]+)['"]\s*;?/g;
  let match;
  while ((match = requireRegex.exec(source)) !== null) {
    deps.push(match[1]);
  }

  return Promise.all(deps.map((dep) => L.require(dep))).then((resolvedDeps) => {
    const argNames = deps.map((dep) => dep.split('.').pop());
    const factory = new Function(...argNames, source);
    const exported = factory(...resolvedDeps);
    if (typeof exported === 'function' && typeof exported.instantiate === 'function') {
      return exported.instantiate();
    }
    return exported;
  });
}

const L = {
  env,
  ui,
  dom,
  url(...parts) {
    const cleaned = parts
      .filter((p) => p !== null && p !== undefined && p !== '')
      .map((p) => String(p).replace(/^\/+|\/+$/g, ''))
      .filter(Boolean);
    return '#/' + cleaned.join('/');
  },
  require(name) {
    if (name === 'baseclass') return Promise.resolve(baseclass);
    if (name === 'ui') return Promise.resolve(ui);
    if (name === 'dom') return Promise.resolve(dom);
    if (name === 'menu-openbridge') {
      if (!moduleCache.has(name)) {
        const loader = fetch('/src/shell/menu-openbridge.js')
          .then((res) => {
            if (!res.ok) {
              throw new Error(`Failed to fetch menu-openbridge.js (${res.status})`);
            }
            return res.text();
          })
          .then((source) => loadLuciModule(name, source));
        moduleCache.set(name, loader);
      }
      return moduleCache.get(name);
    }
    return Promise.reject(new Error(`Mock LuCI: unknown module "${name}"`));
  },
};

window.L = L;

/* ============================================================================
 * 5. Indicators & Interactive Preview State
 * ========================================================================== */
let autoRefreshOn = true;
let unsavedCount = 3;
let menuInstance = null;
let currentRoute = 'admin/status/overview';

function renderIndicators() {
  ui.showIndicator(
    'poll-status',
    autoRefreshOn ? 'Auto Refresh on' : 'Auto Refresh off',
    () => {
      autoRefreshOn = !autoRefreshOn;
      renderIndicators();
    },
    autoRefreshOn ? 'active' : 'inactive'
  );

  if (unsavedCount > 0) {
    ui.showIndicator(
      'uci-changes',
      `Unsaved Changes: ${unsavedCount}`,
      () => openUciModal(),
      'active'
    );
  } else {
    ui.hideIndicator('uci-changes');
  }
}

function openUciModal() {
  ui.showModal(
    `Unsaved Changes: ${unsavedCount || 3}`,
    buildUciChangesModalBody(previewContext),
    'uci-dialog'
  );
}

function openInterfaceModal(iface) {
  ui.showModal(
    `Interfaces » ${iface.name.toUpperCase()}`,
    buildInterfaceModalBody(iface, previewContext),
    'cbi-modal'
  );
}

function notify(message, variant = 'info') {
  ui.addNotification(null, [message], variant);
}

/* ============================================================================
 * 6. Login (`sysauth.ut`) Preview Mode
 * ========================================================================== */
const OPENWRT_LOGO_PATH =
  'm255.9 267.3c-19.2-.3-35 14.9-35.3 34.1s14.9 35 34.1 35.3h1.3c19.2-.3 34.5-16.2 34.1-35.3-.4-18.7-15.5-33.8-34.2-34.1M42.6 88.7l36.2 36.2c47-47.1 110.7-73.4 177.2-73.3 66.5-.1 130.3 26.4 177.2 73.3l36.2-36.2C414.8 34 339.3 0 256 0 172.6 0 97.1 34 42.6 88.7m65.2 65.2 36.2 36.2c29.7-29.7 70-46.4 112-46.4s82.3 16.6 112 46.4l36.2-36.2C366.3 116 313.8 92.2 256 92.2S145.7 116 107.8 153.9m64.8 64.9 36.2 36.2c26-26 68.3-26 94.3 0l36.2-36.2c-22-22.1-52.1-34.5-83.3-34.3-32.3-.1-61.8 13-83.4 34.3m211.6-9.9c19.8 27 30.5 59.7 30.5 93.2 0 87.6-71.3 158.8-158.8 158.8-87.6 0-158.8-71.3-158.8-158.8 0-34.8 11.3-67 30.5-93.2l-36.5-36.5C61.8 209.3 45.9 255 46 302.1 46 417.7 140.3 512 255.9 512s209.9-94.3 209.9-209.9c0-48.9-17.1-94-45-129.7z';

function createOpenWrtLogo() {
  const svgNs = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNs, 'svg');
  svg.setAttribute('class', 'ob-brand-logo');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(svgNs, 'path');
  path.setAttribute('d', OPENWRT_LOGO_PATH);
  svg.appendChild(path);
  return svg;
}

let loginErrorVisible = false;

function renderLoginScreen() {
  const mount = document.getElementById('ob-login-mount');
  const topbar = document.getElementById('ob-topbar');
  const shell = document.getElementById('ob-shell');
  if (!mount) return;

  if (topbar) {
    topbar.hidden = true;
    topbar.style.display = 'none';
  }
  if (shell) {
    shell.hidden = true;
    shell.style.display = 'none';
  }

  document.body.classList.add('ob-login-page');
  document.body.dataset.page = 'sysauth';
  mount.hidden = false;
  mount.style.display = 'flex';
  mount.style.flexDirection = 'column';
  mount.style.flex = '1 1 auto';
  mount.innerHTML = '';

  const errorBanner = E('div', {
    class: 'alert-message error',
    style: { display: loginErrorVisible ? '' : 'none' },
  }, ['Invalid username and/or password! Please try again.']);

  const userInput = E('input', {
    name: 'luci_username',
    id: 'luci_username',
    type: 'text',
    autocomplete: 'username',
    value: 'root',
  });

  const passInput = E('input', {
    name: 'luci_password',
    id: 'luci_password',
    type: 'password',
    autocomplete: 'current-password',
    placeholder: 'Enter router password',
  });

  const loginForm = E('form', {
    method: 'post',
    class: 'cbi-map',
    submit: (e) => {
      e.preventDefault();
      if (passInput.value === 'bad') {
        loginErrorVisible = true;
        errorBanner.style.display = '';
        return;
      }
      loginErrorVisible = false;
      exitLoginPreview();
      navigate('admin/status/overview');
    },
  }, [
    E('div', { class: 'cbi-section' }, [
      E('div', { class: 'cbi-section-node' }, [
        E('div', { class: 'cbi-value' }, [
          E('label', { class: 'cbi-value-title', for: 'luci_username' }, ['Username']),
          E('div', { class: 'cbi-value-field' }, [userInput]),
        ]),
        E('div', { class: 'cbi-value' }, [
          E('label', { class: 'cbi-value-title', for: 'luci_password' }, ['Password']),
          E('div', { class: 'cbi-value-field' }, [passInput]),
        ]),
      ]),
    ]),
    E('button', {
      type: 'submit',
      class: 'btn cbi-button cbi-button-positive important ob-login-submit',
    }, ['Log in']),
  ]);

  const loginShell = E('div', { class: 'ob-login-shell' }, [
    E('header', { class: 'ob-login-topbar' }, [
      E('div', { class: 'ob-login-topbar-brand' }, [
        createOpenWrtLogo(),
        E('span', {}, ['GL-MT6000']),
      ]),
      E('div', { class: 'ob-login-topbar-actions' }, [
        E('button', {
          type: 'button',
          class: 'btn cbi-button cbi-button-neutral',
          title: 'Toggle authentication error banner for visual testing',
          click: () => {
            loginErrorVisible = !loginErrorVisible;
            errorBanner.style.display = loginErrorVisible ? '' : 'none';
          },
        }, ['Toggle Error']),
        E('obc-icon-button', {
          id: 'ob-login-dimming-btn',
          variant: 'flat',
          'aria-label': 'Display palette',
        }, [E('obi-palette-day-night-iec', {})]),
      ]),
    ]),
    E('main', { class: 'ob-login-stage' }, [
      E('section', { class: 'ob-login-card' }, [
        E('div', { class: 'ob-login-header' }, [
          E('div', { class: 'ob-login-badge', 'aria-hidden': 'true' }, [
            createOpenWrtLogo(),
          ]),
          E('div', { class: 'ob-login-title-group' }, [
            E('h1', { class: 'ob-login-title' }, ['Authorization Required']),
            E('p', { class: 'ob-login-subtitle' }, ['GL-MT6000 · GL.iNet GL-MT6000']),
          ]),
        ]),
        E('div', { class: 'ob-login-body' }, [
          errorBanner,
          loginForm,
        ]),
      ]),
    ]),
    E('footer', { class: 'ob-login-footer' }, [
      E('span', {}, [
        'Powered by ',
        E('a', { href: 'https://github.com/openwrt/luci', target: '_blank', rel: 'noreferrer' }, [
          'LuCI openwrt-26.12 branch (26.328.42100~a4e91c0)',
        ]),
        ' / ',
        E('a', { href: 'https://openwrt.org/', target: '_blank', rel: 'noreferrer' }, [
          'OpenWrt 26.12.6 (r28427-6df0e3d02a)',
        ]),
      ]),
    ]),
  ]);

  mount.appendChild(loginShell);

  // Re-bind #ob-login-dimming-btn to openbridge-shell.js brilliance popover
  if (window.OpenBridgeLuCI && typeof window.OpenBridgeLuCI.syncUI === 'function') {
    window.OpenBridgeLuCI.syncUI();
  }
  passInput.focus();
}

function exitLoginPreview() {
  const mount = document.getElementById('ob-login-mount');
  const topbar = document.getElementById('ob-topbar');
  const shell = document.getElementById('ob-shell');
  document.body.classList.remove('ob-login-page');
  if (mount) {
    mount.hidden = true;
    mount.style.display = '';
    mount.innerHTML = '';
  }
  if (topbar) {
    topbar.hidden = false;
    topbar.style.display = '';
  }
  if (shell) {
    shell.hidden = false;
    shell.style.display = '';
  }
  if (window.OpenBridgeLuCI && typeof window.OpenBridgeLuCI.syncUI === 'function') {
    window.OpenBridgeLuCI.syncUI();
  }
}

/* ============================================================================
 * 7. Route Resolution & Navigation
 * ========================================================================== */
function findTitleForPath(path) {
  const segs = path.split('/').filter(Boolean);
  let node = MENU_TREE;
  let title = 'Status';
  for (const seg of segs) {
    node = node && node.children ? node.children[seg] : null;
    if (node && node.title) title = node.title;
  }
  return title;
}

function normalizePath(raw) {
  let cleaned = String(raw || '')
    .replace(/^#\/?/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
  if (!cleaned || cleaned === 'admin' || cleaned === 'admin/status') {
    return 'admin/status/overview';
  }
  if (cleaned === 'admin/network/firewall') {
    return 'admin/network/firewall/zones';
  }
  return cleaned;
}

function navigate(rawPath, updateHash = true) {
  const path = normalizePath(rawPath);
  currentRoute = path;

  if (updateHash && window.location.hash !== `#/${path}`) {
    window.history.replaceState(null, '', `#/${path}`);
  }

  ui.hideModal();

  if (path === 'login' || path === 'sysauth' || path === 'admin/logout') {
    renderLoginScreen();
    return;
  }

  if (document.body.classList.contains('ob-login-page')) {
    exitLoginPreview();
  }

  const segs = path.split('/').filter(Boolean);
  L.env.dispatchpath = segs;
  L.env.requestpath = segs;
  document.body.dataset.page = segs.join('-');

  const banner = document.getElementById('ob-preview-banner');
  if (banner) banner.innerHTML = '';

  const viewEl = document.getElementById('view');
  if (viewEl) {
    viewEl.innerHTML = '';
    viewEl.appendChild(renderRouteView(path, findTitleForPath(path), previewContext));
  }

  if (menuInstance && typeof menuInstance.render === 'function') {
    menuInstance.render(MENU_TREE);
  }
}

const previewContext = {
  navigate,
  openUciModal,
  openInterfaceModal,
  hideModal: () => ui.hideModal(),
  notify,
  setUnsavedCount(count) {
    unsavedCount = count;
    renderIndicators();
  },
  enterLoginPreview() {
    navigate('login');
  },
};

/* ============================================================================
 * 8. Boot Preview Harness
 * ========================================================================== */
function boot() {
  renderIndicators();

  // Dismiss modal on overlay click or Escape
  const overlay = document.getElementById('modal_overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) ui.hideModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('modal-overlay-active')) {
      ui.hideModal();
    }
  });

  // Close open custom .cbi-dropdown menus when clicking outside
  document.addEventListener('click', (e) => {
    const openDropdowns = document.querySelectorAll('.cbi-dropdown[open]');
    openDropdowns.forEach((dd) => {
      if (!(e.target instanceof Node) || !dd.contains(e.target)) {
        dd.removeAttribute('open');
      }
    });
  });

  // Intercept sidebar / tabmenu / modemenu hash links for instant navigation
  document.addEventListener('click', (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href^="#/"]') : null;
    if (!link) return;
    e.preventDefault();
    navigate(link.getAttribute('href'));
  });

  window.addEventListener('hashchange', () => {
    navigate(window.location.hash, false);
  });

  // Set initial route BEFORE instantiating real menu-openbridge.js
  const initialPath = normalizePath(window.location.hash);
  if (initialPath !== 'login' && initialPath !== 'sysauth' && initialPath !== 'admin/logout') {
    const segs = initialPath.split('/').filter(Boolean);
    L.env.dispatchpath = segs;
    L.env.requestpath = segs;
  }

  L.require('menu-openbridge').then((instance) => {
    menuInstance = instance;
    navigate(initialPath, false);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
