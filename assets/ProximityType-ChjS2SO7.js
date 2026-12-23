var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='proximity-type'] {
  --m-a: var(--pxt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='proximity-type'][data-theme='light'] {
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

/** Element the heading renders as. */
export type ProximityTypeTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';

/**
 * ProximityType — a large heading whose letters gain weight and width as a
 * cursor, pen or finger comes near, with a soft falloff. Uses the variable
 * font axes (wght, wdth) when the font has them and falls back to a gentle
 * scale, stroke and colour swell when it does not. Every letter keeps a box
 * sized for its boldest state, so the line never reflows. Screen readers get
 * the text once.
 */
export interface ProximityTypeProps {
  /** The heading text. Lines wrap between words. */
  text?: string;
  /** Element to render. */
  as?: ProximityTypeTag;
  /** CSS font-family. Defaults to --cg-font-display, then common variable fonts. */
  font?: string;
  /** CSS font-size. Defaults to a fluid size based on the component width. */
  size?: string;
  /** Reach of the pointer in px. */
  radius?: number;
  /** Weight of letters at rest (wght axis, 100–1000). */
  minWeight?: number;
  /** Weight of the letter right under the pointer. */
  maxWeight?: number;
  /** Width (wdth axis, %) of the letter under the pointer. 100 turns width off. */
  stretch?: number;
  /** A slow wave moves through the letters when nobody is pointing. Adds a pause button; off with reduced motion. */
  idle?: boolean;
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
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const ease = (t: number) => t * t * (3 - 2 * t);

const C = {
  root: "group/pxt relative box-border grid gap-3.5 w-full max-w-full min-w-0 [container-type:inline-size] p-[clamp(18px,4vw,44px)] rounded-[16px] overflow-hidden isolate bg-[color:var(--pxt-bg)] text-[color:var(--pxt-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [touch-action:pan-y_pinch-zoom] [--pxt-accent:var(--cg-accent,var(--pxt-accent-prop,#ff5a1f))] [--pxt-focus:var(--cg-focus,var(--pxt-accent))] [--pxt-font:var(--pxt-font-prop,var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] data-[theme=dark]:[--pxt-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--pxt-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--pxt-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--pxt-line:#5b6884] data-[theme=dark]:[--pxt-hot:var(--pxt-accent)] data-[theme=dark]:[--pxt-halo:color-mix(in_oklab,var(--pxt-accent)_55%,transparent)] data-[theme=dark]:[--pxt-glow:color-mix(in_oklab,var(--pxt-accent)_20%,transparent)] data-[theme=light]:[--pxt-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--pxt-fg:var(--cg-fg,#101011)] data-[theme=light]:[--pxt-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--pxt-line:#7b8597] data-[theme=light]:[--pxt-hot:color-mix(in_oklab,var(--pxt-accent)_52%,#000)] data-[theme=light]:[--pxt-halo:transparent] data-[theme=light]:[--pxt-glow:color-mix(in_oklab,var(--pxt-accent)_22%,transparent)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),var(--pxt-glow),transparent_70%)] before:opacity-[var(--glow,0)] after:content-[''] after:absolute after:inset-0 after:z-[-1] after:pointer-events-none after:[background:radial-gradient(60%_90%_at_0%_100%,color-mix(in_oklab,var(--pxt-accent)_8%,transparent),transparent_70%)] data-[decoration=none]:before:hidden data-[decoration=none]:after:hidden forced-colors:before:hidden forced-colors:after:hidden",
  title: "m-0 min-w-0 [font-family:var(--pxt-font)] text-[length:var(--pxt-size-prop,clamp(2.25rem,10.5cqi,6.5rem))] [font-weight:var(--pxt-wmin)] [font-optical-sizing:auto] leading-[1.06] tracking-normal text-[color:var(--pxt-fg)]",
  sr: "sr-only",
  vis: "inline",
  word: "inline-flex flex-wrap max-w-full",
  ch: "relative block",
  ghost: "block invisible [font-weight:var(--pxt-wmax)] [font-variation-settings:'wght'_var(--pxt-wmax),'wdth'_var(--pxt-smax)] whitespace-pre select-none",
  glyph: "absolute inset-0 block text-center whitespace-pre text-[color:color-mix(in_oklab,var(--pxt-hot)_var(--pp,0%),var(--pxt-fg))] [font-variation-settings:'wght'_var(--w,var(--pxt-wmin)),'wdth'_var(--s,100)] [text-shadow:0_0_0.32em_color-mix(in_oklab,var(--pxt-halo)_var(--pp,0%),transparent)] origin-[50%_78%] group-data-[decoration=none]/pxt:[text-shadow:none] group-data-[mode=fallback]/pxt:[transform:translateY(calc(var(--p,0)_*_-0.045em))_scale(calc(1_+_var(--p,0)_*_0.08))] group-data-[mode=fallback]/pxt:[-webkit-text-stroke:calc(var(--p,0)_*_0.03em)_currentColor] motion-reduce:group-data-[mode=fallback]/pxt:[transform:none] forced-colors:text-[color:CanvasText] forced-colors:[text-shadow:none] forced-colors:[-webkit-text-stroke:0]",
  probe: "absolute top-0 left-0 invisible pointer-events-none whitespace-nowrap [font-family:var(--pxt-font)] [font-size:48px] font-normal leading-none",
  pause: "justify-self-end inline-flex items-center gap-2 min-w-11 min-h-11 px-4 py-0 border border-[color:var(--pxt-line)] rounded-[10px] bg-transparent text-[color:var(--pxt-muted)] [font:500_14px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] hover:text-[color:var(--pxt-fg)] hover:border-[color:var(--pxt-hot)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pxt-focus)] motion-reduce:invisible motion-reduce:[transition:none] forced-colors:border-[color:ButtonText] forced-colors:text-[color:ButtonText]",
};

export default function ProximityType({
  text = 'Letters lean in when you come close',
  as: Tag = 'h2',
  font,
  size,
  radius = 170,
  minWeight = 320,
  maxWeight = 860,
  stretch = 112,
  idle = false,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'default',
  className = '',
}: ProximityTypeProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glyphRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const kick = useRef<() => void>(() => {});
  const lo = clamp(Math.min(minWeight, maxWeight), 1, 1000);
  const hi = clamp(Math.max(minWeight, maxWeight), 1, 1000);
  const wide = clamp(stretch, 25, 200);
  const opts = useRef({ radius, lo, hi, wide, idle, paused, reduced });

  useEffect(() => {
    opts.current = { radius: Math.max(20, radius), lo, hi, wide, idle, paused, reduced };
    kick.current();
  });

  const words = text.trim() ? text.trim().split(/\\s+/) : [];
  const count = words.reduce((n, w) => n + Array.from(w).length, 0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !count) return undefined;
    const cells = cellRefs.current.slice(0, count);
    const glyphs = glyphRefs.current.slice(0, count);
    const cx = new Float32Array(count);
    const cy = new Float32Array(count);
    const p = new Float32Array(count);
    const ptr = { x: 0, y: 0, near: false };
    let glow = 0;
    let raf = 0;
    let onScreen = false;
    let alive = true;

    // Does the font respond to the wght axis? If not, the CSS switches to the scale/colour fallback.
    const detect = () => {
      const probe = probeRef.current;
      if (!probe || !alive) return;
      probe.style.fontVariationSettings = '"wght" 100';
      const thin = probe.getBoundingClientRect().width;
      probe.style.fontVariationSettings = '"wght" 900';
      const bold = probe.getBoundingClientRect().width;
      probe.style.fontVariationSettings = '';
      root.dataset['mode'] = Math.abs(bold - thin) > 0.5 ? 'variable' : 'fallback';
    };
    // Letter centres relative to the root. Cells never move (their size is fixed), so this only changes on resize.
    const measure = () => {
      if (!alive) return;
      const r = root.getBoundingClientRect();
      cells.forEach((cell, i) => {
        if (!cell) return;
        const c = cell.getBoundingClientRect();
        cx[i] = c.left - r.left + c.width / 2;
        cy[i] = c.top - r.top + c.height / 2;
      });
    };
    const write = (i: number, v: number) => {
      const g = glyphs[i];
      if (!g) return;
      const { lo, hi, wide } = opts.current;
      g.style.setProperty('--p', v.toFixed(3));
      g.style.setProperty('--pp', (v * 100).toFixed(1) + '%');
      g.style.setProperty('--w', (lo + (hi - lo) * v).toFixed(1));
      g.style.setProperty('--s', (100 + (wide - 100) * v).toFixed(2));
    };

    const tick = (now: number) => {
      raf = 0;
      if (!onScreen || document.hidden) return;
      const o = opts.current;
      const wave = o.idle && !o.paused && !o.reduced && !ptr.near;
      const span = root.clientWidth;
      const waveX = ((now / 5200) % 1) * (span + o.radius * 2) - o.radius;
      const waveY = root.clientHeight / 2;
      const k = o.reduced ? 1 : 0.2;
      let busy = wave;
      for (let i = 0; i < count; i++) {
        let target = 0;
        if (ptr.near) {
          const d = Math.hypot((cx[i] ?? 0) - ptr.x, ((cy[i] ?? 0) - ptr.y) * 1.25);
          target = d < o.radius ? ease(1 - d / o.radius) : 0;
        } else if (wave) {
          const d = Math.abs((cx[i] ?? 0) - waveX);
          const reach = o.radius * 1.2;
          target = d < reach ? 0.55 * ease(1 - d / reach) : 0;
        }
        const cur = p[i] ?? 0;
        let next = cur + (target - cur) * k;
        if (Math.abs(target - next) < 0.003) next = target;
        else busy = true;
        if (next !== cur) {
          p[i] = next;
          write(i, next);
        }
      }
      const glowTarget = ptr.near ? 1 : wave ? 0.55 : 0;
      let g = glow + (glowTarget - glow) * (o.reduced ? 1 : 0.12);
      if (Math.abs(glowTarget - g) < 0.004) g = glowTarget;
      else busy = true;
      if (wave) {
        root.style.setProperty('--mx', waveX.toFixed(1) + 'px');
        root.style.setProperty('--my', waveY.toFixed(1) + 'px');
      }
      if (g !== glow) {
        glow = g;
        root.style.setProperty('--glow', g.toFixed(3));
      }
      if (busy) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && alive && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };
    kick.current = () => {
      // New weights or modes: repaint every letter at its current value, then let the loop settle.
      for (let i = 0; i < count; i++) write(i, p[i] ?? 0);
      start();
    };

    const onPointer = (e: PointerEvent) => {
      if (!onScreen) return;
      const r = root.getBoundingClientRect();
      const reach = opts.current.radius;
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const near = x > -reach && x < r.width + reach && y > -reach && y < r.height + reach;
      if (!near && !ptr.near) return;
      ptr.x = x;
      ptr.y = y;
      ptr.near = near;
      if (near) {
        root.style.setProperty('--mx', x.toFixed(1) + 'px');
        root.style.setProperty('--my', y.toFixed(1) + 'px');
      }
      start();
    };
    const release = () => {
      if (!ptr.near) return;
      ptr.near = false;
      start();
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') release();
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) release();
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else start();
    };

    const io = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      onScreen = !!entry?.isIntersecting;
      if (onScreen) {
        measure();
        start();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    const ro = new ResizeObserver(measure);
    const fonts = document.fonts;
    const onFonts = () => {
      detect();
      measure();
    };
    detect();
    measure();
    io.observe(root);
    ro.observe(root);
    fonts?.ready.then(onFonts).catch(() => {});
    fonts?.addEventListener('loadingdone', onFonts);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', release, { passive: true });
    window.addEventListener('pointerout', onOut, { passive: true });
    window.addEventListener('blur', release);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      alive = false;
      kick.current = () => {};
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      fonts?.removeEventListener('loadingdone', onFonts);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('pointerout', onOut);
      window.removeEventListener('blur', release);
      document.removeEventListener('visibilitychange', onVisibility);
      for (const g of glyphs) for (const v of ['--p', '--pp', '--w', '--s']) g?.style.removeProperty(v);
      for (const v of ['--mx', '--my', '--glow']) root.style.removeProperty(v);
      delete root.dataset['mode'];
    };
  }, [text, count]);

  const vars = {
    '--pxt-accent-prop': accent,
    '--pxt-wmin': String(lo),
    '--pxt-wmax': String(hi),
    '--pxt-smax': String(wide),
    ...(font ? { '--pxt-font-prop': font } : {}),
    ...(size ? { '--pxt-size-prop': size } : {}),
  } as CSSProperties;

  let k = 0;
  return (
    <div data-mech="proximity-type" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {count > 0 && (
        <>
          <Tag className={C.title}>
            <span className={C.sr}>{text.trim()}</span>
            <span className={C.vis} aria-hidden="true">
              {words.map((word, wi) => (
                <span key={wi}>
                  <span className={C.word}>
                    {Array.from(word).map((ch) => {
                      const i = k++;
                      return (
                        <span
                          key={i}
                          ref={(el) => {
                            cellRefs.current[i] = el;
                          }}
                          className={C.ch}
                        >
                          <span className={C.ghost}>{ch}</span>
                          <span
                            ref={(el) => {
                              glyphRefs.current[i] = el;
                            }}
                            className={C.glyph}
                          >
                            {ch}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                  {wi < words.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          </Tag>
          <span ref={probeRef} className={C.probe} aria-hidden="true">
            Hamburgefonstiv
          </span>
          {idle && (
            <button data-m="key" type="button" className={C.pause} onClick={() => setPaused((v) => !v)}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d={paused ? 'M8 5.5v13l10.5-6.5z' : 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z'} />
              </svg>
              {paused ? 'Play wave' : 'Pause wave'}
            </button>
          )}
        </>
      )}
    <style>{mech}</style></div>
  );
}
`;export{e as default};