var e=`import type { CSSProperties } from 'react';\r
import './ShinyText.css';\r
\r
/**\r
 * ShinyText — a light sweep that glides across text on a loop.\r
 * Pure CSS animation. Zero dependencies.\r
 */\r
export interface ShinyTextProps {\r
  text?: string;\r
  /** Seconds per sweep. */\r
  speed?: number;\r
  baseColor?: string;\r
  shineColor?: string;\r
  disabled?: boolean;\r
  className?: string;\r
}\r
\r
export default function ShinyText({\r
  text = 'Shiny text',\r
  speed = 3,\r
  baseColor = '#8A93A0',\r
  shineColor = '#FFFFFF',\r
  disabled = false,\r
  className = '',\r
}: ShinyTextProps) {\r
  return (\r
    <span\r
      className={\`shiny-text \${disabled ? 'is-disabled' : ''} \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--shiny-speed': \`\${speed}s\`, '--shiny-base': \`var(--cg-fg, \${baseColor})\`, '--shiny-shine': \`var(--cg-accent, \${shineColor})\` } as CSSProperties}\r
    >\r
      {text}\r
    </span>\r
  );\r
}\r
`;export{e as default};