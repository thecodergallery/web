var e=`import { useRef } from 'react';\r
import './SpotlightCard.css';\r
\r
/**\r
 * SpotlightCard — a card with a soft glow that follows the cursor,\r
 * plus a matching border highlight. Zero dependencies.\r
 */\r
export default function SpotlightCard({\r
  children,\r
  spotlightColor = 'rgba(139, 124, 255, 0.25)',\r
  size = 380, // glow diameter in px\r
  className = '',\r
  style = {},\r
  ...rest\r
}) {\r
  const ref = useRef(null);\r
\r
  const handleMove = (e) => {\r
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
      className={\`spotlight-card \${className}\`}\r
      {...rest}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', ...style, '--spot-color': \`var(--cg-accent, \${spotlightColor})\`, '--spot-size': \`\${size}px\` }}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};