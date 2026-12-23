var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import './MaskRevealText.css';

/** Element the text renders as. */
export type MaskRevealTextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';

/**
 * MaskRevealText — large text that surfaces through a moving gradient mask.
 * When it scrolls into view a bright band sweeps across every line, turning
 * a quiet readable tone into an ember-to-lavender fill. Plays once or loops
 * (with a pause button). Real, selectable text; every colour the text can rest
 * on stays readable, and it falls back to one solid colour where gradient text
 * is not supported, in forced colours and before JavaScript runs.
 */
export interface MaskRevealTextProps {
  /** The text. */
  text?: string;
  /** Element to render. */
  as?: MaskRevealTextTag;
  /** 'once' reveals when it comes into view; 'loop' keeps revealing and hiding while on screen. */
  mode?: 'once' | 'loop';
  /** Length of one sweep in ms. */
  duration?: number;
  /** Wait before the first sweep, in ms. */
  delay?: number;
  /** In loop mode, how long the text rests between sweeps, in ms. */
  hold?: number;
  /** How much of the text must be visible before it starts (0–1). */
  threshold?: number;
  /** CSS font-size. Defaults to a fluid size based on the component width. */
  size?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  className?: string;
}

const MOTION = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(MOTION).matches;
const watchMotion = (update: () => void) => {
  const media = window.matchMedia(MOTION);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export default function MaskRevealText({
  text = 'Every line surfaces through a slow band of light as it scrolls into view.',
  as: Tag = 'h2',
  mode = 'once',
  duration = 1800,
  delay = 120,
  hold = 2200,
  threshold = 0.35,
  size,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'default',
  className = '',
}: MaskRevealTextProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const kick = useRef<() => void>(() => {});
  const loop = mode === 'loop';
  const opts = useRef({ loop, duration, delay, hold, paused, reduced });
  const content = text.trim();

  useEffect(() => {
    opts.current = { loop, duration: Math.max(200, duration), delay: Math.max(0, delay), hold: Math.max(0, hold), paused, reduced };
    kick.current();
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !content) return undefined;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let seen = false;
    let done = false;
    let onScreen = false;

    // 1 = resting tone, 0 = fully revealed. CSS turns it into the gradient's position.
    const paint = (v: number) => root.style.setProperty('--mrt-pos', v.toFixed(4));
    const at = (ms: number) => {
      const { loop, duration: d, delay, hold } = opts.current;
      let t = ms - delay;
      if (t <= 0) return 1;
      if (!loop) return t >= d ? 0 : 1 - easeInOut(t / d);
      t %= d * 2 + hold * 1.5;
      if (t < d) return 1 - easeInOut(t / d);
      if (t < d + hold) return 0;
      if (t < d * 2 + hold) return easeInOut((t - d - hold) / d);
      return 1;
    };
    const running = () => {
      const o = opts.current;
      return seen && onScreen && !done && !o.reduced && !(o.loop && o.paused) && !document.hidden;
    };
    const tick = (now: number) => {
      raf = 0;
      if (!running()) return;
      if (last) elapsed += Math.min(64, now - last);
      last = now;
      paint(at(elapsed));
      const o = opts.current;
      if (!o.loop && elapsed >= o.delay + o.duration) {
        done = true;
        root.dataset['state'] = 'done';
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const sync = () => {
      const o = opts.current;
      if (o.reduced) {
        // Reduced motion: the final state, at once.
        stop();
        paint(0);
        if (!o.loop) {
          done = true;
          root.dataset['state'] = 'done';
        }
        return;
      }
      if (!done) paint(at(elapsed));
      if (running()) {
        if (!raf) raf = requestAnimationFrame(tick);
      } else stop();
    };
    kick.current = sync;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        onScreen = !!entry?.isIntersecting;
        if (onScreen) seen = true;
        sync();
      },
      { threshold: Math.min(1, Math.max(0, threshold)) },
    );
    root.dataset['js'] = '';
    sync();
    io.observe(root);
    document.addEventListener('visibilitychange', sync);

    return () => {
      kick.current = () => {};
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      root.style.removeProperty('--mrt-pos');
      delete root.dataset['js'];
      delete root.dataset['state'];
    };
  }, [content, loop, threshold]);

  const vars = {
    '--mrt-accent-prop': accent,
    ...(size ? { '--mrt-size-prop': size } : {}),
  } as CSSProperties;

  return (
    <div data-mech="mask-reveal-text" ref={rootRef} className={'cg-mrt ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {content && (
        <Tag className="cg-mrt__title">
          <span className="cg-mrt__text">{content}</span>
        </Tag>
      )}
      {content && loop && (
        <button data-m="key" type="button" className="cg-mrt__pause" onClick={() => setPaused((v) => !v)}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M8 5.5v13l10.5-6.5z' : 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z'} />
          </svg>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      )}
    </div>
  );
}
`;export{e as default};