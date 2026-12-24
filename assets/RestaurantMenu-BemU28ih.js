var e=`import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='restaurant-menu'] {
  --m-a: var(--rm-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='restaurant-menu'][data-theme='light'] {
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
[data-mech] [data-m~='gone'] {
  display: none;
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-restaurant-menu]{--rm-bg:var(--cg-bg, #0b0b0c);--rm-fg:var(--cg-fg, #f4f4f5);--rm-muted:var(--cg-muted, #a3a3ab);--rm-line:var(--cg-border, #2f2f35);--rm-soft:rgba(244, 244, 245,0.06)}
[data-restaurant-menu][data-theme='light']{--rm-bg:var(--cg-bg, #f0f0ef);--rm-fg:var(--cg-fg, #101011);--rm-muted:var(--cg-muted, #57575c);--rm-line:var(--cg-border, #d2d2d1);--rm-soft:rgba(16,16,17,0.05)}
[data-rm-tab]{font:inherit;font-size:15px;font-weight:500}
[data-rm-tab]:hover{color:var(--rm-fg)}
[data-rm-tab][data-on]{color:var(--cg-on-accent, oklch(from var(--rm-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-rm-tab]:focus-visible{outline:2px solid var(--cg-focus,var(--rm-fg));outline-offset:2px}
[data-rm-filter]{font:inherit;font-size:13px}
[data-rm-filter]:hover{color:var(--rm-fg)}
[data-rm-filter][data-on]{border-color:var(--rm-accent);background:var(--rm-soft);color:var(--rm-fg)}
[data-rm-filter]:focus-visible{outline:2px solid var(--cg-focus,var(--rm-fg));outline-offset:2px}
[data-rm-filter][data-on] [data-rm-filter-dot]{border-color:var(--rm-accent);background:var(--rm-accent)}
[data-rm-item]{animation:restaurant-menu-in 0.5s cubic-bezier(0.2,0.8,0.2,1) backwards;animation-delay:calc(var(--rm-i) * 45ms)}
@keyframes restaurant-menu-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
[data-rm-pick] svg{width:12px;height:12px;fill:currentColor}
[data-rm-item][data-featured] [data-rm-name]{color:var(--rm-fg)}
[data-rm-button]:hover{transform:translateY(-2px)}
[data-rm-button]:focus-visible{outline:2px solid var(--rm-fg);outline-offset:3px}
@container (min-width:760px){[data-rm-list]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-rm-bar]{flex-direction:row;justify-content:space-between}}
@media (prefers-reduced-motion:reduce){[data-rm-item],[data-rm-empty]{animation:none}[data-rm-marker]{transition:none}}
[data-restaurant-menu][data-theme='light'] {background-image: var(--cg-decoration, repeating-linear-gradient(90deg,transparent 0 26px,#bc80400b 26px 52px)); border-block: 6px double var(--rm-fg);}
[data-restaurant-menu] h2, [data-restaurant-menu] h3 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 600;}
[data-restaurant-menu] h2 {letter-spacing: -.05em;}\`;

export interface MenuItem {
  name: string;
  description?: string;
  /** Price as shown, such as $18 or 18. */
  price: string;
  /** Any of: v (vegetarian), vg (vegan), gf (gluten free), spicy. */
  tags?: string[];
  /** Marks the dish as the chef's pick. */
  featured?: boolean;
}

export interface MenuCategory {
  name: string;
  /** Small line under the tabs for this category, such as Served until 3 PM. */
  note?: string;
  items: MenuItem[];
}

/**
 * RestaurantMenu — a menu section for restaurants, cafés and bars. Category
 * tabs with a sliding marker, dietary filters (vegetarian, vegan, gluten
 * free) and dishes that fade in one after another, each with a dotted line
 * to its price. Sizes itself to its own width. Dark or light theme, flat
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface RestaurantMenuProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The menu: { name, note?, items: [{ name, description?, price, tags?, featured? }] }. */
  categories?: MenuCategory[];
  /** Shows the vegetarian, vegan and gluten free filters. */
  filters?: boolean;
  /** Small line under the menu, such as a note on allergies. Empty hides it. */
  note?: string;
  /** Button beside that line. Empty hides it. */
  buttonLabel?: string;
  buttonHref?: string;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the tab marker, chef's picks and button. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const DIETS = [
  { key: 'v', label: 'Vegetarian' },
  { key: 'vg', label: 'Vegan' },
  { key: 'gf', label: 'Gluten free' },
];
const TAGS: Record<string, string> = { v: 'Vegetarian', vg: 'Vegan', gf: 'Gluten free', spicy: 'Spicy' };
// vegan dishes are vegetarian too
const fits = (it: MenuItem, want: string[]) => want.every((w) => it.tags?.includes(w) || (w === 'v' && it.tags?.includes('vg')));

export default function RestaurantMenu({
  eyebrow = 'The menu',
  title = 'Made in our kitchen, every day.',
  text = 'Seasonal plates from local farms. The menu changes with what is good this week.',
  categories = [
    {
      name: 'Starters',
      items: [
        { name: 'Grilled halloumi', description: 'Honey, thyme, charred lemon', price: '$14', tags: ['v', 'gf'] },
        { name: 'Crispy calamari', description: 'Garlic aioli, smoked paprika', price: '$16' },
        { name: 'Roasted beet salad', description: 'Whipped feta, walnuts, orange', price: '$13', tags: ['v', 'gf'], featured: true },
        { name: 'Charred carrots', description: 'Spiced tahini, dukkah, herbs', price: '$12', tags: ['vg', 'gf'] },
        { name: 'Chili prawns', description: 'Garlic butter, sourdough to dip', price: '$18', tags: ['spicy'] },
        { name: 'Warm olives', description: 'Citrus peel, rosemary, chili', price: '$7', tags: ['vg', 'gf'] },
      ],
    },
    {
      name: 'Mains',
      note: 'Served from 5 PM',
      items: [
        { name: 'Lamb shoulder', description: 'Slow cooked for 8 hours, lemon potatoes', price: '$34', tags: ['gf'], featured: true },
        { name: 'Wild salmon', description: 'Herb crust, crushed peas, beurre blanc', price: '$31', tags: ['gf'] },
        { name: 'Mushroom orzo', description: 'Porcini, parmesan, crispy sage', price: '$24', tags: ['v'] },
        { name: 'Chicken souvlaki', description: 'Pita, tzatziki, Greek salad, fries', price: '$26' },
        { name: 'Stuffed peppers', description: 'Rice, tomato, pine nuts, mint', price: '$22', tags: ['vg', 'gf'] },
        { name: 'Ribeye steak', description: '12 oz, chimichurri, fries', price: '$46', tags: ['gf'] },
      ],
    },
    {
      name: 'Desserts',
      items: [
        { name: 'Baklava cheesecake', description: 'Pistachio, honey syrup', price: '$11', tags: ['v'], featured: true },
        { name: 'Dark chocolate mousse', description: 'Sea salt, olive oil', price: '$10', tags: ['vg', 'gf'] },
        { name: 'Loukoumades', description: 'Honey, cinnamon, walnuts', price: '$9', tags: ['v'] },
        { name: 'Lemon sorbet', description: 'Two scoops, fresh mint', price: '$7', tags: ['vg', 'gf'] },
      ],
    },
    {
      name: 'Drinks',
      items: [
        { name: 'House lemonade', description: 'Mint, cucumber', price: '$6', tags: ['vg', 'gf'] },
        { name: 'Espresso tonic', description: 'Orange peel', price: '$6', tags: ['vg', 'gf'] },
        { name: 'Glass of red', description: 'Ask for this week’s pour', price: '$12', tags: ['vg', 'gf'] },
        { name: 'Local IPA', description: 'From the brewery down the road', price: '$8', tags: ['vg'] },
      ],
    },
  ],
  filters = true,
  note = 'Please tell us about any allergies. Most dishes can be adapted.',
  buttonLabel = 'Book a table',
  buttonHref = '#',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
}: RestaurantMenuProps) {
  const [tab, setTab] = useState(0);
  const [want, setWant] = useState<string[]>([]);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [marker, setMarker] = useState({ x: 0, w: 0 });

  useEffect(() => {
    const row = tabsRef.current;
    if (!row) return;
    const place = () => {
      const b = row.querySelectorAll<HTMLElement>('[role="tab"]')[tab];
      if (b) setMarker({ x: b.offsetLeft, w: b.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(row);
    return () => ro.disconnect();
  }, [tab, categories.length]);

  const cat = categories[Math.min(tab, categories.length - 1)];
  const shown = cat ? cat.items.filter((it) => fits(it, want)) : [];
  const toggle = (k: string) => setWant((w) => (w.includes(k) ? w.filter((x) => x !== k) : [...w, k]));

  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (tab + (e.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length;
    setTab(next);
    tabsRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
    tabsRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section id={id} data-mech="restaurant-menu"
      data-restaurant-menu=""
      className={\`[container-type:inline-size] bg-[var(--rm-bg)] text-[color:var(--rm-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rm-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header className="flex flex-col items-center gap-[16px] max-w-[720px] m-[0_auto_clamp(36px,5cqi,56px)] text-center">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--rm-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[30em] m-0 text-[color:var(--rm-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>

        <div data-rm-bar="" className="flex flex-col items-center gap-[18px] mb-[12px]">
          <div
            ref={tabsRef}
            className="relative flex max-w-[100%] p-[5px] [border:1px_solid_var(--rm-line)] rounded-[10px] overflow-x-auto [scrollbar-width:none]"
            role="tablist"
            aria-label="Menu sections"
            onKeyDown={onKey}
          >
            {categories.map((c, i) => (
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                key={c.name}
                type="button"
                role="tab"
                data-rm-tab=""
                className="relative z-[1] p-[10px_18px] border-0 rounded-[10px] bg-transparent text-[color:var(--rm-muted)] whitespace-nowrap cursor-pointer [transition:color_0.25s]"
                aria-selected={i === tab}
                tabIndex={i === tab ? 0 : -1}
                data-on={i === tab || undefined}
                onClick={() => setTab(i)}
              >
                {c.name}
              </button>
            ))}
            <span data-m="gone"
              data-rm-marker=""
              className="absolute top-[5px] bottom-[5px] left-[0] rounded-full bg-[var(--rm-accent)] [transition:transform_0.4s_cubic-bezier(0.3,1.5,0.5,1),width_0.4s_cubic-bezier(0.3,1.5,0.5,1)]"
              aria-hidden="true"
              style={{ transform: \`translateX(\${marker.x}px)\`, width: marker.w }}
            />
          </div>

          {filters && (
            <div className="flex flex-wrap justify-center gap-[8px]" role="group" aria-label="Dietary filters">
              {DIETS.map((d) => (
                <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  key={d.key}
                  type="button"
                  data-rm-filter=""
                  className="inline-flex items-center gap-[8px] p-[7px_14px] [border:1px_solid_var(--rm-line)] rounded-[10px] bg-transparent text-[color:var(--rm-muted)] cursor-pointer [transition:color_0.2s,border-color_0.2s,background_0.2s]"
                  aria-pressed={want.includes(d.key)}
                  data-on={want.includes(d.key) || undefined}
                  onClick={() => toggle(d.key)}
                >
                  <span
                    data-rm-filter-dot=""
                    className="w-[8px] h-[8px] [border:1.5px_solid_currentColor] rounded-full [transition:background_0.2s,border-color_0.2s]"
                    aria-hidden="true"
                  />
                  {d.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div data-m="pane" className="min-h-[240px]" role="tabpanel" aria-label={cat?.name} key={\`\${tab}-\${want.join()}\`}>
          {cat?.note && (
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="m-[18px_0_0] text-[color:var(--rm-muted)] [font-size:13px] text-center ">{cat.note}</p>
          )}
          {shown.length ? (
            <ul data-rm-list="" className="grid [column-gap:56px] m-0 p-0 list-none">
              {shown.map((it, i) => (
                <li data-m="flap"
                  key={it.name}
                  data-rm-item=""
                  className="relative flex flex-col gap-[6px] p-[22px_0] [border-bottom:1px_solid_var(--rm-line)]"
                  data-featured={it.featured || undefined}
                  style={{ '--rm-i': i } as CSSProperties}
                >
                  <div className="flex items-baseline gap-[12px]">
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} data-rm-name="" className="m-0 [font-size:clamp(1.1rem,2cqi,1.3rem)] font-semibold tracking-[-0.015em]">
                      {it.name}
                    </h3>
                    <span className="flex-1 min-w-[24px] [border-bottom:2px_dotted_var(--rm-line)] [transform:translateY(-4px)]" aria-hidden="true" />
                    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="[font-size:clamp(1.05rem,1.8cqi,1.2rem)] font-semibold tabular-nums">{it.price}</span>
                  </div>
                  {it.description && <p className="m-0 text-[color:var(--rm-muted)] [font-size:15px] leading-[1.5]">{it.description}</p>}
                  {(it.featured || (it.tags && it.tags.length > 0)) && (
                    <div className="flex flex-wrap items-center gap-[6px] mt-[4px]">
                      {it.featured && (
                        <span
                          data-rm-pick=""
                          className="inline-flex items-center gap-[5px] p-[3px_9px_3px_7px] rounded-[10px] bg-[var(--rm-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--rm-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [font-size:13px] font-semibold"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
                          </svg>
                          Chef's pick
                        </span>
                      )}
                      {it.tags?.map((t) =>
                        TAGS[t] ? (
                          <abbr style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                            key={t}
                            className="p-[2px_7px] [border:1px_solid_var(--rm-line)] rounded-[6px] text-[color:var(--rm-muted)] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:10px] font-semibold tracking-[0.06em] no-underline [cursor:help]"
                            title={TAGS[t]}
                          >
                            {t === 'spicy' ? 'HOT' : t.toUpperCase()}
                          </abbr>
                        ) : null,
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p
              data-rm-empty=""
              className="max-w-[28em] m-[48px_auto_0] text-[color:var(--rm-muted)] [font-size:15px] leading-[1.55] text-center [animation:restaurant-menu-in_0.4s]"
            >
              Nothing in {cat?.name.toLowerCase()} matches those filters. Ask us, we can often adapt a dish.
            </p>
          )}
        </div>

        {(note || buttonLabel) && (
          <div className="flex flex-wrap items-center justify-center gap-[16px_24px] mt-[clamp(36px,5cqi,56px)] text-center">
            {note && <p data-m="pill" className="m-0 text-[color:var(--rm-muted)] [font-size:14px]">{note}</p>}
            {buttonLabel && (
              <a data-m="main"
                data-rm-button=""
                className="inline-flex items-center p-[13px_22px] rounded-[10px] [font-size:15px] font-semibold no-underline [transition:transform_0.2s] bg-[var(--rm-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--rm-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--rm-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--rm-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--rm-accent),#000_48%)] active:[translate:0_3px]"
                href={buttonHref}
              >
                {buttonLabel}
              </a>
            )}
          </div>
        )}
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};