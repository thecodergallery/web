var e=`import { useEffect, useRef, type ReactNode } from 'react';


/**
 * Magnet — pulls its children toward the cursor when the cursor
 * comes near, then springs back. Tailwind CSS. Zero dependencies.
 */
export interface MagnetProps {
  children?: ReactNode;
  /** 0 = no pull, 1 = follows the cursor. */
  strength?: number;
  /** Px around the element that activates the pull. */
  padding?: number;
  disabled?: boolean;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function Magnet({
  children,
  strength = 0.35,
  padding = 80,
  disabled = false,
  id,
  className = '',
}: MagnetProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const reset = () => {
      inner.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
      inner.style.transform = 'translate3d(0, 0, 0)';
    };

    if (disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reset();
      return;
    }

    let active = false;
    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const inside = Math.abs(dx) < rect.width / 2 + padding && Math.abs(dy) < rect.height / 2 + padding;

      if (inside) {
        active = true;
        inner.style.transition = 'transform 0.2s ease-out';
        inner.style.transform = \`translate3d(\${dx * strength}px, \${dy * strength}px, 0)\`;
      } else if (active) {
        active = false;
        reset();
      }
    };

    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
    };
  }, [strength, padding, disabled]);

  return (
    <div id={id} ref={wrapRef} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', color: 'var(--cg-fg, revert-layer)' }} className={\`relative inline-block \${className}\`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
`;export{e as default};