var e=`import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';\r
\r
/**\r
 * TiltCard — a 3D card that tilts toward the cursor with a moving\r
 * glare. Children marked with className="tilt-pop" float above it.\r
 * Tailwind CSS (v3 or v4). Zero dependencies.\r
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
const CARD =\r
  'group relative rounded-[20px] [will-change:transform] [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x))_rotateY(var(--tilt-y))_scale(var(--tilt-scale))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] data-[active=true]:[transition:transform_0.12s_ease-out] [&_.tilt-pop]:[transform:translateZ(40px)] motion-reduce:[transform:none]';\r
const GLARE =\r
  'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay [transition:opacity_0.4s] group-data-[active=true]:opacity-100 [background:radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,var(--glare-opacity)),transparent_55%)]';\r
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
  const [active, setActive] = useState(false);\r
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
    if (!active) setActive(true);\r
  };\r
\r
  const onLeave = () => {\r
    const el = ref.current;\r
    if (!el) return;\r
    el.style.setProperty('--tilt-x', '0deg');\r
    el.style.setProperty('--tilt-y', '0deg');\r
    el.style.setProperty('--tilt-scale', '1');\r
    setActive(false);\r
  };\r
\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-block [perspective:900px] \${className}\`}>\r
      <div\r
        ref={ref}\r
        data-active={active}\r
        className={CARD}\r
        onPointerMove={onMove}\r
        onPointerLeave={onLeave}\r
        style={{ '--tilt-x': '0deg', '--tilt-y': '0deg', '--tilt-scale': 1, '--glare-opacity': glareOpacity } as CSSProperties}\r
      >\r
        {children}\r
        {glare && <span className={GLARE} aria-hidden="true" />}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};