var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './LocalBusinessTemplate.css';

/**
 * LocalBusinessTemplate — a whole site for a neighbourhood restaurant, shown
 * as a wood-fired kitchen and wine bar, with sections made only for it: a
 * live "open now" bar, a navbar with the name in the middle and a full-screen
 * menu, a big type hero with photos set inside the words and a turning
 * "Book a table" badge, a marquee of tonight's plates, the story with numbers
 * that count up, a menu whose photo follows the dish you point at, a pinned
 * "night at the restaurant" timeline that scrolls sideways, the chef and the
 * press, guest reviews, a photo wall, a private dining band, a booking card
 * with dates, guests and times that follow the opening hours, live hours and
 * a drawn map, and a footer whose wordmark fills the full width.
 * Change the words, hours and photos right here to fit a café, bakery, bar
 * or shop. Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Fraunces, DM Sans and DM Mono from Google Fonts (set fonts={false}
 * to load your own).
 */

const PHOTO = {
  room: '1767510533362-4d5dbdaaf8c7',
  fire: '1706011465964-7a226eea129a',
  embers: '1785398607645-02d3edd2f81b',
  breadOven: '1785398606272-67715fdb2dd4',
  baker: '1773998578438-1587ba18da61',
  bar: '1709548145082-04d0cde481d4',
  spread: '1785734290864-eca98549d0b6',
  table: '1748540459503-19efc015143b',
  amber: '1705917893723-61df7a61ee2f',
  wine: '1662738221889-2344690f7dc1',
  flatbread: '1653611540493-b3a896319fbf',
  burrata: '1760445528912-60ff18771199',
  artichoke: '1519077336050-4ca5cac9d64f',
  olives: '1755404389864-6f6cc98c29ac',
  octopus: '1764397514746-e58523d0eaff',
  lamb: '1663530761401-15eefb544889',
  bream: '1742189570204-d9ebdb8a7ec0',
  linguine: '1672636401296-72fefd00e745',
  chocolate: '1626803775151-61d756612f97',
  lemon: '1541781550486-81b7a2328578',
  berries: '1620980776848-84ac10194945',
  negroni: '1629145376525-7e990fd32bc9',
  hibiscus: '1644940593626-e5c205c20f19',
  chef: '1689588532679-4bb5fdd8f6d5',
  terrace: '1761773538886-e96d5a45ff49',
  bottles: '1717449581030-7abcb97d846c',
  loaves: '1598390475281-9eb7782fb4cf',
  clams: '1672636401225-ec3d4025a4af',
  flowers: '1773912309963-f4cf04d5d962',
  market: '1760445530191-55f1d7a8cfd6',
};

const WIDTHS = [320, 640, 960, 1400, 2000, 2600];

