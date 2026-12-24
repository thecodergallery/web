var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import './Dock.css';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Zero dependencies.
 */
export interface DockItem {
  icon: ReactNode;
  label?: string;
  href?: string;
  onClick?: () => void;
}

export interface DockProps {
  items?: DockItem[];
  /** Icon size at rest, in px. */
  decoration?: 'default' | 'none';
  baseSize?: number;
  /** Icon size at the cursor, in px. */
  magnification?: number;
  /** Px of influence around the cursor. */
  distance?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function Dock({
  items = [],
  decoration = 'none',
  baseSize = 48,
  magnification = 78,
  distance = 140,
  id,
  className = '',
}: DockProps) {
  const refs = useRef<(HTMLElement | null)[]>([]);

  const size = (d: number) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = \`\${baseSize}px\`;
    });
  };

  return (
    <nav id={id} data-mech="dock"
      className={\`dock \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', background: 'var(--cg-bg, #0b0b0c)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dock-base': \`\${baseSize}px\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const content = (
          <>
            <span className="dock__icon">{item.icon}</span>
            {item.label && <span data-m="cap" className="dock__label">{item.label}</span>}
          </>
        );
        const setRef = (el: HTMLElement | null) => {
          refs.current[i] = el;
        };
        return item.href ? (
          <a data-m="key" key={item.label || i} ref={setRef} className="dock__item" href={item.href} onClick={item.onClick} aria-label={item.label}>
            {content}
          </a>
        ) : (
          <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} key={item.label || i} ref={setRef} type="button" className="dock__item" onClick={item.onClick} aria-label={item.label}>
            {content}
          </button>
        );
      })}
    </nav>
  );
}
`;export{e as default};