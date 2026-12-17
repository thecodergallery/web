var e=`import { useSyncExternalStore, useEffect, useRef } from 'react';\r
import './VelocityMarquee.css';\r
\r
/**\r
 * VelocityMarquee — an endless marquee that speeds up and flips\r
 * direction with your scroll. Fades at the edges. Zero dependencies.\r
 */\r
export default function VelocityMarquee({\r
  children,\r
  speed = 60, // px per second at rest\r
  velocityFactor = 4, // how much scrolling boosts it\r
  direction = 'left', // 'left' | 'right'\r
  pauseOnHover = true,\r
  gap = 40, // px between items\r
  className = '',\r
}) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef(null);\r
  const trackRef = useRef(null);\r
  const opts = useRef({});\r
  useEffect(() => {\r
    opts.current = { speed, velocityFactor, direction, pauseOnHover };\r
  });\r
\r
  useEffect(() => {\r
    const track = trackRef.current;\r
    const wrap = wrapRef.current;\r
    if (reduced) {\r
      track.style.transform = 'none';\r
      return;\r
    }\r
    let x = 0;\r
    let boost = 0;\r
    let dir = 1;\r
    let hovered = false;\r
    let lastY = window.scrollY;\r
    let last = performance.now();\r
    let raf = 0;\r
\r
    const onEnter = () => (hovered = true);\r
    const onLeave = () => (hovered = false);\r
    wrap.addEventListener('pointerenter', onEnter);\r
    wrap.addEventListener('pointerleave', onLeave);\r
\r
\r
    const tick = (now) => {\r
      const o = opts.current;\r
      const dt = Math.min((now - last) / 1000, 0.05);\r
      last = now;\r
\r
      const dy = window.scrollY - lastY;\r
      lastY = window.scrollY;\r
      if (dy !== 0) dir = dy > 0 ? 1 : -1;\r
      boost += ((Math.abs(dy) * o.velocityFactor) / 20 - boost) * 0.08;\r
\r
      const base = o.direction === 'left' ? 1 : -1;\r
      const paused = o.pauseOnHover && hovered;\r
      const v = paused ? 0 : o.speed * (1 + boost) * base * dir;\r
\r
      const half = track.scrollWidth / 2; // the content is rendered twice\r
      x -= v * dt;\r
      if (half > 0) {\r
        if (x <= -half) x += half;\r
        if (x > 0) x -= half;\r
      }\r
      track.style.transform = \`translate3d(\${x}px, 0, 0)\`;\r
      raf = requestAnimationFrame(tick);\r
    };\r
    raf = requestAnimationFrame(tick);\r
\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      wrap.removeEventListener('pointerenter', onEnter);\r
      wrap.removeEventListener('pointerleave', onLeave);\r
    };\r
  }, [reduced]);\r
\r
  const copy = (key) => (\r
    <div className="velocity-marquee__group" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>\r
      {children}\r
    </div>\r
  );\r
\r
  return (\r
    <div ref={wrapRef} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`velocity-marquee \${className}\`}>\r
      <div ref={trackRef} className="velocity-marquee__track">\r
        {copy('a')}\r
        {copy('b')}\r
      </div>\r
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