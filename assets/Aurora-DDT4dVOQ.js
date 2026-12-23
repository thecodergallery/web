var e=`import type { CSSProperties, ReactNode } from 'react';
import './Aurora.css';

/**
 * Aurora — soft, slowly drifting colour light for hero sections.
 * Fills its parent. Pure CSS animation. Zero dependencies.
 */
export interface AuroraProps {
  /** Up to three colours. */
  colors?: string[];
  /** 1 = default, 2 = twice as fast. */
  speed?: number;
  /** Blur in px. */
  blur?: number;
  opacity?: number;
  className?: string;
  children?: ReactNode;
}

const AURORA = ['#FF8A3D', '#FF3D8B', '#7C5CFF'];

export default function Aurora({
  colors,
  speed = 1,
  blur = 80,
  opacity = 0.4,
  className = '',
  children,
}: AuroraProps) {
  return (
    <div
      className={\`aurora \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity } as CSSProperties}
    >
      <div className="aurora__layer" aria-hidden="true">
        {(colors ?? AURORA).slice(0, 3).map((color, i) => (
          <span
            key={i}
            className={\`aurora__blob aurora__blob--\${i + 1}\`}
            style={{
              background: colors ? color : \`var(--cg-accent, \${color})\`,
              animationDuration: \`\${(16 + i * 5) / speed}s\`,
            }}
          />
        ))}
      </div>
      {children && <div className="aurora__content">{children}</div>}
    </div>
  );
}
`;export{e as default};