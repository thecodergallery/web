var e=`import { useRef, type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='spotlight-card'] {
  --m-a: var(--spot-color);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='spotlight-card'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='spotlight-card'] {
  box-shadow: 0 7px 0 rgb(0 0 0 / 0.5);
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
 * SpotlightCard — a card with a soft glow that follows the cursor,
 * plus a matching border highlight. Tailwind CSS (v3 or v4). Zero dependencies.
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

const GLOW =
  'pointer-events-none absolute inset-0 -z-10 opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/2)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)]';
const EDGE =
  'pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 [transition:opacity_0.4s_ease] group-hover:opacity-100 [background:radial-gradient(calc(var(--spot-size)/3)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_100%)] [filter:saturate(2)_brightness(1.6)] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [-webkit-mask-composite:xor] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]';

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
      className={\`group relative isolate overflow-hidden rounded-[16px] border border-[color:var(--cg-border,rgb(255_255_255_/_0.08))] bg-[color:var(--cg-card,#232328)] p-7 \${className}\`}
      {...rest}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--spot-x': '50%', '--spot-y': '50%', ...style, '--spot-color': spotlightColor ?? 'color-mix(in srgb, var(--cg-accent, #ff5a1f) 22%, transparent)', '--spot-size': \`\${size}px\` } as CSSProperties}
    >
      {/* soft glow */}
      <span className={GLOW} aria-hidden="true" />
      {children}
      {/* border highlight */}
      <span className={EDGE} aria-hidden="true" />
    <style>{mech}</style></div>
  );
}
`;export{e as default};