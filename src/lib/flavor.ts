import { useEffect, useState } from 'react';
import { DEFAULT_FLAVOR, type Flavor } from '@/registry';

const KEY = 'cg-flavor';
const EVENT = 'cg-flavor';

function read(): Flavor {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (v && (v.lang === 'js' || v.lang === 'ts') && (v.styling === 'css' || v.styling === 'tw')) return v;
  } catch {}
  return DEFAULT_FLAVOR;
}

/** The visitor's chosen code flavour (JS/TS × CSS/Tailwind), remembered across pages and visits. */
export function useFlavor(): [Flavor, (f: Flavor) => void] {
  const [flavor, setFlavor] = useState<Flavor>(DEFAULT_FLAVOR);
  useEffect(() => {
    const sync = () => setFlavor(read());
    const frame = requestAnimationFrame(sync);
    window.addEventListener(EVENT, sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(EVENT, sync);
    };
  }, []);
  const set = (f: Flavor) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(f));
    } catch {}
    setFlavor(f);
    window.dispatchEvent(new Event(EVENT));
  };
  return [flavor, set];
}
