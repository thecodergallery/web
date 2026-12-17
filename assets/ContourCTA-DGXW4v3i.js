var e=`import { useSyncExternalStore, useEffect, useRef, type CSSProperties } from 'react';\r
\r
// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins\r
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];\r
\r
const STYLES = \`[data-contour-cta]{--cc-bg:var(--cg-bg, #151b12);--cc-card:var(--cg-card, var(--cc-accent));--cc-ink:var(--cg-ink, #121210);--cc-lines:var(--cg-ink, #121210)}\r
[data-contour-cta][data-theme=light]{--cc-bg:var(--cg-bg, #f4f1ea);--cc-card:var(--cg-card, #121210);--cc-ink:var(--cg-paper, #ece8df);--cc-lines:var(--cc-accent)}\r
@container (min-width:760px){[data-cc-card]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}\r
[data-cc-card][data-cc-shared]{--cc-ink:var(--cg-card-fg, var(--cg-fg, #121210));--cc-lines:var(--cc-accent)}\`;\r
\r
/**\r
 * ContourCTA — a full-width call-to-action banner over a slowly shifting\r
 * topographic map. Big heading and text on one side, buttons on the\r
 * other; stacks on phones. The cursor raises a hill in the map. Canvas\r
 * based, pauses off screen. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero\r
 * dependencies.\r
 */\r
export interface ContourCTAProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Number of contour lines. */\r
  levels?: number;\r
  /** How fast the map shifts. 0 stops it. */\r
  speed?: number;\r
  /** Dark: an accent card with ink lines. Light: an ink card with accent lines. */\r
  theme?: 'dark' | 'light';\r
  /** Card colour (dark) or line colour (light). */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function ContourCTA({\r
  eyebrow = 'Get started',\r
  title = 'Ready when you are.',\r
  text = 'Set up in an afternoon, not a quarter. Your first project is on us.',\r
  primaryLabel = 'Start building',\r
  primaryHref = '#',\r
  secondaryLabel = 'Talk to sales',\r
  secondaryHref = '#',\r
  levels = 14, // number of contour lines\r
  speed = 1,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#CAFA69',\r
  className = '',\r
}: ContourCTAProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const cardRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ levels, speed });\r
  const redraw = useRef<(() => void) | null>(null);\r
  useEffect(() => {\r
    opts.current = { levels, speed };\r
  });\r
\r
  useEffect(() => {\r
    const card = cardRef.current;\r
    // a shared --cg-card colour replaces the card colour, so the text and lines follow the shared foreground instead\r
    card?.toggleAttribute('data-cc-shared', !!card && getComputedStyle(card).getPropertyValue('--cg-card').trim() !== '');\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!card || !canvas || !ctx) return;\r
    const still = reduced;\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    const mouse = { x: -9999, y: -9999, on: false, f: 0 };\r
    let raf = 0;\r
    let visible = true;\r
    let t = 0;\r
    let last = performance.now();\r
    let field = new Float32Array(0);\r
\r
    const draw = () => {\r
      const { levels, speed } = opts.current;\r
      const ink = getComputedStyle(card).getPropertyValue('--cc-lines').trim() || '#121210';\r
      const cell = 12;\r
      const cols = Math.ceil(w / cell) + 1;\r
      const rows = Math.ceil(h / cell) + 1;\r
      if (field.length < cols * rows) field = new Float32Array(cols * rows);\r
      const s = t * speed;\r
      for (let j = 0; j < rows; j++) {\r
        for (let i = 0; i < cols; i++) {\r
          const x = i * cell;\r
          const y = j * cell;\r
          let v =\r
            0.5 +\r
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +\r
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +\r
            0.11 * Math.cos(Math.hypot(x - w * 0.78, y - h * 0.4) * 0.0085 - s * 0.16);\r
          if (mouse.f > 0.001) {\r
            const dx = x - mouse.x;\r
            const dy = y - mouse.y;\r
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / 16200);\r
          }\r
          field[j * cols + i] = v;\r
        }\r
      }\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      ctx.strokeStyle = ink;\r
      ctx.lineJoin = 'round';\r
      ctx.lineCap = 'round';\r
      const n = Math.max(2, Math.round(levels));\r
      for (let l = 1; l < n; l++) {\r
        const th = 0.12 + (l / n) * 0.82;\r
        const bold = l % 5 === 0;\r
        ctx.globalAlpha = bold ? 0.5 : 0.24;\r
        ctx.lineWidth = bold ? 1.8 : 1;\r
        ctx.beginPath();\r
        for (let j = 0; j < rows - 1; j++) {\r
          for (let i = 0; i < cols - 1; i++) {\r
            const a = field[j * cols + i]!;\r
            const b = field[j * cols + i + 1]!;\r
            const c = field[(j + 1) * cols + i + 1]!;\r
            const d = field[(j + 1) * cols + i]!;\r
            const k = (a > th ? 8 : 0) | (b > th ? 4 : 0) | (c > th ? 2 : 0) | (d > th ? 1 : 0);\r
            if (k === 0 || k === 15) continue;\r
            const x0 = i * cell;\r
            const y0 = j * cell;\r
            const edge = (e: number): [number, number] => {\r
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];\r
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];\r
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];\r
              return [x0, y0 + ((th - a) / (d - a)) * cell];\r
            };\r
            for (const [e1, e2] of CASES[k]!) {\r
              const p = edge(e1);\r
              const q = edge(e2);\r
              ctx.moveTo(p[0], p[1]);\r
              ctx.lineTo(q[0], q[1]);\r
            }\r
          }\r
        }\r
        ctx.stroke();\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
\r
    const tick = (now: number) => {\r
      raf = 0;\r
      if (!visible) return;\r
      if (!still) t += Math.min(64, now - last) / 1000;\r
      last = now;\r
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.08;\r
      draw();\r
      if (!still || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!raf && visible) {\r
        last = performance.now();\r
        raf = requestAnimationFrame(tick);\r
      }\r
    };\r
    const resize = () => {\r
      dpr = Math.min(window.devicePixelRatio || 1, 2);\r
      const rect = card.getBoundingClientRect();\r
      w = rect.width;\r
      h = rect.height;\r
      canvas.width = Math.round(w * dpr);\r
      canvas.height = Math.round(h * dpr);\r
      draw();\r
    };\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(card);\r
    resize();\r
    redraw.current = draw;\r
\r
    const onMove = (e: PointerEvent) => {\r
      if (reduced) return;\r
      const r = card.getBoundingClientRect();\r
      mouse.x = e.clientX - r.left;\r
      mouse.y = e.clientY - r.top;\r
      mouse.on = true;\r
      start();\r
    };\r
    const onLeave = () => {\r
      mouse.on = false;\r
      start();\r
    };\r
    card.addEventListener('pointermove', onMove);\r
    card.addEventListener('pointerleave', onLeave);\r
    const io = new IntersectionObserver(([e]) => {\r
      visible = e!.isIntersecting;\r
      if (visible) start();\r
    });\r
    io.observe(card);\r
    start();\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      redraw.current = null;\r
      ro.disconnect();\r
      io.disconnect();\r
      card.removeEventListener('pointermove', onMove);\r
      card.removeEventListener('pointerleave', onLeave);\r
    };\r
  }, [reduced]);\r
\r
  // redraw at once when the theme changes the line colour\r
  useEffect(() => {\r
    redraw.current?.();\r
  }, [theme, accent]);\r
\r
  return (\r
    <section data-contour-cta="" className={\`bg-[var(--cc-bg)] p-[clamp(16px,4%,48px)] [container-type:inline-size] \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cc-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <style>{STYLES}</style>\r
      <div ref={cardRef} data-cc-card className="relative isolate mx-auto grid min-h-[clamp(360px,42cqi,500px)] max-w-[1240px] content-center gap-9 overflow-hidden rounded-[clamp(20px,3cqi,32px)] bg-[var(--cc-card)] p-[clamp(32px,7cqi,88px)] text-[color:var(--cc-ink)]">\r
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />\r
        <div className="min-w-0">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="inline-block font-mono text-xs uppercase tracking-[0.14em] opacity-70">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[18px] max-w-[12ch] text-[clamp(2.5rem,7.4cqi,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] [text-wrap:balance]">{title}</h2>\r
          {text && <p className="mb-0 mt-[22px] max-w-[30em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] opacity-[0.78]">{text}</p>}\r
        </div>\r
        <div className="flex flex-wrap gap-3">\r
          {primaryLabel && (\r
            <a className="group inline-flex h-[54px] items-center gap-2.5 rounded-full border border-transparent bg-[var(--cc-ink)] px-[26px] text-[15px] font-medium text-[color:var(--cc-card)] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--cc-ink)] hover:bg-[var(--cc-card)] hover:text-[color:var(--cc-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cc-ink)]" href={primaryHref}>\r
              {primaryLabel}\r
              <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">\r
                →\r
              </span>\r
            </a>\r
          )}\r
          {secondaryLabel && (\r
            <a className="inline-flex h-[54px] items-center rounded-full border border-current bg-[var(--cc-card)] px-[26px] text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--cc-ink)] hover:text-[color:var(--cc-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cc-ink)]" href={secondaryHref}>\r
              {secondaryLabel}\r
            </a>\r
          )}\r
        </div>\r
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