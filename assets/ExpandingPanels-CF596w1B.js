var e=`import { useState, type CSSProperties, type ReactNode } from 'react';
import './ExpandingPanels.css';

/**
 * ExpandingPanels — a row of panels where the active one opens wide and
 * the others fold into slim spines with vertical titles. Opens on hover,
 * focus or click. Stacks vertically on small screens. Zero dependencies.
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
      className={\`expanding-panels \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ep-height': \`\${height}px\`, '--ep-gap': \`\${gap}px\`, '--ep-duration': \`\${duration}ms\` } as CSSProperties}
    >
      {items.map((item, i) => {
        const open = i === active;
        return (
          <div data-m="door"
            key={i}
            className="expanding-panels__panel"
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
              background: item.image ? \`center / cover no-repeat url(\${item.image})\` : \`var(--cg-card, \${item.color || '#1b1b1f'})\`,
              color: \`var(--cg-fg, \${item.textColor || '#f4f4f5'})\`,
            }}
          >
            {item.image && <span className="expanding-panels__shade" aria-hidden="true" />}
            <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="expanding-panels__index">{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="expanding-panels__spine" aria-hidden={open}>
              {item.title}
            </span>
            <div className="expanding-panels__body" aria-hidden={!open}>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="expanding-panels__title">{item.title}</h3>
              {item.subtitle && <p className="expanding-panels__subtitle">{item.subtitle}</p>}
              {item.content && <div className="expanding-panels__content">{item.content}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
`;export{e as default};