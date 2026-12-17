var e=`import { useEffect, useRef, type ReactNode, type RefObject } from 'react';\r
import './ZoomReveal.css';\r
\r
/**\r
 * ZoomReveal — a scroll scene. A small window sits between two words;\r
 * as you scroll, the words slide apart and the window opens up until\r
 * your content fills the screen. Clipped, not scaled, so text stays\r
 * sharp. Works with the page or any scrolling box. Zero dependencies.\r
 */\r
export interface ZoomRevealProps {\r
  children?: ReactNode;\r
  left?: string;\r
  right?: string;\r
  /** Screens of scrolling the scene takes. */\r
  length?: number;\r
  /** Size of the window at the start, 0–1. */\r
  startScale?: number;\r
  /** Corner radius at the start, px. */\r
  radius?: number;\r
  /** Optional ref to a scrolling element. Defaults to the page. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
export default function ZoomReveal({\r
  children,\r
  left = 'Look',\r
  right = 'closer.',\r
  length = 2.5,\r
  startScale = 0.28,\r
  radius = 24,\r
  scrollContainer,\r
  className = '',\r
}: ZoomRevealProps) {\r
  const outerRef = useRef<HTMLDivElement>(null);\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const opts = useRef({ length, startScale, radius });\r
  const refresh = useRef<(() => void) | null>(null);\r
  useEffect(() => {\r
    opts.current = { length, startScale, radius };\r
  });\r
\r
  useEffect(() => {\r
    const outer = outerRef.current;\r
    const stage = stageRef.current;\r
    if (!outer || !stage) return undefined;\r
    const box = scrollContainer?.current ?? null;\r
    const target: HTMLElement | Window = box ?? window;\r
    let raf = 0;\r
\r
    const update = () => {\r
      raf = 0;\r
      const { length, startScale, radius } = opts.current;\r
      const vh = box ? box.clientHeight : window.innerHeight;\r
      const H = Math.max(1, vh * length);\r
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;\r
      stage.style.height = \`\${vh}px\`;\r
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);\r
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));\r
      const p = raw * raw * (3 - 2 * raw); // ease in and out\r
      const s = startScale + (1 - startScale) * p;\r
      const W = stage.clientWidth;\r
      stage.style.setProperty('--zr-x', \`\${((1 - s) * W) / 2}px\`);\r
      stage.style.setProperty('--zr-y', \`\${((1 - s) * vh) / 2}px\`);\r
      stage.style.setProperty('--zr-r', \`\${radius * (1 - p)}px\`);\r
      stage.style.setProperty('--zr-gap', \`\${(startScale * W) / 2}px\`);\r
      stage.style.setProperty('--zr-shift', \`\${p * W * 0.35}px\`);\r
      stage.style.setProperty('--zr-p', p.toFixed(4));\r
    };\r
    const queue = () => {\r
      if (!raf) raf = requestAnimationFrame(update);\r
    };\r
    update();\r
    refresh.current = queue;\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', queue);\r
    const ro = new ResizeObserver(queue);\r
    ro.observe(stage);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      refresh.current = null;\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', queue);\r
      ro.disconnect();\r
    };\r
  }, [scrollContainer]);\r
\r
  // re-measure when the scene's settings change\r
  useEffect(() => {\r
    refresh.current?.();\r
  }, [length, startScale, radius]);\r
\r
  return (\r
    <div ref={outerRef} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`zoom-reveal \${className}\`}>\r
      <div ref={stageRef} className="zoom-reveal__stage">\r
        <div className="zoom-reveal__words" aria-hidden="true">\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="zoom-reveal__word zoom-reveal__word--left">{left}</span>\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="zoom-reveal__word zoom-reveal__word--right">{right}</span>\r
        </div>\r
        <span className="zoom-reveal__sr">{\`\${left} \${right}\`}</span>\r
        <div className="zoom-reveal__window">{children}</div>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};