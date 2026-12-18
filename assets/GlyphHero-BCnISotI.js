var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
const STYLES = \`[data-glyph-hero]{--gh-bg:var(--cg-bg, #121210);--gh-fg:var(--cg-fg, #ece8df);--gh-muted:var(--cg-muted, rgba(236,232,223,.64));--gh-line:var(--cg-border, rgba(236,232,223,.16));--gh-field:#1b1b18;--gh-glyph:var(--gh-accent)}\r
[data-glyph-hero][data-theme=light]{--gh-bg:var(--cg-bg, #ffe5f2);--gh-fg:var(--cg-fg, #430d37);--gh-muted:var(--cg-muted, rgba(18,18,16,.64));--gh-line:var(--cg-border, rgba(18,18,16,.16));--gh-field:#fff;--gh-glyph:var(--cg-ink, #121210)}\r
@container (max-width:479px){[data-gh-form]{flex-direction:column;border-radius:22px}[data-gh-form] input{height:46px}}\r
[data-gh-done]{animation:glyph-hero-in .4s ease both}\r
@keyframes glyph-hero-in{from{opacity:0;transform:translateY(6px)}}\r
@media (prefers-reduced-motion:reduce){[data-gh-done]{animation:none}}\r
[data-glyph-hero][data-theme='light'] {--gh-glyph: #B40065; background-image: var(--cg-decoration, radial-gradient(ellipse at center,#fff9f8,transparent 70%));}\r
[data-glyph-hero] h1 {font-family: Georgia,serif; font-style: italic; font-weight: 500; letter-spacing: -.065em;}\`;\r
\r
/**\r
 * GlyphHero — a full hero section over a living field of ASCII glyphs.\r
 * The field drifts in slow waves, fades out behind the headline so the\r
 * text stays clear, brightens under the cursor and ripples on click.\r
 * Comes with an email signup. Canvas based, pauses off screen. Dark or\r
 * light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface GlyphHeroProps {\r
  /** Small pill above the headline. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Email field placeholder. */\r
  placeholder?: string;\r
  buttonLabel?: string;\r
  /** Shown after someone signs up. */\r
  successText?: string;\r
  /** Small print under the form. */\r
  note?: string;\r
  /** Called with the email. May return a Promise. */\r
  onSubmit?: ((email: string) => void | Promise<unknown>) | null;\r
  /** Glyphs from light to dense. */\r
  chars?: string;\r
  /** Px per glyph. */\r
  cellSize?: number;\r
  speed?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Minimum height of the section. */\r
  height?: string;\r
  className?: string;\r
}\r
\r
export default function GlyphHero({\r
  eyebrow = 'Private beta',\r
  title = 'Software that feels alive.',\r
  text = 'We are building a calmer way to make things for the web. Leave your email and get in before everyone else.',\r
  placeholder = 'you@company.com',\r
  buttonLabel = 'Join the list',\r
  successText = "You're on the list. We'll be in touch soon.",\r
  note = 'Join 2,400 builders. No spam, ever.',\r
  onSubmit = null, // (email) => void, or a Promise\r
  chars = ' .:-+*#%@', // light to dense\r
  cellSize = 14, // px per glyph\r
  speed = 1,\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#FF78B3',\r
  height = '100svh', // min height of the section\r
  className = '',\r
}: GlyphHeroProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ chars, cellSize, speed });\r
  const redraw = useRef<(() => void) | null>(null);\r
  useEffect(() => {\r
    opts.current = { chars, cellSize, speed };\r
  });\r
  const [email, setEmail] = useState('');\r
  const [sent, setSent] = useState(false);\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!wrap || !canvas || !ctx) return;\r
    const still = reduced;\r
\r
    // smooth 3D value noise, so the field drifts like smoke instead of stripes\r
    const perm = new Uint8Array(256);\r
    for (let i = 0; i < 256; i++) perm[i] = i;\r
    for (let i = 255, seed = 7; i > 0; i--) {\r
      seed = (seed * 16807) % 2147483647;\r
      const j = seed % (i + 1);\r
      [perm[i], perm[j]] = [perm[j]!, perm[i]!];\r
    }\r
    const hash = (x: number, y: number, z: number) => perm[(perm[(perm[x & 255]! + y) & 255]! + z) & 255]! / 255;\r
    const ease = (v: number) => v * v * (3 - 2 * v);\r
    const mix = (a: number, b: number, v: number) => a + (b - a) * v;\r
    const noise = (x: number, y: number, z: number) => {\r
      const xi = Math.floor(x);\r
      const yi = Math.floor(y);\r
      const zi = Math.floor(z);\r
      const u = ease(x - xi);\r
      const v = ease(y - yi);\r
      const q = ease(z - zi);\r
      const a = mix(mix(hash(xi, yi, zi), hash(xi + 1, yi, zi), u), mix(hash(xi, yi + 1, zi), hash(xi + 1, yi + 1, zi), u), v);\r
      const b = mix(\r
        mix(hash(xi, yi, zi + 1), hash(xi + 1, yi, zi + 1), u),\r
        mix(hash(xi, yi + 1, zi + 1), hash(xi + 1, yi + 1, zi + 1), u),\r
        v,\r
      );\r
      return mix(a, b, q);\r
    };\r
    const smooth = (a: number, b: number, v: number) => {\r
      const k = Math.min(1, Math.max(0, (v - a) / (b - a)));\r
      return k * k * (3 - 2 * k);\r
    };\r
\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let colour = '#ece8df';\r
    // every glyph is drawn once into a strip, then copied: far faster than text per cell\r
    const atlas = document.createElement('canvas');\r
    const actx = atlas.getContext('2d');\r
    if (!actx) return;\r
    let atlasKey = '';\r
    let px = 0;\r
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, on: false, f: 0 };\r
    const waves: { x: number; y: number; t: number }[] = []; // click ripples\r
    let raf = 0;\r
    let visible = true;\r
    let t = 0;\r
    let last = 0;\r
\r
    const readColour = () => {\r
      colour = getComputedStyle(wrap).getPropertyValue('--gh-glyph').trim() || '#ece8df';\r
    };\r
\r
    const draw = () => {\r
      if (!w || !h) return;\r
      const { chars, cellSize, speed } = opts.current;\r
      const set = chars.length > 1 ? chars : ' .';\r
      const cell = Math.max(8, cellSize);\r
      px = Math.max(1, Math.round(cell * dpr));\r
      const key = \`\${set}|\${px}|\${colour}\`;\r
      if (key !== atlasKey) {\r
        atlasKey = key;\r
        atlas.width = px * set.length;\r
        atlas.height = px;\r
        actx.clearRect(0, 0, atlas.width, atlas.height);\r
        actx.fillStyle = colour;\r
        actx.font = \`\${Math.round(px * 0.9)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;\r
        actx.textAlign = 'center';\r
        actx.textBaseline = 'middle';\r
        for (let i = 0; i < set.length; i++) actx.fillText(set[i]!, i * px + px / 2, px / 2 + px * 0.04);\r
      }\r
\r
      ctx.setTransform(1, 0, 0, 1, 0, 0);\r
      ctx.clearRect(0, 0, canvas.width, canvas.height);\r
      const cols = Math.ceil(w / cell) + 1;\r
      const rows = Math.ceil(h / cell) + 1;\r
      const ox = (w - (cols - 1) * cell) / 2;\r
      const oy = (h - (rows - 1) * cell) / 2;\r
      const s = t * speed;\r
      const cx = w / 2;\r
      const cy = h / 2;\r
      const rx = Math.max(150, w * 0.34);\r
      const ry = Math.max(150, h * 0.3);\r
      const top = set.length - 1;\r
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i]!.t > 2.2) waves.splice(i, 1);\r
\r
      for (let j = 0; j < rows; j++) {\r
        const y = oy + j * cell;\r
        for (let i = 0; i < cols; i++) {\r
          const x = ox + i * cell;\r
          let v = 0.64 * noise(x * 0.0058, y * 0.0058, s * 0.16) + 0.36 * noise(x * 0.015 + 31, y * 0.015, s * 0.3);\r
          v = smooth(0.34, 0.86, v);\r
          // keep the middle quiet so the headline always reads\r
          const e = Math.hypot((x - cx) / rx, (y - cy) / ry);\r
          v *= 0.05 + 0.95 * smooth(0.62, 1.3, e);\r
          if (mouse.f > 0.002) {\r
            const d = Math.hypot(x - mouse.sx, y - mouse.sy);\r
            if (d < 170) v += smooth(170, 0, d) * 0.7 * mouse.f;\r
          }\r
          for (const r of waves) {\r
            const age = t - r.t;\r
            const d = Math.hypot(x - r.x, y - r.y) - age * 420;\r
            if (d > -60 && d < 60) v += Math.exp(-(d * d) / 650) * (1 - age / 2.2) * 0.8;\r
          }\r
          if (v < 0.04) continue;\r
          const k = Math.min(top, Math.round(Math.min(1, v) * top));\r
          if (k === 0 || set[k] === ' ') continue;\r
          ctx.globalAlpha = Math.min(0.92, 0.16 + v * 0.66);\r
          ctx.drawImage(atlas, k * px, 0, px, px, Math.round((x - cell / 2) * dpr), Math.round((y - cell / 2) * dpr), px, px);\r
        }\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
\r
    const tick = (now: number) => {\r
      raf = 0;\r
      if (!visible) return;\r
      const dt = Math.min(50, now - (last || now)) / 1000;\r
      last = now;\r
      if (!still || waves.length) t += dt;\r
      const k = 1 - Math.exp(-dt * 12);\r
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * k;\r
      mouse.sx += (mouse.x - mouse.sx) * Math.min(1, k * 1.6);\r
      mouse.sy += (mouse.y - mouse.sy) * Math.min(1, k * 1.6);\r
      draw();\r
      const settling = Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01 || Math.hypot(mouse.x - mouse.sx, mouse.y - mouse.sy) > 0.5;\r
      if (!still || waves.length || settling) raf = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!raf && visible) {\r
        last = 0;\r
        raf = requestAnimationFrame(tick);\r
      }\r
    };\r
    const resize = () => {\r
      const rect = wrap.getBoundingClientRect();\r
      const nd = Math.min(window.devicePixelRatio || 1, 2);\r
      const cw = Math.round(rect.width * nd);\r
      const ch = Math.round(rect.height * nd);\r
      w = rect.width;\r
      h = rect.height;\r
      dpr = nd;\r
      // only touch the canvas when its size really changed: resetting it clears it\r
      if (canvas.width !== cw || canvas.height !== ch) {\r
        canvas.width = cw;\r
        canvas.height = ch;\r
      }\r
      draw();\r
    };\r
    readColour();\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(wrap);\r
    resize();\r
    redraw.current = () => {\r
      readColour();\r
      draw();\r
    };\r
\r
    const local = (e: PointerEvent): [number, number] => {\r
      const r = wrap.getBoundingClientRect();\r
      return [e.clientX - r.left, e.clientY - r.top] as [number, number];\r
    };\r
    const onMove = (e: PointerEvent) => {\r
      if (reduced) return;\r
      if (e.pointerType === 'touch') return;\r
      [mouse.x, mouse.y] = local(e);\r
      if (!mouse.on && mouse.f < 0.05) {\r
        mouse.sx = mouse.x;\r
        mouse.sy = mouse.y;\r
      }\r
      mouse.on = true;\r
      start();\r
    };\r
    const onLeave = () => {\r
      mouse.on = false;\r
      start();\r
    };\r
    const onDown = (e: PointerEvent) => {\r
      if (still || (e.target as Element).closest('input, button, a, label')) return;\r
      const [x, y] = local(e);\r
      waves.push({ x, y, t });\r
      if (waves.length > 5) waves.shift();\r
      start();\r
    };\r
    wrap.addEventListener('pointermove', onMove);\r
    wrap.addEventListener('pointerleave', onLeave);\r
    wrap.addEventListener('pointerdown', onDown);\r
    const io = new IntersectionObserver(([e]) => {\r
      visible = e!.isIntersecting;\r
      if (visible) start();\r
    });\r
    io.observe(wrap);\r
    start();\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      redraw.current = null;\r
      ro.disconnect();\r
      io.disconnect();\r
      wrap.removeEventListener('pointermove', onMove);\r
      wrap.removeEventListener('pointerleave', onLeave);\r
      wrap.removeEventListener('pointerdown', onDown);\r
    };\r
  }, [reduced]);\r
\r
  // redraw at once when the theme or accent changes the glyph colour\r
  useEffect(() => {\r
    redraw.current?.();\r
  }, [theme, accent]);\r
\r
  const submit = async (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (!email.trim()) return;\r
    await onSubmit?.(email.trim());\r
    setSent(true);\r
  };\r
\r
  return (\r
    <section\r
      ref={wrapRef}\r
      data-glyph-hero="" className={\`relative isolate flex min-h-[var(--gh-h,100svh)] items-center overflow-hidden bg-[var(--gh-bg)] text-[color:var(--gh-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--gh-accent': \`var(--cg-accent, \${accent})\`, '--gh-h': height } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />\r
      <div className="mx-auto flex w-full max-w-[860px] flex-col items-center px-[clamp(20px,6cqi,48px)] py-[clamp(64px,10cqi,128px)] text-center">\r
        {eyebrow && (\r
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--gh-line)] bg-[var(--gh-bg)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--gh-muted)]">\r
            <i className="h-2 w-2 rounded-full bg-[var(--gh-accent)]" aria-hidden="true" />\r
            {eyebrow}\r
          </span>\r
        )}\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[26px] text-[clamp(2.75rem,8.4cqi,6rem)] font-semibold leading-[0.96] tracking-[-0.045em] [text-wrap:balance]">{title}</h1>\r
        {text && <p className="mb-0 mt-6 max-w-[32em] text-[clamp(1rem,1.7cqi,1.1875rem)] leading-[1.55] text-[color:var(--gh-muted)] [text-wrap:balance]">{text}</p>}\r
        {sent ? (\r
          <p data-gh-done className="mb-0 mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--gh-field)] px-[22px] py-3.5 text-[15px]" role="status">\r
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--gh-accent)] text-[13px] text-[var(--cg-ink,#121210)]" aria-hidden="true">\r
              ✓\r
            </span>\r
            {successText}\r
          </p>\r
        ) : (\r
          <form data-gh-form className="mt-9 flex w-full max-w-[460px] gap-1.5 rounded-full border border-[color:var(--gh-line)] bg-[var(--gh-field)] p-1.5 transition-colors duration-200 focus-within:outline-2 focus-within:outline-solid focus-within:outline-offset-2 focus-within:outline-[color:var(--cg-focus,var(--gh-fg))]" onSubmit={submit}>\r
            <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              className="min-w-0 flex-1 border-0 bg-transparent px-4 text-[15px] text-[color:inherit] [outline:2px_solid_transparent] placeholder:text-[color:var(--gh-muted)]"\r
              type="email"\r
              required\r
              value={email}\r
              onChange={(e) => setEmail(e.target.value)}\r
              placeholder={placeholder}\r
              aria-label="Email address"\r
              autoComplete="email"\r
            />\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="h-[46px] flex-none cursor-pointer rounded-full border-0 bg-[var(--gh-fg)] px-[22px] text-[15px] font-medium text-[color:var(--gh-bg)] transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--gh-accent)] hover:text-[var(--cg-ink,#121210)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cg-focus,var(--gh-fg))]" type="submit">\r
              {buttonLabel}\r
            </button>\r
          </form>\r
        )}\r
        {note && !sent && <p className="mb-0 mt-4 text-[13px] text-[color:var(--gh-muted)]">{note}</p>}\r
      </div>\r
    </section>\r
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