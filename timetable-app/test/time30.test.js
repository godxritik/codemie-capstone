import test from 'node:test';
import assert from 'node:assert/strict';

import { createThemeManager, DEFAULT_THEME, normalizeTheme } from '../frontend/src/lib/theme.js';

// Unit tests for ThemeManager (TIME-30). A fake root stands in for document.documentElement.
const fakeRoot = () => ({ attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } });

test('TIME-30: defaults to dark (existing look) and applies data-theme', () => {
  const root = fakeRoot();
  const m = createThemeManager({ root });
  assert.equal(DEFAULT_THEME, 'dark');
  assert.equal(m.getMode(), 'dark');
  assert.equal(root.attrs['data-theme'], 'dark');
});

test('TIME-30: toggles dark <-> light and updates data-theme immediately', () => {
  const root = fakeRoot();
  const m = createThemeManager({ root });
  assert.equal(m.toggle(), 'light');
  assert.equal(root.attrs['data-theme'], 'light');
  assert.equal(m.toggle(), 'dark');
  assert.equal(root.attrs['data-theme'], 'dark');
});

test('TIME-30: setMode ignores invalid values and normalizeTheme falls back', () => {
  const m = createThemeManager({ root: fakeRoot() });
  assert.equal(m.setMode('purple'), 'dark');
  assert.equal(normalizeTheme('light'), 'light');
  assert.equal(normalizeTheme(null), 'dark');
});

test('TIME-30: subscribers are notified on change only, and can unsubscribe', () => {
  const m = createThemeManager({ root: fakeRoot() });
  const seen = [];
  const off = m.subscribe((x) => seen.push(x));
  m.setMode('dark');
  m.setMode('light');
  off();
  m.setMode('dark');
  assert.deepEqual(seen, ['light']);
});

test('TIME-30: keeps prior theme when applying fails', () => {
  let fail = false;
  const root = { setAttribute() { if (fail) throw new Error('boom'); } };
  const m = createThemeManager({ root });
  fail = true;
  assert.equal(m.toggle(), 'dark');
  assert.equal(m.getMode(), 'dark');
});

test('TIME-30: works without a DOM root', () => {
  const m = createThemeManager();
  assert.equal(m.toggle(), 'light');
});
