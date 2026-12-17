var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './CaseStudyShowcase.css';\r
\r
export interface CaseResult {\r
  /** The number to count up to. */\r
  value: number;\r
  /** What the number means. */\r
  label: string;\r
  prefix?: string;\r
  suffix?: string;\r
  /** Digits after the decimal point. */\r
  decimals?: number;\r
}\r
\r
export interface CaseStudy {\r
  client: string;\r
  title: string;\r
  summary?: string;\r
  /** Short labels such as the services or the industry. */\r
  tags?: string[];\r
  /** Two or three figures that count up when the card comes into view. */\r
  results?: CaseResult[];\r
  /** Screenshot of the finished site. Without it the card draws a browser with a page in \`color\`. */\r
  image?: string;\r
  /** Flat colour behind the screenshot. */\r
  color?: string;\r
  /** Address shown in the drawn browser bar. */\r
  url?: string;\r
  href?: string;\r
}\r
\r
/**\r
 * CaseStudyShowcase — a work section for agencies and studios. Big project\r
 * cards with the client, the services, a screenshot and the results as large\r
 * figures that count up when each card comes into view. On wide screens the\r
 * cards stack on top of each other as you scroll. Sizes itself to its own\r
 * width. Dark or light theme, flat colours. Zero dependencies.\r
 */\r
export interface CaseStudyShowcaseProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The projects: { client, title, summary?, tags?, results?, image?, color?, url?, href? }. */\r
  cases?: CaseStudy[];\r
  /** Label of the link to read a case study. */\r
  readLabel?: string;\r
  /** Link beside the heading to all your work. Empty hides it. */\r
  allLabel?: string;\r
  allHref?: string;\r
  /** Stack the cards as you scroll, on wide screens. */\r
  stack?: boolean;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for links and highlights. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));\r
