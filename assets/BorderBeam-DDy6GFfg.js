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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function BorderBeam({
  children,
  colors = ['#FF5A1F', '#FFC400'],
  duration = 4,
  borderWidth = 1.5,
  radius = 16,
  id,
  className = '',
}: BorderBeamProps) {
  return (
    <div id={id} data-mech="border-beam"
      className={\`border-beam \${className}\`}
      style={
        { fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,
          '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,
          '--bb-duration': \`\${duration}s\`,
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <span data-m="step" className="border-beam__spin" aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`;export{e as default};