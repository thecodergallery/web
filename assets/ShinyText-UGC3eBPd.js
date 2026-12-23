var e=`import type { CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='shiny-text'] {
  --m-a: var(--shiny-shine);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='shiny-text'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Light through slats. */
[data-mech='shiny-text'] {
  animation-timing-function: steps(36);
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
 * ShinyText — a light sweep that glides across text on a loop.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes shiny-text-sweep{from{background-position:100% 0}to{background-position:0% 0}}
@media (prefers-reduced-motion:reduce){[data-shiny-text]{animation:none!important}}\`;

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
      data-shiny-text=""
      className={\`inline-block bg-clip-text bg-no-repeat text-transparent [-webkit-background-clip:text] [background-image:linear-gradient(110deg,var(--shiny-base)_0%,var(--shiny-base)_40%,var(--shiny-shine)_50%,var(--shiny-base)_60%,var(--shiny-base)_100%)] [background-size:250%_100%] \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
        ...({ '--shiny-base': \`var(--cg-fg, \${baseColor})\`, '--shiny-shine': \`var(--cg-accent, \${shineColor})\` } as CSSProperties),
        ...(disabled ? { backgroundPosition: '0 0' } : { animation: \`shiny-text-sweep \${speed}s linear infinite\` }),
      }}
    >
      <style>{KEYFRAMES}</style>
      {text}
    <style>{mech}</style></span>
  );
}
`;export{e as default};