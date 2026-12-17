var e=`import { useState, type CSSProperties, type ReactNode } from 'react';

/**
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface PanelItem {
  title: string;
  subtitle?: string;
  content?: ReactNode;
  /** Flat background colour. */
  color?: string;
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
  className?: string;
}

export default function ExpandingPanels({
  items = [],
  defaultIndex = 0,
  trigger = 'hover',
  height = 380,
  gap = 8,
  duration = 700,
  className = '',
}: ExpandingPanelsProps) {
  const [active, setActive] = useState(defaultIndex);

  return (
    <div
      className={\`flex h-[var(--ep-height)] w-full gap-[var(--ep-gap)] max-sm:flex-col \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div
            key={i}
            className="group relative min-w-[56px] flex-1 cursor-pointer overflow-hidden rounded-[18px] outline-offset-[3px] [transition:flex-grow_var(--ep-duration)_cubic-bezier(0.22,1,0.36,1)] data-[open]:grow-[5] data-[open]:cursor-default max-sm:min-h-[48px] max-sm:min-w-0 motion-reduce:!transition-none"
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
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : \`var(--cg-card, \${item.color || '#1B1B18'})\`,
              color: \`var(--cg-fg, \${item.textColor || '#ECE8DF'})\`,
            }}
          >
            {item.image && <span className="absolute inset-0 bg-[rgba(10,10,9,0.45)]" aria-hidden="true" />}
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="absolute left-[18px] top-[18px] font-mono text-[12px] tracking-[0.12em] opacity-70 max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:group-data-[open]:top-[18px] max-sm:group-data-[open]:translate-y-0">{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="absolute bottom-[22px] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[15px] font-medium tracking-[-0.01em] [writing-mode:vertical-rl] [transition:opacity_calc(var(--ep-duration)*0.5)_ease] group-data-[open]:opacity-0 max-sm:bottom-auto max-sm:left-[56px] max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:translate-x-0 max-sm:rotate-0 max-sm:[writing-mode:horizontal-tb] motion-reduce:!transition-none" aria-hidden={open}>
              {item.title}
            </span>
            <div className="pointer-events-none absolute bottom-[22px] left-6 right-6 min-w-[240px] translate-y-3 opacity-0 [transition:opacity_calc(var(--ep-duration)*0.4)_ease,transform_calc(var(--ep-duration)*0.4)_ease] group-data-[open]:pointer-events-auto group-data-[open]:translate-y-0 group-data-[open]:opacity-100 group-data-[open]:[transition-delay:calc(var(--ep-duration)*0.35)] motion-reduce:!transition-none" aria-hidden={!open}>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 text-[clamp(22px,3vw,30px)] font-semibold leading-[1.05] tracking-[-0.03em]">{item.title}</h3>
              {item.subtitle && <p className="mb-0 mt-2 max-w-[36ch] text-[14px] leading-normal opacity-75">{item.subtitle}</p>}
              {item.content && <div className="mt-3.5">{item.content}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
`;export{e as default};