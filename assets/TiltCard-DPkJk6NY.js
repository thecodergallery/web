var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';\r
import './TiltCard.css';\r
\r
/**\r
 * TiltCard — a 3D card that tilts toward the cursor with a moving\r
 * glare. Children marked with className="tilt-pop" float above it.\r
 * Zero dependencies.\r
 */\r
export interface TiltCardProps {\r
  children?: ReactNode;\r
  /** Degrees. */\r
  maxTilt?: number;\r
  scale?: number;\r
  glare?: boolean;\r
  glareOpacity?: number;\r
  className?: string;\r
}\r
\r
export default function TiltCard({\r
  children,\r
  maxTilt = 12,\r
  scale = 1.03,\r
  glare = true,\r
  glareOpacity = 0.35,\r
  className = '',\r
}: TiltCardProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
\r
  const onMove = (e: PointerEvent<HTMLDivElement>) => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const r = el.getBoundingClientRect();\r
    const px = (e.clientX - r.left) / r.width; // 0 → 1\r
    const py = (e.clientY - r.top) / r.height;\r
    el.style.setProperty('--tilt-x', \`\${(0.5 - py) * maxTilt * 2}deg\`);\r
    el.style.setProperty('--tilt-y', \`\${(px - 0.5) * maxTilt * 2}deg\`);\r
    el.style.setProperty('--glare-x', \`\${px * 100}%\`);\r
    el.style.setProperty('--glare-y', \`\${py * 100}%\`);\r
    el.style.setProperty('--tilt-scale', String(scale));\r
    el.classList.add('is-active');\r
  };\r
\r
  const onLeave = () => {\r
    const el = ref.current;\r
    if (!el) return;\r
    el.style.setProperty('--tilt-x', '0deg');\r
    el.style.setProperty('--tilt-y', '0deg');\r
    el.style.setProperty('--tilt-scale', '1');\r
    el.classList.remove('is-active');\r
  };\r
\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`tilt-card-wrap \${className}\`}>\r
      <div ref={ref} className="tilt-card" onPointerMove={onMove} onPointerLeave={onLeave} style={{ '--glare-opacity': glareOpacity } as CSSProperties}>\r
        {children}\r
        {glare && <span className="tilt-card__glare" aria-hidden="true" />}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};