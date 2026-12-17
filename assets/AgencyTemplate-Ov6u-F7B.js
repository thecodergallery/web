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
import './AgencyTemplate.css';\r
\r
/**\r
 * AgencyTemplate — a whole site for a design studio, in an editorial style\r
 * with real photography and sections made only for it: a sticky navbar with a\r
 * live clock and a full-screen menu, a full-width hero whose photo opens to the\r
 * edges as you scroll, a statement that lights up word by word, a case-study\r
 * grid with a "View" cursor, a service list with a crossfading photo, a\r
 * process line that fills as you scroll, the studio and team, client quotes,\r
 * awards, a contact form with project and budget pickers, and a footer whose\r
 * wordmark fills the full width. Change the words and photos right here.\r
 * Dark or light theme, one accent colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own work, or swap photo() for your own image URLs.\r
 * Fonts: Instrument Serif and Inter Tight from Google Fonts (set fonts={false}\r
 * to load your own).\r
 */\r
export interface AgencyTemplateProps {\r
  /** Studio name, used in the navbar and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Instrument Serif and Inter Tight from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  hero: '1613759612065-d5971d32ca49',\r
  moss: '1763503839418-2b45c3d7a3c3',\r
  kumo: '1767721887917-ad186b3f5f2d',\r
  northlight: '1487958449943-2429e8be8625',\r
  fable: '1769490315625-6e669d53e698',\r
  arc: '1758506971683-c080e6f16ce9',\r
  brand: '1498075702571-ecb018f3752d',\r
  digital: '1512295767273-ac109ac3acfa',\r
  motion: '1767130298927-2df12c33e5d6',\r
  campaign: '1654120606734-105182b34b34',\r
  studio: '1565791380713-1756b9a05343',\r
  ana: '1534528741775-53994a69daeb',\r
  marco: '1507003211169-0a1dd7228f2d',\r
  theo: '1500648767791-00dcc994a43e',\r
  ines: '1494790108377-be9c29b29330',\r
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
const OFFICES = [\r
  { city: 'Lisbon', zone: 'Europe/Lisbon', street: 'Rua das Flores 28', post: '1200-195 Lisboa' },\r
  { city: 'New York', zone: 'America/New_York', street: '41 Bond Street', post: 'New York, NY 10012' },\r
];\r
\r
const STATEMENT =\r
  'We are an independent studio of twelve designers, writers and makers. We help ambitious companies find the idea that makes them different, then show it everywhere people meet them.';\r
\r
const FACTS = [\r
  { value: '12', label: 'People in two studios' },\r
  { value: '140+', label: 'Brands launched since 2014' },\r
  { value: '9', label: 'Industry awards' },\r
];\r
\r
const PROJECTS = [\r
  {\r
    name: 'Moss & Co',\r
    kind: 'Skincare',\r
    tags: ['Identity', 'Packaging'],\r
    year: '2026',\r
    photo: PHOTO.moss,\r
    alt: 'A jar of white cream with its lid floating above it, over a grey rock',\r
    size: 'a',\r
  },\r
  {\r
    name: 'Kumo Matcha',\r
    kind: 'Tea',\r
    tags: ['Packaging', 'Retail'],\r
    year: '2026',\r
    photo: PHOTO.kumo,\r
    alt: 'Two green matcha tins with copper lettering, tilted against a pale wall',\r
    size: 'b',\r
  },\r
  {\r
    name: 'Northlight',\r
    kind: 'Architecture',\r
    tags: ['Website', 'Art direction'],\r
    year: '2025',\r
    photo: PHOTO.northlight,\r
    alt: 'A white geometric building with a glass facade against a bright sky',\r
    size: 'c',\r
  },\r
  {\r
    name: 'Fable Books',\r
    kind: 'Publishing',\r
    tags: ['Book design', 'Campaign'],\r
    year: '2025',\r
    photo: PHOTO.fable,\r
    alt: 'A sage green book cover with a small photo, lying in late sunlight on a dark table',\r
    size: 'd',\r
  },\r
  {\r
    name: 'Arc Running',\r
    kind: 'Sportswear',\r
    tags: ['Brand', 'Film'],\r
    year: '2024',\r
    photo: PHOTO.arc,\r
    alt: 'Black and white photo of a runner’s legs mid-stride, casting a long shadow',\r
    size: 'e',\r
  },\r
];\r
\r
const SERVICES = [\r
  {\r
    name: 'Brand identity',\r
    text: 'Who you are, said in one look. We find the idea, then build a system strong enough to carry it for years.',\r
    items: ['Strategy and naming', 'Logo and type', 'Brand guidelines', 'Tone of voice'],\r
    photo: PHOTO.brand,\r
    alt: 'A designer drawing letters on tracing paper over a light table',\r
  },\r
  {\r
    name: 'Digital',\r
    text: 'Websites and products that feel as good as they look and load fast on every screen.',\r
    items: ['Websites', 'E-commerce', 'Design systems', 'Prototypes'],\r
    photo: PHOTO.digital,\r
    alt: 'A keyboard, drawing tablet and pen on a bright yellow desk',\r
  },\r
  {\r
    name: 'Motion and film',\r
    text: 'Logos that move, launch films and the small animations that make a brand feel alive.',\r
    items: ['Logo animation', 'Launch films', 'Social content', 'Product photography'],\r
    photo: PHOTO.motion,\r
    alt: 'A photo studio lit in warm orange and violet, with stands and reflectors',\r
  },\r
  {\r
    name: 'Campaigns',\r
    text: 'Ideas big enough for a billboard and small enough for a phone screen.',\r
    items: ['Campaign ideas', 'Art direction', 'Posters and print', 'Out of home'],\r
    photo: PHOTO.campaign,\r
    alt: 'Layers of torn event posters pasted on a city wall',\r
  },\r
];\r
\r
const PROCESS = [\r
  {\r
    title: 'Listen',\r
    time: 'Weeks 1–2',\r
    text: 'Questions, workshops and coffee. We learn your business before we touch a pencil.',\r
  },\r
  {\r
    title: 'Explore',\r
    time: 'Weeks 3–5',\r
    text: 'Three bold routes, shown in the real world, so you can choose with confidence.',\r
  },\r
  {\r
    title: 'Craft',\r
    time: 'Weeks 6–10',\r
    text: 'We build the chosen route in detail, from the logo down to the last button.',\r
  },\r
  {\r
    title: 'Launch',\r
    time: 'Week 11 on',\r
    text: 'We ship it with you, then stay close for the first months to keep it sharp.',\r
  },\r
];\r
\r
const TEAM = [\r
  { name: 'Ana Ferreira', role: 'Founder, creative director', photo: PHOTO.ana },\r
  { name: 'Marco Reyes', role: 'Design director', photo: PHOTO.marco },\r
  { name: 'Theo Laurent', role: 'Head of digital', photo: PHOTO.theo },\r
  { name: 'Inês Duarte', role: 'Motion lead', photo: PHOTO.ines },\r
];\r
\r
const QUOTES = [\r
  {\r
    text: 'They did not just give us a logo. They gave us a way to talk about ourselves that the whole team believes in.',\r
    name: 'Lena Ortiz',\r
    role: 'Founder, Moss & Co',\r
    photo: PHOTO.moss,\r
  },\r
  {\r
    text: 'Our tins sold out in the first week. People keep them long after the tea is gone, which is the best review we could ask for.',\r
    name: 'Kenji Mori',\r
    role: 'Co-founder, Kumo Matcha',\r
    photo: PHOTO.kumo,\r
  },\r
  {\r
    text: 'The new site finally feels like our buildings: calm, precise and full of light. Enquiries doubled in three months.',\r
    name: 'Sofia Brandt',\r
    role: 'Partner, Northlight',\r
    photo: PHOTO.northlight,\r
  },\r
];\r
\r
const AWARDS = [\r
  { name: 'Awwwards', prize: 'Site of the Day', project: 'Northlight', year: '2025' },\r
  { name: 'D&AD', prize: 'Wood Pencil', project: 'Kumo Matcha', year: '2025' },\r
  { name: 'Brand New', prize: 'Best of the Year', project: 'Moss & Co', year: '2024' },\r
  { name: 'Type Directors Club', prize: 'Certificate of Excellence', project: 'Fable Books', year: '2024' },\r
];\r
\r
const KINDS = ['Brand', 'Website', 'Motion', 'Campaign'];\r
const BUDGETS = ['Under $25k', '$25k–75k', '$75k–150k', '$150k+'];\r
const SOCIAL = ['Instagram', 'Behance', 'LinkedIn', 'Vimeo'];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap';\r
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
 * Writes --ag-p on every [data-scroll] element once per frame: 0 when the\r
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.\r
 * The CSS turns that number into the scroll effects. Also reports whether the\r
 * page has scrolled, for the navbar.\r
 */\r
function useScrollProgress(\r
  root: RefObject<HTMLElement | null>,\r
  scrollContainer: RefObject<HTMLElement | null> | undefined,\r
  onScrolled: (scrolled: boolean) => void,\r
) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const target: HTMLElement | Window = scrollContainer?.current ?? window;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    let frame = 0;\r
    const update = () => {\r
      frame = 0;\r
      const view = !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();\r
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);\r
      items.forEach((item) => {\r
        if (still.matches) {\r
          item.style.setProperty('--ag-p', '0.5');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--ag-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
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
/** Returns a function that gives the time in a time zone, updated every 20 seconds. */\r
function useClock() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 20000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  return (zone: string) =>\r
    now ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now) : '--:--';\r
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
    document.fonts?.ready.then(fit);\r
  }, [text]);\r
  return (\r
    <svg style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__wordmark" viewBox={box} aria-hidden="true">\r
      <text ref={ref} x="0" y="0">\r
        {text}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
export default function AgencyTemplate({\r
  brand = 'Studio Atlas',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#DC6B46',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: AgencyTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const work = useRef<HTMLDivElement>(null);\r
  const magnet = useRef<HTMLAnchorElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [service, setService] = useState(0);\r
  const [quote, setQuote] = useState(0);\r
  const [kinds, setKinds] = useState<string[]>([]);\r
  const [budget, setBudget] = useState('');\r
  const [sent, setSent] = useState(false);\r
  const time = useClock();\r
  useFonts(fonts);\r
  useReveal(root);\r
  useScrollProgress(root, scrollContainer, setScrolled);\r
\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  const follow = (e: PointerEvent<HTMLDivElement>) => {\r
    const el = work.current;\r
    if (!el || e.pointerType !== 'mouse') return;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--ag-cx', \`\${e.clientX - r.left}px\`);\r
    el.style.setProperty('--ag-cy', \`\${e.clientY - r.top}px\`);\r
  };\r
\r
  const pull = (e: PointerEvent<HTMLAnchorElement>) => {\r
    const el = magnet.current;\r
    if (!el) return;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--ag-mx', \`\${(e.clientX - r.left - r.width / 2) * 0.35}px\`);\r
    el.style.setProperty('--ag-my', \`\${(e.clientY - r.top - r.height / 2) * 0.35}px\`);\r
  };\r
  const release = () => {\r
    magnet.current?.style.setProperty('--ag-mx', '0px');\r
    magnet.current?.style.setProperty('--ag-my', '0px');\r
  };\r
\r
  const toggleKind = (k: string) => setKinds((list) => (list.includes(k) ? list.filter((x) => x !== k) : [...list, k]));\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    setSent(true);\r
  };\r
\r
  const go = () => setMenu(false);\r
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const words = STATEMENT.split(' ');\r
  const q = QUOTES[quote]!;\r
  const step = (d: number) => setQuote((i) => (i + d + QUOTES.length) % QUOTES.length);\r
  const pad = (n: number) => String(n).padStart(2, '0');\r
  const links = [\r
    { label: 'Work', href: '#work' },\r
    { label: 'Services', href: '#services' },\r
    { label: 'Studio', href: '#studio' },\r
    { label: 'Contact', href: '#contact' },\r
  ];\r
\r
  return (\r
    <div\r
      ref={root}\r
      className={\`agency-template \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--ag-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <header className="agency-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>\r
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__brand" href="#top" onClick={go}>\r
          {brand}\r
          <sup style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__brand-mark">®</sup>\r
        </a>\r
        <nav className="agency-template__links" aria-label="Sections">\r
          {links.map((l, i) => (\r
            <a key={l.href} className="agency-template__link" href={l.href}>\r
              {l.label}\r
              <sup className="agency-template__link-num">0{i + 1}</sup>\r
            </a>\r
          ))}\r
        </nav>\r
        <span className="agency-template__clock">\r
          <span className="agency-template__clock-dot" aria-hidden="true" />\r
          {OFFICES[0]!.city} {time(OFFICES[0]!.zone)}\r
        </span>\r
        <a className="agency-template__cta" href="#contact">\r
          Start a project\r
        </a>\r
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
          className="agency-template__menu-btn"\r
          type="button"\r
          aria-expanded={menu}\r
          aria-controls="agency-template-menu"\r
          onClick={() => setMenu((m) => !m)}\r
        >\r
          <span>{menu ? 'Close' : 'Menu'}</span>\r
          <span className="agency-template__menu-icon" aria-hidden="true" />\r
        </button>\r
        <div id="agency-template-menu" className="agency-template__overlay" aria-hidden={!menu}>\r
          <nav className="agency-template__overlay-links" aria-label="Main">\r
            {links.map((l, i) => (\r
              <a\r
                key={l.href}\r
                className="agency-template__overlay-link"\r
                href={l.href}\r
                onClick={go}\r
                tabIndex={menu ? 0 : -1}\r
                style={{ '--ag-i': i } as CSSProperties}\r
              >\r
                <span className="agency-template__overlay-num">0{i + 1}</span>\r
                {l.label}\r
              </a>\r
            ))}\r
          </nav>\r
          <div className="agency-template__overlay-foot">\r
            <a className="agency-template__overlay-mail" href="mailto:hello@studioatlas.co" tabIndex={menu ? 0 : -1}>\r
              hello@studioatlas.co\r
            </a>\r
            <span>{OFFICES.map((o) => o.city).join(' · ')}</span>\r
          </div>\r
        </div>\r
      </header>\r
\r
      <section id="top" className="agency-template__hero">\r
        <div className="agency-template__hero-meta">\r
          <span>(01) Independent design studio</span>\r
          <span>Brand, digital and motion</span>\r
          <span>{OFFICES.map((o) => o.city).join(' / ')}</span>\r
          <span>Since 2014</span>\r
        </div>\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__hero-title">\r
          <span className="agency-template__line">\r
            <span className="agency-template__line-inner" style={{ '--ag-i': 0 } as CSSProperties}>\r
              Design that makes\r
            </span>\r
          </span>\r
          <span className="agency-template__line">\r
            <span className="agency-template__line-inner" style={{ '--ag-i': 1 } as CSSProperties}>\r
              people <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">feel</em> something\r
            </span>\r
          </span>\r
        </h1>\r
        <div className="agency-template__hero-row">\r
          <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__hero-text">\r
            {brand} builds brands, websites and films for companies that would rather be remembered than liked.\r
          </p>\r
          <a className="agency-template__hero-link" href="#work">\r
            See selected work <span aria-hidden="true">↓</span>\r
          </a>\r
        </div>\r
        <figure className="agency-template__reel" data-scroll="">\r
          <img\r
            className="agency-template__reel-img"\r
            src={photo(PHOTO.hero, 1800)}\r
            srcSet={srcSet(PHOTO.hero)}\r
            sizes="100vw"\r
            width={2400}\r
            height={1600}\r
            alt="Two designers walking past a studio wall covered in printed logo sketches and photos"\r
            fetchPriority="high"\r
          />\r
          <figcaption className="agency-template__reel-cap">\r
            <span>Inside the studio, Lisbon</span>\r
            <span>Moss & Co identity review</span>\r
          </figcaption>\r
          <a className="agency-template__badge" href="#contact" aria-label="Start a project">\r
            <svg style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__badge-ring" viewBox="0 0 120 120" aria-hidden="true">\r
              <defs>\r
                <path id="agency-template-circle" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />\r
              </defs>\r
              <text>\r
                <textPath href="#agency-template-circle" textLength="282">\r
                  Start a project · Start a project ·\r
                </textPath>\r
              </text>\r
            </svg>\r
            <span className="agency-template__badge-arrow" aria-hidden="true">\r
              ↗\r
            </span>\r
          </a>\r
        </figure>\r
      </section>\r
\r
      <section className="agency-template__intro">\r
        <span className="agency-template__label">(02) The studio</span>\r
        <p className="agency-template__statement" data-scroll="" style={{ '--ag-n': words.length } as CSSProperties}>\r
          {words.map((w, i) => (\r
            <span key={i} className="agency-template__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--ag-i': i } as CSSProperties}>\r
              {w}{' '}\r
            </span>\r
          ))}\r
        </p>\r
        <dl className="agency-template__facts">\r
          {FACTS.map((f, i) => (\r
            <div key={f.label} className="agency-template__fact" data-reveal="" style={{ '--ag-i': i } as CSSProperties}>\r
              <dt className="agency-template__fact-value">{f.value}</dt>\r
              <dd className="agency-template__fact-label">{f.label}</dd>\r
            </div>\r
          ))}\r
        </dl>\r
      </section>\r
\r
      <section id="work" className="agency-template__section">\r
        <div className="agency-template__head">\r
          <span className="agency-template__label">(03) Selected work</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__title">\r
            Recent <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">projects</em>\r
            <sup className="agency-template__count">{pad(PROJECTS.length)}</sup>\r
          </h2>\r
        </div>\r
        <div ref={work} className="agency-template__work" onPointerMove={follow}>\r
          <span className="agency-template__cursor" aria-hidden="true">\r
            View\r
          </span>\r
          {PROJECTS.map((p) => (\r
            <a key={p.name} className="agency-template__case" href="#contact" data-size={p.size}>\r
              <span className="agency-template__case-media" data-reveal="" data-scroll="">\r
                <img\r
                  className="agency-template__case-img"\r
                  src={photo(p.photo, 1200)}\r
                  srcSet={srcSet(p.photo)}\r
                  sizes={p.size === 'c' ? '100vw' : '(min-width: 900px) 60vw, 100vw'}\r
                  width={1600}\r
                  height={1200}\r
                  alt={p.alt}\r
                  loading="lazy"\r
                  decoding="async"\r
                />\r
              </span>\r
              <span className="agency-template__case-info">\r
                <span className="agency-template__case-name">{p.name}</span>\r
                <span className="agency-template__case-kind">{p.kind}</span>\r
                <span className="agency-template__case-tags">\r
                  {p.tags.map((t) => (\r
                    <span key={t} className="agency-template__tag">\r
                      {t}\r
                    </span>\r
                  ))}\r
                </span>\r
                <span className="agency-template__case-year">{p.year}</span>\r
              </span>\r
            </a>\r
          ))}\r
        </div>\r
      </section>\r
\r
      <section id="services" className="agency-template__services">\r
        <div className="agency-template__head">\r
          <span className="agency-template__label">(04) What we do</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__title">\r
            Four ways <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">we help</em>\r
          </h2>\r
        </div>\r
        <div className="agency-template__services-grid">\r
          <div className="agency-template__service-list">\r
            {SERVICES.map((sv, i) => (\r
              <div key={sv.name} className="agency-template__service" data-on={service === i || undefined}>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__service-heading">\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    className="agency-template__service-btn"\r
                    type="button"\r
                    id={\`agency-template-service-\${i}\`}\r
                    aria-expanded={service === i}\r
                    aria-controls={\`agency-template-panel-\${i}\`}\r
                    onClick={() => setService(i)}\r
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setService(i)}\r
                  >\r
                    <span className="agency-template__service-num">0{i + 1}</span>\r
                    <span className="agency-template__service-name">{sv.name}</span>\r
                    <span className="agency-template__service-plus" aria-hidden="true" />\r
                  </button>\r
                </h3>\r
                <div\r
                  className="agency-template__service-panel"\r
                  id={\`agency-template-panel-\${i}\`}\r
                  role="region"\r
                  aria-labelledby={\`agency-template-service-\${i}\`}\r
                >\r
                  <div className="agency-template__service-body">\r
                    <p className="agency-template__service-text">{sv.text}</p>\r
                    <ul className="agency-template__service-items">\r
                      {sv.items.map((it) => (\r
                        <li key={it}>{it}</li>\r
                      ))}\r
                    </ul>\r
                    <img\r
                      className="agency-template__service-thumb"\r
                      src={photo(sv.photo, 900, 600)}\r
                      width={900}\r
                      height={600}\r
                      alt=""\r
                      loading="lazy"\r
                      decoding="async"\r
                    />\r
                  </div>\r
                </div>\r
              </div>\r
            ))}\r
          </div>\r
          <div className="agency-template__service-frame">\r
            {SERVICES.map((sv, i) => (\r
              <img\r
                key={sv.name}\r
                className="agency-template__service-img"\r
                data-on={service === i || undefined}\r
                src={photo(sv.photo, 1400, 1700)}\r
                width={1400}\r
                height={1700}\r
                alt={service === i ? sv.alt : ''}\r
                loading="lazy"\r
                decoding="async"\r
              />\r
            ))}\r
            <span className="agency-template__service-caption">\r
              {pad(service + 1)} / {pad(SERVICES.length)} · {SERVICES[service]!.name}\r
            </span>\r
          </div>\r
        </div>\r
      </section>\r
\r
      <section className="agency-template__section">\r
        <div className="agency-template__head">\r
          <span className="agency-template__label">(05) How we work</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__title">\r
            Eleven weeks, <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">no surprises</em>\r
          </h2>\r
        </div>\r
        <ol className="agency-template__process" data-scroll="">\r
          {PROCESS.map((p, i) => (\r
            <li key={p.title} className="agency-template__step" data-reveal="" style={{ '--ag-i': i } as CSSProperties}>\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__step-num">{pad(i + 1)}</span>\r
              <span className="agency-template__step-time">{p.time}</span>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__step-title">{p.title}</h3>\r
              <p className="agency-template__step-text">{p.text}</p>\r
            </li>\r
          ))}\r
        </ol>\r
      </section>\r
\r
      <section id="studio" className="agency-template__section">\r
        <div className="agency-template__studio">\r
          <figure className="agency-template__studio-photo" data-reveal="" data-scroll="">\r
            <img\r
              className="agency-template__studio-img"\r
              src={photo(PHOTO.studio, 1400)}\r
              srcSet={srcSet(PHOTO.studio, 1800)}\r
              sizes="(min-width: 900px) 55vw, 100vw"\r
              width={1600}\r
              height={1600}\r
              alt="A sunlit studio with a long wooden table and a stool against a white wall"\r
              loading="lazy"\r
              decoding="async"\r
            />\r
          </figure>\r
          <div className="agency-template__studio-copy">\r
            <span className="agency-template__label">(06) People</span>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__title">\r
              Small on <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">purpose</em>\r
            </h2>\r
            <p className="agency-template__studio-text">\r
              No account managers and no hand-offs. The people you meet on the first call are the people who design\r
              your work, from the first sketch to launch day.\r
            </p>\r
            <a className="agency-template__text-link" href="#contact">\r
              We are hiring a senior designer <span aria-hidden="true">→</span>\r
            </a>\r
          </div>\r
        </div>\r
        <ul className="agency-template__team">\r
          {TEAM.map((m, i) => (\r
            <li key={m.name} className="agency-template__member" data-reveal="" style={{ '--ag-i': i } as CSSProperties}>\r
              <span className="agency-template__member-photo">\r
                <img\r
                  src={photo(m.photo, 700, 900)}\r
                  width={700}\r
                  height={900}\r
                  alt={\`Portrait of \${m.name}\`}\r
                  loading="lazy"\r
                  decoding="async"\r
                />\r
              </span>\r
              <span className="agency-template__member-name">{m.name}</span>\r
              <span className="agency-template__member-role">{m.role}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      <section className="agency-template__quotes" aria-roledescription="carousel" aria-label="What clients say">\r
        <span className="agency-template__label">(07) Kind words</span>\r
        <div className="agency-template__quote" key={quote} aria-live="polite">\r
          <img\r
            className="agency-template__quote-img"\r
            src={photo(q.photo, 600, 750)}\r
            width={600}\r
            height={750}\r
            alt=""\r
            loading="lazy"\r
            decoding="async"\r
          />\r
          <blockquote style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__quote-text">\r
            <p>“{q.text}”</p>\r
            <footer className="agency-template__quote-by">\r
              <strong>{q.name}</strong>\r
              <span>{q.role}</span>\r
            </footer>\r
          </blockquote>\r
        </div>\r
        <div className="agency-template__quote-nav">\r
          <span className="agency-template__quote-count">\r
            {pad(quote + 1)} / {pad(QUOTES.length)}\r
          </span>\r
          <span className="agency-template__quote-bar" aria-hidden="true">\r
            <span className="agency-template__quote-fill" style={{ width: \`\${((quote + 1) / QUOTES.length) * 100}%\` }} />\r
          </span>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__arrow" type="button" onClick={() => step(-1)} aria-label="Previous quote">\r
            ←\r
          </button>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__arrow" type="button" onClick={() => step(1)} aria-label="Next quote">\r
            →\r
          </button>\r
        </div>\r
      </section>\r
\r
      <section className="agency-template__section">\r
        <div className="agency-template__head">\r
          <span className="agency-template__label">(08) Recognition</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__title">Awards</h2>\r
        </div>\r
        <ul className="agency-template__awards">\r
          {AWARDS.map((a) => (\r
            <li key={a.name} className="agency-template__award" data-reveal="">\r
              <span className="agency-template__award-name">{a.name}</span>\r
              <span className="agency-template__award-prize">{a.prize}</span>\r
              <span className="agency-template__award-project">{a.project}</span>\r
              <span className="agency-template__award-year">{a.year}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      <section id="contact" className="agency-template__contact">\r
        <div className="agency-template__contact-copy">\r
          <span className="agency-template__label">(09) Contact</span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="agency-template__contact-title">\r
            Have an idea? <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">Let us talk.</em>\r
          </h2>\r
          <div className="agency-template__contact-row">\r
            <a\r
              ref={magnet}\r
              className="agency-template__magnet"\r
              href="#contact-form"\r
              onPointerMove={pull}\r
              onPointerLeave={release}\r
            >\r
              <span>Say hello</span>\r
            </a>\r
            <div className="agency-template__contact-direct">\r
              <a className="agency-template__text-link" href="mailto:hello@studioatlas.co">\r
                hello@studioatlas.co\r
              </a>\r
              <a className="agency-template__text-link" href="tel:+351210000000">\r
                +351 21 000 0000\r
              </a>\r
              <span className="agency-template__muted">We reply within two working days.</span>\r
            </div>\r
          </div>\r
        </div>\r
        {sent ? (\r
          <div className="agency-template__sent" role="status">\r
            <strong style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__sent-title">Thank you.</strong>\r
            <span>We will write back within two working days.</span>\r
          </div>\r
        ) : (\r
          <form id="contact-form" className="agency-template__form" onSubmit={send}>\r
            <fieldset className="agency-template__chips">\r
              <legend className="agency-template__chips-label">I need help with</legend>\r
              {KINDS.map((k) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={k}\r
                  className="agency-template__chip"\r
                  type="button"\r
                  aria-pressed={kinds.includes(k)}\r
                  data-on={kinds.includes(k) || undefined}\r
                  onClick={() => toggleKind(k)}\r
                >\r
                  {k}\r
                </button>\r
              ))}\r
            </fieldset>\r
            <div className="agency-template__fields">\r
              <label className="agency-template__field">\r
                <span className="agency-template__field-label">Name</span>\r
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__input" required autoComplete="name" />\r
              </label>\r
              <label className="agency-template__field">\r
                <span className="agency-template__field-label">Email</span>\r
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__input" type="email" required autoComplete="email" />\r
              </label>\r
            </div>\r
            <label className="agency-template__field">\r
              <span className="agency-template__field-label">About the project</span>\r
              <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__input" rows={3} />\r
            </label>\r
            <fieldset className="agency-template__chips">\r
              <legend className="agency-template__chips-label">Budget</legend>\r
              {BUDGETS.map((b) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={b}\r
                  className="agency-template__chip"\r
                  type="button"\r
                  aria-pressed={budget === b}\r
                  data-on={budget === b || undefined}\r
                  onClick={() => setBudget(b)}\r
                >\r
                  {b}\r
                </button>\r
              ))}\r
            </fieldset>\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__submit" type="submit">\r
              Send message <span aria-hidden="true">→</span>\r
            </button>\r
          </form>\r
        )}\r
      </section>\r
\r
      <footer className="agency-template__footer">\r
        <div className="agency-template__footer-top">\r
          {OFFICES.map((o) => (\r
            <div key={o.city} className="agency-template__footer-col">\r
              <span className="agency-template__footer-label">\r
                {o.city} <span className="agency-template__footer-time">{time(o.zone)}</span>\r
              </span>\r
              <span>{o.street}</span>\r
              <span>{o.post}</span>\r
            </div>\r
          ))}\r
          <div className="agency-template__footer-col">\r
            <span className="agency-template__footer-label">Follow</span>\r
            {SOCIAL.map((x) => (\r
              <a key={x} className="agency-template__footer-link" href="#top">\r
                {x}\r
              </a>\r
            ))}\r
          </div>\r
          <div className="agency-template__footer-col">\r
            <span className="agency-template__footer-label">New work, once a month</span>\r
            <a className="agency-template__footer-link" href="#contact">\r
              Join the newsletter →\r
            </a>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div className="agency-template__footer-bottom">\r
          <span>\r
            © {year} {brand}\r
          </span>\r
          <span>Photos from Unsplash</span>\r
          <a className="agency-template__footer-link" href="#top">\r
            Back to top ↑\r
          </a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};