var e=`import { useRef } from 'react';\r
import './Dock.css';\r
\r
/**\r
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes\r
 * over them, with labels on hover. Zero dependencies.\r
 *\r
 * items: [{ icon: <svg/>, label: 'Home', href: '#', onClick: fn }]\r
 */\r
export default function Dock({\r
  items = [],\r
  decoration = 'default',\r
  baseSize = 48, // px\r
  magnification = 78, // px at the cursor\r
  distance = 140, // px of influence\r
  className = '',\r
}) {\r
  const refs = useRef([]);\r
\r
  const size = (d) => {\r
    if (d > distance) return baseSize;\r
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge\r
    return baseSize + (magnification - baseSize) * t;\r
  };\r
\r
  const onMove = (e) => {\r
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
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', background: 'var(--cg-bg, rgba(23,29,36,0.7))', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dock-base': \`\${baseSize}px\` }}\r
    >\r
      {items.map((item, i) => {\r
        const Tag = item.href ? 'a' : 'button';\r
        return (\r
          <Tag\r
            key={item.label || i}\r
            ref={(el) => (refs.current[i] = el)}\r
            className="dock__item"\r
            href={item.href}\r
            onClick={item.onClick}\r
            aria-label={item.label}\r
          >\r
            <span className="dock__icon">{item.icon}</span>\r
            {item.label && <span className="dock__label">{item.label}</span>}\r
          </Tag>\r
        );\r
      })}\r
    </nav>\r
  );\r
}\r
`;export{e as default};