var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';\r
\r
/**\r
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes\r
 * over them, with labels on hover. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface DockItem {\r
  icon: ReactNode;\r
  label?: string;\r
  href?: string;\r
  onClick?: () => void;\r
}\r
\r
export interface DockProps {\r
  items?: DockItem[];\r
  /** Icon size at rest, in px. */\r
  decoration?: 'default' | 'none';\r
  baseSize?: number;\r
  /** Icon size at the cursor, in px. */\r
  magnification?: number;\r
  /** Px of influence around the cursor. */\r
  distance?: number;\r
  className?: string;\r
}\r
\r
const ITEM =\r
  'group relative grid flex-none cursor-pointer place-items-center rounded-[28%] border border-white/10 [background:var(--cg-card,var(--cg-decoration,linear-gradient(180deg,#232b34,#161b21)))] p-0 text-[color:var(--cg-fg,#edeff2)] h-[var(--dock-base)] w-[var(--dock-base)] [transition:width_0.18s_ease-out,height_0.18s_ease-out]';\r
const LABEL =\r
  'pointer-events-none absolute bottom-[calc(100%_+_10px)] left-1/2 whitespace-nowrap rounded-[7px] bg-[#edeff2] px-[9px] py-1 text-xs font-semibold text-[#0c1014] opacity-0 [translate:-50%_4px] [transition:opacity_0.15s,translate_0.15s] group-hover:opacity-100 group-hover:[translate:-50%_0] group-focus-visible:opacity-100 group-focus-visible:[translate:-50%_0]';\r
\r
export default function Dock({\r
  items = [],\r
  decoration = 'default',\r
  baseSize = 48,\r
  magnification = 78,\r
  distance = 140,\r
  className = '',\r
}: DockProps) {\r
  const refs = useRef<(HTMLElement | null)[]>([]);\r
\r
  const size = (d: number) => {\r
    if (d > distance) return baseSize;\r
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge\r
    return baseSize + (magnification - baseSize) * t;\r
  };\r
\r
  const onMove = (e: PointerEvent<HTMLElement>) => {\r
    refs.current.forEach((el) => {\r
      if (!el) return;\r
      const r = el.getBoundingClientRect();\r
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));\r
      el.style.width = el.style.height = \`\${s}px\`;\r
    });\r
  };\r
\r
  const onLeave = () => {\r
    refs.current.forEach((el) => {\r
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;\r
    });\r
  };\r
\r
  return (\r
    <nav\r
      className={\`inline-flex h-[calc(var(--dock-base)_+_20px)] items-end gap-2.5 rounded-[22px] border border-white/10 bg-[rgba(23,29,36,0.7)] px-3 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-[16px] \${className}\`}\r
      onPointerMove={onMove}\r
      onPointerLeave={onLeave}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', background: 'var(--cg-bg, rgba(23,29,36,0.7))', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dock-base': \`\${baseSize}px\` } as CSSProperties}\r
    >\r
      {items.map((item, i) => {\r
        const content = (\r
          <>\r
            <span className="grid h-[46%] w-[46%] place-items-center [&_svg]:h-full [&_svg]:w-full">{item.icon}</span>\r
            {item.label && <span className={LABEL}>{item.label}</span>}\r
          </>\r
        );\r
        const setRef = (el: HTMLElement | null) => {\r
          refs.current[i] = el;\r
        };\r
        return item.href ? (\r
          <a key={item.label || i} ref={setRef} className={ITEM} href={item.href} onClick={item.onClick} aria-label={item.label}>\r
            {content}\r
          </a>\r
        ) : (\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={item.label || i} ref={setRef} type="button" className={ITEM} onClick={item.onClick} aria-label={item.label}>\r
            {content}\r
          </button>\r
        );\r
      })}\r
    </nav>\r
  );\r
}\r
`;export{e as default};