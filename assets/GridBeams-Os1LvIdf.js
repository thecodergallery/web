var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='grid-beams'] {
  --m-a: var(--gb-color);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='grid-beams'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Carriages index along the grid. */
[data-mech='grid-beams'] [data-m~='step'] {
  animation-timing-function: steps(40);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/**
 * GridBeams — a fine grid with beams of light racing along its lines.
 * Beams snap to the grid and stay inside it. Tailwind CSS (v3 or v4).
 * Zero dependencies.
 */
const KEYFRAMES = \`
@keyframes grid-beam-x{0%{transform:translateX(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateX(var(--gb-w,1600px));opacity:0}}
@keyframes grid-beam-y{0%{transform:translateY(-160px);opacity:0}10%{opacity:1}70%{opacity:1}100%{transform:translateY(var(--gb-h,1000px));opacity:0}}
@media (prefers-reduced-motion:reduce){[data-grid-beam]{display:none}}\`;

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

const GRID =
  'absolute inset-0 -z-10 [background-image:linear-gradient(to_right,var(--gb-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--gb-line)_1px,transparent_1px)] [background-size:var(--gb-cell)_var(--gb-cell)] [-webkit-mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)] [mask-image:radial-gradient(ellipse_at_center,#000_45%,transparent_95%)]';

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
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--gb-cell': \`\${cellSize}px\`, '--gb-color': \`var(--cg-accent, \${color})\`, '--gb-line': \`var(--cg-border, \${lineColor})\` } as CSSProperties}
    >
      <style>{KEYFRAMES}</style>
      <div className={GRID} aria-hidden="true">
        {beams.map((b, i) => {
          const x = b.axis === 'x';
          const angle = x ? (b.reverse ? 270 : 90) : b.reverse ? 0 : 180;
          return (
            <span data-m="step"
              key={i}
              data-grid-beam=""
              className="absolute opacity-0 shadow-[none]"
              style={{
                ...(x ? { left: 0, top: b.line * cellSize, width: 160, height: 1.5 } : { top: 0, left: b.line * cellSize, width: 1.5, height: 160 }),
                background: \`linear-gradient(\${angle}deg, transparent, var(--gb-color))\`,
                animation: \`grid-beam-\${b.axis} \${b.duration / speed}s cubic-bezier(0.4, 0, 0.2, 1) \${b.delay / speed}s infinite \${b.reverse ? 'reverse' : 'normal'}\`,
              }}
            />
          );
        })}
      </div>
      {children && <div className="relative h-full">{children}</div>}
    <style>{mech}</style></div>
  );
}
`;export{e as default};