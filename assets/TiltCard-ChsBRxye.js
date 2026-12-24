var e=`import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='tilt-card'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='tilt-card'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='tilt-card'] [data-m~='base'] {
  border-radius: 16px;
  box-shadow: 0 8px 0 rgb(0 0 0 / 0.5);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/**
 * TiltCard — a 3D card that tilts toward the cursor with a moving
 * glare. Children marked with className="tilt-pop" float above it.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TiltCardProps {
  children?: ReactNode;
  /** Degrees. */
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
  glareOpacity?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const CARD =
  'box-border h-full group relative rounded-[16px] [will-change:transform] [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x))_rotateY(var(--tilt-y))_scale(var(--tilt-scale))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] data-[active=true]:[transition:transform_0.12s_ease-out] [&_.tilt-pop]:[transform:translateZ(40px)] motion-reduce:[transform:none]';
const GLARE =
  'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay [transition:opacity_0.4s] group-data-[active=true]:opacity-100 [background:radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,var(--glare-opacity)),transparent_55%)]';

export default function TiltCard({
  children,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
  id,
  className = '',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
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
    if (!active) setActive(true);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    setActive(false);
  };

  return (
    <div id={id} data-mech="tilt-card" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-block [perspective:900px] \${className}\`}>
      <div data-m="base"
        ref={ref}
        data-active={active}
        className={CARD}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ '--tilt-x': '0deg', '--tilt-y': '0deg', '--tilt-scale': 1, '--glare-opacity': glareOpacity } as CSSProperties}
      >
        {children}
        {glare && <span className={GLARE} aria-hidden="true" />}
      </div>
    <style>{mech}</style></div>
  );
}
`;export{e as default};