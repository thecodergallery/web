var e=`import type { CSSProperties, ReactNode } from 'react';\r
\r
/**\r
 * BorderBeam — a card whose border carries a travelling beam of light.\r
 * Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
const KEYFRAMES = \`@keyframes border-beam-spin{to{rotate:360deg}}\r
@media (prefers-reduced-motion:reduce){[data-border-beam]{animation:none!important}}\`;\r
\r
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
      className={\`relative isolate overflow-hidden rounded-[var(--bb-radius)] bg-white/[0.08] p-[var(--bb-width)] \${className}\`}\r
      style={\r
        { fontFamily: 'var(--cg-font-body, revert-layer)',\r
          '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,\r
          '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,\r
          '--bb-width': \`\${borderWidth}px\`,\r
          '--bb-radius': \`\${radius}px\`,\r
        } as CSSProperties\r
      }\r
    >\r
      <style>{KEYFRAMES}</style>\r
      {/* a big rotating conic gradient, clipped to the border by the content box */}\r
      <span\r
        data-border-beam=""\r
        aria-hidden="true"\r
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[200%] [translate:-50%_-50%] [background:conic-gradient(from_0deg,transparent_0deg_250deg,var(--bb-c1)_300deg,var(--bb-c2)_345deg,transparent_360deg)]"\r
        style={{ animation: \`border-beam-spin \${duration}s linear infinite\` }}\r
      />\r
      <div className="relative h-full rounded-[calc(var(--bb-radius)_-_var(--bb-width))] bg-[#12171d]">{children}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};