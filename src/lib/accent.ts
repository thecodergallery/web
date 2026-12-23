import { useSyncExternalStore } from 'react';

/** The four accents of the design system. The matching page colours live in src/index.css. */
export const ACCENTS = [
  { id: 'orange', name: 'Orange', value: '#FF5A1F' },
  { id: 'blue', name: 'Blue', value: '#2F54FF' },
  { id: 'yellow', name: 'Yellow', value: '#FFC400' },
  { id: 'green', name: 'Green', value: '#1FC46B' },
] as const;
export type Accent = (typeof ACCENTS)[number];

// The inline script in index.html sets data-accent before first paint; this mirrors it.
// The server snapshot is orange so pre-rendered HTML hydrates without a mismatch.
const listeners = new Set<() => void>();
const read = (): Accent => ACCENTS.find((a) => a.id === document.documentElement.dataset.accent) ?? ACCENTS[0];

export function setAccent(id: Accent['id']) {
  document.documentElement.dataset.accent = id;
  try {
    localStorage.setItem('cg-accent', id);
  } catch {
    /* storage can be unavailable; the accent still switches */
  }
  listeners.forEach((l) => l());
}

export function useAccent() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => ACCENTS[0],
  );
}

/** Swaps one accent for another in a component's settings. Anything that does not use it keeps its identity. */
export function recolor<T>(value: T, from: string, to: string): T {
  if (from === to) return value;
  if (typeof value === 'string') return (value.toLowerCase() === from.toLowerCase() ? to : value) as T;
  if (Array.isArray(value)) {
    const next = value.map((v) => recolor(v, from, to));
    return (next.some((v, i) => v !== value[i]) ? next : value) as T;
  }
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    const entries = Object.entries(value).map(([k, v]) => [k, recolor(v, from, to)] as const);
    return (entries.some(([k, v]) => v !== (value as Record<string, unknown>)[k]) ? Object.fromEntries(entries) : value) as T;
  }
  return value;
}
