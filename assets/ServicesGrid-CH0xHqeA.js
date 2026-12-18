var e=`import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';\r
import './ServicesGrid.css';\r
\r
export interface Service {\r
  title: string;\r
  text?: string;\r
  /** One of: home, kitchen, bath, roof, bolt, paint, tooth, sparkle, shield, smile, scale, briefcase, family, house, document, hammer, ruler, leaf, heart, calendar. */\r
  icon?: string;\r
  /** Short price line, such as $4,800. Shown after the "from" word. */\r
  price?: string;\r
  /** Small text beside the price, such as 2 to 3 weeks. */\r
  duration?: string;\r
  /** Up to three short points with a tick. */\r
  includes?: string[];\r
  /** Small badge in the corner, such as Most booked. */\r
  tag?: string;\r
  /** Group name for the filter pills. */\r
  category?: string;\r
  /** Fills the card with the accent colour. */\r
  featured?: boolean;\r
  href?: string;\r
}\r
\r
/**\r
 * ServicesGrid — a services section. Each service is a card with an icon,\r
 * a short text, what is included and a "from" price. A soft light follows\r
 * the pointer across the cards, the arrow turns to face you, and the cards\r
 * rise in one by one as the section scrolls into view. Give services a\r
 * category and filter pills appear. One card can be featured in the accent\r
 * colour. Sizes itself to its own width. Dark or light theme, flat colours.\r
 * Zero dependencies.\r
 */\r
export interface ServicesGridProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The services: { title, text?, icon?, price?, duration?, includes?, tag?, category?, featured?, href? }. */\r
  services?: Service[];\r
  /** Word before each price. */\r
  priceLabel?: string;\r
  /** Label of the first filter pill. Shown only when services have categories. */\r
  allLabel?: string;\r
  /** Link beside the heading. Empty hides it. */\r
  linkLabel?: string;\r
  linkHref?: string;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the featured card, ticks and arrows. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const ICONS: Record<string, string> = {\r
  home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5 M10 20v-6h4v6',\r
  kitchen: 'M5 3h14v18H5z M5 10h14 M9 6.5h2 M9 13.5v3',\r
  bath: 'M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M6 12V6a2 2 0 0 1 4 0 M7 19l-1 2 M17 19l1 2',\r
  roof: 'M2 13L12 5l10 8 M5 11v9h14v-9 M15 7V4h3v5.5',\r
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',\r
  paint: 'M4 4h13v5H4z M17 6.5h3V12h-8.5v3 M10 15h3v6h-3z',\r
  tooth: 'M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 6 2.5 6s1.5-4 2.5-6c.5-1 1.5-1 2 0 1 2 1 6 2.5 6s2.1-3.5 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z',\r
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',\r
  shield: 'M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z M8.5 12l2.5 2.5 4.5-5',\r
  smile: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M8 14c1 1.6 2.4 2.4 4 2.4s3-.8 4-2.4 M9 9.5v.5 M15 9.5v.5',\r
  scale: 'M12 3v18 M8 21h8 M5 7h14 M5 7l-3 7a3.5 3.5 0 0 0 6 0z M19 7l-3 7a3.5 3.5 0 0 0 6 0z',\r
  briefcase: 'M3 7h18v13H3z M8 7V4h8v3 M3 12.5h18',\r
  family: 'M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M16 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M3 21v-6a5 5 0 0 1 10 0 M11 21v-5a5 5 0 0 1 10 0v5',\r
  house: 'M3 21h18 M5 21V10l7-5 7 5v11 M9 21v-5h6v5 M9 11.5h.01 M15 11.5h.01',\r
  document: 'M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6',\r
  hammer: 'M14 4l6 6-2 2-6-6z M13 7L4 16l3 3 9-9 M17 4l2-1',\r
  ruler: 'M3 17L17 3l4 4L7 21z M7 13l2 2 M10 10l2 2 M13 7l2 2',\r
  leaf: 'M5 19c0-8 5-14 15-15-1 10-7 15-15 15z M5 19c3-4 6-7 10-9',\r
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',\r
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',\r
};\r
\r
export default function ServicesGrid({\r
  eyebrow = 'Services',\r
  title = 'Everything your home needs, under one roof.',\r
  text = 'One team from the first drawing to the last coat of paint. Fixed quotes, a named site lead and a five year guarantee on all our work.',\r
  services = [\r
    {\r
      title: 'Kitchens',\r
      text: 'Full kitchen refits, from layout and plumbing to worktops and lighting.',\r
      icon: 'kitchen',\r
      price: '$14,500',\r
      duration: '3 to 5 weeks',\r
      includes: ['Free 3D design', 'Appliances fitted', 'All trades included'],\r
      tag: 'Most booked',\r
      category: 'Rooms',\r
      featured: true,\r
    },\r
    {\r
      title: 'Bathrooms',\r
      text: 'Walk-in showers, wet rooms and full bathroom makeovers.',\r
      icon: 'bath',\r
      price: '$8,200',\r
      duration: '2 to 3 weeks',\r
      includes: ['Tiling and plumbing', 'Underfloor heating'],\r
      category: 'Rooms',\r
    },\r
    {\r
      title: 'Extensions',\r
      text: 'Single and double storey extensions, with plans and permits handled.',\r
      icon: 'home',\r
      price: '$62,000',\r
      duration: '12 to 16 weeks',\r
      includes: ['Architect drawings', 'Planning support'],\r
      category: 'Building',\r
    },\r
    {\r
      title: 'Roofing',\r
      text: 'Repairs, new roofs, skylights and gutters, with drone surveys.',\r
      icon: 'roof',\r
      price: '$950',\r
      duration: '1 to 5 days',\r
      includes: ['Free roof survey', '10 year roof warranty'],\r
      category: 'Building',\r
    },\r
    {\r
      title: 'Electrical',\r
      text: 'Rewires, lighting design, EV chargers and safety checks.',\r
      icon: 'bolt',\r
      price: '$320',\r
      duration: 'Same week',\r
      includes: ['Certified electricians', 'Safety certificate'],\r
      category: 'Trades',\r
    },\r
    {\r
      title: 'Decorating',\r
      text: 'Interior and exterior painting, plastering and wallpaper.',\r
      icon: 'paint',\r
      price: '$1,400',\r
      duration: '3 to 7 days',\r
      includes: ['Furniture covered', 'Clean-up every day'],\r
      category: 'Trades',\r
    },\r
  ],\r
  priceLabel = 'From',\r
  allLabel = 'All',\r
  linkLabel = 'Get a free quote',\r
  linkHref = '#',\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#FFBB58',\r
  className = '',\r
}: ServicesGridProps) {\r
  const ref = useRef<HTMLElement>(null);\r
  const [shown, setShown] = useState(false);\r
  const [filter, setFilter] = useState(allLabel);\r
  const [round, setRound] = useState(0); // replays the rise after a filter change\r
  const cats = Array.from(new Set(services.map((s) => s.category).filter((c): c is string => !!c)));\r
  const list = services.filter((s) => filter === allLabel || s.category === filter);\r
\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el) return;\r
    if (!('IntersectionObserver' in window)) {\r
      const frame = requestAnimationFrame(() => setShown(true));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (e!.isIntersecting) {\r
          setShown(true);\r
          io.disconnect();\r
        }\r
      },\r
      { threshold: 0.12 },\r
    );\r
    io.observe(el);\r
    return () => io.disconnect();\r
  }, []);\r
\r
  const pick = (c: string) => {\r
    if (c === filter) return;\r
    setFilter(c);\r
    setRound((r) => r + 1);\r
  };\r
\r
  // the light follows the pointer inside each card\r
  const move = (e: PointerEvent<HTMLAnchorElement>) => {\r
    const r = e.currentTarget.getBoundingClientRect();\r
    e.currentTarget.style.setProperty('--sg-x', \`\${e.clientX - r.left}px\`);\r
    e.currentTarget.style.setProperty('--sg-y', \`\${e.clientY - r.top}px\`);\r
  };\r
\r
  return (\r
    <section ref={ref} className={\`services-grid \${className}\`} data-theme={theme} data-in={shown || undefined} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--sg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="services-grid__inner">\r
        <header className="services-grid__head">\r
          <div className="services-grid__copy">\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="services-grid__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="services-grid__title">{title}</h2>\r
            {text && <p className="services-grid__text">{text}</p>}\r
          </div>\r
          {linkLabel && (\r
            <a className="services-grid__cta" href={linkHref}>\r
              {linkLabel}\r
              <span aria-hidden="true">→</span>\r
            </a>\r
          )}\r
        </header>\r
\r
        {cats.length > 1 && (\r
          <div className="services-grid__filters" role="group" aria-label="Filter services">\r
            {[allLabel, ...cats].map((c) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={c} type="button" className="services-grid__filter" aria-pressed={filter === c} onClick={() => pick(c)}>\r
                {c}\r
              </button>\r
            ))}\r
          </div>\r
        )}\r
\r
        <div className="services-grid__grid" key={round}>\r
          {list.map((s, i) => (\r
            <a\r
              key={s.title}\r
              className="services-grid__card"\r
              href={s.href || '#'}\r
              data-featured={s.featured || undefined}\r
              onPointerMove={move}\r
              style={{ '--sg-i': i } as CSSProperties}\r
            >\r
              <span className="services-grid__glow" aria-hidden="true" />\r
              <div className="services-grid__top">\r
                <span className="services-grid__badge" aria-hidden="true">\r
                  <svg className="services-grid__icon" viewBox="0 0 24 24">\r
                    <path d={ICONS[s.icon || ''] || ICONS['sparkle']} />\r
                  </svg>\r
                </span>\r
                {s.tag && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="services-grid__tag">{s.tag}</span>}\r
              </div>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="services-grid__name">{s.title}</h3>\r
              {s.text && <p className="services-grid__desc">{s.text}</p>}\r
              {s.includes && s.includes.length > 0 && (\r
                <ul className="services-grid__includes">\r
                  {s.includes.slice(0, 3).map((x) => (\r
                    <li key={x} className="services-grid__include">\r
                      <svg className="services-grid__tick" viewBox="0 0 24 24" aria-hidden="true">\r
                        <path d="M5 12.5l4.5 4.5L19 7" />\r
                      </svg>\r
                      {x}\r
                    </li>\r
                  ))}\r
                </ul>\r
              )}\r
              <div className="services-grid__foot">\r
                <div className="services-grid__meta">\r
                  {s.price && (\r
                    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="services-grid__price">\r
                      <span className="services-grid__from">{priceLabel}</span>\r
                      {s.price}\r
                    </span>\r
                  )}\r
                  {s.duration && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="services-grid__duration">{s.duration}</span>}\r
                </div>\r
                <span className="services-grid__arrow" aria-hidden="true">\r
                  <svg className="services-grid__arrow-icon" viewBox="0 0 24 24">\r
                    <path d="M7 17L17 7 M9 7h8v8" />\r
                  </svg>\r
                </span>\r
              </div>\r
            </a>\r
          ))}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};