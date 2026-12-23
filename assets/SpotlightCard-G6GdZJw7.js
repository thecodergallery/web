var e=`import { useRef } from 'react';
import './SpotlightCard.css';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Zero dependencies.
 */
export default function SpotlightCard({
  children,
  spotlightColor = 'rgba(139, 124, 255, 0.25)',
  size = 380, // glow diameter in px
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', \`\${e.clientX - rect.left}px\`);
    el.style.setProperty('--spot-y', \`\${e.clientY - rect.top}px\`);
  };

  return (
    <div
      data-mech="spotlight-card"
      ref={ref}
      onPointerMove={handleMove}
      className={\`spotlight-card \${className}\`}
      {...rest}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        ...style,
        '--spot-color': \`var(--cg-accent, \${spotlightColor})\`,
        '--spot-size': \`\${size}px\`,
      }}
    >
      {children}
    </div>
  );
}
`;export{e as default};