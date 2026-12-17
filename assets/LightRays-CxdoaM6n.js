var e=`import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';\r
\r
/** Where the light comes from. \`heading\` puts it behind the middle of the content. */\r
export type LightRaysSource = 'top' | 'top-left' | 'top-right' | 'heading';\r
\r
/**\r
 * LightRays — soft volumetric shafts of light falling from a source, slowly\r
 * swaying, with dust motes drifting through the beams. Built from layered\r
 * conic gradients (no WebGL, no blur filters) with a fine grain overlay so the\r
 * gradients never band. Reduced motion keeps the rays still. Tailwind CSS. Zero dependencies.\r
 */\r
export interface LightRaysProps {\r
  /** Where the light comes from. */\r
  source?: LightRaysSource;\r
  /** Number of rays, 1 to 24. */\r
  rays?: number;\r
  /** Brightness of the rays, 0 to 2. */\r
  intensity?: number;\r
  /** Width of the fan of rays in degrees. Defaults to suit the source. */\r
  spread?: number;\r
  /** 1 = default, 2 = twice as fast. 0 holds the rays still. */\r
  speed?: number;\r
  /** Amount of dust motes: 0 = none, 1 = default, 2 = twice as many. */\r
  motes?: number;\r
  /** Start paused. */\r
  defaultPaused?: boolean;\r
  /** Darkens (or lightens) the area behind the content so text stays readable. */\r
  scrim?: boolean;\r
  /** Minimum height, in px or any CSS length. */\r
  height?: number | string;\r
  /** Accessible name of the pause button. */\r
  pauseLabel?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
  /** Content shown on top. Defaults to a sample heading and line of text. */\r
  children?: ReactNode;\r
}\r
\r
/** All Tailwind classes, as full literal strings. */\r
const C = {\r
  root: "group/lr relative box-border grid w-full max-w-full min-w-0 overflow-hidden isolate @container text-[color:var(--lr-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-center [--lr-accent:var(--cg-accent,var(--lr-accent-prop,#ffc56b))] [--lr-focus:var(--cg-focus,var(--lr-accent))] [background:linear-gradient(180deg,var(--lr-sky-top)_0%,var(--lr-bg)_62%,var(--lr-sky-low)_100%)] data-[theme=dark]:[--lr-bg:var(--cg-bg,#0a0f26)] data-[theme=dark]:[--lr-fg:var(--cg-fg,#fdf7ea)] data-[theme=dark]:[--lr-muted:var(--cg-muted,#d3d5e6)] data-[theme=dark]:[--lr-sky-top:color-mix(in_oklab,var(--lr-bg)_70%,#3b3f8e)] data-[theme=dark]:[--lr-sky-low:color-mix(in_oklab,var(--lr-bg)_80%,#000)] data-[theme=dark]:[--lr-ray:color-mix(in_oklab,var(--lr-accent)_88%,#fff)] data-[theme=dark]:[--lr-ray-soft:color-mix(in_oklab,var(--lr-accent)_55%,#ffb3c4)] data-[theme=dark]:[--lr-eyebrow:color-mix(in_oklab,var(--lr-accent)_82%,#fff)] data-[theme=dark]:[--lr-grain:0.045] data-[theme=light]:[--lr-bg:var(--cg-bg,#eef1f8)] data-[theme=light]:[--lr-fg:var(--cg-fg,#121833)] data-[theme=light]:[--lr-muted:var(--cg-muted,#3c4466)] data-[theme=light]:[--lr-sky-top:color-mix(in_oklab,var(--lr-bg)_68%,#7b8dc4)] data-[theme=light]:[--lr-sky-low:var(--lr-bg)] data-[theme=light]:[--lr-ray:color-mix(in_oklab,var(--lr-accent)_45%,#fff)] data-[theme=light]:[--lr-ray-soft:color-mix(in_oklab,var(--lr-accent)_22%,#fff)] data-[theme=light]:[--lr-eyebrow:color-mix(in_oklab,var(--lr-accent)_32%,#1a1030)] data-[theme=light]:[--lr-grain:0.05] data-[decoration=none]:[background:var(--lr-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",\r
  rays: "absolute inset-0 z-0 overflow-hidden pointer-events-none [-webkit-mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),#000_0%,rgb(0_0_0/0.55)_38%,transparent_84%)] [mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),#000_0%,rgb(0_0_0/0.55)_38%,transparent_84%)] group-data-[source=heading]/lr:[-webkit-mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),rgb(0_0_0/0.3)_0%,#000_20%,rgb(0_0_0/0.5)_52%,transparent_88%)] group-data-[source=heading]/lr:[mask-image:radial-gradient(farthest-corner_at_var(--lr-ox)_var(--lr-oy),rgb(0_0_0/0.3)_0%,#000_20%,rgb(0_0_0/0.5)_52%,transparent_88%)] forced-colors:hidden",\r
  layer: "absolute inset-[-15%] bg-no-repeat [will-change:transform,opacity]",\r
  layerExtra: "@max-[640px]:hidden",\r
  glow: "absolute inset-0 z-0 pointer-events-none [background:radial-gradient(circle_at_var(--lr-ox)_var(--lr-oy),color-mix(in_srgb,var(--lr-ray)_50%,transparent)_0%,color-mix(in_srgb,var(--lr-ray)_16%,transparent)_16%,transparent_46%)] group-data-[decoration=none]/lr:hidden forced-colors:hidden",\r
  motes: "absolute inset-0 z-0 block w-full h-full pointer-events-none forced-colors:hidden",\r
  grain: "absolute inset-0 z-0 w-full h-full opacity-[var(--lr-grain)] pointer-events-none forced-colors:hidden",\r
  content: "relative z-[1] box-border grid place-items-center min-w-0 [padding:clamp(40px,8vw,96px)_clamp(20px,5vw,64px)_clamp(72px,9vw,104px)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(max(60%,340px)_max(55%,260px)_at_50%_52%,color-mix(in_srgb,var(--lr-bg)_84%,transparent)_0%,color-mix(in_srgb,var(--lr-bg)_74%,transparent)_45%,color-mix(in_srgb,var(--lr-bg)_38%,transparent)_75%,transparent_100%)] group-data-[scrim=off]/lr:before:hidden forced-colors:before:hidden",\r
  copy: "max-w-[680px] min-w-0 [text-shadow:0_1px_16px_var(--lr-bg)]",\r
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--lr-eyebrow)] text-[12px] font-semibold tracking-[0.18em] leading-[1.4] uppercase forced-colors:text-[CanvasText]",\r
  title: "m-0 text-[color:var(--lr-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,5.2vw,60px)] font-[650] tracking-[-0.02em] leading-[1.06] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  text: "max-w-[56ch] mt-[18px] mx-auto mb-0 text-[color:var(--lr-muted)] text-[length:clamp(15px,1.7vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  pause: "absolute right-3 bottom-3 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:color-mix(in_oklab,var(--lr-fg)_55%,var(--lr-bg))] rounded-full bg-[color:color-mix(in_srgb,var(--lr-bg)_80%,transparent)] text-[color:var(--lr-fg)] cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--lr-accent)] aria-pressed:border-[color:var(--lr-eyebrow)] aria-pressed:text-[color:var(--lr-eyebrow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lr-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",\r
};\r
\r
interface Mote {\r
  x: number;\r
  y: number;\r
  r: number;\r
  vy: number;\r
  ph: number;\r
  f: number;\r
  a: number;\r
}\r
\r
interface Opts {\r
  sx: number;\r
  sy: number;\r
  dir: number;\r
  spread: number;\r
  speed: number;\r
  motes: number;\r
  paused: boolean;\r
  reduced: boolean;\r
  theme: 'dark' | 'light';\r
}\r
\r
type Rgb = [number, number, number];\r
\r
/** Source position in % of the section, the direction the rays point (0 = up, clockwise) and the default fan. */\r
const SOURCES: Record<LightRaysSource, { x: number; y: number; dir: number; spread: number }> = {\r
  top: { x: 50, y: -8, dir: 180, spread: 84 },\r
  'top-left': { x: -6, y: -8, dir: 138, spread: 66 },\r
  'top-right': { x: 106, y: -8, dir: 222, spread: 66 },\r
  heading: { x: 50, y: 40, dir: 0, spread: 360 },\r
};\r
/** Each ray layer is 15% larger than the section on every side, so it can sway without showing an edge. */\r
const OVER = 15;\r
const LAYERS = 3;\r
const SWAY = [\r
  { amp: 2.2, w: 0.23, ph: 0.4, ow: 0.37, oph: 1.1 },\r
  { amp: -1.7, w: 0.31, ph: 2.1, ow: 0.29, oph: 2.6 },\r
  { amp: 2.8, w: 0.17, ph: 4.2, ow: 0.43, oph: 0.2 },\r
];\r
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
const r2 = (v: number) => Math.round(v * 100) / 100;\r
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];\r
\r
/** Integer hash to 0..1: the same on the server and in every browser (no Math.random in render). */\r
function hash(n: number) {\r
  let h = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d);\r
  h ^= h >>> 15;\r
  h = Math.imul(h, 0x165667b1);\r
  h ^= h >>> 13;\r
  return (h >>> 0) / 4294967296;\r
}\r
\r
function mulberry32(seed: number) {\r
  let s = seed >>> 0;\r
  return () => {\r
    s = (s + 0x6d2b79f5) >>> 0;\r
    let t = s;\r
    t = Math.imul(t ^ (t >>> 15), t | 1);\r
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);\r
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\r
  };\r
}\r
\r
/** One conic gradient per layer; rays are spread over the layers so they overlap like real shafts. */\r
function buildLayers(count: number, spread: number, dir: number, intensity: number, lx: number, ly: number) {\r
  const n = clamp(Math.round(count), 1, 24);\r
  const S = clamp(spread, 10, 360);\r
  const gap = S / n;\r
  const k = clamp(intensity, 0, 2);\r
  const out: string[] = [];\r
  for (let l = 0; l < LAYERS; l++) {\r
    const stops: string[] = [];\r
    for (let i = l; i < n; i += LAYERS) {\r
      const hw = clamp(gap * (0.16 + 0.24 * hash(i * 3 + 2)), 0.5, 9);\r
      const a = clamp(gap * (i + 0.5) + (hash(i * 3 + 1) - 0.5) * 0.5 * gap, hw, S - hw);\r
      const pct = Math.round(clamp((0.16 + 0.3 * hash(i * 3 + 3)) * k, 0, 1) * 100);\r
      const half = Math.round(pct * 0.6);\r
      const c = hash(i * 7 + 5) < 0.3 ? 'var(--lr-ray-soft)' : 'var(--lr-ray)';\r
      stops.push(\r
        \`transparent \${r2(a - hw)}deg, color-mix(in srgb, \${c} \${half}%, transparent) \${r2(a - hw / 2)}deg, \` +\r
          \`color-mix(in srgb, \${c} \${pct}%, transparent) \${r2(a)}deg, color-mix(in srgb, \${c} \${half}%, transparent) \${r2(a + hw / 2)}deg, transparent \${r2(a + hw)}deg\`,\r
      );\r
    }\r
    out.push(stops.length ? \`conic-gradient(from \${r2(dir - S / 2)}deg at \${lx}% \${ly}%, transparent 0deg, \${stops.join(', ')}, transparent \${r2(S)}deg)\` : '');\r
  }\r
  return out;\r
}\r
\r
function DefaultCopy() {\r
  return (\r
    <div className={C.copy}>\r
      <p className={C.eyebrow}>Sample section</p>\r
      <h2 className={C.title}>First light on something new</h2>\r
      <p className={C.text}>\r
        Soft shafts of light fall from above while dust drifts slowly through the beams. Layered gradients keep it light on any device.\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export default function LightRays({\r
  source = 'top',\r
  rays = 9,\r
  intensity = 1,\r
  spread,\r
  speed = 1,\r
  motes = 1,\r
  defaultPaused = false,\r
  scrim = true,\r
  height = 560,\r
  pauseLabel = 'Pause background animation',\r
  theme = 'dark',\r
  accent = '#FFC56B',\r
  decoration = 'default',\r
  className = '',\r
  children,\r
}: LightRaysProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(defaultPaused);\r
  const uid = useId();\r
  const grainId = 'lrg' + uid.replace(/[^\\w-]/g, '');\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const glowRef = useRef<HTMLDivElement>(null);\r
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);\r
  const engine = useRef<{ sync: () => void } | null>(null);\r
\r
  const src = SOURCES[source] ?? SOURCES.top;\r
  const fan = clamp(spread ?? src.spread, 10, 360);\r
  const lx = r2((src.x + OVER) / (1 + (OVER * 2) / 100));\r
  const ly = r2((src.y + OVER) / (1 + (OVER * 2) / 100));\r
  const layers = useMemo(() => buildLayers(rays, fan, src.dir, intensity, lx, ly), [rays, fan, src.dir, intensity, lx, ly]);\r
  const opts = useRef<Opts>({ sx: src.x, sy: src.y, dir: src.dir, spread: fan, speed, motes, paused, reduced, theme });\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!root || !canvas || !ctx) return;\r
    const rand = mulberry32(97);\r
    const probe = document.createElement('canvas');\r
    probe.width = probe.height = 1;\r
    const pc = probe.getContext('2d', { willReadFrequently: true });\r
    const sprite = document.createElement('canvas');\r
    sprite.width = sprite.height = 32;\r
    const sc = sprite.getContext('2d');\r
    let list: Mote[] = [];\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let raf = 0;\r
    let last = 0;\r
    let t = 0;\r
    let frames = 0;\r
    let onScreen = false;\r
    let shown = document.visibilityState !== 'hidden';\r
    let still = true;\r
    let additive = true;\r
\r
    const toRgb = (c: string, fb: Rgb): Rgb => {\r
      if (!pc || !c) return fb;\r
      pc.fillStyle = '#010203';\r
      pc.fillStyle = c;\r
      if (pc.fillStyle === '#010203' && c !== '#010203') return fb;\r
      pc.clearRect(0, 0, 1, 1);\r
      pc.fillRect(0, 0, 1, 1);\r
      const d = pc.getImageData(0, 0, 1, 1).data;\r
      return [d[0] ?? fb[0], d[1] ?? fb[1], d[2] ?? fb[2]];\r
    };\r
    // A soft round sprite in the theme's mote colour, drawn once per colour.\r
    const readColors = () => {\r
      if (!sc) return;\r
      const a = toRgb(getComputedStyle(root).getPropertyValue('--lr-accent').trim(), [255, 197, 107]);\r
      const light = opts.current.theme === 'light';\r
      const c = light ? mix(a, [70, 44, 8], 0.55) : mix(a, [255, 255, 255], 0.45);\r
      additive = !light;\r
      const rgb = c.map(Math.round).join(', ');\r
      const g = sc.createRadialGradient(16, 16, 0, 16, 16, 16);\r
      g.addColorStop(0, \`rgba(\${rgb}, 1)\`);\r
      g.addColorStop(0.35, \`rgba(\${rgb}, 0.55)\`);\r
      g.addColorStop(1, \`rgba(\${rgb}, 0)\`);\r
      sc.clearRect(0, 0, 32, 32);\r
      sc.fillStyle = g;\r
      sc.fillRect(0, 0, 32, 32);\r
    };\r
\r
    const spawn = (m: Mote, anywhere: boolean) => {\r
      m.x = rand() * w;\r
      m.y = anywhere ? rand() * h : h + 6;\r
      m.r = 0.6 + rand() * 1.5;\r
      m.vy = 0.06 + rand() * 0.2;\r
      m.ph = rand() * Math.PI * 2;\r
      m.f = 0.35 + rand() * 0.8;\r
      m.a = 0.35 + rand() * 0.55;\r
    };\r
    const fit = () => {\r
      const k = Math.max(0, opts.current.motes);\r
      const n = k > 0 && w && h ? Math.round(clamp(((w * h) / 10000) * 1.1 * k, 12, 160)) : 0;\r
      while (list.length < n) {\r
        const m: Mote = { x: 0, y: 0, r: 1, vy: 0, ph: 0, f: 1, a: 1 };\r
        spawn(m, true);\r
        list.push(m);\r
      }\r
      if (list.length > n) list.length = n;\r
      for (const m of list) if (m.x > w || m.y > h + 6) spawn(m, true);\r
      root.setAttribute('data-count', String(list.length));\r
    };\r
\r
    // Motes glow more inside the fan of rays and near the source.\r
    const drawMotes = () => {\r
      const o = opts.current;\r
      ctx.setTransform(1, 0, 0, 1, 0, 0);\r
      ctx.clearRect(0, 0, canvas.width, canvas.height);\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.globalCompositeOperation = additive ? 'lighter' : 'source-over';\r
      const sx = (o.sx / 100) * w;\r
      const sy = (o.sy / 100) * h;\r
      const reach = Math.hypot(w, h) || 1;\r
      for (const m of list) {\r
        const dx = m.x - sx;\r
        const dy = m.y - sy;\r
        let cone = 1;\r
        if (o.spread < 360) {\r
          const ang = (Math.atan2(dx, -dy) * 180) / Math.PI;\r
          const off = Math.abs(((ang - o.dir + 540) % 360) - 180);\r
          cone = clamp(1 - (off - o.spread / 2) / 18, 0.22, 1);\r
        }\r
        const near = 1 - 0.55 * Math.min(1, Math.hypot(dx, dy) / reach);\r
        const tw = 0.55 + 0.45 * Math.sin(t * m.f * 1.7 + m.ph * 2);\r
        ctx.globalAlpha = clamp(m.a * tw * cone * near, 0, 1);\r
        const s = m.r * 6;\r
        ctx.drawImage(sprite, m.x - s / 2, m.y - s / 2, s, s);\r
      }\r
      ctx.globalAlpha = 1;\r
      ctx.globalCompositeOperation = 'source-over';\r
    };\r
\r
    const sway = () => {\r
      layerRefs.current.forEach((el, i) => {\r
        const s = SWAY[i];\r
        if (!el || !s) return;\r
        el.style.transform = \`rotate(\${(s.amp * Math.sin(t * s.w + s.ph)).toFixed(3)}deg)\`;\r
        el.style.opacity = (0.84 + 0.16 * Math.sin(t * s.ow + s.oph)).toFixed(3);\r
      });\r
      if (glowRef.current) glowRef.current.style.opacity = (0.86 + 0.14 * Math.sin(t * 0.5)).toFixed(3);\r
    };\r
    const rest = () => {\r
      layerRefs.current.forEach((el) => {\r
        if (!el) return;\r
        el.style.transform = '';\r
        el.style.opacity = '';\r
      });\r
      if (glowRef.current) glowRef.current.style.opacity = '';\r
    };\r
\r
    const shouldRun = () => {\r
      const o = opts.current;\r
      return !still && !o.paused && onScreen && shown && w > 0 && h > 0;\r
    };\r
    const setState = () => {\r
      const o = opts.current;\r
      root.setAttribute('data-state', still ? 'static' : raf ? 'running' : o.paused ? 'paused' : 'idle');\r
    };\r
    const frame = (now: number) => {\r
      raf = 0;\r
      if (!shouldRun()) {\r
        setState();\r
        return;\r
      }\r
      raf = requestAnimationFrame(frame);\r
      const dt = last ? Math.min(now - last, 50) : 16.67;\r
      last = now;\r
      const o = opts.current;\r
      const k = (dt / 16.67) * o.speed;\r
      t += (dt / 1000) * o.speed;\r
      for (const m of list) {\r
        m.y -= m.vy * k;\r
        m.x += Math.sin(t * m.f + m.ph) * 0.16 * k;\r
        if (m.y < -6 || m.x < -6 || m.x > w + 6) spawn(m, false);\r
      }\r
      sway();\r
      drawMotes();\r
      frames++;\r
      if (frames % 10 === 0) root.setAttribute('data-frames', String(frames));\r
    };\r
    const wake = () => {\r
      if (shouldRun()) {\r
        if (!raf) {\r
          last = 0;\r
          raf = requestAnimationFrame(frame);\r
        }\r
      } else if (raf) {\r
        cancelAnimationFrame(raf);\r
        raf = 0;\r
      }\r
      setState();\r
    };\r
\r
    const sync = () => {\r
      const o = opts.current;\r
      readColors();\r
      fit();\r
      const nextStill = o.reduced || o.speed <= 0;\r
      if (nextStill) rest();\r
      else if (still) sway();\r
      still = nextStill;\r
      // Paused, off screen or still: keep one current frame on the canvas.\r
      drawMotes();\r
      wake();\r
    };\r
\r
    const resize = () => {\r
      const nw = root.clientWidth;\r
      const nh = root.clientHeight;\r
      const nd = Math.min(window.devicePixelRatio || 1, 2);\r
      if (nw === w && nh === h && nd === dpr) return;\r
      w = nw;\r
      h = nh;\r
      dpr = nd;\r
      canvas.width = Math.max(1, Math.round(w * dpr));\r
      canvas.height = Math.max(1, Math.round(h * dpr));\r
      fit();\r
      drawMotes();\r
      wake();\r
    };\r
\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(root);\r
    const io = new IntersectionObserver((entries) => {\r
      const e = entries[entries.length - 1];\r
      onScreen = !!e && e.isIntersecting;\r
      wake();\r
    });\r
    io.observe(root);\r
    const onVis = () => {\r
      shown = document.visibilityState !== 'hidden';\r
      wake();\r
    };\r
    document.addEventListener('visibilitychange', onVis);\r
\r
    resize();\r
    engine.current = { sync };\r
    sync();\r
\r
    return () => {\r
      engine.current = null;\r
      if (raf) cancelAnimationFrame(raf);\r
      raf = 0;\r
      ro.disconnect();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', onVis);\r
      rest();\r
    };\r
  }, []);\r
\r
  useEffect(() => {\r
    opts.current = { sx: src.x, sy: src.y, dir: src.dir, spread: fan, speed, motes, paused, reduced, theme };\r
    engine.current?.sync();\r
  }, [src.x, src.y, src.dir, fan, speed, motes, paused, reduced, theme, accent]);\r
\r
  const style = {\r
    '--lr-accent-prop': accent,\r
    '--lr-ox': src.x + '%',\r
    '--lr-oy': src.y + '%',\r
    minHeight: typeof height === 'number' ? height + 'px' : height,\r
  } as CSSProperties;\r
\r
  return (\r
    <div\r
      ref={rootRef}\r
      className={C.root + ' ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      data-source={source}\r
      data-scrim={scrim ? 'on' : 'off'}\r
      style={style}\r
    >\r
      <div className={C.rays} aria-hidden="true">\r
        {layers.map((image, i) =>\r
          image ? (\r
            <div\r
              key={i}\r
              ref={(el) => {\r
                layerRefs.current[i] = el;\r
              }}\r
              className={i === LAYERS - 1 ? C.layer + ' ' + C.layerExtra : C.layer}\r
              data-extra={i === LAYERS - 1 ? '' : undefined}\r
              style={{ backgroundImage: image, transformOrigin: \`\${lx}% \${ly}%\` }}\r
            />\r
          ) : null,\r
        )}\r
      </div>\r
      <div ref={glowRef} className={C.glow} aria-hidden="true" />\r
      <canvas ref={canvasRef} className={C.motes} aria-hidden="true" />\r
      <svg className={C.grain} aria-hidden="true" focusable="false" width="100%" height="100%">\r
        <filter id={grainId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">\r
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />\r
          <feColorMatrix type="saturate" values="0" />\r
        </filter>\r
        <rect width="100%" height="100%" filter={\`url(#\${grainId})\`} />\r
      </svg>\r
      <div className={C.content}>{children === undefined ? <DefaultCopy /> : children}</div>\r
      <button type="button" className={C.pause} aria-pressed={paused} aria-label={pauseLabel} onClick={() => setPaused((p) => !p)}>\r
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">\r
          {paused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />}\r
        </svg>\r
      </button>\r
    </div>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update: () => void) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};