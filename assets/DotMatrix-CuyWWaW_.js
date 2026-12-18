var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';\r
\r
/**\r
 * DotMatrix — a halftone grid of dots. A slow wave breathes through it\r
 * and the dots swell and part around the cursor. Canvas based, pauses\r
 * off screen. Uses the text colour by default, so it fits light and dark\r
 * themes. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface DotMatrixProps {\r
  /** Dot colour. 'currentColor' follows your text colour. */\r
  color?: string;\r
  /** Px between dots. */\r
  gap?: number;\r
  /** Resting dot radius in px. */\r
  dotSize?: number;\r
  /** Cursor reach in px, 0 = off. */\r
  radius?: number;\r
  wave?: boolean;\r
  speed?: number;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
export default function DotMatrix({\r
  color = 'currentColor',\r
  gap = 22,\r
  dotSize = 1.4,\r
  radius = 150,\r
  wave = true,\r
  speed = 1,\r
  className = '',\r
  children,\r
}: DotMatrixProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ color, gap, dotSize, radius, wave, speed });\r
  useEffect(() => {\r
    opts.current = { color, gap, dotSize, radius, wave, speed };\r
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
      const { color, gap, dotSize, radius, wave, speed } = opts.current;\r
      const style = getComputedStyle(wrap);\r
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      ctx.fillStyle = ink;\r
      const cols = Math.ceil(w / gap) + 1;\r
      const rows = Math.ceil(h / gap) + 1;\r
      const ox = (w - (cols - 1) * gap) / 2;\r
      const oy = (h - (rows - 1) * gap) / 2;\r
      const cx = w / 2;\r
      const cy = h / 2;\r
      for (let j = 0; j < rows; j++) {\r
        for (let i = 0; i < cols; i++) {\r
          let x = ox + i * gap;\r
          let y = oy + j * gap;\r
          let a = 0.22;\r
          let r = dotSize;\r
          if (wave && !still) {\r
            const d = Math.hypot(x - cx, y - cy);\r
            const s = (Math.sin(d * 0.018 - t * 1.6 * speed) + 1) / 2;\r
            a += s * 0.28;\r
            r += s * dotSize * 0.35;\r
          }\r
          if (radius > 0 && mouse.f > 0.001) {\r
            const dx = x - mouse.x;\r
            const dy = y - mouse.y;\r
            const d = Math.hypot(dx, dy);\r
            if (d < radius) {\r
              const f = (1 - d / radius) ** 2 * mouse.f;\r
              a += f * 0.75;\r
              r += f * dotSize * 1.8;\r
              if (d > 0) {\r
                x += (dx / d) * f * 7;\r
                y += (dy / d) * f * 7;\r
              }\r
            }\r
          }\r
          ctx.globalAlpha = Math.min(1, a);\r
          ctx.beginPath();\r
          ctx.arc(x, y, r, 0, Math.PI * 2);\r
          ctx.fill();\r
        }\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
\r
    const tick = (now: number) => {\r
      raf = 0;\r
      if (!visible) return;\r
      if (!still) t += Math.min(64, now - last) / 1000;\r
      last = now;\r
      // ease the cursor influence in and out\r
      mouse.f += ((mouse.on ? 1 : 0) - mouse.f) * 0.12;\r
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