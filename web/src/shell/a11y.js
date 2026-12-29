/**
 * Accessibility patches for LuCI markup and OpenBridge web components.
 *
 * - Mirrors LuCI's `.cbi-input-invalid` class onto `aria-invalid` and links the
 *   field to its description so screen readers announce validation errors.
 * - Gives the icon-only palette radios inside <obc-brilliance-menu> and the
 *   top-bar dimming button accessible names that match the rest of the UI.
 */

export const PALETTE_LABELS = Object.freeze({
  night: 'Night',
  dusk: 'Dusk',
  day: 'Day',
  bright: 'Bright',
});

/** Native <button> inside an <obc-icon-button> host. */
function innerButton(host) {
  return host?.shadowRoot?.querySelector('button') ?? null;
}

/** Native <button> of an icon button rendered in the top bar's shadow root. */
export function topBarButton(topBar, selector) {
  return innerButton(topBar?.shadowRoot?.querySelector(selector));
}

/** aria-expanded has to sit on the focusable inner button, not the host. */
export async function setExpanded(getButton, component, expanded) {
  if (!component) return;
  try {
    await component.updateComplete;
    await component.shadowRoot?.querySelector('obc-icon-button')?.updateComplete;
  } catch {
    return;
  }
  getButton()?.setAttribute('aria-expanded', expanded ? 'true' : 'false');
}

export function setMenuButtonExpanded(topBar, expanded) {
  return setExpanded(() => topBarButton(topBar, '.menu-button obc-icon-button'), topBar, expanded);
}

/** The button that opens the palette popover, on either page type. */
export function paletteButton() {
  return (
    topBarButton(document.getElementById('ob-topbar'), '.dimming-button') ??
    innerButton(document.getElementById('ob-login-dimming-btn'))
  );
}

export const PALETTE_CONTROL_LABEL = 'Day/Night';

let describedByCounter = 0;

function syncInvalidState(field) {
  const invalid = field.classList.contains('cbi-input-invalid');
  if (invalid) {
    field.setAttribute('aria-invalid', 'true');
  } else if (field.getAttribute('aria-invalid') === 'true') {
    field.removeAttribute('aria-invalid');
  }

  const container = field.closest('.cbi-value-field');
  const descr = container && container.querySelector(':scope > .cbi-value-description');
  if (!descr) return;

  if (!descr.id) {
    describedByCounter += 1;
    descr.id = `ob-descr-${describedByCounter}`;
  }
  const ids = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
  if (!ids.includes(descr.id)) {
    ids.push(descr.id);
    field.setAttribute('aria-describedby', ids.join(' '));
  }
}

const FIELD_SELECTOR = 'input, select, textarea, .cbi-dropdown';

export function watchValidationState(root = document.body) {
  if (!root || typeof MutationObserver !== 'function') return null;

  root.querySelectorAll(FIELD_SELECTOR).forEach((el) => {
    if (el.classList.contains('cbi-input-invalid')) syncInvalidState(el);
  });

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes') {
        if (m.target instanceof Element && m.target.matches(FIELD_SELECTOR)) {
          syncInvalidState(m.target);
        }
      } else {
        for (const node of m.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(FIELD_SELECTOR) && node.classList.contains('cbi-input-invalid')) {
            syncInvalidState(node);
          }
          node.querySelectorAll?.('.cbi-input-invalid').forEach(syncInvalidState);
        }
      }
    }
  });

  observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['class'],
  });
  return observer;
}

/**
 * Label the icon-only palette radios. They live in the shadow roots of
 * <obc-toggle-button-option> elements rendered by <obc-brilliance-menu>;
 * the library binds no aria-label on them, so values set here persist
 * across Lit re-renders.
 */
export async function labelPaletteOptions(menu) {
  if (!menu) return;
  try {
    await menu.updateComplete;
  } catch {
    return;
  }
  // The group pushes its own type down to every option
  const group = menu.shadowRoot?.querySelector('obc-toggle-button-group');
  if (group) group.type = 'icon-text-under';
  const options = menu.shadowRoot?.querySelectorAll('obc-toggle-button-option[value]') ?? [];
  for (const option of options) {
    const label = PALETTE_LABELS[option.getAttribute('value')];
    if (!label) continue;
    // Sun/cloud icons are ambiguous on their own: show the palette name too
    if (!option.dataset.obLabelled) {
      option.dataset.obLabelled = 'true';
      option.append(label);
    }
    try {
      await option.updateComplete;
    } catch {
      continue;
    }
    const radio = option.shadowRoot?.querySelector('[role="radio"]');
    if (radio && radio.getAttribute('aria-label') !== label) {
      radio.setAttribute('aria-label', label);
      radio.setAttribute('title', label);
    }
  }
}

/** Rename the top bar's library-provided "Dimming" button label. */
export async function labelDimmingButton(topBar) {
  if (!topBar) return;
  try {
    await topBar.updateComplete;
  } catch {
    return;
  }
  const btn = topBar.shadowRoot?.querySelector('.dimming-button');
  if (btn && btn.getAttribute('aria-label') !== PALETTE_CONTROL_LABEL) {
    btn.setAttribute('aria-label', PALETTE_CONTROL_LABEL);
    btn.setAttribute('title', PALETTE_CONTROL_LABEL);
  }
}
