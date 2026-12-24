var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='flow-field'] {
  --m-a: var(--ff-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='flow-field'][data-theme='light'] {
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

/**
 * FlowField — thousands of fine streaks drifting along a smooth curl-noise
 * field, leaving soft trails on a 2D canvas, and parting around the pointer.
 * The particle count follows the area of the section. Reduced motion shows a
 * still, pre-drawn frame of the streamlines. Tailwind CSS. Zero dependencies.
 */
export interface FlowFieldProps {
  /** Particles per 10,000 px² of area, so small screens draw fewer. */
  density?: number;
  /** Upper limit of particles, whatever the size. */
  maxParticles?: number;
  /** 1 = default, 2 = twice as fast. 0 freezes the picture. */
  speed?: number;
  /** Size of the swirls: higher = wider, calmer curves. */
  fieldScale?: number;
  /** How long the trails linger, from 0 (short) to 1 (long). */
  trail?: number;
  /** The stream parts around the pointer. */
  interactive?: boolean;
  /** Start paused. */
  defaultPaused?: boolean;
  /** Same seed, same field and same still frame. */
  seed?: number;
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
  root: "group/ff relative box-border grid w-full max-w-full min-w-0 overflow-hidden isolate text-[color:var(--ff-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-center [--ff-accent:var(--cg-accent,var(--ff-accent-prop,#ff5a1f))] [--ff-focus:var(--cg-focus,var(--ff-fg))] [background:radial-gradient(80%_70%_at_12%_8%,var(--ff-glow-1),transparent_70%),radial-gradient(70%_80%_at_92%_100%,var(--ff-glow-2),transparent_70%),var(--ff-bg)] data-[theme=dark]:[--ff-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--ff-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--ff-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--ff-eyebrow:color-mix(in_oklab,var(--ff-accent)_80%,#fff)] data-[theme=dark]:[--ff-glow-1:color-mix(in_oklab,var(--ff-accent)_16%,transparent)] data-[theme=dark]:[--ff-glow-2:rgb(16_128_120/0.24)] data-[theme=light]:[--ff-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--ff-fg:var(--cg-fg,#101011)] data-[theme=light]:[--ff-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--ff-eyebrow:color-mix(in_oklab,var(--ff-accent)_30%,#0c1d19)] data-[theme=light]:[--ff-glow-1:color-mix(in_oklab,var(--ff-accent)_14%,transparent)] data-[theme=light]:[--ff-glow-2:rgb(30_80_120/0.1)] data-[decoration=none]:[background:var(--ff-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",
  canvas: "absolute inset-0 z-0 block w-full h-full pointer-events-none forced-colors:hidden",
  content: "relative z-[1] box-border grid place-items-center min-w-0 [padding:clamp(40px,8vw,96px)_clamp(20px,5vw,64px)_clamp(72px,9vw,104px)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(max(64%,360px)_max(60%,280px)_at_50%_50%,color-mix(in_srgb,var(--ff-bg)_90%,transparent)_0%,color-mix(in_srgb,var(--ff-bg)_82%,transparent)_45%,color-mix(in_srgb,var(--ff-bg)_45%,transparent)_75%,transparent_100%)] group-data-[scrim=off]/ff:before:hidden forced-colors:before:hidden",
  copy: "max-w-[680px] min-w-0 [text-shadow:0_1px_16px_var(--ff-bg)]",
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--ff-eyebrow)] text-[13px] font-semibold leading-[1.4] forced-colors:text-[CanvasText]",
  title: "m-0 text-[color:var(--ff-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,5.2vw,60px)] font-[650] tracking-[-0.02em] leading-[1.06] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  text: "max-w-[56ch] mt-[18px] mx-auto mb-0 text-[color:var(--ff-muted)] text-[length:clamp(15px,1.7vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  pause: "absolute right-3 bottom-3 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:color-mix(in_oklab,var(--ff-fg)_55%,var(--ff-bg))] rounded-full bg-[color:color-mix(in_srgb,var(--ff-bg)_80%,transparent)] text-[color:var(--ff-fg)] cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--ff-accent)] aria-pressed:border-[color:var(--ff-eyebrow)] aria-pressed:text-[color:var(--ff-eyebrow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ff-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",
};

interface Particle {
  x: number;
  y: number;
  px: number;
  py: number;
  life: number;
  b: number;
}

interface Opts {
  density: number;
  maxParticles: number;
  speed: number;
  fieldScale: number;
  trail: number;
  interactive: boolean;
  paused: boolean;
  reduced: boolean;
  theme: 'dark' | 'light';
  accent: string;
}

type Rgb = [number, number, number];

const MIN_COUNT = 60;
const STATIC_MAX = 1400;
const STATIC_STEPS = 90;
const RADIUS = 140;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgba = (c: Rgb, a: number) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;

/** Small seeded random number generator (same seed, same numbers). */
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

/** 3D gradient noise (Perlin style) with a hashed lattice, so no lookup tables. */
function makeNoise(seed: number) {
  const s = Math.imul(seed | 0, 0x9e3779b1);
  const hash = (x: number, y: number, z: number) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ s;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) & 15;
  };
  const grad = (h: number, x: number, y: number, z: number) => {
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);
  };
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  return (x: number, y: number, z: number) => {
    const X = Math.floor(x);
    const Y = Math.floor(y);
    const Z = Math.floor(z);
    const fx = x - X;
    const fy = y - Y;
    const fz = z - Z;
    const u = fade(fx);
    const v = fade(fy);
    const w = fade(fz);
    return lerp(
      lerp(
        lerp(grad(hash(X, Y, Z), fx, fy, fz), grad(hash(X + 1, Y, Z), fx - 1, fy, fz), u),
        lerp(grad(hash(X, Y + 1, Z), fx, fy - 1, fz), grad(hash(X + 1, Y + 1, Z), fx - 1, fy - 1, fz), u),
        v,
      ),
      lerp(
        lerp(grad(hash(X, Y, Z + 1), fx, fy, fz - 1), grad(hash(X + 1, Y, Z + 1), fx - 1, fy, fz - 1), u),
        lerp(grad(hash(X, Y + 1, Z + 1), fx, fy - 1, fz - 1), grad(hash(X + 1, Y + 1, Z + 1), fx - 1, fy - 1, fz - 1), u),
        v,
      ),
      w,
    );
  };
}

