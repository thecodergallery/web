var e=`import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='services-grid'] {
  --m-a: var(--sg-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='services-grid'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-services-grid]{--sg-bg:var(--cg-bg, #0b0b0c);--sg-fg:var(--cg-fg, #f4f4f5);--sg-muted:var(--cg-muted, #a3a3ab);--sg-line:var(--cg-border, #2f2f35);--sg-card:var(--cg-card, #232328);--sg-ink:var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-services-grid][data-theme='light']{--sg-bg:var(--cg-bg, #f0f0ef);--sg-fg:var(--cg-fg, #101011);--sg-muted:var(--cg-muted, #57575c);--sg-line:var(--cg-border, #d2d2d1);--sg-card:var(--cg-card, #ffffff)}
[data-sg-cta]:hover{border-color:var(--sg-accent);background:var(--sg-accent);color: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-sg-filter]{font:inherit;font-size:14px}
[data-sg-filter]:hover{border-color:var(--sg-fg)}
[data-sg-filter][aria-pressed='true']{border-color:var(--sg-fg);background:var(--sg-fg);color:var(--sg-bg)}
[data-sg-card]{--sg-x:50%;--sg-y:0%}
[data-services-grid][data-in] [data-sg-card]{animation:sg-rise 0.8s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(var(--sg-i) * 80ms)}
@keyframes sg-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
[data-sg-card]:hover{border-color:color-mix(in srgb,var(--sg-accent) 55%,transparent)}
[data-sg-card]:focus-visible{outline:2px solid var(--cg-focus,var(--sg-fg));outline-offset:3px}
[data-sg-card][data-featured]{border-color:var(--sg-accent);background:var(--sg-accent);color: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-sg-card]:hover [data-sg-glow]{opacity:1}
[data-sg-card][data-featured] [data-sg-glow]{background:var(--cg-decoration, radial-gradient(420px circle at var(--sg-x) var(--sg-y),rgba(255,255,255,0.35),transparent 60%))}
[data-sg-card]:hover [data-sg-badge]{transform:rotate(-8deg) scale(1.06)}
[data-sg-card][data-featured] [data-sg-badge]{border-color:color-mix(in srgb, var(--sg-ink) 20%, transparent);background:color-mix(in srgb, var(--sg-ink) 8%, transparent);color:var(--sg-ink)}
[data-sg-card][data-featured] [data-sg-desc]{color:color-mix(in srgb, var(--sg-ink) 92%, transparent)}
[data-sg-card][data-featured] [data-sg-tick]{stroke:var(--sg-ink)}
[data-sg-card][data-featured] [data-sg-from]{color:color-mix(in srgb, var(--sg-ink) 90%, transparent)}
[data-sg-card][data-featured] [data-sg-duration]{color:color-mix(in srgb, var(--sg-ink) 90%, transparent)}
[data-sg-card]:hover [data-sg-arrow]{border-color:var(--sg-accent);background:var(--sg-accent);color: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-sg-card]:hover [data-sg-arrow-icon]{transform:rotate(45deg)}
[data-sg-card][data-featured] [data-sg-arrow]{border-color:var(--sg-ink);background:var(--sg-ink);color:var(--sg-accent)}
[data-sg-card][data-featured]:hover [data-sg-arrow]{background:var(--sg-ink);color:var(--sg-accent)}
@container (min-width:600px){[data-sg-grid]{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (min-width:760px){[data-sg-head]{flex-direction:row;align-items:flex-end;justify-content:space-between}}
@container (min-width:940px){[data-sg-grid]{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){[data-sg-card],[data-services-grid][data-in] [data-sg-card]{opacity:1;transform:none;animation:none}}\`;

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
 * Tailwind CSS (v3 or v4). Zero dependencies.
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
  tooth:
    'M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 6 2.5 6s1.5-4 2.5-6c.5-1 1.5-1 2 0 1 2 1 6 2.5 6s2.1-3.5 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z',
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
    <section id={id} data-mech="services-grid"
      ref={ref}
      data-services-grid=""
      className={\`[container-type:inline-size] bg-[var(--sg-bg)] text-[color:var(--sg-fg)] \${className}\`}
      data-theme={theme}
      data-in={shown || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--sg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header data-sg-head="" className="flex flex-col items-start gap-[24px] mb-[clamp(32px,5cqi,56px)]">
          <div className="flex flex-col items-start gap-[16px] max-w-[720px]">
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--sg-muted)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance]">{title}</h2>
            {text && <p className="max-w-[34em] m-0 text-[color:var(--sg-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
          </div>
          {linkLabel && (
            <a data-m="key"
              data-sg-cta=""
              className="inline-flex items-center gap-[10px] flex-none h-[48px] p-[0_22px] [border:1px_solid_var(--sg-line)] rounded-[10px] text-inherit [font-size:15px] font-medium no-underline whitespace-nowrap [transition:background-color_0.25s,border-color_0.25s,color_0.25s]"
              href={linkHref}
            >
              {linkLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        {cats.length > 1 && (
          <div className="flex flex-wrap gap-[8px] mb-[24px]" role="group" aria-label="Filter services">
            {[allLabel, ...cats].map((c) => (
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                key={c}
                type="button"
                data-sg-filter=""
                className="h-[38px] p-[0_16px] [border:1px_solid_var(--sg-line)] rounded-[10px] bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                aria-pressed={filter === c}
                onClick={() => pick(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div data-sg-grid="" className="grid grid-cols-[minmax(0,1fr)] gap-[14px]" key={round}>
          {list.map((s, i) => (
            <a data-m="slab"
              key={s.title}
              data-sg-card=""
              className="relative flex flex-col p-[clamp(22px,3cqi,30px)] [border:1px_solid_var(--sg-line)] rounded-[16px] bg-[var(--sg-card)] text-inherit no-underline overflow-hidden [isolation:isolate] opacity-[0] [transform:translateY(28px)] [transition:border-color_0.3s,transform_0.45s_cubic-bezier(0.2,0.8,0.2,1),box-shadow_0.45s]"
              href={s.href || '#'}
              data-featured={s.featured || undefined}
              onPointerMove={move}
              style={{ '--sg-i': i } as CSSProperties}
            >
              <span
                data-sg-glow=""
                className="absolute inset-0 z-[-1] [background:var(--cg-decoration,radial-gradient(420px_circle_at_var(--sg-x)_var(--sg-y),color-mix(in_srgb,var(--sg-accent)_16%,transparent),transparent_60%))] opacity-[0] [transition:opacity_0.35s] pointer-events-none"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-[12px] mb-[28px]">
                <span data-m="tag"
                  data-sg-badge=""
                  className="grid place-items-center w-[48px] h-[48px] [border:1px_solid_var(--sg-line)] rounded-[16px] text-[color:var(--sg-accent)] [transition:transform_0.45s_cubic-bezier(0.3,1.5,0.5,1),background-color_0.3s,color_0.3s]"
                  aria-hidden="true"
                >
                  <svg
                    className="w-[24px] h-[24px] fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                    viewBox="0 0 24 24"
                  >
                    <path d={ICONS[s.icon || ''] || ICONS['sparkle']} />
                  </svg>
                </span>
                {s.tag && (
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="p-[6px_11px] rounded-[10px] bg-[var(--sg-ink)] text-[color:var(--sg-accent)] [font-size:13px] whitespace-nowrap">
                    {s.tag}
                  </span>
                )}
              </div>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 [font-size:clamp(1.35rem,2.2cqi,1.6rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{s.title}</h3>
              {s.text && (
                <p data-sg-desc="" className="m-[10px_0_0] text-[color:var(--sg-muted)] [font-size:15px] leading-[1.55]">
                  {s.text}
                </p>
              )}
              {s.includes && s.includes.length > 0 && (
                <ul className="grid gap-[8px] m-[18px_0_0] p-0 list-none">
                  {s.includes.slice(0, 3).map((x) => (
                    <li key={x} className="flex items-center gap-[10px] [font-size:14px]">
                      <svg
                        data-sg-tick=""
                        className="flex-none w-[16px] h-[16px] fill-none [stroke:var(--sg-accent)] [stroke-width:2.2] [stroke-linecap:round] [stroke-linejoin:round]"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                      {x}
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex items-end justify-between gap-[16px] mt-[auto] pt-[26px]">
                <div className="flex flex-col gap-[4px] min-w-[0]">
                  {s.price && (
                    <span className="flex items-baseline gap-[6px] [font-size:clamp(1.25rem,2cqi,1.5rem)] font-semibold tracking-[-0.02em] tabular-nums">
                      <span data-sg-from="" className="text-[color:var(--sg-muted)] [font-size:13px] font-normal tracking-[0]">
                        {priceLabel}
                      </span>
                      {s.price}
                    </span>
                  )}
                  {s.duration && (
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-sg-duration="" className="text-[color:var(--sg-muted)] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:13px] tracking-[0.04em]">
                      {s.duration}
                    </span>
                  )}
                </div>
                <span data-m="node"
                  data-sg-arrow=""
                  className="grid place-items-center flex-none w-[44px] h-[44px] [border:1px_solid_var(--sg-line)] rounded-full [transition:background-color_0.3s,border-color_0.3s,color_0.3s]"
                  aria-hidden="true"
                >
                  <svg
                    data-sg-arrow-icon=""
                    className="w-[18px] h-[18px] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_0.45s_cubic-bezier(0.3,1.5,0.5,1)]"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17L17 7 M9 7h8v8" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};