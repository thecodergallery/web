var e=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';\r
import './SpotlightCard.css';\r
\r
/**\r
 * SpotlightCard — a card with a soft glow that follows the cursor,\r
 * plus a matching border highlight. Zero dependencies.\r
 */\r
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {\r
  children?: ReactNode;\r
  spotlightColor?: string;\r
  /** Glow diameter in px. */\r
  size?: number;\r
  className?: string;\r
}\r
\r
export default function SpotlightCard({\r
  children,\r
  spotlightColor = 'rgba(255, 138, 61, 0.22)',\r
  size = 380,\r
  className = '',\r
  style,\r
  ...rest\r
}: SpotlightCardProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
\r
  const handleMove = (e: PointerEvent<HTMLDivElement>) => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const rect = el.getBoundingClientRect();\r
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);\r
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);\r
  };\r
\r
  return (\r
    <div\r
      ref={ref}\r
      onPointerMove={handleMove}\r
      className={\`spotlight-card \${className}\`}\r
      {...rest}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', ...style, '--spot-color': \`var(--cg-accent, \${spotlightColor})\`, '--spot-size': \`\${size}px\` } as CSSProperties}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};