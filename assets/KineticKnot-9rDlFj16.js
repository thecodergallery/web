var e=`import { useEffect, useRef } from 'react';\r
\r
interface KineticKnotProps {\r
  color?: string;\r
  folds?: number;\r
  speed?: number;\r
  interactive?: boolean;\r
  className?: string;\r
}\r
\r
// Rotate a trefoil in space, then project the circular fins perpendicular\r
// to its tangent. Each fin becomes an ellipse viewed from the camera.\r
function draw(ctx: CanvasRenderingContext2D, pitch: number, yaw: number, roll: number, count: number, color: string) {\r
  const { sin, cos, hypot, PI } = Math;\r
  const curve = (t: number) => {\r
    const x = 1.21 * (sin(t) + 2.32 * sin(2 * t));\r
    const y = cos(t) - 2.32 * cos(2 * t);\r
    const z = -1.14 * sin(3 * t);\r
    const a = x * cos(yaw) + z * sin(yaw);\r
    const b = z * cos(yaw) - x * sin(yaw);\r
    const c = y * cos(pitch) - b * sin(pitch);\r
    return { x: a * cos(roll) - c * sin(roll), y: a * sin(roll) + c * cos(roll), z: b * cos(pitch) + y * sin(pitch) };\r
  };\r
  const layers = Array.from({ length: count }, (_, i) => {\r
    const t = (i * PI * 2) / count;\r
    const p = curve(t);\r
    const q = curve(t + 0.0001);\r
    const dx = q.x - p.x,\r
      dy = q.y - p.y,\r
      dz = q.z - p.z;\r
    return {\r
      ...p,\r
      angle: Math.atan2(dy, dx) + PI / 2,\r
      ratio: Math.abs(dz) / hypot(dx, dy, dz),\r
      radius: 0.94 + 0.42 * cos(3 * t + 0.06),\r
    };\r
  }).sort((a, b) => a.z - b.z);\r
\r
  const rgb = parseInt(color.replace(/^#/, '').replace(/^(\\w)(\\w)(\\w)$/, '$1$1$2$2$3$3'), 16);\r
  const red = rgb >> 16,\r
    green = (rgb >> 8) & 255,\r
    blue = rgb & 255;\r
  const { width, height } = ctx.canvas;\r
  ctx.resetTransform();\r
  ctx.clearRect(0, 0, width, height);\r
  const scale = Math.min(width / 9.7, height / 8.9);\r
  ctx.translate(width / 2, height / 2);\r
  ctx.scale(scale, -scale);\r
  const stops = [\r
    [0, 0.9],\r
    [0.03, 1.85],\r
    [0.085, 1.4],\r
    [0.19, 1.05],\r
    [0.29, 1.4],\r
    [0.49, 1.03],\r
    [0.67, 0.6],\r
    [0.86, 0.35],\r
    [0.97, 0.9],\r
    [1, 1.5],\r
  ];\r
  for (const { x, y, z, angle, ratio, radius } of layers) {\r
    ctx.save();\r
    ctx.translate(x, y);\r
    ctx.rotate(angle);\r
    const light = -0.58 * cos(angle) + 0.8 * sin(angle);\r
    const shade = 0.73 + 0.27 * z;\r
    const g = ctx.createLinearGradient(-radius, 0, radius, 0);\r
    for (const [p, value] of stops) {\r
      const f = shade * (0.95 + (value! - 0.95) * (0.53 + 0.47 * Math.abs(light)));\r
      const glint = Math.max(f - 1, 0) * 166;\r
      g.addColorStop(light < 0 ? p! : 1 - p!, \`rgb(\${red * f + glint} \${green * f + glint} \${blue * f + glint})\`);\r
    }\r
    ctx.beginPath();\r
    ctx.ellipse(0, 0, radius, hypot(radius * ratio, 21 / count), 0, 0, PI * 2);\r
    ctx.fillStyle = g;\r
    ctx.fill();\r
    ctx.lineWidth = 0.034;\r
    ctx.strokeStyle = \`rgba(\${red * 0.26},\${green * 0.16},\${blue * 0.28},.85)\`;\r
    ctx.stroke();\r
    ctx.lineWidth = 0.012;\r
    ctx.strokeStyle = \`rgba(\${red * 0.5 + 114},\${green * 0.5 + 124},\${blue * 0.5 + 142},.91)\`;\r
    ctx.stroke();\r
    ctx.restore();\r
  }\r
}\r
\r
export default function KineticKnot({\r
  color = '#103CFF',\r
  folds = 216,\r
  speed = 1,\r
  interactive = true,\r
  className = '',\r
}: KineticKnotProps) {\r
  const ref = useRef<HTMLCanvasElement>(null);\r
  const pose = useRef({ pitch: 0.32, yaw: -0.09, time: 0 });\r
  useEffect(() => {\r
    const el = ref.current!;\r
    const ink = getComputedStyle(el).getPropertyValue('--cg-accent').trim() || color;\r
    const ctx = el.getContext('2d');\r
    if (!ctx) return;\r
    const state = pose.current;\r
    const motion = matchMedia('(prefers-reduced-motion: reduce)');\r
    let visible = false;\r
    let frame = 0;\r
    let last = 0;\r
    let pointer: { x: number; y: number; id: number } | null = null;\r
    const render = () => {\r
      const t = state.time;\r
      draw(\r
        ctx,\r
        state.pitch + 0.13 * Math.sin(t * 1.3),\r
        state.yaw + 0.19 * Math.sin(t),\r
        0.56 + 0.26 * Math.sin(t * 0.74),\r
        Math.max(32, Math.min(360, Math.round(folds))), ink);\r
    };\r
    const tick = (now: number) => {\r
      frame = 0;\r
      if (!visible || motion.matches || !speed || pointer) return;\r
      if (now - last >= 32) {\r
        state.time += Math.min(64, now - last) * speed * 0.00052;\r
        last = now;\r
        render();\r
      }\r
      frame = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!frame && visible && !motion.matches && speed) frame = requestAnimationFrame(tick);\r
    };\r
    const resize = new ResizeObserver(() => {\r
      const ratio = Math.min(2, Math.max(1.5, devicePixelRatio), 1300 / Math.max(el.clientWidth, el.clientHeight, 1));\r
      el.width = Math.round(el.clientWidth * ratio);\r
      el.height = Math.round(el.clientHeight * ratio);\r
      render();\r
    });\r
    const observer = new IntersectionObserver(([entry]) => {\r
      visible = entry!.isIntersecting;\r
      start();\r
    });\r
    resize.observe(el);\r
    observer.observe(el);\r
    motion.addEventListener('change', start);\r
    const down = (e: PointerEvent) => {\r
      if (!interactive || !e.isPrimary || e.button !== 0) return;\r
      el.setPointerCapture(e.pointerId);\r
      pointer = { x: e.clientX, y: e.clientY, id: e.pointerId };\r
    };\r
    const move = (e: PointerEvent) => {\r
      if (!pointer || pointer.id !== e.pointerId) return;\r
      state.yaw += (e.clientX - pointer.x) * 0.009;\r
      state.pitch += (e.clientY - pointer.y) * 0.009;\r
      pointer.x = e.clientX;\r
      pointer.y = e.clientY;\r
      render();\r
    };\r
    const up = () => {\r
      pointer = null;\r
      start();\r
    };\r
    const key = (e: KeyboardEvent) => {\r
      if (!interactive || !['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;\r
      e.preventDefault();\r
      e.stopPropagation();\r
      state.yaw += e.key === 'ArrowRight' ? 0.14 : e.key === 'ArrowLeft' ? -0.14 : 0;\r
      state.pitch += e.key === 'ArrowDown' ? 0.14 : e.key === 'ArrowUp' ? -0.14 : 0;\r
      render();\r
    };\r
    el.addEventListener('pointerdown', down);\r
    el.addEventListener('pointermove', move);\r
    el.addEventListener('lostpointercapture', up);\r
    el.addEventListener('keydown', key);\r
    return () => {\r
      resize.disconnect();\r
      observer.disconnect();\r
      cancelAnimationFrame(frame);\r
      motion.removeEventListener('change', start);\r
      el.removeEventListener('pointerdown', down);\r
      el.removeEventListener('pointermove', move);\r
      el.removeEventListener('lostpointercapture', up);\r
      el.removeEventListener('keydown', key);\r
    };\r
  }, [folds, color, speed, interactive]);\r
\r
  return (\r
    <canvas\r
      ref={ref}\r
      className={className}\r
      role="img"\r
      aria-label={interactive ? 'Trefoil knot. Drag or use the arrow keys to rotate.' : 'Trefoil knot'}\r
      tabIndex={interactive ? 0 : undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
        width: '100%',\r
        height: '100%',\r
        display: 'block',\r
        cursor: interactive ? 'grab' : undefined,\r
        touchAction: 'pan-y',\r
      }}\r
    />\r
  );\r
}\r
`;export{e as default};