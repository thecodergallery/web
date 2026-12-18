var e=`import type { CSSProperties, ReactNode } from 'react';\r
\r
/**\r
 * Aurora — soft, slowly drifting colour light for hero sections.\r
 * Fills its parent. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
const KEYFRAMES = \`\r
@keyframes aurora-drift-1{0%{transform:translate(0,0) scale(1)}50%{transform:translate(25%,15%) scale(1.15)}100%{transform:translate(10%,30%) scale(.9)}}\r
@keyframes aurora-drift-2{0%{transform:translate(0,0) scale(1.1)}50%{transform:translate(-30%,10%) scale(.9)}100%{transform:translate(-10%,25%) scale(1.2)}}\r
@keyframes aurora-drift-3{0%{transform:translate(0,0) scale(.95)}50%{transform:translate(20%,-25%) scale(1.2)}100%{transform:translate(-20%,-10%) scale(1)}}\r
@media (prefers-reduced-motion:reduce){[data-aurora-blob]{animation:none!important}}\`;\r
\r
const BLOB_POSITION = ['left-[5%] top-[5%]', 'right-0 top-[15%]', 'bottom-0 left-[25%]'];\r
\r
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
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity } as CSSProperties}\r
    >\r
      <style>{KEYFRAMES}</style>\r
      <div className="pointer-events-none absolute -inset-[20%] -z-10 opacity-[var(--aurora-opacity)] [filter:blur(var(--aurora-blur))]" aria-hidden="true">\r
        {colors.slice(0, 3).map((color, i) => (\r
          <span\r
            key={i}\r
            data-aurora-blob=""\r
            className={\`absolute aspect-square w-[55%] rounded-full mix-blend-screen \${BLOB_POSITION[i]}\`}\r
            style={{ background: \`var(--cg-accent, \${color})\`, animation: \`aurora-drift-\${i + 1} \${(16 + i * 5) / speed}s ease-in-out infinite alternate\` }}\r
          />\r
        ))}\r
      </div>\r
      {children && <div className="relative h-full">{children}</div>}\r
    </div>\r
  );\r
}\r
`;export{e as default};