var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';\r
import './Dock.css';\r
\r
/**\r
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes\r
 * over them, with labels on hover. Zero dependencies.\r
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
      className={\`dock \${className}\`}\r
      onPointerMove={onMove}\r
      onPointerLeave={onLeave}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', background: 'var(--cg-bg, rgba(23,29,36,0.7))', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dock-base': \`\${baseSize}px\` } as CSSProperties}\r
    >\r
      {items.map((item, i) => {\r
        const content = (\r
          <>\r
            <span className="dock__icon">{item.icon}</span>\r
            {item.label && <span className="dock__label">{item.label}</span>}\r
          </>\r
        );\r
        const setRef = (el: HTMLElement | null) => {\r
          refs.current[i] = el;\r
        };\r
        return item.href ? (\r
          <a key={item.label || i} ref={setRef} className="dock__item" href={item.href} onClick={item.onClick} aria-label={item.label}>\r
            {content}\r
          </a>\r
        ) : (\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={item.label || i} ref={setRef} type="button" className="dock__item" onClick={item.onClick} aria-label={item.label}>\r
            {content}\r
          </button>\r
        );\r
      })}\r
    </nav>\r
  );\r
}\r
`;export{e as default};