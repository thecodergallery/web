var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import './ProximityType.css';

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
    <div data-mech="proximity-type" ref={rootRef} className={'cg-pxt ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {count > 0 && (
        <>
          <Tag className="cg-pxt__title">
            <span className="cg-pxt__sr">{text.trim()}</span>
            <span className="cg-pxt__vis" aria-hidden="true">
              {words.map((word, wi) => (
                <span key={wi}>
                  <span className="cg-pxt__word">
                    {Array.from(word).map((ch) => {
                      const i = k++;
                      return (
                        <span
                          key={i}
                          ref={(el) => {
                            cellRefs.current[i] = el;
                          }}
                          className="cg-pxt__ch"
                        >
                          <span className="cg-pxt__ghost">{ch}</span>
                          <span
                            ref={(el) => {
                              glyphRefs.current[i] = el;
                            }}
                            className="cg-pxt__glyph"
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
          <span ref={probeRef} className="cg-pxt__probe" aria-hidden="true">
            Hamburgefonstiv
          </span>
          {idle && (
            <button data-m="key" type="button" className="cg-pxt__pause" onClick={() => setPaused((v) => !v)}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d={paused ? 'M8 5.5v13l10.5-6.5z' : 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z'} />
              </svg>
              {paused ? 'Play wave' : 'Pause wave'}
            </button>
          )}
        </>
      )}
    </div>
  );
}
`;export{e as default};