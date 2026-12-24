var e=`import { useRef } from 'react';
import './TiltCard.css';

/**
 * TiltCard — a 3D card that tilts toward the cursor with a moving
 * glare. Children marked with className="tilt-pop" float above it.
 * Zero dependencies.
 */

/** @param {Record<string, any>} props */
export default function TiltCard({
  children,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
  id,
  className = '',
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0 → 1
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--tilt-x', \`\${(0.5 - py) * maxTilt * 2}deg\`);
    el.style.setProperty('--tilt-y', \`\${(px - 0.5) * maxTilt * 2}deg\`);
    el.style.setProperty('--glare-x', \`\${px * 100}%\`);
    el.style.setProperty('--glare-y', \`\${py * 100}%\`);
    el.style.setProperty('--tilt-scale', String(scale));
    el.classList.add('is-active');
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.classList.remove('is-active');
  };

  return (
    <div
      id={id}
      data-mech="tilt-card"
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        color: 'var(--cg-fg, revert-layer)',
      }}
      className={\`tilt-card-wrap \${className}\`}
    >
      <div
        data-m="base"
        ref={ref}
        className="tilt-card"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ '--glare-opacity': glareOpacity }}
      >
        {children}
        {glare && <span className="tilt-card__glare" aria-hidden="true" />}
      </div>
    </div>
  );
}
`;export{e as default};