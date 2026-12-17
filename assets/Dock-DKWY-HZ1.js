var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

/**
 * Dock — a macOS-style dock: icons swell smoothly as the cursor passes
 * over them, with labels on hover. Tailwind CSS (v3 or v4). Zero dependencies.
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
  className?: string;
}

const ITEM =
  'group relative grid flex-none cursor-pointer place-items-center rounded-[28%] border border-white/10 [background:var(--cg-card,var(--cg-decoration,linear-gradient(180deg,#232b34,#161b21)))] p-0 text-[color:var(--cg-fg,#edeff2)] h-[var(--dock-base)] w-[var(--dock-base)] [transition:width_0.18s_ease-out,height_0.18s_ease-out]';
const LABEL =
  'pointer-events-none absolute bottom-[calc(100%_+_10px)] left-1/2 whitespace-nowrap rounded-[7px] bg-[#edeff2] px-[9px] py-1 text-xs font-semibold text-[#0c1014] opacity-0 [translate:-50%_4px] [transition:opacity_0.15s,translate_0.15s] group-hover:opacity-100 group-hover:[translate:-50%_0] group-focus-visible:opacity-100 group-focus-visible:[translate:-50%_0]';

export default function Dock({
  items = [],
  decoration = 'default',
  baseSize = 48,
  magnification = 78,
  distance = 140,
  className = '',
}: DockProps) {
  const refs = useRef<(HTMLElement | null)[]>([]);

  const size = (d: number) => {
    if (d > distance) return baseSize;
    const t = Math.cos((d / distance) * (Math.PI / 2)); // 1 at cursor → 0 at edge
    return baseSize + (magnification - baseSize) * t;
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    refs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const s = size(Math.abs(e.clientX - (r.left + r.width / 2)));
      el.style.width = el.style.height = \`\${s}px\`;
    });
  };

  const onLeave = () => {
    refs.current.forEach((el) => {
      if (el) el.style.width = el.style.height = \`\${baseSize}px\`;
    });
  };

  return (
    <nav
      className={\`inline-flex h-[calc(var(--dock-base)_+_20px)] items-end gap-2.5 rounded-[22px] border border-white/10 bg-[rgba(23,29,36,0.7)] px-3 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-[16px] \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', background: 'var(--cg-bg, rgba(23,29,36,0.7))', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dock-base': \`\${baseSize}px\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const content = (
          <>
            <span className="grid h-[46%] w-[46%] place-items-center [&_svg]:h-full [&_svg]:w-full">{item.icon}</span>
            {item.label && <span className={LABEL}>{item.label}</span>}
          </>
        );
        const setRef = (el: HTMLElement | null) => {
          refs.current[i] = el;
        };
        return item.href ? (
          <a key={item.label || i} ref={setRef} className={ITEM} href={item.href} onClick={item.onClick} aria-label={item.label}>
            {content}
          </a>
        ) : (
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={item.label || i} ref={setRef} type="button" className={ITEM} onClick={item.onClick} aria-label={item.label}>
            {content}
          </button>
        );
      })}
    </nav>
  );
}
`;export{e as default};