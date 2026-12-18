var e=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';\r
\r
/**\r
 * SpotlightCard — a card with a soft glow that follows the cursor,\r
 * plus a matching border highlight. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {\r
  children?: ReactNode;\r
  spotlightColor?: string;\r
  /** Glow diameter in px. */\r
  size?: number;\r
  className?: string;\r
}\r
\r
const GLOW =\r
  'pointer-events-none absolute inset-0 -z-10 opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/2)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)]';\r
const EDGE =\r
  'pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/3)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)] [filter:saturate(2)_brightness(1.6)] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]';\r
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
      className={\`group relative isolate overflow-hidden rounded-[20px] border border-white/[0.08] bg-[color:var(--cg-card,#12171d)] p-7 \${className}\`}\r
      {...rest}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--spot-x': '50%', '--spot-y': '50%', ...style, '--spot-color': \`var(--cg-accent, \${spotlightColor})\`, '--spot-size': \`\${size}px\` } as CSSProperties}\r
    >\r
      {/* soft glow */}\r
      <span className={GLOW} aria-hidden="true" />\r
      {children}\r
      {/* border highlight */}\r
      <span className={EDGE} aria-hidden="true" />\r
    </div>\r
  );\r
}\r
`;export{e as default};