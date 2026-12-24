var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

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

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='lens-reveal'] {
  --m-a: var(--lr-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='lens-reveal'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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

const C = {
  root: "group/lens relative box-border grid gap-3 w-full max-w-full min-w-0 p-[clamp(10px,2.4vw,18px)] border border-solid border-[color:var(--lr-line)] rounded-[16px] bg-[color:var(--lr-bg)] text-[color:var(--lr-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--lr-accent:var(--cg-accent,var(--lr-accent-prop,#ff5a1f))] [--lr-focus:var(--cg-focus,var(--lr-ui))] [--lr-glow:0_22px_48px_-12px_rgba(6,4,18,0.7),0_0_46px_6px_color-mix(in_oklab,var(--lr-accent)_42%,transparent)] data-[decoration=none]:[--lr-glow:0_0_#0000] data-[theme=dark]:[--lr-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--lr-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--lr-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--lr-line:var(--cg-border,#2f2f35)] data-[theme=dark]:[--lr-control:#7d76a3] data-[theme=dark]:[--lr-ui:var(--lr-accent)] data-[theme=light]:[--lr-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--lr-fg:var(--cg-fg,#101011)] data-[theme=light]:[--lr-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--lr-line:var(--cg-border,#d2d2d1)] data-[theme=light]:[--lr-control:#827c9c] data-[theme=light]:[--lr-ui:color-mix(in_oklab,var(--lr-accent)_45%,#140c2c)]",
  stage: "group/stage relative [container-type:inline-size] aspect-[var(--lr-ratio,3/2)] w-full overflow-hidden supports-[overflow:clip]:overflow-clip rounded-[16px] bg-[#1c1830] cursor-crosshair select-none [-webkit-tap-highlight-color:transparent] [touch-action:pan-y_pinch-zoom] outline-none focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-[color:var(--lr-focus)] [--lr-r:min(calc(var(--lr-d)/2),30cqi)] [--lr-ring:0_0_0_2px_rgba(255,255,255,0.92),0_0_0_3.5px_rgba(12,8,28,0.6)] focus-visible:[--lr-ring:0_0_0_2px_rgba(255,255,255,0.95),0_0_0_5px_var(--lr-accent)] data-[dragging]:[--lr-ring:0_0_0_2px_rgba(255,255,255,0.95),0_0_0_5px_var(--lr-accent)] forced-colors:focus-visible:outline-[color:Highlight] forced-colors:focus-visible:[--lr-fc:Highlight]",
  layer: "absolute inset-0 pointer-events-none",
  reveal: "[clip-path:circle(var(--lr-r)_at_var(--lr-x,50%)_var(--lr-y,50%))]",
  img: "block w-full h-full object-cover [-webkit-user-drag:none]",
  zoom: "absolute inset-0 [transform:scale(var(--lr-m,1))] [transform-origin:var(--lr-x,50%)_var(--lr-y,50%)]",
  track: "absolute inset-0 pointer-events-none [transform:translate(var(--lr-x,50%),var(--lr-y,50%))]",
  rim: "absolute top-0 left-0 w-[calc(var(--lr-r)*2)] h-[calc(var(--lr-r)*2)] rounded-full [transform:translate(-50%,-50%)] pointer-events-auto [touch-action:none] cursor-[inherit] [box-shadow:var(--lr-ring),var(--lr-glow)] before:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(60%_45%_at_32%_22%,rgba(255,255,255,0.3),transparent_70%)] after:content-[''] after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:[box-shadow:inset_0_0_0_1px_color-mix(in_oklab,var(--lr-accent)_70%,transparent),inset_0_0_26px_rgba(8,6,22,0.45)] group-data-[decoration=none]/lens:before:hidden group-data-[decoration=none]/lens:after:hidden forced-colors:border-3 forced-colors:border-solid forced-colors:border-[color:var(--lr-fc,CanvasText)] forced-colors:before:hidden forced-colors:after:hidden",
  badge: "absolute top-3 left-3 py-[5px] px-2.5 rounded-[10px] bg-[rgba(14,11,28,0.78)] text-[#f1eeff] [font:600_13px/1.2_Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace] pointer-events-none",
  bar: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 min-w-0 px-1",
  legend: "flex flex-wrap gap-x-4 gap-y-1.5 min-w-0 text-[14px] font-medium",
  key: "inline-flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]",
  dot: "flex-none w-3 h-3 border-2 border-solid border-[color:var(--lr-control)] rounded-full data-[reveal]:border-[color:var(--lr-ui)] data-[reveal]:bg-[color:var(--lr-ui)] data-[reveal]:[box-shadow:0_0_0_3px_color-mix(in_oklab,var(--lr-ui)_25%,transparent)] forced-colors:data-[reveal]:border-[color:CanvasText] forced-colors:border-[color:CanvasText] forced-colors:data-[reveal]:[box-shadow:none]",
  size: "inline-flex items-center gap-1 ml-auto",
  value: "min-w-[5ch] text-[color:var(--lr-muted)] [font:500_13px/1_Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace] text-center tabular-nums",
  btn: "grid place-items-center w-11 h-11 p-0 border border-solid border-[color:var(--lr-control)] rounded-full bg-transparent text-[color:var(--lr-fg)] cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--lr-ui)] hover:bg-[color:color-mix(in_oklab,var(--lr-ui)_14%,transparent)] aria-disabled:text-[color:var(--lr-muted)] aria-disabled:border-dashed aria-disabled:bg-transparent aria-disabled:cursor-not-allowed focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lr-focus)] motion-reduce:[transition:none] forced-colors:border-[color:ButtonText] forced-colors:text-[color:ButtonText] forced-colors:aria-disabled:border-[color:GrayText] forced-colors:aria-disabled:text-[color:GrayText] [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:2] [&_svg]:[stroke-linecap:round]",
  hint: "m-0 px-1 pb-0.5 text-[color:var(--lr-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere]",
  sr: "sr-only",
};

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
    <div data-m="pane" id={id} data-mech="lens-reveal" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={{ '--lr-accent-prop': accent } as CSSProperties}>
      <div
        ref={stageRef}
        className={C.stage}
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
        <div className={C.layer}>
          <img className={C.img} src={base.src} alt={base.alt} draggable={false} />
        </div>
        <div className={C.layer + ' ' + C.reveal}>
          <div className={C.zoom}>
            <img className={C.img} src={reveal.src} alt={reveal.alt} draggable={false} />
          </div>
        </div>
        <div className={C.track} aria-hidden="true">
          <span className={C.rim} />
        </div>
        {sample && (
          <span data-m="cap" className={C.badge} aria-hidden="true">
            Sample image
          </span>
        )}
      </div>

      <div className={C.bar}>
        <span className={C.legend} aria-hidden="true">
          <span className={C.key}>
            <i className={C.dot} />
            {baseLabel}
          </span>
          <span className={C.key}>
            <i className={C.dot} data-reveal="" />
            {revealLabel} in the lens
          </span>
        </span>
        {sizeControl && (
          <span className={C.size} role="group" aria-label="Lens size">
            <button data-m="key" type="button" className={C.btn} aria-label="Smaller lens" aria-disabled={d <= lo} onClick={() => resize(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 12h12" />
              </svg>
            </button>
            <span className={C.value}><MechDrum text={[d, "px"].join('')} /></span>
            <button data-m="key" type="button" className={C.btn} aria-label="Larger lens" aria-disabled={d >= hi} onClick={() => resize(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 12h12M12 6v12" />
              </svg>
            </button>
          </span>
        )}
      </div>
      {hint && (
        <p id={hintId} className={C.hint}>
          {hint}
        </p>
      )}
      <span ref={liveRef} className={C.sr} role="status" aria-live="polite" />
    <style>{mech}</style></div>
  );
}
`;export{e as default};