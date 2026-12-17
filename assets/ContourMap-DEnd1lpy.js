var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';\r
\r
// marching squares: which cell edges (0 top, 1 right, 2 bottom, 3 left) each case joins\r
const CASES: [number, number][][] = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];\r
\r
/**\r
 * ContourMap — a topographic map that slowly shifts, drawn as contour\r
 * lines like a hiking map, with a bolder index line every few levels.\r
 * The cursor raises a hill under it. Canvas based, pauses off screen.\r
 * Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface ContourMapProps {\r
  /** Line colour. 'currentColor' follows your text colour. */\r
  color?: string;\r
  /** Number of contour lines. */\r
  levels?: number;\r
  /** Px per sample. Lower is smoother and heavier. */\r
  detail?: number;\r
  speed?: number;\r
  lineWidth?: number;\r
  /** Size of the cursor hill in px, 0 = off. */\r
  radius?: number;\r
  /** Every Nth line is drawn bolder, 0 = off. */\r
  indexEvery?: number;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
export default function ContourMap({\r
  color = 'currentColor',\r
  levels = 14,\r
  detail = 12,\r
  speed = 1,\r
  lineWidth = 1,\r
  radius = 180,\r
  indexEvery = 5,\r
  className = '',\r
  children,\r
}: ContourMapProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ color, levels, detail, speed, lineWidth, radius, indexEvery });\r
  useEffect(() => {\r
    opts.current = { color, levels, detail, speed, lineWidth, radius, indexEvery };\r
  });\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!wrap || !canvas || !ctx) return;\r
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
      const { color, levels, detail, speed, lineWidth, radius, indexEvery } = opts.current;\r
      const style = getComputedStyle(wrap);\r
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);\r
      const cell = Math.max(4, detail);\r
      const cols = Math.ceil(w / cell) + 1;\r
      const rows = Math.ceil(h / cell) + 1;\r
      if (field.length < cols * rows) field = new Float32Array(cols * rows);\r
      const s = t * speed;\r
      const sig = (radius / 2) ** 2 * 2;\r
      for (let j = 0; j < rows; j++) {\r
        for (let i = 0; i < cols; i++) {\r
          const x = i * cell;\r
          const y = j * cell;\r
          let v =\r
            0.5 +\r
            0.2 * Math.sin(x * 0.0058 + s * 0.13) * Math.cos(y * 0.0069 - s * 0.1) +\r
            0.15 * Math.sin((x * 0.6 - y) * 0.0047 + s * 0.08) +\r
            0.11 * Math.cos(Math.hypot(x - w * 0.3, y - h * 0.62) * 0.0085 - s * 0.16);\r
          if (radius > 0 && mouse.f > 0.001) {\r
            const dx = x - mouse.x;\r
            const dy = y - mouse.y;\r
            v += 0.3 * mouse.f * Math.exp(-(dx * dx + dy * dy) / sig);\r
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
        const bold = indexEvery > 0 && l % indexEvery === 0;\r
        ctx.globalAlpha = bold ? 0.85 : 0.38;\r
        ctx.lineWidth = bold ? lineWidth * 1.9 : lineWidth;\r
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
            const edge = (e: number) => {\r
              if (e === 0) return [x0 + ((th - a) / (b - a)) * cell, y0];\r
              if (e === 1) return [x0 + cell, y0 + ((th - b) / (c - b)) * cell];\r
              if (e === 2) return [x0 + ((th - d) / (c - d)) * cell, y0 + cell];\r
              return [x0, y0 + ((th - a) / (d - a)) * cell];\r
            };\r
            for (const [e1, e2] of CASES[k]!) {\r
              const p = edge(e1);\r
              const q = edge(e2);\r
              ctx.moveTo(p[0]!, p[1]!);\r
              ctx.lineTo(q[0]!, q[1]!);\r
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
\r
    const resize = () => {\r
      dpr = Math.min(window.devicePixelRatio || 1, 2);\r
      const rect = wrap.getBoundingClientRect();\r
      w = rect.width;\r
      h = rect.height;\r
      canvas.width = Math.round(w * dpr);\r
      canvas.height = Math.round(h * dpr);\r
      draw();\r
    };\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(wrap);\r
    resize();\r
\r
    const onMove = (e: PointerEvent) => {\r
      if (reduced) return;\r
      const r = wrap.getBoundingClientRect();\r
      mouse.x = e.clientX - r.left;\r
      mouse.y = e.clientY - r.top;\r
      mouse.on = true;\r
      start();\r
    };\r
    const onLeave = () => {\r
      mouse.on = false;\r
      start();\r
    };\r
    wrap.addEventListener('pointermove', onMove);\r
    wrap.addEventListener('pointerleave', onLeave);\r
\r
    const io = new IntersectionObserver(([e]) => {\r
      visible = e!.isIntersecting;\r
      if (visible) start();\r
    });\r
    io.observe(wrap);\r
    start();\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      ro.disconnect();\r
      io.disconnect();\r
      wrap.removeEventListener('pointermove', onMove);\r
      wrap.removeEventListener('pointerleave', onLeave);\r
    };\r
  }, [reduced]);\r
\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={wrapRef} className={\`relative isolate h-full w-full overflow-hidden \${className}\`}>\r
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />\r
      {children && <div className="relative h-full">{children}</div>}\r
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