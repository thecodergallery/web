var e=`import type { CSSProperties } from 'react';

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
  baseColor = '#8A93A0',
  shineColor = '#FFFFFF',
  disabled = false,
  className = '',
}: ShinyTextProps) {
  return (
    <span
      data-shiny-text=""
      className={\`inline-block bg-clip-text bg-no-repeat text-transparent [-webkit-background-clip:text] [background-image:linear-gradient(110deg,var(--shiny-base)_0%,var(--shiny-base)_40%,var(--shiny-shine)_50%,var(--shiny-base)_60%,var(--shiny-base)_100%)] [background-size:250%_100%] \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))',
        ...({ '--shiny-base': \`var(--cg-fg, \${baseColor})\`, '--shiny-shine': \`var(--cg-accent, \${shineColor})\` } as CSSProperties),
        ...(disabled ? { backgroundPosition: '0 0' } : { animation: \`shiny-text-sweep \${speed}s linear infinite\` }),
      }}
    >
      <style>{KEYFRAMES}</style>
      {text}
    </span>
  );
}
`;export{e as default};