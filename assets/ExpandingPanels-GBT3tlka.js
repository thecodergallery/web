var e=`import { useState, type CSSProperties, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='expanding-panels'] {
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
[data-mech='expanding-panels'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Doors slide on their track and stop with a small bounce. */
[data-mech='expanding-panels'] [data-m~='door'] {
  box-shadow: inset 0 -7px 0 rgb(0 0 0 / 0.22);
  transition-timing-function: cubic-bezier(0.3, 1.28, 0.5, 1);
}
[data-mech='expanding-panels'] [data-m~='door']::after {
  content: '';
  position: absolute;
  top: 50%;
  right: 8px;
  width: 7px;
  height: 34px;
  margin-top: -17px;
  background: repeating-linear-gradient(rgb(0 0 0 / 0.38) 0 2px, transparent 2px 5px);
  pointer-events: none;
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
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface PanelItem {
  title: string;
  subtitle?: string;
  content?: ReactNode;
  /** Flat background colour. Without it the panel uses the page's card colour. */
  color?: string;
  /** Picked for you when left out: light on photos, readable on color. */
  textColor?: string;
  /** Background image URL (gets a flat shade for readable text). */
  image?: string;
}

export interface ExpandingPanelsProps {
  items?: PanelItem[];
  defaultIndex?: number;
  trigger?: 'hover' | 'click';
  /** Height in px. */
  height?: number;
  /** Gap in px. */
  gap?: number;
  /** Ms to open. */
  duration?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function ExpandingPanels({
  items = [],
  defaultIndex = 0,
  trigger = 'hover',
  height = 380,
  gap = 8,
  duration = 700,
  id,
  className = '',
}: ExpandingPanelsProps) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div id={id} data-mech="expanding-panels"
      className={\`flex h-[var(--ep-height)] w-full gap-[var(--ep-gap)] max-sm:flex-col \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div data-m="door"
            key={i}
            className="group relative min-w-[56px] flex-1 cursor-pointer overflow-hidden rounded-[16px] outline-offset-[3px] [transition:flex-grow_var(--ep-duration)_cubic-bezier(0.2,0.8,0.2,1)] data-[open]:grow-[5] data-[open]:cursor-default max-sm:min-h-[48px] max-sm:min-w-0 motion-reduce:!transition-none"
            data-open={open ? '' : undefined}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onMouseEnter={trigger === 'hover' ? () => setActive(i) : undefined}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(i);
              }
            }}
            style={{
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : item.color || 'var(--cg-card, #1b1b1f)',
              // On a photo the shade is dark whatever the page theme, so the words stay light.
              color:
                item.textColor ||
                (item.image
                  ? '#f4f4f5'
                  : item.color
                    ? \`oklch(from \${item.color} clamp(0, (0.64 - l) * 1000, 1) 0 0)\`
                    : 'var(--cg-card-fg, var(--cg-fg, #f4f4f5))'),
            }}
          >
            {item.image && <span className="absolute inset-0 [background:linear-gradient(to_top,rgba(10,10,9,0.82),rgba(10,10,9,0.62)_60%)]" aria-hidden="true" />}
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="absolute left-[18px] top-[18px] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] text-[13px] max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:group-data-[open]:top-[18px] max-sm:group-data-[open]:translate-y-0">{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="absolute bottom-[22px] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] [writing-mode:vertical-rl] [transition:opacity_calc(var(--ep-duration)*0.5)_ease] group-data-[open]:opacity-0 max-sm:bottom-auto max-sm:left-[56px] max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:translate-x-0 max-sm:rotate-0 max-sm:[writing-mode:horizontal-tb] motion-reduce:!transition-none" aria-hidden={open}>
              {item.title}
            </span>
            <div className="pointer-events-none absolute bottom-[22px] left-6 right-6 min-w-[240px] translate-y-3 opacity-0 [transition:opacity_calc(var(--ep-duration)*0.4)_ease,transform_calc(var(--ep-duration)*0.4)_ease] group-data-[open]:pointer-events-auto group-data-[open]:translate-y-0 group-data-[open]:opacity-100 group-data-[open]:[transition-delay:calc(var(--ep-duration)*0.35)] motion-reduce:!transition-none" aria-hidden={!open}>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 text-[clamp(22px,3vw,30px)] font-semibold leading-[1.05] tracking-[-0.03em]">{item.title}</h3>
              {item.subtitle && <p className="mb-0 mt-2 max-w-[36ch] text-[14px] leading-normal opacity-90">{item.subtitle}</p>}
              {item.content && <div className="mt-3.5">{item.content}</div>}
            </div>
          </div>
        );
      })}
    <style>{mech}</style></div>
  );
}
`;export{e as default};