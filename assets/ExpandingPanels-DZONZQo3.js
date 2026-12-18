var e=`import { useState } from 'react';\r
import './ExpandingPanels.css';\r
\r
/**\r
 * ExpandingPanels — a row of panels where the active one opens wide and\r
 * the others fold into slim spines with vertical titles. Opens on hover,\r
 * focus or click. Stacks vertically on small screens. Zero dependencies.\r
 */\r
export default function ExpandingPanels({\r
  items = [], // { title, subtitle?, content?, color?, textColor?, image? }[]\r
  defaultIndex = 0,\r
  trigger = 'hover', // 'hover' | 'click'\r
  height = 380, // px\r
  gap = 8, // px\r
  duration = 700, // ms\r
  className = '',\r
}) {\r
  const [active, setActive] = useState(defaultIndex);\r
\r
  return (\r
    <div\r
      className={\`expanding-panels \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` }}\r
    >\r
      {items.map((item, i) => {\r
        const open = i === active;\r
        return (\r
          <div\r
            key={i}\r
            className="expanding-panels__panel"\r
            data-open={open ? '' : undefined}\r
            role="button"\r
            tabIndex={0}\r
            aria-expanded={open}\r
            onMouseEnter={trigger === 'hover' ? () => setActive(i) : undefined}\r
            onFocus={() => setActive(i)}\r
            onClick={() => setActive(i)}\r
            onKeyDown={(e) => {\r
              if (e.key === 'Enter' || e.key === ' ') {\r
                e.preventDefault();\r
                setActive(i);\r
              }\r
            }}\r
            style={{\r
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : \`var(--cg-card, \${item.color || '#1B1B18'})\`,\r
              color: \`var(--cg-fg, \${item.textColor || '#ECE8DF'})\`,\r
            }}\r
          >\r
            {item.image && <span className="expanding-panels__shade" aria-hidden="true" />}\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="expanding-panels__index">{String(i + 1).padStart(2, '0')}</span>\r
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="expanding-panels__spine" aria-hidden={open}>\r
              {item.title}\r
            </span>\r
            <div className="expanding-panels__body" aria-hidden={!open}>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="expanding-panels__title">{item.title}</h3>\r
              {item.subtitle && <p className="expanding-panels__subtitle">{item.subtitle}</p>}\r
              {item.content && <div className="expanding-panels__content">{item.content}</div>}\r
            </div>\r
          </div>\r
        );\r
      })}\r
    </div>\r
  );\r
}\r
`;export{e as default};