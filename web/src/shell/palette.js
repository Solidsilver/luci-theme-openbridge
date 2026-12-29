/**
 * OpenBridge palette & dimming manager for LuCI.
 *
 * Syncs both `<html data-obc-theme="bright|day|dusk|night">` (OpenBridge tokens)
 * and `<html data-darkmode="true|false">` (LuCI built-in dark mode contract).
 */

import { PALETTE_LABELS, labelPaletteOptions, labelDimmingButton, paletteButton, setExpanded } from './a11y.js';

export const THEME_STORAGE_KEY = 'obc-theme-pref';
export const VALID_PALETTES = Object.freeze(['night', 'dusk', 'day', 'bright']);
export const VALID_PREFS = Object.freeze(['auto', 'night', 'dusk', 'day', 'bright']);
const DARK_PALETTES = new Set(['dusk', 'night']);

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function getStoredPreference() {
  const raw = readStorage(THEME_STORAGE_KEY);
  return raw && VALID_PREFS.includes(raw) ? raw : 'auto';
}

export function resolvePalette(pref) {
  if (pref === 'auto') {
    const prefersDark =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dusk' : 'day';
  }
  return VALID_PALETTES.includes(pref) ? pref : 'day';
}

export function applyPaletteToDocument(palette, pref) {
  const root = document.documentElement;
  const isDark = DARK_PALETTES.has(palette);
  root.setAttribute('data-obc-theme', palette);
  root.setAttribute('data-darkmode', isDark ? 'true' : 'false');
  root.setAttribute('data-obc-theme-pref', pref);
  root.style.colorScheme = isDark ? 'dark' : 'light';
}