function DefaultCopy() {
  return (
    <div className={C.copy}>
      <p className={C.eyebrow}>Sample section</p>
      <h2 className={C.title}>Let your ideas find their current</h2>
      <p className={C.text}>
        Thousands of fine streaks drift along a smooth, ever-changing flow field behind your content. Move your pointer through it to part the stream.
      </p>
    </div>
  );
}

export default function FlowField({
  density = 16,
  maxParticles = 4000,
  speed = 1,
  fieldScale = 1,
  trail = 0.6,
  interactive = true,
  defaultPaused = false,
  seed = 11,
  scrim = true,
  height = 520,
  pauseLabel = 'Pause background animation',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'default',
  className = '',
  children,
}: FlowFieldProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [paused, setPaused] = useState(defaultPaused);
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<{ sync: () => void } | null>(null);
  const opts = useRef<Opts>({ density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent });

  // The engine: one canvas loop per instance, set up once per seed.
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !canvas || !ctx) return;
    const noise = makeNoise(seed);
    const rand = mulberry32(seed * 7919 + 1);
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const pc = probe.getContext('2d', { willReadFrequently: true });
    let parts: Particle[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let z = 0;
    let frames = 0;
    let onScreen = false;
    let shown = document.visibilityState !== 'hidden';
    let mode: 'live' | 'static' = 'live';
    let staticKey = '';
    let redraw = 0;
    let strokes = ['', '', ''];
    const widths = [1, 1.3, 0.7];
    const ptr = { x: 0, y: 0, on: false };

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
    const readColors = () => {
      const a = toRgb(getComputedStyle(root).getPropertyValue('--ff-accent').trim(), [155, 242, 107]);
      if (opts.current.theme === 'light') {
        const ink: Rgb = [20, 48, 43];
        strokes = [rgba(mix(a, ink, 0.5), 0.5), rgba(ink, 0.42), rgba(mix(a, ink, 0.18), 0.6)];
      } else {
        strokes = [rgba(a, 0.55), rgba(mix(a, [15, 143, 134], 0.6), 0.62), rgba(mix(a, [255, 255, 255], 0.6), 0.7)];
      }
    };

    const spawn = (q: Particle, r: () => number) => {
      q.x = q.px = r() * w;
      q.y = q.py = r() * h;
      q.life = 60 + r() * 220;
    };
    const target = () => {
      const o = opts.current;
      if (!w || !h) return 0;
      const max = Math.max(1, Math.round(o.maxParticles));
      return Math.round(clamp(((w * h) / 10000) * Math.max(0, o.density), Math.min(MIN_COUNT, max), max));
    };
    // Add or drop particles to match the area; the ones already flowing keep going.
    const fit = () => {
      const n = target();
      while (parts.length < n) {
        const i = parts.length % 5;
        const q: Particle = { x: 0, y: 0, px: 0, py: 0, life: 0, b: i < 2 ? 0 : i < 4 ? 1 : 2 };
        spawn(q, rand);
        parts.push(q);
      }
      if (parts.length > n) parts.length = n;
      for (const q of parts) if (q.x > w || q.y > h) spawn(q, rand);
      root.setAttribute('data-count', String(parts.length));
    };

    /** Moves every particle one step; k is the step length (1 = one frame at speed 1). */
    const step = (k: number, zz: number, withPointer: boolean, r: () => number, list: Particle[]) => {
      const o = opts.current;
      const sc = 0.0021 / Math.max(0.2, o.fieldScale);
      const e = 0.35;
      const v = 1.25 * k;
      const R2 = RADIUS * RADIUS;
      for (const q of list) {
        q.px = q.x;
        q.py = q.y;
        const nx = q.x * sc;
        const ny = q.y * sc;
        const n0 = noise(nx, ny, zz);
        // Curl of a noise potential: a divergence-free flow, so streaks never clump.
        let vx = (noise(nx, ny + e, zz) - n0) / e + 0.18;
        let vy = -(noise(nx + e, ny, zz) - n0) / e - 0.05;
        if (withPointer && ptr.on) {
          const dx = q.x - ptr.x;
          const dy = q.y - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = 1 - d / RADIUS;
            const ux = dx / d;
            const uy = dy / d;
            const dot = vx * ux + vy * uy;
            if (dot < 0) {
              vx -= ux * dot * f * 2;
              vy -= uy * dot * f * 2;
            }
            vx += (ux - uy * 0.7) * f * 1.1;
            vy += (uy + ux * 0.7) * f * 1.1;
          }
        }
        q.x += vx * v;
        q.y += vy * v;
        q.life -= k;
        if (q.life <= 0 || q.x < -2 || q.x > w + 2 || q.y < -2 || q.y > h + 2) spawn(q, r);
      }
    };
    const draw = (list: Particle[], alpha: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha;
      for (let b = 0; b < 3; b++) {
        ctx.strokeStyle = strokes[b] ?? '';
        ctx.lineWidth = widths[b] ?? 1;
        ctx.beginPath();
        for (const q of list) {
          if (q.b !== b || (q.px === q.x && q.py === q.y)) continue;
          ctx.moveTo(q.px, q.py);
          ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    // Trails: wipe a little alpha each frame (the CSS backdrop shows through).
    const fade = (amount: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = \`rgba(0, 0, 0, \${amount})\`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
    };

    // Reduced motion / speed 0: draw long streamlines once from a still field.
    const renderStatic = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!w || !h) return;
      const r = mulberry32(seed * 31 + 7);
      const list = parts.slice(0, STATIC_MAX).map((q) => {
        const c = { ...q };
        spawn(c, r);
        return c;
      });
      for (let i = 0; i < STATIC_STEPS; i++) {
        fade(0.012);
        step(1, 0.37, false, r, list);
        draw(list, 0.8);
      }
    };

    // Warm up once so the field opens already flowing, not blank.
    const warm = () => {
      for (let i = 0; i < 36; i++) {
        fade(0.06);
        step(1, z, false, rand, parts);
        draw(parts, 1);
      }
      frames = Math.max(frames, 1);
    };

    const running = () => raf !== 0;
    const shouldRun = () => {
      const o = opts.current;
      return mode === 'live' && !o.paused && onScreen && shown && w > 0 && h > 0;
    };
    const setState = () => {
      const o = opts.current;
      root.setAttribute('data-state', mode === 'static' ? 'static' : running() ? 'running' : o.paused ? 'paused' : 'idle');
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
      const k = dt / 16.67;
      const o = opts.current;
      if (frames === 0) warm();
      z += 0.00011 * dt * o.speed;
      fade(clamp((0.12 - 0.095 * clamp(o.trail, 0, 1)) * k, 0.01, 0.6));
      step(k * o.speed, z, o.interactive, rand, parts);
      draw(parts, 1);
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
      if (o.reduced || o.speed <= 0) {
        const key = [w, h, dpr, o.density, o.maxParticles, o.fieldScale, strokes.join('|')].join(',');
        if (mode !== 'static' || key !== staticKey) {
          mode = 'static';
          staticKey = key;
          renderStatic();
        }
      } else {
        // Leaving the still frame: it simply fades out under the live trails.
        if (mode === 'static') frames = Math.max(frames, 1);
        mode = 'live';
        staticKey = '';
        // Starting paused: show a flowing frame rather than an empty canvas.
        if (frames === 0 && o.paused && w && h) warm();
      }
      wake();
    };

    const resize = () => {
      const nw = root.clientWidth;
      const nh = root.clientHeight;
      const nd = Math.min(window.devicePixelRatio || 1, 2);
      if (nw === w && nh === h && nd === dpr) return;
      // Keep what is drawn: copy it, resize, paint it back at the same CSS size.
      let snap: HTMLCanvasElement | null = null;
      if (canvas.width && canvas.height && w && h) {
        snap = document.createElement('canvas');
        snap.width = canvas.width;
        snap.height = canvas.height;
        snap.getContext('2d')?.drawImage(canvas, 0, 0);
      }
      const ow = w;
      const oh = h;
      w = nw;
      h = nh;
      dpr = nd;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (snap) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(snap, 0, 0, snap.width, snap.height, 0, 0, ow * dpr, oh * dpr);
      }
      fit();
      if (mode === 'static') {
        window.clearTimeout(redraw);
        redraw = window.setTimeout(sync, 140);
      } else wake();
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
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.on = true;
    };
    const onLeave = () => {
      ptr.on = false;
    };
    root.addEventListener('pointermove', onMove, { passive: true });
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointercancel', onLeave);

    resize();
    engine.current = { sync };
    sync();

    return () => {
      engine.current = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      window.clearTimeout(redraw);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('pointercancel', onLeave);
    };
  }, [seed]);

  // Options, pause, reduced motion and theme: hand them to the running engine.
  useEffect(() => {
    opts.current = { density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent };
    engine.current?.sync();
  }, [density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent]);

  const style = {
    '--ff-accent-prop': accent,
    minHeight: typeof height === 'number' ? height + 'px' : height,
  } as CSSProperties;

  return (
    <div data-mech="flow-field" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-scrim={scrim ? 'on' : 'off'} style={style}>
      <canvas ref={canvasRef} className={C.canvas} aria-hidden="true" />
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