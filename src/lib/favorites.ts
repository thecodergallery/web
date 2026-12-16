import { useEffect, useState } from 'react';

const KEY = 'cg-favorites';
const EVENT = 'cg-favorites';

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/** Components the visitor starred, kept in this browser only. */
export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setFavs(read());
    const frame = requestAnimationFrame(sync);
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  const toggle = (slug: string) => {
    const next = read().includes(slug) ? read().filter((s) => s !== slug) : [...read(), slug];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    setFavs(next);
    window.dispatchEvent(new Event(EVENT));
  };
  return { favs, isFav: (slug: string) => favs.includes(slug), toggle };
}
