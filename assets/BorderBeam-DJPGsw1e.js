var e=`import type { CSSProperties, ReactNode } from 'react';
import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */
export interface BorderBeamProps {
  children?: ReactNode;
  /** One or two colours for the beam. */
  colors?: string[];
  /** Seconds per lap. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
  /** Corner radius in px. */
  radius?: number;
  className?: string;
}

export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4,
  borderWidth = 1.5,
  radius = 20,
  className = '',
}: BorderBeamProps) {
  return (
    <div
      className={\`border-beam \${className}\`}
      style={
        { fontFamily: 'var(--cg-font-body, revert-layer)',
          '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,
          '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,
          '--bb-duration': \`\${duration}s\`,
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <span className="border-beam__spin" aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`;export{e as default};