const format = (r: CaseResult, v: number) =>\r
  \`\${r.prefix ?? ''}\${v.toLocaleString('en-US', { minimumFractionDigits: r.decimals ?? 0, maximumFractionDigits: r.decimals ?? 0 })}\${r.suffix ?? ''}\`;\r
\r
function Card({ c, i, total, readLabel }: { c: CaseStudy; i: number; total: number; readLabel: string }) {\r
  const ref = useRef<HTMLElement>(null);\r
  const [p, setP] = useState(0);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\r
      const frame = requestAnimationFrame(() => setP(1));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    let raf = 0;\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        const t0 = performance.now();\r
        const step = (now: number) => {\r
          const t = Math.min(1, Math.max(0, (now - t0) / 1600));\r
          setP(ease(t));\r
          if (t < 1) raf = requestAnimationFrame(step);\r
        };\r
        raf = requestAnimationFrame(step);\r
      },\r
      { threshold: 0.35 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, []);\r
\r
  return (\r
    <article ref={ref} className="case-showcase__card" data-seen={p > 0 || undefined} style={{ '--i': i, '--c': c.color ?? '#D98E6E' } as CSSProperties}>\r
      <div className="case-showcase__info">\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="case-showcase__meta">\r
          <span className="case-showcase__count">\r
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}\r
          </span>\r
          <span className="case-showcase__client">{c.client}</span>\r
        </div>\r
        <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="case-showcase__card-title">{c.title}</h3>\r
        {c.summary && <p className="case-showcase__summary">{c.summary}</p>}\r
        {c.tags && c.tags.length > 0 && (\r
          <ul className="case-showcase__tags">\r
            {c.tags.map((t) => (\r
              <li key={t} className="case-showcase__tag">\r
                {t}\r
              </li>\r
            ))}\r
          </ul>\r
        )}\r
        {c.results && c.results.length > 0 && (\r
          <dl className="case-showcase__results">\r
            {c.results.map((r, k) => (\r
              <div key={k} className="case-showcase__result">\r
                <dt className="case-showcase__result-label">{r.label}</dt>\r
                <dd className="case-showcase__result-value">\r
                  <span className="case-showcase__sr">{format(r, r.value)}</span>\r
                  <span aria-hidden="true">{format(r, r.value * p)}</span>\r
                </dd>\r
              </div>\r
            ))}\r
          </dl>\r
        )}\r
        {c.href && (\r
          <a className="case-showcase__read" href={c.href}>\r
            {readLabel}\r
            <span className="case-showcase__read-arrow" aria-hidden="true">\r
              →\r
            </span>\r
          </a>\r
        )}\r
      </div>\r
      <div className="case-showcase__visual" aria-hidden={!c.image || undefined}>\r
        {c.image ? (\r
          <img className="case-showcase__image" src={c.image} alt={\`\${c.client} website\`} loading="lazy" />\r
        ) : (\r
          <div className="case-showcase__browser">\r
            <div className="case-showcase__bar">\r
              <i />\r
              <i />\r
              <i />\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="case-showcase__url">{c.url ?? c.client.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.com'}</span>\r
            </div>\r
            <div className="case-showcase__page">\r
              <div className="case-showcase__nav">\r
                <b>{c.client}</b>\r
                <span />\r
                <span />\r
                <span />\r
              </div>\r
              <div className="case-showcase__hero">\r
                <span />\r
                <span />\r
                <span />\r
                <em />\r
              </div>\r
              <div className="case-showcase__tiles">\r
                <span />\r
                <span />\r
                <span />\r
              </div>\r
            </div>\r
          </div>\r
        )}\r
      </div>\r
    </article>\r
  );\r
}\r
\r
export default function CaseStudyShowcase({\r
  eyebrow = 'Selected work',\r
  title = 'Work that moved the numbers.',\r
  text = 'Three recent redesigns, and what changed for the businesses behind them.',\r
  cases = [\r
    {\r
      client: 'Harbour Dental',\r
      title: 'A calmer site that books itself.',\r
      summary: 'We rebuilt a dated clinic site around one job: getting new patients to book online without picking up the phone.',\r
      tags: ['Web design', 'Booking flow', 'SEO'],\r
      results: [\r
        { value: 212, suffix: '%', label: 'More online bookings' },\r
        { value: 1.4, decimals: 1, suffix: 's', label: 'Page load, down from 6.8s' },\r
      ],\r
      color: '#9BB8B0',\r
      href: '#',\r
    },\r
    {\r
      client: 'Cedar & Stone',\r
      title: 'A builder that finally looks the part.',\r
      summary: 'Project galleries, clear pricing ranges and a quote form that asks the right questions up front.',\r
      tags: ['Brand refresh', 'Web design', 'Copy'],\r
      results: [\r
        { value: 3.1, decimals: 1, suffix: 'x', label: 'Quote requests' },\r
        { value: 48, suffix: '%', label: 'Fewer calls about pricing' },\r
      ],\r
      color: '#D9C27A',\r
      href: '#',\r
    },\r
    {\r
      client: 'Olive Table',\r
      title: 'Menus, tables and gift cards in one place.',\r
      summary: 'A restaurant site people use on their phones: today’s menu, a table in two taps and gift cards that sell themselves.',\r
      tags: ['Web design', 'Reservations', 'E-commerce'],\r
      results: [\r
        { value: 64, suffix: '%', label: 'Bookings from phones' },\r
        { value: 18, prefix: '$', suffix: 'K', label: 'Gift cards in the first month' },\r
      ],\r
      color: '#D98E6E',\r
      href: '#',\r
    },\r
  ],\r
  readLabel = 'Read the case study',\r
  allLabel = 'All work',\r
  allHref = '#',\r
  stack = true,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#D7FF7A',\r
  className = '',\r
}: CaseStudyShowcaseProps) {\r
  return (\r
    <section className={\`case-showcase \${className}\`} data-theme={theme} data-stack={stack || undefined} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--csh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="case-showcase__inner">\r
        <header className="case-showcase__head">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="case-showcase__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="case-showcase__title">{title}</h2>\r
          </div>\r
          <div className="case-showcase__aside">\r
            {text && <p className="case-showcase__text">{text}</p>}\r
            {allLabel && (\r
              <a className="case-showcase__all" href={allHref}>\r
                {allLabel}\r
                <span aria-hidden="true">↗</span>\r
              </a>\r
            )}\r
          </div>\r
        </header>\r
        <div className="case-showcase__list">\r
          {cases.map((c, i) => (\r
            <Card key={i} c={c} i={i} total={cases.length} readLabel={readLabel} />\r
          ))}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};