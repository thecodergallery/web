var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';\r
import './GridBeams.css';\r
\r
/**\r
 * GridBeams — a fine grid with beams of light racing along its lines.\r
 * Beams snap to the grid and stay inside it. Pure CSS animation.\r
 * Zero dependencies.\r
 */\r
export interface GridBeamsProps {\r
  /** Grid cell size in px. */\r
  cellSize?: number;\r
  beamCount?: number;\r
  color?: string;\r
  lineColor?: string;\r
  speed?: number;\r
  className?: string;\r
  children?: ReactNode;\r
}\r
\r
interface Beam {\r
  axis: 'x' | 'y';\r
  line: number;\r
  delay: number;\r
  duration: number;\r
  reverse: boolean;\r
}\r
\r
export default function GridBeams({\r
  cellSize = 48,\r
  beamCount = 8,\r
  color = '#FF8A3D',\r
  lineColor = 'rgba(255, 255, 255, 0.06)',\r
  speed = 1,\r
  className = '',\r
  children,\r
}: GridBeamsProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const [beams, setBeams] = useState<Beam[]>([]);\r
\r
  // count how many grid lines fit, so every beam lands on a visible line\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    let lastCols = -1;\r
    let lastRows = -1;\r
    const measure = () => {\r
      const r = el.getBoundingClientRect();\r
      const next = { cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) };\r
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);\r
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);\r
      if (next.cols === lastCols && next.rows === lastRows) return;\r
      lastCols = next.cols;\r
      lastRows = next.rows;\r
      if (!next.cols || !next.rows) return setBeams([]);\r
      setBeams(Array.from({ length: beamCount }, (_, i) => {\r
        const axis = i % 2 ? 'y' : 'x';\r
        const max = axis === 'x' ? next.rows : next.cols;\r
        return {\r
          axis,\r
          line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),\r
          delay: Math.random() * 4,\r
          duration: 2.5 + Math.random() * 3,\r
          reverse: Math.random() > 0.5,\r
        };\r
      }));\r
    };\r
    const ro = new ResizeObserver(measure);\r
    ro.observe(el);\r
    measure();\r
    return () => ro.disconnect();\r
  }, [cellSize, beamCount]);\r
\r
  return (\r
    <div\r
      ref={ref}\r
      className={\`grid-beams \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--gb-cell': \`\${cellSize}px\`, '--gb-color': \`var(--cg-accent, \${color})\`, '--gb-line': \`var(--cg-border, \${lineColor})\` } as CSSProperties}\r
    >\r
      <div className="grid-beams__grid" aria-hidden="true">\r
        {beams.map((b, i) => (\r
          <span\r
            key={i}\r
            className={\`grid-beams__beam grid-beams__beam--\${b.axis} \${b.reverse ? 'is-reverse' : ''}\`}\r
            style={{\r
              [b.axis === 'x' ? 'top' : 'left']: \`\${b.line * cellSize}px\`,\r
              animationDelay: \`\${b.delay / speed}s\`,\r
              animationDuration: \`\${b.duration / speed}s\`,\r
            }}\r
          />\r
        ))}\r
      </div>\r
      {children && <div className="grid-beams__content">{children}</div>}\r
    </div>\r
  );\r
}\r
`;export{e as default};