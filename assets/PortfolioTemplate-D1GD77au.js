var e=`import {\r
  useCallback,\r
  useEffect,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type CSSProperties,\r
  type FormEvent,\r
  type PointerEvent as ReactPointerEvent,\r
  type RefObject,\r
} from 'react';\r
import './PortfolioTemplate.css';\r
\r
/**\r
 * PortfolioTemplate — a whole personal site for an independent designer and\r
 * developer, with sections made only for it: a navbar with an "available"\r
 * light and your local time, a hero where your name fills the width and a\r
 * lens drifts over it to show your portrait through the letters, three case\r
 * studies that stack up as you scroll, a work index whose photo follows the\r
 * cursor, an about block with a desk photo you can explore, services with a\r
 * process line that fills as you scroll, a draggable lab of experiments,\r
 * kind words, awards and writing, a contact block that copies your email and\r
 * shows your open months, and a footer with your name across the full width.\r
 * Change the words and photos right here. Dark or light theme, one accent\r
 * colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Bricolage Grotesque and IBM Plex Mono from Google Fonts (set\r
 * fonts={false} to load your own).\r
 */\r
export interface PortfolioTemplateProps {\r
  /** Your name, used in the navbar, the hero and the footer. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** Hide decorative background gradients with 'none'. */\r
  decoration?: 'default' | 'none';\r
  /** One accent colour for highlights, the lens ring and the status light. */\r
  accent?: string;\r
  /** Load Bricolage Grotesque and IBM Plex Mono from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  portrait: '1772758058699-5b3f1abc384d',\r
  desk: '1744686909434-fd158fca1c35',\r
  lisbon: '1665091982331-e66db14feae6',\r
  harbor: '1628527304948-06157ee3c8a6',\r
  fieldnote: '1773332611514-238856b76198',\r
  kiln: '1796599494085-45108208b36d',\r
  orbit: '1777047023436-35b85bc0412f',\r
  atlas: '1617695744007-68ef55752789',\r
  vale: '1577997352779-c4db787d35c6',\r
  lumen: '1650943574955-ac02c65cfc71',\r
  nimbus: '1676731820551-4b2988ae4e29',\r
  softBody: '1653481351422-91ceed9c94bd',\r
  glass: '1679669693872-12d991fc9d93',\r
  pastel: '1618005198919-d3d4b5a92ead',\r
  prism: '1617791160505-6f00504e3519',\r
  cubes: '1622737133809-d95047b9e673',\r
  bloom: '1757167301187-5777536c564c',\r
  marta: '1580489944761-15a19d654956',\r
  tom: '1651684215020-f7a5b6610f23',\r
  sam: '1611695434369-a8f5d76ceb7b',\r
};\r
\r
const WIDTHS = [480, 800, 1200, 1800, 2400];\r
\r
/** One Unsplash photo at a given width (and an optional height for a fixed crop). */\r
function photo(id: string, w: number, h?: number) {\r
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;\r
}\r
function srcSet(id: string, max = 2400) {\r
  return WIDTHS.filter((w) => w <= max)\r
    .map((w) => \`\${photo(id, w)} \${w}w\`)\r
    .join(', ');\r
}\r
\r
const EMAIL = 'hello@adareyes.design';\r
const ZONE = 'Europe/Lisbon';\r
const CITY = 'Lisbon';\r
\r
const NAV = [\r
  { href: '#pf-work', label: 'Work' },\r
  { href: '#pf-about', label: 'About' },\r
  { href: '#pf-services', label: 'Services' },\r
  { href: '#pf-lab', label: 'Lab' },\r
  { href: '#pf-contact', label: 'Contact' },\r
];\r
\r
const WORDS = ['calm', 'fast', 'honest', 'useful'];\r
\r
const CLIENTS = ['Harbor', 'Fieldnote', 'Kiln Studio', 'Orbit Labs', 'Atlas Type', 'Quinta do Vale', 'Nimbus'];\r
\r
const CASES = [\r
  {\r
    name: 'Harbor',\r
    title: 'A bank built for corner shops.',\r
    kind: 'Web and mobile banking',\r
    year: '2025',\r
    role: 'Lead product designer',\r
    text: 'Shop owners open an account on their phone between customers. I led the product design and built a system of 120 parts that 60 engineers now ship with.',\r
    stats: [\r
      { value: '3 min', label: 'to open an account' },\r
      { value: '+41%', label: 'card payments in six months' },\r
      { value: '120', label: 'parts in the design system' },\r
    ],\r
    image: PHOTO.harbor,\r
    tags: ['Product design', 'Design system', 'Research'],\r
  },\r
  {\r
    name: 'Fieldnote',\r
    title: 'Notes that think like a researcher.',\r
    kind: 'iOS app',\r
    year: '2026',\r
    role: 'Design and build',\r
    text: 'A calm notes app for people who interview for a living. Tags write themselves, quotes link to the moment they were said, and nothing pings you.',\r
    stats: [\r
      { value: '40k', label: 'people use it every week' },\r
      { value: '4.8', label: 'stars on the App Store' },\r
      { value: '14 wk', label: 'from first sketch to launch' },\r
    ],\r
    image: PHOTO.fieldnote,\r
    tags: ['iOS', 'React Native', 'Brand'],\r
  },\r
  {\r
    name: 'Kiln Studio',\r
    title: 'A shop that sells out every drop.',\r
    kind: 'E-commerce',\r
    year: '2025',\r
    role: 'Design and front-end',\r
    text: 'A small ceramics studio with a long waiting list. The new shop loads in a blink on a phone, queues buyers fairly and tells the story behind every glaze.',\r
    stats: [\r
      { value: '52 min', label: 'to sell out the spring drop' },\r
      { value: '1.2 s', label: 'to load on a 4G phone' },\r
      { value: '+63%', label: 'more buyers come back' },\r
    ],\r
    image: PHOTO.kiln,\r
    tags: ['Shopify', 'Art direction', 'Motion'],\r
  },\r
];\r
\r
type Group = 'Product' | 'Web' | 'Brand';\r
const MORE: { name: string; kind: string; role: string; year: string; group: Group; image: string; text: string }[] = [\r
  { name: 'Orbit Labs', kind: 'Mission dashboard', role: 'Front-end lead', year: '2024', group: 'Product', image: PHOTO.orbit, text: 'Live telemetry for a satellite start-up. Thousands of points a second, smooth on any laptop.' },\r
  { name: 'Atlas Type', kind: 'Type foundry site', role: 'Design and build', year: '2024', group: 'Web', image: PHOTO.atlas, text: 'A shop where you test every typeface with your own words before you buy a licence.' },\r
  { name: 'Quinta do Vale', kind: 'Wine brand and shop', role: 'Brand and web', year: '2023', group: 'Brand', image: PHOTO.vale, text: 'A new name, labels and a small online cellar for a family vineyard in the Douro valley.' },\r
  { name: 'Lumen', kind: '3D product launch', role: 'Motion and build', year: '2023', group: 'Web', image: PHOTO.lumen, text: 'A launch page where the lamp builds itself as you scroll. Featured on three design galleries.' },\r
  { name: 'Nimbus Docs', kind: 'Design system docs', role: 'Product design', year: '2022', group: 'Product', image: PHOTO.nimbus, text: 'Docs that show every component live, with the code next to it and a playground for each.' },\r
];\r
const GROUPS: ('All' | Group)[] = ['All', 'Product', 'Web', 'Brand'];\r
\r
const FACTS = [\r
  { label: 'Years in the craft', value: '8' },\r
  { label: 'Products shipped', value: '40+' },\r
  { label: 'Languages', value: 'EN · PT · ES' },\r
];\r
\r
const NOW = [\r
  { label: 'Designing', value: 'a savings feature for Harbor' },\r
  { label: 'Reading', value: 'The Shape of Design by Frank Chimero' },\r
  { label: 'Learning', value: 'Ceramics, badly, on Thursdays' },\r
];\r
\r
const DESK = [\r
  { x: 52, y: 70, title: 'The tablet', text: 'Every icon and flow starts as a scribble here, not in Figma.' },\r
  { x: 20, y: 30, title: 'Sketchbooks', text: 'One per project. Clients get a scan of it at the end.' },\r
  { x: 86, y: 22, title: 'Reference shelf', text: 'Old type specimens and design annuals from Lisbon flea markets.' },\r
];\r
\r
const SERVICES = [\r
  {\r
    name: 'Product design',\r
    kind: 'Product design',\r
    text: 'From a messy idea to tested screens your engineers can build.',\r
    from: 'From €9k',\r
    time: '4 to 8 weeks',\r
    items: ['Research and interviews', 'Flows and wireframes', 'High-fidelity screens', 'Clickable prototype'],\r
  },\r
  {\r
    name: 'Design systems',\r
    kind: 'Design system',\r
    text: 'One set of parts, in Figma and in code, so every screen feels like one product.',\r
    from: 'From €14k',\r
    time: '6 to 10 weeks',\r
    items: ['Audit of what you have', 'Tokens and components', 'Figma library', 'React package and docs'],\r
  },\r
  {\r
    name: 'Websites',\r
    kind: 'Website',\r
    text: 'Fast, accessible sites with motion that helps the story, built in React.',\r
    from: 'From €7k',\r
    time: '3 to 6 weeks',\r
    items: ['Art direction', 'Help with the words', 'Design and build', 'A CMS you can edit'],\r
  },\r
];\r
\r
const STEPS = [\r
  { week: 'Week 1', name: 'Listen', text: 'Calls with your team and your customers. I write down what we heard.' },\r
  { week: 'Week 2', name: 'Sketch', text: 'Rough ideas on paper, then the two best ones as simple screens.' },\r
  { week: 'Week 3+', name: 'Design', text: 'Real screens, tested with real people every Friday.' },\r
  { week: 'Launch', name: 'Ship', text: 'I build it, or sit with your engineers until it ships.' },\r
];\r
\r
const TOOLS = ['Figma', 'React', 'TypeScript', 'Next.js', 'Framer', 'Three.js', 'Rive', 'Shopify'];\r
\r
const LAB = [\r
  { name: 'Soft Body', tool: 'Three.js', year: '2026', image: PHOTO.softBody },\r
  { name: 'Glass Fold', tool: 'Blender', year: '2026', image: PHOTO.glass },\r
  { name: 'Pastel Orbit', tool: 'WebGL', year: '2025', image: PHOTO.pastel },\r
  { name: 'Prism Ribbon', tool: 'Houdini', year: '2025', image: PHOTO.prism },\r
  { name: 'Lantern Cubes', tool: 'Three.js', year: '2024', image: PHOTO.cubes },\r
  { name: 'Bloom', tool: 'Shaders', year: '2024', image: PHOTO.bloom },\r
];\r
\r
const QUOTES = [\r
  {\r
    text: 'Ada found the one problem our customers kept talking about and made it disappear. Our support tickets halved in a month.',\r
    name: 'Sam Okafor',\r
    role: 'Head of Product, Harbor',\r
    image: PHOTO.sam,\r
  },\r
  {\r
    text: 'We sold out in under an hour and the site did not even blink. It finally feels like the pots we make.',\r
    name: 'Marta Silva',\r
    role: 'Founder, Kiln Studio',\r
    image: PHOTO.marta,\r
  },\r
  {\r
    text: 'Rare to find someone who designs this well and also writes the front-end. Our engineers still copy those components.',\r
    name: 'Tom Becker',\r
    role: 'CTO, Orbit Labs',\r
    image: PHOTO.tom,\r
  },\r
];\r
\r
const AWARDS = [\r
  { name: 'Awwwards', what: 'Site of the Day, Kiln Studio', year: '2025' },\r
  { name: 'Apple Design Awards', what: 'Finalist, Fieldnote', year: '2026' },\r
  { name: 'Figma Community', what: 'Top 10 file of the year', year: '2024' },\r
  { name: 'CSS Design Awards', what: 'Website of the Day, Lumen', year: '2023' },\r
];\r
\r
const WRITING = [\r
  { title: 'A design system in one week', date: 'Nov 2026', read: '9 min' },\r
  { title: 'Making a React site feel instant', date: 'Oct 2026', read: '6 min' },\r
  { title: 'How I price a project', date: 'Sep 2026', read: '5 min' },\r
  { title: 'Notes on calm interfaces', date: 'Aug 2026', read: '7 min' },\r
];\r
\r
const KINDS = ['Product design', 'Design system', 'Website', 'Not sure yet'];\r
const BUDGETS = ['€5k to 10k', '€10k to 25k', '€25k+'];\r
\r
/** Room in each of the next six months, starting with this one. */\r
const ROOM = ['Booked', 'Booked', '1 spot', '2 spots', 'Open', 'Open'];\r
\r
const SOCIAL = [\r
  { label: 'Dribbble', href: '#' },\r
  { label: 'GitHub', href: '#' },\r
  { label: 'LinkedIn', href: '#' },\r
  { label: 'Read.cv', href: '#' },\r
];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=IBM+Plex+Mono:wght@400;500&display=swap';\r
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
/** Dark or light text for a background colour, whichever reads better. */\r
function textOn(hex: string) {\r
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());\r
  if (!m) return '#ffffff';\r
  const n = parseInt(m[1]!, 16);\r
  const lin = (c: number) => {\r
    const s = c / 255;\r
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);\r
  };\r
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);\r
  // Pick whichever of ink or white reads better on the accent.\r
  return (l + 0.05) / 0.057 > 1.05 / (l + 0.05) ? '#141218' : '#ffffff';\r
}\r
\r
/** The time where you live, read after the page loads so server and browser agree. */\r
function useLocalTime() {\r
  const [now, setNow] = useState<{ time: string; hour: number } | null>(null);\r
  useEffect(() => {\r
    const read = () => {\r
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());\r
      const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;\r
      const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';\r
      setNow({ time: \`\${String(hour).padStart(2, '0')}:\${minute}\`, hour });\r
    };\r
    read();\r
    const t = window.setInterval(read, 15000);\r
    return () => window.clearInterval(t);\r
  }, []);\r
  return now;\r
}\r
\r
/** The next six months, starting with this one, read after the page loads. */\r
function useMonths() {\r
  const [months, setMonths] = useState<string[]>([]);\r
  useEffect(() => {\r
    const d = new Date();\r
    d.setDate(1);\r
    const list: string[] = [];\r
    for (let i = 0; i < 6; i++) {\r
      list.push(d.toLocaleString('en-US', { month: 'short' }) + (i === 0 || d.getMonth() === 0 ? \` \${d.getFullYear()}\` : ''));\r
      d.setMonth(d.getMonth() + 1);\r
    }\r
    const id = requestAnimationFrame(() => setMonths(list));\r
    return () => cancelAnimationFrame(id);\r
  }, []);\r
  return months;\r
}\r
\r
/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */\r
function useReveal(root: RefObject<HTMLElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {\r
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
      { root: scrollContainer?.current ?? null, threshold: 0.12 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root, scrollContainer]);\r
}\r
\r
/**\r
 * Once per frame while scrolling: writes --pf-p on every [data-scroll]\r
 * element (0 when its top meets the bottom of the view, 1 when its bottom\r
 * leaves the top), writes --pf-cover on every [data-stack] card (how far the\r
 * next card has slid over it), and reports whether the page has scrolled.\r
 */\r
function useScrollEffects(\r
  root: RefObject<HTMLElement | null>,\r
  scrollContainer: RefObject<HTMLElement | null> | undefined,\r
  onScrolled: (scrolled: boolean) => void,\r
) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const target: HTMLElement | Window = scrollContainer?.current ?? window;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));\r
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-stack]'));\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    let frame = 0;\r
    const update = () => {\r
      frame = 0;\r
      const view = !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();\r
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);\r
      items.forEach((item) => {\r
        if (still.matches) {\r
          item.style.setProperty('--pf-p', '1');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--pf-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
      });\r
      cards.forEach((card, i) => {\r
        const next = cards[i + 1];\r
        if (!next || still.matches) {\r
          card.style.setProperty('--pf-cover', '0');\r
          return;\r
        }\r
        const a = card.getBoundingClientRect();\r
        const b = next.getBoundingClientRect();\r
        const cover = 1 - (b.top - a.top) / Math.max(1, a.height);\r
        card.style.setProperty('--pf-cover', Math.min(1, Math.max(0, cover)).toFixed(4));\r
      });\r
    };\r
    const queue = () => {\r
      if (!frame) frame = requestAnimationFrame(update);\r
    };\r
    update();\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', queue);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', queue);\r
    };\r
  }, [root, scrollContainer, onScrolled]);\r
}\r
\r
/** Sets --pf-name-size on the box so the line inside fills its width exactly. */\r
function useFitText(box: RefObject<HTMLElement | null>, line: RefObject<HTMLElement | null>, text: string) {\r
  useLayoutEffect(() => {\r
    const el = box.current;\r
    const m = line.current;\r
    if (!el || !m) return;\r
    const fit = () => {\r
      const size = parseFloat(getComputedStyle(m).fontSize);\r
      const w = m.scrollWidth;\r
      const room = el.clientWidth;\r
      if (size && w && room) el.style.setProperty('--pf-name-size', \`\${((size * room) / w).toFixed(2)}px\`);\r
    };\r
    fit();\r
    // Fit again once the web font arrives (it is narrower than the fallback), and when either box resizes.\r
    document.fonts?.ready.then(fit);\r
    document.fonts?.addEventListener?.('loadingdone', fit);\r
    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;\r
    ro?.observe(el);\r
    ro?.observe(m);\r
    return () => {\r
      ro?.disconnect();\r
      document.fonts?.removeEventListener?.('loadingdone', fit);\r
    };\r
  }, [box, line, text]);\r
}\r
\r
/** Your name in big letters, filling the row. Letters rise one after another. */\r
function Name({ text, as = 'p', className }: { text: string; as?: 'h1' | 'p'; className: string }) {\r
  const box = useRef<HTMLDivElement>(null);\r
  const line = useRef<HTMLHeadingElement>(null);\r
  useFitText(box, line, text);\r
  const Tag = as;\r
  return (\r
    <div ref={box} className={className}>\r
      <Tag ref={line} className="portfolio-template__name-line" aria-label={text}>\r
        {Array.from(text).map((ch, i) => (\r
          <span key={i} aria-hidden="true" style={{ '--i': i } as CSSProperties}>\r
            {ch === ' ' ? '\\u00a0' : ch}\r
          </span>\r
        ))}\r
      </Tag>\r
    </div>\r
  );\r
}\r
\r
function initials(name: string) {\r
  const letters = name\r
    .split(/\\s+/)\r
    .filter(Boolean)\r
    .slice(0, 2)\r
    .map((w) => w.charAt(0).toUpperCase())\r
    .join('');\r
  return letters || 'AR';\r
}\r
\r
const Arrow = ({ d = 'M3 13 13 3M5 3h8v8' }: { d?: string }) => (\r
  <svg viewBox="0 0 16 16" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
\r
export default function PortfolioTemplate({\r
  brand = 'Ada Reyes',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#AA97F6',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: PortfolioTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const hero = useRef<HTMLDivElement>(null);\r
  const lens = useRef<HTMLDivElement>(null);\r
  const index = useRef<HTMLDivElement>(null);\r
  const follow = useRef<HTMLDivElement>(null);\r
  const rail = useRef<HTMLUListElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [word, setWord] = useState(0);\r
  const [group, setGroup] = useState<'All' | Group>('All');\r
  const [hovered, setHovered] = useState(-1);\r
  const [open, setOpen] = useState(-1);\r
  const [pin, setPin] = useState(0);\r
  const [railP, setRailP] = useState(0);\r
  const [quote, setQuote] = useState(0);\r
  const [paused, setPaused] = useState(false);\r
  const [copied, setCopied] = useState(false);\r
  const [kind, setKind] = useState(KINDS[0]);\r
  const [budget, setBudget] = useState(BUDGETS[1]);\r
  const [sent, setSent] = useState('');\r
  const now = useLocalTime();\r
  const months = useMonths();\r
  const first = brand.trim().split(/\\s+/)[0] || 'Ada';\r
  useFonts(fonts);\r
  useReveal(root, scrollContainer);\r
  useScrollEffects(root, scrollContainer, setScrolled);\r
\r
  // Close the phone menu with Escape.\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  // The highlighted word in the hero changes every few seconds.\r
  useEffect(() => {\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const t = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2600);\r
    return () => window.clearInterval(t);\r
  }, []);\r
\r
  // Kind words move on by themselves unless you point at them.\r
  useEffect(() => {\r
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const t = window.setTimeout(() => setQuote((q) => (q + 1) % QUOTES.length), 7000);\r
    return () => window.clearTimeout(t);\r
  }, [quote, paused]);\r
\r
  // The lens over the name follows the mouse; with no mouse over it, it drifts by itself.\r
  useEffect(() => {\r
    const box = hero.current;\r
    const glass = lens.current;\r
    if (!box || !glass) return;\r
    let raf = 0;\r
    let inside = false;\r
    let x = 0.66;\r
    let y = 0.5;\r
    let tx = x;\r
    let ty = y;\r
    const begin = performance.now();\r
    const set = () => {\r
      glass.style.setProperty('--pf-lx', \`\${(x * 100).toFixed(2)}%\`);\r
      glass.style.setProperty('--pf-ly', \`\${(y * 100).toFixed(2)}%\`);\r
    };\r
    const tick = (t: number) => {\r
      if (!inside) {\r
        const s = (t - begin) / 1000;\r
        tx = 0.5 + Math.sin(s * 0.38 + 0.4) * 0.38;\r
        ty = 0.5 + Math.sin(s * 0.67 + 1) * 0.12;\r
      }\r
      x += (tx - x) * 0.1;\r
      y += (ty - y) * 0.1;\r
      set();\r
      raf = requestAnimationFrame(tick);\r
    };\r
    const move = (e: PointerEvent) => {\r
      if (e.pointerType !== 'mouse') return;\r
      const r = box.getBoundingClientRect();\r
      inside = true;\r
      tx = (e.clientX - r.left) / r.width;\r
      ty = (e.clientY - r.top) / r.height;\r
      glass.setAttribute('data-near', '');\r
    };\r
    const leave = () => {\r
      inside = false;\r
      glass.removeAttribute('data-near');\r
    };\r
    set();\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    raf = requestAnimationFrame(tick);\r
    box.addEventListener('pointermove', move);\r
    box.addEventListener('pointerleave', leave);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      box.removeEventListener('pointermove', move);\r
      box.removeEventListener('pointerleave', leave);\r
    };\r
  }, []);\r
\r
  // In the work index, a photo follows the cursor (mouse only).\r
  const followMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {\r
    const box = index.current;\r
    const card = follow.current;\r
    if (!box || !card || e.pointerType !== 'mouse') return;\r
    const r = box.getBoundingClientRect();\r
    card.style.setProperty('--pf-fx', \`\${e.clientX - r.left}px\`);\r
    card.style.setProperty('--pf-fy', \`\${e.clientY - r.top}px\`);\r
  }, []);\r
\r
  // The lab rail can be dragged with a mouse; touch scrolls it natively.\r
  useEffect(() => {\r
    const el = rail.current;\r
    if (!el) return;\r
    let down = false;\r
    let startX = 0;\r
    let startLeft = 0;\r
    let moved = 0;\r
    const onScroll = () => {\r
      const max = el.scrollWidth - el.clientWidth;\r
      setRailP(max > 0 ? el.scrollLeft / max : 1);\r
    };\r
    const press = (e: PointerEvent) => {\r
      if (e.pointerType !== 'mouse' || e.button !== 0) return;\r
      down = true;\r
      moved = 0;\r
      startX = e.clientX;\r
      startLeft = el.scrollLeft;\r
      el.setAttribute('data-dragging', '');\r
    };\r
    const drag = (e: PointerEvent) => {\r
      if (!down) return;\r
      moved = Math.abs(e.clientX - startX);\r
      el.scrollLeft = startLeft - (e.clientX - startX);\r
    };\r
    const release = () => {\r
      down = false;\r
      el.removeAttribute('data-dragging');\r
    };\r
    const click = (e: MouseEvent) => {\r
      if (moved > 6) e.preventDefault();\r
    };\r
    onScroll();\r
    el.addEventListener('scroll', onScroll, { passive: true });\r
    el.addEventListener('pointerdown', press);\r
    window.addEventListener('pointermove', drag);\r
    window.addEventListener('pointerup', release);\r
    window.addEventListener('resize', onScroll);\r
    el.addEventListener('click', click, true);\r
    return () => {\r
      el.removeEventListener('scroll', onScroll);\r
      el.removeEventListener('pointerdown', press);\r
      window.removeEventListener('pointermove', drag);\r
      window.removeEventListener('pointerup', release);\r
      window.removeEventListener('resize', onScroll);\r
      el.removeEventListener('click', click, true);\r
    };\r
  }, []);\r
\r
  const nudgeRail = (dir: number) => {\r
    const el = rail.current;\r
    if (!el) return;\r
    const item = el.querySelector<HTMLElement>('li');\r
    el.scrollBy({ left: dir * ((item?.offsetWidth ?? 320) + 16), behavior: 'smooth' });\r
  };\r
\r
  const copyEmail = () => {\r
    const done = () => {\r
      setCopied(true);\r
      window.setTimeout(() => setCopied(false), 2200);\r
    };\r
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(EMAIL).then(done, done);\r
    else done();\r
  };\r
\r
  const askAbout = (k: string) => {\r
    setKind(k);\r
    setSent('');\r
    root.current?.querySelector('#pf-contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });\r
  };\r
\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    const data = new FormData(e.currentTarget);\r
    const who = String(data.get('name') || '').trim().split(/\\s+/)[0];\r
    setSent(\`Thanks\${who ? \`, \${who}\` : ''}. I read every note myself and reply within two working days.\`);\r
    e.currentTarget.reset();\r
  };\r
\r
  const freeAt = ROOM.findIndex((r) => r !== 'Booked');\r
  const nextFree = months[freeAt] ?? '';\r
  const shown = MORE.filter((m) => group === 'All' || m.group === group);\r
  const style = {\r
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,\r
    '--pf-accent': \`var(--cg-accent, \${accent})\`,\r
    '--pf-on-accent': textOn(accent),\r
  } as CSSProperties;\r
\r
  return (\r
    <div ref={root} className={\`portfolio-template \${className}\`} data-theme={theme} style={style}>\r
      {/* ── Navbar ─────────────────────────────────────────── */}\r
      <nav\r
        className="portfolio-template__nav"\r
        data-scrolled={scrolled ? '' : undefined}\r
        data-open={menu ? '' : undefined}\r
        aria-label="Main"\r
      >\r
        <a href="#pf-top" className="portfolio-template__brand" onClick={() => setMenu(false)}>\r
          <span className="portfolio-template__monogram" aria-hidden="true">\r
            {initials(brand)}\r
          </span>\r
          <span>{brand}</span>\r
        </a>\r
        <ul className="portfolio-template__nav-links">\r
          {NAV.map((n, i) => (\r
            <li key={n.href}>\r
              <a href={n.href}>\r
                <small>{String(i + 1).padStart(2, '0')}</small>\r
                {n.label}\r
              </a>\r
            </li>\r
          ))}\r
        </ul>\r
        <div className="portfolio-template__nav-end">\r
          <span className="portfolio-template__clock">\r
            {CITY} <b>{now ? now.time : '--:--'}</b>\r
          </span>\r
          <a href="#pf-contact" className="portfolio-template__status">\r
            <i aria-hidden="true" />\r
            {nextFree ? \`Free from \${nextFree.split(' ')[0]}\` : 'Available'}\r
          </a>\r
          <button\r
            type="button"\r
            className="portfolio-template__burger"\r
            aria-expanded={menu}\r
            aria-controls="pf-sheet"\r
            onClick={() => setMenu((m) => !m)}\r
          >\r
            <span aria-hidden="true" />\r
            <span className="portfolio-template__sr">{menu ? 'Close menu' : 'Open menu'}</span>\r
          </button>\r
        </div>\r
      </nav>\r
      <div id="pf-sheet" className="portfolio-template__sheet" data-open={menu ? '' : undefined} hidden={!menu}>\r
        <ul>\r
          {NAV.map((n, i) => (\r
            <li key={n.href} style={{ '--i': i } as CSSProperties}>\r
              <a href={n.href} onClick={() => setMenu(false)}>\r
                <small>{String(i + 1).padStart(2, '0')}</small>\r
                {n.label}\r
              </a>\r
            </li>\r
          ))}\r
        </ul>\r
        <button type="button" className="portfolio-template__sheet-mail" onClick={copyEmail}>\r
          {copied ? 'Email copied' : EMAIL}\r
        </button>\r
      </div>\r
\r
      {/* ── Hero ───────────────────────────────────────────── */}\r
      <header id="pf-top" className="portfolio-template__hero">\r
        <div className="portfolio-template__hero-meta">\r
          <span>Portfolio 2019 to 2026</span>\r
          <span>Independent designer and developer</span>\r
          <span>38.72° N, 9.14° W</span>\r
        </div>\r
        <div ref={hero} className="portfolio-template__stage">\r
          <Name text={brand} as="h1" className="portfolio-template__name" />\r
          <div ref={lens} className="portfolio-template__lens" aria-hidden="true">\r
            <img\r
              src={photo(PHOTO.portrait, 640, 640)}\r
              srcSet={\`\${photo(PHOTO.portrait, 640, 640)} 640w, \${photo(PHOTO.portrait, 1000, 1000)} 1000w\`}\r
              sizes="(max-width: 900px) 320px, 560px"\r
              alt=""\r
              loading="eager"\r
              decoding="async"\r
            />\r
            <Name text={brand} className="portfolio-template__name portfolio-template__name--lens" />\r
          </div>\r
        </div>\r
        <div className="portfolio-template__hero-foot">\r
          <p className="portfolio-template__intro">\r
            I design and build{' '}\r
            <span className="portfolio-template__word">\r
              {WORDS.map((w, i) => (\r
                <span key={w} data-on={i === word ? '' : undefined} aria-hidden={i !== word}>\r
                  {w}\r
                </span>\r
              ))}\r
            </span>{' '}\r
            products for teams who care about the small things.\r
          </p>\r
          <aside className="portfolio-template__now-card">\r
            <img src={photo(PHOTO.portrait, 160, 160)} alt={\`\${brand}, portrait\`} loading="eager" />\r
            <div>\r
              <small>Now</small>\r
              <p>Designing a savings feature for Harbor. Booking new work{nextFree ? \` from \${nextFree}\` : ' soon'}.</p>\r
            </div>\r
          </aside>\r
          <div className="portfolio-template__hero-actions">\r
            <a href="#pf-work" className="portfolio-template__button">\r
              See selected work\r
              <Arrow d="M8 2v12M3 9l5 5 5-5" />\r
            </a>\r
            <button type="button" className="portfolio-template__button portfolio-template__button--ghost" onClick={copyEmail}>\r
              {copied ? 'Copied to clipboard' : 'Copy email'}\r
            </button>\r
          </div>\r
        </div>\r
        <div className="portfolio-template__clients">\r
          <span>Trusted by</span>\r
          <ul>\r
            {CLIENTS.map((c) => (\r
              <li key={c}>{c}</li>\r
            ))}\r
          </ul>\r
        </div>\r
      </header>\r
\r
      {/* ── Case studies (stacking) ────────────────────────── */}\r
      <section id="pf-work" className="portfolio-template__cases" aria-labelledby="pf-cases-title">\r
        <div className="portfolio-template__head" data-reveal>\r
          <small>(01) Selected work</small>\r
          <h2 id="pf-cases-title">\r
            Three projects I would <em>happily</em> do again.\r
          </h2>\r
        </div>\r
        <ol className="portfolio-template__stack">\r
          {CASES.map((c, i) => (\r
            <li key={c.name} className="portfolio-template__case" data-stack style={{ '--i': i } as CSSProperties}>\r
              <article>\r
                <div className="portfolio-template__case-text">\r
                  <div className="portfolio-template__case-top">\r
                    <span>{String(i + 1).padStart(2, '0')} / 03</span>\r
                    <span>{c.kind}</span>\r
                    <span>{c.year}</span>\r
                  </div>\r
                  <h3>\r
                    <small>{c.name}</small>\r
                    {c.title}\r
                  </h3>\r
                  <p>{c.text}</p>\r
                  <dl className="portfolio-template__stats">\r
                    {c.stats.map((s) => (\r
                      <div key={s.label}>\r
                        <dt>{s.label}</dt>\r
                        <dd>{s.value}</dd>\r
                      </div>\r
                    ))}\r
                  </dl>\r
                  <div className="portfolio-template__case-foot">\r
                    <ul className="portfolio-template__tags">\r
                      {c.tags.map((t) => (\r
                        <li key={t}>{t}</li>\r
                      ))}\r
                    </ul>\r
                    <a href="#pf-work" className="portfolio-template__link">\r
                      Read the case study\r
                      <Arrow />\r
                    </a>\r
                  </div>\r
                </div>\r
                <figure className="portfolio-template__case-photo">\r
                  <img\r
                    src={photo(c.image, 1400)}\r
                    srcSet={srcSet(c.image, 1800)}\r
                    sizes="(max-width: 900px) 100vw, 55vw"\r
                    alt={\`\${c.name}, \${c.kind.toLowerCase()}\`}\r
                    loading="lazy"\r
                    decoding="async"\r
                  />\r
                  <figcaption>{c.role}</figcaption>\r
                </figure>\r
              </article>\r
            </li>\r
          ))}\r
        </ol>\r
      </section>\r
\r
      {/* ── Work index (cursor photo) ──────────────────────── */}\r
      <section className="portfolio-template__index" aria-labelledby="pf-index-title">\r
        <div className="portfolio-template__index-head" data-reveal>\r
          <h2 id="pf-index-title">\r
            More work <sup>{String(shown.length).padStart(2, '0')}</sup>\r
          </h2>\r
          <div className="portfolio-template__filters" role="group" aria-label="Filter projects">\r
            {GROUPS.map((g) => (\r
              <button\r
                key={g}\r
                type="button"\r
                aria-pressed={group === g}\r
                onClick={() => {\r
                  setGroup(g);\r
                  setOpen(-1);\r
                }}\r
              >\r
                {g}\r
              </button>\r
            ))}\r
          </div>\r
        </div>\r
        <div ref={index} className="portfolio-template__rows" onPointerMove={followMove} onPointerLeave={() => setHovered(-1)}>\r
          <div ref={follow} className="portfolio-template__follow" data-on={hovered >= 0 && open < 0 ? '' : undefined} aria-hidden="true">\r
            {MORE.map((m, i) => (\r
              <img key={m.name} src={photo(m.image, 720, 540)} alt="" data-on={hovered === i ? '' : undefined} loading="lazy" />\r
            ))}\r
          </div>\r
          <ul>\r
            {MORE.map((m, i) =>\r
              shown.includes(m) ? (\r
                <li key={m.name} className="portfolio-template__row" data-open={open === i ? '' : undefined}>\r
                  <button\r
                    type="button"\r
                    aria-expanded={open === i}\r
                    aria-controls={\`pf-row-\${i}\`}\r
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}\r
                    onClick={() => setOpen((o) => (o === i ? -1 : i))}\r
                  >\r
                    <span className="portfolio-template__row-year">{m.year}</span>\r
                    <span className="portfolio-template__row-name">{m.name}</span>\r
                    <span className="portfolio-template__row-kind">{m.kind}</span>\r
                    <span className="portfolio-template__row-role">{m.role}</span>\r
                    <img className="portfolio-template__row-thumb" src={photo(m.image, 240, 180)} alt="" loading="lazy" />\r
                    <span className="portfolio-template__row-plus" aria-hidden="true" />\r
                  </button>\r
                  <div id={\`pf-row-\${i}\`} className="portfolio-template__row-body" role="region" aria-label={m.name}>\r
                    <div>\r
                      <img src={photo(m.image, 900, 560)} alt={\`\${m.name}, \${m.kind.toLowerCase()}\`} loading="lazy" />\r
                      <div>\r
                        <p>{m.text}</p>\r
                        <a href="#pf-work" className="portfolio-template__link" tabIndex={open === i ? 0 : -1}>\r
                          Visit project\r
                          <Arrow />\r
                        </a>\r
                      </div>\r
                    </div>\r
                  </div>\r
                </li>\r
              ) : null,\r
            )}\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* ── About (desk with pins) ─────────────────────────── */}\r
      <section id="pf-about" className="portfolio-template__about" aria-labelledby="pf-about-title">\r
        <figure className="portfolio-template__desk" data-reveal>\r
          <img\r
            src={photo(PHOTO.desk, 1400)}\r
            srcSet={srcSet(PHOTO.desk, 1800)}\r
            sizes="(max-width: 900px) 100vw, 50vw"\r
            alt={\`\${first} at the desk in the studio\`}\r
            loading="lazy"\r
            decoding="async"\r
          />\r
          {DESK.map((d, i) => (\r
            <button\r
              key={d.title}\r
              type="button"\r
              className="portfolio-template__pin"\r
              style={{ left: \`\${d.x}%\`, top: \`\${d.y}%\` }}\r
              aria-pressed={pin === i}\r
              aria-label={d.title}\r
              onClick={() => setPin(i)}\r
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPin(i)}\r
            >\r
              {i + 1}\r
            </button>\r
          ))}\r
          <figcaption aria-live="polite">\r
            <b>\r
              {pin + 1}. {DESK[pin]!.title}\r
            </b>\r
            {DESK[pin]!.text}\r
          </figcaption>\r
        </figure>\r
        <div className="portfolio-template__about-text">\r
          <small data-reveal>(02) About</small>\r
          <h2 id="pf-about-title" data-reveal>\r
            Hi, I’m {first}. I turn complicated products into ones that feel <em>obvious</em>.\r
          </h2>\r
          <p data-reveal>\r
            For eight years I have worked between design and code, first in studios, now on my own from a small room above a\r
            bakery in {CITY}. I take on four projects a year, so each one gets my full attention from the first call to the\r
            last line of CSS.\r
          </p>\r
          <dl className="portfolio-template__facts" data-reveal>\r
            {FACTS.map((f) => (\r
              <div key={f.label}>\r
                <dt>{f.label}</dt>\r
                <dd>{f.value}</dd>\r
              </div>\r
            ))}\r
            <div>\r
              <dt>Time in {CITY}</dt>\r
              <dd>{now ? now.time : '--:--'}</dd>\r
            </div>\r
          </dl>\r
          <ul className="portfolio-template__now" data-reveal>\r
            {NOW.map((n) => (\r
              <li key={n.label}>\r
                <span>{n.label}</span>\r
                {n.value}\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* ── Services + process ─────────────────────────────── */}\r
      <section id="pf-services" className="portfolio-template__services" aria-labelledby="pf-services-title">\r
        <div className="portfolio-template__head" data-reveal>\r
          <small>(03) Services</small>\r
          <h2 id="pf-services-title">\r
            Three ways I can <em>help</em>.\r
          </h2>\r
        </div>\r
        <ul className="portfolio-template__offers">\r
          {SERVICES.map((s, i) => (\r
            <li key={s.name} data-reveal style={{ '--i': i } as CSSProperties}>\r
              <span className="portfolio-template__offer-n">{String(i + 1).padStart(2, '0')}</span>\r
              <h3>{s.name}</h3>\r
              <p>{s.text}</p>\r
              <ul>\r
                {s.items.map((it) => (\r
                  <li key={it}>{it}</li>\r
                ))}\r
              </ul>\r
              <div className="portfolio-template__offer-foot">\r
                <span>\r
                  <b>{s.from}</b>\r
                  {s.time}\r
                </span>\r
                <button type="button" onClick={() => askAbout(s.kind)}>\r
                  Ask about this\r
                </button>\r
              </div>\r
            </li>\r
          ))}\r
        </ul>\r
        <div className="portfolio-template__process" data-scroll>\r
          <h3 data-reveal>How a project goes</h3>\r
          <ol>\r
            {STEPS.map((s, i) => (\r
              <li key={s.name} style={{ '--i': i } as CSSProperties}>\r
                <small>{s.week}</small>\r
                <b>{s.name}</b>\r
                <p>{s.text}</p>\r
              </li>\r
            ))}\r
          </ol>\r
          <ul className="portfolio-template__tools" aria-label="Tools I use" data-reveal>\r
            {TOOLS.map((t) => (\r
              <li key={t}>{t}</li>\r
            ))}\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* ── Lab (drag rail) ────────────────────────────────── */}\r
      <section id="pf-lab" className="portfolio-template__lab" aria-labelledby="pf-lab-title">\r
        <div className="portfolio-template__lab-head" data-reveal>\r
          <div>\r
            <small>(04) Lab</small>\r
            <h2 id="pf-lab-title">\r
              Things I make on <em>Sundays</em>.\r
            </h2>\r
          </div>\r
          <div className="portfolio-template__lab-nav">\r
            <button type="button" onClick={() => nudgeRail(-1)} aria-label="Previous experiments" disabled={railP <= 0.01}>\r
              <Arrow d="M14 8H2M7 3 2 8l5 5" />\r
            </button>\r
            <button type="button" onClick={() => nudgeRail(1)} aria-label="More experiments" disabled={railP >= 0.99}>\r
              <Arrow d="M2 8h12M9 3l5 5-5 5" />\r
            </button>\r
          </div>\r
        </div>\r
        <ul ref={rail} className="portfolio-template__rail" aria-label="Experiments" tabIndex={0}>\r
          {LAB.map((l, i) => (\r
            <li key={l.name} style={{ '--i': i } as CSSProperties}>\r
              <figure>\r
                <img src={photo(l.image, 800, 1000)} alt={\`\${l.name}, an experiment made with \${l.tool}\`} loading="lazy" draggable={false} />\r
                <figcaption>\r
                  <b>{l.name}</b>\r
                  <span>\r
                    {l.tool} · {l.year}\r
                  </span>\r
                </figcaption>\r
              </figure>\r
            </li>\r
          ))}\r
        </ul>\r
        <div className="portfolio-template__rail-bar" aria-hidden="true">\r
          <span style={{ '--pf-rail': railP } as CSSProperties} />\r
        </div>\r
      </section>\r
\r
      {/* ── Kind words ─────────────────────────────────────── */}\r
      <section\r
        className="portfolio-template__words"\r
        aria-labelledby="pf-words-title"\r
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}\r
        onPointerLeave={() => setPaused(false)}\r
        onFocus={() => setPaused(true)}\r
        onBlur={() => setPaused(false)}\r
      >\r
        <small id="pf-words-title" data-reveal>\r
          (05) Kind words\r
        </small>\r
        <div className="portfolio-template__quotes" data-reveal>\r
          {QUOTES.map((q, i) => (\r
            <figure key={q.name} data-on={i === quote ? '' : undefined} aria-hidden={i !== quote}>\r
              <blockquote>\r
                <p>“{q.text}”</p>\r
              </blockquote>\r
              <figcaption>\r
                <img src={photo(q.image, 120, 120)} alt="" loading="lazy" />\r
                <span>\r
                  <b>{q.name}</b>\r
                  {q.role}\r
                </span>\r
              </figcaption>\r
            </figure>\r
          ))}\r
        </div>\r
        <div className="portfolio-template__quote-nav" role="group" aria-label="Choose a quote" data-paused={paused ? '' : undefined}>\r
          {QUOTES.map((q, i) => (\r
            <button key={q.name} type="button" aria-pressed={i === quote} aria-label={\`Quote from \${q.name}\`} onClick={() => setQuote(i)}>\r
              <span key={i === quote ? \`on-\${quote}\` : 'off'} />\r
            </button>\r
          ))}\r
        </div>\r
      </section>\r
\r
      {/* ── Recognition + writing ──────────────────────────── */}\r
      <section className="portfolio-template__notes" aria-label="Recognition and writing">\r
        <div data-reveal>\r
          <h2>Recognition</h2>\r
          <ul className="portfolio-template__awards">\r
            {AWARDS.map((a) => (\r
              <li key={a.what}>\r
                <b>{a.name}</b>\r
                <span>{a.what}</span>\r
                <small>{a.year}</small>\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
        <div data-reveal>\r
          <h2>Writing</h2>\r
          <ul className="portfolio-template__posts">\r
            {WRITING.map((w) => (\r
              <li key={w.title}>\r
                <a href="#pf-contact">\r
                  <span>{w.title}</span>\r
                  <small>\r
                    {w.date} · {w.read}\r
                  </small>\r
                  <Arrow />\r
                </a>\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* ── Contact ────────────────────────────────────────── */}\r
      <section id="pf-contact" className="portfolio-template__contact" aria-labelledby="pf-contact-title">\r
        <div className="portfolio-template__contact-top">\r
          <small data-reveal>(06) Contact</small>\r
          <h2 id="pf-contact-title" data-reveal>\r
            Have a project? <em>Let’s talk.</em>\r
          </h2>\r
          <button type="button" className="portfolio-template__email" onClick={copyEmail} data-reveal>\r
            <span>{EMAIL}</span>\r
            <small aria-live="polite">{copied ? 'Copied' : 'Click to copy'}</small>\r
          </button>\r
        </div>\r
        <div className="portfolio-template__contact-grid">\r
          <div className="portfolio-template__calendar" data-reveal>\r
            <h3>Open months</h3>\r
            <ol>\r
              {months.map((m, i) => (\r
                <li key={m} data-room={ROOM[i] === 'Booked' ? 'booked' : ROOM[i] === 'Open' ? 'open' : 'few'}>\r
                  <span>{m}</span>\r
                  <i aria-hidden="true" />\r
                  <small>{ROOM[i]}</small>\r
                </li>\r
              ))}\r
            </ol>\r
            <figure className="portfolio-template__city">\r
              <img src={photo(PHOTO.lisbon, 900, 640)} alt={\`A street in \${CITY}\`} loading="lazy" />\r
              <figcaption>\r
                {CITY}, {now ? now.time : '--:--'}\r
                {now ? (now.hour >= 9 && now.hour < 19 ? ', at my desk' : ', off for the day') : ''}\r
              </figcaption>\r
            </figure>\r
          </div>\r
          <form className="portfolio-template__form" onSubmit={send} data-reveal>\r
            <fieldset>\r
              <legend>What do you need?</legend>\r
              <div className="portfolio-template__chips">\r
                {KINDS.map((k) => (\r
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>\r
                    {k}\r
                  </button>\r
                ))}\r
              </div>\r
            </fieldset>\r
            <fieldset>\r
              <legend>Budget</legend>\r
              <div className="portfolio-template__chips">\r
                {BUDGETS.map((b) => (\r
                  <button key={b} type="button" aria-pressed={budget === b} onClick={() => setBudget(b)}>\r
                    {b}\r
                  </button>\r
                ))}\r
              </div>\r
            </fieldset>\r
            <div className="portfolio-template__fields">\r
              <label>\r
                <span>Your name</span>\r
                <input name="name" autoComplete="name" required />\r
              </label>\r
              <label>\r
                <span>Email</span>\r
                <input name="email" type="email" autoComplete="email" required />\r
              </label>\r
            </div>\r
            <label>\r
              <span>About the project</span>\r
              <textarea name="message" rows={4} placeholder={\`\${kind}, \${budget}. What are you making, and by when?\`} />\r
            </label>\r
            <button type="submit" className="portfolio-template__button">\r
              Send note\r
              <Arrow d="M2 8h12M9 3l5 5-5 5" />\r
            </button>\r
            <p className="portfolio-template__sent" aria-live="polite">\r
              {sent}\r
            </p>\r
          </form>\r
        </div>\r
      </section>\r
\r
      {/* ── Footer ─────────────────────────────────────────── */}\r
      <footer className="portfolio-template__footer">\r
        <div className="portfolio-template__footer-row">\r
          <ul>\r
            {SOCIAL.map((s) => (\r
              <li key={s.label}>\r
                <a href={s.href}>{s.label}</a>\r
              </li>\r
            ))}\r
          </ul>\r
          <a href="#pf-top" className="portfolio-template__top">\r
            Back to top\r
            <Arrow d="M8 14V2M3 7l5-5 5 5" />\r
          </a>\r
        </div>\r
        <div className="portfolio-template__footer-name" data-reveal>\r
          <Name text={brand} className="portfolio-template__name portfolio-template__name--footer" />\r
        </div>\r
        <div className="portfolio-template__legal">\r
          <span>© 2026 {brand}</span>\r
          <span>Set in Bricolage Grotesque and IBM Plex Mono</span>\r
          <span>\r
            {CITY}, {now ? now.time : '--:--'}\r
          </span>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};