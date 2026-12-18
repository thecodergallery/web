var e=`import { useSyncExternalStore, useEffect, useRef, type ReactNode } from 'react';\r
\r
\r
/**\r
 * VelocityMarquee — an endless marquee that speeds up and flips\r
 * direction with your scroll. Fades at the edges. Tailwind CSS. Zero dependencies.\r
 */\r
export interface VelocityMarqueeProps {\r
  children?: ReactNode;\r
  /** Px per second at rest. */\r
  speed?: number;\r
  /** How much scrolling boosts it. */\r
  velocityFactor?: number;\r
  direction?: 'left' | 'right';\r
  pauseOnHover?: boolean;\r
  /** Px between items. */\r
  gap?: number;\r
  className?: string;\r
}\r
\r
export default function VelocityMarquee({\r
  children,\r
  speed = 60,\r
  velocityFactor = 4,\r
  direction = 'left',\r
  pauseOnHover = true,\r
  gap = 40,\r
  className = '',\r
}: VelocityMarqueeProps) {\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const trackRef = useRef<HTMLDivElement>(null);\r
  const opts = useRef({ speed, velocityFactor, direction, pauseOnHover });\r
  useEffect(() => {\r
    opts.current = { speed, velocityFactor, direction, pauseOnHover };\r
  });\r
\r
  useEffect(() => {\r
    const track = trackRef.current;\r
    const wrap = wrapRef.current;\r
    if (!track || !wrap) return;\r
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
    const tick = (now: number) => {\r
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
  const copy = (key: 'a' | 'b') => (\r
    <div className="flex flex-none items-center" key={key} aria-hidden={key === 'b'} style={{ gap, paddingRight: gap }}>\r
      {children}\r
    </div>\r
  );\r
\r
  return (\r
    <div ref={wrapRef} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`relative w-full overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] \${className}\`}>\r
      <div ref={trackRef} className="flex w-max will-change-transform">\r
        {copy('a')}\r
        {copy('b')}\r
      </div>\r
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