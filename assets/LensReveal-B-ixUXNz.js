var e=`import { useEffect, useId, useRef, useState } from 'react';\r
import './LensReveal.css';\r
\r
/**\r
 * LensReveal — a round lens that follows the pointer over one picture and\r
 * shows a second picture underneath it: day and night, sketch and final,\r
 * skin and x-ray. Drag the lens with a finger, or focus the picture and\r
 * move it with the arrow keys. Optional magnification and a size control.\r
 * The lens position lives in CSS variables, so moving it never re-renders.\r
 */\r
\r
/* ---- Sample pictures: drawn here as SVG, so nothing loads from elsewhere. ---- */\r
const stars = (() => {\r
  let s = 7;\r
  const rnd = () => {\r
    s = (s * 16807) % 2147483647;\r
    return s / 2147483647;\r
  };\r
  let out = '';\r
  for (let i = 0; i < 70; i++)\r
    out += \`<circle cx="\${Math.round(rnd() * 1200)}" cy="\${Math.round(rnd() * 380)}" r="\${(0.8 + rnd() * 1.8).toFixed(1)}" opacity="\${(0.45 + rnd() * 0.55).toFixed(2)}"/>\`;\r
  return out;\r
})();\r
const scene = (night) => {\r
  const c = night\r
    ? {\r
        s1: '#0a1130',\r
        s2: '#2a2a62',\r
        far: '#262f63',\r
        near: '#161d45',\r
        l1: '#151d48',\r
        l2: '#080d26',\r
        tree: '#0a1022',\r
        wall: '#2c2440',\r
        roof: '#1b1530',\r
        win: '#ffd36e',\r
        orb: '#f3f0ff',\r
      }\r
    : {\r
        s1: '#7fb8f2',\r
        s2: '#e9f4ff',\r
        far: '#9bb5d6',\r
        near: '#5b82a6',\r
        l1: '#74acd9',\r
        l2: '#3c73a3',\r
        tree: '#2c5a4c',\r
        wall: '#c98d5c',\r
        roof: '#7a3f2b',\r
        win: '#4b3c33',\r
        orb: '#fff1bd',\r
      };\r
  const glow = night\r
    ? \`<circle cx="880" cy="180" r="150" fill="url(#g)"/><g fill="#fff">\${stars}</g><rect x="852" y="600" width="56" height="190" fill="#f3f0ff" opacity=".16"/><circle cx="315" cy="532" r="60" fill="#ffd36e" opacity=".14"/>\`\r
    : \`<circle cx="880" cy="180" r="130" fill="url(#g)"/><rect x="840" y="600" width="80" height="190" fill="#fff" opacity=".18"/>\`;\r
  return (\r
    'data:image/svg+xml,' +\r
    encodeURIComponent(\r
      \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${c.s1}"/><stop offset="1" stop-color="\${c.s2}"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${c.l1}"/><stop offset="1" stop-color="\${c.l2}"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="\${c.orb}" stop-opacity=".55"/><stop offset="1" stop-color="\${c.orb}" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="800" fill="url(#s)"/>\${glow}<circle cx="880" cy="180" r="58" fill="\${c.orb}"/><path d="M0 470 L170 300 L300 400 L470 230 L640 420 L780 330 L960 470 L1100 360 L1200 430 V600 H0Z" fill="\${c.far}"/><path d="M0 540 L220 400 L380 500 L560 380 L760 560 L930 450 L1200 560 V600 H0Z" fill="\${c.near}"/><rect y="590" width="1200" height="210" fill="url(#l)"/><g fill="\${c.tree}"><path d="M40 600 L80 470 L120 600Z"/><path d="M100 600 L150 430 L200 600Z"/><path d="M170 600 L205 500 L240 600Z"/><path d="M1020 600 L1060 480 L1100 600Z"/><path d="M1080 600 L1125 450 L1170 600Z"/></g><path d="M260 600 V520 L315 480 L370 520 V600Z" fill="\${c.wall}"/><path d="M250 524 L315 470 L380 524Z" fill="\${c.roof}"/><rect x="285" y="540" width="22" height="22" fill="\${c.win}"/><rect x="325" y="540" width="22" height="22" fill="\${c.win}"/><g stroke="\${night ? '#ffd36e' : '#fff'}" stroke-opacity="\${night ? '.35' : '.4'}" stroke-width="3"><path d="M270 640 H360"/><path d="M285 668 H345"/><path d="M860 690 H900"/><path d="M820 730 H950"/></g></svg>\`,\r
    )\r
  );\r
};\r
const SAMPLE_BASE = {\r
  src: scene(false),\r
  alt: 'Sample illustration: a mountain lake with a small cabin at midday.',\r
  label: 'Day',\r
};\r
const SAMPLE_REVEAL = {\r
  src: scene(true),\r
  alt: 'Sample illustration: the same lake at night, with stars, a full moon and lit cabin windows.',\r
  label: 'Night',\r
};\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));\r
\r
/** @param {Record<string, any>} props */\r
export default function LensReveal({\r
  base = SAMPLE_BASE,\r
  reveal = SAMPLE_REVEAL,\r
  size = 200,\r
  minSize = 96,\r
  maxSize = 360,\r
  sizeControl = true,\r
  magnify = 1.2,\r
  startX = 62,\r
  startY = 40,\r
  ratio = '3 / 2',\r
  label,\r
  hint = 'Point, or drag the lens, to look underneath. When the picture is focused, the arrow keys move the lens (Shift for bigger steps), Home centres it, and + or − resize it.',\r
  theme = 'dark',\r
  accent = '#B9A7FF',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const lo = Math.max(48, Math.min(minSize, maxSize));\r
  const hi = Math.max(lo, maxSize);\r
  const [d, setD] = useState(clamp(size, lo, hi));\r
  const [prevSize, setPrevSize] = useState(size);\r
  if (prevSize !== size) {\r
    setPrevSize(size);\r
    setD(clamp(size, lo, hi));\r
  }\r
\r
  const hintId = useId();\r
  const stageRef = useRef(null);\r
  const liveRef = useRef(null);\r
  const sx = clamp(startX, 0, 100);\r
  const sy = clamp(startY, 0, 100);\r
  // Lens centre in % of the picture: current (drawn) and target.\r
  const pos = useRef({ x: sx, y: sy, tx: sx, ty: sy });\r
  const raf = useRef(0);\r
  const reduced = useRef(false);\r
  const timer = useRef(0);\r
  const drag = useRef(null);\r
  const tap = useRef(null);\r
\r
  const write = () => {\r
    const el = stageRef.current;\r
    if (!el) return;\r
    el.style.setProperty('--lr-x', pos.current.x.toFixed(2) + '%');\r
    el.style.setProperty('--lr-y', pos.current.y.toFixed(2) + '%');\r
  };\r
  const tick = () => {\r
    raf.current = 0;\r
    const p = pos.current;\r
    p.x += (p.tx - p.x) * 0.22;\r
    p.y += (p.ty - p.y) * 0.22;\r
    const done = Math.abs(p.tx - p.x) < 0.05 && Math.abs(p.ty - p.y) < 0.05;\r
    if (done) {\r
      p.x = p.tx;\r
      p.y = p.ty;\r
    }\r
    write();\r
    if (!done) raf.current = requestAnimationFrame(tick);\r
  };\r
  const moveTo = (x, y, instant = false) => {\r
    const p = pos.current;\r
    p.tx = clamp(x, 0, 100);\r
    p.ty = clamp(y, 0, 100);\r
    if (instant || reduced.current || document.hidden) {\r
      cancelAnimationFrame(raf.current);\r
      raf.current = 0;\r
      p.x = p.tx;\r
      p.y = p.ty;\r
      write();\r
    } else if (!raf.current) raf.current = requestAnimationFrame(tick);\r
  };\r
  const say = (text) => {\r
    window.clearTimeout(timer.current);\r
    timer.current = window.setTimeout(() => {\r
      if (liveRef.current) liveRef.current.textContent = text;\r
    }, 450);\r
  };\r
\r
  // New start position from props: jump there.\r
  useEffect(() => {\r
    const p = pos.current;\r
    p.x = p.tx = sx;\r
    p.y = p.ty = sy;\r
    write();\r
  }, [sx, sy]);\r
\r
  useEffect(() => {\r
    const media = window.matchMedia(MOTION);\r
    const sync = () => {\r
      reduced.current = media.matches;\r
    };\r
    sync();\r
    media.addEventListener('change', sync);\r
    return () => {\r
      media.removeEventListener('change', sync);\r
      cancelAnimationFrame(raf.current);\r
      raf.current = 0;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  const local = (e) => {\r
    const r = e.currentTarget.getBoundingClientRect();\r
    return {\r
      x: ((e.clientX - r.left) / (r.width || 1)) * 100,\r
      y: ((e.clientY - r.top) / (r.height || 1)) * 100,\r
      w: r.width,\r
      h: r.height,\r
    };\r
  };\r
\r
  const onDown = (e) => {\r
    if (e.pointerType === 'mouse') return;\r
    const pt = local(e);\r
    const p = pos.current;\r
    const radius = Math.min(d / 2, pt.w * 0.3);\r
    const dist = Math.hypot(((pt.x - p.x) / 100) * pt.w, ((pt.y - p.y) / 100) * pt.h);\r
    if (dist <= radius) {\r
      // Started on the lens (which has touch-action: none): drag it, keeping the grab offset.\r
      drag.current = { id: e.pointerId, ox: p.x - pt.x, oy: p.y - pt.y };\r
      e.currentTarget.setPointerCapture(e.pointerId);\r
      e.currentTarget.dataset['dragging'] = '';\r
    } else if (e.pointerType === 'touch') {\r
      // Started outside the lens: the page may scroll. A plain tap moves the lens there.\r
      tap.current = { id: e.pointerId, x: e.clientX, y: e.clientY };\r
    }\r
  };\r
  const onMove = (e) => {\r
    const g = drag.current;\r
    if (g && g.id === e.pointerId) {\r
      const pt = local(e);\r
      moveTo(pt.x + g.ox, pt.y + g.oy, true);\r
      return;\r
    }\r
    if (e.pointerType === 'touch') return;\r
    const pt = local(e);\r
    moveTo(pt.x, pt.y);\r
  };\r
  const endDrag = (e) => {\r
    if (drag.current?.id === e.pointerId) {\r
      drag.current = null;\r
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);\r
      delete e.currentTarget.dataset['dragging'];\r
    }\r
  };\r
  const onUp = (e) => {\r
    const t = tap.current;\r
    if (t && t.id === e.pointerId && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 10) {\r
      const pt = local(e);\r
      moveTo(pt.x, pt.y);\r
    }\r
    tap.current = null;\r
    endDrag(e);\r
  };\r
  const onCancel = (e) => {\r
    tap.current = null;\r
    endDrag(e);\r
  };\r
\r
  const resize = (dir) => {\r
    const next = clamp(d + dir * 40, lo, hi);\r
    if (next === d) return;\r
    setD(next);\r
    say(\`Lens \${next} pixels wide\`);\r
  };\r
  const onKey = (e) => {\r
    if (e.altKey || e.ctrlKey || e.metaKey) return;\r
    const step = e.shiftKey ? 15 : 4;\r
    const p = pos.current;\r
    let x = p.tx;\r
    let y = p.ty;\r
    switch (e.key) {\r
      case 'ArrowLeft':\r
        x -= step;\r
        break;\r
      case 'ArrowRight':\r
        x += step;\r
        break;\r
      case 'ArrowUp':\r
        y -= step;\r
        break;\r
      case 'ArrowDown':\r
        y += step;\r
        break;\r
      case 'Home':\r
        x = 50;\r
        y = 50;\r
        break;\r
      case '+':\r
      case '=':\r
        e.preventDefault();\r
        resize(1);\r
        return;\r
      case '-':\r
      case '_':\r
        e.preventDefault();\r
        resize(-1);\r
        return;\r
      default:\r
        return;\r
    }\r
    e.preventDefault();\r
    moveTo(x, y);\r
    say(\`Lens \${Math.round(clamp(x, 0, 100))}% across, \${Math.round(clamp(y, 0, 100))}% down\`);\r
  };\r
\r
  const baseLabel = base.label || 'Top picture';\r
  const revealLabel = reveal.label || 'Hidden picture';\r
  const sample = base === SAMPLE_BASE && reveal === SAMPLE_REVEAL;\r
  const mag = clamp(magnify, 1, 4);\r
\r
  return (\r
    <div\r
      className={'cg-lens ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={{ '--lr-accent-prop': accent }}\r
    >\r
      <div\r
        ref={stageRef}\r
        className="cg-lens__stage"\r
        role="group"\r
        tabIndex={0}\r
        aria-label={label || \`\${baseLabel} and \${revealLabel}, compared with a lens\`}\r
        aria-describedby={hint ? hintId : undefined}\r
        style={{\r
          '--lr-x': \`\${sx}%\`,\r
          '--lr-y': \`\${sy}%\`,\r
          '--lr-d': \`\${d}px\`,\r
          '--lr-m': String(mag),\r
          '--lr-ratio': ratio,\r
        }}\r
        onPointerDown={onDown}\r
        onPointerMove={onMove}\r
        onPointerUp={onUp}\r
        onPointerCancel={onCancel}\r
        onLostPointerCapture={endDrag}\r
        onKeyDown={onKey}\r
      >\r
        <div className="cg-lens__layer">\r
          <img className="cg-lens__img" src={base.src} alt={base.alt} draggable={false} />\r
        </div>\r
        <div className="cg-lens__layer cg-lens__reveal">\r
          <div className="cg-lens__zoom">\r
            <img className="cg-lens__img" src={reveal.src} alt={reveal.alt} draggable={false} />\r
          </div>\r
        </div>\r
        <div className="cg-lens__track" aria-hidden="true">\r
          <span className="cg-lens__rim" />\r
        </div>\r
        {sample && (\r
          <span className="cg-lens__badge" aria-hidden="true">\r
            Sample image\r
          </span>\r
        )}\r
      </div>\r
\r
      <div className="cg-lens__bar">\r
        <span className="cg-lens__legend" aria-hidden="true">\r
          <span className="cg-lens__key">\r
            <i className="cg-lens__dot" />\r
            {baseLabel}\r
          </span>\r
          <span className="cg-lens__key">\r
            <i className="cg-lens__dot" data-reveal="" />\r
            {revealLabel} in the lens\r
          </span>\r
        </span>\r
        {sizeControl && (\r
          <span className="cg-lens__size" role="group" aria-label="Lens size">\r
            <button\r
              type="button"\r
              className="cg-lens__btn"\r
              aria-label="Smaller lens"\r
              aria-disabled={d <= lo}\r
              onClick={() => resize(-1)}\r
            >\r
              <svg viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M6 12h12" />\r
              </svg>\r
            </button>\r
            <span className="cg-lens__value">{d}px</span>\r
            <button\r
              type="button"\r
              className="cg-lens__btn"\r
              aria-label="Larger lens"\r
              aria-disabled={d >= hi}\r
              onClick={() => resize(1)}\r
            >\r
              <svg viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M6 12h12M12 6v12" />\r
              </svg>\r
            </button>\r
          </span>\r
        )}\r
      </div>\r
      {hint && (\r
        <p id={hintId} className="cg-lens__hint">\r
          {hint}\r
        </p>\r
      )}\r
      <span ref={liveRef} className="cg-lens__sr" role="status" aria-live="polite" />\r
    </div>\r
  );\r
}\r
`;export{e as default};