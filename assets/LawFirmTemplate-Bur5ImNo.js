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
import './LawFirmTemplate.css';\r
\r
/**\r
 * LawFirmTemplate — a whole site for a law firm, typeset like a fine legal\r
 * document, with sections made only for it: a navbar whose phone menu reads\r
 * like a table of contents, a full-width hero with pleading-paper line\r
 * numbers and a turning wax seal, a ledger of honours, a firm statement whose\r
 * redaction bars lift as you scroll, practice areas that open like clauses,\r
 * case files you can drag through with their outcome stamps, a pinned "how we\r
 * work" story, the partners, client words that turn on their own, a journal,\r
 * a consultation form with live office hours, and a footer whose wordmark\r
 * fills the full width. Change the words and photos right here.\r
 * Dark or light theme, one accent colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Libre Caslon Display, Libre Caslon Text and Hanken Grotesk from\r
 * Google Fonts (set fonts={false} to load your own).\r
 */\r
export interface LawFirmTemplateProps {\r
  /** Firm name, used in the navbar, the seal and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for the seal, stamps and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Libre Caslon and Hanken Grotesk from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  library: '1502700807168-484a3e7889d0',\r
  columns: '1780445333332-3abb7dde9ad1',\r
  justice: '1589994965851-a8f479c573a9',\r
  boardroom: '1431540015161-0bf868a2d407',\r
  meeting: '1758518730327-98070967caab',\r
  hands: '1557236751-b60abca1479e',\r
  tower: '1526546334624-2afe5b01088d',\r
  pen: '1455390582262-044cdead277a',\r
  writing: '1450101499163-c8848c66ca85',\r
  shelves: '1479142506502-19b3a3b7ff33',\r
  eleanor: '1573497019940-1c28c88b4f3e',\r
  james: '1560250097-0b93528c311a',\r
  claire: '1573496359142-b8d87734a5a2',\r
  lucas: '1519085360753-af0119f7cbe7',\r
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
const PHONE = '+1 (416) 555-0194';\r
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;\r
\r
const OFFICES = [\r
  { city: 'Toronto', zone: 'America/Toronto', street: '88 Bay Street, 31st floor', post: 'Toronto, ON M5J 2S1' },\r
  { city: 'New York', zone: 'America/New_York', street: '410 Park Avenue, 12th floor', post: 'New York, NY 10022' },\r
];\r
\r
const HONOURS = [\r
  { body: 'The Counsel Review', prize: 'Tier 1, Litigation', year: '2026' },\r
  { body: 'Regional Bar Awards', prize: 'Firm of the Year', year: '2025' },\r
  { body: 'Client Choice', prize: 'Highest rated firm', year: '2025' },\r
  { body: 'Women in Law', prize: 'Partner of the Year', year: '2024' },\r
  { body: 'Pro Bono Honour Roll', prize: 'Six years running', year: '2020–25' },\r
];\r
\r
const STATEMENT =\r
  'We are thirty-eight lawyers in two cities. We take on fewer cases than most firms our size, so every client has a partner who knows the file by heart, answers the phone, and stays until the matter is settled.';\r
\r
const FACTS = [\r
  { value: 32, decimals: 0, prefix: '', suffix: '', label: 'Years in practice', note: false },\r
  { value: 1.2, decimals: 1, prefix: '$', suffix: 'B', label: 'Recovered for clients', note: true },\r
  { value: 4800, decimals: 0, prefix: '', suffix: '+', label: 'Matters resolved', note: false },\r
  { value: 94, decimals: 0, prefix: '', suffix: '%', label: 'Settled before trial', note: true },\r
];\r
\r
const PRACTICE = [\r
  {\r
    name: 'Litigation',\r
    tag: 'Trial-ready from day one',\r
    lawyers: 12,\r
    text: 'Commercial disputes, contract claims and appeals. We prepare every case as if it will go to trial, which is why most of them never need to.',\r
    items: ['Commercial disputes', 'Breach of contract', 'Appeals', 'Urgent injunctions'],\r
    photo: PHOTO.justice,\r
    alt: 'A bronze statue of Justice, blindfolded, holding up a pair of scales',\r
  },\r
  {\r
    name: 'Corporate',\r
    tag: 'Deals that hold',\r
    lawyers: 9,\r
    text: 'Company formation, mergers, shareholder agreements and the quiet paperwork that keeps a growing business safe.',\r
    items: ['Mergers and acquisitions', 'Shareholder agreements', 'Financing', 'Governance'],\r
    photo: PHOTO.boardroom,\r
    alt: 'An empty boardroom with a long table and leather chairs in front of tall windows',\r
  },\r
  {\r
    name: 'Employment',\r
    tag: 'Reply within one day',\r
    lawyers: 6,\r
    text: 'Unfair dismissal, discrimination and settlement agreements, for staff and for employers who want to do things properly.',\r
    items: ['Wrongful dismissal', 'Discrimination', 'Settlement agreements', 'Workplace policies'],\r
    photo: PHOTO.meeting,\r
    alt: 'A lawyer in a grey suit showing a document to a client across a desk',\r
  },\r
  {\r
    name: 'Family',\r
    tag: 'Mediation first',\r
    lawyers: 5,\r
    text: 'Divorce, separation, parenting plans and prenuptial agreements. We try to settle calmly and keep children at the centre of every decision.',\r
    items: ['Divorce and separation', 'Parenting plans', 'Prenuptial agreements', 'Relocation'],\r
    photo: PHOTO.hands,\r
    alt: 'The hands of a father, a mother and a baby raised together against a grey wall',\r
  },\r
  {\r
    name: 'Real estate',\r
    tag: 'Fixed fees',\r
    lawyers: 4,\r
    text: 'Buying, selling, leasing and development, with an online tracker so you always know where your file stands.',\r
    items: ['Purchases and sales', 'Commercial leases', 'Development', 'Boundary disputes'],\r
    photo: PHOTO.tower,\r
    alt: 'A single slim tower rising into a pale evening sky',\r
  },\r
  {\r
    name: 'Wills & estates',\r
    tag: 'Home visits available',\r
    lawyers: 2,\r
    text: 'Wills, powers of attorney, trusts and estate disputes. We store your will free of charge and visit you at home when that is easier.',\r
    items: ['Wills', 'Powers of attorney', 'Trusts', 'Contested estates'],\r
    photo: PHOTO.pen,\r
    alt: 'The nib of a fountain pen writing on lined paper',\r
  },\r
];\r
\r
const MATTERS = [\r
  {\r
    no: '24-CV-01182',\r
    court: 'Superior Court',\r
    kind: 'Personal injury',\r
    result: '$4.2M',\r
    stamp: 'Settled',\r
    text: 'For a cyclist struck by a delivery truck. Settled eleven days before trial.',\r
    year: '2025',\r
  },\r
  {\r
    no: '23-CA-00471',\r
    court: 'Court of Appeal',\r
    kind: 'Commercial',\r
    result: '$12.6M',\r
    stamp: 'Upheld',\r
    text: 'Breach of a supply contract. The verdict for our client was upheld in full on appeal.',\r
    year: '2025',\r
  },\r
  {\r
    no: '24-EM-00219',\r
    court: 'Employment Tribunal',\r
    kind: 'Employment',\r
    result: '$640K',\r
    stamp: 'Settled',\r
    text: 'For a plant manager dismissed after raising safety concerns.',\r
    year: '2024',\r
  },\r
  {\r
    no: '22-FA-01930',\r
    court: 'Family Court',\r
    kind: 'Family',\r
    result: 'Custody',\r
    stamp: 'Granted',\r
    text: 'Relocation and full custody for a mother of two, agreed without a contested hearing.',\r
    year: '2024',\r
  },\r
  {\r
    no: '23-ES-00085',\r
    court: 'Probate Court',\r
    kind: 'Estates',\r
    result: '$3.1M',\r
    stamp: 'Recovered',\r
    text: 'An estate returned to three siblings after a will signed under pressure was set aside.',\r
    year: '2023',\r
  },\r
];\r
\r
const STEPS = [\r
  {\r
    mark: 'I',\r
    title: 'The first call',\r
    text: 'Within two hours of your message a partner calls you back. No assistant, no intake script. We listen, then tell you honestly whether you have a case.',\r
  },\r
  {\r
    mark: 'II',\r
    title: 'A plan in writing',\r
    text: 'Within a week you have the strategy, the likely outcomes, every step ahead, and a fixed fee or a no-win, no-fee agreement. All on one page.',\r
  },\r
  {\r
    mark: 'III',\r
    title: 'One named partner',\r
    text: 'The partner you meet runs your case and returns your calls, from the first letter to the last hearing. You will never be passed down the hall.',\r
  },\r
  {\r
    mark: 'IV',\r
    title: 'Resolution',\r
    text: 'Most matters settle on strong terms because the other side can see we are ready for trial. When they do not, we go to court and finish the work.',\r
  },\r
];\r
\r
const COUNSEL = [\r
  {\r
    name: 'Eleanor Hale',\r
    role: 'Founding partner',\r
    area: 'Litigation',\r
    bar: 'Called to the Bar, 1994',\r
    quote: 'I take every case as if it were my own family’s.',\r
    photo: PHOTO.eleanor,\r
  },\r
  {\r
    name: 'James Mercer',\r
    role: 'Founding partner',\r
    area: 'Corporate',\r
    bar: 'Called to the Bar, 1996',\r
    quote: 'Court is the last resort. A good deal is usually the first.',\r
    photo: PHOTO.james,\r
  },\r
  {\r
    name: 'Claire Whitlock',\r
    role: 'Partner',\r
    area: 'Family',\r
    bar: 'Called to the Bar, 2009',\r
    quote: 'Children come first in every family file I open.',\r
    photo: PHOTO.claire,\r
  },\r
  {\r
    name: 'Lucas Brandt',\r
    role: 'Senior associate',\r
    area: 'Employment',\r
    bar: 'Called to the Bar, 2014',\r
    quote: 'Most people only need one clear letter. I write it.',\r
    photo: PHOTO.lucas,\r
  },\r
];\r
\r
const WORDS = [\r
  {\r
    quote: 'They returned every call within the hour and settled my claim without a single day in court. I never once felt like a file number.',\r
    name: 'Daniel R.',\r
    matter: 'Personal injury',\r
  },\r
  {\r
    quote: 'Claire made the hardest year of my life manageable. Clear fees, clear advice, and real kindness when I needed it most.',\r
    name: 'Priya S.',\r
    matter: 'Family',\r
  },\r
  {\r
    quote: 'A fixed fee, done in three weeks, and a settlement twice what my employer first offered. I wish I had called sooner.',\r
    name: 'Marcus T.',\r
    matter: 'Employment',\r
  },\r
];\r
\r
const JOURNAL = [\r
  {\r
    kind: 'Employment',\r
    date: 'Dec 2, 2026',\r
    read: '6 min read',\r
    title: 'What to do in the first 48 hours after you are let go',\r
    photo: PHOTO.writing,\r
    alt: 'A man in a blue shirt signing a document at a dark desk',\r
  },\r
  {\r
    kind: 'Estates',\r
    date: 'Nov 18, 2026',\r
    read: '4 min read',\r
    title: 'Five questions to answer before you sign a will',\r
    photo: PHOTO.shelves,\r
    alt: 'Old leather-bound books behind the glass doors of a bookcase',\r
  },\r
  {\r
    kind: 'Litigation',\r
    date: 'Oct 30, 2026',\r
    read: '8 min read',\r
    title: 'Why the best cases are the ones that never reach a courtroom',\r
    photo: PHOTO.columns,\r
    alt: 'A row of stone columns in strong sunlight, in black and white',\r
  },\r
];\r
\r
const MATTER_TYPES = ['Injury', 'Business', 'Employment', 'Family', 'Property', 'Estate', 'Other'];\r
const URGENCY = ['This week', 'This month', 'Just exploring'];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap';\r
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
  if (!m) return '#fbf8f2';\r
  const n = parseInt(m[1]!, 16);\r
  const lin = (c: number) => {\r
    const s = c / 255;\r
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);\r
  };\r
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);\r
  return l > 0.36 ? '#14120e' : '#fbf8f2';\r
}\r
\r
/** Two letters for the seal: the first letters of the first two words. */\r
function initials(name: string) {\r
  const words = name.split(/[\\s&+]+/).filter(Boolean);\r
  return (words.length > 1 ? words[0]![0]! + words[1]![0]! : name.slice(0, 2)).toUpperCase();\r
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
      { root: scrollContainer?.current ?? null, threshold: 0.1 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root, scrollContainer]);\r
}\r
\r
/**\r
 * Writes --lw-p on every [data-scroll] element once per frame: 0 when the\r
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
          item.style.setProperty('--lw-p', '1');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--lw-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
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
/** The local time in a time zone and whether the office is open (Mon–Fri, 8:30–18:00). */\r
function useOffices() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 20000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  return (zone: string) => {\r
    if (!now) return { time: '--:--', open: false, known: false };\r
    const parts = new Intl.DateTimeFormat('en-US', {\r
      hour: '2-digit',\r
      minute: '2-digit',\r
      weekday: 'short',\r
      hourCycle: 'h23',\r
      timeZone: zone,\r
    }).formatToParts(now);\r
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';\r
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));\r
    const weekday = !['Sat', 'Sun'].includes(get('weekday'));\r
    return {\r
      time: \`\${get('hour')}:\${get('minute')}\`,\r
      open: weekday && minutes >= 510 && minutes < 1080,\r
      known: true,\r
    };\r
  };\r
}\r
\r
/** A number that counts up once it scrolls into view. */\r
function Count({\r
  value,\r
  decimals,\r
  prefix,\r
  suffix,\r
  scrollContainer,\r
}: {\r
  value: number;\r
  decimals: number;\r
  prefix: string;\r
  suffix: string;\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
}) {\r
  const ref = useRef<HTMLSpanElement>(null);\r
  const [n, setN] = useState(value);\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el || !('IntersectionObserver' in window)) return;\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    let raf = 0;\r
    const resetFrame = requestAnimationFrame(() => setN(0));\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        let start = -1;\r
        const tick = (t: number) => {\r
          if (start < 0) start = t;\r
          const p = Math.min(1, Math.max(0, (t - start) / 1800));\r
          setN(value * (1 - Math.pow(1 - p, 4)));\r
          if (p < 1) raf = requestAnimationFrame(tick);\r
        };\r
        raf = requestAnimationFrame(tick);\r
      },\r
      { root: scrollContainer?.current ?? null, threshold: 0.4 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      cancelAnimationFrame(resetFrame);\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [value, scrollContainer]);\r
  const text = Math.max(0, n).toLocaleString('en-US', {\r
    minimumFractionDigits: decimals,\r
    maximumFractionDigits: decimals,\r
  });\r
  return (\r
    <span ref={ref} className="law-template__count">\r
      {prefix}\r
      {text}\r
      {suffix}\r
    </span>\r
  );\r
}\r
\r
/** A circle of text around the firm's initials. Turns slowly, and with the page. */\r
function Seal({ brand, id }: { brand: string; id: string }) {\r
  const ring = \`\${brand.toUpperCase()} · ATTORNEYS AT LAW · EST. 1994 · \`;\r
  return (\r
    <div className="law-template__seal" data-scroll aria-hidden="true">\r
      <svg viewBox="0 0 200 200" className="law-template__seal-svg">\r
        <defs>\r
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />\r
        </defs>\r
        <circle cx="100" cy="100" r="96" className="law-template__seal-disc" />\r
        <circle cx="100" cy="100" r="88" className="law-template__seal-rule" />\r
        <circle cx="100" cy="100" r="58" className="law-template__seal-rule" />\r
        <g className="law-template__seal-ring">\r
          <text style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__seal-text">\r
            <textPath href={\`#\${id}\`} textLength="462" lengthAdjust="spacingAndGlyphs">\r
              {ring}\r
            </textPath>\r
          </text>\r
        </g>\r
      </svg>\r
      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__seal-mark">{initials(brand)}</span>\r
    </div>\r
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
    document.fonts?.ready.then(fit);\r
  }, [text]);\r
  return (\r
    <svg style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__wordmark" viewBox={box} aria-hidden="true">\r
      <text ref={ref} x="0" y="0">\r
        {text}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
export default function LawFirmTemplate({\r
  brand = 'Hale & Mercer',\r
  theme = 'dark',\r
  decoration = 'default',\r
  accent = '#B8432C',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: LawFirmTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const files = useRef<HTMLDivElement>(null);\r
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [area, setArea] = useState(0);\r
  const [step, setStep] = useState(0);\r
  const [word, setWord] = useState(0);\r
  const [hold, setHold] = useState(false);\r
  const [filesAt, setFilesAt] = useState(0);\r
  const [matter, setMatter] = useState('');\r
  const [urgency, setUrgency] = useState(URGENCY[0]);\r
  const [sent, setSent] = useState('');\r
  const office = useOffices();\r
  useFonts(fonts);\r
  useReveal(root, scrollContainer);\r
  useScrollProgress(root, scrollContainer, setScrolled);\r
\r
  // Close the contents menu with Escape.\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  // Client words turn every seven seconds, unless the reader is on them.\r
  useEffect(() => {\r
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const id = window.setTimeout(() => setWord((i) => (i + 1) % WORDS.length), 7000);\r
    return () => window.clearTimeout(id);\r
  }, [word, hold]);\r
\r
  // The step in the middle of the view is the active one.\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el || !('IntersectionObserver' in window)) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'));\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset['step']));\r
        });\r
      },\r
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [scrollContainer]);\r
\r
  // Case files: drag with a mouse, and keep the progress line in step.\r
  const onFiles = () => {\r
    const el = files.current;\r
    if (!el) return;\r
    const max = el.scrollWidth - el.clientWidth;\r
    setFilesAt(max > 0 ? el.scrollLeft / max : 0);\r
  };\r
  const grab = (e: PointerEvent<HTMLDivElement>) => {\r
    if (e.pointerType !== 'mouse' || !files.current) return;\r
    drag.current = { on: true, x: e.clientX, left: files.current.scrollLeft, moved: false };\r
  };\r
  const pull = (e: PointerEvent<HTMLDivElement>) => {\r
    const d = drag.current;\r
    if (!d.on || !files.current) return;\r
    const dx = e.clientX - d.x;\r
    if (!d.moved && Math.abs(dx) > 4) {\r
      d.moved = true;\r
      files.current.setAttribute('data-dragging', '');\r
    }\r
    if (d.moved) files.current.scrollLeft = d.left - dx;\r
  };\r
  const drop = () => {\r
    drag.current.on = false;\r
    files.current?.removeAttribute('data-dragging');\r
  };\r
  const page = (dir: number) => {\r
    const el = files.current;\r
    if (!el) return;\r
    const card = el.querySelector<HTMLElement>('[data-file]');\r
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : el.clientWidth * 0.8), behavior: 'smooth' });\r
  };\r
\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    const n = String(Math.floor(1000 + Math.random() * 9000));\r
    setSent(\`\${initials(brand)}-\${new Date().getFullYear()}-\${n}\`);\r
  };\r
\r
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const words = STATEMENT.split(' ');\r
  const q = WORDS[word]!;\r
  const sealId = \`lw-seal-\${initials(brand).toLowerCase()}\`;\r
  const links = [\r
    { n: '1', label: 'Practice', long: 'Practice areas', href: '#lw-practice', page: '02' },\r
    { n: '2', label: 'Results', long: 'Results', href: '#lw-results', page: '03' },\r
    { n: '3', label: 'Counsel', long: 'Our counsel', href: '#lw-counsel', page: '05' },\r
    { n: '4', label: 'Journal', long: 'Journal', href: '#lw-journal', page: '07' },\r
  ];\r
  const contents = [...links, { n: '5', label: 'Contact', long: 'Book a consultation', href: '#lw-consult', page: '08' }];\r
  const go = () => setMenu(false);\r
\r
  return (\r
    <div\r
      ref={root}\r
      className={\`law-template \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--lw-accent': \`var(--cg-accent, \${accent})\`, '--lw-on-accent': textOn(accent) } as CSSProperties}\r
    >\r
      {/* ── Navbar ─────────────────────────────────────────────── */}\r
      <header className="law-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>\r
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} href="#lw-top" className="law-template__brand" onClick={go}>\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__brand-seal" aria-hidden="true">\r
            {initials(brand)}\r
          </span>\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__brand-name">{brand}</span>\r
        </a>\r
        <nav className="law-template__links" aria-label="Main">\r
          {links.map((l) => (\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={l.href} href={l.href} className="law-template__link">\r
              <span className="law-template__link-n">§{l.n}</span>\r
              {l.label}\r
            </a>\r
          ))}\r
        </nav>\r
        <div className="law-template__nav-end">\r
          <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href={TEL} className="law-template__nav-phone">\r
            {PHONE}\r
          </a>\r
          <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href="#lw-consult" className="law-template__nav-cta" onClick={go}>\r
            Book a consultation\r
          </a>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            className="law-template__menu-btn"\r
            aria-expanded={menu}\r
            aria-controls="lw-contents"\r
            onClick={() => setMenu((m) => !m)}\r
          >\r
            <span className="law-template__menu-label">{menu ? 'Close' : 'Contents'}</span>\r
            <span className="law-template__menu-icon" aria-hidden="true" />\r
          </button>\r
        </div>\r
        <div id="lw-contents" className="law-template__contents" aria-hidden={!menu}>\r
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-head">\r
            <span>Contents</span>\r
            <span>Page</span>\r
          </p>\r
          <ol className="law-template__contents-list">\r
            {contents.map((l, i) => (\r
              <li key={l.href} style={{ '--lw-i': i } as CSSProperties}>\r
                <a href={l.href} className="law-template__contents-link" tabIndex={menu ? 0 : -1} onClick={go}>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-n">§{l.n}</span>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-name">{l.long}</span>\r
                  <span className="law-template__leader" aria-hidden="true" />\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-page">{l.page}</span>\r
                </a>\r
              </li>\r
            ))}\r
          </ol>\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-foot">\r
            <a href={TEL} tabIndex={menu ? 0 : -1}>\r
              {PHONE}\r
            </a>\r
            <span>A partner replies within two hours</span>\r
          </div>\r
        </div>\r
      </header>\r
\r
      <main>\r
        {/* ── Hero ──────────────────────────────────────────────── */}\r
        <section id="lw-top" className="law-template__hero" aria-labelledby="lw-hero-title">\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__hero-meta">\r
            <span>Attorneys at law</span>\r
            <span>Toronto · New York</span>\r
            <span className="law-template__hide-sm">Litigation · Corporate · Private client</span>\r
            <span>Est. 1994</span>\r
          </div>\r
          <div className="law-template__hero-head">\r
            <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__lines" aria-hidden="true">\r
              {Array.from({ length: 9 }, (_, i) => (\r
                <li key={i}>{i + 1}</li>\r
              ))}\r
            </ol>\r
            <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-hero-title" className="law-template__hero-title">\r
              <span className="law-template__line">\r
                <span style={{ '--lw-i': 0 } as CSSProperties}>Counsel for</span>\r
              </span>\r
              <span className="law-template__line">\r
                <span style={{ '--lw-i': 1 } as CSSProperties}>the moments that</span>\r
              </span>\r
              <span className="law-template__line">\r
                <span style={{ '--lw-i': 2 } as CSSProperties}>\r
                  <em>decide</em> everything.\r
                </span>\r
              </span>\r
            </h1>\r
          </div>\r
          <div className="law-template__hero-body">\r
            <div className="law-template__hero-intro">\r
              <p className="law-template__lede">\r
                A litigation and private client firm that takes on fewer cases than most, and sees every one of them\r
                through, from the first call to the final word.\r
              </p>\r
              <div className="law-template__hero-actions">\r
                <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href="#lw-consult" className="law-template__button">\r
                  Book a free consultation\r
                  <span aria-hidden="true">→</span>\r
                </a>\r
                <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href="#lw-results" className="law-template__text-link">\r
                  See our results\r
                </a>\r
              </div>\r
              <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__promises">\r
                <li>A partner replies within two hours</li>\r
                <li>First meeting free of charge</li>\r
                <li>No win, no fee on injury claims</li>\r
              </ul>\r
            </div>\r
            <figure className="law-template__hero-figure" data-scroll>\r
              <div className="law-template__hero-frame">\r
                <img\r
                  className="law-template__hero-img"\r
                  src={photo(PHOTO.library, 1800)}\r
                  srcSet={srcSet(PHOTO.library)}\r
                  sizes="(min-width: 900px) 66vw, 100vw"\r
                  alt="A long library with dark wooden shelves of old books and white marble busts"\r
                  fetchPriority="high"\r
                />\r
              </div>\r
              <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__caption">\r
                <span>Plate I</span>\r
                <span>The reading room, where every case begins</span>\r
              </figcaption>\r
              <Seal brand={brand} id={sealId} />\r
            </figure>\r
          </div>\r
        </section>\r
\r
        {/* ── Honours ledger ────────────────────────────────────── */}\r
        <section className="law-template__ledger" aria-label="Honours">\r
          <div className="law-template__ledger-track">\r
            {[0, 1].map((copy) => (\r
              <ul key={copy} className="law-template__ledger-row" aria-hidden={copy === 1 || undefined}>\r
                {HONOURS.map((h) => (\r
                  <li key={h.body} className="law-template__honour">\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__honour-body">{h.body}</span>\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__honour-prize">{h.prize}</span>\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__honour-year">{h.year}</span>\r
                  </li>\r
                ))}\r
              </ul>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* ── The firm ──────────────────────────────────────────── */}\r
        <section className="law-template__firm" aria-labelledby="lw-firm-title">\r
          <aside className="law-template__margin">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 01</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-firm-title" className="law-template__section-name">\r
              The firm\r
            </h2>\r
            <p className="law-template__marginalia">\r
              Founded by Eleanor Hale and James Mercer in a two-room office above a bakery on Queen Street.\r
            </p>\r
          </aside>\r
          <div className="law-template__firm-body">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__statement" data-scroll>\r
              {words.map((w, i) => (\r
                <span key={i} className="law-template__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--lw-w': i / words.length } as CSSProperties}>\r
                  {w}\r
                </span>\r
              ))}\r
            </p>\r
            <dl className="law-template__facts">\r
              {FACTS.map((f, i) => (\r
                <div key={f.label} className="law-template__fact" data-reveal style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--lw-i': i } as CSSProperties}>\r
                  <dt>\r
                    {f.label}\r
                    {f.note && <sup className="law-template__note-ref">*</sup>}\r
                  </dt>\r
                  <dd>\r
                    <Count\r
                      value={f.value}\r
                      decimals={f.decimals}\r
                      prefix={f.prefix}\r
                      suffix={f.suffix}\r
                      scrollContainer={scrollContainer}\r
                    />\r
                  </dd>\r
                </div>\r
              ))}\r
            </dl>\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footnote">* Past results do not guarantee a similar outcome in your matter.</p>\r
          </div>\r
        </section>\r
\r
        {/* ── Practice areas ────────────────────────────────────── */}\r
        <section id="lw-practice" className="law-template__practice" aria-labelledby="lw-practice-title">\r
          <div className="law-template__head">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 02</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-practice-title" className="law-template__title">\r
              Six practices, <em>one standard</em>\r
            </h2>\r
            <p className="law-template__head-note">\r
              Every matter is led by a partner who has practised in that field for at least ten years.\r
            </p>\r
          </div>\r
          <ol className="law-template__clauses">\r
            {PRACTICE.map((p, i) => {\r
              const open = area === i;\r
              return (\r
                <li style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={p.name} className="law-template__clause" data-open={open || undefined}>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__clause-h">\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      type="button"\r
                      className="law-template__clause-btn"\r
                      aria-expanded={open}\r
                      aria-controls={\`lw-area-\${i}\`}\r
                      onClick={() => setArea(open ? -1 : i)}\r
                    >\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__clause-n">2.{i + 1}</span>\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__clause-name">{p.name}</span>\r
                      <span className="law-template__leader" aria-hidden="true" />\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__clause-tag">{p.tag}</span>\r
                      <span className="law-template__clause-plus" aria-hidden="true" />\r
                    </button>\r
                  </h3>\r
                  <div id={\`lw-area-\${i}\`} className="law-template__clause-panel" role="region" aria-label={p.name}>\r
                    <div className="law-template__clause-inner">\r
                      <div className="law-template__clause-copy">\r
                        <p className="law-template__clause-text">{p.text}</p>\r
                        <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__clause-items">\r
                          {p.items.map((it) => (\r
                            <li key={it}>{it}</li>\r
                          ))}\r
                        </ul>\r
                        <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__clause-meta">\r
                          {p.lawyers} {p.lawyers === 1 ? 'lawyer' : 'lawyers'} in this practice\r
                        </p>\r
                      </div>\r
                      <div className="law-template__clause-photo">\r
                        <img\r
                          src={photo(p.photo, 1200, 900)}\r
                          srcSet={\`\${photo(p.photo, 600, 450)} 600w, \${photo(p.photo, 1200, 900)} 1200w\`}\r
                          sizes="(min-width: 900px) 40vw, 90vw"\r
                          alt={p.alt}\r
                          loading="lazy"\r
                        />\r
                      </div>\r
                    </div>\r
                  </div>\r
                </li>\r
              );\r
            })}\r
          </ol>\r
        </section>\r
\r
        {/* ── Results: case files ───────────────────────────────── */}\r
        <section id="lw-results" className="law-template__results" aria-labelledby="lw-results-title">\r
          <div className="law-template__head law-template__head--row">\r
            <div>\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 03</p>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-results-title" className="law-template__title">\r
                The record <em>speaks</em>\r
              </h2>\r
            </div>\r
            <div className="law-template__files-ctrl">\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="law-template__round" aria-label="Previous case" onClick={() => page(-1)}>\r
                ←\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="law-template__round" aria-label="Next case" onClick={() => page(1)}>\r
                →\r
              </button>\r
            </div>\r
          </div>\r
          <div\r
            ref={files}\r
            className="law-template__files"\r
            onScroll={onFiles}\r
            onPointerDown={grab}\r
            onPointerMove={pull}\r
            onPointerUp={drop}\r
            onPointerLeave={drop}\r
            onClickCapture={(e) => {\r
              if (drag.current.moved) {\r
                e.preventDefault();\r
                e.stopPropagation();\r
                drag.current.moved = false;\r
              }\r
            }}\r
            tabIndex={0}\r
            role="region"\r
            aria-label="Case files, scroll sideways"\r
          >\r
            {MATTERS.map((m, i) => (\r
              <article\r
                key={m.no}\r
                className="law-template__file"\r
                data-file\r
                data-reveal\r
                style={{ '--lw-i': i } as CSSProperties}\r
              >\r
                <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-tab">\r
                  <span>Case No. {m.no}</span>\r
                  <span>{m.year}</span>\r
                </div>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-court">{m.court}</p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-result">{m.result}</p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-kind">{m.kind}</p>\r
                <p className="law-template__file-text">{m.text}</p>\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__stamp">{m.stamp}</span>\r
              </article>\r
            ))}\r
            <a href="#lw-consult" className="law-template__file law-template__file--cta" draggable={false}>\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-court">Your matter</span>\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-result">Next?</span>\r
              <span className="law-template__file-text">Tell us what happened. A partner will call you back today.</span>\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__text-link">Start a case review</span>\r
            </a>\r
          </div>\r
          <div className="law-template__files-bar" aria-hidden="true">\r
            <span style={{ '--lw-at': filesAt } as CSSProperties} />\r
          </div>\r
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footnote">Case numbers are shortened. Past results do not guarantee a similar outcome.</p>\r
        </section>\r
\r
        {/* ── How we work ───────────────────────────────────────── */}\r
        <section className="law-template__approach" aria-labelledby="lw-approach-title">\r
          <div className="law-template__approach-pin">\r
            <figure className="law-template__approach-figure" style={{ '--lw-step': step } as CSSProperties}>\r
              <img\r
                src={photo(PHOTO.columns, 1400)}\r
                srcSet={srcSet(PHOTO.columns, 1800)}\r
                sizes="(min-width: 900px) 45vw, 100vw"\r
                alt="A row of stone columns in strong sunlight, in black and white"\r
                loading="lazy"\r
              />\r
              <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__approach-count">\r
                <span>{STEPS[step]!.mark}</span>\r
                <span>of IV</span>\r
              </figcaption>\r
            </figure>\r
          </div>\r
          <div className="law-template__approach-body">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 04</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-approach-title" className="law-template__title">\r
              How a case <em>runs</em> here\r
            </h2>\r
            <ol className="law-template__steps">\r
              {STEPS.map((s, i) => (\r
                <li key={s.mark} className="law-template__step" data-step={i} data-active={step === i || undefined}>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__step-mark">{s.mark}</span>\r
                  <div>\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__step-title">{s.title}</h3>\r
                    <p className="law-template__step-text">{s.text}</p>\r
                  </div>\r
                </li>\r
              ))}\r
            </ol>\r
          </div>\r
        </section>\r
\r
        {/* ── Counsel ───────────────────────────────────────────── */}\r
        <section id="lw-counsel" className="law-template__counsel" aria-labelledby="lw-counsel-title">\r
          <div className="law-template__head law-template__head--row">\r
            <div>\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 05</p>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-counsel-title" className="law-template__title">\r
                The people <em>on your side</em>\r
              </h2>\r
            </div>\r
            <p className="law-template__head-note">\r
              Thirty-eight lawyers, eleven partners. These four lead our largest practices.\r
            </p>\r
          </div>\r
          <ul className="law-template__people">\r
            {COUNSEL.map((c, i) => (\r
              <li key={c.name} className="law-template__person" data-reveal style={{ '--lw-i': i } as CSSProperties}>\r
                <figure className="law-template__portrait">\r
                  <img\r
                    src={photo(c.photo, 800, 1040)}\r
                    srcSet={\`\${photo(c.photo, 480, 624)} 480w, \${photo(c.photo, 800, 1040)} 800w\`}\r
                    sizes="(min-width: 900px) 25vw, 50vw"\r
                    alt={\`Portrait of \${c.name}\`}\r
                    loading="lazy"\r
                  />\r
                  <blockquote className="law-template__portrait-quote">“{c.quote}”</blockquote>\r
                </figure>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__person-name">{c.name}</h3>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__person-role">\r
                  {c.role} · {c.area}\r
                </p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__person-bar">{c.bar}</p>\r
              </li>\r
            ))}\r
          </ul>\r
        </section>\r
\r
        {/* ── Client words ──────────────────────────────────────── */}\r
        <section\r
          className="law-template__words"\r
          aria-labelledby="lw-words-title"\r
          onPointerEnter={() => setHold(true)}\r
          onPointerLeave={() => setHold(false)}\r
          onFocus={() => setHold(true)}\r
          onBlur={() => setHold(false)}\r
        >\r
          <div className="law-template__words-side">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 06</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-words-title" className="law-template__section-name">\r
              In their words\r
            </h2>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__quote-mark" aria-hidden="true">\r
              “\r
            </span>\r
          </div>\r
          <div className="law-template__words-main">\r
            <figure className="law-template__testimony" key={word}>\r
              <blockquote style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__testimony-text">{q.quote}</blockquote>\r
              <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__testimony-who">\r
                {q.name} <span>· {q.matter} client</span>\r
              </figcaption>\r
            </figure>\r
            <div style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__word-tabs" role="tablist" aria-label="Client words">\r
              {WORDS.map((w, i) => (\r
                <button style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                  key={w.name}\r
                  type="button"\r
                  role="tab"\r
                  aria-selected={word === i}\r
                  className="law-template__word-tab"\r
                  data-active={word === i || undefined}\r
                  data-hold={hold || undefined}\r
                  onClick={() => setWord(i)}\r
                >\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__word-tab-n">0{i + 1}</span>\r
                  <span>{w.matter}</span>\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__word-tab-bar" aria-hidden="true" />\r
                </button>\r
              ))}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* ── Journal ───────────────────────────────────────────── */}\r
        <section id="lw-journal" className="law-template__journal" aria-labelledby="lw-journal-title">\r
          <div className="law-template__head law-template__head--row">\r
            <div>\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 07</p>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-journal-title" className="law-template__title">\r
                From the <em>journal</em>\r
              </h2>\r
            </div>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href="#lw-journal" className="law-template__text-link">\r
              All articles\r
            </a>\r
          </div>\r
          <div className="law-template__articles">\r
            {JOURNAL.map((a, i) => (\r
              <article key={a.title} className="law-template__article" data-reveal style={{ '--lw-i': i } as CSSProperties}>\r
                <a href="#lw-journal" className="law-template__article-link">\r
                  <div className="law-template__article-photo">\r
                    <img\r
                      src={photo(a.photo, i === 0 ? 1400 : 900, i === 0 ? 900 : 700)}\r
                      alt={a.alt}\r
                      loading="lazy"\r
                    />\r
                  </div>\r
                  <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__article-meta">\r
                    <span>{a.kind}</span>\r
                    <span>{a.date}</span>\r
                    <span>{a.read}</span>\r
                  </p>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="law-template__article-title">{a.title}</h3>\r
                </a>\r
              </article>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* ── Consultation ──────────────────────────────────────── */}\r
        <section id="lw-consult" className="law-template__consult" aria-labelledby="lw-consult-title">\r
          <div className="law-template__consult-copy">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">§ 08</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="lw-consult-title" className="law-template__consult-title">\r
              Tell us what happened. <em>We’ll take it from here.</em>\r
            </h2>\r
            <p className="law-template__consult-lede">\r
              Your first meeting is free and confidential. A partner reads every message and calls back within two\r
              working hours.\r
            </p>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href={TEL} className="law-template__consult-phone">\r
              {PHONE}\r
            </a>\r
            <ul className="law-template__offices">\r
              {OFFICES.map((o) => {\r
                const s = office(o.zone);\r
                return (\r
                  <li key={o.city} className="law-template__office">\r
                    <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__office-city">{o.city}</p>\r
                    <p>\r
                      {o.street}\r
                      <br />\r
                      {o.post}\r
                    </p>\r
                    <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__office-status" data-open={(s.known && s.open) || undefined}>\r
                      <span aria-hidden="true" />\r
                      {s.known ? \`\${s.open ? 'Open now' : 'Closed now'} · \${s.time} local\` : 'Mon–Fri, 8:30–18:00'}\r
                    </p>\r
                  </li>\r
                );\r
              })}\r
            </ul>\r
          </div>\r
          <div className="law-template__consult-card">\r
            {sent ? (\r
              <div className="law-template__sent" role="status">\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">Received</p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__sent-title">Thank you. A partner will call you today.</p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__sent-ref">Your reference: {sent}</p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="law-template__text-link" onClick={() => setSent('')}>\r
                  Send another message\r
                </button>\r
              </div>\r
            ) : (\r
              <form className="law-template__form" onSubmit={send}>\r
                <fieldset className="law-template__fieldset">\r
                  <legend style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__legend">What is it about?</legend>\r
                  <div className="law-template__chips">\r
                    {MATTER_TYPES.map((t) => (\r
                      <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={t} className="law-template__chip">\r
                        <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          type="radio"\r
                          name="lw-matter"\r
                          value={t}\r
                          checked={matter === t}\r
                          onChange={() => setMatter(t)}\r
                        />\r
                        <span>{t}</span>\r
                      </label>\r
                    ))}\r
                  </div>\r
                </fieldset>\r
                <div className="law-template__fields">\r
                  <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__field">\r
                    <span>Full name</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="text" name="name" autoComplete="name" required />\r
                  </label>\r
                  <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__field">\r
                    <span>Phone</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="tel" name="phone" autoComplete="tel" required />\r
                  </label>\r
                  <label className="law-template__field law-template__field--wide">\r
                    <span>Email</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="email" name="email" autoComplete="email" required />\r
                  </label>\r
                  <label className="law-template__field law-template__field--wide">\r
                    <span>In a few lines, what happened?</span>\r
                    <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="message" rows={4} />\r
                  </label>\r
                </div>\r
                <fieldset className="law-template__fieldset">\r
                  <legend style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__legend">How soon do you need help?</legend>\r
                  <div className="law-template__segment">\r
                    {URGENCY.map((u) => (\r
                      <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={u} className="law-template__segment-opt">\r
                        <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          type="radio"\r
                          name="lw-urgency"\r
                          value={u}\r
                          checked={urgency === u}\r
                          onChange={() => setUrgency(u)}\r
                        />\r
                        <span>{u}</span>\r
                      </label>\r
                    ))}\r
                  </div>\r
                </fieldset>\r
                <div className="law-template__form-end">\r
                  <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__fine">\r
                    Sending this form does not make us your lawyers, and everything you tell us stays confidential.\r
                  </p>\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="submit" className="law-template__button">\r
                    Request a call back\r
                    <span aria-hidden="true">→</span>\r
                  </button>\r
                </div>\r
              </form>\r
            )}\r
          </div>\r
        </section>\r
      </main>\r
\r
      {/* ── Footer ────────────────────────────────────────────── */}\r
      <footer className="law-template__footer">\r
        <div className="law-template__footer-grid">\r
          <div className="law-template__footer-lead">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-line">\r
              Steady counsel <em>since 1994.</em>\r
            </p>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href="#lw-consult" className="law-template__text-link">\r
              Book a consultation\r
            </a>\r
          </div>\r
          {OFFICES.map((o) => (\r
            <div key={o.city} className="law-template__footer-col">\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-h">{o.city}</p>\r
              <p>\r
                {o.street}\r
                <br />\r
                {o.post}\r
              </p>\r
            </div>\r
          ))}\r
          <div className="law-template__footer-col">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-h">Practice</p>\r
            <ul>\r
              {PRACTICE.slice(0, 4).map((p) => (\r
                <li key={p.name}>\r
                  <a href="#lw-practice">{p.name}</a>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
          <div className="law-template__footer-col">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-h">Firm</p>\r
            <ul>\r
              {links.map((l) => (\r
                <li key={l.href}>\r
                  <a href={l.href}>{l.long}</a>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-base">\r
          <span>\r
            © {year} {brand} LLP\r
          </span>\r
          <span>Attorney advertising. Prior results do not guarantee a similar outcome.</span>\r
          <a href="#lw-top">Return to top ↑</a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};