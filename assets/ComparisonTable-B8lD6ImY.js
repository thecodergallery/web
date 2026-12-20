var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-comparison-table]{--ct-bg:var(--cg-bg, #0a0a0a);--ct-fg:var(--cg-fg, #f5f5f5);--ct-muted:var(--cg-muted, #a3a3a3);--ct-line:var(--cg-border, #262626);--ct-hover:rgba(255,255,255,0.04);--ct-panel:rgba(255,255,255,0.05)}
[data-comparison-table][data-theme='light']{--ct-bg:var(--cg-bg, #ffffff);--ct-fg:var(--cg-fg, #0a0a0a);--ct-muted:var(--cg-muted, #525252);--ct-line:var(--cg-border, #e5e5e5);--ct-hover:rgba(0,0,0,0.03);--ct-panel:rgba(0,0,0,0.035)}
[data-ct-corner],[data-ct-feature],[data-ct-blank]{position:sticky;left:0;z-index:1;background:var(--ct-bg)}
[data-ct-corner] span{font-size:14px;font-weight:500;color:var(--ct-muted)}
[data-ct-col][data-yours]{border-radius:10px 10px 0 0;box-shadow:inset 0 2px 0 var(--ct-accent);background:var(--ct-panel);color:var(--ct-fg);font-weight:600}
[data-ct-cell][data-yours]{background:var(--ct-panel);color:var(--ct-fg);font-weight:500}
[data-ct-row]:hover [data-ct-cell]:not([data-yours]),[data-ct-row]:hover [data-ct-feature]{background:var(--ct-hover)}
[data-ct-no] i{width:12px;height:2px;border-radius:1px;background:currentColor;opacity:0.5}
[data-ct-scroll][data-seen] [data-ct-tick]{animation:ct-draw 0.45s calc(var(--i) * 80ms + 150ms) cubic-bezier(0.3,0.7,0.2,1) forwards}
[data-ct-scroll][data-seen] [data-ct-no],[data-ct-scroll][data-seen] [data-ct-note]{animation:ct-fade 0.45s calc(var(--i) * 80ms + 150ms) forwards}
[data-ct-cta] span{transition:transform 0.25s}
[data-ct-cta]:hover span{transform:translateX(3px)}
[data-ct-cta]:focus-visible{outline:2px solid var(--cg-focus,var(--ct-fg));outline-offset:3px}
@keyframes ct-draw{to{stroke-dashoffset:0}}
@keyframes ct-fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){[data-ct-tick]{stroke-dashoffset:0}[data-ct-no],[data-ct-note]{opacity:1}[data-ct-scroll][data-seen] [data-ct-tick],[data-ct-scroll][data-seen] [data-ct-no],[data-ct-scroll][data-seen] [data-ct-note]{animation:none}}\`;

export interface CompareRow {
  /** The feature, in the first column. */
  feature: string;
  /** One value per column: true shows a tick, false a dash, text shows as is. */
  values: (boolean | string)[];
}

/**
 * ComparisonTable — a "why switch" section. Your product in a solid accent
 * column beside the alternatives, ticks popping in row by row as the table
 * scrolls into view, with a button at the foot of your column. A real table,
 * so screen readers read it properly. On phones the feature names stay put
 * while the columns scroll sideways. Dark or light theme, flat colours.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ComparisonTableProps {
  product?: string;
  competitor?: string;
  thirdName?: string;
  showThird?: boolean;
  showButton?: boolean;
  rowCount?: number;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Column names. The first one is yours and stands out. */
  columns?: string[];
  /** The rows: { feature, values }. */
  rows?: CompareRow[];
  /** Button under your column. Empty hides it. */
  ctaLabel?: string;
  ctaHref?: string;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for your column. */
  accent?: string;
  className?: string;
}

function Value({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <svg
        data-ct-tick=""
        className="inline-block w-[22px] h-[22px] align-middle fill-none stroke-current [stroke-width:2.2] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:16] [stroke-dashoffset:16]"
        viewBox="0 0 20 20"
        role="img"
        aria-label="Yes"
      >
        <path d="M5 10.5l3.2 3.2L15 6.8" />
      </svg>
    );
  if (v === false)
    return (
      <span data-ct-no="" className="inline-flex items-center justify-center w-[22px] h-[22px] align-middle opacity-[0]" role="img" aria-label="No">
        <i />
      </span>
    );
  return (
    <span data-ct-note="" className="inline-block opacity-[0]">
      {v}
    </span>
  );
}

export default function ComparisonTable({
  eyebrow = 'Compare',
  title = 'Everything they charge extra for, included.',
  text = 'See how we stack up against the usual way of doing it.',
  columns = ['Northwind', 'Other tools', 'Spreadsheets'],
  rows = [
    { feature: 'Unlimited projects', values: [true, 'Paid plans', true] },
    { feature: 'Real-time editing', values: [true, true, false] },
    { feature: 'Built-in automations', values: [true, 'Add-on', false] },
    { feature: 'Client portals', values: [true, false, false] },
    { feature: 'Single sign-on', values: [true, 'Enterprise', false] },
    { feature: 'Support', values: ['24/7, humans', 'Email only', 'None'] },
    { feature: 'Price per seat', values: ['$12', '$29', 'Free'] },
  ],
  ctaLabel = 'Start free',
  ctaHref = '#',
  theme = 'light', // 'dark' | 'light'
  accent = '#2563EB',
  product = undefined,
  competitor = undefined,
  thirdName = undefined,
  showThird = true,
  showButton = true,
  rowCount = undefined,
  className = '',
}: ComparisonTableProps) {
  columns = columns.map((label,i) => [product, competitor, thirdName][i] ?? label);
  if (!showThird) columns = columns.slice(0,2);
  if (rowCount !== undefined) rows = rows.slice(0,Math.max(1,rowCount));
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      data-comparison-table=""
      className={\`[container-type:inline-size] bg-[var(--ct-bg)] text-[color:var(--ct-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ct-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1120px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header className="max-w-[680px] m-[0_auto_clamp(36px,5cqi,64px)] text-center">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="inline-flex items-center gap-2.5 [font-size:14px] font-medium text-[color:var(--ct-muted)] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[var(--ct-accent)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="m-[18px_0_0] text-[color:var(--ct-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>
        <div ref={ref} data-ct-scroll="" className="overflow-x-auto [overscroll-behavior-x:contain]" data-seen={seen || undefined}>
          <table className="w-full min-w-[600px] border-separate border-spacing-0 [font-size:15px]">
            <thead>
              <tr>
                <th data-ct-corner="" className="p-[0_16px_18px_0] text-left align-bottom" scope="col">
                  <span>Feature</span>
                </th>
                {columns.map((c, i) => (
                  <th
                    key={i}
                    data-ct-col=""
                    className="w-[21%] p-[22px_12px_18px] [font-size:16px] font-medium text-center text-[color:var(--ct-muted)]"
                    scope="col"
                    data-yours={i === 0 || undefined}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri} data-ct-row="" style={{ '--i': ri } as CSSProperties}>
                  <th
                    data-ct-feature=""
                    className="p-[18px_16px_18px_0] [border-top:1px_solid_var(--ct-line)] font-medium text-left whitespace-nowrap"
                    scope="row"
                  >
                    {r.feature}
                  </th>
                  {columns.map((_, ci) => (
                    <td
                      key={ci}
                      data-ct-cell=""
                      className="p-[18px_12px] [border-top:1px_solid_var(--ct-line)] text-[color:var(--ct-muted)] text-center [transition:background-color_0.2s]"
                      data-yours={ci === 0 || undefined}
                    >
                      <Value v={r.values[ci] ?? false} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            {showButton && ctaLabel && (
              <tfoot>
                <tr>
                  <td data-ct-blank="" />
                  <td className="p-[14px_12px_22px] rounded-[0_0_10px_10px] bg-[var(--ct-panel)] text-center" data-yours="">
                    <a
                      data-ct-cta=""
                      className="inline-flex items-center gap-[8px] h-[42px] p-[0_20px] rounded-lg bg-[var(--ct-fg)] text-[var(--ct-bg)] [font-size:14px] font-medium no-underline whitespace-nowrap"
                      href={ctaHref}
                    >
                      {ctaLabel}
                      <span aria-hidden="true">→</span>
                    </a>
                  </td>
                  {columns.slice(1).map((_, i) => (
                    <td key={i} data-ct-blank="" />
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};