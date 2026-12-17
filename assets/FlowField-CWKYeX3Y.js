var e=`import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';\r
\r
/**\r
 * FlowField — thousands of fine streaks drifting along a smooth curl-noise\r
 * field, leaving soft trails on a 2D canvas, and parting around the pointer.\r
 * The particle count follows the area of the section. Reduced motion shows a\r
 * still, pre-drawn frame of the streamlines. Tailwind CSS. Zero dependencies.\r
 */\r
export interface FlowFieldProps {\r
  /** Particles per 10,000 px² of area, so small screens draw fewer. */\r
  density?: number;\r
  /** Upper limit of particles, whatever the size. */\r
  maxParticles?: number;\r
  /** 1 = default, 2 = twice as fast. 0 freezes the picture. */\r
  speed?: number;\r
  /** Size of the swirls: higher = wider, calmer curves. */\r
  fieldScale?: number;\r
  /** How long the trails linger, from 0 (short) to 1 (long). */\r
  trail?: number;\r
  /** The stream parts around the pointer. */\r
  interactive?: boolean;\r
  /** Start paused. */\r
  defaultPaused?: boolean;\r
  /** Same seed, same field and same still frame. */\r
  seed?: number;\r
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
  root: "group/ff relative box-border grid w-full max-w-full min-w-0 overflow-hidden isolate text-[color:var(--ff-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-center [--ff-accent:var(--cg-accent,var(--ff-accent-prop,#9bf26b))] [--ff-focus:var(--cg-focus,var(--ff-accent))] [background:radial-gradient(80%_70%_at_12%_8%,var(--ff-glow-1),transparent_70%),radial-gradient(70%_80%_at_92%_100%,var(--ff-glow-2),transparent_70%),var(--ff-bg)] data-[theme=dark]:[--ff-bg:var(--cg-bg,#05110f)] data-[theme=dark]:[--ff-fg:var(--cg-fg,#effaf4)] data-[theme=dark]:[--ff-muted:var(--cg-muted,#bfd3cb)] data-[theme=dark]:[--ff-eyebrow:color-mix(in_oklab,var(--ff-accent)_80%,#fff)] data-[theme=dark]:[--ff-glow-1:color-mix(in_oklab,var(--ff-accent)_16%,transparent)] data-[theme=dark]:[--ff-glow-2:rgb(16_128_120/0.24)] data-[theme=light]:[--ff-bg:var(--cg-bg,#f4f1e8)] data-[theme=light]:[--ff-fg:var(--cg-fg,#10211d)] data-[theme=light]:[--ff-muted:var(--cg-muted,#3d4f48)] data-[theme=light]:[--ff-eyebrow:color-mix(in_oklab,var(--ff-accent)_30%,#0c1d19)] data-[theme=light]:[--ff-glow-1:color-mix(in_oklab,var(--ff-accent)_14%,transparent)] data-[theme=light]:[--ff-glow-2:rgb(30_80_120/0.1)] data-[decoration=none]:[background:var(--ff-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",\r
  canvas: "absolute inset-0 z-0 block w-full h-full pointer-events-none forced-colors:hidden",\r
  content: "relative z-[1] box-border grid place-items-center min-w-0 [padding:clamp(40px,8vw,96px)_clamp(20px,5vw,64px)_clamp(72px,9vw,104px)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:pointer-events-none before:[background:radial-gradient(max(64%,360px)_max(60%,280px)_at_50%_50%,color-mix(in_srgb,var(--ff-bg)_90%,transparent)_0%,color-mix(in_srgb,var(--ff-bg)_82%,transparent)_45%,color-mix(in_srgb,var(--ff-bg)_45%,transparent)_75%,transparent_100%)] group-data-[scrim=off]/ff:before:hidden forced-colors:before:hidden",\r
  copy: "max-w-[680px] min-w-0 [text-shadow:0_1px_16px_var(--ff-bg)]",\r
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--ff-eyebrow)] text-[12px] font-semibold tracking-[0.18em] leading-[1.4] uppercase forced-colors:text-[CanvasText]",\r
  title: "m-0 text-[color:var(--ff-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,5.2vw,60px)] font-[650] tracking-[-0.02em] leading-[1.06] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  text: "max-w-[56ch] mt-[18px] mx-auto mb-0 text-[color:var(--ff-muted)] text-[length:clamp(15px,1.7vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  pause: "absolute right-3 bottom-3 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:color-mix(in_oklab,var(--ff-fg)_55%,var(--ff-bg))] rounded-full bg-[color:color-mix(in_srgb,var(--ff-bg)_80%,transparent)] text-[color:var(--ff-fg)] cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--ff-accent)] aria-pressed:border-[color:var(--ff-eyebrow)] aria-pressed:text-[color:var(--ff-eyebrow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ff-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",\r
};\r
\r
interface Particle {\r
  x: number;\r
  y: number;\r
  px: number;\r
  py: number;\r
  life: number;\r
  b: number;\r
}\r
\r
interface Opts {\r
  density: number;\r
  maxParticles: number;\r
  speed: number;\r
  fieldScale: number;\r
  trail: number;\r
  interactive: boolean;\r
  paused: boolean;\r
  reduced: boolean;\r
  theme: 'dark' | 'light';\r
  accent: string;\r
}\r
\r
type Rgb = [number, number, number];\r
\r
const MIN_COUNT = 60;\r
const STATIC_MAX = 1400;\r
const STATIC_STEPS = 90;\r
const RADIUS = 140;\r
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];\r
const rgba = (c: Rgb, a: number) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;\r
\r
/** Small seeded random number generator (same seed, same numbers). */\r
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
/** 3D gradient noise (Perlin style) with a hashed lattice, so no lookup tables. */\r
function makeNoise(seed: number) {\r
  const s = Math.imul(seed | 0, 0x9e3779b1);\r
  const hash = (x: number, y: number, z: number) => {\r
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ s;\r
    h = Math.imul(h ^ (h >>> 13), 1274126177);\r
    return (h ^ (h >>> 16)) & 15;\r
  };\r
  const grad = (h: number, x: number, y: number, z: number) => {\r
    const u = h < 8 ? x : y;\r
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;\r
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);\r
  };\r
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);\r
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;\r
  return (x: number, y: number, z: number) => {\r
    const X = Math.floor(x);\r
    const Y = Math.floor(y);\r
    const Z = Math.floor(z);\r
    const fx = x - X;\r
    const fy = y - Y;\r
    const fz = z - Z;\r
    const u = fade(fx);\r
    const v = fade(fy);\r
    const w = fade(fz);\r
    return lerp(\r
      lerp(\r
        lerp(grad(hash(X, Y, Z), fx, fy, fz), grad(hash(X + 1, Y, Z), fx - 1, fy, fz), u),\r
        lerp(grad(hash(X, Y + 1, Z), fx, fy - 1, fz), grad(hash(X + 1, Y + 1, Z), fx - 1, fy - 1, fz), u),\r
        v,\r
      ),\r
      lerp(\r
        lerp(grad(hash(X, Y, Z + 1), fx, fy, fz - 1), grad(hash(X + 1, Y, Z + 1), fx - 1, fy, fz - 1), u),\r
        lerp(grad(hash(X, Y + 1, Z + 1), fx, fy - 1, fz - 1), grad(hash(X + 1, Y + 1, Z + 1), fx - 1, fy - 1, fz - 1), u),\r
        v,\r
      ),\r
      w,\r
    );\r
  };\r
}\r
\r
function DefaultCopy() {\r
  return (\r
    <div className={C.copy}>\r
      <p className={C.eyebrow}>Sample section</p>\r
      <h2 className={C.title}>Let your ideas find their current</h2>\r
      <p className={C.text}>\r
        Thousands of fine streaks drift along a smooth, ever-changing flow field behind your content. Move your pointer through it to part the stream.\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export default function FlowField({\r
  density = 16,\r
  maxParticles = 4000,\r
  speed = 1,\r
  fieldScale = 1,\r
  trail = 0.6,\r
  interactive = true,\r
  defaultPaused = false,\r
  seed = 11,\r
  scrim = true,\r
  height = 520,\r
  pauseLabel = 'Pause background animation',\r
  theme = 'dark',\r
  accent = '#9BF26B',\r
  decoration = 'default',\r
  className = '',\r
  children,\r
}: FlowFieldProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(defaultPaused);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const engine = useRef<{ sync: () => void } | null>(null);\r
  const opts = useRef<Opts>({ density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent });\r
\r
  // The engine: one canvas loop per instance, set up once per seed.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!root || !canvas || !ctx) return;\r
    const noise = makeNoise(seed);\r
    const rand = mulberry32(seed * 7919 + 1);\r
    const probe = document.createElement('canvas');\r
    probe.width = probe.height = 1;\r
    const pc = probe.getContext('2d', { willReadFrequently: true });\r
    let parts: Particle[] = [];\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let raf = 0;\r
    let last = 0;\r
    let z = 0;\r
    let frames = 0;\r
    let onScreen = false;\r
    let shown = document.visibilityState !== 'hidden';\r
    let mode: 'live' | 'static' = 'live';\r
    let staticKey = '';\r
    let redraw = 0;\r
    let strokes = ['', '', ''];\r
    const widths = [1, 1.3, 0.7];\r
    const ptr = { x: 0, y: 0, on: false };\r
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
    const readColors = () => {\r
      const a = toRgb(getComputedStyle(root).getPropertyValue('--ff-accent').trim(), [155, 242, 107]);\r
      if (opts.current.theme === 'light') {\r
        const ink: Rgb = [20, 48, 43];\r
        strokes = [rgba(mix(a, ink, 0.5), 0.5), rgba(ink, 0.42), rgba(mix(a, ink, 0.18), 0.6)];\r
      } else {\r
        strokes = [rgba(a, 0.55), rgba(mix(a, [15, 143, 134], 0.6), 0.62), rgba(mix(a, [255, 255, 255], 0.6), 0.7)];\r
      }\r
    };\r
\r
    const spawn = (q: Particle, r: () => number) => {\r
      q.x = q.px = r() * w;\r
      q.y = q.py = r() * h;\r
      q.life = 60 + r() * 220;\r
    };\r
    const target = () => {\r
      const o = opts.current;\r
      if (!w || !h) return 0;\r
      const max = Math.max(1, Math.round(o.maxParticles));\r
      return Math.round(clamp(((w * h) / 10000) * Math.max(0, o.density), Math.min(MIN_COUNT, max), max));\r
    };\r
    // Add or drop particles to match the area; the ones already flowing keep going.\r
    const fit = () => {\r
      const n = target();\r
      while (parts.length < n) {\r
        const i = parts.length % 5;\r
        const q: Particle = { x: 0, y: 0, px: 0, py: 0, life: 0, b: i < 2 ? 0 : i < 4 ? 1 : 2 };\r
        spawn(q, rand);\r
        parts.push(q);\r
      }\r
      if (parts.length > n) parts.length = n;\r
      for (const q of parts) if (q.x > w || q.y > h) spawn(q, rand);\r
      root.setAttribute('data-count', String(parts.length));\r
    };\r
\r
    /** Moves every particle one step; k is the step length (1 = one frame at speed 1). */\r
    const step = (k: number, zz: number, withPointer: boolean, r: () => number, list: Particle[]) => {\r
      const o = opts.current;\r
      const sc = 0.0021 / Math.max(0.2, o.fieldScale);\r
      const e = 0.35;\r
      const v = 1.25 * k;\r
      const R2 = RADIUS * RADIUS;\r
      for (const q of list) {\r
        q.px = q.x;\r
        q.py = q.y;\r
        const nx = q.x * sc;\r
        const ny = q.y * sc;\r
        const n0 = noise(nx, ny, zz);\r
        // Curl of a noise potential: a divergence-free flow, so streaks never clump.\r
        let vx = (noise(nx, ny + e, zz) - n0) / e + 0.18;\r
        let vy = -(noise(nx + e, ny, zz) - n0) / e - 0.05;\r
        if (withPointer && ptr.on) {\r
          const dx = q.x - ptr.x;\r
          const dy = q.y - ptr.y;\r
          const d2 = dx * dx + dy * dy;\r
          if (d2 < R2 && d2 > 0.01) {\r
            const d = Math.sqrt(d2);\r
            const f = 1 - d / RADIUS;\r
            const ux = dx / d;\r
            const uy = dy / d;\r
            const dot = vx * ux + vy * uy;\r
            if (dot < 0) {\r
              vx -= ux * dot * f * 2;\r
              vy -= uy * dot * f * 2;\r
            }\r
            vx += (ux - uy * 0.7) * f * 1.1;\r
            vy += (uy + ux * 0.7) * f * 1.1;\r
          }\r
        }\r
        q.x += vx * v;\r
        q.y += vy * v;\r
        q.life -= k;\r
        if (q.life <= 0 || q.x < -2 || q.x > w + 2 || q.y < -2 || q.y > h + 2) spawn(q, r);\r
      }\r
    };\r
    const draw = (list: Particle[], alpha: number) => {\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.globalCompositeOperation = 'source-over';\r
      ctx.globalAlpha = alpha;\r
      for (let b = 0; b < 3; b++) {\r
        ctx.strokeStyle = strokes[b] ?? '';\r
        ctx.lineWidth = widths[b] ?? 1;\r
        ctx.beginPath();\r
        for (const q of list) {\r
          if (q.b !== b || (q.px === q.x && q.py === q.y)) continue;\r
          ctx.moveTo(q.px, q.py);\r
          ctx.lineTo(q.x, q.y);\r
        }\r
        ctx.stroke();\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
    // Trails: wipe a little alpha each frame (the CSS backdrop shows through).\r
    const fade = (amount: number) => {\r
      ctx.setTransform(1, 0, 0, 1, 0, 0);\r
      ctx.globalCompositeOperation = 'destination-out';\r
      ctx.fillStyle = \`rgba(0, 0, 0, \${amount})\`;\r
      ctx.fillRect(0, 0, canvas.width, canvas.height);\r
      ctx.globalCompositeOperation = 'source-over';\r
    };\r
\r
    // Reduced motion / speed 0: draw long streamlines once from a still field.\r
    const renderStatic = () => {\r
      ctx.setTransform(1, 0, 0, 1, 0, 0);\r
      ctx.clearRect(0, 0, canvas.width, canvas.height);\r
      if (!w || !h) return;\r
      const r = mulberry32(seed * 31 + 7);\r
      const list = parts.slice(0, STATIC_MAX).map((q) => {\r
        const c = { ...q };\r
        spawn(c, r);\r
        return c;\r
      });\r
      for (let i = 0; i < STATIC_STEPS; i++) {\r
        fade(0.012);\r
        step(1, 0.37, false, r, list);\r
        draw(list, 0.8);\r
      }\r
    };\r
\r
    // Warm up once so the field opens already flowing, not blank.\r
    const warm = () => {\r
      for (let i = 0; i < 36; i++) {\r
        fade(0.06);\r
        step(1, z, false, rand, parts);\r
        draw(parts, 1);\r
      }\r
      frames = Math.max(frames, 1);\r
    };\r
\r
    const running = () => raf !== 0;\r
    const shouldRun = () => {\r
      const o = opts.current;\r
      return mode === 'live' && !o.paused && onScreen && shown && w > 0 && h > 0;\r
    };\r
    const setState = () => {\r
      const o = opts.current;\r
      root.setAttribute('data-state', mode === 'static' ? 'static' : running() ? 'running' : o.paused ? 'paused' : 'idle');\r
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
      const k = dt / 16.67;\r
      const o = opts.current;\r
      if (frames === 0) warm();\r
      z += 0.00011 * dt * o.speed;\r
      fade(clamp((0.12 - 0.095 * clamp(o.trail, 0, 1)) * k, 0.01, 0.6));\r
      step(k * o.speed, z, o.interactive, rand, parts);\r
      draw(parts, 1);\r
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
      if (o.reduced || o.speed <= 0) {\r
        const key = [w, h, dpr, o.density, o.maxParticles, o.fieldScale, strokes.join('|')].join(',');\r
        if (mode !== 'static' || key !== staticKey) {\r
          mode = 'static';\r
          staticKey = key;\r
          renderStatic();\r
        }\r
      } else {\r
        // Leaving the still frame: it simply fades out under the live trails.\r
        if (mode === 'static') frames = Math.max(frames, 1);\r
        mode = 'live';\r
        staticKey = '';\r
        // Starting paused: show a flowing frame rather than an empty canvas.\r
        if (frames === 0 && o.paused && w && h) warm();\r
      }\r
      wake();\r
    };\r
\r
    const resize = () => {\r
      const nw = root.clientWidth;\r
      const nh = root.clientHeight;\r
      const nd = Math.min(window.devicePixelRatio || 1, 2);\r
      if (nw === w && nh === h && nd === dpr) return;\r
      // Keep what is drawn: copy it, resize, paint it back at the same CSS size.\r
      let snap: HTMLCanvasElement | null = null;\r
      if (canvas.width && canvas.height && w && h) {\r
        snap = document.createElement('canvas');\r
        snap.width = canvas.width;\r
        snap.height = canvas.height;\r
        snap.getContext('2d')?.drawImage(canvas, 0, 0);\r
      }\r
      const ow = w;\r
      const oh = h;\r
      w = nw;\r
      h = nh;\r
      dpr = nd;\r
      canvas.width = Math.max(1, Math.round(w * dpr));\r
      canvas.height = Math.max(1, Math.round(h * dpr));\r
      if (snap) {\r
        ctx.setTransform(1, 0, 0, 1, 0, 0);\r
        ctx.drawImage(snap, 0, 0, snap.width, snap.height, 0, 0, ow * dpr, oh * dpr);\r
      }\r
      fit();\r
      if (mode === 'static') {\r
        window.clearTimeout(redraw);\r
        redraw = window.setTimeout(sync, 140);\r
      } else wake();\r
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
    const onMove = (e: PointerEvent) => {\r
      const r = root.getBoundingClientRect();\r
      ptr.x = e.clientX - r.left;\r
      ptr.y = e.clientY - r.top;\r
      ptr.on = true;\r
    };\r
    const onLeave = () => {\r
      ptr.on = false;\r
    };\r
    root.addEventListener('pointermove', onMove, { passive: true });\r
    root.addEventListener('pointerleave', onLeave);\r
    root.addEventListener('pointercancel', onLeave);\r
\r
    resize();\r
    engine.current = { sync };\r
    sync();\r
\r
    return () => {\r
      engine.current = null;\r
      if (raf) cancelAnimationFrame(raf);\r
      raf = 0;\r
      window.clearTimeout(redraw);\r
      ro.disconnect();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', onVis);\r
      root.removeEventListener('pointermove', onMove);\r
      root.removeEventListener('pointerleave', onLeave);\r
      root.removeEventListener('pointercancel', onLeave);\r
    };\r
  }, [seed]);\r
\r
  // Options, pause, reduced motion and theme: hand them to the running engine.\r
  useEffect(() => {\r
    opts.current = { density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent };\r
    engine.current?.sync();\r
  }, [density, maxParticles, speed, fieldScale, trail, interactive, paused, reduced, theme, accent]);\r
\r
  const style = {\r
    '--ff-accent-prop': accent,\r
    minHeight: typeof height === 'number' ? height + 'px' : height,\r
  } as CSSProperties;\r
\r
  return (\r
    <div ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-scrim={scrim ? 'on' : 'off'} style={style}>\r
      <canvas ref={canvasRef} className={C.canvas} aria-hidden="true" />\r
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