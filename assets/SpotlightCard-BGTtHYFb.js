var e=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';

/**
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  spotlightColor?: string;
  /** Glow diameter in px. */
  size?: number;
  className?: string;
}

const GLOW =
  'pointer-events-none absolute inset-0 -z-10 opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/2)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)]';
const EDGE =
  'pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/3)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)] [filter:saturate(2)_brightness(1.6)] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]';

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
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={\`group relative isolate overflow-hidden rounded-[20px] border border-white/[0.08] bg-[color:var(--cg-card,#12171d)] p-7 \${className}\`}
      {...rest}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--spot-x': '50%', '--spot-y': '50%', ...style, '--spot-color': \`var(--cg-accent, \${spotlightColor})\`, '--spot-size': \`\${size}px\` } as CSSProperties}
    >
      {/* soft glow */}
      <span className={GLOW} aria-hidden="true" />
      {children}
      {/* border highlight */}
      <span className={EDGE} aria-hidden="true" />
    </div>
  );
}
`;export{e as default};