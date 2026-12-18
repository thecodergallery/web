var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';\r
\r
/**\r
 * GridBeams — a fine grid with beams of light racing along its lines.\r
 * Beams snap to the grid and stay inside it. Tailwind CSS (v3 or v4).\r
 * Zero dependencies.\r
 */\r
const KEYFRAMES = \`\r
@keyframes grid-beam-x{0%{transform:translateX(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateX(var(--gb-w,1600px));opacity:0}}\r
@keyframes grid-beam-y{0%{transform:translateY(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateY(var(--gb-h,1000px));opacity:0}}\r
@media (prefers-reduced-motion:reduce){[data-grid-beam]{display:none}}\`;\r
\r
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
const GRID =\r
  'absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--gb-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--gb-line)_1px,transparent_1px)] [background-size:var(--gb-cell)_var(--gb-cell)] [-webkit-mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)] [mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)]';\r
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
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--gb-cell': \`\${cellSize}px\`, '--gb-color': \`var(--cg-accent, \${color})\`, '--gb-line': \`var(--cg-border, \${lineColor})\` } as CSSProperties}\r
    >\r
      <style>{KEYFRAMES}</style>\r
      <div className={GRID} aria-hidden="true">\r
        {beams.map((b, i) => {\r
          const x = b.axis === 'x';\r
          const angle = x ? (b.reverse ? 270 : 90) : b.reverse ? 0 : 180;\r
          return (\r
            <span\r
              key={i}\r
              data-grid-beam=""\r
              className="absolute opacity-0 shadow-[0_0_14px_1px_var(--gb-color)]"\r
              style={{\r
                ...(x ? { left: 0, top: b.line * cellSize, width: 160, height: 1.5 } : { top: 0, left: b.line * cellSize, width: 1.5, height: 160 }),\r
                background: \`linear-gradient(\${angle}deg, transparent, var(--gb-color))\`,\r
                animation: \`grid-beam-\${b.axis} \${b.duration / speed}s cubic-bezier(0.4, 0, 0.2, 1) \${b.delay / speed}s infinite \${b.reverse ? 'reverse' : 'normal'}\`,\r
              }}\r
            />\r
          );\r
        })}\r
      </div>\r
      {children && <div className="relative h-full">{children}</div>}\r
    </div>\r
  );\r
}\r
`;export{e as default};