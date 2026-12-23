var e=`import type { CSSProperties, ReactNode } from 'react';

/**
 * Aurora — soft, slowly drifting colour light for hero sections.
 * Fills its parent. Tailwind CSS (v3 or v4). Zero dependencies.
 */
const KEYFRAMES = \`
@keyframes aurora-drift-1{0%{transform:translate(0,0) scale(1)}50%{transform:translate(25%,15%) scale(1.15)}100%{transform:translate(10%,30%) scale(.9)}}
@keyframes aurora-drift-2{0%{transform:translate(0,0) scale(1.1)}50%{transform:translate(-30%,10%) scale(.9)}100%{transform:translate(-10%,25%) scale(1.2)}}
@keyframes aurora-drift-3{0%{transform:translate(0,0) scale(.95)}50%{transform:translate(20%,-25%) scale(1.2)}100%{transform:translate(-20%,-10%) scale(1)}}
@media (prefers-reduced-motion:reduce){[data-aurora-blob]{animation:none!important}}\`;

const BLOB_POSITION = ['left-[5%] top-[5%]', 'right-0 top-[15%]', 'bottom-0 left-[25%]'];

export interface AuroraProps {
  /** Up to three colours. */
  colors?: string[];
  /** 1 = default, 2 = twice as fast. */
  speed?: number;
  /** Blur in px. */
  blur?: number;
  opacity?: number;
  className?: string;
  children?: ReactNode;
}

const AURORA = ['#FF8A3D', '#FF3D8B', '#7C5CFF'];

export default function Aurora({
  colors,
  speed = 1,
  blur = 80,
  opacity = 0.4,
  className = '',
  children,
}: AuroraProps) {
  return (
    <div
      className={\`relative isolate h-full w-full overflow-hidden \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--aurora-blur': \`\${blur}px\`, '--aurora-opacity': opacity } as CSSProperties}
    >
      <style>{KEYFRAMES}</style>
      <div className="pointer-events-none absolute -inset-[20%] -z-10 opacity-[var(--aurora-opacity)] [filter:blur(var(--aurora-blur))]" aria-hidden="true">
        {(colors ?? AURORA).slice(0, 3).map((color, i) => (
          <span
            key={i}
            data-aurora-blob=""
            className={\`absolute aspect-square w-[55%] rounded-full mix-blend-screen \${BLOB_POSITION[i]}\`}
            style={{ background: colors ? color : \`var(--cg-accent, \${color})\`, animation: \`aurora-drift-\${i + 1} \${(16 + i * 5) / speed}s ease-in-out infinite alternate\` }}
          />
        ))}
      </div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
`;export{e as default};