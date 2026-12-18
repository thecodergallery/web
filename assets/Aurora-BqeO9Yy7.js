var e=`import type { CSSProperties, ReactNode } from 'react';\r
import './Aurora.css';\r
\r
/**\r
 * Aurora — soft, slowly drifting colour light for hero sections.\r
 * Fills its parent. Pure CSS animation. Zero dependencies.\r
 */\r
export interface AuroraProps {\r
  /** Up to three colours. */\r
  colors?: string[];\r
  /** 1 = default, 2 = twice as fast. */\r
  speed?: number;\r
  /** Blur in px. */\r
  blur?: number;\r
  opacity?: number;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
export default function Aurora({\r
  colors = ['#FF8A3D', '#FF3D8B', '#7C5CFF'],\r
  speed = 1,\r
  blur = 80,\r
  opacity = 0.4,\r
  className = '',\r
  children,\r
}: AuroraProps) {\r
  return (\r
    <div\r
      className={\`aurora \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity } as CSSProperties}\r
    >\r
      <div className="aurora__layer" aria-hidden="true">\r
        {colors.slice(0, 3).map((color, i) => (\r
          <span\r
            key={i}\r
            className={\`aurora__blob aurora__blob--\${i + 1}\`}\r
            style={{\r
              background: \`var(--cg-accent, \${color})\`,\r
              animationDuration: \`\${(16 + i * 5) / speed}s\`,\r
            }}\r
          />\r
        ))}\r
      </div>\r
      {children && <div className="aurora__content">{children}</div>}\r
    </div>\r
  );\r
}\r
`;export{e as default};