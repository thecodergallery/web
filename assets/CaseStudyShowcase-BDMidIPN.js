var e=`import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from 'react';
import './CaseStudyShowcase.css';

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
 * width. Dark or light theme, flat colours. Zero dependencies.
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
    <article data-m="slab" ref={ref} className="case-showcase__card" data-seen={p > 0 || undefined} style={{ '--i': i, '--c': c.color ?? '#c9c9cc' } as CSSProperties}>
      <div className="case-showcase__info">
        <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="case-showcase__meta">
          <span className="case-showcase__count">
            {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="case-showcase__client">{c.client}</span>
        </div>
        <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="case-showcase__card-title">{c.title}</h3>
        {c.summary && <p className="case-showcase__summary">{c.summary}</p>}
        {c.tags && c.tags.length > 0 && (
          <ul className="case-showcase__tags">
            {c.tags.map((t) => (
              <li data-m="cap" key={t} className="case-showcase__tag">
                {t}
              </li>
            ))}
          </ul>
        )}
        {c.results && c.results.length > 0 && (
          <dl className="case-showcase__results">
            {c.results.map((r, k) => (
              <div key={k} className="case-showcase__result">
                <dt className="case-showcase__result-label">{r.label}</dt>
                <dd className="case-showcase__result-value"><MechDrum text={format(r, r.value)} /></dd>
              </div>
            ))}
          </dl>
        )}
        {c.href && (
          <a className="case-showcase__read" href={c.href}>
            {readLabel}
            <span className="case-showcase__read-arrow" aria-hidden="true">
              →
            </span>
          </a>
        )}
      </div>
      <div className="case-showcase__visual" aria-hidden={!c.image || undefined}>
        {c.image ? (
          <img className="case-showcase__image" src={c.image} alt={c.imageAlt ?? \`\${c.client}: \${c.title}\`} loading="lazy" />
        ) : (
          <div className="case-showcase__browser">
            <div className="case-showcase__bar">
              <i />
              <i />
              <i />
              <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="case-showcase__url">{c.url ?? c.client.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.com'}</span>
            </div>
            <div className="case-showcase__page">
              <div className="case-showcase__nav">
                <b>{c.client}</b>
                <span />
                <span />
                <span />
              </div>
              <div className="case-showcase__hero">
                <span />
                <span />
                <span />
                <em />
              </div>
              <div className="case-showcase__tiles">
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
    <section id={id} data-mech="case-study-showcase" className={\`case-showcase \${className}\`} data-theme={theme} data-stack={stack || undefined} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--csh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="case-showcase__inner">
        <header className="case-showcase__head">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="case-showcase__eyebrow">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="case-showcase__title">{title}</h2>
          </div>
          <div className="case-showcase__aside">
            {text && <p data-m="pill" className="case-showcase__text">{text}</p>}
            {allLabel && (
              <a data-m="plain" className="case-showcase__all" href={allHref}>
                {allLabel}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </header>
        <div ref={listRef} onFocus={uncover} className="case-showcase__list">
          {cases.map((c, i) => (
            <Card key={i} c={c} i={i} total={cases.length} readLabel={readLabel} />
          ))}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};