import { useEffect, useState } from 'react';

export function useTheme() {
  const [dark, setDark] = useState(() =>
    typeof document === 'undefined' ? true : document.documentElement.classList.contains('dark'),
  );
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('cg-theme', dark ? 'dark' : 'light');
    } catch {
      /* storage can be unavailable; the theme still switches */
    }
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}
