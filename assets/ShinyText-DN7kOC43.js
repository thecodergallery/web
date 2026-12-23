var e=`import type { CSSProperties } from 'react';
import './ShinyText.css';

/**
 * ShinyText — a light sweep that glides across text on a loop.
 * Pure CSS animation. Zero dependencies.
 */
export interface ShinyTextProps {
  text?: string;
  /** Seconds per sweep. */
  speed?: number;
  baseColor?: string;
  shineColor?: string;
  disabled?: boolean;
  className?: string;
}

export default function ShinyText({
  text = 'Shiny text',
  speed = 3,
  baseColor = '#8A8A93',
  shineColor = '#FFFFFF',
  disabled = false,
  className = '',
}: ShinyTextProps) {
  return (
    <span data-mech="shiny-text"
      className={\`shiny-text \${disabled ? 'is-disabled' : ''} \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', '--shiny-speed': \`\${speed}s\`, '--shiny-base': \`var(--cg-fg, \${baseColor})\`, '--shiny-shine': \`var(--cg-accent, \${shineColor})\` } as CSSProperties}
    >
      {text}
    </span>
  );
}
`;export{e as default};