var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './ComparisonTable.css';\r
\r
export interface CompareRow {\r
  /** The feature, in the first column. */\r
  feature: string;\r
  /** One value per column: true shows a tick, false a dash, text shows as is. */\r
  values: (boolean | string)[];\r
}\r
\r
/**\r
 * ComparisonTable — a "why switch" section. Your product in a solid accent\r
 * column beside the alternatives, ticks popping in row by row as the table\r
 * scrolls into view, with a button at the foot of your column. A real table,\r
 * so screen readers read it properly. On phones the feature names stay put\r
 * while the columns scroll sideways. Dark or light theme, flat colours.\r
 * Zero dependencies.\r
 */\r
export interface ComparisonTableProps {\r
  product?: string;\r
  competitor?: string;\r
  thirdName?: string;\r
  showThird?: boolean;\r
  showButton?: boolean;\r
  rowCount?: number;\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Column names. The first one is yours and stands out. */\r
  columns?: string[];\r
  /** The rows: { feature, values }. */\r
  rows?: CompareRow[];\r
  /** Button under your column. Empty hides it. */\r
  ctaLabel?: string;\r
  ctaHref?: string;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for your column. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
function Value({ v }: { v: boolean | string }) {\r
  if (v === true)\r
    return (\r
      <svg className="comparison-table__tick" viewBox="0 0 20 20" role="img" aria-label="Yes">\r
        <path d="M5 10.5l3.2 3.2L15 6.8" />\r
      </svg>\r
    );\r
  if (v === false)\r
    return (\r
      <span className="comparison-table__no" role="img" aria-label="No">\r
        <i />\r
      </span>\r
    );\r
  return <span className="comparison-table__note">{v}</span>;\r
}\r
\r
export default function ComparisonTable({\r
  eyebrow = 'Compare',\r
  title = 'Everything they charge extra for, included.',\r
  text = 'See how we stack up against the usual way of doing it.',\r
  columns = ['Northwind', 'Other tools', 'Spreadsheets'],\r
  rows = [\r
    { feature: 'Unlimited projects', values: [true, 'Paid plans', true] },\r
    { feature: 'Real-time editing', values: [true, true, false] },\r
    { feature: 'Built-in automations', values: [true, 'Add-on', false] },\r
    { feature: 'Client portals', values: [true, false, false] },\r
    { feature: 'Single sign-on', values: [true, 'Enterprise', false] },\r
    { feature: 'Support', values: ['24/7, humans', 'Email only', 'None'] },\r
    { feature: 'Price per seat', values: ['$12', '$29', 'Free'] },\r
  ],\r
  ctaLabel = 'Start free',\r
  ctaHref = '#',\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#BBED97',\r
  product = undefined,\r
  competitor = undefined,\r
  thirdName = undefined,\r
  showThird = true,\r
  showButton = true,\r
  rowCount = undefined,\r
  className = '',\r
}: ComparisonTableProps) {\r
  columns = columns.map((label,i) => [product, competitor, thirdName][i] ?? label);\r
  if (!showThird) columns = columns.slice(0,2);\r
  if (rowCount !== undefined) rows = rows.slice(0,Math.max(1,rowCount));\r
  const ref = useRef<HTMLDivElement>(null);\r
  const [seen, setSeen] = useState(false);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });\r
    io.observe(el);\r
    return () => io.disconnect();\r
  }, []);\r
\r
  return (\r
    <section className={\`comparison-table \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ct-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="comparison-table__inner">\r
        <header className="comparison-table__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="comparison-table__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="comparison-table__title">{title}</h2>\r
          {text && <p className="comparison-table__text">{text}</p>}\r
        </header>\r
        <div ref={ref} className="comparison-table__scroll" data-seen={seen || undefined}>\r
          <table className="comparison-table__table">\r
            <thead>\r
              <tr>\r
                <th style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="comparison-table__corner" scope="col">\r
                  <span>Feature</span>\r
                </th>\r
                {columns.map((c, i) => (\r
                  <th key={i} className="comparison-table__col" scope="col" data-yours={i === 0 || undefined}>\r
                    {c}\r
                  </th>\r
                ))}\r
              </tr>\r
            </thead>\r
            <tbody>\r
              {rows.map((r, ri) => (\r
                <tr key={ri} className="comparison-table__row" style={{ '--i': ri } as CSSProperties}>\r
                  <th className="comparison-table__feature" scope="row">\r
                    {r.feature}\r
                  </th>\r
                  {columns.map((_, ci) => (\r
                    <td key={ci} className="comparison-table__cell" data-yours={ci === 0 || undefined}>\r
                      <Value v={r.values[ci] ?? false} />\r
                    </td>\r
                  ))}\r
                </tr>\r
              ))}\r
            </tbody>\r
            {showButton && ctaLabel && (\r
              <tfoot>\r
                <tr>\r
                  <td className="comparison-table__blank" />\r
                  <td className="comparison-table__foot" data-yours="">\r
                    <a className="comparison-table__cta" href={ctaHref}>\r
                      {ctaLabel}\r
                      <span aria-hidden="true">→</span>\r
                    </a>\r
                  </td>\r
                  {columns.slice(1).map((_, i) => (\r
                    <td key={i} className="comparison-table__blank" />\r
                  ))}\r
                </tr>\r
              </tfoot>\r
            )}\r
          </table>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};