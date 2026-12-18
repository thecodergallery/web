var e=`import {\r
  useEffect,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type CSSProperties,\r
  type FormEvent,\r
  type RefObject,\r
} from 'react';\r
import './DentalClinicTemplate.css';\r
\r
/**\r
 * DentalClinicTemplate — a whole site for a dental clinic, set up like a calm\r
 * modern studio in porcelain white and cobalt, with sections made only for\r
 * it: a floating pill navbar that knows if the clinic is open, a big type\r
 * hero whose photo widens to the full page as you scroll, a ticker of\r
 * insurers, a "what brings you in?" treatment finder, a pinned story about\r
 * the rooms, a whitening shade guide you can play with, numbers that count\r
 * up, the team, fees with a membership toggle, reviews, a booking card with\r
 * real days and free times, questions and answers, and a footer whose\r
 * wordmark fills the full width. Change the words and photos right here.\r
 * Dark or light theme, one accent colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Funnel Display and Funnel Sans from Google Fonts (set fonts={false}\r
 * to load your own).\r
 */\r
export interface DentalClinicTemplateProps {\r
  /** Clinic name, used in the navbar and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for buttons, the shade guide and highlights. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Funnel Display and Funnel Sans from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  hero: '1777331903190-341a3dd0441b',\r
  chair: '1728342057953-94bfad8f0e7e',\r
  room: '1629909613654-28e377c37b09',\r
  plant: '1603472218083-7a8eb036e840',\r
  lounge: '1637665759389-41818b867562',\r
  mirror: '1698749778813-ad5f2814e50f',\r
  tools: '1606811856475-5e6fcdc6e509',\r
  implant: '1771442873035-474765b40ac6',\r
  aligner: '1777793636393-a0fec488f3fb',\r
  smile: '1654373535457-383a0a4d00f9',\r
  checkup: '1663755489920-5e09f66d011a',\r
  child: '1631051103633-24959376b92d',\r
  mei: '1758600587683-d86675a2f6e9',\r
  daniel: '1758691463582-11aea602cd4a',\r
  arjun: '1612349317150-e413f6a5b16d',\r
  clara: '1559839734-2b71ea197ec2',\r
  hannah: '1489278353717-f64c6ee8a4d2',\r
  amara: '1684607632599-748b1792a116',\r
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
const PHONE = '+1 (604) 555-0142';\r
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;\r
const ZONE = 'America/Vancouver';\r
const STREET = '1180 Marine Drive, second floor';\r
const CITY = 'North Vancouver, BC V7P 1S8';\r
\r
const NAV = [\r
  { label: 'Treatments', href: '#dc-treatments' },\r
  { label: 'The studio', href: '#dc-studio' },\r
  { label: 'Team', href: '#dc-team' },\r
  { label: 'Fees', href: '#dc-fees' },\r
  { label: 'Visit', href: '#dc-visit' },\r
];\r
\r
/** Opening hours in minutes from midnight, Sunday first. null is closed. */\r
const HOURS: ([number, number] | null)[] = [null, [480, 1140], [480, 1140], [480, 1140], [480, 1140], [480, 1020], [540, 900]];\r
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];\r
\r
const INSURERS = ['Pacific Blue Cross', 'Sun Life', 'Manulife', 'Canada Life', 'Green Shield', 'Desjardins', 'Great-West', 'Equitable'];\r
\r
const REASONS = [\r
  {\r
    key: 'checkup',\r
    label: 'A check-up',\r
    title: 'Check-up and clean',\r
    text: 'A full exam, a gentle clean with our hygienist and photos of every tooth, so you see exactly what we see.',\r
    time: '50 min',\r
    price: '$145',\r
    plan: 'Included',\r
    photo: PHOTO.checkup,\r
    alt: 'A dentist in blue gloves checking a smiling man’s teeth in a bright room',\r
  },\r
  {\r
    key: 'pain',\r
    label: 'A toothache',\r
    title: 'Same-day emergency visit',\r
    text: 'Call before 11 and we will see you today. We find the cause, stop the pain and talk you through every option first.',\r
    time: '30 min',\r
    price: '$95',\r
    plan: '$0',\r
    photo: PHOTO.tools,\r
    alt: 'A dental mirror and a probe resting on a white surface',\r
  },\r
  {\r
    key: 'whiter',\r
    label: 'Whiter teeth',\r
    title: 'Whitening, made to measure',\r
    text: 'Custom trays you wear at home and one visit to check the shade. Most people go six to eight shades lighter.',\r
    time: '2 visits',\r
    price: '$420',\r
    plan: '$336',\r
    photo: PHOTO.smile,\r
    alt: 'A close-up of a smile with even, white teeth',\r
  },\r
  {\r
    key: 'straighter',\r
    label: 'Straighter teeth',\r
    title: 'Clear aligners',\r
    text: 'A 3D scan instead of moulds, a preview of your new smile before you start, and aligners almost nobody notices.',\r
    time: '6 to 14 months',\r
    price: 'from $3,200',\r
    plan: 'from $2,880',\r
    photo: PHOTO.aligner,\r
    alt: 'A woman pressing a clear aligner onto her upper teeth',\r
  },\r
  {\r
    key: 'missing',\r
    label: 'A missing tooth',\r
    title: 'Implants and crowns',\r
    text: 'A titanium root and a porcelain crown, shaped in our own lab and matched to the teeth around it.',\r
    time: '3 visits',\r
    price: 'from $3,900',\r
    plan: 'from $3,510',\r
    photo: PHOTO.implant,\r
    alt: 'A gloved hand holding a dental implant with its porcelain crown',\r
  },\r
  {\r
    key: 'child',\r
    label: 'My child’s visit',\r
    title: 'Dentistry for children',\r
    text: 'A ride up and down in the chair, a count of every tooth and a sticker on the way out. Under fives come free.',\r
    time: '30 min',\r
    price: '$70',\r
    plan: 'Included',\r
    photo: PHOTO.child,\r
    alt: 'A smiling boy giving a thumbs up from the dental chair',\r
  },\r
  {\r
    key: 'nervous',\r
    label: 'I’m nervous',\r
    title: 'Calm care, at your pace',\r
    text: 'A longer first visit with no treatment at all, just a chat. Lift a hand and we stop. Gentle sedation if you would like it.',\r
    time: '45 min',\r
    price: 'Free',\r
    plan: 'Free',\r
    photo: PHOTO.plant,\r
    alt: 'A quiet corner with a leather chair and a tall green plant',\r
  },\r
];\r
\r
const COMFORTS = [\r
  {\r
    title: 'Rooms with windows',\r
    text: 'Every treatment room looks out over trees, not a wall. Daylight is calmer, and it helps us match the shade of a crown.',\r
    photo: PHOTO.chair,\r
    alt: 'A white dental chair in a bright room with a tall window',\r
  },\r
  {\r
    title: 'A lounge, not a waiting room',\r
    text: 'Fresh coffee, soft chairs and no television. Most people wait less than five minutes, but you will not mind if you do.',\r
    photo: PHOTO.lounge,\r
    alt: 'Two pale blue armchairs and a potted plant against a soft blue wall',\r
  },\r
  {\r
    title: 'Lift a hand and we stop',\r
    text: 'We agree a signal before we begin. Raise your hand and everything pauses, no questions asked, for as long as you need.',\r
    photo: PHOTO.room,\r
    alt: 'A tidy treatment room with a dental chair and white cabinets',\r
  },\r
  {\r
    title: 'Numbing that does not sting',\r
    text: 'A cool gel first, then a slow, warmed anaesthetic. Most patients tell us they never felt the needle at all.',\r
    photo: PHOTO.mirror,\r
    alt: 'A dental mirror held up in front of a softly blurred dental chair',\r
  },\r
];\r
\r
/** The classic shade guide, lightest first. */\r
const SHADES = [\r
  { name: 'B1', hex: '#f4efe2' },\r
  { name: 'A1', hex: '#f0e7d3' },\r
  { name: 'B2', hex: '#ece0c7' },\r
  { name: 'D2', hex: '#e8ddca' },\r
  { name: 'A2', hex: '#e9d9bb' },\r
  { name: 'C1', hex: '#e5dac6' },\r
  { name: 'C2', hex: '#dfd1b5' },\r
  { name: 'D4', hex: '#ddcca9' },\r
  { name: 'A3', hex: '#e1c99f' },\r
  { name: 'D3', hex: '#dacaad' },\r
  { name: 'B3', hex: '#dfc495' },\r
  { name: 'A3.5', hex: '#d8bb8d' },\r
  { name: 'B4', hex: '#d6b683' },\r
  { name: 'C3', hex: '#cfbd9b' },\r
  { name: 'A4', hex: '#ccae7f' },\r
  { name: 'C4', hex: '#c2a984' },\r
];\r
\r
/** Six front teeth along a gentle smile line: x, width, height, drop. */\r
// Six upper front teeth: canine, lateral, central, central, lateral, canine.\r
// x and w place each tooth, b is the biting edge, gum is the top of the gum arch over it.\r
const TEETH = [\r
  { x: 14, w: 54, b: 128, gum: 30, canine: true },\r
  { x: 72, w: 56, b: 126, gum: 37, canine: false },\r
  { x: 132, w: 68, b: 146, gum: 31, canine: false },\r
  { x: 204, w: 68, b: 146, gum: 31, canine: false },\r
  { x: 276, w: 56, b: 126, gum: 37, canine: false },\r
  { x: 336, w: 54, b: 128, gum: 30, canine: true },\r
];\r
\r
\r
const FACTS = [\r
  { value: 18, decimals: 0, suffix: '', label: 'Years on Marine Drive' },\r
  { value: 12400, decimals: 0, suffix: '+', label: 'Patients who call us their dentist' },\r
  { value: 4.9, decimals: 1, suffix: '', label: 'Average from 1,240 reviews' },\r
  { value: 97, decimals: 0, suffix: '%', label: 'Seen the same day they called in pain' },\r
];\r
\r
const TEAM = [\r
  { name: 'Dr Mei Tan', role: 'Principal dentist', good: 'Nervous patients and second opinions', photo: PHOTO.mei },\r
  { name: 'Dr Daniel Reyes', role: 'Implant dentist', good: 'Implants, crowns and bridges', photo: PHOTO.daniel },\r
  { name: 'Dr Arjun Mehta', role: 'Orthodontist', good: 'Clear aligners for grown-ups', photo: PHOTO.arjun },\r
  { name: 'Clara Novak', role: 'Hygienist', good: 'Deep cleans and fresh starts', photo: PHOTO.clara },\r
];\r
\r
const FEES = [\r
  { name: 'New patient exam and X-rays', price: 145, plan: 0 },\r
  { name: 'Hygienist clean', price: 120, plan: 0 },\r
  { name: 'Emergency visit', price: 95, plan: 0 },\r
  { name: 'White filling', price: 180, plan: 162 },\r
  { name: 'Whitening, home kit', price: 420, plan: 336 },\r
  { name: 'Porcelain crown', price: 1350, plan: 1215 },\r
];\r
\r
const PLAN = {\r
  name: 'Studio Plan',\r
  price: 24,\r
  items: ['Two check-ups and cleans a year', 'All X-rays and emergency visits', '10% off treatment, 20% off whitening', 'Cancel any month, no forms'],\r
};\r
\r
const STARS = [\r
  { stars: 5, share: 91 },\r
  { stars: 4, share: 7 },\r
  { stars: 3, share: 1 },\r
  { stars: 2, share: 1 },\r
  { stars: 1, share: 0 },\r
];\r
\r
const REVIEWS = [\r
  {\r
    text: 'I had not been to a dentist in eleven years. Dr Tan spent the first visit just talking, and I booked my clean on the way out.',\r
    name: 'Hannah W.',\r
    meta: 'Patient since 2023',\r
    photo: PHOTO.hannah,\r
  },\r
  {\r
    text: 'Clear prices before anything started and a room with a view of the trees. My kids now ask when they can go back.',\r
    name: 'Amara O.',\r
    meta: 'Family plan',\r
    photo: PHOTO.amara,\r
  },\r
  {\r
    text: 'Called at 8 with a cracked molar, sat in the chair at 10:20 and was back at work by lunch. Calm, quick and kind.',\r
    name: 'Ravi S.',\r
    meta: 'Emergency visit',\r
    photo: '',\r
  },\r
];\r
\r
const FAQ = [\r
  {\r
    q: 'Do you take new patients?',\r
    a: 'Yes, every week. Book online or call, and we will find you a first visit within seven days, usually sooner.',\r
  },\r
  {\r
    q: 'Do you bill my insurance directly?',\r
    a: 'We send the claim for you with most plans, so you only pay your share on the day. Bring your plan card to the first visit.',\r
  },\r
  {\r
    q: 'I am very nervous. What happens first?',\r
    a: 'A free 45 minute visit with no treatment. We talk, show you the room and agree a stop signal. You decide what happens next.',\r
  },\r
  {\r
    q: 'How much does a check-up cost?',\r
    a: 'A new patient exam with X-rays is $145, and a clean with our hygienist is $120. Both are included in the Studio Plan.',\r
  },\r
  {\r
    q: 'Can I come in the evening?',\r
    a: 'We are open until 7 pm Monday to Thursday and on Saturday mornings, so you rarely need to miss work or school.',\r
  },\r
];\r
\r
const SLOTS = ['8:00', '9:10', '10:20', '11:40', '1:30', '2:50', '4:10', '5:30'];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:ital,wght@0,300..800;1,300..800&display=swap';\r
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
  return l > 0.4 ? '#0d1626' : '#ffffff';\r
}\r
\r
/** A time of day in minutes, written like "7 pm" or "10:20 am". */\r
function clock(m: number) {\r
  const h = Math.floor(m / 60);\r
  return \`\${((h + 11) % 12) + 1}\${m % 60 ? \`:\${String(m % 60).padStart(2, '0')}\` : ''} \${h >= 12 ? 'pm' : 'am'}\`;\r
}\r
\r
/** Minutes from midnight for a slot like "1:30" (times before 8 are afternoon). */\r
function slotMinutes(slot: string) {\r
  const [h, m] = slot.split(':').map(Number);\r
  return (h! < 8 ? h! + 12 : h!) * 60 + m!;\r
}\r
function slotLabel(slot: string) {\r
  return clock(slotMinutes(slot));\r
}\r
\r
interface Day {\r
  key: string;\r
  offset: number;\r
  weekday: number;\r
  date: number;\r
  month: string;\r
}\r
\r
/** The next open days, starting today. */\r
function openDays(now: Date, count: number): Day[] {\r
  const days: Day[] = [];\r
  for (let i = 0; days.length < count && i < 30; i++) {\r
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);\r
    if (!HOURS[d.getDay()]) continue;\r
    days.push({\r
      key: d.toDateString(),\r
      offset: i,\r
      weekday: d.getDay(),\r
      date: d.getDate(),\r
      month: d.toLocaleString('en-US', { month: 'short' }),\r
    });\r
  }\r
  return days;\r
}\r
\r
/** The times on a day, and whether each one is already booked. */\r
function daySlots(day: Day, now: Date) {\r
  const hours = HOURS[day.weekday];\r
  const nowMin = now.getHours() * 60 + now.getMinutes();\r
  return SLOTS.filter((s) => hours && slotMinutes(s) >= hours[0] && slotMinutes(s) + 50 <= hours[1]).map((s) => {\r
    const seed = (day.date * 37 + slotMinutes(s) * 11 + day.weekday * 5) % 7;\r
    const past = day.offset === 0 && slotMinutes(s) < nowMin + 60;\r
    return { slot: s, taken: past || seed === 0 || seed === 3 };\r
  });\r
}\r
\r
function dayName(day: Day) {\r
  if (day.offset === 0) return 'Today';\r
  if (day.offset === 1) return 'Tomorrow';\r
  return DAY_NAMES[day.weekday];\r
}\r
\r
/** Whether the clinic is open right now, in its own time zone. */\r
function useClinicClock() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 30000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  if (!now) return { now, known: false, open: false, weekday: -1, note: '' };\r
  const parts = new Intl.DateTimeFormat('en-US', {\r
    hour: '2-digit',\r
    minute: '2-digit',\r
    weekday: 'short',\r
    hourCycle: 'h23',\r
    timeZone: ZONE,\r
  }).formatToParts(now);\r
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';\r
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));\r
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));\r
  const hours = HOURS[weekday];\r
  const open = !!hours && minutes >= hours[0] && minutes < hours[1];\r
  const note = open && hours ? \`Open until \${clock(hours[1])}\` : 'Closed now';\r
  return { now, known: true, open, weekday, note };\r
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
 * Writes --dc-p on every [data-scroll] element once per frame: 0 when the\r
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.\r
 * Also reports whether the page has scrolled, for the navbar.\r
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
          item.style.setProperty('--dc-p', '1');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--dc-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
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
/** A number that counts up once it scrolls into view. */\r
function Count({\r
  value,\r
  decimals,\r
  suffix,\r
  scrollContainer,\r
}: {\r
  value: number;\r
  decimals: number;\r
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
        let begin = -1;\r
        const tick = (t: number) => {\r
          if (begin < 0) begin = t;\r
          const p = Math.min(1, Math.max(0, (t - begin) / 1700));\r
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
  return (\r
    <span ref={ref}>\r
      {Math.max(0, n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}\r
      {suffix}\r
    </span>\r
  );\r
}\r
\r
/** A small porcelain tooth for the logo. */\r
function Mark() {\r
  return (\r
    <svg className="dental-template__mark" viewBox="0 0 32 32" aria-hidden="true">\r
      <path d="M9.5 4.5c2.6 0 4 1.4 6.5 1.4s3.9-1.4 6.5-1.4c4 0 6 3.2 6 7.2 0 4.6-2.2 7.4-3.2 11.6-.7 2.9-1.3 5.2-3.1 5.2-2.4 0-2.2-6.9-6.2-6.9s-3.8 6.9-6.2 6.9c-1.8 0-2.4-2.3-3.1-5.2-1-4.2-3.2-7-3.2-11.6 0-4 2-7.2 6-7.2Z" />\r
    </svg>\r
  );\r
}\r
\r
/** A wordmark that fills its row exactly, whatever the name. */\r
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
    <svg style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__wordmark" viewBox={box} aria-hidden="true">\r
      <text ref={ref} x="0" y="0">\r
        {text}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
/** Six front teeth in one shade. */\r
function toothPath({ x, w, b, canine }: (typeof TEETH)[number]) {\r
  const top = 10;\r
  const inset = w * 0.06;\r
  const left = x + inset;\r
  const right = x + w - inset;\r
  if (canine) {\r
    const mid = x + w / 2;\r
    return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - 46} \${right} \${b - 14} \${mid + 9} \${b + 1} Q\${mid} \${b + 8} \${mid - 9} \${b + 1} C\${left} \${b - 14} \${left - 2} \${b - 46} \${x} \${top} Z\`;\r
  }\r
  const r = w * 0.3;\r
  return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - r * 2} \${right} \${b} \${right - r} \${b} Q\${x + w / 2} \${b + 3} \${left + r} \${b} C\${left} \${b} \${left - 2} \${b - r * 2} \${x} \${top} Z\`;\r
}\r
\r
const GUM_TOP = 'M0 46 C2 14 70 0 202 0 C334 0 402 14 404 46';\r
const TEETH_CLIP = \`\${GUM_TOP} V160 H0 Z\`;\r
\r
function gumPath() {\r
  const edge = 46;\r
  const papilla = 56;\r
  let d = GUM_TOP;\r
  for (let i = TEETH.length - 1; i >= 0; i--) {\r
    const t = TEETH[i]!;\r
    const startX = i === TEETH.length - 1 ? 404 : t.x + t.w + 2;\r
    const endX = i === 0 ? 0 : t.x - 2;\r
    const startY = i === TEETH.length - 1 ? edge : papilla;\r
    const endY = i === 0 ? edge : papilla;\r
    if (i === TEETH.length - 1) d += \` L\${startX} \${startY}\`;\r
    d += \` Q\${t.x + t.w / 2} \${2 * t.gum - papilla} \${endX} \${endY}\`;\r
  }\r
  return \`\${d} Z\`;\r
}\r
\r
const GUM = gumPath();\r
\r
function Teeth({ hex, name }: { hex: string; name: string }) {\r
  return (\r
    <svg className="dental-template__teeth" viewBox="0 0 404 160" role="img" aria-label={\`Six front teeth in shade \${name}\`}>\r
      <defs>\r
        <clipPath id="dental-template-teeth-clip">\r
          <path d={TEETH_CLIP} />\r
        </clipPath>\r
      </defs>\r
      <g clipPath="url(#dental-template-teeth-clip)">\r
        {TEETH.map((t, i) => (\r
          <g key={i}>\r
            <path className="dental-template__tooth" style={{ fill: hex }} d={toothPath(t)} />\r
            <path\r
              className="dental-template__edge"\r
              d={\`M\${t.x + t.w * 0.2} \${t.b - 16} Q\${t.x + t.w / 2} \${t.b - 8} \${t.x + t.w * 0.8} \${t.b - 16}\`}\r
            />\r
            <path\r
              className="dental-template__shine"\r
              d={\`M\${t.x + t.w * 0.26} \${t.gum + 26} Q\${t.x + t.w * 0.2} \${(t.gum + t.b) / 2} \${t.x + t.w * 0.3} \${t.b - 26}\`}\r
            />\r
          </g>\r
        ))}\r
      </g>\r
      <path className="dental-template__gum" d={GUM} />\r
    </svg>\r
  );\r
}\r
\r
export default function DentalClinicTemplate({\r
  brand = 'Porcelain',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#2B4BD8',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: DentalClinicTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const booking = useRef<HTMLElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [reason, setReason] = useState(0);\r
  const [comfort, setComfort] = useState(0);\r
  const [start, setStart] = useState(8);\r
  const [days, setDays] = useState(10);\r
  const [plan, setPlan] = useState(false);\r
  const [dayKey, setDayKey] = useState('');\r
  const [slot, setSlot] = useState('');\r
  const [visitReason, setVisitReason] = useState(REASONS[0]!.key);\r
  const [sent, setSent] = useState('');\r
  const clinic = useClinicClock();\r
  useFonts(fonts);\r
  useReveal(root, scrollContainer);\r
  useScrollProgress(root, scrollContainer, setScrolled);\r
\r
  // Close the phone menu with Escape.\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  // The comfort in the middle of the view is the one shown in the pinned photo.\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el || !('IntersectionObserver' in window)) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-comfort]'));\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) setComfort(Number((e.target as HTMLElement).dataset['comfort']));\r
        });\r
      },\r
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [scrollContainer]);\r
\r
  const calendar = clinic.now ? openDays(clinic.now, 10) : [];\r
  const freeDay = calendar.find((d) => clinic.now && daySlots(d, clinic.now).some((s) => !s.taken));\r
  const activeDay = calendar.find((d) => d.key === dayKey) ?? freeDay;\r
  const times = activeDay && clinic.now ? daySlots(activeDay, clinic.now) : [];\r
  const firstSlot = freeDay && clinic.now ? daySlots(freeDay, clinic.now).find((s) => !s.taken) : undefined;\r
  const firstFree = freeDay && firstSlot ? \`\${dayName(freeDay)}, \${slotLabel(firstSlot.slot)}\` : '';\r
\r
  const shade = Math.max(0, start - Math.round((days / 14) * 8));\r
  const lighter = start - shade;\r
  const picked = REASONS[reason]!;\r
\r
  const bookThis = () => {\r
    setVisitReason(picked.key);\r
    setSent('');\r
    booking.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });\r
  };\r
\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (!activeDay || !slot) return;\r
    const code = brand.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase() || 'DC';\r
    setSent(\`\${dayName(activeDay)} \${activeDay.date} \${activeDay.month}, \${slotLabel(slot)}. Reference \${code}-\${Math.floor(1000 + Math.random() * 9000)}.\`);\r
  };\r
\r
  const style = {\r
    fontFamily: 'var(--cg-font-body, revert-layer)',\r
    '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dc-accent': \`var(--cg-accent, \${accent})\`,\r
    '--dc-on-accent': textOn(accent),\r
  } as CSSProperties;\r
\r
  return (\r
    <div ref={root} className={\`dental-template \${className}\`} data-theme={theme} style={style}>\r
      {/* ── Navbar ─────────────────────────────────────────── */}\r
      <nav\r
        className="dental-template__nav"\r
        data-scrolled={scrolled ? '' : undefined}\r
        data-open={menu ? '' : undefined}\r
        aria-label="Main"\r
      >\r
        <div className="dental-template__nav-pill">\r
          <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} href="#dc-top" className="dental-template__brand" onClick={() => setMenu(false)}>\r
            <Mark />\r
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{brand}</span>\r
          </a>\r
          <ul className="dental-template__nav-links">\r
            {NAV.map((n) => (\r
              <li key={n.href}>\r
                <a href={n.href}>{n.label}</a>\r
              </li>\r
            ))}\r
          </ul>\r
          <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>\r
            <i aria-hidden="true" />\r
            {clinic.known ? clinic.note : 'Mon to Sat'}\r
          </span>\r
          <a href="#dc-visit" className="dental-template__nav-cta">\r
            Book a visit\r
          </a>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            className="dental-template__burger"\r
            aria-expanded={menu}\r
            aria-controls="dc-sheet"\r
            onClick={() => setMenu((m) => !m)}\r
          >\r
            <span className="dental-template__burger-lines" aria-hidden="true" />\r
            <span className="dental-template__sr">{menu ? 'Close menu' : 'Open menu'}</span>\r
          </button>\r
        </div>\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} id="dc-sheet" className="dental-template__sheet">\r
          <ul>\r
            {NAV.map((n, i) => (\r
              <li key={n.href} style={{ '--dc-i': i } as CSSProperties}>\r
                <a href={n.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>\r
                  {n.label}\r
                </a>\r
              </li>\r
            ))}\r
          </ul>\r
          <div className="dental-template__sheet-foot">\r
            <a href={TEL} tabIndex={menu ? 0 : -1}>\r
              {PHONE}\r
            </a>\r
            <span>{clinic.known ? clinic.note : 'Mon to Sat'}</span>\r
          </div>\r
        </div>\r
      </nav>\r
\r
      {/* ── Hero ───────────────────────────────────────────── */}\r
      <header id="dc-top" className="dental-template__hero">\r
        <p className="dental-template__eyebrow dental-template__rise" style={{ '--dc-i': 0 } as CSSProperties}>\r
          <span aria-hidden="true" />\r
          Dental studio in North Vancouver\r
        </p>\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__title">\r
          <span className="dental-template__line">\r
            <span style={{ '--dc-i': 1 } as CSSProperties}>Dentistry that feels</span>\r
          </span>\r
          <span className="dental-template__line">\r
            <span style={{ '--dc-i': 2 } as CSSProperties}>\r
              like a{' '}\r
              <em>\r
                deep breath.\r
                <svg className="dental-template__arc" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">\r
                  <path d="M6 8 Q200 44 394 8" />\r
                </svg>\r
              </em>\r
            </span>\r
          </span>\r
        </h1>\r
        <div className="dental-template__hero-foot">\r
          <p className="dental-template__lede dental-template__rise" style={{ '--dc-i': 3 } as CSSProperties}>\r
            Gentle, unhurried care for the whole family, in bright rooms with a view of the trees. Clear prices before we start,\r
            and same-day help when it hurts.\r
          </p>\r
          <div className="dental-template__actions dental-template__rise" style={{ '--dc-i': 4 } as CSSProperties}>\r
            <a href="#dc-visit" className="dental-template__button">\r
              Book a visit <span aria-hidden="true">→</span>\r
            </a>\r
            <a href={TEL} className="dental-template__ghost">\r
              Call {PHONE}\r
            </a>\r
          </div>\r
          <div className="dental-template__proof dental-template__rise" style={{ '--dc-i': 5 } as CSSProperties}>\r
            <div className="dental-template__faces" aria-hidden="true">\r
              {[PHOTO.hannah, PHOTO.amara, PHOTO.mei].map((p) => (\r
                <img key={p} src={photo(p, 96, 96)} alt="" loading="lazy" />\r
              ))}\r
            </div>\r
            <p>\r
              <strong>4.9</strong> from 1,240 reviews\r
              <br />\r
              <span>New patients welcome this week</span>\r
            </p>\r
          </div>\r
        </div>\r
        <figure className="dental-template__hero-media" data-scroll>\r
          <div className="dental-template__hero-frame">\r
            <img\r
              src={photo(PHOTO.hero, 1800)}\r
              srcSet={srcSet(PHOTO.hero)}\r
              sizes="100vw"\r
              alt="A dentist in a light shirt chatting with a smiling patient in a bright treatment room"\r
              fetchPriority="high"\r
            />\r
          </div>\r
          <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__slot">\r
            <span>Next free visit</span>\r
            <strong>{firstFree || 'Tomorrow morning'}</strong>\r
            <a href="#dc-visit">\r
              Take it <span aria-hidden="true">→</span>\r
            </a>\r
          </figcaption>\r
        </figure>\r
      </header>\r
\r
      {/* ── Insurers ticker ────────────────────────────────── */}\r
      <section style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__ticker" aria-label="Insurance plans we bill directly">\r
        <p>We bill your plan directly</p>\r
        <div className="dental-template__ticker-track">\r
          <ul>\r
            {[...INSURERS, ...INSURERS].map((name, i) => (\r
              <li key={i} aria-hidden={i >= INSURERS.length ? true : undefined}>\r
                {name}\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* ── Treatment finder ───────────────────────────────── */}\r
      <section id="dc-treatments" className="dental-template__section dental-template__finder">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">01 · Treatments</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            What brings you <em>in?</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__finder-grid">\r
          <div className="dental-template__reasons" role="tablist" aria-label="Reasons for a visit" aria-orientation="vertical" data-reveal>\r
            {REASONS.map((r, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={r.key}\r
                type="button"\r
                role="tab"\r
                id={\`dc-reason-\${r.key}\`}\r
                aria-selected={reason === i}\r
                aria-controls="dc-reason-panel"\r
                tabIndex={reason === i ? 0 : -1}\r
                onClick={() => setReason(i)}\r
                onKeyDown={(e) => {\r
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;\r
                  e.preventDefault();\r
                  const next = (reason + (e.key === 'ArrowDown' ? 1 : -1) + REASONS.length) % REASONS.length;\r
                  setReason(next);\r
                  (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();\r
                }}\r
              >\r
                <span className="dental-template__reason-no">{String(i + 1).padStart(2, '0')}</span>\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__reason-label">{r.label}</span>\r
                <span className="dental-template__reason-arrow" aria-hidden="true">\r
                  →\r
                </span>\r
              </button>\r
            ))}\r
          </div>\r
          <article\r
            id="dc-reason-panel"\r
            className="dental-template__answer"\r
            role="tabpanel"\r
            aria-labelledby={\`dc-reason-\${picked.key}\`}\r
            data-reveal\r
          >\r
            <div className="dental-template__answer-photos">\r
              {REASONS.map((r, i) => (\r
                <img\r
                  key={r.key}\r
                  src={photo(r.photo, 1200, 900)}\r
                  srcSet={\`\${photo(r.photo, 800, 600)} 800w, \${photo(r.photo, 1200, 900)} 1200w, \${photo(r.photo, 1600, 1200)} 1600w\`}\r
                  sizes="(min-width: 900px) 50vw, 100vw"\r
                  alt={i === reason ? r.alt : ''}\r
                  data-on={i === reason ? '' : undefined}\r
                  loading="lazy"\r
                />\r
              ))}\r
            </div>\r
            <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__answer-body" key={picked.key}>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{picked.title}</h3>\r
              <p>{picked.text}</p>\r
              <dl>\r
                <div>\r
                  <dt>Time in the chair</dt>\r
                  <dd>{picked.time}</dd>\r
                </div>\r
                <div>\r
                  <dt>Price</dt>\r
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{picked.price}</dd>\r
                </div>\r
                <div>\r
                  <dt>With the plan</dt>\r
                  <dd>{picked.plan}</dd>\r
                </div>\r
              </dl>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="dental-template__button" onClick={bookThis}>\r
                Book this visit <span aria-hidden="true">→</span>\r
              </button>\r
            </div>\r
          </article>\r
        </div>\r
      </section>\r
\r
      {/* ── The studio (pinned photo) ─────────────────────── */}\r
      <section id="dc-studio" className="dental-template__section dental-template__studio">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">02 · The studio</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Built for calm, <em>down to the chairs.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__studio-grid">\r
          <div className="dental-template__studio-pin" aria-hidden="true">\r
            {COMFORTS.map((c, i) => (\r
              <img\r
                key={c.title}\r
                src={photo(c.photo, 1200, 1500)}\r
                srcSet={\`\${photo(c.photo, 800, 1000)} 800w, \${photo(c.photo, 1200, 1500)} 1200w\`}\r
                sizes="45vw"\r
                alt=""\r
                data-on={i === comfort ? '' : undefined}\r
                loading="lazy"\r
              />\r
            ))}\r
            <span className="dental-template__studio-count">\r
              {String(comfort + 1).padStart(2, '0')} / {String(COMFORTS.length).padStart(2, '0')}\r
            </span>\r
          </div>\r
          <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__comforts">\r
            {COMFORTS.map((c, i) => (\r
              <li key={c.title} data-comfort={i} data-on={i === comfort ? '' : undefined}>\r
                <img className="dental-template__comfort-photo" src={photo(c.photo, 900, 700)} alt={c.alt} loading="lazy" />\r
                <span className="dental-template__comfort-no">{String(i + 1).padStart(2, '0')}</span>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{c.title}</h3>\r
                <p>{c.text}</p>\r
              </li>\r
            ))}\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* ── Shade guide ───────────────────────────────────── */}\r
      <section className="dental-template__section dental-template__shade-wrap">\r
        <div className="dental-template__shade" data-reveal>\r
          <div className="dental-template__shade-copy">\r
            <p className="dental-template__kicker">03 · Whitening</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
              See your shade <em>before you start.</em>\r
            </h2>\r
            <p className="dental-template__shade-text">\r
              Pick the shade closest to your teeth today, then slide to see where our two-week home whitening usually takes it.\r
            </p>\r
            <fieldset className="dental-template__swatches">\r
              <legend>Your shade today</legend>\r
              <div>\r
                {SHADES.map((s, i) => (\r
                  <button\r
                    key={s.name}\r
                    type="button"\r
                    aria-pressed={start === i}\r
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-swatch': s.hex } as CSSProperties}\r
                    onClick={() => setStart(i)}\r
                  >\r
                    <span className="dental-template__sr">Shade </span>\r
                    {s.name}\r
                  </button>\r
                ))}\r
              </div>\r
            </fieldset>\r
            <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__range">\r
              <span>\r
                Days of whitening <output>{days}</output>\r
              </span>\r
              <input\r
                type="range"\r
                min={0}\r
                max={14}\r
                step={1}\r
                value={days}\r
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-fill': \`\${(days / 14) * 100}%\` } as CSSProperties}\r
                onChange={(e) => setDays(Number(e.target.value))}\r
              />\r
            </label>\r
          </div>\r
          <div className="dental-template__shade-view">\r
            <Teeth hex={SHADES[shade]!.hex} name={SHADES[shade]!.name} />\r
            <div className="dental-template__shade-result" aria-live="polite">\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__shade-names">\r
                <span>{SHADES[start]!.name}</span>\r
                <span aria-hidden="true">→</span>\r
                <strong>{SHADES[shade]!.name}</strong>\r
              </p>\r
              <p>\r
                {lighter > 0\r
                  ? \`\${lighter} \${lighter === 1 ? 'shade' : 'shades'} lighter after \${days} \${days === 1 ? 'day' : 'days'}.\`\r
                  : start === 0\r
                    ? 'Already the lightest shade on the guide.'\r
                    : 'Slide to start whitening.'}\r
              </p>\r
            </div>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* ── Numbers ────────────────────────────────────────── */}\r
      <section className="dental-template__facts" aria-label="The clinic in numbers">\r
        {FACTS.map((f, i) => (\r
          <div key={f.label} data-reveal style={{ '--dc-i': i } as CSSProperties}>\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__fact">\r
              <Count value={f.value} decimals={f.decimals} suffix={f.suffix} scrollContainer={scrollContainer} />\r
            </p>\r
            <p className="dental-template__fact-label">{f.label}</p>\r
          </div>\r
        ))}\r
      </section>\r
\r
      {/* ── Team ───────────────────────────────────────────── */}\r
      <section id="dc-team" className="dental-template__section">\r
        <div className="dental-template__head dental-template__head--split" data-reveal>\r
          <div>\r
            <p className="dental-template__kicker">04 · The team</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
              Four people, <em>one standard.</em>\r
            </h2>\r
          </div>\r
          <p className="dental-template__head-note">\r
            The same dentist at every visit, unless you would like to switch. No rotating locums, and no rushing.\r
          </p>\r
        </div>\r
        <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__team">\r
          {TEAM.map((t, i) => (\r
            <li key={t.name} data-reveal style={{ '--dc-i': i } as CSSProperties}>\r
              <figure>\r
                <div className="dental-template__portrait">\r
                  <img\r
                    src={photo(t.photo, 800, 1000)}\r
                    srcSet={\`\${photo(t.photo, 500, 625)} 500w, \${photo(t.photo, 800, 1000)} 800w\`}\r
                    sizes="(min-width: 900px) 25vw, 70vw"\r
                    alt={\`Portrait of \${t.name}\`}\r
                    loading="lazy"\r
                  />\r
                </div>\r
                <figcaption>\r
                  <strong>{t.name}</strong>\r
                  <span>{t.role}</span>\r
                  <em>Good with {t.good.toLowerCase()}</em>\r
                </figcaption>\r
              </figure>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      {/* ── Fees ───────────────────────────────────────────── */}\r
      <section id="dc-fees" className="dental-template__section dental-template__fees">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">05 · Fees</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Prices, <em>in writing.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__fees-grid">\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__fee-table" data-reveal>\r
            <div className="dental-template__toggle" role="group" aria-label="Show prices">\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={!plan} onClick={() => setPlan(false)}>\r
                Pay per visit\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={plan} onClick={() => setPlan(true)}>\r
                With the {PLAN.name}\r
              </button>\r
            </div>\r
            <ul>\r
              {FEES.map((f) => {\r
                const value = plan ? f.plan : f.price;\r
                return (\r
                  <li key={f.name}>\r
                    <span>{f.name}</span>\r
                    <span className="dental-template__fee-dots" aria-hidden="true" />\r
                    {plan && f.plan < f.price && <s>\${f.price.toLocaleString('en-US')}</s>}\r
                    <strong data-free={value === 0 ? '' : undefined}>\r
                      {value === 0 ? 'Included' : \`$\${value.toLocaleString('en-US')}\`}\r
                    </strong>\r
                  </li>\r
                );\r
              })}\r
            </ul>\r
            <p className="dental-template__fine">Prices in CAD. You get a written plan with every price before any treatment starts.</p>\r
          </div>\r
          <aside className="dental-template__plan" data-reveal>\r
            <p className="dental-template__plan-name">{PLAN.name}</p>\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__plan-price">\r
              <strong>\${PLAN.price}</strong>\r
              <span>a month</span>\r
            </p>\r
            <ul>\r
              {PLAN.items.map((item) => (\r
                <li key={item}>{item}</li>\r
              ))}\r
            </ul>\r
            <a href="#dc-visit" className="dental-template__plan-cta">\r
              Join at your first visit <span aria-hidden="true">→</span>\r
            </a>\r
          </aside>\r
        </div>\r
      </section>\r
\r
      {/* ── Reviews ────────────────────────────────────────── */}\r
      <section className="dental-template__section dental-template__reviews" aria-labelledby="dc-reviews-title">\r
        <div className="dental-template__score" data-reveal>\r
          <p className="dental-template__kicker">06 · Reviews</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="dc-reviews-title" className="dental-template__score-big">\r
            4.9\r
          </h2>\r
          <p className="dental-template__score-note">Average from 1,240 reviews on Google</p>\r
          <ul className="dental-template__bars">\r
            {STARS.map((s) => (\r
              <li key={s.stars}>\r
                <span>{s.stars} star</span>\r
                <span className="dental-template__bar">\r
                  <i style={{ '--dc-w': \`\${s.share}%\` } as CSSProperties} />\r
                </span>\r
                <span>{s.share}%</span>\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
        <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__quotes">\r
          {REVIEWS.map((r, i) => (\r
            <li key={r.name} data-reveal style={{ '--dc-i': i } as CSSProperties}>\r
              <blockquote>\r
                <p>“{r.text}”</p>\r
              </blockquote>\r
              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__who">\r
                {r.photo ? <img src={photo(r.photo, 120, 120)} alt="" loading="lazy" /> : <span aria-hidden="true">{r.name.slice(0, 1)}</span>}\r
                <p>\r
                  <strong>{r.name}</strong>\r
                  <br />\r
                  {r.meta}\r
                </p>\r
              </div>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      {/* ── Booking and visit ──────────────────────────────── */}\r
      <section id="dc-visit" ref={booking} className="dental-template__section dental-template__visit">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">07 · Book</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Pick a time. <em>We will do the rest.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__visit-grid">\r
          <div className="dental-template__book" data-reveal>\r
            {sent ? (\r
              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__done" role="status">\r
                <Mark />\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>You are booked in.</h3>\r
                <p>{sent}</p>\r
                <p className="dental-template__fine">We sent the details by text. Reply to it any time to move or cancel.</p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  className="dental-template__ghost"\r
                  onClick={() => {\r
                    setSent('');\r
                    setSlot('');\r
                  }}\r
                >\r
                  Book another visit\r
                </button>\r
              </div>\r
            ) : (\r
              <form onSubmit={send}>\r
                <label className="dental-template__field">\r
                  <span>What is it for?</span>\r
                  <select style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} value={visitReason} onChange={(e) => setVisitReason(e.target.value)}>\r
                    {REASONS.map((r) => (\r
                      <option style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} key={r.key} value={r.key}>\r
                        {r.title}\r
                      </option>\r
                    ))}\r
                  </select>\r
                </label>\r
                <fieldset style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__days">\r
                  <legend>Day</legend>\r
                  <div>\r
                    {calendar.length === 0\r
                      ? Array.from({ length: 7 }, (_, i) => <span key={i} className="dental-template__day-ghost" />)\r
                      : calendar.map((d) => (\r
                          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                            key={d.key}\r
                            type="button"\r
                            aria-pressed={activeDay?.key === d.key}\r
                            onClick={() => {\r
                              setDayKey(d.key);\r
                              setSlot('');\r
                            }}\r
                          >\r
                            <span>{d.offset < 2 ? dayName(d) : DAY_NAMES[d.weekday]!.slice(0, 3)}</span>\r
                            <strong>{d.date}</strong>\r
                            <span>{d.month}</span>\r
                          </button>\r
                        ))}\r
                  </div>\r
                </fieldset>\r
                <fieldset className="dental-template__times">\r
                  <legend>Time</legend>\r
                  <div>\r
                    {times.map((t) => (\r
                      <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        key={t.slot}\r
                        type="button"\r
                        disabled={t.taken}\r
                        aria-pressed={slot === t.slot}\r
                        onClick={() => setSlot(t.slot)}\r
                      >\r
                        {slotLabel(t.slot)}\r
                        {t.taken && <span className="dental-template__sr"> (taken)</span>}\r
                      </button>\r
                    ))}\r
                  </div>\r
                </fieldset>\r
                <div className="dental-template__pair">\r
                  <label className="dental-template__field">\r
                    <span>Name</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="name" autoComplete="name" required placeholder="Your full name" />\r
                  </label>\r
                  <label className="dental-template__field">\r
                    <span>Mobile</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="phone" type="tel" autoComplete="tel" required placeholder="For a reminder text" />\r
                  </label>\r
                </div>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="submit" className="dental-template__button dental-template__submit" disabled={!slot}>\r
                  {slot && activeDay ? \`Book \${dayName(activeDay)} at \${slotLabel(slot)}\` : 'Choose a time'}\r
                  <span aria-hidden="true">→</span>\r
                </button>\r
              </form>\r
            )}\r
          </div>\r
          <aside className="dental-template__info" data-reveal>\r
            <div className="dental-template__info-block">\r
              <p className="dental-template__info-label">Find us</p>\r
              <p>\r
                {STREET}\r
                <br />\r
                {CITY}\r
              </p>\r
              <p className="dental-template__fine">Free parking behind the building. The 239 bus stops at the door.</p>\r
            </div>\r
            <div className="dental-template__info-block">\r
              <p className="dental-template__info-label">\r
                Hours\r
                {clinic.known && (\r
                  <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>\r
                    <i aria-hidden="true" />\r
                    {clinic.open ? 'Open now' : 'Closed now'}\r
                  </span>\r
                )}\r
              </p>\r
              <ul className="dental-template__hours">\r
                {[1, 2, 3, 4, 5, 6, 0].map((d) => {\r
                  const h = HOURS[d];\r
                  return (\r
                    <li key={d} data-today={clinic.weekday === d ? '' : undefined}>\r
                      <span>{DAY_NAMES[d]}</span>\r
                      <span>{h ? \`\${clock(h[0])} to \${clock(h[1])}\` : 'Closed'}</span>\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
            </div>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href={TEL} className="dental-template__emergency">\r
              <span>Toothache or a broken tooth?</span>\r
              <strong>{PHONE}</strong>\r
              <span>Call before 11 for a same-day visit</span>\r
            </a>\r
          </aside>\r
        </div>\r
      </section>\r
\r
      {/* ── Questions ──────────────────────────────────────── */}\r
      <section className="dental-template__section dental-template__faq">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">08 · Questions</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Good to <em>know.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__faq-list" data-reveal>\r
          {FAQ.map((f, i) => (\r
            <details key={f.q} open={i === 0}>\r
              <summary>\r
                {f.q}\r
                <span aria-hidden="true" />\r
              </summary>\r
              <p>{f.a}</p>\r
            </details>\r
          ))}\r
        </div>\r
      </section>\r
\r
      {/* ── Footer ─────────────────────────────────────────── */}\r
      <footer className="dental-template__footer">\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__cta" data-reveal>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>\r
            Your smile, <em>looked after.</em>\r
          </h2>\r
          <a href="#dc-visit" className="dental-template__button dental-template__button--big">\r
            Book a visit <span aria-hidden="true">→</span>\r
          </a>\r
        </div>\r
        <div className="dental-template__footer-cols">\r
          <div>\r
            <p className="dental-template__info-label">Visit</p>\r
            <p>\r
              {STREET}\r
              <br />\r
              {CITY}\r
            </p>\r
          </div>\r
          <div>\r
            <p className="dental-template__info-label">Talk to us</p>\r
            <p>\r
              <a href={TEL}>{PHONE}</a>\r
              <br />\r
              <a href="mailto:hello@example.com">hello@example.com</a>\r
            </p>\r
          </div>\r
          <div>\r
            <p className="dental-template__info-label">Explore</p>\r
            <ul>\r
              {NAV.map((n) => (\r
                <li key={n.href}>\r
                  <a href={n.href}>{n.label}</a>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
          <div>\r
            <p className="dental-template__info-label">Follow</p>\r
            <ul>\r
              <li>\r
                <a href="#dc-top">Instagram</a>\r
              </li>\r
              <li>\r
                <a href="#dc-top">Google reviews</a>\r
              </li>\r
            </ul>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div className="dental-template__legal">\r
          <span>© {brand} Dental Studio. Prices in CAD.</span>\r
          <a href="#dc-top">\r
            Back to top <span aria-hidden="true">↑</span>\r
          </a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};