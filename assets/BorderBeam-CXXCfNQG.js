var e=`import type { CSSProperties, ReactNode } from 'react';\r
import './BorderBeam.css';\r
\r
/**\r
 * BorderBeam — a card whose border carries a travelling beam of light.\r
 * Pure CSS, works in every modern browser. Zero dependencies.\r
 */\r
export interface BorderBeamProps {\r
  children?: ReactNode;\r
  /** One or two colours for the beam. */\r
  colors?: string[];\r
  /** Seconds per lap. */\r
  duration?: number;\r
  /** Border width in px. */\r
  borderWidth?: number;\r
  /** Corner radius in px. */\r
  radius?: number;\r
  className?: string;\r
}\r
\r
export default function BorderBeam({\r
  children,\r
  colors = ['#FF8A3D', '#FF3D8B'],\r
  duration = 4,\r
  borderWidth = 1.5,\r
  radius = 20,\r
  className = '',\r
}: BorderBeamProps) {\r
  return (\r
    <div\r
      className={\`border-beam \${className}\`}\r
      style={\r
        { fontFamily: 'var(--cg-font-body, revert-layer)',\r
          '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,\r
          '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,\r
          '--bb-duration': \`\${duration}s\`,\r
          '--bb-width': \`\${borderWidth}px\`,\r
          '--bb-radius': \`\${radius}px\`,\r
        } as CSSProperties\r
      }\r
    >\r
      <span className="border-beam__spin" aria-hidden="true" />\r
      <div className="border-beam__content">{children}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};