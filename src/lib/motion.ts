import { useEffect, useRef, type RefObject } from 'react';

export const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Sets data-in once the element scrolls into view. The styles live in home.css and only hide content when JavaScript runs. */
export function useInView<T extends HTMLElement>(threshold = 0.18): RefObject<T> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.in = '';
      io.disconnect();
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref as RefObject<T>;
}

/** Calls `onProgress` with 0 to 1 while a tall element scrolls past, and mirrors it to --p. Idle while off screen. */
export function useScrollProgress<T extends HTMLElement>(onProgress?: (p: number) => void): RefObject<T> {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  useEffect(() => { cb.current = onProgress; });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      el.style.setProperty('--p', p.toFixed(4));
      cb.current?.(p);
    };
    const queue = () => { frame ||= requestAnimationFrame(read); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) addEventListener('scroll', queue, { passive: true });
      else removeEventListener('scroll', queue);
      queue();
    });
    io.observe(el);
    addEventListener('resize', queue);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);
  return ref as RefObject<T>;
}
