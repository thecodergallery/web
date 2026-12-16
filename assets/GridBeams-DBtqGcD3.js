var e=`import { useEffect, useMemo, useRef, useState } from 'react';
import './GridBeams.css';

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Pure CSS animation.
 * Zero dependencies.
 */
export default function GridBeams({
  cellSize = 48, // px
  beamCount = 8,
  color = '#34D399',
  lineColor = 'rgba(255, 255, 255, 0.06)',
  speed = 1,
  className = '',
  children,
}) {
  const ref = useRef(null);
  const [size, setSize] = useState({ cols: 0, rows: 0 });

  // count how many grid lines fit, so every beam lands on a visible line
  useEffect(() => {
    const el = ref.current;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize({ cols: Math.floor(r.width / cellSize), rows: Math.floor(r.height / cellSize) });
      el.style.setProperty('--gb-w', \`\${r.width + 160}px\`);
      el.style.setProperty('--gb-h', \`\${r.height + 160}px\`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, [cellSize]);

  const beams = useMemo(() => {
    if (!size.cols || !size.rows) return [];
    return Array.from({ length: beamCount }, (_, i) => {
      const axis = i % 2 ? 'y' : 'x';
      const max = axis === 'x' ? size.rows : size.cols;
      return {
        axis,
        line: 1 + Math.floor(Math.random() * Math.max(1, max - 1)),
        delay: Math.random() * 4,
        duration: 2.5 + Math.random() * 3,
        reverse: Math.random() > 0.5,
      };
    });
  }, [beamCount, size.cols, size.rows]);

  return (
    <div
      ref={ref}
      className={\`grid-beams \${className}\`}
      style={{ '--gb-cell': \`\${cellSize}px\`, '--gb-color': color, '--gb-line': lineColor }}
    >
      <div className="grid-beams__grid" aria-hidden="true">
        {beams.map((b, i) => (
          <span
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