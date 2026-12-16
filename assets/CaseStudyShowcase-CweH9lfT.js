var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-case-showcase]{--csh-bg:var(--cg-bg, #131514);--csh-fg:var(--cg-fg, #f4f8f6);--csh-muted:var(--cg-muted, rgba(236,232,223,0.62));--csh-line:var(--cg-border, rgba(236,232,223,0.14));--csh-card:var(--cg-card, #1b1b18)}
[data-case-showcase][data-theme='light']{--csh-bg:var(--cg-bg, #f4f1ea);--csh-fg:var(--cg-fg, #121210);--csh-muted:var(--cg-muted, rgba(18,18,16,0.62));--csh-line:var(--cg-border, rgba(18,18,16,0.12));--csh-card:var(--cg-card, #ffffff)}
[data-csh-all]:hover{border-color:var(--csh-accent);background:var(--csh-accent);color:var(--cg-ink, #121210)}
[data-csh-client]::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--c)}
[data-csh-card]:hover [data-csh-read-arrow]{transform:translateX(6px)}
[data-csh-card][data-seen] [data-csh-browser]{transform:none;opacity:1}
[data-csh-card]:hover [data-csh-browser],[data-csh-card]:hover [data-csh-image]{transform:translateY(-6px) scale(1.015)}
[data-csh-bar] i{width:9px;height:9px;border-radius:50%;background:rgba(18,18,16,0.18)}
[data-csh-nav] b{margin-right:auto;font-weight:700;letter-spacing:-0.02em}
[data-csh-nav] span{width:34px;height:6px;border-radius:3px;background:rgba(18,18,16,0.14)}
[data-csh-hero] span{height:14px;border-radius:4px;background:var(--cg-ink, #121210)}
[data-csh-hero] span:nth-child(1){width:78%}
[data-csh-hero] span:nth-child(2){width:56%}
[data-csh-hero] span:nth-child(3){width:64%;height:7px;margin-top:4px;background:rgba(18,18,16,0.16)}
[data-csh-hero] em{width:88px;height:24px;margin-top:6px;border-radius:999px;background:var(--c)}
[data-csh-tiles] span{aspect-ratio:4 / 3;border-radius:8px;background:var(--c);opacity:0.35}
[data-csh-tiles] span:nth-child(2){opacity:0.6}
@container (min-width:760px){[data-csh-head]{grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);align-items:end}[data-csh-card]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);min-height:420px}[data-case-showcase][data-stack] [data-csh-card]{position:sticky;top:calc(24px + var(--i) * 14px)}[data-csh-visual]{min-height:0}}
@media (prefers-reduced-motion:reduce){[data-csh-browser],[data-csh-image],[data-csh-read-arrow]{transition:none}}\`;

export interface CaseResult {
  /** The number to count up to. */
  value: number;
  /** What the number means. */
  label: string;
  prefix?: string;
  suffix?: string;
  /** Digits after the decimal point. */
  decimals?: number;
}

export interface CaseStudy {
  client: string;
  title: string;
  summary?: string;
  /** Short labels such as the services or the industry. */
  tags?: string[];
  /** Two or three figures that count up when the card comes into view. */
  results?: CaseResult[];
  /** Screenshot of the finished site. Without it the card draws a browser with a page in \`color\`. */
  image?: string;
  /** Flat colour behind the screenshot. */
  color?: string;
  /** Address shown in the drawn browser bar. */
  url?: string;
  href?: string;
}

/**
 * CaseStudyShowcase — a work section for agencies and studios. Big project
 * cards with the client, the services, a screenshot and the results as large
 * figures that count up when each card comes into view. On wide screens the
 * cards stack on top of each other as you scroll. Sizes itself to its own
 * width. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface CaseStudyShowcaseProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The projects: { client, title, summary?, tags?, results?, image?, color?, url?, href? }. */
  cases?: CaseStudy[];
  /** Label of the link to read a case study. */
  readLabel?: string;
  /** Link beside the heading to all your work. Empty hides it. */
  allLabel?: string;
  allHref?: string;
  /** Stack the cards as you scroll, on wide screens. */
  stack?: boolean;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for links and highlights. */
  accent?: string;
  className?: string;
}

const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const format = (r: CaseResult, v: number) =>
  \`\${r.prefix ?? ''}\${v.toLocaleString('en-US', { minimumFractionDigits: r.decimals ?? 0, maximumFractionDigits: r.decimals ?? 0 })}\${r.suffix ?? ''}\`;

function Card({ c, i, total, readLabel }: { c: CaseStudy; i: number; total: number; readLabel: string }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setP(1));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e!.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - t0) / 1600));
          setP(ease(t));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <article
      ref={ref}
      data-csh-card=""
      className="grid gap-[clamp(24px,4cqi,48px)] p-[clamp(20px,3.4cqi,40px)] [border:1px_solid_var(--csh-line)] rounded-[28px] bg-[var(--csh-card)]"
      data-seen={p > 0 || undefined}
      style={{ '--i': i, '--c': c.color ?? '#D98E6E' } as CSSProperties}
    >
      <div className="flex flex-col gap-[18px] min-w-[0]">
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex items-center justify-between gap-[12px] font-mono [font-size:12px] tracking-[0.1em] uppercase text-[color:var(--csh-muted)]">
          <span>
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span data-csh-client="" className="inline-flex items-center gap-[8px] text-[color:var(--csh-fg)]">
            {c.client}
          </span>
        </div>
        <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(1.6rem,3.4cqi,2.4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{c.title}</h3>
        {c.summary && <p className="m-0 text-[color:var(--csh-muted)] [font-size:16px] leading-[1.55]">{c.summary}</p>}
        {c.tags && c.tags.length > 0 && (
          <ul className="flex flex-wrap gap-[8px] m-0 p-0 list-none">
            {c.tags.map((t) => (
              <li key={t} className="p-[6px_12px] [border:1px_solid_var(--csh-line)] rounded-full [font-size:13px]">
                {t}
              </li>
            ))}
          </ul>
        )}
        {c.results && c.results.length > 0 && (
          <dl className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[16px] m-[6px_0_0] pt-[18px] [border-top:1px_solid_var(--csh-line)]">
            {c.results.map((r, k) => (
              <div key={k} className="flex flex-col-reverse justify-end gap-[6px]">
                <dt className="text-[color:var(--csh-muted)] [font-size:14px] leading-[1.4]">{r.label}</dt>
                <dd className="m-0 [font-size:clamp(2rem,4.6cqi,3.2rem)] font-semibold tabular-nums leading-none tracking-[-0.05em] whitespace-nowrap">
                  <span className="absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap">{format(r, r.value)}</span>
                  <span aria-hidden="true">{format(r, r.value * p)}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {c.href && (
          <a
            className="inline-flex self-start items-center gap-[10px] mt-[auto] pt-[6px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--csh-fg)_68%,var(--csh-accent)))] [font-size:15px] font-semibold no-underline"
            href={c.href}
          >
            {readLabel}
            <span data-csh-read-arrow="" className="[transition:transform_0.25s]" aria-hidden="true">
              →
            </span>
          </a>
        )}
      </div>
      <div
        data-csh-visual=""
        className="grid place-items-center min-h-[260px] p-[clamp(16px,3cqi,36px)] rounded-[20px] bg-[var(--c)] overflow-hidden"
        aria-hidden={!c.image || undefined}
      >
        {c.image ? (
          <img
            data-csh-image=""
            className="block w-full h-[auto] rounded-[12px] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
            src={c.image}
            alt={\`\${c.client} website\`}
            loading="lazy"
          />
        ) : (
          <div
            data-csh-browser=""
            className="w-full max-w-[520px] rounded-[12px] bg-[#fbfaf7] text-[var(--cg-ink,#121210)] overflow-hidden [transform:translateY(24px)_rotate(-1.5deg)] opacity-[0] [transition:transform_0.8s_cubic-bezier(0.2,0.8,0.2,1),opacity_0.6s]"
          >
            <div data-csh-bar="" className="flex items-center gap-[6px] p-[10px_12px] bg-[var(--cg-paper,#ece8df)]">
              <i />
              <i />
              <i />
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex-1 ml-[8px] p-[3px_10px] rounded-full bg-[#fbfaf7] font-mono [font-size:11px] [color:rgba(18,18,16,0.72)]">
                {c.url ?? c.client.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.com'}
              </span>
            </div>
            <div className="flex flex-col gap-[18px] p-[16px_18px_20px]">
              <div data-csh-nav="" className="flex items-center gap-[10px] [font-size:12px]">
                <b>{c.client}</b>
                <span />
                <span />
                <span />
              </div>
              <div data-csh-hero="" className="flex flex-col gap-[8px]">
                <span />
                <span />
                <span />
                <em />
              </div>
              <div data-csh-tiles="" className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[8px]">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function CaseStudyShowcase({
  eyebrow = 'Selected work',
  title = 'Work that moved the numbers.',
  text = 'Three recent redesigns, and what changed for the businesses behind them.',
  cases = [
    {
      client: 'Harbour Dental',
      title: 'A calmer site that books itself.',
      summary: 'We rebuilt a dated clinic site around one job: getting new patients to book online without picking up the phone.',
      tags: ['Web design', 'Booking flow', 'SEO'],
      results: [
        { value: 212, suffix: '%', label: 'More online bookings' },
        { value: 1.4, decimals: 1, suffix: 's', label: 'Page load, down from 6.8s' },
      ],
      color: '#9BB8B0',
      href: '#',
    },
    {
      client: 'Cedar & Stone',
      title: 'A builder that finally looks the part.',
      summary: 'Project galleries, clear pricing ranges and a quote form that asks the right questions up front.',
      tags: ['Brand refresh', 'Web design', 'Copy'],
      results: [
        { value: 3.1, decimals: 1, suffix: 'x', label: 'Quote requests' },
        { value: 48, suffix: '%', label: 'Fewer calls about pricing' },
      ],
      color: '#D9C27A',
      href: '#',
    },
    {
      client: 'Olive Table',
      title: 'Menus, tables and gift cards in one place.',
      summary: 'A restaurant site people use on their phones: today’s menu, a table in two taps and gift cards that sell themselves.',
      tags: ['Web design', 'Reservations', 'E-commerce'],
      results: [
        { value: 64, suffix: '%', label: 'Bookings from phones' },
        { value: 18, prefix: '$', suffix: 'K', label: 'Gift cards in the first month' },
      ],
      color: '#D98E6E',
      href: '#',
    },
  ],
  readLabel = 'Read the case study',
  allLabel = 'All work',
  allHref = '#',
  stack = true,
  theme = 'dark', // 'dark' | 'light'
  accent = '#D7FF7A',
  className = '',
}: CaseStudyShowcaseProps) {
  return (
    <section
      data-case-showcase=""
      className={\`[container-type:inline-size] bg-[var(--csh-bg)] text-[color:var(--csh-fg)] \${className}\`}
      data-theme={theme}
      data-stack={stack || undefined}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--csh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header data-csh-head="" className="grid gap-[20px] mb-[clamp(36px,5cqi,64px)]">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--csh-muted)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[13em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          </div>
          <div className="flex flex-col items-start gap-[18px]">
            {text && <p className="max-w-[26em] m-0 text-[color:var(--csh-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
            {allLabel && (
              <a
                data-csh-all=""
                className="inline-flex items-center gap-[8px] p-[10px_18px] [border:1px_solid_var(--csh-line)] rounded-full text-inherit [font-size:14px] font-medium no-underline [transition:background-color_0.2s,border-color_0.2s]"
                href={allHref}
              >
                {allLabel}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </header>
        <div className="grid gap-[clamp(20px,3cqi,32px)]">
          {cases.map((c, i) => (
            <Card key={i} c={c} i={i} total={cases.length} readLabel={readLabel} />
          ))}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};