/**
 * OpenBridge sidebar & mobile drawer manager for LuCI.
 *
 * - Desktop (>= 960px): pinned left sidebar (`#ob-sidebar`) that collapses/expands
 *   via `body.ob-sidebar-collapsed`, persisted in `localStorage['ob-sidebar-collapsed']`.
 * - Mobile (< 960px): slide-over drawer via `body.ob-drawer-open`, with
 *   `#ob-sidebar-backdrop` click, link navigation, and `Escape` dismissal.
 */

import { setMenuButtonExpanded, topBarButton } from './a11y.js';

export const SIDEBAR_STORAGE_KEY = 'ob-sidebar-collapsed';
export const DESKTOP_MEDIA_QUERY = '(min-width: 960px)';

function readBoolStorage(key) {
  try {
    return window.localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function writeBoolStorage(key, value) {
  try {
    window.localStorage.setItem(key, value ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export function createSidebarManager() {
  let desktopCollapsed = readBoolStorage(SIDEBAR_STORAGE_KEY);
  let mobileDrawerOpen = false;

  const boundElements = new WeakSet();
  let globalListenersBound = false;

  const desktopMql =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(DESKTOP_MEDIA_QUERY)
      : null;

  function isDesktop() {
    return desktopMql ? desktopMql.matches : window.innerWidth >= 960;
  }

  function syncBodyClasses() {
    const body = document.body;
    if (!body) return;

    const hasSidebar = Boolean(document.getElementById('ob-sidebar'));
    const topBar = document.getElementById('ob-topbar');
    const sidebar = document.getElementById('ob-sidebar');
    const backdrop = document.getElementById('ob-sidebar-backdrop');
    const main = document.getElementById('ob-main');

    if (!hasSidebar || body.classList.contains('ob-login-page')) {
      body.classList.remove('ob-drawer-open');
      if (topBar) {
        topBar.menuButtonActivated = false;
      }
      return;
    }

    if (isDesktop()) mobileDrawerOpen = false;
    // Content under the scrim must not be reachable while the drawer is open
    if (main) main.inert = mobileDrawerOpen;
    setMenuButtonExpanded(topBar, isSidebarOpen());

    if (isDesktop()) {
      body.classList.remove('ob-drawer-open');
      body.classList.toggle('ob-sidebar-collapsed', desktopCollapsed);
      if (sidebar) {
        sidebar.setAttribute('aria-hidden', desktopCollapsed ? 'true' : 'false');
        // aria-hidden alone leaves the links focusable; inert removes them from tab order
        sidebar.inert = desktopCollapsed;
      }
      if (backdrop) {
        backdrop.setAttribute('aria-hidden', 'true');
      }
      if (topBar) {
        topBar.menuButtonActivated = false;
      }
    } else {
      body.classList.remove('ob-sidebar-collapsed');
      body.classList.toggle('ob-drawer-open', mobileDrawerOpen);
      if (sidebar) {
        sidebar.setAttribute('aria-hidden', mobileDrawerOpen ? 'false' : 'true');
        sidebar.inert = !mobileDrawerOpen;
      }
      if (backdrop) {
        backdrop.setAttribute('aria-hidden', mobileDrawerOpen ? 'false' : 'true');
      }
      if (topBar) {
        topBar.menuButtonActivated = mobileDrawerOpen;
      }
    }
  }

  function setSidebarOpen(open) {
    const wantOpen = Boolean(open);
    // Closing makes the sidebar inert, which would drop focus to <body>
    const returnFocus =
      !wantOpen && document.getElementById('ob-sidebar')?.contains(document.activeElement);
    if (isDesktop()) {
      desktopCollapsed = !wantOpen;
      writeBoolStorage(SIDEBAR_STORAGE_KEY, desktopCollapsed);
    } else {
      mobileDrawerOpen = wantOpen;
    }
    syncBodyClasses();
    if (returnFocus) {
      topBarButton(document.getElementById('ob-topbar'), '.menu-button obc-icon-button')?.focus();
    }
    return wantOpen;
  }

  function isSidebarOpen() {
    return isDesktop() ? !desktopCollapsed : mobileDrawerOpen;
  }

  function toggleSidebar() {
    return setSidebarOpen(!isSidebarOpen());
  }

  function bindDom() {
    const topBar = document.getElementById('ob-topbar');
    if (topBar && !boundElements.has(topBar)) {
      boundElements.add(topBar);
      topBar.addEventListener('menu-button-clicked', () => {
        if (!document.getElementById('ob-sidebar')) return;
        toggleSidebar();
      });
    }

    const backdrop = document.getElementById('ob-sidebar-backdrop');
    if (backdrop && !boundElements.has(backdrop)) {
      boundElements.add(backdrop);
      backdrop.addEventListener('click', () => {
        if (!isDesktop() && mobileDrawerOpen) {
          setSidebarOpen(false);
        }
      });
    }

    const sidebar = document.getElementById('ob-sidebar');
    if (sidebar && !boundElements.has(sidebar)) {
      boundElements.add(sidebar);
      sidebar.addEventListener('click', (event) => {
        if (isDesktop() || !mobileDrawerOpen) return;
        const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
        if (link && link.getAttribute('href') !== '#') {
          setSidebarOpen(false);
        }
      });
    }

    if (!globalListenersBound) {
      globalListenersBound = true;

      if (desktopMql) {
        const onBreakpointChange = () => {
          mobileDrawerOpen = false;
          syncBodyClasses();
        };
        if (typeof desktopMql.addEventListener === 'function') {
          desktopMql.addEventListener('change', onBreakpointChange);
        } else if (typeof desktopMql.addListener === 'function') {
          desktopMql.addListener(onBreakpointChange);
        }
      }

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !isDesktop() && mobileDrawerOpen) {
          setSidebarOpen(false);
        }
      });
    }

    syncBodyClasses();
  }

  return {
    toggleSidebar,
    setSidebarOpen,
    isSidebarOpen,
    isDesktop,
    bindDom,
    syncBodyClasses,
  };
}
