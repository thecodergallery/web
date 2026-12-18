var e=`import type { CSSProperties, ReactNode } from 'react';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`@keyframes border-beam-spin{to{rotate:360deg}}
@media (prefers-reduced-motion:reduce){[data-border-beam]{animation:none!important}}\`;

export interface BorderBeamProps {
  children?: ReactNode;
  /** One or two colours for the beam. */
  colors?: string[];
  /** Seconds per lap. */
  duration?: number;
  /** Border width in px. */
  borderWidth?: number;
  /** Corner radius in px. */
  radius?: number;
  className?: string;
}

export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4,
  borderWidth = 1.5,
  radius = 20,
  className = '',
}: BorderBeamProps) {
  return (
    <div
      className={\`relative isolate overflow-hidden rounded-[var(--bb-radius)] bg-white/[0.08] p-[var(--bb-width)] \${className}\`}
      style={
        { fontFamily: 'var(--cg-font-body, revert-layer)',
          '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,
          '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,
          '--bb-width': \`\${borderWidth}px\`,
          '--bb-radius': \`\${radius}px\`,
        } as CSSProperties
      }
    >
      <style>{KEYFRAMES}</style>
      {/* a big rotating conic gradient, clipped to the border by the content box */}
      <span
        data-border-beam=""
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[200%] [translate:-50%_-50%] [background:conic-gradient(from_0deg,transparent_0deg_250deg,var(--bb-c1)_300deg,var(--bb-c2)_345deg,transparent_360deg)]"
        style={{ animation: \`border-beam-spin \${duration}s linear infinite\` }}
      />
      <div className="relative h-full rounded-[calc(var(--bb-radius)_-_var(--bb-width))] bg-[#12171d]">{children}</div>
    </div>
  );
}
`;export{e as default};