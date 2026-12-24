var e=`import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='light-rays'] {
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
[data-mech='light-rays'][data-theme='light'] {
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

/** Where the light comes from. \`heading\` puts it behind the middle of the content. */
export type LightRaysSource = 'top' | 'top-left' | 'top-right' | 'heading';

/**
 * LightRays — soft volumetric shafts of light falling from a source, slowly
 * swaying, with dust motes drifting through the beams. Built from layered
 * conic gradients (no WebGL, no blur filters) with a fine grain overlay so the
 * gradients never band. Reduced motion keeps the rays still. Tailwind CSS. Zero dependencies.
 */
export interface LightRaysProps {
  /** Where the light comes from. */
  source?: LightRaysSource;
  /** Number of rays, 1 to 24. */
  rays?: number;
  /** Brightness of the rays, 0 to 2. */
  intensity?: number;
  /** Width of the fan of rays in degrees. Defaults to suit the source. */
  spread?: number;
  /** 1 = default, 2 = twice as fast. 0 holds the rays still. */
  speed?: number;
  /** Amount of dust motes: 0 = none, 1 = default, 2 = twice as many. */
  motes?: number;
  /** Start paused. */
  defaultPaused?: boolean;
  /** Darkens (or lightens) the area behind the content so text stays readable. */
  scrim?: boolean;
  /** Minimum height, in px or any CSS length. */
  height?: number | string;
  /** Accessible name of the pause button. */
  pauseLabel?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  className?: string;
  /** Content shown on top. Defaults to a sample heading and line of text. */
  children?: ReactNode;
}

/** All Tailwind classes, as full literal strings. */
const C = {
  root: "group/lr relative box-border grid w-full max-w-full min-w-0 overflow-hidden isolate @container text-[color:var(--lr-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-center [--lr-accent:var(--cg-accent,var(--lr-accent-prop,#ff5a1f))] [--lr-focus:var(--cg-focus,var(--lr-fg))] [background:linear-gradient(180deg,var(--lr-sky-top)_0%,var(--lr-bg)_62%,var(--lr-sky-low)_100%)] data-[theme=dark]:[--lr-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--lr-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--lr-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--lr-sky-top:color-mix(in_oklab,var(--lr-bg)_70%,#3b3f8e)] data-[theme=dark]:[--lr-sky-low:color-mix(in_oklab,var(--lr-bg)_80%,#000)] data-[theme=dark]:[--lr-ray:color-mix(in_oklab,var(--lr-accent)_88%,#fff)] data-[theme=dark]:[--lr-ray-soft:color-mix(in_oklab,var(--lr-accent)_55%,#ffb3c4)] data-[theme=dark]:[--lr-eyebrow:color-mix(in_oklab,var(--lr-accent)_82%,#fff)] data-[theme=dark]:[--lr-grain:0.045] data-[theme=light]:[--lr-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--lr-fg:var(--cg-fg,#101011)] data-[theme=light]:[--lr-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--lr-sky-top:color-mix(in_oklab,var(--lr-bg)_68%,#7b8dc4)] data-[theme=light]:[--lr-sky-low:var(--lr-bg)] data-[theme=light]:[--lr-ray:color-mix(in_oklab,var(--lr-accent)_45%,#fff)] data-[theme=light]:[--lr-ray-soft:color-mix(in_oklab,var(--lr-accent)_22%,#fff)] data-[theme=light]:[--lr-eyebrow:color-mix(in_oklab,var(--lr-accent)_32%,#1a1030)] data-[theme=light]:[--lr-grain:0.05] data-[decoration=none]:[background:var(--lr-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",
  rays: "absolute inset-0 z-0 overflow-hidden pointer-events-none [-webkit-mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),#000_0%,rgb(0_0_0/0.55)_38%,transparent_84%)] [mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),#000_0%,rgb(0_0_0/0.55)_38%,transparent_84%)] group-data-[source=heading]/lr:[-webkit-mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),rgb(0_0_0/0.3)_0%,#000_20%,rgb(0_0_0/0.5)_52%,transparent_88%)] group-data-[source=heading]/lr:[mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),rgb(0_0_0/0.3)_0%,#000_20%,rgb(0_0_0/0.5)_52%,transparent_88%)] forced-colors:hidden",
  layer: "absolute inset-[-15%] bg-no-repeat [will-change:transform,opacity]",
  layerExtra: "@max-[640px]:hidden",
  glow: "absolute inset-0 z-0 pointer-events-none [background:radial-gradient(circle_at_var(--lr-ox)_var(--lr-oy),color-mix(in_srgb,var(--lr-ray)_50%,transparent)_0%,color-mix(in_srgb,var(--lr-ray)_16%,transparent)_16%,transparent_46%)] group-data-[decoration=none]/lr:hidden forced-colors:hidden",
  motes: "absolute inset-0 z-0 block w-full h-full pointer-events-none forced-colors:hidden",
  grain: "absolute inset-0 z-0 w-full h-full opacity-[var(--lr-grain)] pointer-events-none forced-colors:hidden",
  content: "relative z-[1] box-border grid place-items-center min-w-0 [padding:clamp(40px,8vw,96px)_clamp(20px,5vw,64px)_clamp(72px,9vw,104px)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(max(60%,340px)_max(55%,260px)_at_50%_52%,color-mix(in_srgb,var(--lr-bg)_84%,transparent)_0%,color-mix(in_srgb,var(--lr-bg)_74%,transparent)_45%,color-mix(in_srgb,var(--lr-bg)_38%,transparent)_75%,transparent_100%)] group-data-[scrim=off]/lr:before:hidden forced-colors:before:hidden",
  copy: "max-w-[680px] min-w-0 [text-shadow:0_1px_16px_var(--lr-bg)]",
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--lr-eyebrow)] text-[13px] font-semibold leading-[1.4] forced-colors:text-[CanvasText]",
  title: "m-0 text-[color:var(--lr-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,5.2vw,60px)] font-[650] tracking-[-0.02em] leading-[1.06] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  text: "max-w-[56ch] mt-[18px] mx-auto mb-0 text-[color:var(--lr-muted)] text-[length:clamp(15px,1.7vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  pause: "absolute right-3 bottom-3 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:color-mix(in_oklab,var(--lr-fg)_55%,var(--lr-bg))] rounded-full bg-[color:color-mix(in_srgb,var(--lr-bg)_80%,transparent)] text-[color:var(--lr-fg)] cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--lr-accent)] aria-pressed:border-[color:var(--lr-eyebrow)] aria-pressed:text-[color:var(--lr-eyebrow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lr-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",
};

interface Mote {
  x: number;
  y: number;
  r: number;
  vy: number;
  ph: number;
  f: number;
  a: number;
}

interface Opts {
  sx: number;
  sy: number;
  dir: number;
  spread: number;
  speed: number;
  motes: number;
  paused: boolean;
  reduced: boolean;
  theme: 'dark' | 'light';
}

type Rgb = [number, number, number];

/** Source position in % of the section, the direction the rays point (0 = up, clockwise) and the default fan. */
const SOURCES: Record<LightRaysSource, { x: number; y: number; dir: number; spread: number }> = {
  top: { x: 50, y: -8, dir: 180, spread: 84 },
  'top-left': { x: -6, y: -8, dir: 138, spread: 66 },
  'top-right': { x: 106, y: -8, dir: 222, spread: 66 },
  heading: { x: 50, y: 40, dir: 0, spread: 360 },
};
/** Each ray layer is 15% larger than the section on every side, so it can sway without showing an edge. */
const OVER = 15;
const LAYERS = 3;
const SWAY = [
  { amp: 2.2, w: 0.23, ph: 0.4, ow: 0.37, oph: 1.1 },
  { amp: -1.7, w: 0.31, ph: 2.1, ow: 0.29, oph: 2.6 },
  { amp: 2.8, w: 0.17, ph: 4.2, ow: 0.43, oph: 0.2 },
];
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const r2 = (v: number) => Math.round(v * 100) / 100;
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** Integer hash to 0..1: the same on the server and in every browser (no Math.random in render). */
function hash(n: number) {
  let h = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d);
  h ^= h >>> 15;
  h = Math.imul(h, 0x165667b1);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

function mulberry32(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One conic gradient per layer; rays are spread over the layers so they overlap like real shafts. */
function buildLayers(count: number, spread: number, dir: number, intensity: number, lx: number, ly: number) {
  const n = clamp(Math.round(count), 1, 24);
  const S = clamp(spread, 10, 360);
  const gap = S / n;
  const k = clamp(intensity, 0, 2);
  const out: string[] = [];
  for (let l = 0; l < LAYERS; l++) {
    const stops: string[] = [];
    for (let i = l; i < n; i += LAYERS) {
      const hw = clamp(gap * (0.16 + 0.24 * hash(i * 3 + 2)), 0.5, 9);
      const a = clamp(gap * (i + 0.5) + (hash(i * 3 + 1) - 0.5) * 0.5 * gap, hw, S - hw);
      const pct = Math.round(clamp((0.16 + 0.3 * hash(i * 3 + 3)) * k, 0, 1) * 100);
      const half = Math.round(pct * 0.6);
      const c = hash(i * 7 + 5) < 0.3 ? 'var(--lr-ray-soft)' : 'var(--lr-ray)';
      stops.push(
        \`transparent \${r2(a - hw)}deg, color-mix(in srgb, \${c} \${half}%, transparent) \${r2(a - hw / 2)}deg, \` +
          \`color-mix(in srgb, \${c} \${pct}%, transparent) \${r2(a)}deg, color-mix(in srgb, \${c} \${half}%, transparent) \${r2(a + hw / 2)}deg, transparent \${r2(a + hw)}deg\`,
      );
    }
    out.push(stops.length ? \`conic-gradient(from \${r2(dir - S / 2)}deg at \${lx}% \${ly}%, transparent 0deg, \${stops.join(', ')}, transparent \${r2(S)}deg)\` : '');
  }
  return out;
}

function DefaultCopy() {
  return (
    <div className={C.copy}>
      <p className={C.eyebrow}>Sample section</p>
      <h2 className={C.title}>First light on something new</h2>
      <p className={C.text}>
        Soft shafts of light fall from above while dust drifts slowly through the beams. Layered gradients keep it light on any device.
      </p>
    </div>
  );
}

export default function LightRays({
  source = 'top',
  rays = 9,
  intensity = 1,
  spread,
  speed = 1,
  motes = 1,
  defaultPaused = false,
  scrim = true,
  height = 560,
  pauseLabel = 'Pause background animation',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'default',
  className = '',
  children,
}: LightRaysProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [paused, setPaused] = useState(defaultPaused);
  const uid = useId();
  const grainId = 'lrg' + uid.replace(/[^\\w-]/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const engine = useRef<{ sync: () => void } | null>(null);

  const src = SOURCES[source] ?? SOURCES.top;
  const fan = clamp(spread ?? src.spread, 10, 360);
  const lx = r2((src.x + OVER) / (1 + (OVER * 2) / 100));
  const ly = r2((src.y + OVER) / (1 + (OVER * 2) / 100));
  const layers = useMemo(() => buildLayers(rays, fan, src.dir, intensity, lx, ly), [rays, fan, src.dir, intensity, lx, ly]);
  const opts = useRef<Opts>({ sx: src.x, sy: src.y, dir: src.dir, spread: fan, speed, motes, paused, reduced, theme });

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !canvas || !ctx) return;
    const rand = mulberry32(97);
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const pc = probe.getContext('2d', { willReadFrequently: true });
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    const sc = sprite.getContext('2d');
    let list: Mote[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let t = 0;
    let frames = 0;
    let onScreen = false;
    let shown = document.visibilityState !== 'hidden';
    let still = true;
    let additive = true;

    const toRgb = (c: string, fb: Rgb): Rgb => {
      if (!pc || !c) return fb;
      pc.fillStyle = '#010203';
      pc.fillStyle = c;
      if (pc.fillStyle === '#010203' && c !== '#010203') return fb;
      pc.clearRect(0, 0, 1, 1);
      pc.fillRect(0, 0, 1, 1);
      const d = pc.getImageData(0, 0, 1, 1).data;
      return [d[0] ?? fb[0], d[1] ?? fb[1], d[2] ?? fb[2]];
    };
    // A soft round sprite in the theme's mote colour, drawn once per colour.
    const readColors = () => {
      if (!sc) return;
      const a = toRgb(getComputedStyle(root).getPropertyValue('--lr-accent').trim(), [255, 197, 107]);
      const light = opts.current.theme === 'light';
      const c = light ? mix(a, [70, 44, 8], 0.55) : mix(a, [255, 255, 255], 0.45);
      additive = !light;
      const rgb = c.map(Math.round).join(', ');
      const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, \`rgba(\${rgb}, 1)\`);
      g.addColorStop(0.35, \`rgba(\${rgb}, 0.55)\`);
      g.addColorStop(1, \`rgba(\${rgb}, 0)\`);
      sc.clearRect(0, 0, 32, 32);
      sc.fillStyle = g;
      sc.fillRect(0, 0, 32, 32);
    };

    const spawn = (m: Mote, anywhere: boolean) => {
      m.x = rand() * w;
      m.y = anywhere ? rand() * h : h + 6;
      m.r = 0.6 + rand() * 1.5;
      m.vy = 0.06 + rand() * 0.2;
      m.ph = rand() * Math.PI * 2;
      m.f = 0.35 + rand() * 0.8;
      m.a = 0.35 + rand() * 0.55;
    };
    const fit = () => {
      const k = Math.max(0, opts.current.motes);
      const n = k > 0 && w && h ? Math.round(clamp(((w * h) / 10000) * 1.1 * k, 12, 160)) : 0;
      while (list.length < n) {
        const m: Mote = { x: 0, y: 0, r: 1, vy: 0, ph: 0, f: 1, a: 1 };
        spawn(m, true);
        list.push(m);
      }
      if (list.length > n) list.length = n;
      for (const m of list) if (m.x > w || m.y > h + 6) spawn(m, true);
      root.setAttribute('data-count', String(list.length));
    };

    // Motes glow more inside the fan of rays and near the source.
    const drawMotes = () => {
      const o = opts.current;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = additive ? 'lighter' : 'source-over';
      const sx = (o.sx / 100) * w;
      const sy = (o.sy / 100) * h;
      const reach = Math.hypot(w, h) || 1;
      for (const m of list) {
        const dx = m.x - sx;
        const dy = m.y - sy;
        let cone = 1;
        if (o.spread < 360) {
          const ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
          const off = Math.abs(((ang - o.dir + 540) % 360) - 180);
          cone = clamp(1 - (off - o.spread / 2) / 18, 0.22, 1);
        }
        const near = 1 - 0.55 * Math.min(1, Math.hypot(dx, dy) / reach);
        const tw = 0.55 + 0.45 * Math.sin(t * m.f * 1.7 + m.ph * 2);
        ctx.globalAlpha = clamp(m.a * tw * cone * near, 0, 1);
        const s = m.r * 6;
        ctx.drawImage(sprite, m.x - s / 2, m.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const sway = () => {
      layerRefs.current.forEach((el, i) => {
        const s = SWAY[i];
        if (!el || !s) return;
        el.style.transform = \`rotate(\${(s.amp * Math.sin(t * s.w + s.ph)).toFixed(3)}deg)\`;
        el.style.opacity = (0.84 + 0.16 * Math.sin(t * s.ow + s.oph)).toFixed(3);
      });
      if (glowRef.current) glowRef.current.style.opacity = (0.86 + 0.14 * Math.sin(t * 0.5)).toFixed(3);
    };
    const rest = () => {
      layerRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = '';
        el.style.opacity = '';
      });
      if (glowRef.current) glowRef.current.style.opacity = '';
    };

    const shouldRun = () => {
      const o = opts.current;
      return !still && !o.paused && onScreen && shown && w > 0 && h > 0;
    };
    const setState = () => {
      const o = opts.current;
      root.setAttribute('data-state', still ? 'static' : raf ? 'running' : o.paused ? 'paused' : 'idle');
    };
    const frame = (now: number) => {
      raf = 0;
      if (!shouldRun()) {
        setState();
        return;
      }
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(now - last, 50) : 16.67;
      last = now;
      const o = opts.current;
      const k = (dt / 16.67) * o.speed;
      t += (dt / 1000) * o.speed;
      for (const m of list) {
        m.y -= m.vy * k;
        m.x += Math.sin(t * m.f + m.ph) * 0.16 * k;
        if (m.y < -6 || m.x < -6 || m.x > w + 6) spawn(m, false);
      }
      sway();
      drawMotes();
      frames++;
      if (frames % 10 === 0) root.setAttribute('data-frames', String(frames));
    };
    const wake = () => {
      if (shouldRun()) {
        if (!raf) {
          last = 0;
          raf = requestAnimationFrame(frame);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      setState();
    };

    const sync = () => {
      const o = opts.current;
      readColors();
      fit();
      const nextStill = o.reduced || o.speed <= 0;
      if (nextStill) rest();
      else if (still) sway();
      still = nextStill;
      // Paused, off screen or still: keep one current frame on the canvas.
      drawMotes();
      wake();
    };

    const resize = () => {
      const nw = root.clientWidth;
      const nh = root.clientHeight;
      const nd = Math.min(window.devicePixelRatio || 1, 2);
      if (nw === w && nh === h && nd === dpr) return;
      w = nw;
      h = nh;
      dpr = nd;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      fit();
      drawMotes();
      wake();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(root);
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      onScreen = !!e && e.isIntersecting;
      wake();
    });
    io.observe(root);
    const onVis = () => {
      shown = document.visibilityState !== 'hidden';
      wake();
    };
    document.addEventListener('visibilitychange', onVis);

    resize();
    engine.current = { sync };
    sync();

    return () => {
      engine.current = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      rest();
    };
  }, []);

  useEffect(() => {
    opts.current = { sx: src.x, sy: src.y, dir: src.dir, spread: fan, speed, motes, paused, reduced, theme };
    engine.current?.sync();
  }, [src.x, src.y, src.dir, fan, speed, motes, paused, reduced, theme, accent]);

  const style = {
    '--lr-accent-prop': accent,
    '--lr-ox': src.x + '%',
    '--lr-oy': src.y + '%',
    minHeight: typeof height === 'number' ? height + 'px' : height,
  } as CSSProperties;

  return (
    <div data-mech="light-rays"
      ref={rootRef}
      className={C.root + ' ' + className}
      data-theme={theme}
      data-decoration={decoration}
      data-source={source}
      data-scrim={scrim ? 'on' : 'off'}
      style={style}
    >
      <div className={C.rays} aria-hidden="true">
        {layers.map((image, i) =>
          image ? (
            <div
              key={i}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              className={i === LAYERS - 1 ? C.layer + ' ' + C.layerExtra : C.layer}
              data-extra={i === LAYERS - 1 ? '' : undefined}
              style={{ backgroundImage: image, transformOrigin: \`\${lx}% \${ly}%\` }}
            />
          ) : null,
        )}
      </div>
      <div ref={glowRef} className={C.glow} aria-hidden="true" />
      <canvas ref={canvasRef} className={C.motes} aria-hidden="true" />
      <svg className={C.grain} aria-hidden="true" focusable="false" width="100%" height="100%">
        <filter id={grainId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={\`url(#\${grainId})\`} />
      </svg>
      <div className={C.content}>{children === undefined ? <DefaultCopy /> : <div style={{ minWidth: 0, maxWidth: '100%' }}>{children}</div>}</div>
      <button data-m="key" type="button" className={C.pause} aria-pressed={paused} aria-label={pauseLabel} onClick={() => setPaused((p) => !p)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          {paused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />}
        </svg>
      </button>
    <style>{mech}</style></div>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};