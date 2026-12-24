var e=`import type { CSSProperties, ReactNode } from 'react';
import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */
export interface BorderBeamProps {
  children?: ReactNode;
  /** One or two colours for the beam. Without them the beam follows --cg-accent. */
  colors?: string[];
  /** Colour theme of the card. The page palette wins when it is set. */
  theme?: 'dark' | 'light';
  /** Seconds per lap. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
  /** Corner radius in px. */
  radius?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  /** Stops the beam. */
  paused?: boolean;
  className?: string;
}

export default function BorderBeam({
  children,
  colors,
  theme = 'dark',
  duration = 4,
  borderWidth = 1.5,
  radius = 16,
  id,
  paused = false,
  className = '',
}: BorderBeamProps) {
  return (
    <div id={id} data-mech="border-beam" data-theme={theme}
      className={\`border-beam \${className}\`}
      style={
        { fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--bb-c1': colors?.[0] ?? 'var(--cg-accent, #FF5A1F)',
          '--bb-c2': colors?.[1] ?? colors?.[0] ?? 'color-mix(in oklab, var(--cg-accent, #FF5A1F), #fff 35%)',
          '--bb-duration': \`\${duration}s\`,
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <span data-m="step" className="border-beam__spin" style={paused ? { animationPlayState: 'paused' } : undefined} aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`;export{e as default};