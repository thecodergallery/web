var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='mask-reveal-text'] {
  --m-a: var(--mrt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='mask-reveal-text'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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

const C = {
  root: "group/mrt relative box-border grid gap-3.5 w-full max-w-full min-w-0 [container-type:inline-size] p-[clamp(18px,4vw,44px)] rounded-[16px] overflow-hidden isolate bg-[color:var(--mrt-bg)] text-[color:var(--mrt-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--mrt-accent:var(--cg-accent,var(--mrt-accent-prop,#ff5a1f))] [--mrt-focus:var(--cg-focus,var(--mrt-accent))] data-[theme=dark]:[--mrt-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--mrt-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--mrt-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--mrt-line:#6a5d7a] data-[theme=dark]:[--mrt-c1:var(--mrt-accent)] data-[theme=dark]:[--mrt-c2:color-mix(in_oklab,var(--mrt-accent)_45%,#ffd36b)] data-[theme=dark]:[--mrt-c3:color-mix(in_oklab,var(--mrt-accent)_30%,#d6bcff)] data-[theme=dark]:[--mrt-band:#fff3e6] data-[theme=dark]:[--mrt-dim:#a597b5] data-[theme=dark]:[--mrt-glow:color-mix(in_oklab,var(--mrt-accent)_16%,transparent)] data-[theme=light]:[--mrt-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--mrt-fg:var(--cg-fg,#101011)] data-[theme=light]:[--mrt-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--mrt-line:#8a8094] data-[theme=light]:[--mrt-c1:color-mix(in_oklab,var(--mrt-accent)_58%,#000)] data-[theme=light]:[--mrt-c2:color-mix(in_oklab,var(--mrt-accent)_35%,#5a3a00)] data-[theme=light]:[--mrt-c3:color-mix(in_oklab,var(--mrt-accent)_25%,#4a249c)] data-[theme=light]:[--mrt-band:#22132e] data-[theme=light]:[--mrt-dim:#655b70] data-[theme=light]:[--mrt-glow:color-mix(in_oklab,var(--mrt-accent)_14%,transparent)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(90%_130%_at_0%_0%,var(--mrt-glow),transparent_62%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",
  title: "m-0 min-w-0 [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:var(--mrt-size-prop,clamp(2rem,8.5cqi,5.25rem))] [font-weight:750] leading-[1.1] tracking-[-0.025em] [overflow-wrap:break-word] text-balance text-[color:var(--mrt-fg)]",
  text: "py-[0.04em] px-[0.03em] text-[color:var(--mrt-fg)] [-webkit-box-decoration-break:clone] [box-decoration-break:clone] selection:bg-[color:var(--mrt-c1)] selection:text-[color:var(--mrt-bg)] selection:[-webkit-text-fill-color:var(--mrt-bg)] supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:[background-image:linear-gradient(100deg,var(--mrt-c1)_0%,var(--mrt-c2)_16%,var(--mrt-c3)_33%,var(--mrt-c3)_36%,var(--mrt-band)_43%,var(--mrt-dim)_50%,var(--mrt-dim)_100%)] supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:[background-size:250%_100%] supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:bg-no-repeat supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:[background-position:calc(var(--mrt-pos,0)_*_100%)_50%] supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:[-webkit-background-clip:text] supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:[background-clip:text] supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:text-transparent supports-[(background-clip:text)_or_(-webkit-background-clip:text)]:group-data-[js]/mrt:[-webkit-text-fill-color:transparent] forced-colors:[background:none] forced-colors:text-[color:CanvasText] forced-colors:[-webkit-text-fill-color:CanvasText] forced-colors:group-data-[js]/mrt:[background:none] forced-colors:group-data-[js]/mrt:text-[color:CanvasText] forced-colors:group-data-[js]/mrt:[-webkit-text-fill-color:CanvasText]",
  pause: "justify-self-end inline-flex items-center gap-2 min-w-11 min-h-11 px-4 py-0 border border-[color:var(--mrt-line)] rounded-[10px] bg-transparent text-[color:var(--mrt-muted)] [font:500_14px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] hover:text-[color:var(--mrt-fg)] hover:border-[color:var(--mrt-c1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mrt-focus)] motion-reduce:invisible motion-reduce:[transition:none] forced-colors:border-[color:ButtonText] forced-colors:text-[color:ButtonText]",
};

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
    <div data-mech="mask-reveal-text" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {content && (
        <Tag className={C.title}>
          <span className={C.text}>{content}</span>
        </Tag>
      )}
      {content && loop && (
        <button data-m="key" type="button" className={C.pause} onClick={() => setPaused((v) => !v)}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M8 5.5v13l10.5-6.5z' : 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z'} />
          </svg>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      )}
    <style>{mech}</style></div>
  );
}
`;export{e as default};