/** One Unsplash photo at a given width. */
function photo(id, w) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=76&w=\${w}\`;
}

function Pic({ id, alt, max = 2000, sizes = '100vw', eager = false, className = 'lb-pic' }) {
  const widths = WIDTHS.filter((w) => w <= max);
  return (
    <img
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
      className={className}
      src={photo(id, widths[widths.length - 1])}
      srcSet={widths.map((w) => \`\${photo(id, w)} \${w}w\`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}

const ADDRESS = { street: '18 Chapel Street', area: 'Old Town', city: 'Bristol BS1 4QE' };
const PHONE = '+44 117 496 0123';
const SOCIAL = ['Instagram', 'TikTok', 'Google Maps'];

const SPECIALS = [
  [
    { text: 'Wood-roasted octopus', photo: PHOTO.octopus },
    { text: 'Burrata, blood orange', photo: PHOTO.burrata },
    { text: 'Lamb, twelve hours', photo: PHOTO.lamb },
    { text: 'Chocolate tart, sea salt', photo: PHOTO.chocolate },
  ],
  [
    { text: 'Bread baked at dawn', photo: PHOTO.loaves },
    { text: 'Natural wine by the glass', photo: PHOTO.wine },
    { text: 'Long Sunday lunches', photo: PHOTO.terrace },
    { text: 'Olives from Kalamata', photo: PHOTO.olives },
  ],
];

const STORY = [
  'Since 2014 we have cooked on one oak fire, on one corner. We bake ',
  { photo: PHOTO.breadOven, alt: 'Bread baking on the floor of a wood oven' },
  ' bread at dawn, roast over ',
  { photo: PHOTO.fire, alt: 'Flames inside a brick oven' },
  ' glowing embers, and pour ',
  { photo: PHOTO.amber, alt: 'A glass of amber wine' },
  ' wine from small growers we know by name.',
];

const FACTS = [
  { value: 2014, from: 1990, suffix: '', label: 'Lit the oven on this corner' },
  { value: 450, from: 0, suffix: '°', label: 'Oak fire, every night' },
  { value: 12, from: 0, suffix: '', label: 'Farms and growers we buy from' },
  { value: 64, from: 0, suffix: '', label: 'Seats, plus eight at the bar' },
];

const TAGS = { V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten free', '0%': 'No alcohol' };

const MENU = {
  'To start': [
    {
      name: 'Oven flatbread',
      text: 'Whipped feta, chilli honey, za’atar',
      price: '9',
      tags: ['V'],
      photo: PHOTO.flatbread,
      alt: 'Small bowls of dips, flatbread and salad on a wooden table',
    },
    {
      name: 'Burrata',
      text: 'Blood orange, pistachio, new olive oil',
      price: '14',
      tags: ['V', 'GF'],
      photo: PHOTO.burrata,
      alt: 'Olive oil poured over soft cheese in a copper pan',
    },
    {
      name: 'Crisp artichokes',
      text: 'Lemon aioli, parsley, sea salt',
      price: '11',
      tags: ['V'],
      photo: PHOTO.artichoke,
      alt: 'Fried artichokes on a white plate',
    },
    {
      name: 'Warm olives',
      text: 'Orange peel, fennel seed, thyme',
      price: '6',
      tags: ['VG', 'GF'],
      photo: PHOTO.olives,
      alt: 'Bowls of olives with olive leaves on a white cloth',
    },
  ],
  'From the fire': [
    {
      name: 'Wood-roasted octopus',
      text: 'Smoked paprika, potatoes, lemon',
      price: '24',
      tags: ['GF'],
      photo: PHOTO.octopus,
      alt: 'Grilled octopus on a plate beside a glass of rosé',
    },
    {
      name: 'Lamb shoulder',
      text: 'Twelve hours in the oven, salsa verde',
      price: '29',
      tags: ['GF'],
      photo: PHOTO.lamb,
      alt: 'A chef pouring sauce over a plated dish',
    },
    {
      name: 'Whole sea bream',
      text: 'Fennel, capers, brown butter',
      price: '27',
      tags: ['GF'],
      photo: PHOTO.bream,
      alt: 'Fish with herbs on a white plate',
    },
    {
      name: 'Linguine vongole',
      text: 'Clams, white wine, garlic, chilli',
      price: '22',
      photo: PHOTO.linguine,
      alt: 'A plate of linguine with clams and prawns',
    },
  ],
  Sweet: [
    {
      name: 'Chocolate tart',
      text: 'Sea salt, crème fraîche, orange zest',
      price: '10',
      tags: ['V'],
      photo: PHOTO.chocolate,
      alt: 'A dark chocolate tart with pistachio and orange',
    },
    {
      name: 'Lemon tart',
      text: 'Torched meringue, shortbread',
      price: '9',
      tags: ['V'],
      photo: PHOTO.lemon,
      alt: 'A small lemon tart topped with meringue',
    },
    {
      name: 'Summer berry tart',
      text: 'Vanilla custard, almond pastry',
      price: '10',
      tags: ['V'],
      photo: PHOTO.berries,
      alt: 'A tart covered in strawberries and blueberries',
    },
  ],
  Drinks: [
    {
      name: 'House negroni',
      text: 'Gin, bitter, vermouth, burnt orange',
      price: '13',
      photo: PHOTO.negroni,
      alt: 'A red cocktail over ice on a bar',
    },
    {
      name: 'Natural wine',
      text: 'Ask what we are pouring tonight',
      price: '11',
      photo: PHOTO.wine,
      alt: 'A glass of wine on a table',
    },
    {
      name: 'Amber wine',
      text: 'Skin-contact white from Georgia',
      price: '12',
      photo: PHOTO.amber,
      alt: 'A glass of amber wine on a dark table',
    },
    {
      name: 'Hibiscus soda',
      text: 'Rose, lime, no alcohol',
      price: '6',
      tags: ['0%'],
      photo: PHOTO.hibiscus,
      alt: 'A pink drink in a glass on a wooden table',
    },
  ],
};

const NIGHT = [
  {
    time: '16:00',
    title: 'The oven is lit',
    text: 'Oak logs, one long match and two hours of patience before the first tray goes in.',
    photo: PHOTO.fire,
    alt: 'Flames inside a brick oven',
  },
  {
    time: '17:30',
    title: 'Doors open',
    text: 'Candles on, records on. The bar takes walk-ins all night.',
    photo: PHOTO.bar,
    alt: 'A dim restaurant with a long bar',
  },
  {
    time: '18:30',
    title: 'First bread out',
    text: 'Sourdough straight off the oven floor, with olive oil from Crete.',
    photo: PHOTO.breadOven,
    alt: 'Bread baking in a wood oven',
  },
  {
    time: '20:00',
    title: 'Plates to share',
    text: 'Small plates land in waves, so the table never goes quiet.',
    photo: PHOTO.spread,
    alt: 'A table full of small plates and drinks',
  },
  {
    time: '22:00',
    title: 'One more glass',
    text: 'Ask what the team is drinking. It is usually something amber and Georgian.',
    photo: PHOTO.wine,
    alt: 'A glass of white wine',
  },
  {
    time: '23:30',
    title: 'Embers',
    text: 'The oven cools, the last tart goes out, and tomorrow’s dough begins to rise.',
    photo: PHOTO.embers,
    alt: 'Glowing embers and logs in a wood oven',
  },
];

const CHEF = {
  name: 'Luca Ferraro',
  role: 'Chef and owner',
  quote: 'Fire does most of the work. My job is to choose good things, then stay out of their way.',
};

const PRESS = [
  { name: 'The Weekend Table', note: '“The neighbourhood spot of the year.”' },
  { name: 'City Eats Guide', note: 'Four stars, 2026' },
  { name: 'Ember & Salt', note: 'Podcast, episode 41' },
];

const RATING = { score: '4.9', count: '1,240' };
const REVIEWS = [
  {
    text: 'The octopus alone is worth the trip. Warm room, kind staff, and they found us two seats at the bar on a busy Friday.',
    name: 'Priya S.',
    when: '2 weeks ago',
  },
  {
    text: 'We came for a birthday and stayed until the embers. The lamb falls apart and the wine list is full of surprises.',
    name: 'Tom W.',
    when: '1 month ago',
  },
  {
    text: 'Best bread in the city, and I will argue with anyone about it. The chocolate tart is now a weekly habit.',
    name: 'Elena M.',
    when: '3 days ago',
  },
];

const GALLERY = [
  { photo: PHOTO.terrace, alt: 'Tables set outside a warm orange wall', caption: 'The terrace', size: 'a' },
  { photo: PHOTO.bottles, alt: 'Bottles of natural wine on a table', caption: 'Bottles to share', size: 'b' },
  { photo: PHOTO.negroni, alt: 'A red cocktail over ice on a bar', caption: 'Aperitivo hour', size: 'c' },
  { photo: PHOTO.clams, alt: 'Clams, pasta and a glass of wine on a table', caption: 'Friday lunch', size: 'd' },
  { photo: PHOTO.flowers, alt: 'A table set with flowers, plates and glasses', caption: 'The long table', size: 'e' },
  {
    photo: PHOTO.market,
    alt: 'Garlic, tomatoes, cheese and olive oil on a board',
    caption: 'From the market',
    size: 'f',
  },
];

/** Opening hours by day, Sunday first, in 24-hour time. null means closed. */
const HOURS = [
  { day: 'Sunday', open: 12, close: 21 },
  { day: 'Monday', open: null, close: null },
  { day: 'Tuesday', open: 17, close: 23 },
  { day: 'Wednesday', open: 17, close: 23 },
  { day: 'Thursday', open: 17, close: 23 },
  { day: 'Friday', open: 12, close: 24 },
  { day: 'Saturday', open: 12, close: 24 },
];

const MAX_GUESTS = 12;

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400..600&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&display=swap';

const clockHour = (h) => {
  if (h === 24) return 'midnight';
  if (h === 12) return 'noon';
  return \`\${h % 12 || 12} \${h >= 12 ? 'pm' : 'am'}\`;
};

/** Whether the place is open at a given time, and a short line that says so. */
function openState(now) {
  if (!now) return { open: false, line: 'Open Tuesday to Sunday' };
  const day = now.getDay();
  const t = now.getHours() + now.getMinutes() / 60;
  const today = HOURS[day];
  if (today.open !== null && today.close !== null && t >= today.open && t < today.close) {
    return { open: true, line: \`Open now · until \${clockHour(today.close)}\` };
  }
  if (today.open !== null && t < today.open)
    return { open: false, line: \`Closed · opens \${clockHour(today.open)} today\` };
  for (let i = 1; i <= 7; i++) {
    const next = HOURS[(day + i) % 7];
    if (next.open !== null) {
      const when = i === 1 ? 'tomorrow' : next.day;
      return { open: false, line: \`Closed · opens \${when} at \${clockHour(next.open)}\` };
    }
  }
  return { open: false, line: 'Closed' };
}

/** Text colour that reads on the accent: dark ink on light accents, cream on dark ones. */
function inkOn(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#14110d';
  const full = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32 ? '#14110d' : '#fbf6ee';
}

function useFonts(on) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

/** The current time, updated every 30 seconds. null until the page runs in a browser. */
function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return now;
}

/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */
function useReveal(root) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

/**
 * Scroll effects, once per frame:
 * - --lb-p on every [data-scroll]: 0 when its top meets the bottom of the view, 1 when its bottom leaves the top.
 * - a [data-pin] section gets the height it needs to slide its [data-pin-track] sideways while it stays pinned.
 * - --lb-vh on the root: the height of the view, for parts that fill it.
 * Also reports whether the page has scrolled, for the navbar.
 */
function useScrollFx(root, scrollContainer, onScrolled) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll('[data-scroll]'));
    const pins = Array.from(el.querySelectorAll('[data-pin]'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const view = () =>
      !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();

    const measure = () => {
      const v = view();
      el.style.setProperty('--lb-vh', \`\${Math.round(v.height)}px\`);
      const wide = el.clientWidth >= 760 && !still.matches;
      pins.forEach((pin) => {
        const track = pin.querySelector('[data-pin-track]');
        const stage = track?.parentElement;
        if (!track || !stage) return;
        // Measure to the end of the last card plus the end padding (scrollWidth leaves the padding out).
        const last = track.lastElementChild;
        const end = last
          ? last.offsetLeft - track.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight)
          : 0;
        const distance = Math.max(0, Math.round(end - track.clientWidth));
        const on = wide && distance > 0;
        pin.dataset['pinned'] = on ? 'true' : 'false';
        pin.dataset['distance'] = String(distance);
        pin.style.height = on ? \`\${Math.round(distance + v.height)}px\` : '';
      });
    };

    const update = () => {
      frame = 0;
      const v = view();
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--lb-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (v.top + v.height - r.top) / (v.height + r.height);
        item.style.setProperty('--lb-p', Math.min(1, Math.max(0, p)).toFixed(4));
      });
      pins.forEach((pin) => {
        const track = pin.querySelector('[data-pin-track]');
        if (!track) return;
        if (pin.dataset['pinned'] !== 'true') {
          track.style.transform = '';
          pin.style.setProperty('--lb-pin', '0');
          return;
        }
        const r = pin.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (v.top - r.top) / Math.max(1, r.height - v.height)));
        pin.style.setProperty('--lb-pin', p.toFixed(4));
        track.style.transform = \`translate3d(\${(-p * Number(pin.dataset['distance'] || 0)).toFixed(1)}px,0,0)\`;
      });
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      measure();
      queue();
    };
    measure();
    update();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    ro?.observe(el);
    document.fonts?.ready.then(resize);
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      ro?.disconnect();
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', resize);
    };
  }, [root, scrollContainer, onScrolled]);
}

/** A number that counts up the first time it scrolls into view. */
function CountUp({ value, from = 0, suffix = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    setShown(from);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t) => {
          const k = Math.min(1, Math.max(0, (t - start) / 1600));
          setShown(Math.round(from + (value - from) * (1 - (1 - k) ** 4)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, from]);
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

/** The business name, with an italic ampersand when it has one. */
function Brand({ text }) {
  return (
    <>
      {text.split('&').map((part, i) => (
        <span key={i}>
          {i > 0 && <em className="lb-amp">&amp;</em>}
          {part}
        </span>
      ))}
    </>
  );
}

/** A big wordmark that always fills the full width, whatever the name. */
function Wordmark({ text }) {
  const ref = useRef(null);
  const [box, setBox] = useState('0 -80 1000 100');
  useLayoutEffect(() => {
    const fit = () => {
      const b = ref.current?.getBBox();
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);
    };
    fit();
    // Measure again once the web fonts arrive, since they change the width of the word.
    const fonts = document.fonts;
    fonts?.ready.then(fit);
    fonts?.addEventListener('loadingdone', fit);
    const late = window.setTimeout(fit, 1500);
    return () => {
      fonts?.removeEventListener('loadingdone', fit);
      window.clearTimeout(late);
    };
  }, [text]);
  return (
    <svg className="lb-wordmark" viewBox={box} aria-hidden="true">
      <text ref={ref} x="0" y="0">
        {text.split('&').map((part, i) => (
          <tspan key={i}>
            {i > 0 && <tspan className="lb-wordmark__amp">&amp;</tspan>}
            {part}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

/** A small drawn map of the streets around the restaurant, coloured by the theme. */
function StreetMap({ label }) {
  const blocks = [
    [20, 20, 150, 90],
    [190, 20, 110, 90],
    [340, 20, 130, 60],
    [490, 20, 90, 120],
    [20, 130, 90, 60],
    [130, 130, 170, 60],
    [340, 100, 130, 90],
    [130, 230, 80, 70],
    [230, 230, 70, 50],
    [490, 160, 90, 90],
    [20, 230, 90, 80],
    [340, 230, 130, 60],
    [490, 270, 90, 50],
  ];
  return (
    <svg
      className="lb-map__svg"
      viewBox="0 0 600 420"
      role="img"
      aria-label={\`Map showing \${label} on \${ADDRESS.street}\`}
    >
      <rect width="600" height="420" className="lb-map__ground" />
      {blocks.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="6" className={i === 5 ? 'lb-map__park' : 'lb-map__block'} />
      ))}
      <path d="M-10 372 C 120 340, 220 410, 330 352 S 520 320, 610 350" className="lb-map__river" />
      <path d="M320 0 V 420" className="lb-map__road" />
      <path d="M0 210 H 600" className="lb-map__road" />
      <text x="330" y="404" className="lb-map__street">
        Chapel St
      </text>
      <text x="20" y="204" className="lb-map__street">
        Market Row
      </text>
      <g transform="translate(320 210)">
        <circle r="34" className="lb-map__pulse" />
        <circle r="13" className="lb-map__pin" />
        <circle r="4.5" className="lb-map__pin-dot" />
      </g>
    </svg>
  );
}

function Stars() {
  return (
    <span className="lb-stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
        </svg>
      ))}
    </span>
  );
}

const Arrow = () => (
  <svg className="lb-arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const pad = (n) => String(n).padStart(2, '0');
const dayKey = (d) => \`\${d.getFullYear()}-\${pad(d.getMonth() + 1)}-\${pad(d.getDate())}\`;
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
const tabId = (s) => \`lb-tab-\${s.replace(/\\W+/g, '-')}\`;

/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form) {
  const values = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
      continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key =
      el.name ||
      (el.type === 'email'
        ? 'email'
        : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

/**
 * While the phone menu is open Tab stays in it and on its button, Escape closes it and goes back to the button,
 * and the page behind it does not scroll.
 */
function useMenuTrap(root, open, close) {
  const end = useRef(close);
  useEffect(() => {
    end.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const button = root.current?.querySelector('[data-menu-button]');
    const panel = document.getElementById(button?.getAttribute('aria-controls') ?? '');
    if (!button || !panel || !button.getClientRects().length) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') {
        end.current();
        button.focus();
      }
      if (e.key !== 'Tab') return;
      const stops = [button, ...panel.querySelectorAll('a[href], button:not(:disabled), input')].filter(
        (el) => el.getClientRects().length,
      );
      const at = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    // A link closes the menu, so focus goes on to the section it leads to.
    const follow = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      window.setTimeout(() => {
        const at = document.activeElement;
        if (at && at !== document.body && !panel.contains(at)) return;
        if (target && !target.matches('a, button, input, [tabindex]')) {
          target.tabIndex = -1;
          target.style.outline = 'none';
        }
        (target ?? button).focus({ preventScroll: true });
      }, 80);
    };
    const resize = () => !button.getClientRects().length && end.current();
    window.addEventListener('keydown', key);
    window.addEventListener('resize', resize);
    panel.addEventListener('click', follow);
    return () => {
      page.style.overflow = before;
      window.removeEventListener('keydown', key);
      window.removeEventListener('resize', resize);
      panel.removeEventListener('click', follow);
    };
  }, [open, root]);
}

/** Arrow keys, Home and End move between the tabs of a tab list. */
function tabKeys(e) {
  const tabs = Array.from(e.currentTarget.querySelectorAll('[role="tab"]'));
  const at = tabs.indexOf(document.activeElement);
  const steps = {
    ArrowRight: at + 1,
    ArrowDown: at + 1,
    ArrowLeft: at - 1,
    ArrowUp: at - 1,
    Home: 0,
    End: tabs.length - 1,
  };
  const to = steps[e.key];
  if (at < 0 || to === undefined) return;
  e.preventDefault();
  const next = tabs[(to + tabs.length) % tabs.length];
  next?.focus();
  next?.click();
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }) {
  return (
    <button
      type="button"
      data-cg-pause=""
      aria-label={held ? 'Play animation' : 'Pause animation'}
      style={style}
      onClick={onToggle}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

/** @param {Record<string, any>} props */
export default function LocalBusinessTemplate({
  brand = 'Olive & Ash',
  theme = 'dark',
  decoration = 'default',
  accent = '#C3CE6C',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  const [held, setHeld] = useState(false);
  const root = useRef(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name, form, chosen, done) => {
    if (sending.current) return;
    const place = form?.parentElement;
    const values = { ...readForm(form), ...chosen };
    setNotice('');
    if (onSubmit) {
      sending.current = true;
      try {
        await onSubmit(name, values);
      } catch {
        setNotice('That did not go through. Please try again.');
        return;
      } finally {
        sending.current = false;
      }
    } else setNotice('Demo form: nothing was sent. Connect it with the onSubmit prop.');
    done();
    // The form is often replaced by its answer. Move focus there, so keyboard users keep their place.
    window.setTimeout(() => {
      const answer = place?.querySelector('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight)
        answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useMenuTrap(root, menuOpen, () => setMenuOpen(false));
  const [tab, setTab] = useState(Object.keys(MENU)[0]);
  const [dish, setDish] = useState(0);
  const [review, setReview] = useState(0);
  const [day, setDay] = useState('');
  const [guests, setGuests] = useState(2);
  const [slot, setSlot] = useState('');
  const [booked, setBooked] = useState(false);
  const [joined, setJoined] = useState(false);
  const now = useNow();
  useFonts(fonts);
  useReveal(root);
  useScrollFx(root, scrollContainer, setScrolled);

  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setReview((i) => (i + 1) % REVIEWS.length), 7000);
    return () => window.clearTimeout(id);
  }, [review, held]);

  const status = openState(now);
  const today = now ? now.getDay() : -1;
  const todayHours = today >= 0 ? HOURS[today] : null;
  const todayLine = !todayHours
    ? 'Tuesday to Sunday'
    : todayHours.open === null || todayHours.close === null
      ? 'Closed today'
      : \`\${clockHour(todayHours.open)} to \${clockHour(todayHours.close)}\`;

  // The next 10 days, with the evening times you can book on each.
  const days = now
    ? Array.from({ length: 10 }, (_, i) => {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        const h = HOURS[d.getDay()];
        const times = [];
        if (h.open !== null && h.close !== null) {
          const soonest = now.getHours() + now.getMinutes() / 60 + 1;
          for (let t = Math.max(h.open, 17); t <= h.close - 1.5; t += 0.5) {
            if (i > 0 || t > soonest) times.push(\`\${pad(Math.floor(t))}:\${t % 1 ? '30' : '00'}\`);
          }
        }
        return {
          key: dayKey(d),
          weekday: i === 0 ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' }),
          date: d.getDate(),
          month: d.toLocaleDateString('en-GB', { month: 'short' }),
          long: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),
          times,
        };
      })
    : [];
  const chosen = days.find((d) => d.key === day && d.times.length) ?? days.find((d) => d.times.length);
  const time = chosen?.times.includes(slot) ? slot : (chosen?.times[Math.min(4, chosen.times.length - 1)] ?? '');

  const book = (e) => {
    e.preventDefault();
    if (chosen && time)
      void deliver('booking', e.currentTarget, { date: chosen.key, time, guests: String(guests) }, () =>
        setBooked(true),
      );
  };
  const join = (e) => {
    e.preventDefault();
    void deliver('newsletter', e.currentTarget, {}, () => setJoined(true));
  };

  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--lb-tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty('--lb-ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty('--lb-tx', '0');
    e.currentTarget.style.setProperty('--lb-ty', '0');
  };

  const dishes = MENU[tab];
  const active = dishes[Math.min(dish, dishes.length - 1)];
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const handle = slug(brand);
  const email = \`tables@\${handle}.com\`;
  const links = [
    { label: 'Menu', href: '#menu' },
    { label: 'Story', href: '#story' },
    { label: 'Private dining', href: '#events' },
    { label: 'Visit', href: '#visit' },
  ];
  const close = () => setMenuOpen(false);

  return (
    <div
      ref={root}
      className={\`local-business-template \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--lb-accent': \`var(--cg-accent, \${accent})\`,
        '--lb-on-accent': \`var(--cg-on-accent, \${inkOn(accent)})\`,
      }}
    >
      <div className="lb-topbar">
        <span className="lb-status" data-open={status.open ? 'true' : 'false'}>
          <i aria-hidden="true" />
          {status.line}
        </span>
        <span className="lb-topbar__mid">Wood-fired kitchen &amp; wine bar</span>
        <span className="lb-topbar__end">
          {ADDRESS.street}, {ADDRESS.area}
        </span>
      </div>

      <header className="lb-nav" data-scrolled={scrolled ? '' : undefined} data-open={menuOpen ? '' : undefined}>
        <nav className="lb-nav__links" aria-label="Main">
          {links.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} className="lb-nav__link">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          href="#top"
          className="lb-nav__brand"
          aria-label={\`\${brand}, back to top\`}
          onClick={close}
        >
          <Brand text={brand} />
        </a>
        <div className="lb-nav__end">
          <a href="#visit" className="lb-nav__link lb-nav__visit">
            Visit
          </a>
          <a href="#book" className="lb-btn lb-btn--accent lb-nav__cta" onClick={close}>
            Book a table
          </a>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="lb-nav__toggle"
            data-menu-button=""
            aria-expanded={menuOpen}
            aria-controls="lb-overlay"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="lb-nav__toggle-label">{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="lb-nav__toggle-icon" aria-hidden="true" />
          </button>
        </div>
        <div className="lb-overlay" id="lb-overlay" aria-hidden={!menuOpen} inert={!menuOpen}>
          <ol className="lb-overlay__links">
            {links.map((l, i) => (
              <li key={l.href} style={{ '--lb-i': i }}>
                <a href={l.href} onClick={close}>
                  <span className="lb-overlay__num">{pad(i + 1)}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="lb-overlay__foot">
            <p>
              <span className="lb-status" data-open={status.open ? 'true' : 'false'}>
                <i aria-hidden="true" />
                {status.line}
              </span>
              <br />
              {ADDRESS.street}, {ADDRESS.area}
            </p>
            <a href="#book" className="lb-btn lb-btn--accent" onClick={close}>
              Book a table <Arrow />
            </a>
          </div>
        </div>
      </header>

      <main className="lb-main">
        {/* Hero: the headline, with photos set inside the words */}
        <section className="lb-hero" id="top" aria-labelledby="lb-hero-title">
          <h1
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="lb-hero__title"
            id="lb-hero-title"
          >
            <span className="lb-hero__line" style={{ '--lb-i': 0 }}>
              <span>Cooked over</span>
            </span>
            <span className="lb-hero__line lb-hero__line--right" style={{ '--lb-i': 1 }}>
              <span>
                <span className="lb-inline-photo lb-inline-photo--wide" aria-hidden="true">
                  <Pic id={PHOTO.fire} alt="" max={960} sizes="30vw" eager />
                </span>{' '}
                <em>fire,</em> poured
              </span>
            </span>
            <span className="lb-hero__line" style={{ '--lb-i': 2 }}>
              <span>
                with <em>care</em>{' '}
                <span className="lb-inline-photo" aria-hidden="true">
                  <Pic id={PHOTO.amber} alt="" max={640} sizes="20vw" eager />
                </span>
              </span>
            </span>
          </h1>

          <div className="lb-hero__intro">
            <p>
              A wood-fired kitchen and natural wine bar in {ADDRESS.area}. Small plates, long tables and bread from the
              oven, every night.
            </p>
            <div className="lb-hero__actions">
              <a href="#book" className="lb-btn lb-btn--accent">
                Book a table <Arrow />
              </a>
              <a href="#menu" className="lb-btn lb-btn--ghost">
                See the menu
              </a>
            </div>
          </div>

          <figure className="lb-hero__media" data-scroll>
            <div className="lb-hero__frame">
              <Pic id={PHOTO.room} alt={\`Guests at candlelit tables inside \${brand}\`} sizes="100vw" eager />
            </div>
            <a href="#book" className="lb-badge" aria-label="Book a table">
              <svg
                className="lb-badge__ring"
                style={{ animationPlayState: held ? 'paused' : undefined }}
                viewBox="0 0 200 200"
                aria-hidden="true"
              >
                <defs>
                  <path id="lb-badge-path" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0" />
                </defs>
                <text>
                  <textPath href="#lb-badge-path">Book a table · Walk-ins at the bar · </textPath>
                </text>
              </svg>
              <span className="lb-badge__core" aria-hidden="true">
                <Arrow />
              </span>
            </a>
            <figcaption className="lb-hero__strip">
              <span>
                <b>Tonight</b> Wood-roasted octopus
              </span>
              <span>
                <b>Kitchen</b> {todayLine}
              </span>
              <span>
                <b>Walk-ins</b> Always a few seats at the bar
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Tonight's plates, moving */}
        <section className="lb-marquee" aria-label="Tonight’s plates">
          {SPECIALS.map((row, r) => (
            <div key={r} className="lb-marquee__row" data-reverse={r % 2 ? '' : undefined}>
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  className="lb-marquee__track"
                  aria-hidden={copy === 1}
                  style={{ animationPlayState: held ? 'paused' : undefined }}
                >
                  {row.map((s) => (
                    <li key={s.text}>
                      <span className="lb-marquee__dot">
                        <Pic id={s.photo} alt="" max={320} sizes="120px" />
                      </span>
                      {s.text}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px 16px' }}>
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
          </div>
        </section>

        {/* The story */}
        <section className="lb-story" id="story" aria-labelledby="lb-story-title">
          <div className="lb-label" data-reveal>
            <span>01</span> Our story
          </div>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="lb-story__text"
            id="lb-story-title"
            data-reveal
          >
            {STORY.map((part, i) =>
              typeof part === 'string' ? (
                <span key={i}>{part}</span>
              ) : (
                <span key={i} className="lb-inline-photo lb-inline-photo--story">
                  <Pic id={part.photo} alt={part.alt} max={640} sizes="18vw" />
                </span>
              ),
            )}
          </h2>
          <dl className="lb-facts">
            {FACTS.map((f, i) => (
              <div key={f.label} className="lb-fact" data-reveal style={{ '--lb-i': i }}>
                <dt>{f.label}</dt>
                <dd>
                  <CountUp value={f.value} from={f.from} suffix={f.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="lb-story__photos">
            <figure className="lb-story__photo lb-story__photo--big" data-scroll>
              <Pic
                id={PHOTO.baker}
                alt="A cook smiling beside the glowing wood oven"
                sizes="(min-width: 900px) 55vw, 100vw"
              />
              <figcaption>The oven, an hour before service</figcaption>
            </figure>
            <figure className="lb-story__photo lb-story__photo--small" data-scroll>
              <Pic
                id={PHOTO.loaves}
                alt="Sourdough loaves on a wooden table"
                max={1400}
                sizes="(min-width: 900px) 30vw, 60vw"
              />
              <figcaption>Sourdough, 48 hours</figcaption>
            </figure>
            <p className="lb-story__note" data-reveal>
              We buy whole animals and whole crates, so the menu changes with what arrives. When something sells out,
              that is how it should be.
            </p>
          </div>
        </section>

        {/* The menu, with a photo that follows the dish you point at */}
        <section className="lb-menu" id="menu" aria-labelledby="lb-menu-title">
          <div className="lb-head">
            <div className="lb-label" data-reveal>
              <span>02</span> The menu
            </div>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="lb-h2"
              id="lb-menu-title"
              data-reveal
            >
              Simple plates, <em>big fire</em>
            </h2>
          </div>
          <div className="lb-menu__tabs" role="tablist" aria-label="Menu sections" onKeyDown={tabKeys}>
            {Object.keys(MENU).map((name) => (
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={name}
                type="button"
                role="tab"
                id={tabId(name)}
                aria-selected={tab === name}
                tabIndex={tab === name ? 0 : -1}
                aria-controls="lb-menu-panel"
                className="lb-menu__tab"
                onClick={() => {
                  setTab(name);
                  setDish(0);
                }}
              >
                {name}
                <sup>{MENU[name].length}</sup>
              </button>
            ))}
          </div>
          <div className="lb-menu__body">
            <ol className="lb-menu__list" id="lb-menu-panel" role="tabpanel" aria-labelledby={tabId(tab)} key={tab}>
              {dishes.map((d, i) => (
                <li
                  key={d.name}
                  className="lb-dish"
                  data-active={i === dish ? '' : undefined}
                  style={{ '--lb-i': i }}
                  onPointerEnter={() => setDish(i)}
                  onFocus={() => setDish(i)}
                  tabIndex={0}
                >
                  <span className="lb-dish__thumb" aria-hidden="true">
                    <Pic id={d.photo} alt="" max={320} sizes="96px" />
                  </span>
                  <span className="lb-dish__num">{pad(i + 1)}</span>
                  <span className="lb-dish__main">
                    <span className="lb-dish__name">
                      {d.name}
                      {d.tags?.map((t) => (
                        <abbr key={t} className="lb-dish__tag" title={TAGS[t]}>
                          {t}
                        </abbr>
                      ))}
                    </span>
                    <span className="lb-dish__text">{d.text}</span>
                  </span>
                  <span className="lb-dish__dots" aria-hidden="true" />
                  <span
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="lb-dish__price"
                  >
                    £{d.price}
                  </span>
                </li>
              ))}
            </ol>
            <figure className="lb-menu__photo">
              {dishes.map((d, i) => (
                <Pic
                  key={\`\${tab}-\${d.name}\`}
                  id={d.photo}
                  alt={i === dish ? d.alt : ''}
                  max={1400}
                  sizes="(min-width: 900px) 38vw, 1px"
                  className={i === dish ? 'lb-pic lb-menu__shot lb-is-on' : 'lb-pic lb-menu__shot'}
                />
              ))}
              <figcaption>
                <span>{active.name}</span>
                <span>£{active.price}</span>
              </figcaption>
            </figure>
          </div>
          <p className="lb-menu__note">
            The menu changes with the seasons. Tell us about allergies when you book and the kitchen will look after
            you.
          </p>
        </section>

        {/* A night at the restaurant: pinned, slides sideways as you scroll */}
        <section className="lb-night" data-pin aria-labelledby="lb-night-title">
          <div className="lb-night__stage">
            <div className="lb-night__head">
              <div className="lb-label">
                <span>03</span> A night here
              </div>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="lb-h2"
                id="lb-night-title"
              >
                From the first match <em>to the last ember</em>
              </h2>
              <div className="lb-night__progress" aria-hidden="true">
                <i />
              </div>
            </div>
            <ol className="lb-night__track" data-pin-track>
              {NIGHT.map((n, i) => (
                <li key={n.time} className="lb-hour">
                  <div className="lb-hour__photo">
                    <Pic id={n.photo} alt={n.alt} max={1400} sizes="(min-width: 760px) 34vw, 80vw" />
                  </div>
                  <div className="lb-hour__meta">
                    <time className="lb-hour__time">{n.time}</time>
                    <span>
                      {pad(i + 1)} / {pad(NIGHT.length)}
                    </span>
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="lb-hour__title"
                  >
                    {n.title}
                  </h3>
                  <p className="lb-hour__text">{n.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The chef and the press */}
        <section className="lb-chef" aria-labelledby="lb-chef-title">
          <figure className="lb-chef__photo" onPointerMove={tilt} onPointerLeave={untilt}>
            <Pic
              id={PHOTO.chef}
              alt={\`\${CHEF.name}, \${CHEF.role.toLowerCase()}\`}
              max={1400}
              sizes="(min-width: 900px) 40vw, 100vw"
            />
          </figure>
          <div className="lb-chef__body">
            <div className="lb-label" data-reveal>
              <span>04</span> The kitchen
            </div>
            <blockquote className="lb-chef__quote" data-reveal>
              <p id="lb-chef-title">“{CHEF.quote}”</p>
              <footer>
                <span className="lb-chef__name">{CHEF.name}</span>
                <span>{CHEF.role}</span>
              </footer>
            </blockquote>
            <ul className="lb-press" aria-label="In the press">
              {PRESS.map((p, i) => (
                <li key={p.name} data-reveal style={{ '--lb-i': i }}>
                  <span className="lb-press__name">{p.name}</span>
                  <span className="lb-press__note">{p.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Reviews */}
        <section className="lb-reviews" aria-labelledby="lb-reviews-title">
          <div className="lb-reviews__score" data-reveal>
            <span className="lb-reviews__big">{RATING.score}</span>
            <Stars />
            <p id="lb-reviews-title">From {RATING.count} guest reviews on Google</p>
          </div>
          <div className="lb-reviews__quotes">
            <div className="lb-reviews__stack">
              {REVIEWS.map((r, i) => (
                <figure
                  key={r.name}
                  className="lb-review"
                  data-on={i === review ? '' : undefined}
                  aria-hidden={i !== review}
                >
                  <blockquote>
                    <p>“{r.text}”</p>
                  </blockquote>
                  <figcaption>
                    <span className="lb-review__name">{r.name}</span>
                    <span>{r.when}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="lb-reviews__dots" role="group" aria-label="Choose a review">
              {REVIEWS.map((r, i) => (
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={r.name}
                  type="button"
                  aria-label={\`Review by \${r.name}\`}
                  aria-pressed={i === review}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHeld(true)}
                  onClick={() => setReview(i)}
                >
                  <i />
                </button>
              ))}
              <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 12 }} />
            </div>
          </div>
        </section>

        {/* Photo wall */}
        <section className="lb-wall" aria-labelledby="lb-wall-title">
          <div className="lb-wall__head">
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="lb-h2"
              id="lb-wall-title"
              data-reveal
            >
              Come as <em>you are</em>
            </h2>
            <a className="lb-link" href="#top" data-reveal>
              @{handle} <Arrow />
            </a>
          </div>
          <div className="lb-wall__grid">
            {GALLERY.map((g, i) => (
              <figure
                key={g.caption}
                className="lb-wall__item"
                data-size={g.size}
                data-reveal
                style={{ '--lb-i': i % 3 }}
              >
                <Pic id={g.photo} alt={g.alt} max={1400} sizes="(min-width: 900px) 33vw, 50vw" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Private dining */}
        <section className="lb-events" id="events" data-scroll aria-labelledby="lb-events-title">
          <div className="lb-events__bg">
            <Pic id={PHOTO.table} alt="" sizes="100vw" />
          </div>
          <div className="lb-events__body">
            <div className="lb-label">
              <span>05</span> Private dining
            </div>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="lb-events__title"
              id="lb-events-title"
            >
              One long table, <em>for up to 24</em>
            </h2>
            <p>
              Birthdays, rehearsal dinners and team nights. The back room seats 24 around one oak table, with a set menu
              built around the fire and wine chosen by our team.
            </p>
            <a className="lb-btn lb-btn--light" href={\`mailto:\${email}?subject=Private%20dining\`}>
              Plan an event <Arrow />
            </a>
          </div>
        </section>

        {/* Visit and book */}
        <section className="lb-visit" id="visit" aria-labelledby="lb-visit-title">
          <div className="lb-head">
            <div className="lb-label" data-reveal>
              <span>06</span> Visit
            </div>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="lb-h2"
              id="lb-visit-title"
              data-reveal
            >
              Pull up <em>a chair</em>
            </h2>
          </div>
          <div className="lb-visit__grid">
            <form className="lb-book" id="book" onSubmit={book} aria-label="Book a table">
              {booked && chosen ? (
                <div className="lb-book__done" role="status">
                  <span className="lb-book__check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                    Your table is held
                  </h3>
                  <p>
                    {guests} {guests === 1 ? 'guest' : 'guests'} on {chosen.long} at {time}. We will text you to
                    confirm.
                  </p>
                  <button
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    type="button"
                    className="lb-btn lb-btn--ghost"
                    onClick={() => setBooked(false)}
                  >
                    Change booking
                  </button>
                </div>
              ) : (
                <>
                  <div className="lb-book__top">
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                      Book a table
                    </h3>
                    <span className="lb-status" data-open={status.open ? 'true' : 'false'}>
                      <i aria-hidden="true" />
                      {status.line}
                    </span>
                  </div>
                  <fieldset className="lb-book__field">
                    <legend>Date</legend>
                    <div className="lb-book__days">
                      {days.length
                        ? days.map((d) => (
                            <button
                              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                              key={d.key}
                              type="button"
                              className="lb-book__day"
                              aria-pressed={chosen?.key === d.key}
                              disabled={!d.times.length}
                              onClick={() => setDay(d.key)}
                              aria-label={d.times.length ? d.long : \`\${d.long}, closed\`}
                            >
                              <span>{d.weekday}</span>
                              <b>{d.date}</b>
                              <span>{d.times.length ? d.month : 'Closed'}</span>
                            </button>
                          ))
                        : Array.from({ length: 10 }, (_, i) => (
                            <span key={i} className="lb-book__day lb-book__day--ghost" />
                          ))}
                    </div>
                  </fieldset>
                  <div className="lb-book__row">
                    <fieldset className="lb-book__field">
                      <legend>Guests</legend>
                      <div className="lb-stepper">
                        <button
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          type="button"
                          aria-label="One guest fewer"
                          aria-disabled={guests <= 1 || undefined}
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        >
                          −
                        </button>
                        <output aria-live="polite">
                          {guests} {guests === 1 ? 'guest' : 'guests'}
                        </output>
                        <button
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          type="button"
                          aria-label="One guest more"
                          aria-disabled={guests >= MAX_GUESTS || undefined}
                          onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                        >
                          +
                        </button>
                      </div>
                    </fieldset>
                    <p className="lb-book__hint">
                      {guests > 8
                        ? 'For 9 or more, we will call you to plan the table.'
                        : 'Tables are yours for two hours.'}
                    </p>
                  </div>
                  <fieldset className="lb-book__field">
                    <legend>Time</legend>
                    <div className="lb-book__times">
                      {chosen?.times.map((t) => (
                        <button
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          key={t}
                          type="button"
                          className="lb-chip"
                          aria-pressed={t === time}
                          onClick={() => setSlot(t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <div className="lb-book__row lb-book__row--inputs">
                    <label className="lb-input">
                      <span>Name</span>
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        required
                        name="name"
                        autoComplete="name"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="lb-input">
                      <span>Phone</span>
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        required
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="For a text to confirm"
                      />
                    </label>
                  </div>
                  <button
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    type="submit"
                    className="lb-btn lb-btn--accent lb-book__submit"
                    disabled={!time}
                  >
                    {chosen && time
                      ? \`Book for \${guests} · \${chosen.weekday} \${chosen.weekday === 'Today' ? '' : chosen.date + ' '}at \${time}\`
                      : 'Book a table'}
                    <Arrow />
                  </button>
                </>
              )}
            </form>

            <div className="lb-info">
              <div className="lb-map">
                <StreetMap label={brand} />
                <a
                  className="lb-btn lb-btn--chip lb-map__link"
                  href={\`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(\`\${ADDRESS.street}, \${ADDRESS.city}\`)}\`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Directions <Arrow />
                </a>
              </div>
              <div className="lb-info__cols">
                <div>
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="lb-info__title"
                  >
                    Find us
                  </h3>
                  <p>
                    {ADDRESS.street}
                    <br />
                    {ADDRESS.area}, {ADDRESS.city}
                  </p>
                  <p>
                    <a href={\`tel:\${PHONE.replace(/\\s/g, '')}\`}>{PHONE}</a>
                    <br />
                    <a href={\`mailto:\${email}\`}>{email}</a>
                  </p>
                </div>
                <div>
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="lb-info__title"
                  >
                    Hours
                  </h3>
                  <ul className="lb-hours">
                    {[1, 2, 3, 4, 5, 6, 0].map((i) => {
                      const h = HOURS[i];
                      return (
                        <li key={h.day} data-today={i === today ? '' : undefined}>
                          <span>{h.day.slice(0, 3)}</span>
                          <span>
                            {h.open === null || h.close === null
                              ? 'Closed'
                              : \`\${clockHour(h.open)} – \${clockHour(h.close)}\`}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="lb-footer">
        <div className="lb-footer__top">
          <form className="lb-news" onSubmit={join}>
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
              Tonight’s plates, <em>once a week</em>
            </h3>
            {joined ? (
              <p role="status">Thank you. The first letter arrives on Thursday.</p>
            ) : (
              <div className="lb-news__row">
                <label className="lb-sr" htmlFor="lb-news-email">
                  Email
                </label>
                <input
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  id="lb-news-email"
                  type="email"
                  required
                  placeholder="Your email"
                  autoComplete="email"
                />
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="submit"
                  className="lb-btn lb-btn--accent"
                >
                  Join
                </button>
              </div>
            )}
          </form>
          <div className="lb-footer__cols">
            <div>
              <h4 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Visit</h4>
              <p>
                {ADDRESS.street}
                <br />
                {ADDRESS.area}, {ADDRESS.city}
              </p>
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Open</h4>
              <p>
                Tue to Thu, 5 pm to 11 pm
                <br />
                Fri and Sat, noon to midnight
                <br />
                Sun, noon to 9 pm
              </p>
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Follow</h4>
              <ul>
                {SOCIAL.map((s) => (
                  <li key={s}>
                    <a href="#top" className="lb-link">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="lb-footer__bottom">
          <span>
            © {year} {brand}
          </span>
          <span>Allergens · Gift cards · Jobs</span>
          <a href="#top" className="lb-link">
            Back to top
          </a>
        </div>
      </footer>
      <div
        role="status"
        style={{
          position: 'fixed',
          insetInline: 16,
          bottom: 16,
          zIndex: 90,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {notice && (
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              margin: 0,
              padding: '10px 10px 10px 16px',
              borderRadius: 10,
              background: '#16161a',
              color: '#fff',
              font: '500 14px/1.4 system-ui, sans-serif',
              pointerEvents: 'auto',
            }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{
                flex: 'none',
                minHeight: 32,
                padding: '0 12px',
                border: 0,
                borderRadius: 6,
                background: '#fff',
                color: '#16161a',
                font: 'inherit',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
`;export{e as default};