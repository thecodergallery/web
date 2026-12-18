var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-case-showcase]{--csh-bg:var(--cg-bg, #131514);--csh-fg:var(--cg-fg, #f4f8f6);--csh-muted:var(--cg-muted, rgba(236,232,223,0.62));--csh-line:var(--cg-border, rgba(236,232,223,0.14));--csh-card:var(--cg-card, #1b1b18)}\r
[data-case-showcase][data-theme='light']{--csh-bg:var(--cg-bg, #f4f1ea);--csh-fg:var(--cg-fg, #121210);--csh-muted:var(--cg-muted, rgba(18,18,16,0.62));--csh-line:var(--cg-border, rgba(18,18,16,0.12));--csh-card:var(--cg-card, #ffffff)}\r
[data-csh-all]:hover{border-color:var(--csh-accent);background:var(--csh-accent);color:var(--cg-ink, #121210)}\r
[data-csh-client]::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--c)}\r
[data-csh-card]:hover [data-csh-read-arrow]{transform:translateX(6px)}\r
[data-csh-card][data-seen] [data-csh-browser]{transform:none;opacity:1}\r
[data-csh-card]:hover [data-csh-browser],[data-csh-card]:hover [data-csh-image]{transform:translateY(-6px) scale(1.015)}\r
[data-csh-bar] i{width:9px;height:9px;border-radius:50%;background:rgba(18,18,16,0.18)}\r
[data-csh-nav] b{margin-right:auto;font-weight:700;letter-spacing:-0.02em}\r
[data-csh-nav] span{width:34px;height:6px;border-radius:3px;background:rgba(18,18,16,0.14)}\r
[data-csh-hero] span{height:14px;border-radius:4px;background:var(--cg-ink, #121210)}\r
[data-csh-hero] span:nth-child(1){width:78%}\r
[data-csh-hero] span:nth-child(2){width:56%}\r
[data-csh-hero] span:nth-child(3){width:64%;height:7px;margin-top:4px;background:rgba(18,18,16,0.16)}\r
[data-csh-hero] em{width:88px;height:24px;margin-top:6px;border-radius:999px;background:var(--c)}\r
[data-csh-tiles] span{aspect-ratio:4 / 3;border-radius:8px;background:var(--c);opacity:0.35}\r
[data-csh-tiles] span:nth-child(2){opacity:0.6}\r
@container (min-width:760px){[data-csh-head]{grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);align-items:end}[data-csh-card]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);min-height:420px}[data-case-showcase][data-stack] [data-csh-card]{position:sticky;top:calc(24px + var(--i) * 14px)}[data-csh-visual]{min-height:0}}\r
@media (prefers-reduced-motion:reduce){[data-csh-browser],[data-csh-image],[data-csh-read-arrow]{transition:none}}\`;\r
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
 * width. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
    <article\r
      ref={ref}\r
      data-csh-card=""\r
      className="grid gap-[clamp(24px,4cqi,48px)] p-[clamp(20px,3.4cqi,40px)] [border:1px_solid_var(--csh-line)] rounded-[28px] bg-[var(--csh-card)]"\r
      data-seen={p > 0 || undefined}\r
      style={{ '--i': i, '--c': c.color ?? '#D98E6E' } as CSSProperties}\r
    >\r
      <div className="flex flex-col gap-[18px] min-w-[0]">\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex items-center justify-between gap-[12px] font-mono [font-size:12px] tracking-[0.1em] uppercase text-[color:var(--csh-muted)]">\r
          <span>\r
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}\r
          </span>\r
          <span data-csh-client="" className="inline-flex items-center gap-[8px] text-[color:var(--csh-fg)]">\r
            {c.client}\r
          </span>\r
        </div>\r
        <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(1.6rem,3.4cqi,2.4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{c.title}</h3>\r
        {c.summary && <p className="m-0 text-[color:var(--csh-muted)] [font-size:16px] leading-[1.55]">{c.summary}</p>}\r
        {c.tags && c.tags.length > 0 && (\r
          <ul className="flex flex-wrap gap-[8px] m-0 p-0 list-none">\r
            {c.tags.map((t) => (\r
              <li key={t} className="p-[6px_12px] [border:1px_solid_var(--csh-line)] rounded-full [font-size:13px]">\r
                {t}\r
              </li>\r
            ))}\r
          </ul>\r
        )}\r
        {c.results && c.results.length > 0 && (\r
          <dl className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[16px] m-[6px_0_0] pt-[18px] [border-top:1px_solid_var(--csh-line)]">\r
            {c.results.map((r, k) => (\r
              <div key={k} className="flex flex-col-reverse justify-end gap-[6px]">\r
                <dt className="text-[color:var(--csh-muted)] [font-size:14px] leading-[1.4]">{r.label}</dt>\r
                <dd className="m-0 [font-size:clamp(2rem,4.6cqi,3.2rem)] font-semibold tabular-nums leading-none tracking-[-0.05em] whitespace-nowrap">\r
                  <span className="absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{format(r, r.value)}</span>\r
                  <span aria-hidden="true">{format(r, r.value * p)}</span>\r
                </dd>\r
              </div>\r
            ))}\r
          </dl>\r
        )}\r
        {c.href && (\r
          <a\r
            className="inline-flex self-start items-center gap-[10px] mt-[auto] pt-[6px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--csh-fg)_68%,var(--csh-accent)))] [font-size:15px] font-semibold no-underline"\r
            href={c.href}\r
          >\r
            {readLabel}\r
            <span data-csh-read-arrow="" className="[transition:transform_0.25s]" aria-hidden="true">\r
              →\r
            </span>\r
          </a>\r
        )}\r
      </div>\r
      <div\r
        data-csh-visual=""\r
        className="grid place-items-center min-h-[260px] p-[clamp(16px,3cqi,36px)] rounded-[20px] bg-[var(--c)] overflow-hidden"\r
        aria-hidden={!c.image || undefined}\r
      >\r
        {c.image ? (\r
          <img\r
            data-csh-image=""\r
            className="block w-full h-[auto] rounded-[12px] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"\r
            src={c.image}\r
            alt={\`\${c.client} website\`}\r
            loading="lazy"\r
          />\r
        ) : (\r
          <div\r
            data-csh-browser=""\r
            className="w-full max-w-[520px] rounded-[12px] bg-[#fbfaf7] text-[var(--cg-ink,#121210)] overflow-hidden [transform:translateY(24px)_rotate(-1.5deg)] opacity-[0] [transition:transform_0.8s_cubic-bezier(0.2,0.8,0.2,1),opacity_0.6s]"\r
          >\r
            <div data-csh-bar="" className="flex items-center gap-[6px] p-[10px_12px] bg-[var(--cg-paper,#ece8df)]">\r
              <i />\r
              <i />\r
              <i />\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex-1 ml-[8px] p-[3px_10px] rounded-full bg-[#fbfaf7] font-mono [font-size:11px] [color:rgba(18,18,16,0.72)]">\r
                {c.url ?? c.client.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.com'}\r
              </span>\r
            </div>\r
            <div className="flex flex-col gap-[18px] p-[16px_18px_20px]">\r
              <div data-csh-nav="" className="flex items-center gap-[10px] [font-size:12px]">\r
                <b>{c.client}</b>\r
                <span />\r
                <span />\r
                <span />\r
              </div>\r
              <div data-csh-hero="" className="flex flex-col gap-[8px]">\r
                <span />\r
                <span />\r
                <span />\r
                <em />\r
              </div>\r
              <div data-csh-tiles="" className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[8px]">\r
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
    <section\r
      data-case-showcase=""\r
      className={\`[container-type:inline-size] bg-[var(--csh-bg)] text-[color:var(--csh-fg)] \${className}\`}\r
      data-theme={theme}\r
      data-stack={stack || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--csh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header data-csh-head="" className="grid gap-[20px] mb-[clamp(36px,5cqi,64px)]">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--csh-muted)]">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[13em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          </div>\r
          <div className="flex flex-col items-start gap-[18px]">\r
            {text && <p className="max-w-[26em] m-0 text-[color:var(--csh-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
            {allLabel && (\r
              <a\r
                data-csh-all=""\r
                className="inline-flex items-center gap-[8px] p-[10px_18px] [border:1px_solid_var(--csh-line)] rounded-full text-inherit [font-size:14px] font-medium no-underline [transition:background-color_0.2s,border-color_0.2s]"\r
                href={allHref}\r
              >\r
                {allLabel}\r
                <span aria-hidden="true">↗</span>\r
              </a>\r
            )}\r
          </div>\r
        </header>\r
        <div className="grid gap-[clamp(20px,3cqi,32px)]">\r
          {cases.map((c, i) => (\r
            <Card key={i} c={c} i={i} total={cases.length} readLabel={readLabel} />\r
          ))}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};