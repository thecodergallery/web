var e=`import { useEffect, useRef, type ReactNode } from 'react';\r
\r
interface SilkCurrentProps {\r
  color?: string;\r
  highlight?: string;\r
  background?: string;\r
  speed?: number;\r
  spread?: number;\r
  children?: ReactNode;\r
  className?: string;\r
}\r
\r
/** Two translucent ribbons of light. The crossing moves towards the pointer. */\r
export default function SilkCurrent({\r
  color = '#733AFF',\r
  highlight = '#FF76DC',\r
  background = '#0C0621',\r
  speed = 1,\r
  spread = 1,\r
  children,\r
  className = '',\r
}: SilkCurrentProps) {\r
  const ref = useRef<HTMLCanvasElement>(null);\r
  useEffect(() => {\r
    const canvas = ref.current!;\r
    const tokens = getComputedStyle(canvas);\r
    const accent = tokens.getPropertyValue('--cg-accent').trim();\r
    const inkColor = accent || color;\r
    const base = tokens.getPropertyValue('--cg-bg').trim() || background;\r
    const ctx = canvas.getContext('2d');\r
    if (!ctx) return;\r
    const motion = matchMedia('(prefers-reduced-motion: reduce)');\r
    let width = 0,\r
      height = 0,\r
      time = 0,\r
      last = 0,\r
      frame = 0,\r
      target = 0,\r
      shift = 0;\r
    let visible = false;\r
    const draw = () => {\r
      ctx.globalCompositeOperation = 'source-over';\r
      ctx.globalAlpha = 1;\r
      ctx.fillStyle = base;\r
      ctx.fillRect(0, 0, width, height);\r
      ctx.globalCompositeOperation = 'lighter';\r
      const glow = ctx.createRadialGradient(width * 0.53, height * 0.5, 0, width * 0.53, height * 0.5, width * 0.64);\r
      glow.addColorStop(0, inkColor);\r
      glow.addColorStop(1, base);\r
      ctx.fillStyle = glow;\r
      ctx.globalAlpha = 0.38;\r
      ctx.fillRect(0, 0, width, height);\r
      const { sin, cos } = Math;\r
      const u = sin(time) * 0.15 + shift;\r
      const v = cos(time * 0.78) * 0.14;\r
      // Draw at a fixed number of steps so the folds scale with the canvas.\r
      for (const layer of [0, 1]) {\r
        const ink = ctx.createLinearGradient(0, 0, width, 0);\r
        ink.addColorStop(0, inkColor);\r
        ink.addColorStop(layer ? 0.72 : 0.32, accent || (layer ? highlight : '#A1BFFF'));\r
        ink.addColorStop(1, layer ? inkColor : accent || highlight);\r
        ctx.strokeStyle = ink;\r
        for (let i = 0; i < 144; i++) {\r
          const k = i / 144;\r
          const wave = k * spread;\r
          ctx.beginPath();\r
          if (layer) {\r
            ctx.moveTo(-0.05 * width, height * (0.24 + 0.54 * wave - u));\r
            ctx.bezierCurveTo(\r
              width * 0.36,\r
              height * (1.5 - wave + v),\r
              width * 0.58,\r
              height * (-0.3 + 0.94 * wave + u),\r
              1.05 * width,\r
              height * (0.76 - 0.55 * wave),\r
            );\r
          } else {\r
            ctx.moveTo(-0.05 * width, height * (1.1 - 0.55 * wave));\r
            ctx.bezierCurveTo(\r
              width * 0.28,\r
              height * (-0.4 + 1.36 * wave + u),\r
              width * 0.62,\r
              height * (1.37 - 0.72 * wave + v),\r
              1.05 * width,\r
              height * (-0.2 + wave * 0.62),\r
            );\r
          }\r
          ctx.lineWidth = i % 8 ? height * 0.023 : height * 0.004;\r
          ctx.globalAlpha = Math.pow(1 - k, 0.65) * (i % 8 ? 0.054 : 0.34);\r
          ctx.stroke();\r
        }\r
      }\r
    };\r
    const tick = (now: number) => {\r
      frame = 0;\r
      if (!visible || motion.matches || speed === 0) return;\r
      if (now - last >= 32) {\r
        time += Math.min(now - last, 64) * speed * 0.00085;\r
        last = now;\r
        shift += (target - shift) * 0.1;\r
        draw();\r
      }\r
      frame = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!frame) frame = requestAnimationFrame(tick);\r
    };\r
    const move = (event: PointerEvent) => {\r
      const box = canvas.getBoundingClientRect();\r
      target = (event.clientY - box.top) / box.height - 0.5;\r
    };\r
    const leave = () => {\r
      target = 0;\r
    };\r
    const resize = new ResizeObserver(() => {\r
      const ratio = Math.min(2, devicePixelRatio, 1152 / Math.max(1, canvas.clientWidth));\r
      width = canvas.width = Math.round(canvas.clientWidth * ratio);\r
      height = canvas.height = Math.round(canvas.clientHeight * ratio);\r
      if (width && height) draw();\r
    });\r
    const observer = new IntersectionObserver(([entry]) => {\r
      visible = entry!.isIntersecting;\r
      if (visible) start();\r
    });\r
    const wrap = canvas.parentElement!;\r
    resize.observe(canvas);\r
    observer.observe(canvas);\r
    motion.addEventListener('change', start);\r
    wrap.addEventListener('pointermove', move);\r
    wrap.addEventListener('pointerleave', leave);\r
    return () => {\r
      resize.disconnect();\r
      observer.disconnect();\r
      cancelAnimationFrame(frame);\r
      motion.removeEventListener('change', start);\r
      wrap.removeEventListener('pointermove', move);\r
      wrap.removeEventListener('pointerleave', leave);\r
    };\r
  }, [color, highlight, background, speed, spread]);\r
\r
  return (\r
    <div\r
      className={className}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', height: '100%', width: '100%', position: 'relative', isolation: 'isolate', background: \`var(--cg-bg, \${background})\` }}\r
    >\r
      <canvas\r
        ref={ref}\r
        aria-hidden\r
        style={{ position: 'absolute', inset: 0, height: '100%', width: '100%', zIndex: -1 }}\r
      />\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};