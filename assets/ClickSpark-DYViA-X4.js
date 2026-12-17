var e=`import { useEffect, useRef } from 'react';\r
import './ClickSpark.css';\r
\r
/**\r
 * ClickSpark — bursts of sparks wherever you click inside it.\r
 * Canvas based, only animates while sparks are alive. Zero dependencies.\r
 */\r
export default function ClickSpark({\r
  children,\r
  sparkColor = '#FF8A3D',\r
  sparkSize = 12, // length of each spark line\r
  sparkRadius = 22, // how far sparks travel\r
  sparkCount = 8,\r
  duration = 450, // ms\r
  className = '',\r
}) {\r
  const wrapRef = useRef(null);\r
  const canvasRef = useRef(null);\r
  const sparks = useRef([]);\r
  const frame = useRef(0);\r
  const opts = useRef({});\r
  useEffect(() => {\r
    opts.current = { sparkColor, sparkSize, sparkRadius, duration };\r
  });\r
\r
  // keep the canvas the same size as the wrapper (sharp on retina)\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const canvas = canvasRef.current;\r
    const resize = () => {\r
      const dpr = window.devicePixelRatio || 1;\r
      const { width, height } = wrap.getBoundingClientRect();\r
      canvas.width = Math.round(width * dpr);\r
      canvas.height = Math.round(height * dpr);\r
      canvas.style.width = \`\${width}px\`;\r
      canvas.style.height = \`\${height}px\`;\r
    };\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(wrap);\r
    resize();\r
    return () => {\r
      ro.disconnect();\r
      cancelAnimationFrame(frame.current);\r
    };\r
  }, []);\r
\r
  const draw = (now) => {\r
    const canvas = canvasRef.current;\r
    if (!canvas) return;\r
    const ctx = canvas.getContext('2d');\r
    const dpr = window.devicePixelRatio || 1;\r
    const { sparkColor, sparkSize, sparkRadius, duration } = opts.current;\r
\r
    ctx.setTransform(1, 0, 0, 1, 0, 0);\r
    ctx.clearRect(0, 0, canvas.width, canvas.height);\r
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
    ctx.strokeStyle = getComputedStyle(ctx.canvas).getPropertyValue('--cg-accent').trim() || sparkColor;\r
    ctx.lineWidth = 2;\r
    ctx.lineCap = 'round';\r
\r
    sparks.current = sparks.current.filter((s) => {\r
      const t = (now - s.start) / duration;\r
      if (t >= 1) return false;\r
      const eased = t * (2 - t); // ease-out\r
      const dist = eased * sparkRadius;\r
      const len = sparkSize * (1 - eased);\r
      const cos = Math.cos(s.angle);\r
      const sin = Math.sin(s.angle);\r
      ctx.globalAlpha = 1 - t * 0.6;\r
      ctx.beginPath();\r
      ctx.moveTo(s.x + dist * cos, s.y + dist * sin);\r
      ctx.lineTo(s.x + (dist + len) * cos, s.y + (dist + len) * sin);\r
      ctx.stroke();\r
      return true;\r
    });\r
    ctx.globalAlpha = 1;\r
\r
    frame.current = sparks.current.length ? requestAnimationFrame(draw) : 0;\r
  };\r
\r
  const handleClick = (e) => {\r
    const rect = wrapRef.current.getBoundingClientRect();\r
    const x = e.clientX - rect.left;\r
    const y = e.clientY - rect.top;\r
    const start = performance.now();\r
    for (let i = 0; i < sparkCount; i++) {\r
      sparks.current.push({ x, y, start, angle: (2 * Math.PI * i) / sparkCount });\r
    }\r
    if (!frame.current) frame.current = requestAnimationFrame(draw);\r
  };\r
\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} ref={wrapRef} onClick={handleClick} className={\`click-spark \${className}\`}>\r
      <canvas ref={canvasRef} className="click-spark__canvas" aria-hidden="true" />\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};