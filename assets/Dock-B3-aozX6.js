var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='dock'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='dock'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='dock'] [data-m~='key']:active {
  box-shadow: 0 0 0 var(--m-edge);
  translate: 0 4px;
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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const ITEM =
  'group relative grid box-border min-w-0 flex-[0_1_auto] aspect-square cursor-pointer place-items-center rounded-[28%] border border-white/10 [background:var(--cg-card,var(--cg-decoration,linear-gradient(180deg,#232b34,#161b21)))] p-0 text-[color:var(--cg-fg,#f4f4f5)] w-[var(--dock-base)] [transition:width_0.18s_ease-out]';
const LABEL =
  'pointer-events-none absolute bottom-[calc(100%_+_10px)] left-1/2 whitespace-nowrap rounded-[6px] bg-[#edeff2] px-[9px] py-1 text-[13px] font-semibold text-[#0c1014] opacity-0 [translate:-50%_4px] [transition:opacity_0.15s,translate_0.15s] group-hover:opacity-100 group-hover:[translate:-50%_0] group-focus-visible:opacity-100 group-focus-visible:[translate:-50%_0]';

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
      className={\`box-border max-w-full inline-flex h-[calc(var(--dock-base)_+_20px)] items-end gap-2.5 rounded-[16px] border border-white/10 bg-[rgba(23,29,36,0.7)] px-3 py-2.5 shadow-[0_6px_0_rgb(0_0_0_/_0.32)] backdrop-blur-[16px] \${className}\`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', background: 'var(--cg-bg, #0b0b0c)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dock-base': \`\${baseSize}px\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const content = (
          <>
            <span className="grid h-[46%] w-[46%] place-items-center [&_svg]:h-full [&_svg]:w-full">{item.icon}</span>
            {item.label && <span data-m="cap" className={LABEL}>{item.label}</span>}
          </>
        );
        const setRef = (el: HTMLElement | null) => {
          refs.current[i] = el;
        };
        return item.href ? (
          <a data-m="key" key={item.label || i} ref={setRef} className={ITEM} href={item.href} onClick={item.onClick} aria-label={item.label}>
            {content}
          </a>
        ) : (
          <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} key={item.label || i} ref={setRef} type="button" className={ITEM} onClick={item.onClick} aria-label={item.label}>
            {content}
          </button>
        );
      })}
    <style>{mech}</style></nav>
  );
}
`;export{e as default};