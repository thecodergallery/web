var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './ComparisonTable.css';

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
 * Zero dependencies.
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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

function Value({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <svg className="comparison-table__tick" viewBox="0 0 20 20" role="img" aria-label="Yes">
        <path d="M5 10.5l3.2 3.2L15 6.8" />
      </svg>
    );
  if (v === false)
    return (
      <span className="comparison-table__no" role="img" aria-label="No">
        <i />
      </span>
    );
  return <span className="comparison-table__note">{v}</span>;
}

export default function ComparisonTable({
  eyebrow = 'Compare',
  title = 'Everything they charge extra for, included.',
  text = 'See how we stack up against the usual way of doing it.',
  columns = ['Northwind', 'Other tools', 'Spreadsheets'],
  rows = [
    { feature: 'Unlimited projects', values: [true, true, true] },
    { feature: 'Real-time editing', values: [true, true, false] },
    { feature: 'Built-in automations', values: [true, 'Add-on', false] },
    { feature: 'Client portals', values: [true, false, false] },
    { feature: 'Single sign-on', values: [true, 'Enterprise', false] },
    { feature: 'Support', values: ['24/7, humans', 'Email only', 'None'] },
    { feature: 'Price per seat', values: ['$12', '$29', 'Free'] },
  ],
  ctaLabel = 'Start free',
  ctaHref = '#',
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  product = undefined,
  competitor = undefined,
  thirdName = undefined,
  showThird = true,
  showButton = true,
  rowCount = undefined,
  id,
  className = '',
}: ComparisonTableProps) {
  columns = columns.map((label, i) => [product, competitor, thirdName][i] ?? label);
  if (!showThird) columns = columns.slice(0, 2);
  if (rowCount !== undefined) rows = rows.slice(0, Math.max(1, rowCount));
  const ref = useRef<HTMLDivElement>(null);
  const [diff, setDiff] = useState(false);
  if (diff) rows = rows.filter((row) => columns.some((_, i) => row.values[i] !== row.values[0]));
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && (setSeen(true), io.disconnect()), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} data-mech="comparison-table"
      className={\`comparison-table \${className}\`}
      data-theme={theme}
      style={
        {
          fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--ct-accent': \`var(--cg-accent, \${accent})\`,
        } as CSSProperties
      }
    >
      <div className="comparison-table__inner">
        <header className="comparison-table__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="comparison-table__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
            className="comparison-table__title"
          >
            {title}
          </h2>
          {text && <p className="comparison-table__text">{text}</p>}
          <button
            className="comparison-table__diff"
            type="button"
            aria-pressed={diff}
            onClick={() => setDiff(!diff)}
          >
            Differences only
          </button>
        </header>
        <div data-m="pane" ref={ref} className="comparison-table__scroll" data-seen={seen || undefined} tabIndex={0} role="region" aria-label="Comparison table">
          <table className="comparison-table__table">
            <thead>
              <tr>
                <th
                  style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  className="comparison-table__corner"
                  scope="col"
                >
                  <span>Feature</span>
                </th>
                {columns.map((c, i) => (
                  <th key={i} className="comparison-table__col" scope="col" data-yours={i === 0 || undefined}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!rows.length && (
                <tr>
                  <td colSpan={columns.length + 1}>No differences to show</td>
                </tr>
              )}
              {rows.map((r, ri) => (
                <tr key={ri} className="comparison-table__row" style={{ '--i': ri } as CSSProperties}>
                  <th className="comparison-table__feature" scope="row">
                    {r.feature}
                  </th>
                  {columns.map((_, ci) => (
                    <td key={ci} className="comparison-table__cell" data-yours={ci === 0 || undefined}>
                      <Value v={r.values[ci] ?? false} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            {showButton && ctaLabel && (
              <tfoot>
                <tr>
                  <td className="comparison-table__blank" />
                  <td className="comparison-table__foot" data-yours="">
                    <a data-m="main" className="comparison-table__cta" href={ctaHref}>
                      {ctaLabel}
                      <span aria-hidden="true">→</span>
                    </a>
                  </td>
                  {columns.slice(1).map((_, i) => (
                    <td key={i} className="comparison-table__blank" />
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