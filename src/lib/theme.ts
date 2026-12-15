import { useSyncExternalStore } from 'react';

// The inline script in index.html sets the class before first paint; this mirrors it.
// The server snapshot is "light" so pre-rendered HTML hydrates without a mismatch.
const listeners = new Set<() => void>();
const isDark = () => document.documentElement.classList.contains('dark');

export function useTheme() {
  const dark = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    isDark,
    () => false,
  );
  const toggle = () => {
    const next = !isDark();
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('cg-theme', next ? 'dark' : 'light');
    } catch {
      /* storage can be unavailable; the theme still switches */
    }
    listeners.forEach((l) => l());
  };
  return { dark, toggle };
}
