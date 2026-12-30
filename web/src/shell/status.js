/**
 * Marks LuCI's resource bars that are nearly full, for the status colours in
 * cbi.css: [data-ob-level="caution"] from 80 %, "warning" from 95 %.
 *
 * Only bars where full is bad: storage, temp space and tracked connections.
 * Memory is left alone, as a high "Available" is good and a high "Cached" is
 * harmless. Rows are found by LuCI's own translated labels.
 */

const CAUTION_PERCENT = 80;
const WARNING_PERCENT = 95;

const translate = (text) => (typeof window._ === 'function' ? window._(text) : text);

function rowLabel(bar) {
  return bar.closest('.tr')?.firstElementChild?.textContent.trim() ?? '';
}

function isWatched(bar) {
  const label = rowLabel(bar);
  if (label === translate('Active Connections')) return true;
  // The storage table also lists other mounted drives, named by device
  const firstBar = bar.closest('.table')?.querySelector('.cbi-progressbar');
  return Boolean(firstBar) && rowLabel(firstBar) === translate('Disk space');
}

function levelOf(bar) {
  const percent = /\((\d+)\s?%\)\s*$/.exec(bar.getAttribute('title') ?? '');
  if (!percent || !isWatched(bar)) return null;
  const value = Number(percent[1]);
  if (value >= WARNING_PERCENT) return 'warning';
  return value >= CAUTION_PERCENT ? 'caution' : null;
}

function update(root) {
  root.querySelectorAll('.cbi-progressbar').forEach((bar) => {
    const level = levelOf(bar);
    if (level) bar.dataset.obLevel = level;
    else delete bar.dataset.obLevel;
  });
}

/** LuCI redraws the bars on every poll, so keep watching. */
export function watchResourceBars(root) {
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    // Not requestAnimationFrame: it is paused in background tabs
    setTimeout(() => {
      queued = false;
      update(root);
    }, 0);
  };
  const observer = new MutationObserver(queue);
  observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['title'] });
  queue();
  return observer;
}
