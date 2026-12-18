var e=`import { useEffect, useRef, useState } from 'react';\r
import './RestaurantMenu.css';\r
\r
/**\r
 * RestaurantMenu — a menu section for restaurants, cafés and bars. Category\r
 * tabs with a sliding marker, dietary filters (vegetarian, vegan, gluten\r
 * free) and dishes that fade in one after another, each with a dotted line\r
 * to its price. Sizes itself to its own width. Dark or light theme, flat\r
 * colours. Zero dependencies.\r
 */\r
\r
const DIETS = [\r
  { key: 'v', label: 'Vegetarian' },\r
  { key: 'vg', label: 'Vegan' },\r
  { key: 'gf', label: 'Gluten free' },\r
];\r
const TAGS = { v: 'Vegetarian', vg: 'Vegan', gf: 'Gluten free', spicy: 'Spicy' };\r
// vegan dishes are vegetarian too\r
const fits = (it, want) => want.every((w) => it.tags?.includes(w) || (w === 'v' && it.tags?.includes('vg')));\r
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
        {\r
          name: 'Roasted beet salad',\r
          description: 'Whipped feta, walnuts, orange',\r
          price: '$13',\r
          tags: ['v', 'gf'],\r
          featured: true,\r
        },\r
        { name: 'Charred carrots', description: 'Spiced tahini, dukkah, herbs', price: '$12', tags: ['vg', 'gf'] },\r
        { name: 'Chili prawns', description: 'Garlic butter, sourdough to dip', price: '$18', tags: ['spicy'] },\r
        { name: 'Warm olives', description: 'Citrus peel, rosemary, chili', price: '$7', tags: ['vg', 'gf'] },\r
      ],\r
    },\r
    {\r
      name: 'Mains',\r
      note: 'Served from 5 PM',\r
      items: [\r
        {\r
          name: 'Lamb shoulder',\r
          description: 'Slow cooked for 8 hours, lemon potatoes',\r
          price: '$34',\r
          tags: ['gf'],\r
          featured: true,\r
        },\r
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
        {\r
          name: 'Baklava cheesecake',\r
          description: 'Pistachio, honey syrup',\r
          price: '$11',\r
          tags: ['v'],\r
          featured: true,\r
        },\r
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
}) {\r
  const [tab, setTab] = useState(0);\r
  const [want, setWant] = useState([]);\r
  const tabsRef = useRef(null);\r
  const [marker, setMarker] = useState({ x: 0, w: 0 });\r
\r
  useEffect(() => {\r
    const row = tabsRef.current;\r
    if (!row) return;\r
    const place = () => {\r
      const b = row.querySelectorAll('[role="tab"]')[tab];\r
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
  const toggle = (k) => setWant((w) => (w.includes(k) ? w.filter((x) => x !== k) : [...w, k]));\r
\r
  const onKey = (e) => {\r
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;\r
    const next = (tab + (e.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length;\r
    setTab(next);\r
    tabsRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();\r
  };\r
\r
  return (\r
    <section className={\`restaurant-menu \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rm-accent': \`var(--cg-accent, \${accent})\` }}>\r
      <div className="restaurant-menu__inner">\r
        <header className="restaurant-menu__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="restaurant-menu__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="restaurant-menu__title">{title}</h2>\r
          {text && <p className="restaurant-menu__text">{text}</p>}\r
        </header>\r
\r
        <div className="restaurant-menu__bar">\r
          <div\r
            ref={tabsRef}\r
            className="restaurant-menu__tabs"\r
            role="tablist"\r
            aria-label="Menu sections"\r
            onKeyDown={onKey}\r
          >\r
            {categories.map((c, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={c.name}\r
                type="button"\r
                role="tab"\r
                className="restaurant-menu__tab"\r
                aria-selected={i === tab}\r
                tabIndex={i === tab ? 0 : -1}\r
                data-on={i === tab || undefined}\r
                onClick={() => setTab(i)}\r
              >\r
                {c.name}\r
              </button>\r
            ))}\r
            <span\r
              className="restaurant-menu__marker"\r
              aria-hidden="true"\r
              style={{ transform: \`translateX(\${marker.x}px)\`, width: marker.w }}\r
            />\r
          </div>\r
\r
          {filters && (\r
            <div className="restaurant-menu__filters" role="group" aria-label="Dietary filters">\r
              {DIETS.map((d) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={d.key}\r
                  type="button"\r
                  className="restaurant-menu__filter"\r
                  aria-pressed={want.includes(d.key)}\r
                  data-on={want.includes(d.key) || undefined}\r
                  onClick={() => toggle(d.key)}\r
                >\r
                  <span className="restaurant-menu__filter-dot" aria-hidden="true" />\r
                  {d.label}\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </div>\r
\r
        <div className="restaurant-menu__panel" role="tabpanel" aria-label={cat?.name} key={\`\${tab}-\${want.join()}\`}>\r
          {cat?.note && <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="restaurant-menu__cat-note">{cat.note}</p>}\r
          {shown.length ? (\r
            <ul className="restaurant-menu__list">\r
              {shown.map((it, i) => (\r
                <li\r
                  key={it.name}\r
                  className="restaurant-menu__item"\r
                  data-featured={it.featured || undefined}\r
                  style={{ '--rm-i': i }}\r
                >\r
                  <div className="restaurant-menu__line">\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="restaurant-menu__name">{it.name}</h3>\r
                    <span className="restaurant-menu__dots" aria-hidden="true" />\r
                    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="restaurant-menu__price">{it.price}</span>\r
                  </div>\r
                  {it.description && <p className="restaurant-menu__desc">{it.description}</p>}\r
                  {(it.featured || (it.tags && it.tags.length > 0)) && (\r
                    <div className="restaurant-menu__tags">\r
                      {it.featured && (\r
                        <span className="restaurant-menu__pick">\r
                          <svg viewBox="0 0 24 24" aria-hidden="true">\r
                            <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />\r
                          </svg>\r
                          Chef's pick\r
                        </span>\r
                      )}\r
                      {it.tags?.map((t) =>\r
                        TAGS[t] ? (\r
                          <abbr style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={t} className="restaurant-menu__tag" title={TAGS[t]}>\r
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
            <p className="restaurant-menu__empty">\r
              Nothing in {cat?.name.toLowerCase()} matches those filters. Ask us, we can often adapt a dish.\r
            </p>\r
          )}\r
        </div>\r
\r
        {(note || buttonLabel) && (\r
          <div className="restaurant-menu__foot">\r
            {note && <p className="restaurant-menu__note">{note}</p>}\r
            {buttonLabel && (\r
              <a className="restaurant-menu__button" href={buttonHref}>\r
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