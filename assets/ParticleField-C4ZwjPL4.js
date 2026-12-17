var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';\r
\r
\r
/**\r
 * ParticleField — drifting particles that link up when close and\r
 * scatter away from the cursor. Canvas based. Tailwind CSS. Zero dependencies.\r
 */\r
export interface ParticleFieldProps {\r
  count?: number;\r
  color?: string;\r
  /** Px within which particles link up. */\r
  linkDistance?: number;\r
  speed?: number;\r
  /** Px around the cursor, 0 = no interaction. */\r
  mouseRadius?: number;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
interface Particle {\r
  x: number;\r
  y: number;\r
  vx: number;\r
  vy: number;\r
  r: number;\r
}\r
\r
export default function ParticleField({\r
  count = 90,\r
  color = '#FF8A3D',\r
  linkDistance = 120,\r
  speed = 0.4,\r
  mouseRadius = 140,\r
  className = '',\r
  children,\r
}: ParticleFieldProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const opts = useRef({ color, linkDistance, speed, mouseRadius });\r
  useEffect(() => {\r
    opts.current = { color, linkDistance, speed, mouseRadius };\r
  });\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!wrap || !canvas || !ctx) return;\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let parts: Particle[] = [];\r
    const mouse = { x: -9999, y: -9999 };\r
\r
    const seed = () => {\r
      parts = Array.from({ length: count }, () => ({\r
        x: Math.random() * w,\r
        y: Math.random() * h,\r
        vx: Math.random() - 0.5,\r
        vy: Math.random() - 0.5,\r
        r: Math.random() * 1.6 + 0.6,\r
      }));\r
    };\r
    const resize = () => {\r
      dpr = Math.min(window.devicePixelRatio || 1, 2);\r
      const rect = wrap.getBoundingClientRect();\r
      w = rect.width;\r
      h = rect.height;\r
      canvas.width = Math.round(w * dpr);\r
      canvas.height = Math.round(h * dpr);\r
      if (!parts.length) seed();\r
    };\r
    const ro = new ResizeObserver(() => {\r
      resize();\r
      if (reduced) tick();\r
    });\r
    ro.observe(wrap);\r
    resize();\r
\r
    const onMove = (e: PointerEvent) => {\r
      const r = wrap.getBoundingClientRect();\r
      mouse.x = e.clientX - r.left;\r
      mouse.y = e.clientY - r.top;\r
    };\r
    const onLeave = () => {\r
      mouse.x = mouse.y = -9999;\r
    };\r
    window.addEventListener('pointermove', onMove);\r
    document.addEventListener('pointerleave', onLeave);\r
\r
    let visible = true;\r
    const io = new IntersectionObserver(([e]) => (visible = e!.isIntersecting));\r
    io.observe(wrap);\r
\r
    let raf = 0;\r
    const tick = () => {\r
      if (!reduced) raf = requestAnimationFrame(tick);\r
      if (!visible && !reduced) return;\r
      const { color: fallback, linkDistance, speed, mouseRadius } = opts.current;\r
      const color = getComputedStyle(wrap).getPropertyValue('--cg-accent').trim() || fallback;\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      ctx.fillStyle = color;\r
      ctx.strokeStyle = color;\r
\r
      if (!reduced) {\r
        for (const p of parts) {\r
          if (mouseRadius > 0) {\r
            const dx = p.x - mouse.x;\r
            const dy = p.y - mouse.y;\r
            const d = Math.hypot(dx, dy);\r
            if (d < mouseRadius && d > 0) {\r
              const f = (1 - d / mouseRadius) * 1.6;\r
              p.x += (dx / d) * f;\r
              p.y += (dy / d) * f;\r
            }\r
          }\r
          p.x += p.vx * speed;\r
          p.y += p.vy * speed;\r
          if (p.x < 0) p.x += w;\r
          if (p.x > w) p.x -= w;\r
          if (p.y < 0) p.y += h;\r
          if (p.y > h) p.y -= h;\r
        }\r
      }\r
\r
      ctx.lineWidth = 1;\r
      for (let i = 0; i < parts.length; i++) {\r
        const a = parts[i]!;\r
        for (let j = i + 1; j < parts.length; j++) {\r
          const b = parts[j]!;\r
          const d = Math.hypot(a.x - b.x, a.y - b.y);\r
          if (d < linkDistance) {\r
            ctx.globalAlpha = (1 - d / linkDistance) * 0.35;\r
            ctx.beginPath();\r
            ctx.moveTo(a.x, a.y);\r
            ctx.lineTo(b.x, b.y);\r
            ctx.stroke();\r
          }\r
        }\r
      }\r
      ctx.globalAlpha = 0.9;\r
      for (const p of parts) {\r
        ctx.beginPath();\r
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);\r
        ctx.fill();\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
    const observer = reduced ? new MutationObserver(() => tick()) : null;\r
    if (observer) {\r
      for (let el: HTMLElement | null = wrap; el; el = el.parentElement) {\r
        observer.observe(el, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });\r
      }\r
    }\r
    raf = requestAnimationFrame(tick);\r
\r
    return () => {\r
      observer?.disconnect();\r
      cancelAnimationFrame(raf);\r
      ro.disconnect();\r
      io.disconnect();\r
      window.removeEventListener('pointermove', onMove);\r
      document.removeEventListener('pointerleave', onLeave);\r
    };\r
  }, [count, reduced]);\r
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