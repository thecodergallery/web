var e=`import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='case-study-showcase'] {
  --m-a: var(--csh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='case-study-showcase'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-case-showcase]{--csh-bg:var(--cg-bg, #0b0b0c);--csh-fg:var(--cg-fg, #f4f4f5);--csh-muted:var(--cg-muted, #a3a3ab);--csh-line:var(--cg-border, #2f2f35);--csh-card:var(--cg-card, #232328)}
[data-case-showcase][data-theme='light']{--csh-bg:var(--cg-bg, #f0f0ef);--csh-fg:var(--cg-fg, #101011);--csh-muted:var(--cg-muted, #57575c);--csh-line:var(--cg-border, #d2d2d1);--csh-card:var(--cg-card, #ffffff)}
[data-csh-all]:hover{border-color:var(--csh-accent);background:var(--csh-accent);color: var(--cg-on-accent, oklch(from var(--csh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-csh-client]::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--c)}
[data-csh-card]:hover [data-csh-read-arrow]{transform:translateX(6px)}
[data-csh-card][data-seen] [data-csh-browser]{transform:none;opacity:1}
[data-csh-card]:hover [data-csh-browser],[data-csh-card]:hover [data-csh-image]{transform:translateY(-6px) scale(1.015)}
[data-csh-bar] i{width:9px;height:9px;border-radius:50%;background:rgba(16,16,17,0.18)}
[data-csh-nav] b{margin-right:auto;font-weight:700;letter-spacing:-0.02em}
[data-csh-nav] span{width:34px;height:6px;border-radius:3px;background:rgba(16,16,17,0.14)}
[data-csh-hero] span{height:14px;border-radius:6px;background:var(--cg-ink, #101011)}
[data-csh-hero] span:nth-child(1){width:78%}
[data-csh-hero] span:nth-child(2){width:56%}
[data-csh-hero] span:nth-child(3){width:64%;height:7px;margin-top:4px;background:rgba(16,16,17,0.16)}
[data-csh-hero] em{width:88px;height:24px;margin-top:6px;border-radius:10px;background:var(--c)}
[data-csh-tiles] span{aspect-ratio:4 / 3;border-radius:10px;background:var(--c);opacity:0.35}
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
  /** What the picture shows, for screen readers. */
  imageAlt?: string;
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
  /** Anchor for links such as #pricing. */
  id?: string;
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
    <article data-m="slab"
      ref={ref}
      data-csh-card=""
      className="grid gap-[clamp(24px,4cqi,48px)] p-[clamp(20px,3.4cqi,40px)] [border:1px_solid_var(--csh-line)] rounded-[16px] bg-[var(--csh-card)]"
      data-seen={p > 0 || undefined}
      style={{ '--i': i, '--c': c.color ?? '#c9c9cc' } as CSSProperties}
    >
      <div className="flex flex-col gap-[18px] min-w-[0]">
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex items-center justify-between gap-[12px] [font-size:13px] text-[color:var(--csh-muted)]">
          <span>
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span data-csh-client="" className="inline-flex items-center gap-[8px] text-[color:var(--csh-fg)]">
            {c.client}
          </span>
        </div>
        <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 [font-size:clamp(1.6rem,3.4cqi,2.4rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{c.title}</h3>
        {c.summary && <p className="m-0 text-[color:var(--csh-muted)] [font-size:16px] leading-[1.55]">{c.summary}</p>}
        {c.tags && c.tags.length > 0 && (
          <ul className="flex flex-wrap gap-[8px] m-0 p-0 list-none">
            {c.tags.map((t) => (
              <li data-m="cap" key={t} className="p-[6px_12px] [border:1px_solid_var(--csh-line)] rounded-[10px] [font-size:13px]">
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
                <dd className="m-0 [font-size:clamp(1.75rem,3.4cqi,2.6rem)] font-semibold tabular-nums leading-none tracking-[-0.05em] whitespace-nowrap"><MechDrum text={format(r, r.value)} /></dd>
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
        className="grid place-items-center min-h-[260px] p-[clamp(16px,3cqi,36px)] rounded-[16px] bg-[var(--c)] overflow-hidden"
        aria-hidden={!c.image || undefined}
      >
        {c.image ? (
          <img
            data-csh-image=""
            className="block w-full h-[auto] rounded-[10px] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
            src={c.image}
            alt={c.imageAlt ?? \`\${c.client}: \${c.title}\`}
            loading="lazy"
          />
        ) : (
          <div
            data-csh-browser=""
            className="w-full max-w-[520px] rounded-[10px] bg-[#fbfaf7] text-[var(--cg-ink,#101011)] overflow-hidden [transform:translateY(24px)_rotate(-1.5deg)] opacity-[0] [transition:transform_0.8s_cubic-bezier(0.2,0.8,0.2,1),opacity_0.6s]"
          >
            <div data-csh-bar="" className="flex items-center gap-[6px] p-[10px_12px] bg-[var(--cg-paper,#f4f4f5)]">
              <i />
              <i />
              <i />
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex-1 ml-[8px] p-[3px_10px] rounded-[10px] bg-[#fbfaf7] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:13px] [color:rgba(16,16,17,0.72)]">
                {c.url ?? c.client.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.com'}
              </span>
            </div>
            <div className="flex flex-col gap-[18px] p-[16px_18px_20px]">
              <div data-csh-nav="" className="flex items-center gap-[10px] [font-size:13px]">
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
      color: '#b7b7bd',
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
      color: '#e4e4e2',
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
      color: '#c9c9cc',
      href: '#',
    },
  ],
  readLabel = 'Read the case study',
  allLabel = 'All work',
  allHref = '#',
  stack = true,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
}: CaseStudyShowcaseProps) {
  const listRef = useRef<HTMLDivElement>(null);
  // A card taller than the screen must not stick, or its lower part would never show.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !stack) return;
    const cards = Array.from(list.children) as HTMLElement[];
    const fit = () => cards.forEach((card, i) => (card.style.position = card.offsetHeight + 48 + i * 14 > window.innerHeight ? 'relative' : ''));
    fit();
    const ro = new ResizeObserver(fit);
    cards.forEach((card) => ro.observe(card));
    window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
      cards.forEach((card) => (card.style.position = ''));
    };
  }, [stack, cases.length]);
  // Keyboard focus inside a covered card brings that card back into view.
  const uncover = (e: FocusEvent<HTMLDivElement>) => {
    const list = listRef.current;
    const at = e.target.getBoundingClientRect();
    const hit = document.elementFromPoint(at.left + at.width / 2, at.top + at.height / 2);
    if (!list || !e.target.matches(':focus-visible') || !hit || e.target.contains(hit) || hit.contains(e.target)) return;
    const cards = Array.from(list.children) as HTMLElement[];
    const i = cards.findIndex((card) => card.contains(e.target));
    if (i < 0) return;
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    const before = cards.slice(0, i).reduce((sum, card) => sum + card.offsetHeight + gap, 0);
    window.scrollBy({ top: list.getBoundingClientRect().top + before - 24 - i * 14, behavior: 'instant' });
  };
  return (
    <section id={id} data-mech="case-study-showcase"
      data-case-showcase=""
      className={\`[container-type:inline-size] bg-[var(--csh-bg)] text-[color:var(--csh-fg)] \${className}\`}
      data-theme={theme}
      data-stack={stack || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--csh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header data-csh-head="" className="grid gap-[20px] mb-[clamp(36px,5cqi,64px)]">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--csh-muted)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="max-w-[13em] m-[18px_0_0] [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          </div>
          <div className="flex flex-col items-start gap-[18px]">
            {text && <p data-m="pill" className="max-w-[26em] m-0 text-[color:var(--csh-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
            {allLabel && (
              <a data-m="plain"
                data-csh-all=""
                className="inline-flex items-center gap-[8px] p-[10px_18px] [border:1px_solid_var(--csh-line)] rounded-[10px] text-inherit [font-size:14px] font-medium no-underline [transition:background-color_0.2s,border-color_0.2s]"
                href={allHref}
              >
                {allLabel}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </header>
        <div ref={listRef} onFocus={uncover} className="grid gap-[clamp(20px,3cqi,32px)]">
          {cases.map((c, i) => (
            <Card key={i} c={c} i={i} total={cases.length} readLabel={readLabel} />
          ))}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};