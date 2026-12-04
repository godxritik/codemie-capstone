import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { themeManager } from '../lib/theme.js';

export default function ThemeToggle({ manager = themeManager }) {
  const mode = useSyncExternalStore(manager.subscribe, manager.getMode);
  const isDark = mode === 'dark';
  // A native <button role="switch"> is operable with Tab + Enter/Space.
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark theme"
      onClick={manager.toggle}
      className="no-print inline-flex items-center gap-2 rounded-2xl border border-ink/10 bg-ink/[0.06] px-3 py-2 text-sm font-medium
        text-slate-100 transition-all duration-150 hover:scale-[1.03] hover:bg-ink/10 active:scale-95
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
    >
      {isDark ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
      <span>{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}
