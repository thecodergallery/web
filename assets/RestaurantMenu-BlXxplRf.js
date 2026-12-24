var e=`import { useEffect, useRef, useState } from 'react';
import './RestaurantMenu.css';

/**
 * RestaurantMenu — a menu section for restaurants, cafés and bars. Category
 * tabs with a sliding marker, dietary filters (vegetarian, vegan, gluten
 * free) and dishes that fade in one after another, each with a dotted line
 * to its price. Sizes itself to its own width. Dark or light theme, flat
 * colours. Zero dependencies.
 */

const DIETS = [
  { key: 'v', label: 'Vegetarian' },
  { key: 'vg', label: 'Vegan' },
  { key: 'gf', label: 'Gluten free' },
];
const TAGS = { v: 'Vegetarian', vg: 'Vegan', gf: 'Gluten free', spicy: 'Spicy' };
// vegan dishes are vegetarian too
const fits = (it, want) => want.every((w) => it.tags?.includes(w) || (w === 'v' && it.tags?.includes('vg')));

/** @param {Record<string, any>} props */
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
        {
          name: 'Roasted beet salad',
          description: 'Whipped feta, walnuts, orange',
          price: '$13',
          tags: ['v', 'gf'],
          featured: true,
        },
        { name: 'Charred carrots', description: 'Spiced tahini, dukkah, herbs', price: '$12', tags: ['vg', 'gf'] },
        { name: 'Chili prawns', description: 'Garlic butter, sourdough to dip', price: '$18', tags: ['spicy'] },
        { name: 'Warm olives', description: 'Citrus peel, rosemary, chili', price: '$7', tags: ['vg', 'gf'] },
      ],
    },
    {
      name: 'Mains',
      note: 'Served from 5 PM',
      items: [
        {
          name: 'Lamb shoulder',
          description: 'Slow cooked for 8 hours, lemon potatoes',
          price: '$34',
          tags: ['gf'],
          featured: true,
        },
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
        {
          name: 'Baklava cheesecake',
          description: 'Pistachio, honey syrup',
          price: '$11',
          tags: ['v'],
          featured: true,
        },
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
}) {
  const [tab, setTab] = useState(0);
  const [want, setWant] = useState([]);
  const tabsRef = useRef(null);
  const [marker, setMarker] = useState({ x: 0, w: 0 });

  useEffect(() => {
    const row = tabsRef.current;
    if (!row) return;
    const place = () => {
      const b = row.querySelectorAll('[role="tab"]')[tab];
      if (b) setMarker({ x: b.offsetLeft, w: b.offsetWidth });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(row);
    return () => ro.disconnect();
  }, [tab, categories.length]);

  const cat = categories[Math.min(tab, categories.length - 1)];
  const shown = cat ? cat.items.filter((it) => fits(it, want)) : [];
  const toggle = (k) => setWant((w) => (w.includes(k) ? w.filter((x) => x !== k) : [...w, k]));

  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (tab + (e.key === 'ArrowRight' ? 1 : -1) + categories.length) % categories.length;
    setTab(next);
    tabsRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
    tabsRef.current?.querySelectorAll('[role="tab"]')[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section
      id={id}
      data-mech="restaurant-menu"
      className={\`restaurant-menu \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--rm-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="restaurant-menu__inner">
        <header className="restaurant-menu__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="restaurant-menu__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="restaurant-menu__title"
          >
            {title}
          </h2>
          {text && <p className="restaurant-menu__text">{text}</p>}
        </header>

        <div className="restaurant-menu__bar">
          <div
            ref={tabsRef}
            className="restaurant-menu__tabs"
            role="tablist"
            aria-label="Menu sections"
            onKeyDown={onKey}
          >
            {categories.map((c, i) => (
              <button
                data-m="key"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                key={c.name}
                type="button"
                role="tab"
                className="restaurant-menu__tab"
                aria-selected={i === tab}
                tabIndex={i === tab ? 0 : -1}
                data-on={i === tab || undefined}
                onClick={() => setTab(i)}
              >
                {c.name}
              </button>
            ))}
            <span
              data-m="gone"
              className="restaurant-menu__marker"
              aria-hidden="true"
              style={{ transform: \`translateX(\${marker.x}px)\`, width: marker.w }}
            />
          </div>

          {filters && (
            <div className="restaurant-menu__filters" role="group" aria-label="Dietary filters">
              {DIETS.map((d) => (
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  key={d.key}
                  type="button"
                  className="restaurant-menu__filter"
                  aria-pressed={want.includes(d.key)}
                  data-on={want.includes(d.key) || undefined}
                  onClick={() => toggle(d.key)}
                >
                  <span className="restaurant-menu__filter-dot" aria-hidden="true" />
                  {d.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          data-m="pane"
          className="restaurant-menu__panel"
          role="tabpanel"
          aria-label={cat?.name}
          key={\`\${tab}-\${want.join()}\`}
        >
          {cat?.note && (
            <p
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="restaurant-menu__cat-note"
            >
              {cat.note}
            </p>
          )}
          {shown.length ? (
            <ul className="restaurant-menu__list">
              {shown.map((it, i) => (
                <li
                  data-m="flap"
                  key={it.name}
                  className="restaurant-menu__item"
                  data-featured={it.featured || undefined}
                  style={{ '--rm-i': i }}
                >
                  <div className="restaurant-menu__line">
                    <h3
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      className="restaurant-menu__name"
                    >
                      {it.name}
                    </h3>
                    <span className="restaurant-menu__dots" aria-hidden="true" />
                    <span
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      className="restaurant-menu__price"
                    >
                      {it.price}
                    </span>
                  </div>
                  {it.description && <p className="restaurant-menu__desc">{it.description}</p>}
                  {(it.featured || (it.tags && it.tags.length > 0)) && (
                    <div className="restaurant-menu__tags">
                      {it.featured && (
                        <span className="restaurant-menu__pick">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
                          </svg>
                          Chef's pick
                        </span>
                      )}
                      {it.tags?.map((t) =>
                        TAGS[t] ? (
                          <abbr
                            style={{
                              fontFamily:
                                'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                            }}
                            key={t}
                            className="restaurant-menu__tag"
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
            <p className="restaurant-menu__empty">
              Nothing in {cat?.name.toLowerCase()} matches those filters. Ask us, we can often adapt a dish.
            </p>
          )}
        </div>

        {(note || buttonLabel) && (
          <div className="restaurant-menu__foot">
            {note && (
              <p data-m="pill" className="restaurant-menu__note">
                {note}
              </p>
            )}
            {buttonLabel && (
              <a data-m="main" className="restaurant-menu__button" href={buttonHref}>
                {buttonLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
`;export{e as default};