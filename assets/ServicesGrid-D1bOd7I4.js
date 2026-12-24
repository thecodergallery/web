var e=`import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './ServicesGrid.css';

export interface Service {
  title: string;
  text?: string;
  /** One of: home, kitchen, bath, roof, bolt, paint, tooth, sparkle, shield, smile, scale, briefcase, family, house, document, hammer, ruler, leaf, heart, calendar. */
  icon?: string;
  /** Short price line, such as $4,800. Shown after the "from" word. */
  price?: string;
  /** Small text beside the price, such as 2 to 3 weeks. */
  duration?: string;
  /** Up to three short points with a tick. */
  includes?: string[];
  /** Small badge in the corner, such as Most booked. */
  tag?: string;
  /** Group name for the filter pills. */
  category?: string;
  /** Fills the card with the accent colour. */
  featured?: boolean;
  href?: string;
}

/**
 * ServicesGrid — a services section. Each service is a card with an icon,
 * a short text, what is included and a "from" price. A soft light follows
 * the pointer across the cards, the arrow turns to face you, and the cards
 * rise in one by one as the section scrolls into view. Give services a
 * category and filter pills appear. One card can be featured in the accent
 * colour. Sizes itself to its own width. Dark or light theme, flat colours.
 * Zero dependencies.
 */
export interface ServicesGridProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The services: { title, text?, icon?, price?, duration?, includes?, tag?, category?, featured?, href? }. */
  services?: Service[];
  /** Word before each price. */
  priceLabel?: string;
  /** Label of the first filter pill. Shown only when services have categories. */
  allLabel?: string;
  /** Link beside the heading. Empty hides it. */
  linkLabel?: string;
  linkHref?: string;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the featured card, ticks and arrows. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const ICONS: Record<string, string> = {
  home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5 M10 20v-6h4v6',
  kitchen: 'M5 3h14v18H5z M5 10h14 M9 6.5h2 M9 13.5v3',
  bath: 'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M6 12V6a2 2 0 0 1 4 0 M7 19l-1 2 M17 19l1 2',
  roof: 'M2 13L12 5l10 8 M5 11v9h14v-9 M15 7V4h3v5.5',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  paint: 'M4 4h13v5H4z M17 6.5h3V12h-8.5v3 M10 15h3v6h-3z',
  tooth: 'M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 6 2.5 6s1.5-4 2.5-6c.5-1 1.5-1 2 0 1 2 1 6 2.5 6s2.1-3.5 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  shield: 'M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z M8.5 12l2.5 2.5 4.5-5',
  smile: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4 M9 9.5v.5 M15 9.5v.5',
  scale: 'M12 3v18 M8 21h8 M5 7h14 M5 7l-3 7a3.5 3.5 0 0 0 6 0z M19 7l-3 7a3.5 3.5 0 0 0 6 0z',
  briefcase: 'M3 7h18v13H3z M8 7V4h8v3 M3 12.5h18',
  family: 'M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M16 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M3 21v-6a5 5 0 0 1 10 0 M11 21v-5a5 5 0 0 1 10 0v5',
  house: 'M3 21h18 M5 21V10l7-5 7 5v11 M9 21v-5h6v5 M9 11.5h.01 M15 11.5h.01',
  document: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6',
  hammer: 'M14 4l6 6-2 2-6-6z M13 7L4 16l3 3 9-9 M17 4l2-1',
  ruler: 'M3 17L17 3l4 4L7 21z M7 13l2 2 M10 10l2 2 M13 7l2 2',
  leaf: 'M5 19c0-8 5-14 15-15-1 10-7 15-15 15z M5 19c3-4 6-7 10-9',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
};

export default function ServicesGrid({
  eyebrow = 'Services',
  title = 'Everything your home needs, under one roof.',
  text = 'One team from the first drawing to the last coat of paint. Fixed quotes, a named site lead and a five year guarantee on all our work.',
  services = [
    {
      title: 'Kitchens',
      text: 'Full kitchen refits, from layout and plumbing to worktops and lighting.',
      icon: 'kitchen',
      price: '$14,500',
      duration: '3 to 5 weeks',
      includes: ['Free 3D design', 'Appliances fitted', 'All trades included'],
      tag: 'Most booked',
      category: 'Rooms',
      featured: true,
    },
    {
      title: 'Bathrooms',
      text: 'Walk-in showers, wet rooms and full bathroom makeovers.',
      icon: 'bath',
      price: '$8,200',
      duration: '2 to 3 weeks',
      includes: ['Tiling and plumbing', 'Underfloor heating'],
      category: 'Rooms',
    },
    {
      title: 'Extensions',
      text: 'Single and double storey extensions, with plans and permits handled.',
      icon: 'home',
      price: '$62,000',
      duration: '12 to 16 weeks',
      includes: ['Architect drawings', 'Planning support'],
      category: 'Building',
    },
    {
      title: 'Roofing',
      text: 'Repairs, new roofs, skylights and gutters, with drone surveys.',
      icon: 'roof',
      price: '$950',
      duration: '1 to 5 days',
      includes: ['Free roof survey', '10 year roof warranty'],
      category: 'Building',
    },
    {
      title: 'Electrical',
      text: 'Rewires, lighting design, EV chargers and safety checks.',
      icon: 'bolt',
      price: '$320',
      duration: 'Same week',
      includes: ['Certified electricians', 'Safety certificate'],
      category: 'Trades',
    },
    {
      title: 'Decorating',
      text: 'Interior and exterior painting, plastering and wallpaper.',
      icon: 'paint',
      price: '$1,400',
      duration: '3 to 7 days',
      includes: ['Furniture covered', 'Clean-up every day'],
      category: 'Trades',
    },
  ],
  priceLabel = 'From',
  allLabel = 'All',
  linkLabel = 'Get a free quote',
  linkHref = '#',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
}: ServicesGridProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [filter, setFilter] = useState(allLabel);
  const [round, setRound] = useState(0); // replays the rise after a filter change
  const cats = Array.from(new Set(services.map((s) => s.category).filter((c): c is string => !!c)));
  const list = services.filter((s) => filter === allLabel || s.category === filter);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e!.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (c: string) => {
    if (c === filter) return;
    setFilter(c);
    setRound((r) => r + 1);
  };

  // the light follows the pointer inside each card
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--sg-x', \`\${e.clientX - r.left}px\`);
    e.currentTarget.style.setProperty('--sg-y', \`\${e.clientY - r.top}px\`);
  };

  return (
    <section id={id} data-mech="services-grid" ref={ref} className={\`services-grid \${className}\`} data-theme={theme} data-in={shown || undefined} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--sg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="services-grid__inner">
        <header className="services-grid__head">
          <div className="services-grid__copy">
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="services-grid__eyebrow">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="services-grid__title">{title}</h2>
            {text && <p className="services-grid__text">{text}</p>}
          </div>
          {linkLabel && (
            <a data-m="key" className="services-grid__cta" href={linkHref}>
              {linkLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        {cats.length > 1 && (
          <div className="services-grid__filters" role="group" aria-label="Filter services">
            {[allLabel, ...cats].map((c) => (
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} key={c} type="button" className="services-grid__filter" aria-pressed={filter === c} onClick={() => pick(c)}>
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="services-grid__grid" key={round}>
          {list.map((s, i) => (
            <a data-m="slab"
              key={s.title}
              className="services-grid__card"
              href={s.href || '#'}
              data-featured={s.featured || undefined}
              onPointerMove={move}
              style={{ '--sg-i': i } as CSSProperties}
            >
              <span className="services-grid__glow" aria-hidden="true" />
              <div className="services-grid__top">
                <span data-m="tag" className="services-grid__badge" aria-hidden="true">
                  <svg className="services-grid__icon" viewBox="0 0 24 24">
                    <path d={ICONS[s.icon || ''] || ICONS['sparkle']} />
                  </svg>
                </span>
                {s.tag && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="services-grid__tag">{s.tag}</span>}
              </div>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="services-grid__name">{s.title}</h3>
              {s.text && <p className="services-grid__desc">{s.text}</p>}
              {s.includes && s.includes.length > 0 && (
                <ul className="services-grid__includes">
                  {s.includes.slice(0, 3).map((x) => (
                    <li key={x} className="services-grid__include">
                      <svg className="services-grid__tick" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {x}
                    </li>
                  ))}
                </ul>
              )}
              <div className="services-grid__foot">
                <div className="services-grid__meta">
                  {s.price && (
                    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="services-grid__price">
                      <span className="services-grid__from">{priceLabel}</span>
                      {s.price}
                    </span>
                  )}
                  {s.duration && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="services-grid__duration">{s.duration}</span>}
                </div>
                <span data-m="node" className="services-grid__arrow" aria-hidden="true">
                  <svg className="services-grid__arrow-icon" viewBox="0 0 24 24">
                    <path d="M7 17L17 7 M9 7h8v8" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};