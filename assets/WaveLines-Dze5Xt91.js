var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';\r
\r
/**\r
 * WaveLines — layered contour lines that roll like a slow sea and bend\r
 * away from the cursor. Canvas based, pauses off screen. Uses the text\r
 * colour by default, so it fits light and dark themes. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface WaveLinesProps {\r
  /** Line colour. 'currentColor' follows your text colour. */\r
  color?: string;\r
  lines?: number;\r
  /** Height of the swell in px. */\r
  amplitude?: number;\r
  speed?: number;\r
  lineWidth?: number;\r
  /** Cursor reach in px, 0 = off. */\r
  radius?: number;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
export default function WaveLines({\r
  color = 'currentColor',\r
  lines = 22,\r
  amplitude = 18,\r
  speed = 1,\r
  lineWidth = 1,\r
  radius = 160,\r
  className = '',\r
  children,\r
}: WaveLinesProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ color, lines, amplitude, speed, lineWidth, radius });\r
  useEffect(() => {\r
    opts.current = { color, lines, amplitude, speed, lineWidth, radius };\r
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
\r
    const draw = () => {\r
      const { color, lines, amplitude, speed, lineWidth, radius } = opts.current;\r
      const style = getComputedStyle(wrap);\r
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      ctx.strokeStyle = ink;\r
      ctx.lineWidth = lineWidth;\r
      ctx.lineJoin = 'round';\r
      const step = 8;\r
      const time = t * speed;\r
      for (let i = 0; i < lines; i++) {\r
        const base = ((i + 0.5) / lines) * h;\r
        const k = i / Math.max(1, lines - 1);\r
        // lines near the middle are a little brighter\r
        ctx.globalAlpha = 0.18 + 0.42 * (1 - Math.abs(k - 0.5) * 2);\r
        ctx.beginPath();\r
        for (let x = -step; x <= w + step; x += step) {\r
          let y =\r
            base +\r
            Math.sin(x * 0.006 + time * 0.9 + i * 0.35) * amplitude +\r
            Math.sin(x * 0.013 - time * 0.6 + i * 0.6) * amplitude * 0.45;\r
          if (radius > 0 && mouse.f > 0.001) {\r
            const dx = x - mouse.x;\r
            const dy = y - mouse.y;\r
            const d = Math.hypot(dx, dy);\r
            if (d < radius) {\r
              const f = (1 - d / radius) ** 2 * mouse.f;\r
              y += Math.tanh(dy / 24) * f * radius * 0.35; // smooth push up or down, no seam\r
            }\r
          }\r
          if (x === -step) ctx.moveTo(x, y);\r
          else ctx.lineTo(x, y);\r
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
      const target = mouse.on ? 1 : 0;\r
      mouse.f += (target - mouse.f) * 0.1;\r
      draw();\r
      if (!still || Math.abs(mouse.f - target) > 0.01) raf = requestAnimationFrame(tick);\r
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