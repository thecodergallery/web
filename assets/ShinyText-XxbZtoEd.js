var e=`import type { CSSProperties } from 'react';\r
\r
/**\r
 * ShinyText — a light sweep that glides across text on a loop.\r
 * Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
const KEYFRAMES = \`@keyframes shiny-text-sweep{from{background-position:100% 0}to{background-position:0% 0}}\r
@media (prefers-reduced-motion:reduce){[data-shiny-text]{animation:none!important}}\`;\r
\r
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
      data-shiny-text=""\r
      className={\`inline-block bg-clip-text bg-no-repeat text-transparent [-webkit-background-clip:text] [background-image:linear-gradient(110deg,var(--shiny-base)_0%,var(--shiny-base)_40%,var(--shiny-shine)_50%,var(--shiny-base)_60%,var(--shiny-base)_100%)] [background-size:250%_100%] \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))',\r
        ...({ '--shiny-base': \`var(--cg-fg, \${baseColor})\`, '--shiny-shine': \`var(--cg-accent, \${shineColor})\` } as CSSProperties),\r
        ...(disabled ? { backgroundPosition: '0 0' } : { animation: \`shiny-text-sweep \${speed}s linear infinite\` }),\r
      }}\r
    >\r
      <style>{KEYFRAMES}</style>\r
      {text}\r
    </span>\r
  );\r
}\r
`;export{e as default};