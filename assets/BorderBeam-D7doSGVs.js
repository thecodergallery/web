var e=`import type { CSSProperties, ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='border-beam'] {
  --m-a: var(--bb-c1);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='border-beam'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* The beam advances one notch at a time. */
[data-mech='border-beam'] [data-m~='step'] {
  animation-timing-function: steps(72);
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
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes border-beam-spin{to{rotate:360deg}}
@media (prefers-reduced-motion:reduce){[data-border-beam]{animation:none!important}}\`;

export interface BorderBeamProps {
  children?: ReactNode;
  /** One or two colours for the beam. Without them the beam follows --cg-accent. */
  colors?: string[];
  /** Colour theme of the card. The page palette wins when it is set. */
  theme?: 'dark' | 'light';
  /** Seconds per lap. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
  /** Corner radius in px. */
  radius?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  /** Stops the beam. */
  paused?: boolean;
  className?: string;
}

export default function BorderBeam({
  children,
  colors,
  theme = 'dark',
  duration = 4,
  borderWidth = 1.5,
  radius = 16,
  id,
  paused = false,
  className = '',
}: BorderBeamProps) {
  return (
    <div id={id} data-mech="border-beam" data-theme={theme}
      className={\`relative isolate overflow-hidden rounded-[var(--bb-radius)] bg-[var(--m-rim)] p-[var(--bb-width)] \${className}\`}
      style={
        { fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--bb-c1': colors?.[0] ?? 'var(--cg-accent, #FF5A1F)',
          '--bb-c2': colors?.[1] ?? colors?.[0] ?? 'color-mix(in oklab, var(--cg-accent, #FF5A1F), #fff 35%)',
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <style>{KEYFRAMES}</style>
      {/* a big rotating conic gradient, clipped to the border by the content box */}
      <span data-m="step"
        data-border-beam=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[200%] [translate:-50%_-50%] [background:conic-gradient(from_0deg,transparent_0deg_250deg,var(--bb-c1)_300deg,var(--bb-c2)_345deg,transparent_360deg)]"
        style={{ animation: \`border-beam-spin \${duration}s linear infinite\`, animationPlayState: paused ? 'paused' : 'running' }}
      />
      <div className="relative h-full rounded-[calc(var(--bb-radius)_-_var(--bb-width))] bg-[var(--m-face)] text-[color:var(--m-ink)]">{children}</div>
    <style>{mech}</style></div>
  );
}
`;export{e as default};