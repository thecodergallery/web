var e=`import { useEffect, useRef, type ReactNode } from 'react';\r
\r
\r
/**\r
 * Magnet — pulls its children toward the cursor when the cursor\r
 * comes near, then springs back. Tailwind CSS. Zero dependencies.\r
 */\r
export interface MagnetProps {\r
  children?: ReactNode;\r
  /** 0 = no pull, 1 = follows the cursor. */\r
  strength?: number;\r
  /** Px around the element that activates the pull. */\r
  padding?: number;\r
  disabled?: boolean;\r
  className?: string;\r
}\r
\r
export default function Magnet({\r
  children,\r
  strength = 0.35,\r
  padding = 80,\r
  disabled = false,\r
  className = '',\r
}: MagnetProps) {\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const innerRef = useRef<HTMLDivElement>(null);\r
\r
  useEffect(() => {\r
    const wrap = wrapRef.current;\r
    const inner = innerRef.current;\r
    if (!wrap || !inner) return;\r
\r
    const reset = () => {\r
      inner.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';\r
      inner.style.transform = 'translate3d(0, 0, 0)';\r
    };\r
\r
    if (disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {\r
      reset();\r
      return;\r
    }\r
\r
    let active = false;\r
    const onMove = (e: PointerEvent) => {\r
      const rect = wrap.getBoundingClientRect();\r
      const dx = e.clientX - (rect.left + rect.width / 2);\r
      const dy = e.clientY - (rect.top + rect.height / 2);\r
      const inside = Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding;\r
\r
      if (inside) {\r
        active = true;\r
        inner.style.transition = 'transform 0.2s ease-out';\r
        inner.style.transform = \`translate3d(\${dx * strength}px, \${dy * strength}px, 0)\`;\r
      } else if (active) {\r
        active = false;\r
        reset();\r
      }\r
    };\r
\r
    window.addEventListener('pointermove', onMove);\r
    return () => {\r
      window.removeEventListener('pointermove', onMove);\r
    };\r
  }, [strength, padding, disabled]);\r
\r
  return (\r
    <div ref={wrapRef} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`relative inline-block \${className}\`}>\r
      <div ref={innerRef} className="will-change-transform">\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};