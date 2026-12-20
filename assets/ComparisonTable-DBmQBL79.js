var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-comparison-table]{--ct-bg:var(--cg-bg, #121210);--ct-fg:var(--cg-fg, #ece8df);--ct-muted:var(--cg-muted, rgba(236,232,223,0.62));--ct-line:var(--cg-border, rgba(236,232,223,0.14));--ct-hover:rgba(236,232,223,0.04)}\r
[data-comparison-table][data-theme='light']{--ct-bg:var(--cg-bg, #f9faf7);--ct-fg:var(--cg-fg, #233326);--ct-muted:var(--cg-muted, rgba(18,18,16,0.62));--ct-line:var(--cg-border, rgba(18,18,16,0.12));--ct-hover:rgba(18,18,16,0.035)}\r
[data-ct-corner],[data-ct-feature],[data-ct-blank]{position:sticky;left:0;z-index:1;background:var(--ct-bg)}\r
[data-ct-corner] span{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;font-weight:400;letter-spacing:0.14em;text-transform:uppercase;color:var(--ct-muted)}\r
[data-ct-col][data-yours]{border-radius:18px 18px 0 0;background:var(--ct-accent);color:var(--cg-ink, #121210);font-weight:600}\r
[data-ct-cell][data-yours]{border-top-color:rgba(18,18,16,0.14);background:var(--ct-accent);color:var(--cg-ink, #121210);font-weight:500}\r
[data-ct-row]:hover [data-ct-cell]:not([data-yours]),[data-ct-row]:hover [data-ct-feature]{background:var(--ct-hover)}\r
[data-ct-no] i{width:12px;height:2px;border-radius:1px;background:currentColor;opacity:0.5}\r
[data-ct-scroll][data-seen] [data-ct-tick]{animation:ct-draw 0.45s calc(var(--i) * 80ms + 150ms) cubic-bezier(0.3,0.7,0.2,1) forwards}\r
[data-ct-scroll][data-seen] [data-ct-no],[data-ct-scroll][data-seen] [data-ct-note]{animation:ct-fade 0.45s calc(var(--i) * 80ms + 150ms) forwards}\r
[data-ct-cta] span{transition:transform 0.25s}\r
[data-ct-cta]:hover span{transform:translateX(3px)}\r
[data-ct-cta]:focus-visible{outline:2px solid #121210;outline-offset:3px}\r
@keyframes ct-draw{to{stroke-dashoffset:0}}\r
@keyframes ct-fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\r
@media (prefers-reduced-motion:reduce){[data-ct-tick]{stroke-dashoffset:0}[data-ct-no],[data-ct-note]{opacity:1}[data-ct-scroll][data-seen] [data-ct-tick],[data-ct-scroll][data-seen] [data-ct-no],[data-ct-scroll][data-seen] [data-ct-note]{animation:none}}\`;\r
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
 * Tailwind CSS (v3 or v4). Zero dependencies.\r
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
      <svg\r
        data-ct-tick=""\r
        className="inline-block w-[22px] h-[22px] align-middle fill-none stroke-current [stroke-width:2.2] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:16] [stroke-dashoffset:16]"\r
        viewBox="0 0 20 20"\r
        role="img"\r
        aria-label="Yes"\r
      >\r
        <path d="M5 10.5l3.2 3.2L15 6.8" />\r
      </svg>\r
    );\r
  if (v === false)\r
    return (\r
      <span data-ct-no="" className="inline-flex items-center justify-center w-[22px] h-[22px] align-middle opacity-[0]" role="img" aria-label="No">\r
        <i />\r
      </span>\r
    );\r
  return (\r
    <span data-ct-note="" className="inline-block opacity-[0]">\r
      {v}\r
    </span>\r
  );\r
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
    <section\r
      data-comparison-table=""\r
      className={\`[container-type:inline-size] bg-[var(--ct-bg)] text-[color:var(--ct-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ct-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1120px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="max-w-[680px] m-[0_auto_clamp(36px,5cqi,64px)] text-center">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--ct-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="m-[18px_0_0] text-[color:var(--ct-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
        <div ref={ref} data-ct-scroll="" className="overflow-x-auto [overscroll-behavior-x:contain]" data-seen={seen || undefined}>\r
          <table className="w-full min-w-[600px] border-separate border-spacing-0 [font-size:15px]">\r
            <thead>\r
              <tr>\r
                <th data-ct-corner="" className="p-[0_16px_18px_0] text-left align-bottom" scope="col">\r
                  <span>Feature</span>\r
                </th>\r
                {columns.map((c, i) => (\r
                  <th\r
                    key={i}\r
                    data-ct-col=""\r
                    className="w-[21%] p-[22px_12px_18px] [font-size:16px] font-medium text-center text-[color:var(--ct-muted)]"\r
                    scope="col"\r
                    data-yours={i === 0 || undefined}\r
                  >\r
                    {c}\r
                  </th>\r
                ))}\r
              </tr>\r
            </thead>\r
            <tbody>\r
              {rows.map((r, ri) => (\r
                <tr key={ri} data-ct-row="" style={{ '--i': ri } as CSSProperties}>\r
                  <th\r
                    data-ct-feature=""\r
                    className="p-[18px_16px_18px_0] [border-top:1px_solid_var(--ct-line)] font-medium text-left whitespace-nowrap"\r
                    scope="row"\r
                  >\r
                    {r.feature}\r
                  </th>\r
                  {columns.map((_, ci) => (\r
                    <td\r
                      key={ci}\r
                      data-ct-cell=""\r
                      className="p-[18px_12px] [border-top:1px_solid_var(--ct-line)] text-[color:var(--ct-muted)] text-center [transition:background-color_0.2s]"\r
                      data-yours={ci === 0 || undefined}\r
                    >\r
                      <Value v={r.values[ci] ?? false} />\r
                    </td>\r
                  ))}\r
                </tr>\r
              ))}\r
            </tbody>\r
            {showButton && ctaLabel && (\r
              <tfoot>\r
                <tr>\r
                  <td data-ct-blank="" />\r
                  <td className="p-[14px_12px_22px] rounded-[0_0_18px_18px] bg-[var(--ct-accent)] text-center" data-yours="">\r
                    <a\r
                      data-ct-cta=""\r
                      className="inline-flex items-center gap-[8px] h-[42px] p-[0_20px] rounded-full bg-[var(--cg-ink,#121210)] text-[var(--cg-paper,#ece8df)] [font-size:14px] font-medium no-underline whitespace-nowrap"\r
                      href={ctaHref}\r
                    >\r
                      {ctaLabel}\r
                      <span aria-hidden="true">→</span>\r
                    </a>\r
                  </td>\r
                  {columns.slice(1).map((_, i) => (\r
                    <td key={i} data-ct-blank="" />\r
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