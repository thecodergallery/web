var e=`import { useEffect, useRef } from 'react';\r
import './ElasticLetters.css';\r
\r
/**\r
 * ElasticLetters — every letter hangs on its own spring. The cursor\r
 * pushes letters out of the way and they wobble back into place.\r
 * Inherits your font, size and colour. Respects reduced motion.\r
 * Zero dependencies.\r
 */\r
export default function ElasticLetters({\r
  text = 'Push the letters around',\r
  as: Tag = 'h2',\r
  radius = 110, // cursor reach in px\r
  strength = 36, // how far letters get pushed, in px\r
  stiffness = 0.12, // spring pull, 0–1\r
  damping = 0.8, // 0–1, lower wobbles longer\r
  className = '',\r
}) {\r
  const wrapRef = useRef(null);\r
  const letters = useRef([]);\r
  const opts = useRef({});\r
  useEffect(() => {\r
    opts.current = { radius, strength, stiffness, damping };\r
  });\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;\r
    const els = letters.current.filter(Boolean);\r
    const s = els.map(() => ({ cx: 0, cy: 0, x: 0, y: 0, vx: 0, vy: 0 }));\r
    const mouse = { x: -9999, y: -9999, on: false };\r
    let raf = 0;\r
\r
    // rest centres, from layout offsets (these ignore transforms)\r
    const measure = () => {\r
      els.forEach((el, i) => {\r
        let x = el.offsetWidth / 2;\r
        let y = el.offsetHeight / 2;\r
        let n = el;\r
        while (n && n !== wrap) {\r
          x += n.offsetLeft;\r
          y += n.offsetTop;\r
          n = n.offsetParent;\r
        }\r
        s[i].cx = x;\r
        s[i].cy = y;\r
      });\r
    };\r
\r
    const tick = () => {\r
      raf = 0;\r
      const { radius, strength, stiffness, damping } = opts.current;\r
      let moving = false;\r
      els.forEach((el, i) => {\r
        const p = s[i];\r
        let tx = 0;\r
        let ty = 0;\r
        if (mouse.on) {\r
          const dx = p.cx - mouse.x;\r
          const dy = p.cy - mouse.y;\r
          const d = Math.hypot(dx, dy) || 1;\r
          if (d < radius) {\r
            const f = (1 - d / radius) ** 2 * strength;\r
            tx = (dx / d) * f;\r
            ty = (dy / d) * f;\r
          }\r
        }\r
        p.vx = (p.vx + (tx - p.x) * stiffness) * damping;\r
        p.vy = (p.vy + (ty - p.y) * stiffness) * damping;\r
        p.x += p.vx;\r
        p.y += p.vy;\r
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.02) moving = true;\r
        const rot = Math.max(-18, Math.min(18, p.vx * 1.6 + p.x * 0.23));\r
        el.style.transform = \`translate(\${p.x.toFixed(2)}px, \${p.y.toFixed(2)}px) rotate(\${rot.toFixed(2)}deg) scaleY(\${1 + Math.min(0.36, Math.abs(p.vy) / 24)})\`;\r
      });\r
      if (moving) raf = requestAnimationFrame(tick);\r
    };\r
    const start = () => {\r
      if (!raf) raf = requestAnimationFrame(tick);\r
    };\r
\r
    const onMove = (e) => {\r
      const r = wrap.getBoundingClientRect();\r
      const reach = opts.current.radius;\r
      const inside = e.clientX > r.left - reach && e.clientX < r.right + reach && e.clientY > r.top - reach && e.clientY < r.bottom + reach;\r
      if (!inside && !mouse.on) return;\r
      mouse.x = (e.clientX - r.left) * wrap.offsetWidth / (r.width || 1);\r
      mouse.y = (e.clientY - r.top) * wrap.offsetHeight / (r.height || 1);\r
      mouse.on = inside;\r
      start();\r
    };\r
    const onLeave = () => {\r
      mouse.on = false;\r
      start();\r
    };\r
    measure();\r
    const ro = new ResizeObserver(measure);\r
    ro.observe(wrap);\r
    window.addEventListener('pointermove', onMove, { passive: true });\r
    document.addEventListener('pointerleave', onLeave);\r
    window.addEventListener('pointercancel', onLeave);\r
    window.addEventListener('touchend', onLeave);\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      ro.disconnect();\r
      window.removeEventListener('pointermove', onMove);\r
      document.removeEventListener('pointerleave', onLeave);\r
      window.removeEventListener('pointercancel', onLeave);\r
      window.removeEventListener('touchend', onLeave);\r
      els.forEach((el) => {\r
        el.style.transform = '';\r
      });\r
    };\r
  }, [text]);\r
\r
  let k = 0;\r
\r
  const words = text.split(' ');\r
\r
  return (\r
    <Tag ref={wrapRef} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', color: 'var(--cg-fg, revert-layer)' }} className={\`elastic-letters \${className}\`} aria-label={text}>\r
      {words.map((word, wi) => (\r
        <span key={wi} aria-hidden="true">\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="elastic-letters__word">\r
            {Array.from(word).map((ch) => {\r
              const i = k++;\r
              return (\r
                <span key={i} ref={(el) => {\r
                    letters.current[i] = el;\r
                  }} className="elastic-letters__char">\r
                  {ch}\r
                </span>\r
              );\r
            })}\r
          </span>\r
          {wi < words.length - 1 && ' '}\r
        </span>\r
      ))}\r
    </Tag>\r
  );\r
}\r
`;export{e as default};