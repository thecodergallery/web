var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './GridBeams.css';

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Pure CSS animation.
 * Zero dependencies.
 */
export interface GridBeamsProps {
  /** Grid cell size in px. */
  cellSize?: number;
  beamCount?: number;
  color?: string;
  lineColor?: string;
  speed?: number;
  className?: string;
  children?: ReactNode;
}

interface Beam {
  axis: 'x' | 'y';
  line: number;
  delay: number;
  duration: number;
  reverse: boolean;
}

export default function GridBeams({
  cellSize = 48,
  beamCount = 8,
  color = '#FF8A3D',
  lineColor = 'rgba(255, 255, 255, 0.06)',
  speed = 1,
  className = '',
  children,
}: GridBeamsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [beams, setBeams] = useState<Beam[]>([]);

  // count how many grid lines fit, so every beam lands on a visible line
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastCols = -1;
    let lastRows = -1;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const next = { cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) };
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);
      if (next.cols === lastCols && next.rows === lastRows) return;
      lastCols = next.cols;
      lastRows = next.rows;
      if (!next.cols || !next.rows) return setBeams([]);
      setBeams(Array.from({ length: beamCount }, (_, i) => {
        const axis = i % 2 ? 'y' : 'x';
        const max = axis === 'x' ? next.rows : next.cols;
        return {
          axis,
          line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),
          delay: Math.random() * 4,
          duration: 2.5 + Math.random() * 3,
          reverse: Math.random() > 0.5,
        };
      }));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [cellSize, beamCount]);

  return (
    <div data-mech="grid-beams"
      ref={ref}
      className={\`grid-beams \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--gb-cell': \`\${cellSize}px\`, '--gb-color': \`var(--cg-accent, \${color})\`, '--gb-line': \`var(--cg-border, \${lineColor})\` } as CSSProperties}
    >
      <div className="grid-beams__grid" aria-hidden="true">
        {beams.map((b, i) => (
          <span data-m="step"
            key={i}
            className={\`grid-beams__beam grid-beams__beam--\${b.axis} \${b.reverse ? 'is-reverse' : ''}\`}
            style={{
              [b.axis === 'x' ? 'top' : 'left']: \`\${b.line * cellSize}px\`,
              animationDelay: \`\${b.delay / speed}s\`,
              animationDuration: \`\${b.duration / speed}s\`,
            }}
          />
        ))}
      </div>
      {children && <div className="grid-beams__content">{children}</div>}
    </div>
  );
}
`;export{e as default};