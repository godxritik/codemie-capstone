// TIME-30: ThemeManager - single source of truth for the Light/Dark theme mode.
// Applies the mode to the document root via the `data-theme` attribute; CSS variables
// (see index.css) drive the colours. No DOM is required to unit test it: pass a fake root.

export const THEME_MODES = ['light', 'dark'];
// The app shipped dark-only before TIME-30, so dark remains the initial mode.
export const DEFAULT_THEME = 'dark';

export function normalizeTheme(value) {
  return THEME_MODES.includes(value) ? value : DEFAULT_THEME;
}

export function createThemeManager({ root = null, initial = DEFAULT_THEME } = {}) {
  let mode = DEFAULT_THEME;
  const listeners = new Set();

  function apply(next) {
    if (!root) return true;
    try {
      root.setAttribute('data-theme', next);
      return true;
    } catch {
      return false;
    }
  }

  function setMode(next) {
    if (!THEME_MODES.includes(next)) return mode;
    // Keep the prior theme active if it cannot be applied.
    if (!apply(next)) return mode;
    if (next !== mode) {
      mode = next;
      listeners.forEach((fn) => fn(mode));
    }
    return mode;
  }

  const manager = {
    getMode: () => mode,
    setMode,
    toggle: () => setMode(mode === 'dark' ? 'light' : 'dark'),
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };

  const start = normalizeTheme(initial);
  if (apply(start)) mode = start;
  return manager;
}

export const themeManager = createThemeManager({
  root: typeof document !== 'undefined' ? document.documentElement : null,
});
