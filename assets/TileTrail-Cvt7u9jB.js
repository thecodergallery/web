var e=`import { useSyncExternalStore, useEffect, useRef } from 'react';\r
import './TileTrail.css';\r
\r
/**\r
 * TileTrail — a quiet grid that lights up tile by tile under the\r
 * cursor and fades back behind it, like a trail of mosaic pieces.\r
 * Fast moves fill every tile on the way, so the trail never breaks.\r
 * Canvas based, idle when nothing moves. Zero dependencies.\r
 */\r
export default function TileTrail({\r
  color = 'currentColor',\r
  cellSize = 32, // px per tile\r
  gap = 3, // px between tiles\r
  duration = 900, // ms a tile takes to fade\r
  brush = 1, // tiles lit around the cursor (1 = just the one under it)\r
  grid = true, // faint grid lines\r
  className = '',\r
  children,\r
}) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef(null);\r
  const canvasRef = useRef(null);\r
  const opts = useRef({});\r
  const redraw = useRef(null);\r
  useEffect(() => {\r
    opts.current = { color, cellSize, gap, duration, brush, grid };\r
  });\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas.getContext('2d');\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let raf = 0;\r
    const lit = new Map(); // "i,j" -> time lit\r
    let lastPt = null;\r
\r
    const draw = () => {\r
      const { color, cellSize, gap, duration, grid } = opts.current;\r
      const style = getComputedStyle(wrap);\r
      const ink = style.getPropertyValue('--cg-accent').trim() || (color === 'currentColor' ? style.color : color);\r
      const now = performance.now();\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      ctx.fillStyle = ink;\r
      ctx.strokeStyle = ink;\r
      if (grid) {\r
        ctx.globalAlpha = 0.07;\r
        ctx.lineWidth = 1;\r
        ctx.beginPath();\r
        for (let x = cellSize; x < w; x += cellSize) {\r
          ctx.moveTo(Math.round(x) + 0.5, 0);\r
          ctx.lineTo(Math.round(x) + 0.5, h);\r
        }\r
        for (let y = cellSize; y < h; y += cellSize) {\r
          ctx.moveTo(0, Math.round(y) + 0.5);\r
          ctx.lineTo(w, Math.round(y) + 0.5);\r
        }\r
        ctx.stroke();\r
      }\r
      for (const [key, t0] of lit) {\r
        const age = (now - t0) / duration;\r
        if (age >= 1) {\r
          lit.delete(key);\r
          continue;\r
        }\r
        const [i, j] = key.split(',').map(Number);\r
        const k = 1 - age;\r
        const inset = gap / 2 + age * cellSize * 0.18; // tiles shrink a little as they fade\r
        ctx.globalAlpha = k * k * 0.9;\r
        ctx.fillRect(i * cellSize + inset, j * cellSize + inset, cellSize - inset * 2, cellSize - inset * 2);\r
      }\r
      ctx.globalAlpha = 1;\r
    };\r
\r
    const tick = () => {\r
      raf = 0;\r
      draw();\r
      if (lit.size) raf = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!raf) raf = requestAnimationFrame(tick);\r
    };\r
\r
    const light = (x, y) => {\r
      const { cellSize, brush } = opts.current;\r
      const ci = Math.floor(x / cellSize);\r
      const cj = Math.floor(y / cellSize);\r
      const r = Math.max(0, Math.round(brush) - 1);\r
      const now = performance.now();\r
      for (let dj = -r; dj <= r; dj++)\r
        for (let di = -r; di <= r; di++) {\r
          if (di * di + dj * dj > r * r + r) continue;\r
          lit.set(\`\${ci + di},\${cj + dj}\`, now);\r
        }\r
    };\r
\r
    const onMove = (e) => {\r
      if (reduced) return;\r
      const rect = wrap.getBoundingClientRect();\r
      const x = e.clientX - rect.left;\r
      const y = e.clientY - rect.top;\r
      // fill in every tile between this event and the last one\r
      if (lastPt) {\r
        const steps = Math.ceil(Math.hypot(x - lastPt[0], y - lastPt[1]) / (opts.current.cellSize / 2));\r
        for (let s = 1; s < steps; s++) light(lastPt[0] + ((x - lastPt[0]) * s) / steps, lastPt[1] + ((y - lastPt[1]) * s) / steps);\r
      }\r
      light(x, y);\r
      lastPt = [x, y];\r
      start();\r
    };\r
    const onLeave = () => {\r
      lastPt = null;\r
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
    redraw.current = draw;\r
    wrap.addEventListener('pointermove', onMove);\r
    wrap.addEventListener('pointerleave', onLeave);\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      ro.disconnect();\r
      redraw.current = null;\r
      wrap.removeEventListener('pointermove', onMove);\r
      wrap.removeEventListener('pointerleave', onLeave);\r
    };\r
  }, [reduced]);\r
\r
  // redraw the grid when its look changes while idle\r
  useEffect(() => {\r
    const id = requestAnimationFrame(() => redraw.current?.());\r
    return () => cancelAnimationFrame(id);\r
  }, [color, cellSize, grid]);\r
\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={wrapRef} className={\`tile-trail \${className}\`}>\r
      <canvas ref={canvasRef} className="tile-trail__canvas" aria-hidden="true" />\r
      {children && <div className="tile-trail__content">{children}</div>}\r
    </div>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};