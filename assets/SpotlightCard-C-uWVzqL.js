var e=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import './SpotlightCard.css';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Zero dependencies.
 */
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  spotlightColor?: string;
  /** Glow diameter in px. */
  size?: number;
  className?: string;
}

export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(255, 138, 61, 0.22)',
  size = 380,
  className = '',
  style,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);
  };

  return (
    <div data-mech="spotlight-card"
      ref={ref}
      onPointerMove={handleMove}
      className={\`spotlight-card \${className}\`}
      {...rest}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', ...style, '--spot-color': \`var(--cg-accent, \${spotlightColor})\`, '--spot-size': \`\${size}px\` } as CSSProperties}
    >
      {children}
    </div>
  );
}
`;export{e as default};