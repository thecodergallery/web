var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='comparison-table'] {
  --m-a: var(--ct-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='comparison-table'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.comparison-table {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--ct-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.comparison-table[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.comparison-table * {
  box-sizing: border-box;
}
.comparison-table :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.comparison-table :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.comparison-table :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.comparison-table__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.comparison-table h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.comparison-table header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.comparison-table__eyebrow,
.comparison-table .fs-imprint,
.comparison-table header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 600 13px/1.4 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  margin-bottom: 20px;
}
.comparison-table__eyebrow:before,
.comparison-table .fs-imprint:before,
.comparison-table header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.comparison-table .comparison-table__diff {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 24px 0 16px;
  font-size: 14px;
}
.comparison-table__diff:before {
  content: '';
  width: 32px;
  height: 18px;
  border-radius: 16px;
  background: var(--line);
}
.comparison-table__diff:after {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  margin-left: 3px;
  background: var(--ink);
  border-radius: 50%;
}
.comparison-table__diff[aria-pressed='true']:before {
  background: var(--a);
}
.comparison-table__diff[aria-pressed='true']:after {
  margin-left: 17px;
  background: #111;
}
.comparison-table__scroll {
  overflow: auto;
}
.comparison-table__table {
  width: 100%;
  min-width: 560px;
  border-spacing: 0;
  table-layout: fixed;
  font-size: 14px;
  text-align: center;
}
.comparison-table :is(th, td) {
  padding: 12px 6px;
  border-bottom: 1px solid var(--line);
  font-weight: 500;
}
.comparison-table th:first-child {
  position: sticky;
  left: 0;
  background: var(--paper);
  text-align: left;
  width: 29%;
  z-index: 1;
}
.comparison-table .comparison-table__col {
  font-size: 17px;
  font-weight: 650;
}
.comparison-table .comparison-table__col[data-yours] {
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  border-radius: 10px 10px 0 0;
}
.comparison-table td[data-yours] {
  background: var(--ink);
  color: var(--paper);
  border-color: color-mix(in srgb, var(--paper) 20%, var(--ink));
}
.comparison-table__tick {
  width: 22px;
  height: 22px;
  display: block;
  margin: auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}
.comparison-table__no i {
  display: block;
  width: 12px;
  height: 2px;
  background: var(--muted);
  margin: auto;
}
.comparison-table__cta {
  display: block;
  padding: 9px;
  background: var(--a);
  color: var(--cg-accent-text, #101010);
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
}
.comparison-table__scroll[data-seen] .comparison-table__row {
  animation: ct-enter 0.26s calc(var(--i) * 45ms) backwards;
}
@keyframes ct-enter {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .comparison-table__scroll[data-seen] .comparison-table__row {
    animation: none;
  }
}
@container (max-width:580px) {
  .comparison-table__table {
    min-width: 460px;
    font-size: 13px;
  }
  .comparison-table .comparison-table__col {
    font-size: 13px;
  }
  .comparison-table th:first-child {
    width: 25%;
  }
}

/* Key: a solid edge that presses down. */
.comparison-table__cta,
.comparison-table__cta:hover {
  border-color: transparent;
  background: var(--ct-accent);
  color: var(--cg-on-accent, oklch(from var(--ct-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--ct-accent), #000 48%);
}
.comparison-table__cta:hover {
  background: color-mix(in oklab, var(--ct-accent), #fff 10%);
}
.comparison-table__cta:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--ct-accent), #000 48%);
  translate: 0 3px;
}\`;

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
      <style>{styles}</style>
      <div className="comparison-table__inner relative mx-auto w-full">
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};