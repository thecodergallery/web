var e=`import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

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
  className?: string;
}

const CARD =
  'group relative rounded-[20px] [will-change:transform] [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x))_rotateY(var(--tilt-y))_scale(var(--tilt-scale))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] data-[active=true]:[transition:transform_0.12s_ease-out] [&_.tilt-pop]:[transform:translateZ(40px)] motion-reduce:[transform:none]';
const GLARE =
  'pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-overlay [transition:opacity_0.4s] group-data-[active=true]:opacity-100 [background:radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),rgba(255,255,255,var(--glare-opacity)),transparent_55%)]';

export default function TiltCard({
  children,
  maxTilt = 12,
  scale = 1.03,
  glare = true,
  glareOpacity = 0.35,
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
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: 'var(--cg-fg, revert-layer)' }} className={\`inline-block [perspective:900px] \${className}\`}>
      <div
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
    </div>
  );
}
`;export{e as default};