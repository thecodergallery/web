var e=`import { useRef } from 'react';
import './SpotlightCard.css';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Zero dependencies.
 */

/** @param {Record<string, any>} props */
export default function SpotlightCard({ children, spotlightColor, size = 380, id, className = '', style, ...rest }) {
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
      id={id}
      data-mech="spotlight-card"
      data-m="pane"
      ref={ref}
      onPointerMove={handleMove}
      onPointerDown={handleMove}
      className={\`spotlight-card \${className}\`}
      {...rest}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        ...style,
        '--spot-color': spotlightColor ?? 'color-mix(in srgb, var(--cg-accent, #ff5a1f) 22%, transparent)',
        '--spot-size': \`\${size}px\`,
      }}
    >
      {children}
    </div>
  );
}
`;export{e as default};