var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import './LensReveal.css';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

/** One picture of the pair. */
export interface LensLayer {
  /** Image URL. */
  src: string;
  /** What the picture shows, for screen readers. */
  alt: string;
  /** Short name shown in the legend, e.g. 'Day'. */
  label?: string;
}

/**
 * LensReveal — a round lens that follows the pointer over one picture and
 * shows a second picture underneath it: day and night, sketch and final,
 * skin and x-ray. Drag the lens with a finger, or focus the picture and
 * move it with the arrow keys. Optional magnification and a size control.
 * The lens position lives in CSS variables, so moving it never re-renders.
 */
export interface LensRevealProps {
  /** The picture on top, seen everywhere outside the lens. */
  base?: LensLayer;
  /** The picture underneath, seen through the lens. Same framing as base. */
  reveal?: LensLayer;
  /** Lens diameter in px. Capped at 60% of the picture width. */
  size?: number;
  /** Smallest size the size control allows. */
  minSize?: number;
  /** Largest size the size control allows. */
  maxSize?: number;
  /** Show the − / + size buttons. The + and − keys work either way. */
  sizeControl?: boolean;
  /** Zoom inside the lens. 1 is none. */
  magnify?: number;
  /** Where the lens starts, 0–100 across. */
  startX?: number;
  /** Where the lens starts, 0–100 down. */
  startY?: number;
  /** Aspect ratio of the picture box, e.g. '3 / 2'. */
  ratio?: string;
  /** Accessible name of the picture. Defaults to the two labels. */
  label?: string;
  /** How-to line under the picture. Also read to screen readers. */
  hint?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/* ---- Sample pictures: drawn here as SVG, so nothing loads from elsewhere. ---- */
const stars = (() => {
  let s = 7;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  let out = '';
  for (let i = 0; i < 70; i++) out += \`<circle cx="\${Math.round(rnd() * 1200)}" cy="\${Math.round(rnd() * 380)}" r="\${(0.8 + rnd() * 1.8).toFixed(1)}" opacity="\${(0.45 + rnd() * 0.55).toFixed(2)}"/>\`;
  return out;
})();
const scene = (night: boolean) => {
  const c = night
    ? { s1: '#0a1130', s2: '#2a2a62', far: '#262f63', near: '#161d45', l1: '#151d48', l2: '#080d26', tree: '#0a1022', wall: '#2c2440', roof: '#1b1530', win: '#ffd36e', orb: '#f3f0ff' }
    : { s1: '#7fb8f2', s2: '#e9f4ff', far: '#9bb5d6', near: '#5b82a6', l1: '#74acd9', l2: '#3c73a3', tree: '#2c5a4c', wall: '#c98d5c', roof: '#7a3f2b', win: '#4b3c33', orb: '#fff1bd' };
  const glow = night
    ? \`<circle cx="880" cy="180" r="150" fill="url(#g)"/><g fill="#fff">\${stars}</g><rect x="852" y="600" width="56" height="190" fill="#f3f0ff" opacity=".16"/><circle cx="315" cy="532" r="60" fill="#ffd36e" opacity=".14"/>\`
    : \`<circle cx="880" cy="180" r="130" fill="url(#g)"/><rect x="840" y="600" width="80" height="190" fill="#fff" opacity=".18"/>\`;
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${c.s1}"/><stop offset="1" stop-color="\${c.s2}"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${c.l1}"/><stop offset="1" stop-color="\${c.l2}"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="\${c.orb}" stop-opacity=".55"/><stop offset="1" stop-color="\${c.orb}" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="800" fill="url(#s)"/>\${glow}<circle cx="880" cy="180" r="58" fill="\${c.orb}"/><path d="M0 470 L170 300 L300 400 L470 230 L640 420 L780 330 L960 470 L1100 360 L1200 430 V600 H0Z" fill="\${c.far}"/><path d="M0 540 L220 400 L380 500 L560 380 L760 560 L930 450 L1200 560 V600 H0Z" fill="\${c.near}"/><rect y="590" width="1200" height="210" fill="url(#l)"/><g fill="\${c.tree}"><path d="M40 600 L80 470 L120 600Z"/><path d="M100 600 L150 430 L200 600Z"/><path d="M170 600 L205 500 L240 600Z"/><path d="M1020 600 L1060 480 L1100 600Z"/><path d="M1080 600 L1125 450 L1170 600Z"/></g><path d="M260 600 V520 L315 480 L370 520 V600Z" fill="\${c.wall}"/><path d="M250 524 L315 470 L380 524Z" fill="\${c.roof}"/><rect x="285" y="540" width="22" height="22" fill="\${c.win}"/><rect x="325" y="540" width="22" height="22" fill="\${c.win}"/><g stroke="\${night ? '#ffd36e' : '#fff'}" stroke-opacity="\${night ? '.35' : '.4'}" stroke-width="3"><path d="M270 640 H360"/><path d="M285 668 H345"/><path d="M860 690 H900"/><path d="M820 730 H950"/></g></svg>\`,
    )
  );
};
const SAMPLE_BASE: LensLayer = { src: scene(false), alt: 'Sample illustration: a mountain lake with a small cabin at midday.', label: 'Day' };
const SAMPLE_REVEAL: LensLayer = { src: scene(true), alt: 'Sample illustration: the same lake at night, with stars, a full moon and lit cabin windows.', label: 'Night' };

const MOTION = '(prefers-reduced-motion: reduce)';
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function LensReveal({
  base = SAMPLE_BASE,
  reveal = SAMPLE_REVEAL,
  size = 200,
  minSize = 96,
  maxSize = 360,
  sizeControl = true,
  magnify = 1.2,
  startX = 62,
  startY = 40,
  ratio = '3 / 2',
  label,
  hint = 'Point, or drag the lens, to look underneath. When the picture is focused, the arrow keys move the lens (Shift for bigger steps), Home centres it, and + or − resize it.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: LensRevealProps) {
  const lo = Math.max(48, Math.min(minSize, maxSize));
  const hi = Math.max(lo, maxSize);
  const [d, setD] = useState(clamp(size, lo, hi));
  const [prevSize, setPrevSize] = useState(size);
  if (prevSize !== size) {
    setPrevSize(size);
    setD(clamp(size, lo, hi));
  }

  const hintId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLSpanElement>(null);
  const sx = clamp(startX, 0, 100);
  const sy = clamp(startY, 0, 100);
  // Lens centre in % of the picture: current (drawn) and target.
  const pos = useRef({ x: sx, y: sy, tx: sx, ty: sy });
  const raf = useRef(0);
  const reduced = useRef(false);
  const timer = useRef(0);
  const drag = useRef<{ id: number; ox: number; oy: number } | null>(null);
  const tap = useRef<{ id: number; x: number; y: number } | null>(null);

  const write = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--lr-x', pos.current.x.toFixed(2) + '%');
    el.style.setProperty('--lr-y', pos.current.y.toFixed(2) + '%');
  };
  const tick = () => {
    raf.current = 0;
    const p = pos.current;
    p.x += (p.tx - p.x) * 0.22;
    p.y += (p.ty - p.y) * 0.22;
    const done = Math.abs(p.tx - p.x) < 0.05 && Math.abs(p.ty - p.y) < 0.05;
    if (done) {
      p.x = p.tx;
      p.y = p.ty;
    }
    write();
    if (!done) raf.current = requestAnimationFrame(tick);
  };
  const moveTo = (x: number, y: number, instant = false) => {
    const p = pos.current;
    p.tx = clamp(x, 0, 100);
    p.ty = clamp(y, 0, 100);
    if (instant || reduced.current || document.hidden) {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
      p.x = p.tx;
      p.y = p.ty;
      write();
    } else if (!raf.current) raf.current = requestAnimationFrame(tick);
  };
  const say = (text: string) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (liveRef.current) liveRef.current.textContent = text;
    }, 450);
  };

  // New start position from props: jump there.
  useEffect(() => {
    const p = pos.current;
    p.x = p.tx = sx;
    p.y = p.ty = sy;
    write();
  }, [sx, sy]);

  useEffect(() => {
    const media = window.matchMedia(MOTION);
    const sync = () => {
      reduced.current = media.matches;
    };
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
      window.clearTimeout(timer.current);
    };
  }, []);

  const local = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / (r.width || 1)) * 100, y: ((e.clientY - r.top) / (r.height || 1)) * 100, w: r.width, h: r.height };
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') return;
    const pt = local(e);
    const p = pos.current;
    const radius = Math.min(d / 2, pt.w * 0.3);
    const dist = Math.hypot(((pt.x - p.x) / 100) * pt.w, ((pt.y - p.y) / 100) * pt.h);
    if (dist <= radius) {
      // Started on the lens (which has touch-action: none): drag it, keeping the grab offset.
      drag.current = { id: e.pointerId, ox: p.x - pt.x, oy: p.y - pt.y };
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset['dragging'] = '';
    } else if (e.pointerType === 'touch') {
      // Started outside the lens: the page may scroll. A plain tap moves the lens there.
      tap.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    }
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (g && g.id === e.pointerId) {
      const pt = local(e);
      moveTo(pt.x + g.ox, pt.y + g.oy, true);
      return;
    }
    if (e.pointerType === 'touch') return;
    const pt = local(e);
    moveTo(pt.x, pt.y);
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === e.pointerId) {
      drag.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      delete e.currentTarget.dataset['dragging'];
    }
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const t = tap.current;
    if (t && t.id === e.pointerId && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 10) {
      const pt = local(e);
      moveTo(pt.x, pt.y);
    }
    tap.current = null;
    endDrag(e);
  };
  const onCancel = (e: PointerEvent<HTMLDivElement>) => {
    tap.current = null;
    endDrag(e);
  };

  const resize = (dir: 1 | -1) => {
    const next = clamp(d + dir * 40, lo, hi);
    if (next === d) return;
    setD(next);
    say(\`Lens \${next} pixels wide\`);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const step = e.shiftKey ? 15 : 4;
    const p = pos.current;
    let x = p.tx;
    let y = p.ty;
    switch (e.key) {
      case 'ArrowLeft':
        x -= step;
        break;
      case 'ArrowRight':
        x += step;
        break;
      case 'ArrowUp':
        y -= step;
        break;
      case 'ArrowDown':
        y += step;
        break;
      case 'Home':
        x = 50;
        y = 50;
        break;
      case '+':
      case '=':
        e.preventDefault();
        resize(1);
        return;
      case '-':
      case '_':
        e.preventDefault();
        resize(-1);
        return;
      default:
        return;
    }
    e.preventDefault();
    moveTo(x, y);
    say(\`Lens \${Math.round(clamp(x, 0, 100))}% across, \${Math.round(clamp(y, 0, 100))}% down\`);
  };

  const baseLabel = base.label || 'Top picture';
  const revealLabel = reveal.label || 'Hidden picture';
  const sample = base === SAMPLE_BASE && reveal === SAMPLE_REVEAL;
  const mag = clamp(magnify, 1, 4);

  return (
    <div data-m="pane" id={id} data-mech="lens-reveal" className={'cg-lens ' + className} data-theme={theme} data-decoration={decoration} style={{ '--lr-accent-prop': accent } as CSSProperties}>
      <div
        ref={stageRef}
        className="cg-lens__stage"
        role="group"
        tabIndex={0}
        aria-label={label || \`\${baseLabel} and \${revealLabel}, compared with a lens\`}
        aria-describedby={hint ? hintId : undefined}
        style={{ '--lr-x': \`\${sx}%\`, '--lr-y': \`\${sy}%\`, '--lr-d': \`\${d}px\`, '--lr-m': String(mag), '--lr-ratio': ratio } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onCancel}
        onLostPointerCapture={endDrag}
        onKeyDown={onKey}
      >
        <div className="cg-lens__layer">
          <img className="cg-lens__img" src={base.src} alt={base.alt} draggable={false} />
        </div>
        <div className="cg-lens__layer cg-lens__reveal">
          <div className="cg-lens__zoom">
            <img className="cg-lens__img" src={reveal.src} alt={reveal.alt} draggable={false} />
          </div>
        </div>
        <div className="cg-lens__track" aria-hidden="true">
          <span className="cg-lens__rim" />
        </div>
        {sample && (
          <span data-m="cap" className="cg-lens__badge" aria-hidden="true">
            Sample image
          </span>
        )}
      </div>

      <div className="cg-lens__bar">
        <span className="cg-lens__legend" aria-hidden="true">
          <span className="cg-lens__key">
            <i className="cg-lens__dot" />
            {baseLabel}
          </span>
          <span className="cg-lens__key">
            <i className="cg-lens__dot" data-reveal="" />
            {revealLabel} in the lens
          </span>
        </span>
        {sizeControl && (
          <span className="cg-lens__size" role="group" aria-label="Lens size">
            <button data-m="key" type="button" className="cg-lens__btn" aria-label="Smaller lens" aria-disabled={d <= lo} onClick={() => resize(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 12h12" />
              </svg>
            </button>
            <span className="cg-lens__value"><MechDrum text={[d, "px"].join('')} /></span>
            <button data-m="key" type="button" className="cg-lens__btn" aria-label="Larger lens" aria-disabled={d >= hi} onClick={() => resize(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 12h12M12 6v12" />
              </svg>
            </button>
          </span>
        )}
      </div>
      {hint && (
        <p id={hintId} className="cg-lens__hint">
          {hint}
        </p>
      )}
      <span ref={liveRef} className="cg-lens__sr" role="status" aria-live="polite" />
    </div>
  );
}
`;export{e as default};