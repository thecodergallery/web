var e=`import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';\r
\r
const STYLES = \`[data-restaurant-menu]{--rm-bg:var(--cg-bg, #121210);--rm-fg:var(--cg-fg, #ece8df);--rm-muted:var(--cg-muted, rgba(236,232,223,0.62));--rm-line:var(--cg-border, rgba(236,232,223,0.14));--rm-soft:rgba(236,232,223,0.06)}\r
[data-restaurant-menu][data-theme='light']{--rm-bg:var(--cg-bg, #fff3da);--rm-fg:var(--cg-fg, #4e1f19);--rm-muted:var(--cg-muted, rgba(18,18,16,0.62));--rm-line:var(--cg-border, rgba(18,18,16,0.14));--rm-soft:rgba(18,18,16,0.05)}\r
[data-rm-tab]{font:inherit;font-size:15px;font-weight:500}\r
[data-rm-tab]:hover{color:var(--rm-fg)}\r
[data-rm-tab][data-on]{color:var(--cg-ink, #121210)}\r
[data-rm-tab]:focus-visible{outline:2px solid var(--cg-focus,var(--rm-fg));outline-offset:2px}\r
[data-rm-filter]{font:inherit;font-size:13px}\r
[data-rm-filter]:hover{color:var(--rm-fg)}\r
[data-rm-filter][data-on]{border-color:var(--rm-accent);background:var(--rm-soft);color:var(--rm-fg)}\r
[data-rm-filter]:focus-visible{outline:2px solid var(--cg-focus,var(--rm-fg));outline-offset:2px}\r
[data-rm-filter][data-on] [data-rm-filter-dot]{border-color:var(--rm-accent);background:var(--rm-accent)}\r
[data-rm-item]{animation:restaurant-menu-in 0.5s cubic-bezier(0.2,0.8,0.2,1) backwards;animation-delay:calc(var(--rm-i) * 45ms)}\r
@keyframes restaurant-menu-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\r
[data-rm-pick] svg{width:12px;height:12px;fill:currentColor}\r
[data-rm-item][data-featured] [data-rm-name]{color:var(--rm-accent)}\r
[data-rm-button]:hover{transform:translateY(-2px)}\r
[data-rm-button]:focus-visible{outline:2px solid var(--rm-fg);outline-offset:3px}\r
@container (min-width:760px){[data-rm-list]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-rm-bar]{flex-direction:row;justify-content:space-between}}\r
@media (prefers-reduced-motion:reduce){[data-rm-item],[data-rm-empty]{animation:none}[data-rm-marker]{transition:none}}\r
[data-restaurant-menu][data-theme='light'] {background-image: var(--cg-decoration, repeating-linear-gradient(90deg,transparent 0 26px,#bc80400b 26px 52px)); border-block: 6px double var(--rm-fg);}\r
[data-restaurant-menu] h2, [data-restaurant-menu] h3 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\r
[data-restaurant-menu] h2 {letter-spacing: -.05em;}\`;\r
\r
export interface MenuItem {\r
  name: string;\r
  description?: string;\r
  /** Price as shown, such as $18 or 18. */\r
  price: string;\r
  /** Any of: v (vegetarian), vg (vegan), gf (gluten free), spicy. */\r
  tags?: string[];\r
  /** Marks the dish as the chef's pick. */\r
  featured?: boolean;\r
}\r
\r
export interface MenuCategory {\r
  name: string;\r
  /** Small line under the tabs for this category, such as Served until 3 PM. */\r
  note?: string;\r
  items: MenuItem[];\r
}\r
\r
/**\r
 * RestaurantMenu — a menu section for restaurants, cafés and bars. Category\r
 * tabs with a sliding marker, dietary filters (vegetarian, vegan, gluten\r
 * free) and dishes that fade in one after another, each with a dotted line\r
 * to its price. Sizes itself to its own width. Dark or light theme, flat\r
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface RestaurantMenuProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The menu: { name, note?, items: [{ name, description?, price, tags?, featured? }] }. */\r
  categories?: MenuCategory[];\r
  /** Shows the vegetarian, vegan and gluten free filters. */\r
  filters?: boolean;\r
  /** Small line under the menu, such as a note on allergies. Empty hides it. */\r
  note?: string;\r
  /** Button beside that line. Empty hides it. */\r
  buttonLabel?: string;\r
  buttonHref?: string;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the tab marker, chef's picks and button. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const DIETS = [\r
  { key: 'v', label: 'Vegetarian' },\r
  { key: 'vg', label: 'Vegan' },\r
  { key: 'gf', label: 'Gluten free' },\r
];\r
const TAGS: Record<string, string> = { v: 'Vegetarian', vg: 'Vegan', gf: 'Gluten free', spicy: 'Spicy' };\r
// vegan dishes are vegetarian too\r
const fits = (it: MenuItem, want: string[]) => want.every((w) => it.tags?.includes(w) || (w === 'v' && it.tags?.includes('vg')));\r
\r
export default function RestaurantMenu({\r
  eyebrow = 'The menu',\r
  title = 'Made in our kitchen, every day.',\r
  text = 'Seasonal plates from local farms. The menu changes with what is good this week.',\r
  categories = [\r
    {\r
      name: 'Starters',\r
      items: [\r
        { name: 'Grilled halloumi', description: 'Honey, thyme, charred lemon', price: '$14', tags: ['v', 'gf'] },\r
        { name: 'Crispy calamari', description: 'Garlic aioli, smoked paprika', price: '$16' },\r
        { name: 'Roasted beet salad', description: 'Whipped feta, walnuts, orange', price: '$13', tags: ['v', 'gf'], featured: true },\r
        { name: 'Charred carrots', description: 'Spiced tahini, dukkah, herbs', price: '$12', tags: ['vg', 'gf'] },\r
        { name: 'Chili prawns', description: 'Garlic butter, sourdough to dip', price: '$18', tags: ['spicy'] },\r
        { name: 'Warm olives', description: 'Citrus peel, rosemary, chili', price: '$7', tags: ['vg', 'gf'] },\r
      ],\r
    },\r
    {\r
      name: 'Mains',\r
      note: 'Served from 5 PM',\r
      items: [\r
        { name: 'Lamb shoulder', description: 'Slow cooked for 8 hours, lemon potatoes', price: '$34', tags: ['gf'], featured: true },\r
        { name: 'Wild salmon', description: 'Herb crust, crushed peas, beurre blanc', price: '$31', tags: ['gf'] },\r
        { name: 'Mushroom orzo', description: 'Porcini, parmesan, crispy sage', price: '$24', tags: ['v'] },\r
        { name: 'Chicken souvlaki', description: 'Pita, tzatziki, Greek salad, fries', price: '$26' },\r
        { name: 'Stuffed peppers', description: 'Rice, tomato, pine nuts, mint', price: '$22', tags: ['vg', 'gf'] },\r
        { name: 'Ribeye steak', description: '12 oz, chimichurri, fries', price: '$46', tags: ['gf'] },\r
      ],\r
    },\r
    {\r
      name: 'Desserts',\r
      items: [\r
        { name: 'Baklava cheesecake', description: 'Pistachio, honey syrup', price: '$11', tags: ['v'], featured: true },\r
        { name: 'Dark chocolate mousse', description: 'Sea salt, olive oil', price: '$10', tags: ['vg', 'gf'] },\r
        { name: 'Loukoumades', description: 'Honey, cinnamon, walnuts', price: '$9', tags: ['v'] },\r
        { name: 'Lemon sorbet', description: 'Two scoops, fresh mint', price: '$7', tags: ['vg', 'gf'] },\r
      ],\r
    },\r
    {\r
      name: 'Drinks',\r
      items: [\r
        { name: 'House lemonade', description: 'Mint, cucumber', price: '$6', tags: ['vg', 'gf'] },\r
        { name: 'Espresso tonic', description: 'Orange peel', price: '$6', tags: ['vg', 'gf'] },\r
        { name: 'Glass of red', description: 'Ask for this week’s pour', price: '$12', tags: ['vg', 'gf'] },\r
        { name: 'Local IPA', description: 'From the brewery down the road', price: '$8', tags: ['vg'] },\r
      ],\r
    },\r
  ],\r
  filters = true,\r
  note = 'Please tell us about any allergies. Most dishes can be adapted.',\r
  buttonLabel = 'Book a table',\r
  buttonHref = '#',\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#F2AA6C',\r
  className = '',\r
}: RestaurantMenuProps) {\r
  const [tab, setTab] = useState(0);\r
  const [want, setWant] = useState<string[]>([]);\r
  const tabsRef = useRef<HTMLDivElement>(null);\r
  const [marker, setMarker] = useState({ x: 0, w: 0 });\r
\r
  useEffect(() => {\r
    const row = tabsRef.current;\r
    if (!row) return;\r
    const place = () => {\r
      const b = row.querySelectorAll<HTMLElement>('[role="tab"]')[tab];\r
      if (b) setMarker({ x: b.offsetLeft, w: b.offsetWidth });\r
    };\r
    place();\r
    const ro = new ResizeObserver(place);\r
    ro.observe(row);\r
    return () => ro.disconnect();\r
  }, [tab, categories.length]);\r
\r
  const cat = categories[Math.min(tab, categories.length - 1)];\r
  const shown = cat ? cat.items.filter((it) => fits(it, want)) : [];\r
  const toggle = (k: string) => setWant((w) => (w.includes(k) ? w.filter((x) => x !== k) : [...w, k]));\r
\r
  const onKey = (e: KeyboardEvent) => {\r
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;\r
    const next = (tab + (e.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length;\r
    setTab(next);\r
    tabsRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();\r
  };\r
\r
  return (\r
    <section\r
      data-restaurant-menu=""\r
      className={\`[container-type:inline-size] bg-[var(--rm-bg)] text-[color:var(--rm-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rm-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-col items-center gap-[16px] max-w-[720px] m-[0_auto_clamp(36px,5cqi,56px)] text-center">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--rm-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[30em] m-0 text-[color:var(--rm-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
\r
        <div data-rm-bar="" className="flex flex-col items-center gap-[18px] mb-[12px]">\r
          <div\r
            ref={tabsRef}\r
            className="relative flex max-w-[100%] p-[5px] [border:1px_solid_var(--rm-line)] rounded-full overflow-x-auto [scrollbar-width:none]"\r
            role="tablist"\r
            aria-label="Menu sections"\r
            onKeyDown={onKey}\r
          >\r
            {categories.map((c, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={c.name}\r
                type="button"\r
                role="tab"\r
                data-rm-tab=""\r
                className="relative z-[1] p-[10px_18px] border-0 rounded-full bg-transparent text-[color:var(--rm-muted)] whitespace-nowrap cursor-pointer [transition:color_0.25s]"\r
                aria-selected={i === tab}\r
                tabIndex={i === tab ? 0 : -1}\r
                data-on={i === tab || undefined}\r
                onClick={() => setTab(i)}\r
              >\r
                {c.name}\r
              </button>\r
            ))}\r
            <span\r
              data-rm-marker=""\r
              className="absolute top-[5px] bottom-[5px] left-[0] rounded-full bg-[var(--rm-accent)] [transition:transform_0.4s_cubic-bezier(0.3,1.3,0.5,1),width_0.4s_cubic-bezier(0.3,1.3,0.5,1)]"\r
              aria-hidden="true"\r
              style={{ transform: \`translateX(\${marker.x}px)\`, width: marker.w }}\r
            />\r
          </div>\r
\r
          {filters && (\r
            <div className="flex flex-wrap justify-center gap-[8px]" role="group" aria-label="Dietary filters">\r
              {DIETS.map((d) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={d.key}\r
                  type="button"\r
                  data-rm-filter=""\r
                  className="inline-flex items-center gap-[8px] p-[7px_14px] [border:1px_solid_var(--rm-line)] rounded-full bg-transparent text-[color:var(--rm-muted)] cursor-pointer [transition:color_0.2s,border-color_0.2s,background_0.2s]"\r
                  aria-pressed={want.includes(d.key)}\r
                  data-on={want.includes(d.key) || undefined}\r
                  onClick={() => toggle(d.key)}\r
                >\r
                  <span\r
                    data-rm-filter-dot=""\r
                    className="w-[8px] h-[8px] [border:1.5px_solid_currentColor] rounded-full [transition:background_0.2s,border-color_0.2s]"\r
                    aria-hidden="true"\r
                  />\r
                  {d.label}\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </div>\r
\r
        <div className="min-h-[240px]" role="tabpanel" aria-label={cat?.name} key={\`\${tab}-\${want.join()}\`}>\r
          {cat?.note && (\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="m-[18px_0_0] text-[color:var(--rm-muted)] font-mono [font-size:12px] tracking-[0.1em] text-center uppercase">{cat.note}</p>\r
          )}\r
          {shown.length ? (\r
            <ul data-rm-list="" className="grid [column-gap:56px] m-0 p-0 list-none">\r
              {shown.map((it, i) => (\r
                <li\r
                  key={it.name}\r
                  data-rm-item=""\r
                  className="relative flex flex-col gap-[6px] p-[22px_0] [border-bottom:1px_solid_var(--rm-line)]"\r
                  data-featured={it.featured || undefined}\r
                  style={{ '--rm-i': i } as CSSProperties}\r
                >\r
                  <div className="flex items-baseline gap-[12px]">\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} data-rm-name="" className="m-0 [font-size:clamp(1.1rem,2cqi,1.3rem)] font-semibold tracking-[-0.015em]">\r
                      {it.name}\r
                    </h3>\r
                    <span className="flex-1 min-w-[24px] [border-bottom:2px_dotted_var(--rm-line)] [transform:translateY(-4px)]" aria-hidden="true" />\r
                    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[font-size:clamp(1.05rem,1.8cqi,1.2rem)] font-semibold tabular-nums">{it.price}</span>\r
                  </div>\r
                  {it.description && <p className="m-0 text-[color:var(--rm-muted)] [font-size:15px] leading-[1.5]">{it.description}</p>}\r
                  {(it.featured || (it.tags && it.tags.length > 0)) && (\r
                    <div className="flex flex-wrap items-center gap-[6px] mt-[4px]">\r
                      {it.featured && (\r
                        <span\r
                          data-rm-pick=""\r
                          className="inline-flex items-center gap-[5px] p-[3px_9px_3px_7px] rounded-full bg-[var(--rm-accent)] text-[var(--cg-ink,#121210)] [font-size:11px] font-semibold"\r
                        >\r
                          <svg viewBox="0 0 24 24" aria-hidden="true">\r
                            <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />\r
                          </svg>\r
                          Chef's pick\r
                        </span>\r
                      )}\r
                      {it.tags?.map((t) =>\r
                        TAGS[t] ? (\r
                          <abbr style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                            key={t}\r
                            className="p-[2px_7px] [border:1px_solid_var(--rm-line)] rounded-[6px] text-[color:var(--rm-muted)] font-mono [font-size:10px] font-semibold tracking-[0.06em] no-underline [cursor:help]"\r
                            title={TAGS[t]}\r
                          >\r
                            {t === 'spicy' ? 'HOT' : t.toUpperCase()}\r
                          </abbr>\r
                        ) : null,\r
                      )}\r
                    </div>\r
                  )}\r
                </li>\r
              ))}\r
            </ul>\r
          ) : (\r
            <p\r
              data-rm-empty=""\r
              className="max-w-[28em] m-[48px_auto_0] text-[color:var(--rm-muted)] [font-size:15px] leading-[1.55] text-center [animation:restaurant-menu-in_0.4s]"\r
            >\r
              Nothing in {cat?.name.toLowerCase()} matches those filters. Ask us, we can often adapt a dish.\r
            </p>\r
          )}\r
        </div>\r
\r
        {(note || buttonLabel) && (\r
          <div className="flex flex-wrap items-center justify-center gap-[16px_24px] mt-[clamp(36px,5cqi,56px)] text-center">\r
            {note && <p className="m-0 text-[color:var(--rm-muted)] [font-size:14px]">{note}</p>}\r
            {buttonLabel && (\r
              <a\r
                data-rm-button=""\r
                className="inline-flex items-center p-[13px_22px] rounded-full bg-[var(--rm-accent)] text-[var(--cg-ink,#121210)] [font-size:15px] font-semibold no-underline [transition:transform_0.2s]"\r
                href={buttonHref}\r
              >\r
                {buttonLabel}\r
              </a>\r
            )}\r
          </div>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};