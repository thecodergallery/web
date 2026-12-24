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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function SpotlightCard({
  children,
  spotlightColor,
  size = 380,
  id,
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
    <div id={id} data-mech="spotlight-card" data-m="pane"
      ref={ref}
      onPointerMove={handleMove}
      onPointerDown={handleMove}
      className={\`spotlight-card \${className}\`}
      {...rest}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', ...style, '--spot-color': spotlightColor ?? 'color-mix(in srgb, var(--cg-accent, #ff5a1f) 22%, transparent)', '--spot-size': \`\${size}px\` } as CSSProperties}
    >
      {children}
    </div>
  );
}
`;export{e as default};