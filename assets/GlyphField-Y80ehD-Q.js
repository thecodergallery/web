var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';\r
\r
/**\r
 * GlyphField — a living field of ASCII glyphs. Slow interference waves\r
 * set how dense each character is, the cursor brightens the field around\r
 * it and a click sends a ripple through it. Canvas based, pauses off\r
 * screen. Uses the text colour by default. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface GlyphFieldProps {\r
  /** Glyph colour. 'currentColor' follows your text colour. */\r
  color?: string;\r
  /** Characters from light to dense. */\r
  chars?: string;\r
  /** Px per glyph. */\r
  cellSize?: number;\r
  speed?: number;\r
  /** Cursor reach in px, 0 = off. */\r
  radius?: number;\r
  /** Click to send a ripple. */\r
  ripple?: boolean;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
export default function GlyphField({\r
  color = 'currentColor',\r
  chars = ' .:-=+*#%@',\r
  cellSize = 14,\r
  speed = 1,\r
  radius = 140,\r
  ripple = true,\r
  className = '',\r
  children,\r
}: GlyphFieldProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ color, chars, cellSize, speed, radius, ripple });\r
  useEffect(() => {\r
    opts.current = { color, chars, cellSize, speed, radius, ripple };\r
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
    const waves: { x: number; y: number; t: number }[] = []; // click ripples\r
    let raf = 0;\r
    let visible = true;\r
    let t = 0;\r
    let last = performance.now();\r
\r
    const draw = () => {\r
      const { color, chars, cellSize, speed, radius } = opts.current;\r
      const set = chars.length ? chars : ' .';\r
      const style = getComputedStyle(wrap);\r
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);\r
      const cell = Math.max(6, cellSize);\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      ctx.fillStyle = ink;\r
      ctx.font = \`\${Math.round(cell * 0.92)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace\`;\r
      ctx.textAlign = 'center';\r
      ctx.textBaseline = 'middle';\r
      const cols = Math.ceil(w / cell);\r
      const rows = Math.ceil(h / cell);\r
      const ox = (w - cols * cell) / 2 + cell / 2;\r
      const oy = (h - rows * cell) / 2 + cell / 2;\r
      const s = t * speed;\r
      for (let i = waves.length - 1; i >= 0; i--) if (t - waves[i]!.t > 2.2) waves.splice(i, 1);\r
      for (let j = 0; j < rows; j++) {\r
        for (let i = 0; i < cols; i++) {\r
          const x = ox + i * cell;\r
          const y = oy + j * cell;\r
          // three slow waves crossing each other\r
          let v =\r
            0.5 +\r
            0.22 * Math.sin(x * 0.011 + s * 0.6) * Math.cos(y * 0.013 - s * 0.45) +\r
            0.18 * Math.sin((x + y) * 0.006 - s * 0.8) +\r
            0.1 * Math.sin(Math.hypot(x - w * 0.7, y - h * 0.3) * 0.02 - s * 1.2);\r
          v = v * 0.75 - 0.08;\r
          if (radius > 0 && mouse.f > 0.001) {\r
            const d = Math.hypot(x - mouse.x, y - mouse.y);\r
            if (d < radius) v += (1 - d / radius) ** 2 * 0.85 * mouse.f;\r
          }\r
          for (const r of waves) {\r
            const age = t - r.t;\r
            const ring = age * 420;\r
            const d = Math.hypot(x - r.x, y - r.y) - ring;\r
            v += Math.exp(-(d * d) / 700) * (1 - age / 2.2) * 0.9;\r
          }\r
          if (v <= 0.02) continue;\r
          const k = Math.min(set.length - 1, Math.floor(Math.min(1, v) * set.length));\r
          const ch = set[k]!;\r
          if (ch === ' ') continue;\r
          ctx.globalAlpha = Math.min(1, 0.2 + v * 0.8);\r
          ctx.fillText(ch, x, y);\r
        }\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
\r
    const tick = (now: number) => {\r
      raf = 0;\r
      if (!visible) return;\r
      const dt = Math.min(64, now - last) / 1000;\r
      last = now;\r
      if (!still) t += dt;\r
      else if (waves.length) t += dt; // ripples are user driven, so they still play\r
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;\r
      draw();\r
      if (!still || waves.length || Math.abs(mouse.f - (mouse.on ? 1 : 0)) > 0.01) raf = requestAnimationFrame(tick);\r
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
    const local = (e: PointerEvent) => {\r
      const r = wrap.getBoundingClientRect();\r
      return [e.clientX - r.left, e.clientY - r.top] as [number, number];\r
    };\r
    const onMove = (e: PointerEvent) => {\r
      if (reduced) return;\r
      [mouse.x, mouse.y] = local(e);\r
      mouse.on = true;\r
      start();\r
    };\r
    const onLeave = () => {\r
      mouse.on = false;\r
      start();\r
    };\r
    const onDown = (e: PointerEvent) => {\r
      if (!opts.current.ripple) return;\r
      const [x, y] = local(e);\r
      waves.push({ x, y, t });\r
      if (waves.length > 6) waves.shift();\r
      start();\r
    };\r
    wrap.addEventListener('pointermove', onMove);\r
    wrap.addEventListener('pointerleave', onLeave);\r
    wrap.addEventListener('pointerdown', onDown);\r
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
      wrap.removeEventListener('pointerdown', onDown);\r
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