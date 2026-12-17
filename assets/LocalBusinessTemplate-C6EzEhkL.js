var e=`import {\r
  useEffect,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type CSSProperties,\r
  type FormEvent,\r
  type PointerEvent,\r
  type RefObject,\r
} from 'react';\r
import './LocalBusinessTemplate.css';\r
\r
/**\r
 * LocalBusinessTemplate — a whole site for a neighbourhood restaurant, shown\r
 * as a wood-fired kitchen and wine bar, with sections made only for it: a\r
 * live "open now" bar, a navbar with the name in the middle and a full-screen\r
 * menu, a big type hero with photos set inside the words and a turning\r
 * "Book a table" badge, a marquee of tonight's plates, the story with numbers\r
 * that count up, a menu whose photo follows the dish you point at, a pinned\r
 * "night at the restaurant" timeline that scrolls sideways, the chef and the\r
 * press, guest reviews, a photo wall, a private dining band, a booking card\r
 * with dates, guests and times that follow the opening hours, live hours and\r
 * a drawn map, and a footer whose wordmark fills the full width.\r
 * Change the words, hours and photos right here to fit a café, bakery, bar\r
 * or shop. Dark or light theme, one accent colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Fraunces, DM Sans and DM Mono from Google Fonts (set fonts={false}\r
 * to load your own).\r
 */\r
export interface LocalBusinessTemplateProps {\r
  /** Business name, in the navbar, the copy and the big footer wordmark. An "&" in it turns italic. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for buttons, live dots and highlights. Text on it turns dark or light by itself. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Fraunces, DM Sans and DM Mono from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  room: '1767510533362-4d5dbdaaf8c7',\r
  fire: '1706011465964-7a226eea129a',\r
  embers: '1785398607645-02d3edd2f81b',\r
  breadOven: '1785398606272-67715fdb2dd4',\r
  baker: '1773998578438-1587ba18da61',\r
  bar: '1709548145082-04d0cde481d4',\r
  spread: '1785734290864-eca98549d0b6',\r
  table: '1748540459503-19efc015143b',\r
  amber: '1705917893723-61df7a61ee2f',\r
  wine: '1662738221889-2344690f7dc1',\r
  flatbread: '1653611540493-b3a896319fbf',\r
  burrata: '1760445528912-60ff18771199',\r
  artichoke: '1519077336050-4ca5cac9d64f',\r
  olives: '1755404389864-6f6cc98c29ac',\r
  octopus: '1764397514746-e58523d0eaff',\r
  lamb: '1663530761401-15eefb544889',\r
  bream: '1742189570204-d9ebdb8a7ec0',\r
  linguine: '1672636401296-72fefd00e745',\r
  chocolate: '1626803775151-61d756612f97',\r
  lemon: '1541781550486-81b7a2328578',\r
  berries: '1620980776848-84ac10194945',\r
  negroni: '1629145376525-7e990fd32bc9',\r
  hibiscus: '1644940593626-e5c205c20f19',\r
  chef: '1689588532679-4bb5fdd8f6d5',\r
  terrace: '1761773538886-e96d5a45ff49',\r
  bottles: '1717449581030-7abcb97d846c',\r
  loaves: '1598390475281-9eb7782fb4cf',\r
  clams: '1672636401225-ec3d4025a4af',\r
  flowers: '1773912309963-f4cf04d5d962',\r
  market: '1760445530191-55f1d7a8cfd6',\r
};\r
\r
const WIDTHS = [320, 640, 960, 1400, 2000, 2600];\r
\r
/** One Unsplash photo at a given width. */\r
function photo(id: string, w: number) {\r
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=76&w=\${w}\`;\r
}\r
\r
interface PicProps {\r
  id: string;\r
  alt: string;\r
  /** Widest file to offer, in pixels. */\r
  max?: number;\r
  /** How wide the photo shows, so the browser picks the right file. */\r
  sizes?: string;\r
  eager?: boolean;\r
  className?: string;\r
}\r
\r
function Pic({ id, alt, max = 2000, sizes = '100vw', eager = false, className = 'lb-pic' }: PicProps) {\r
  const widths = WIDTHS.filter((w) => w <= max);\r
  return (\r
    <img style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
      className={className}\r
      src={photo(id, widths[widths.length - 1]!)}\r
      srcSet={widths.map((w) => \`\${photo(id, w)} \${w}w\`).join(', ')}\r
      sizes={sizes}\r
      alt={alt}\r
      loading={eager ? 'eager' : 'lazy'}\r
      decoding="async"\r
      draggable={false}\r
    />\r
  );\r
}\r
\r
const ADDRESS = { street: '18 Chapel Street', area: 'Old Town', city: 'Bristol BS1 4QE' };\r
const PHONE = '+44 117 496 0123';\r
const SOCIAL = ['Instagram', 'TikTok', 'Google Maps'];\r
\r
const SPECIALS: { text: string; photo: string }[][] = [\r
  [\r
    { text: 'Wood-roasted octopus', photo: PHOTO.octopus },\r
    { text: 'Burrata, blood orange', photo: PHOTO.burrata },\r
    { text: 'Lamb, twelve hours', photo: PHOTO.lamb },\r
    { text: 'Chocolate tart, sea salt', photo: PHOTO.chocolate },\r
  ],\r
  [\r
    { text: 'Bread baked at dawn', photo: PHOTO.loaves },\r
    { text: 'Natural wine by the glass', photo: PHOTO.wine },\r
    { text: 'Long Sunday lunches', photo: PHOTO.terrace },\r
    { text: 'Olives from Kalamata', photo: PHOTO.olives },\r
  ],\r
];\r
\r
type StoryPart = string | { photo: string; alt: string };\r
const STORY: StoryPart[] = [\r
  'Since 2014 we have cooked on one oak fire, on one corner. We bake ',\r
  { photo: PHOTO.breadOven, alt: 'Bread baking on the floor of a wood oven' },\r
  ' bread at dawn, roast over ',\r
  { photo: PHOTO.fire, alt: 'Flames inside a brick oven' },\r
  ' glowing embers, and pour ',\r
  { photo: PHOTO.amber, alt: 'A glass of amber wine' },\r
  ' wine from small growers we know by name.',\r
];\r
\r
const FACTS = [\r
  { value: 2014, from: 1990, suffix: '', label: 'Lit the oven on this corner' },\r
  { value: 450, from: 0, suffix: '°', label: 'Oak fire, every night' },\r
  { value: 12, from: 0, suffix: '', label: 'Farms and growers we buy from' },\r
  { value: 64, from: 0, suffix: '', label: 'Seats, plus eight at the bar' },\r
];\r
\r
interface Dish {\r
  name: string;\r
  text: string;\r
  price: string;\r
  tags?: string[];\r
  photo: string;\r
  alt: string;\r
}\r
\r
const TAGS: Record<string, string> = { V: 'Vegetarian', VG: 'Vegan', GF: 'Gluten free', '0%': 'No alcohol' };\r
\r
const MENU: Record<string, Dish[]> = {\r
  'To start': [\r
    { name: 'Oven flatbread', text: 'Whipped feta, chilli honey, za’atar', price: '9', tags: ['V'], photo: PHOTO.flatbread, alt: 'Small bowls of dips, flatbread and salad on a wooden table' },\r
    { name: 'Burrata', text: 'Blood orange, pistachio, new olive oil', price: '14', tags: ['V', 'GF'], photo: PHOTO.burrata, alt: 'Olive oil poured over soft cheese in a copper pan' },\r
    { name: 'Crisp artichokes', text: 'Lemon aioli, parsley, sea salt', price: '11', tags: ['V'], photo: PHOTO.artichoke, alt: 'Fried artichokes on a white plate' },\r
    { name: 'Warm olives', text: 'Orange peel, fennel seed, thyme', price: '6', tags: ['VG', 'GF'], photo: PHOTO.olives, alt: 'Bowls of olives with olive leaves on a white cloth' },\r
  ],\r
  'From the fire': [\r
    { name: 'Wood-roasted octopus', text: 'Smoked paprika, potatoes, lemon', price: '24', tags: ['GF'], photo: PHOTO.octopus, alt: 'Grilled octopus on a plate beside a glass of rosé' },\r
    { name: 'Lamb shoulder', text: 'Twelve hours in the oven, salsa verde', price: '29', tags: ['GF'], photo: PHOTO.lamb, alt: 'A chef pouring sauce over a plated dish' },\r
    { name: 'Whole sea bream', text: 'Fennel, capers, brown butter', price: '27', tags: ['GF'], photo: PHOTO.bream, alt: 'Fish with herbs on a white plate' },\r
    { name: 'Linguine vongole', text: 'Clams, white wine, garlic, chilli', price: '22', photo: PHOTO.linguine, alt: 'A plate of linguine with clams and prawns' },\r
  ],\r
  Sweet: [\r
    { name: 'Chocolate tart', text: 'Sea salt, crème fraîche, orange zest', price: '10', tags: ['V'], photo: PHOTO.chocolate, alt: 'A dark chocolate tart with pistachio and orange' },\r
    { name: 'Lemon tart', text: 'Torched meringue, shortbread', price: '9', tags: ['V'], photo: PHOTO.lemon, alt: 'A small lemon tart topped with meringue' },\r
    { name: 'Summer berry tart', text: 'Vanilla custard, almond pastry', price: '10', tags: ['V'], photo: PHOTO.berries, alt: 'A tart covered in strawberries and blueberries' },\r
  ],\r
  Drinks: [\r
    { name: 'House negroni', text: 'Gin, bitter, vermouth, burnt orange', price: '13', photo: PHOTO.negroni, alt: 'A red cocktail over ice on a bar' },\r
    { name: 'Natural wine', text: 'Ask what we are pouring tonight', price: '11', photo: PHOTO.wine, alt: 'A glass of wine on a table' },\r
    { name: 'Amber wine', text: 'Skin-contact white from Georgia', price: '12', photo: PHOTO.amber, alt: 'A glass of amber wine on a dark table' },\r
    { name: 'Hibiscus soda', text: 'Rose, lime, no alcohol', price: '6', tags: ['0%'], photo: PHOTO.hibiscus, alt: 'A pink drink in a glass on a wooden table' },\r
  ],\r
};\r
\r
const NIGHT = [\r
  { time: '16:00', title: 'The oven is lit', text: 'Oak logs, one long match and two hours of patience before the first tray goes in.', photo: PHOTO.fire, alt: 'Flames inside a brick oven' },\r
  { time: '17:30', title: 'Doors open', text: 'Candles on, records on. The bar takes walk-ins all night.', photo: PHOTO.bar, alt: 'A dim restaurant with a long bar' },\r
  { time: '18:30', title: 'First bread out', text: 'Sourdough straight off the oven floor, with olive oil from Crete.', photo: PHOTO.breadOven, alt: 'Bread baking in a wood oven' },\r
  { time: '20:00', title: 'Plates to share', text: 'Small plates land in waves, so the table never goes quiet.', photo: PHOTO.spread, alt: 'A table full of small plates and drinks' },\r
  { time: '22:00', title: 'One more glass', text: 'Ask what the team is drinking. It is usually something amber and Georgian.', photo: PHOTO.wine, alt: 'A glass of white wine' },\r
  { time: '23:30', title: 'Embers', text: 'The oven cools, the last tart goes out, and tomorrow’s dough begins to rise.', photo: PHOTO.embers, alt: 'Glowing embers and logs in a wood oven' },\r
];\r
\r
const CHEF = {\r
  name: 'Luca Ferraro',\r
  role: 'Chef and owner',\r
  quote: 'Fire does most of the work. My job is to choose good things, then stay out of their way.',\r
};\r
\r
const PRESS = [\r
  { name: 'The Weekend Table', note: '“The neighbourhood spot of the year.”' },\r
  { name: 'City Eats Guide', note: 'Four stars, 2026' },\r
  { name: 'Ember & Salt', note: 'Podcast, episode 41' },\r
];\r
\r
const RATING = { score: '4.9', count: '1,240' };\r
const REVIEWS = [\r
  { text: 'The octopus alone is worth the trip. Warm room, kind staff, and they found us two seats at the bar on a busy Friday.', name: 'Priya S.', when: '2 weeks ago' },\r
  { text: 'We came for a birthday and stayed until the embers. The lamb falls apart and the wine list is full of surprises.', name: 'Tom W.', when: '1 month ago' },\r
  { text: 'Best bread in the city, and I will argue with anyone about it. The chocolate tart is now a weekly habit.', name: 'Elena M.', when: '3 days ago' },\r
];\r
\r
const GALLERY = [\r
  { photo: PHOTO.terrace, alt: 'Tables set outside a warm orange wall', caption: 'The terrace', size: 'a' },\r
  { photo: PHOTO.bottles, alt: 'Bottles of natural wine on a table', caption: 'Bottles to share', size: 'b' },\r
  { photo: PHOTO.negroni, alt: 'A red cocktail over ice on a bar', caption: 'Aperitivo hour', size: 'c' },\r
  { photo: PHOTO.clams, alt: 'Clams, pasta and a glass of wine on a table', caption: 'Friday lunch', size: 'd' },\r
  { photo: PHOTO.flowers, alt: 'A table set with flowers, plates and glasses', caption: 'The long table', size: 'e' },\r
  { photo: PHOTO.market, alt: 'Garlic, tomatoes, cheese and olive oil on a board', caption: 'From the market', size: 'f' },\r
];\r
\r
/** Opening hours by day, Sunday first, in 24-hour time. null means closed. */\r
const HOURS: { day: string; open: number | null; close: number | null }[] = [\r
  { day: 'Sunday', open: 12, close: 21 },\r
  { day: 'Monday', open: null, close: null },\r
  { day: 'Tuesday', open: 17, close: 23 },\r
  { day: 'Wednesday', open: 17, close: 23 },\r
  { day: 'Thursday', open: 17, close: 23 },\r
  { day: 'Friday', open: 12, close: 24 },\r
  { day: 'Saturday', open: 12, close: 24 },\r
];\r
\r
const MAX_GUESTS = 12;\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400..600&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&display=swap';\r
\r
const clockHour = (h: number) => {\r
  if (h === 24) return 'midnight';\r
  if (h === 12) return 'noon';\r
  return \`\${h % 12 || 12} \${h >= 12 ? 'pm' : 'am'}\`;\r
};\r
\r
/** Whether the place is open at a given time, and a short line that says so. */\r
function openState(now: Date | null) {\r
  if (!now) return { open: false, line: 'Open Tuesday to Sunday' };\r
  const day = now.getDay();\r
  const t = now.getHours() + now.getMinutes() / 60;\r
  const today = HOURS[day]!;\r
  if (today.open !== null && today.close !== null && t >= today.open && t < today.close) {\r
    return { open: true, line: \`Open now · until \${clockHour(today.close)}\` };\r
  }\r
  if (today.open !== null && t < today.open) return { open: false, line: \`Closed · opens \${clockHour(today.open)} today\` };\r
  for (let i = 1; i <= 7; i++) {\r
    const next = HOURS[(day + i) % 7]!;\r
    if (next.open !== null) {\r
      const when = i === 1 ? 'tomorrow' : next.day;\r
      return { open: false, line: \`Closed · opens \${when} at \${clockHour(next.open)}\` };\r
    }\r
  }\r
  return { open: false, line: 'Closed' };\r
}\r
\r
/** Text colour that reads on the accent: dark ink on light accents, cream on dark ones. */\r
function inkOn(hex: string) {\r
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());\r
  if (!m) return '#14110d';\r
  const full = m[1]!.length === 3 ? m[1]!.replace(/./g, (c) => c + c) : m[1];\r
  const [r, g, b] = [0, 2, 4].map((i) => {\r
    const c = parseInt(full!.slice(i, i + 2), 16) / 255;\r
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;\r
  });\r
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.32 ? '#14110d' : '#fbf6ee';\r
}\r
\r
function useFonts(on: boolean) {\r
  useEffect(() => {\r
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;\r
    const link = document.createElement('link');\r
    link.rel = 'stylesheet';\r
    link.href = FONTS_URL;\r
    document.head.appendChild(link);\r
  }, [on]);\r
}\r
\r
/** The current time, updated every 30 seconds. null until the page runs in a browser. */\r
function useNow() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 30000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  return now;\r
}\r
\r
/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */\r
function useReveal(root: RefObject<HTMLElement | null>) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));\r
    if (!('IntersectionObserver' in window)) {\r
      items.forEach((i) => i.setAttribute('data-shown', ''));\r
      return;\r
    }\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) {\r
            e.target.setAttribute('data-shown', '');\r
            io.unobserve(e.target);\r
          }\r
        });\r
      },\r
      { threshold: 0.12 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root]);\r
}\r
\r
/**\r
 * Scroll effects, once per frame:\r
 * - --lb-p on every [data-scroll]: 0 when its top meets the bottom of the view, 1 when its bottom leaves the top.\r
 * - a [data-pin] section gets the height it needs to slide its [data-pin-track] sideways while it stays pinned.\r
 * - --lb-vh on the root: the height of the view, for parts that fill it.\r
 * Also reports whether the page has scrolled, for the navbar.\r
 */\r
function useScrollFx(\r
  root: RefObject<HTMLElement | null>,\r
  scrollContainer: RefObject<HTMLElement | null> | undefined,\r
  onScrolled: (scrolled: boolean) => void,\r
) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const target: HTMLElement | Window = scrollContainer?.current ?? window;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));\r
    const pins = Array.from(el.querySelectorAll<HTMLElement>('[data-pin]'));\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    let frame = 0;\r
    const view = () => (!(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect());\r
\r
    const measure = () => {\r
      const v = view();\r
      el.style.setProperty('--lb-vh', \`\${Math.round(v.height)}px\`);\r
      const wide = el.clientWidth >= 760 && !still.matches;\r
      pins.forEach((pin) => {\r
        const track = pin.querySelector<HTMLElement>('[data-pin-track]');\r
        const stage = track?.parentElement;\r
        if (!track || !stage) return;\r
        // Measure to the end of the last card plus the end padding (scrollWidth leaves the padding out).\r
        const last = track.lastElementChild as HTMLElement | null;\r
        const end = last ? last.offsetLeft - track.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingRight) : 0;\r
        const distance = Math.max(0, Math.round(end - track.clientWidth));\r
        const on = wide && distance > 0;\r
        pin.dataset['pinned'] = on ? 'true' : 'false';\r
        pin.dataset['distance'] = String(distance);\r
        pin.style.height = on ? \`\${Math.round(distance + v.height)}px\` : '';\r
      });\r
    };\r
\r
    const update = () => {\r
      frame = 0;\r
      const v = view();\r
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);\r
      items.forEach((item) => {\r
        if (still.matches) {\r
          item.style.setProperty('--lb-p', '0.5');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (v.top + v.height - r.top) / (v.height + r.height);\r
        item.style.setProperty('--lb-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
      });\r
      pins.forEach((pin) => {\r
        const track = pin.querySelector<HTMLElement>('[data-pin-track]');\r
        if (!track) return;\r
        if (pin.dataset['pinned'] !== 'true') {\r
          track.style.transform = '';\r
          pin.style.setProperty('--lb-pin', '0');\r
          return;\r
        }\r
        const r = pin.getBoundingClientRect();\r
        const p = Math.min(1, Math.max(0, (v.top - r.top) / Math.max(1, r.height - v.height)));\r
        pin.style.setProperty('--lb-pin', p.toFixed(4));\r
        track.style.transform = \`translate3d(\${(-p * Number(pin.dataset['distance'] || 0)).toFixed(1)}px,0,0)\`;\r
      });\r
    };\r
\r
    const queue = () => {\r
      if (!frame) frame = requestAnimationFrame(update);\r
    };\r
    const resize = () => {\r
      measure();\r
      queue();\r
    };\r
    measure();\r
    update();\r
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;\r
    ro?.observe(el);\r
    document.fonts?.ready.then(resize);\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', resize);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      ro?.disconnect();\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', resize);\r
    };\r
  }, [root, scrollContainer, onScrolled]);\r
}\r
\r
/** A number that counts up the first time it scrolls into view. */\r
function CountUp({ value, from = 0, suffix = '' }: { value: number; from?: number; suffix?: string }) {\r
  const ref = useRef<HTMLSpanElement>(null);\r
  const [shown, setShown] = useState(value);\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    setShown(from);\r
    let raf = 0;\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        const start = performance.now();\r
        const tick = (t: number) => {\r
          const k = Math.min(1, Math.max(0, (t - start) / 1600));\r
          setShown(Math.round(from + (value - from) * (1 - (1 - k) ** 4)));\r
          if (k < 1) raf = requestAnimationFrame(tick);\r
        };\r
        raf = requestAnimationFrame(tick);\r
      },\r
      { threshold: 0.6 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [value, from]);\r
  return (\r
    <span ref={ref}>\r
      {shown}\r
      {suffix}\r
    </span>\r
  );\r
}\r
\r
/** The business name, with an italic ampersand when it has one. */\r
function Brand({ text }: { text: string }) {\r
  return (\r
    <>\r
      {text.split('&').map((part, i) => (\r
        <span key={i}>\r
          {i > 0 && <em className="lb-amp">&amp;</em>}\r
          {part}\r
        </span>\r
      ))}\r
    </>\r
  );\r
}\r
\r
/** A big wordmark that always fills the full width, whatever the name. */\r
function Wordmark({ text }: { text: string }) {\r
  const ref = useRef<SVGTextElement>(null);\r
  const [box, setBox] = useState('0 -80 1000 100');\r
  useLayoutEffect(() => {\r
    const fit = () => {\r
      const b = ref.current?.getBBox();\r
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);\r
    };\r
    fit();\r
    // Measure again once the web fonts arrive, since they change the width of the word.\r
    const fonts = document.fonts;\r
    fonts?.ready.then(fit);\r
    fonts?.addEventListener('loadingdone', fit);\r
    const late = window.setTimeout(fit, 1500);\r
    return () => {\r
      fonts?.removeEventListener('loadingdone', fit);\r
      window.clearTimeout(late);\r
    };\r
  }, [text]);\r
  return (\r
    <svg className="lb-wordmark" viewBox={box} aria-hidden="true">\r
      <text ref={ref} x="0" y="0">\r
        {text.split('&').map((part, i) => (\r
          <tspan key={i}>\r
            {i > 0 && <tspan className="lb-wordmark__amp">&amp;</tspan>}\r
            {part}\r
          </tspan>\r
        ))}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
/** A small drawn map of the streets around the restaurant, coloured by the theme. */\r
function StreetMap({ label }: { label: string }) {\r
  const blocks = [\r
    [20, 20, 150, 90], [190, 20, 110, 90], [340, 20, 130, 60], [490, 20, 90, 120],\r
    [20, 130, 90, 60], [130, 130, 170, 60], [340, 100, 130, 90], [130, 230, 80, 70],\r
    [230, 230, 70, 50], [490, 160, 90, 90], [20, 230, 90, 80], [340, 230, 130, 60],\r
    [490, 270, 90, 50],\r
  ];\r
  return (\r
    <svg className="lb-map__svg" viewBox="0 0 600 420" role="img" aria-label={\`Map showing \${label} on \${ADDRESS.street}\`}>\r
      <rect width="600" height="420" className="lb-map__ground" />\r
      {blocks.map(([x, y, w, h], i) => (\r
        <rect key={i} x={x} y={y} width={w} height={h} rx="6" className={i === 5 ? 'lb-map__park' : 'lb-map__block'} />\r
      ))}\r
      <path d="M-10 372 C 120 340, 220 410, 330 352 S 520 320, 610 350" className="lb-map__river" />\r
      <path d="M320 0 V 420" className="lb-map__road" />\r
      <path d="M0 210 H 600" className="lb-map__road" />\r
      <text x="330" y="404" className="lb-map__street">\r
        Chapel St\r
      </text>\r
      <text x="20" y="204" className="lb-map__street">\r
        Market Row\r
      </text>\r
      <g transform="translate(320 210)">\r
        <circle r="34" className="lb-map__pulse" />\r
        <circle r="13" className="lb-map__pin" />\r
        <circle r="4.5" className="lb-map__pin-dot" />\r
      </g>\r
    </svg>\r
  );\r
}\r
\r
function Stars() {\r
  return (\r
    <span className="lb-stars" role="img" aria-label="5 out of 5 stars">\r
      {[0, 1, 2, 3, 4].map((i) => (\r
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true">\r
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />\r
        </svg>\r
      ))}\r
    </span>\r
  );\r
}\r
\r
const Arrow = () => (\r
  <svg className="lb-arrow" viewBox="0 0 24 24" aria-hidden="true">\r
    <path d="M5 12h14M13 6l6 6-6 6" />\r
  </svg>\r
);\r
\r
const pad = (n: number) => String(n).padStart(2, '0');\r
const dayKey = (d: Date) => \`\${d.getFullYear()}-\${pad(d.getMonth() + 1)}-\${pad(d.getDate())}\`;\r
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');\r
const tabId = (s: string) => \`lb-tab-\${s.replace(/\\W+/g, '-')}\`;\r
\r
export default function LocalBusinessTemplate({\r
  brand = 'Olive & Ash',\r
  theme = 'dark',\r
  decoration = 'default',\r
  accent = '#C3CE6C',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: LocalBusinessTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menuOpen, setMenuOpen] = useState(false);\r
  const [tab, setTab] = useState(Object.keys(MENU)[0]);\r
  const [dish, setDish] = useState(0);\r
  const [review, setReview] = useState(0);\r
  const [day, setDay] = useState('');\r
  const [guests, setGuests] = useState(2);\r
  const [slot, setSlot] = useState('');\r
  const [booked, setBooked] = useState(false);\r
  const [joined, setJoined] = useState(false);\r
  const now = useNow();\r
  useFonts(fonts);\r
  useReveal(root);\r
  useScrollFx(root, scrollContainer, setScrolled);\r
\r
  useEffect(() => {\r
    if (!menuOpen) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menuOpen]);\r
\r
  useEffect(() => {\r
    const id = window.setTimeout(() => setReview((i) => (i + 1) % REVIEWS.length), 7000);\r
    return () => window.clearTimeout(id);\r
  }, [review]);\r
\r
  const status = openState(now);\r
  const today = now ? now.getDay() : -1;\r
  const todayHours = today >= 0 ? HOURS[today] : null;\r
  const todayLine = !todayHours\r
    ? 'Tuesday to Sunday'\r
    : todayHours.open === null || todayHours.close === null\r
      ? 'Closed today'\r
      : \`\${clockHour(todayHours.open)} to \${clockHour(todayHours.close)}\`;\r
\r
  // The next 10 days, with the evening times you can book on each.\r
  const days = now\r
    ? Array.from({ length: 10 }, (_, i) => {\r
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);\r
        const h = HOURS[d.getDay()]!;\r
        const times: string[] = [];\r
        if (h.open !== null && h.close !== null) {\r
          const soonest = now.getHours() + now.getMinutes() / 60 + 1;\r
          for (let t = Math.max(h.open, 17); t <= h.close - 1.5; t += 0.5) {\r
            if (i > 0 || t > soonest) times.push(\`\${pad(Math.floor(t))}:\${t % 1 ? '30' : '00'}\`);\r
          }\r
        }\r
        return {\r
          key: dayKey(d),\r
          weekday: i === 0 ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' }),\r
          date: d.getDate(),\r
          month: d.toLocaleDateString('en-GB', { month: 'short' }),\r
          long: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),\r
          times,\r
        };\r
      })\r
    : [];\r
  const chosen = days.find((d) => d.key === day && d.times.length) ?? days.find((d) => d.times.length);\r
  const time = chosen?.times.includes(slot) ? slot : (chosen?.times[Math.min(4, chosen.times.length - 1)] ?? '');\r
\r
  const book = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (chosen && time) setBooked(true);\r
  };\r
  const join = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    setJoined(true);\r
  };\r
\r
  const tilt = (e: PointerEvent<HTMLElement>) => {\r
    if (e.pointerType !== 'mouse') return;\r
    const el = e.currentTarget;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--lb-tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));\r
    el.style.setProperty('--lb-ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));\r
  };\r
  const untilt = (e: PointerEvent<HTMLElement>) => {\r
    e.currentTarget.style.setProperty('--lb-tx', '0');\r
    e.currentTarget.style.setProperty('--lb-ty', '0');\r
  };\r
\r
  const dishes = MENU[tab!]!;\r
  const active = dishes[Math.min(dish, dishes.length - 1)]!;\r
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const handle = slug(brand);\r
  const email = \`tables@\${handle}.com\`;\r
  const links = [\r
    { label: 'Menu', href: '#menu' },\r
    { label: 'Story', href: '#story' },\r
    { label: 'Private dining', href: '#events' },\r
    { label: 'Visit', href: '#visit' },\r
  ];\r
  const close = () => setMenuOpen(false);\r
\r
  return (\r
    <div\r
      ref={root}\r
      className={\`local-business-template \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--lb-accent': \`var(--cg-accent, \${accent})\`, '--lb-on-accent': inkOn(accent) } as CSSProperties}\r
    >\r
      <div className="lb-topbar">\r
        <span className="lb-status" data-open={status.open ? 'true' : 'false'}>\r
          <i aria-hidden="true" />\r
          {status.line}\r
        </span>\r
        <span className="lb-topbar__mid">Wood-fired kitchen &amp; wine bar</span>\r
        <span className="lb-topbar__end">\r
          {ADDRESS.street}, {ADDRESS.area}\r
        </span>\r
      </div>\r
\r
      <header className="lb-nav" data-scrolled={scrolled ? '' : undefined} data-open={menuOpen ? '' : undefined}>\r
        <nav className="lb-nav__links" aria-label="Main">\r
          {links.slice(0, 3).map((l) => (\r
            <a key={l.href} href={l.href} className="lb-nav__link">\r
              {l.label}\r
            </a>\r
          ))}\r
        </nav>\r
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} href="#top" className="lb-nav__brand" aria-label={\`\${brand}, back to top\`} onClick={close}>\r
          <Brand text={brand} />\r
        </a>\r
        <div className="lb-nav__end">\r
          <a href="#visit" className="lb-nav__link lb-nav__visit">\r
            Visit\r
          </a>\r
          <a href="#book" className="lb-btn lb-btn--accent lb-nav__cta" onClick={close}>\r
            Book a table\r
          </a>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            className="lb-nav__toggle"\r
            aria-expanded={menuOpen}\r
            aria-controls="lb-overlay"\r
            onClick={() => setMenuOpen((o) => !o)}\r
          >\r
            <span className="lb-nav__toggle-label">{menuOpen ? 'Close' : 'Menu'}</span>\r
            <span className="lb-nav__toggle-icon" aria-hidden="true" />\r
          </button>\r
        </div>\r
        <div className="lb-overlay" id="lb-overlay" aria-hidden={!menuOpen} inert={!menuOpen}>\r
          <ol className="lb-overlay__links">\r
            {links.map((l, i) => (\r
              <li key={l.href} style={{ '--lb-i': i } as CSSProperties}>\r
                <a href={l.href} onClick={close}>\r
                  <span className="lb-overlay__num">{pad(i + 1)}</span>\r
                  {l.label}\r
                </a>\r
              </li>\r
            ))}\r
          </ol>\r
          <div className="lb-overlay__foot">\r
            <p>\r
              <span className="lb-status" data-open={status.open ? 'true' : 'false'}>\r
                <i aria-hidden="true" />\r
                {status.line}\r
              </span>\r
              <br />\r
              {ADDRESS.street}, {ADDRESS.area}\r
            </p>\r
            <a href="#book" className="lb-btn lb-btn--accent" onClick={close}>\r
              Book a table <Arrow />\r
            </a>\r
          </div>\r
        </div>\r
      </header>\r
\r
      <main className="lb-main">\r
        {/* Hero: the headline, with photos set inside the words */}\r
        <section className="lb-hero" id="top" aria-labelledby="lb-hero-title">\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-hero__title" id="lb-hero-title">\r
            <span className="lb-hero__line" style={{ '--lb-i': 0 } as CSSProperties}>\r
              <span>Cooked over</span>\r
            </span>\r
            <span className="lb-hero__line lb-hero__line--right" style={{ '--lb-i': 1 } as CSSProperties}>\r
              <span>\r
                <span className="lb-inline-photo lb-inline-photo--wide" aria-hidden="true">\r
                  <Pic id={PHOTO.fire} alt="" max={960} sizes="30vw" eager />\r
                </span>{' '}\r
                <em>fire,</em> poured\r
              </span>\r
            </span>\r
            <span className="lb-hero__line" style={{ '--lb-i': 2 } as CSSProperties}>\r
              <span>\r
                with <em>care</em>{' '}\r
                <span className="lb-inline-photo" aria-hidden="true">\r
                  <Pic id={PHOTO.amber} alt="" max={640} sizes="20vw" eager />\r
                </span>\r
              </span>\r
            </span>\r
          </h1>\r
\r
          <div className="lb-hero__intro">\r
            <p>\r
              A wood-fired kitchen and natural wine bar in {ADDRESS.area}. Small plates, long tables and bread from the oven,\r
              every night.\r
            </p>\r
            <div className="lb-hero__actions">\r
              <a href="#book" className="lb-btn lb-btn--accent">\r
                Book a table <Arrow />\r
              </a>\r
              <a href="#menu" className="lb-btn lb-btn--ghost">\r
                See the menu\r
              </a>\r
            </div>\r
          </div>\r
\r
          <figure className="lb-hero__media" data-scroll>\r
            <div className="lb-hero__frame">\r
              <Pic id={PHOTO.room} alt={\`Guests at candlelit tables inside \${brand}\`} sizes="100vw" eager />\r
            </div>\r
            <a href="#book" className="lb-badge" aria-label="Book a table">\r
              <svg className="lb-badge__ring" viewBox="0 0 200 200" aria-hidden="true">\r
                <defs>\r
                  <path id="lb-badge-path" d="M100 100 m-76 0 a76 76 0 1 1 152 0 a76 76 0 1 1 -152 0" />\r
                </defs>\r
                <text>\r
                  <textPath href="#lb-badge-path">Book a table · Walk-ins at the bar · </textPath>\r
                </text>\r
              </svg>\r
              <span className="lb-badge__core" aria-hidden="true">\r
                <Arrow />\r
              </span>\r
            </a>\r
            <figcaption className="lb-hero__strip">\r
              <span>\r
                <b>Tonight</b> Wood-roasted octopus\r
              </span>\r
              <span>\r
                <b>Kitchen</b> {todayLine}\r
              </span>\r
              <span>\r
                <b>Walk-ins</b> Always a few seats at the bar\r
              </span>\r
            </figcaption>\r
          </figure>\r
        </section>\r
\r
        {/* Tonight's plates, moving */}\r
        <section className="lb-marquee" aria-label="Tonight’s plates">\r
          {SPECIALS.map((row, r) => (\r
            <div key={r} className="lb-marquee__row" data-reverse={r % 2 ? '' : undefined}>\r
              {[0, 1].map((copy) => (\r
                <ul key={copy} className="lb-marquee__track" aria-hidden={copy === 1}>\r
                  {row.map((s) => (\r
                    <li key={s.text}>\r
                      <span className="lb-marquee__dot">\r
                        <Pic id={s.photo} alt="" max={320} sizes="120px" />\r
                      </span>\r
                      {s.text}\r
                    </li>\r
                  ))}\r
                </ul>\r
              ))}\r
            </div>\r
          ))}\r
        </section>\r
\r
        {/* The story */}\r
        <section className="lb-story" id="story" aria-labelledby="lb-story-title">\r
          <div className="lb-label" data-reveal>\r
            <span>01</span> Our story\r
          </div>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-story__text" id="lb-story-title" data-reveal>\r
            {STORY.map((part, i) =>\r
              typeof part === 'string' ? (\r
                <span key={i}>{part}</span>\r
              ) : (\r
                <span key={i} className="lb-inline-photo lb-inline-photo--story">\r
                  <Pic id={part.photo} alt={part.alt} max={640} sizes="18vw" />\r
                </span>\r
              ),\r
            )}\r
          </h2>\r
          <dl className="lb-facts">\r
            {FACTS.map((f, i) => (\r
              <div key={f.label} className="lb-fact" data-reveal style={{ '--lb-i': i } as CSSProperties}>\r
                <dt>{f.label}</dt>\r
                <dd>\r
                  <CountUp value={f.value} from={f.from} suffix={f.suffix} />\r
                </dd>\r
              </div>\r
            ))}\r
          </dl>\r
          <div className="lb-story__photos">\r
            <figure className="lb-story__photo lb-story__photo--big" data-scroll>\r
              <Pic id={PHOTO.baker} alt="A cook smiling beside the glowing wood oven" sizes="(min-width: 900px) 55vw, 100vw" />\r
              <figcaption>The oven, an hour before service</figcaption>\r
            </figure>\r
            <figure className="lb-story__photo lb-story__photo--small" data-scroll>\r
              <Pic id={PHOTO.loaves} alt="Sourdough loaves on a wooden table" max={1400} sizes="(min-width: 900px) 30vw, 60vw" />\r
              <figcaption>Sourdough, 48 hours</figcaption>\r
            </figure>\r
            <p className="lb-story__note" data-reveal>\r
              We buy whole animals and whole crates, so the menu changes with what arrives. When something sells out, that is how it\r
              should be.\r
            </p>\r
          </div>\r
        </section>\r
\r
        {/* The menu, with a photo that follows the dish you point at */}\r
        <section className="lb-menu" id="menu" aria-labelledby="lb-menu-title">\r
          <div className="lb-head">\r
            <div className="lb-label" data-reveal>\r
              <span>02</span> The menu\r
            </div>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-h2" id="lb-menu-title" data-reveal>\r
              Simple plates, <em>big fire</em>\r
            </h2>\r
          </div>\r
          <div className="lb-menu__tabs" role="tablist" aria-label="Menu sections">\r
            {Object.keys(MENU).map((name) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={name}\r
                type="button"\r
                role="tab"\r
                id={tabId(name)}\r
                aria-selected={tab === name}\r
                aria-controls="lb-menu-panel"\r
                className="lb-menu__tab"\r
                onClick={() => {\r
                  setTab(name);\r
                  setDish(0);\r
                }}\r
              >\r
                {name}\r
                <sup>{MENU[name]!.length}</sup>\r
              </button>\r
            ))}\r
          </div>\r
          <div className="lb-menu__body">\r
            <ol className="lb-menu__list" id="lb-menu-panel" role="tabpanel" aria-labelledby={tabId(tab!)} key={tab}>\r
              {dishes.map((d, i) => (\r
                <li\r
                  key={d.name}\r
                  className="lb-dish"\r
                  data-active={i === dish ? '' : undefined}\r
                  style={{ '--lb-i': i } as CSSProperties}\r
                  onPointerEnter={() => setDish(i)}\r
                  onFocus={() => setDish(i)}\r
                  tabIndex={0}\r
                >\r
                  <span className="lb-dish__thumb" aria-hidden="true">\r
                    <Pic id={d.photo} alt="" max={320} sizes="96px" />\r
                  </span>\r
                  <span className="lb-dish__num">{pad(i + 1)}</span>\r
                  <span className="lb-dish__main">\r
                    <span className="lb-dish__name">\r
                      {d.name}\r
                      {d.tags?.map((t) => (\r
                        <abbr key={t} className="lb-dish__tag" title={TAGS[t]}>\r
                          {t}\r
                        </abbr>\r
                      ))}\r
                    </span>\r
                    <span className="lb-dish__text">{d.text}</span>\r
                  </span>\r
                  <span className="lb-dish__dots" aria-hidden="true" />\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-dish__price">£{d.price}</span>\r
                </li>\r
              ))}\r
            </ol>\r
            <figure className="lb-menu__photo">\r
              {dishes.map((d, i) => (\r
                <Pic\r
                  key={\`\${tab}-\${d.name}\`}\r
                  id={d.photo}\r
                  alt={i === dish ? d.alt : ''}\r
                  max={1400}\r
                  sizes="(min-width: 900px) 38vw, 1px"\r
                  className={i === dish ? 'lb-pic lb-menu__shot lb-is-on' : 'lb-pic lb-menu__shot'}\r
                />\r
              ))}\r
              <figcaption>\r
                <span>{active.name}</span>\r
                <span>£{active.price}</span>\r
              </figcaption>\r
            </figure>\r
          </div>\r
          <p className="lb-menu__note">\r
            The menu changes with the seasons. Tell us about allergies when you book and the kitchen will look after you.\r
          </p>\r
        </section>\r
\r
        {/* A night at the restaurant: pinned, slides sideways as you scroll */}\r
        <section className="lb-night" data-pin aria-labelledby="lb-night-title">\r
          <div className="lb-night__stage">\r
            <div className="lb-night__head">\r
              <div className="lb-label">\r
                <span>03</span> A night here\r
              </div>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-h2" id="lb-night-title">\r
                From the first match <em>to the last ember</em>\r
              </h2>\r
              <div className="lb-night__progress" aria-hidden="true">\r
                <i />\r
              </div>\r
            </div>\r
            <ol className="lb-night__track" data-pin-track>\r
              {NIGHT.map((n, i) => (\r
                <li key={n.time} className="lb-hour">\r
                  <div className="lb-hour__photo">\r
                    <Pic id={n.photo} alt={n.alt} max={1400} sizes="(min-width: 760px) 34vw, 80vw" />\r
                  </div>\r
                  <div className="lb-hour__meta">\r
                    <time className="lb-hour__time">{n.time}</time>\r
                    <span>\r
                      {pad(i + 1)} / {pad(NIGHT.length)}\r
                    </span>\r
                  </div>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-hour__title">{n.title}</h3>\r
                  <p className="lb-hour__text">{n.text}</p>\r
                </li>\r
              ))}\r
            </ol>\r
          </div>\r
        </section>\r
\r
        {/* The chef and the press */}\r
        <section className="lb-chef" aria-labelledby="lb-chef-title">\r
          <figure className="lb-chef__photo" onPointerMove={tilt} onPointerLeave={untilt}>\r
            <Pic id={PHOTO.chef} alt={\`\${CHEF.name}, \${CHEF.role.toLowerCase()}\`} max={1400} sizes="(min-width: 900px) 40vw, 100vw" />\r
          </figure>\r
          <div className="lb-chef__body">\r
            <div className="lb-label" data-reveal>\r
              <span>04</span> The kitchen\r
            </div>\r
            <blockquote className="lb-chef__quote" data-reveal>\r
              <p id="lb-chef-title">“{CHEF.quote}”</p>\r
              <footer>\r
                <span className="lb-chef__name">{CHEF.name}</span>\r
                <span>{CHEF.role}</span>\r
              </footer>\r
            </blockquote>\r
            <ul className="lb-press" aria-label="In the press">\r
              {PRESS.map((p, i) => (\r
                <li key={p.name} data-reveal style={{ '--lb-i': i } as CSSProperties}>\r
                  <span className="lb-press__name">{p.name}</span>\r
                  <span className="lb-press__note">{p.note}</span>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Reviews */}\r
        <section className="lb-reviews" aria-labelledby="lb-reviews-title">\r
          <div className="lb-reviews__score" data-reveal>\r
            <span className="lb-reviews__big">{RATING.score}</span>\r
            <Stars />\r
            <p id="lb-reviews-title">From {RATING.count} guest reviews on Google</p>\r
          </div>\r
          <div className="lb-reviews__quotes">\r
            <div className="lb-reviews__stack">\r
              {REVIEWS.map((r, i) => (\r
                <figure key={r.name} className="lb-review" data-on={i === review ? '' : undefined} aria-hidden={i !== review}>\r
                  <blockquote>\r
                    <p>“{r.text}”</p>\r
                  </blockquote>\r
                  <figcaption>\r
                    <span className="lb-review__name">{r.name}</span>\r
                    <span>{r.when}</span>\r
                  </figcaption>\r
                </figure>\r
              ))}\r
            </div>\r
            <div className="lb-reviews__dots" role="group" aria-label="Choose a review">\r
              {REVIEWS.map((r, i) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={r.name} type="button" aria-label={\`Review by \${r.name}\`} aria-pressed={i === review} onClick={() => setReview(i)}>\r
                  <i />\r
                </button>\r
              ))}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* Photo wall */}\r
        <section className="lb-wall" aria-labelledby="lb-wall-title">\r
          <div className="lb-wall__head">\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-h2" id="lb-wall-title" data-reveal>\r
              Come as <em>you are</em>\r
            </h2>\r
            <a className="lb-link" href="#top" data-reveal>\r
              @{handle} <Arrow />\r
            </a>\r
          </div>\r
          <div className="lb-wall__grid">\r
            {GALLERY.map((g, i) => (\r
              <figure key={g.caption} className="lb-wall__item" data-size={g.size} data-reveal style={{ '--lb-i': i % 3 } as CSSProperties}>\r
                <Pic id={g.photo} alt={g.alt} max={1400} sizes="(min-width: 900px) 33vw, 50vw" />\r
                <figcaption>{g.caption}</figcaption>\r
              </figure>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* Private dining */}\r
        <section className="lb-events" id="events" data-scroll aria-labelledby="lb-events-title">\r
          <div className="lb-events__bg">\r
            <Pic id={PHOTO.table} alt="" sizes="100vw" />\r
          </div>\r
          <div className="lb-events__body">\r
            <div className="lb-label">\r
              <span>05</span> Private dining\r
            </div>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-events__title" id="lb-events-title">\r
              One long table, <em>for up to 24</em>\r
            </h2>\r
            <p>\r
              Birthdays, rehearsal dinners and team nights. The back room seats 24 around one oak table, with a set menu built\r
              around the fire and wine chosen by our team.\r
            </p>\r
            <a className="lb-btn lb-btn--light" href={\`mailto:\${email}?subject=Private%20dining\`}>\r
              Plan an event <Arrow />\r
            </a>\r
          </div>\r
        </section>\r
\r
        {/* Visit and book */}\r
        <section className="lb-visit" id="visit" aria-labelledby="lb-visit-title">\r
          <div className="lb-head">\r
            <div className="lb-label" data-reveal>\r
              <span>06</span> Visit\r
            </div>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-h2" id="lb-visit-title" data-reveal>\r
              Pull up <em>a chair</em>\r
            </h2>\r
          </div>\r
          <div className="lb-visit__grid">\r
            <form className="lb-book" id="book" onSubmit={book} aria-label="Book a table">\r
              {booked && chosen ? (\r
                <div className="lb-book__done" role="status">\r
                  <span className="lb-book__check" aria-hidden="true">\r
                    <svg viewBox="0 0 24 24">\r
                      <path d="M5 12.5l4.5 4.5L19 7.5" />\r
                    </svg>\r
                  </span>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Your table is held</h3>\r
                  <p>\r
                    {guests} {guests === 1 ? 'guest' : 'guests'} on {chosen.long} at {time}. We will text you to confirm.\r
                  </p>\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="lb-btn lb-btn--ghost" onClick={() => setBooked(false)}>\r
                    Change booking\r
                  </button>\r
                </div>\r
              ) : (\r
                <>\r
                  <div className="lb-book__top">\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Book a table</h3>\r
                    <span className="lb-status" data-open={status.open ? 'true' : 'false'}>\r
                      <i aria-hidden="true" />\r
                      {status.line}\r
                    </span>\r
                  </div>\r
                  <fieldset className="lb-book__field">\r
                    <legend>Date</legend>\r
                    <div className="lb-book__days">\r
                      {days.length\r
                        ? days.map((d) => (\r
                            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                              key={d.key}\r
                              type="button"\r
                              className="lb-book__day"\r
                              aria-pressed={chosen?.key === d.key}\r
                              disabled={!d.times.length}\r
                              onClick={() => setDay(d.key)}\r
                              aria-label={d.times.length ? d.long : \`\${d.long}, closed\`}\r
                            >\r
                              <span>{d.weekday}</span>\r
                              <b>{d.date}</b>\r
                              <span>{d.times.length ? d.month : 'Closed'}</span>\r
                            </button>\r
                          ))\r
                        : Array.from({ length: 10 }, (_, i) => <span key={i} className="lb-book__day lb-book__day--ghost" />)}\r
                    </div>\r
                  </fieldset>\r
                  <div className="lb-book__row">\r
                    <fieldset className="lb-book__field">\r
                      <legend>Guests</legend>\r
                      <div className="lb-stepper">\r
                        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-label="One guest fewer" disabled={guests <= 1} onClick={() => setGuests((g) => g - 1)}>\r
                          −\r
                        </button>\r
                        <output aria-live="polite">\r
                          {guests} {guests === 1 ? 'guest' : 'guests'}\r
                        </output>\r
                        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-label="One guest more" disabled={guests >= MAX_GUESTS} onClick={() => setGuests((g) => g + 1)}>\r
                          +\r
                        </button>\r
                      </div>\r
                    </fieldset>\r
                    <p className="lb-book__hint">\r
                      {guests > 8 ? 'For 9 or more, we will call you to plan the table.' : 'Tables are yours for two hours.'}\r
                    </p>\r
                  </div>\r
                  <fieldset className="lb-book__field">\r
                    <legend>Time</legend>\r
                    <div className="lb-book__times">\r
                      {chosen?.times.map((t) => (\r
                        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={t} type="button" className="lb-chip" aria-pressed={t === time} onClick={() => setSlot(t)}>\r
                          {t}\r
                        </button>\r
                      ))}\r
                    </div>\r
                  </fieldset>\r
                  <div className="lb-book__row lb-book__row--inputs">\r
                    <label className="lb-input">\r
                      <span>Name</span>\r
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} required name="name" autoComplete="name" placeholder="Your name" />\r
                    </label>\r
                    <label className="lb-input">\r
                      <span>Phone</span>\r
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} required name="phone" type="tel" autoComplete="tel" placeholder="For a text to confirm" />\r
                    </label>\r
                  </div>\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="submit" className="lb-btn lb-btn--accent lb-book__submit" disabled={!time}>\r
                    {chosen && time ? \`Book for \${guests} · \${chosen.weekday} \${chosen.weekday === 'Today' ? '' : chosen.date + ' '}at \${time}\` : 'Book a table'}\r
                    <Arrow />\r
                  </button>\r
                </>\r
              )}\r
            </form>\r
\r
            <div className="lb-info">\r
              <div className="lb-map">\r
                <StreetMap label={brand} />\r
                <a\r
                  className="lb-btn lb-btn--chip lb-map__link"\r
                  href={\`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(\`\${ADDRESS.street}, \${ADDRESS.city}\`)}\`}\r
                  target="_blank"\r
                  rel="noreferrer"\r
                >\r
                  Directions <Arrow />\r
                </a>\r
              </div>\r
              <div className="lb-info__cols">\r
                <div>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-info__title">Find us</h3>\r
                  <p>\r
                    {ADDRESS.street}\r
                    <br />\r
                    {ADDRESS.area}, {ADDRESS.city}\r
                  </p>\r
                  <p>\r
                    <a href={\`tel:\${PHONE.replace(/\\s/g, '')}\`}>{PHONE}</a>\r
                    <br />\r
                    <a href={\`mailto:\${email}\`}>{email}</a>\r
                  </p>\r
                </div>\r
                <div>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="lb-info__title">Hours</h3>\r
                  <ul className="lb-hours">\r
                    {[1, 2, 3, 4, 5, 6, 0].map((i) => {\r
                      const h = HOURS[i]!;\r
                      return (\r
                        <li key={h.day} data-today={i === today ? '' : undefined}>\r
                          <span>{h.day.slice(0, 3)}</span>\r
                          <span>{h.open === null || h.close === null ? 'Closed' : \`\${clockHour(h.open)} – \${clockHour(h.close)}\`}</span>\r
                        </li>\r
                      );\r
                    })}\r
                  </ul>\r
                </div>\r
              </div>\r
            </div>\r
          </div>\r
        </section>\r
      </main>\r
\r
      <footer className="lb-footer">\r
        <div className="lb-footer__top">\r
          <form className="lb-news" onSubmit={join}>\r
            <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>\r
              Tonight’s plates, <em>once a week</em>\r
            </h3>\r
            {joined ? (\r
              <p role="status">Thank you. The first letter arrives on Thursday.</p>\r
            ) : (\r
              <div className="lb-news__row">\r
                <label className="lb-sr" htmlFor="lb-news-email">\r
                  Email\r
                </label>\r
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} id="lb-news-email" type="email" required placeholder="Your email" autoComplete="email" />\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="submit" className="lb-btn lb-btn--accent">\r
                  Join\r
                </button>\r
              </div>\r
            )}\r
          </form>\r
          <div className="lb-footer__cols">\r
            <div>\r
              <h4 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Visit</h4>\r
              <p>\r
                {ADDRESS.street}\r
                <br />\r
                {ADDRESS.area}, {ADDRESS.city}\r
              </p>\r
            </div>\r
            <div>\r
              <h4 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Open</h4>\r
              <p>\r
                Tue to Thu, 5 pm to 11 pm\r
                <br />\r
                Fri and Sat, noon to midnight\r
                <br />\r
                Sun, noon to 9 pm\r
              </p>\r
            </div>\r
            <div>\r
              <h4 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>Follow</h4>\r
              <ul>\r
                {SOCIAL.map((s) => (\r
                  <li key={s}>\r
                    <a href="#top" className="lb-link">\r
                      {s}\r
                    </a>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div className="lb-footer__bottom">\r
          <span>\r
            © {year} {brand}\r
          </span>\r
          <span>Allergens · Gift cards · Jobs</span>\r
          <a href="#top" className="lb-link">\r
            Back to top\r
          </a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};