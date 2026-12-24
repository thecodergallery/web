import { useEffect, useState } from 'react';
import type { UiStyle } from '@/registry';

const KEY = 'cg-ui-style';
const EVENT = 'cg-ui-style';

function read(): UiStyle {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === 'glass' || saved === 'soft' ? saved : 'mechanical';
  } catch {
    return 'mechanical';
  }
}

/** The look the visitor picked, remembered across pages and visits. */
export function useUiStyle(): [UiStyle, (ui: UiStyle) => void] {
  const [ui, setUi] = useState<UiStyle>('mechanical');
  useEffect(() => {
    const sync = () => setUi(read());
    const frame = requestAnimationFrame(sync);
    window.addEventListener(EVENT, sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(EVENT, sync);
    };
  }, []);
  const set = (next: UiStyle) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    setUi(next);
    window.dispatchEvent(new Event(EVENT));
  };
  return [ui, set];
}