export function createPaletteManager() {
  let currentPref = getStoredPreference();
  let currentPalette = resolvePalette(currentPref);
  let popoverOpen = false;
  let syncingControls = false;

  const boundElements = new WeakSet();
  let globalListenersBound = false;

  function apply(pref, persist = true) {
    const normalizedPref = VALID_PREFS.includes(pref) ? pref : 'auto';
    currentPref = normalizedPref;
    currentPalette = resolvePalette(normalizedPref);

    if (persist) {
      writeStorage(THEME_STORAGE_KEY, normalizedPref);
    }

    applyPaletteToDocument(currentPalette, currentPref);
    syncControls();

    try {
      window.dispatchEvent(
        new CustomEvent('obc-theme-change', {
          detail: {
            preference: currentPref,
            palette: currentPalette,
            darkmode: DARK_PALETTES.has(currentPalette),
          },
        })
      );
    } catch {
      // Ignore environments without CustomEvent support
    }

    return currentPalette;
  }

  /** Under Auto the highlighted palette was picked by the system, so say so. */
  function autoDescription(toggle) {
    toggle.dataset.obDescription ??= toggle.getAttribute('description') || '';
    if (currentPref !== 'auto') return toggle.dataset.obDescription;
    return `Now: ${PALETTE_LABELS[currentPalette]}`;
  }

  function syncControls() {
    syncingControls = true;
    try {
      const menu = document.getElementById('ob-brilliance-menu');
      if (menu) {
        menu.showBrightness = false;
        menu.showPalette = true;
        menu.showAdditionalScreenControls = true;
        if (menu.variant !== 'compact') {
          menu.variant = 'compact';
        }
        if (menu.palette !== currentPalette) {
          menu.palette = currentPalette;
        }
        labelPaletteOptions(menu);
      }

      const autoToggle = document.getElementById('ob-auto-theme-toggle');
      if (autoToggle) {
        autoToggle.checked = currentPref === 'auto';
        autoToggle.description = autoDescription(autoToggle);
      }

      const topBar = document.getElementById('ob-topbar');
      if (topBar) {
        topBar.dimmingButtonActivated = popoverOpen;
        labelDimmingButton(topBar);
      }

      const loginDimBtn = document.getElementById('ob-login-dimming-btn');
      if (loginDimBtn) {
        loginDimBtn.activated = popoverOpen;
      }

      setExpanded(paletteButton, topBar ?? loginDimBtn, popoverOpen);

      const popover = document.getElementById('ob-brilliance-popover');
      if (popover) {
        popover.hidden = !popoverOpen;
        popover.classList.toggle('is-open', popoverOpen);
      }
    } finally {
      syncingControls = false;
    }
  }

  function setPopoverOpen(nextOpen) {
    const popover = document.getElementById('ob-brilliance-popover');
    if (!popover) {
      popoverOpen = false;
      return false;
    }
    popoverOpen = Boolean(nextOpen);
    syncControls();
    return popoverOpen;
  }

  function togglePopover(force) {
    const next = typeof force === 'boolean' ? force : !popoverOpen;
    return setPopoverOpen(next);
  }

  function stepPaletteBrighter() {
    const idx = VALID_PALETTES.indexOf(currentPalette);
    if (idx >= 0 && idx < VALID_PALETTES.length - 1) {
      apply(VALID_PALETTES[idx + 1], true);
    }
  }

  function bindDom() {
    const menu = document.getElementById('ob-brilliance-menu');
    if (menu && !boundElements.has(menu)) {
      boundElements.add(menu);
      menu.addEventListener('palette-changed', (event) => {
        if (syncingControls) return;
        const nextPalette = event?.detail?.value;
        if (VALID_PALETTES.includes(nextPalette)) {
          apply(nextPalette, true);
        }
      });
    }

    const autoToggle = document.getElementById('ob-auto-theme-toggle');
    if (autoToggle && !boundElements.has(autoToggle)) {
      boundElements.add(autoToggle);
      autoToggle.addEventListener('input', (event) => {
        if (syncingControls) return;
        const isAuto = Boolean(event?.detail?.checked);
        if (isAuto) {
          apply('auto', true);
        } else {
          apply(currentPalette, true);
        }
      });
    }

    const topBar = document.getElementById('ob-topbar');
    if (topBar && !boundElements.has(topBar)) {
      boundElements.add(topBar);
      topBar.addEventListener('dimming-button-clicked', () => {
        togglePopover();
      });
      topBar.addEventListener('emergency-brightness-start', () => {
        stepPaletteBrighter();
      });
    }

    if (!globalListenersBound) {
      globalListenersBound = true;

      document.addEventListener('click', (event) => {
        const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
        const clickedLoginBtn = path.some(
          (node) => node instanceof HTMLElement && node.id === 'ob-login-dimming-btn'
        );
        if (clickedLoginBtn) {
          event.stopPropagation();
          togglePopover();
        }
      });

      if (typeof window.matchMedia === 'function') {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const onSchemeChange = () => {
          if (currentPref === 'auto') {
            apply('auto', false);
          }
        };
        if (typeof mediaQuery.addEventListener === 'function') {
          mediaQuery.addEventListener('change', onSchemeChange);
        } else if (typeof mediaQuery.addListener === 'function') {
          mediaQuery.addListener(onSchemeChange);
        }
      }

      document.addEventListener('pointerdown', (event) => {
        if (!popoverOpen) return;
        const popover = document.getElementById('ob-brilliance-popover');
        if (!popover) return;
        const path = typeof event.composedPath === 'function' ? event.composedPath() : [];

        if (path.includes(popover) || popover.contains(event.target)) {
          return;
        }

        const loginBtn = document.getElementById('ob-login-dimming-btn');
        if (loginBtn && (path.includes(loginBtn) || loginBtn.contains(event.target))) {
          return;
        }

        // Let the dimming button inside <obc-top-bar> shadow DOM handle its own toggle click
        const clickedDimmingButton = path.some(
          (node) =>
            node instanceof HTMLElement &&
            (node.classList.contains('dimming-button') || node.getAttribute('part') === 'dimming-button')
        );
        if (clickedDimmingButton) {
          return;
        }

        setPopoverOpen(false);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && popoverOpen) {
          setPopoverOpen(false);
          paletteButton()?.focus();
        }
      });
    }

    syncControls();
  }

  // Apply immediately on construction to avoid any theme flash
  apply(currentPref, false);

  return {
    setTheme(pref) {
      return apply(pref, true);
    },
    getTheme() {
      return currentPalette;
    },
    getPreference() {
      return currentPref;
    },
    togglePopover,
    setPopoverOpen,
    isPopoverOpen() {
      return popoverOpen;
    },
    bindDom,
    syncControls,
  };
}
