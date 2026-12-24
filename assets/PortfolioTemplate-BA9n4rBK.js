var e=`import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import './PortfolioTemplate.css';

/**
 * PortfolioTemplate — a whole personal site for an independent designer and
 * developer, with sections made only for it: a navbar with an "available"
 * light and your local time, a hero where your name fills the width and a
 * lens drifts over it to show your portrait through the letters, three case
 * studies that stack up as you scroll, a work index whose photo follows the
 * cursor, an about block with a desk photo you can explore, services with a
 * process line that fills as you scroll, a draggable lab of experiments,
 * kind words, awards and writing, a contact block that copies your email and
 * shows your open months, and a footer with your name across the full width.
 * Change the words and photos right here. Dark or light theme, one accent
 * colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Bricolage Grotesque and IBM Plex Mono from Google Fonts (set
 * fonts={false} to load your own).
 */
export interface PortfolioTemplateProps {
  /** Your name, used in the navbar, the hero and the footer. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** The links in the footer. Point each one at your own profile. */
  socials?: { label: string; href: string }[];
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** Hide decorative background gradients with 'none'. */
  decoration?: 'default' | 'none';
  /** One accent colour for highlights, the lens ring and the status light. */
  accent?: string;
  /** Load Bricolage Grotesque and IBM Plex Mono from Google Fonts. */
  fonts?: boolean;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /**
   * Called for every form on the page with the form's name and its values. Return a promise to wait for your server and
   * throw to show an error. Without it the page says that nothing was sent.
   */
  onSubmit?: (form: string, values: Record<string, string>) => void | Promise<void>;
  className?: string;
}

const PHOTO = {
  portrait: '1772758058699-5b3f1abc384d',
  desk: '1744686909434-fd158fca1c35',
  lisbon: '1665091982331-e66db14feae6',
  harbor: '1628527304948-06157ee3c8a6',
  fieldnote: '1773332611514-238856b76198',
  kiln: '1796599494085-45108208b36d',
  orbit: '1777047023436-35b85bc0412f',
  atlas: '1617695744007-68ef55752789',
  vale: '1577997352779-c4db787d35c6',
  lumen: '1650943574955-ac02c65cfc71',
  nimbus: '1676731820551-4b2988ae4e29',
  softBody: '1653481351422-91ceed9c94bd',
  glass: '1679669693872-12d991fc9d93',
  pastel: '1618005198919-d3d4b5a92ead',
  prism: '1617791160505-6f00504e3519',
  cubes: '1622737133809-d95047b9e673',
  bloom: '1757167301187-5777536c564c',
  marta: '1580489944761-15a19d654956',
  tom: '1651684215020-f7a5b6610f23',
  sam: '1611695434369-a8f5d76ceb7b',
};

const WIDTHS = [480, 800, 1200, 1800, 2400];

/** One Unsplash photo at a given width (and an optional height for a fixed crop). */
function photo(id: string, w: number, h?: number) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}
function srcSet(id: string, max = 2400) {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => \`\${photo(id, w)} \${w}w\`)
    .join(', ');
}

const ZONE = 'Europe/Lisbon';
const CITY = 'Lisbon';

const NAV = [
  { href: '#pf-work', label: 'Work' },
  { href: '#pf-about', label: 'About' },
  { href: '#pf-services', label: 'Services' },
  { href: '#pf-lab', label: 'Lab' },
  { href: '#pf-contact', label: 'Contact' },
];

const WORDS = ['calm', 'fast', 'honest', 'useful'];

const CLIENTS = ['Harbor', 'Fieldnote', 'Kiln Studio', 'Orbit Labs', 'Atlas Type', 'Quinta do Vale', 'Nimbus'];

const CASES = [
  {
    name: 'Harbor',
    title: 'A bank built for corner shops.',
    kind: 'Web and mobile banking',
    year: '2025',
    role: 'Lead product designer',
    text: 'Shop owners open an account on their phone between customers. I led the product design and built a system of 120 parts that 60 engineers now ship with.',
    stats: [
      { value: '3 min', label: 'to open an account' },
      { value: '+41%', label: 'card payments in six months' },
      { value: '120', label: 'parts in the design system' },
    ],
    image: PHOTO.harbor,
    tags: ['Product design', 'Design system', 'Research'],
  },
  {
    name: 'Fieldnote',
    title: 'Notes that think like a researcher.',
    kind: 'iOS app',
    year: '2026',
    role: 'Design and build',
    text: 'A calm notes app for people who interview for a living. Tags write themselves, quotes link to the moment they were said, and nothing pings you.',
    stats: [
      { value: '40k', label: 'people use it every week' },
      { value: '4.8', label: 'stars on the App Store' },
      { value: '14 wk', label: 'from first sketch to launch' },
    ],
    image: PHOTO.fieldnote,
    tags: ['iOS', 'React Native', 'Brand'],
  },
  {
    name: 'Kiln Studio',
    title: 'A shop that sells out every drop.',
    kind: 'E-commerce',
    year: '2025',
    role: 'Design and front-end',
    text: 'A small ceramics studio with a long waiting list. The new shop loads in a blink on a phone, queues buyers fairly and tells the story behind every glaze.',
    stats: [
      { value: '52 min', label: 'to sell out the spring drop' },
      { value: '1.2 s', label: 'to load on a 4G phone' },
      { value: '+63%', label: 'more buyers come back' },
    ],
    image: PHOTO.kiln,
    tags: ['Shopify', 'Art direction', 'Motion'],
  },
];

type Group = 'Product' | 'Web' | 'Brand';
const MORE: { name: string; kind: string; role: string; year: string; group: Group; image: string; text: string }[] = [
  { name: 'Orbit Labs', kind: 'Mission dashboard', role: 'Front-end lead', year: '2024', group: 'Product', image: PHOTO.orbit, text: 'Live telemetry for a satellite start-up. Thousands of points a second, smooth on any laptop.' },
  { name: 'Atlas Type', kind: 'Type foundry site', role: 'Design and build', year: '2024', group: 'Web', image: PHOTO.atlas, text: 'A shop where you test every typeface with your own words before you buy a licence.' },
  { name: 'Quinta do Vale', kind: 'Wine brand and shop', role: 'Brand and web', year: '2023', group: 'Brand', image: PHOTO.vale, text: 'A new name, labels and a small online cellar for a family vineyard in the Douro valley.' },
  { name: 'Lumen', kind: '3D product launch', role: 'Motion and build', year: '2023', group: 'Web', image: PHOTO.lumen, text: 'A launch page where the lamp builds itself as you scroll. Featured on three design galleries.' },
  { name: 'Nimbus Docs', kind: 'Design system docs', role: 'Product design', year: '2022', group: 'Product', image: PHOTO.nimbus, text: 'Docs that show every component live, with the code next to it and a playground for each.' },
];
const GROUPS: ('All' | Group)[] = ['All', 'Product', 'Web', 'Brand'];

const FACTS = [
  { label: 'Years in the craft', value: '8' },
  { label: 'Products shipped', value: '40+' },
  { label: 'Languages', value: 'EN · PT · ES' },
];

const NOW = [
  { label: 'Designing', value: 'a savings feature for Harbor' },
  { label: 'Reading', value: 'The Shape of Design by Frank Chimero' },
  { label: 'Learning', value: 'Ceramics, badly, on Thursdays' },
];

const DESK = [
  { x: 52, y: 70, title: 'The tablet', text: 'Every icon and flow starts as a scribble here, not in Figma.' },
  { x: 20, y: 30, title: 'Sketchbooks', text: 'One per project. Clients get a scan of it at the end.' },
  { x: 86, y: 22, title: 'Reference shelf', text: 'Old type specimens and design annuals from Lisbon flea markets.' },
];

const SERVICES = [
  {
    name: 'Product design',
    kind: 'Product design',
    text: 'From a messy idea to tested screens your engineers can build.',
    from: 'From €9k',
    time: '4 to 8 weeks',
    items: ['Research and interviews', 'Flows and wireframes', 'High-fidelity screens', 'Clickable prototype'],
  },
  {
    name: 'Design systems',
    kind: 'Design system',
    text: 'One set of parts, in Figma and in code, so every screen feels like one product.',
    from: 'From €14k',
    time: '6 to 10 weeks',
    items: ['Audit of what you have', 'Tokens and components', 'Figma library', 'React package and docs'],
  },
  {
    name: 'Websites',
    kind: 'Website',
    text: 'Fast, accessible sites with motion that helps the story, built in React.',
    from: 'From €7k',
    time: '3 to 6 weeks',
    items: ['Art direction', 'Help with the words', 'Design and build', 'A CMS you can edit'],
  },
];

const STEPS = [
  { week: 'Week 1', name: 'Listen', text: 'Calls with your team and your customers. I write down what we heard.' },
  { week: 'Week 2', name: 'Sketch', text: 'Rough ideas on paper, then the two best ones as simple screens.' },
  { week: 'Week 3+', name: 'Design', text: 'Real screens, tested with real people every Friday.' },
  { week: 'Launch', name: 'Ship', text: 'I build it, or sit with your engineers until it ships.' },
];

const TOOLS = ['Figma', 'React', 'TypeScript', 'Next.js', 'Framer', 'Three.js', 'Rive', 'Shopify'];

const LAB = [
  { name: 'Soft Body', tool: 'Three.js', year: '2026', image: PHOTO.softBody },
  { name: 'Glass Fold', tool: 'Blender', year: '2026', image: PHOTO.glass },
  { name: 'Pastel Orbit', tool: 'WebGL', year: '2025', image: PHOTO.pastel },
  { name: 'Prism Ribbon', tool: 'Houdini', year: '2025', image: PHOTO.prism },
  { name: 'Lantern Cubes', tool: 'Three.js', year: '2024', image: PHOTO.cubes },
  { name: 'Bloom', tool: 'Shaders', year: '2024', image: PHOTO.bloom },
];

const QUOTES = [
  {
    text: 'Ada found the one problem our customers kept talking about and made it disappear. Our support tickets halved in a month.',
    name: 'Sam Okafor',
    role: 'Head of Product, Harbor',
    image: PHOTO.sam,
  },
  {
    text: 'We sold out in under an hour and the site did not even blink. It finally feels like the pots we make.',
    name: 'Marta Silva',
    role: 'Founder, Kiln Studio',
    image: PHOTO.marta,
  },
  {
    text: 'Rare to find someone who designs this well and also writes the front-end. Our engineers still copy those components.',
    name: 'Tom Becker',
    role: 'CTO, Orbit Labs',
    image: PHOTO.tom,
  },
];

const AWARDS = [
  { name: 'Awwwards', what: 'Site of the Day, Kiln Studio', year: '2025' },
  { name: 'Apple Design Awards', what: 'Finalist, Fieldnote', year: '2026' },
  { name: 'Figma Community', what: 'Top 10 file of the year', year: '2024' },
  { name: 'CSS Design Awards', what: 'Website of the Day, Lumen', year: '2023' },
];

const WRITING = [
  { title: 'A design system in one week', date: 'Nov 2026', read: '9 min' },
  { title: 'Making a React site feel instant', date: 'Oct 2026', read: '6 min' },
  { title: 'How I price a project', date: 'Sep 2026', read: '5 min' },
  { title: 'Notes on calm interfaces', date: 'Aug 2026', read: '7 min' },
];

const KINDS = ['Product design', 'Design system', 'Website', 'Not sure yet'];
const BUDGETS = ['€5k to 10k', '€10k to 25k', '€25k+'];

/** Room in each of the next six months, starting with this one. */
const ROOM = ['Booked', 'Booked', '1 spot', '2 spots', 'Open', 'Open'];

const SOCIAL = [
  { label: 'Dribbble', href: 'https://dribbble.com/' },
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Behance', href: 'https://www.behance.net/' },
];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=IBM+Plex+Mono:wght@400;500&display=swap';

function useFonts(on: boolean) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

/** Dark or light text for a background colour, whichever reads better. */
function textOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  // Pick whichever of ink or white reads better on the accent.
  return (l + 0.05) / 0.057 > 1.05 / (l + 0.05) ? '#141218' : '#ffffff';
}

/** The time where you live, read after the page loads so server and browser agree. */
function useLocalTime() {
  const [now, setNow] = useState<{ time: string; hour: number } | null>(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
      const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
      setNow({ time: \`\${String(hour).padStart(2, '0')}:\${minute}\`, hour });
    };
    read();
    const t = window.setInterval(read, 15000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

/** The next six months, starting with this one, read after the page loads. */
function useMonths() {
  const [months, setMonths] = useState<string[]>([]);
  useEffect(() => {
    const d = new Date();
    d.setDate(1);
    const list: string[] = [];
    for (let i = 0; i < 6; i++) {
      list.push(d.toLocaleString('en-US', { month: 'short' }) + (i === 0 || d.getMonth() === 0 ? \` \${d.getFullYear()}\` : ''));
      d.setMonth(d.getMonth() + 1);
    }
    const id = requestAnimationFrame(() => setMonths(list));
    return () => cancelAnimationFrame(id);
  }, []);
  return months;
}

/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */
function useReveal(root: RefObject<HTMLElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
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
      { root: scrollContainer?.current ?? null, threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/**
 * Once per frame while scrolling: writes --pf-p on every [data-scroll]
 * element (0 when its top meets the bottom of the view, 1 when its bottom
 * leaves the top), writes --pf-cover on every [data-stack] card (how far the
 * next card has slid over it), and reports whether the page has scrolled.
 */
function useScrollEffects(
  root: RefObject<HTMLElement | null>,
  scrollContainer: RefObject<HTMLElement | null> | undefined,
  onScrolled: (scrolled: boolean) => void,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-stack]'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--pf-p', '1');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--pf-p', Math.min(1, Math.max(0, p)).toFixed(4));
      });
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next || still.matches) {
          card.style.setProperty('--pf-cover', '0');
          return;
        }
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const cover = 1 - (b.top - a.top) / Math.max(1, a.height);
        card.style.setProperty('--pf-cover', Math.min(1, Math.max(0, cover)).toFixed(4));
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [root, scrollContainer, onScrolled]);
}

/** Sets --pf-name-size on the box so the line inside fills its width exactly. */
function useFitText(box: RefObject<HTMLElement | null>, line: RefObject<HTMLElement | null>, text: string) {
  useLayoutEffect(() => {
    const el = box.current;
    const m = line.current;
    if (!el || !m) return;
    const fit = () => {
      const size = parseFloat(getComputedStyle(m).fontSize);
      const w = m.scrollWidth;
      const room = el.clientWidth;
      if (size && w && room) el.style.setProperty('--pf-name-size', \`\${((size * room) / w).toFixed(2)}px\`);
    };
    fit();
    // Fit again once the web font arrives (it is narrower than the fallback), and when either box resizes.
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener?.('loadingdone', fit);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    ro?.observe(el);
    ro?.observe(m);
    return () => {
      ro?.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', fit);
    };
  }, [box, line, text]);
}

/** Your name in big letters, filling the row. Letters rise one after another. */
function Name({ text, as = 'p', className }: { text: string; as?: 'h1' | 'p'; className: string }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLHeadingElement>(null);
  useFitText(box, line, text);
  const Tag = as;
  return (
    <div ref={box} className={className}>
      <Tag ref={line} className="portfolio-template__name-line" aria-label={text}>
        {Array.from(text).map((ch, i) => (
          <span key={i} aria-hidden="true" style={{ '--i': i } as CSSProperties}>
            {ch === ' ' ? '\\u00a0' : ch}
          </span>
        ))}
      </Tag>
    </div>
  );
}

function initials(name: string) {
  const letters = name
    .split(/\\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');
  return letters || 'AR';
}

const Arrow = ({ d = 'M3 13 13 3M5 3h8v8' }: { d?: string }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form: HTMLFormElement | null) {
  const values: Record<string, string> = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key = el.name || (el.type === 'email' ? 'email' : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

/**
 * While the phone menu is open Tab stays in it and on its button, Escape closes it and goes back to the button,
 * and the page behind it does not scroll.
 */
function useMenuTrap(root: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  const end = useRef(close);
  useEffect(() => {
    end.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const button = root.current?.querySelector<HTMLElement>('[data-menu-button]');
    const panel = document.getElementById(button?.getAttribute('aria-controls') ?? '');
    if (!button || !panel || !button.getClientRects().length) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        end.current();
        button.focus();
      }
      if (e.key !== 'Tab') return;
      const stops = [button, ...panel.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input')].filter((el) => el.getClientRects().length);
      const at = stops.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    // A link closes the menu, so focus goes on to the section it leads to.
    const follow = (e: globalThis.MouseEvent) => {
      const link = (e.target as Element).closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href')!.slice(1));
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

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function PortfolioTemplate({
  brand = 'Ada Reyes',
  email = '',
  socials = SOCIAL,
  theme = 'light',
  decoration = 'default',
  accent = '#AA97F6',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: PortfolioTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`hello@\${handle}.example\`;
  const [held, setHeld] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name: string, form: HTMLFormElement | null, chosen: Record<string, string>, done: () => void) => {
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
      const answer = place?.querySelector<HTMLElement>('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight) answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const hero = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLDivElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [word, setWord] = useState(0);
  const [group, setGroup] = useState<'All' | Group>('All');
  const [hovered, setHovered] = useState(-1);
  const [open, setOpen] = useState(-1);
  const [pin, setPin] = useState(0);
  const [railP, setRailP] = useState(0);
  const [quote, setQuote] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [kind, setKind] = useState(KINDS[0]);
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [sent, setSent] = useState('');
  const now = useLocalTime();
  const months = useMonths();
  const first = brand.trim().split(/\\s+/)[0] || 'Ada';
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollEffects(root, scrollContainer, setScrolled);


  // The highlighted word in the hero changes every few seconds.
  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2600);
    return () => window.clearInterval(t);
  }, [held]);

  // Kind words move on by themselves unless you point at them.
  useEffect(() => {
    if (paused || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setQuote((q) => (q + 1) % QUOTES.length), 7000);
    return () => window.clearTimeout(t);
  }, [quote, paused, held]);

  // The lens over the name follows the mouse; with no mouse over it, it drifts by itself.
  useEffect(() => {
    const box = hero.current;
    const glass = lens.current;
    if (!box || !glass) return;
    let raf = 0;
    let inside = false;
    let x = 0.66;
    let y = 0.5;
    let tx = x;
    let ty = y;
    const begin = performance.now();
    const set = () => {
      glass.style.setProperty('--pf-lx', \`\${(x * 100).toFixed(2)}%\`);
      glass.style.setProperty('--pf-ly', \`\${(y * 100).toFixed(2)}%\`);
    };
    const tick = (t: number) => {
      if (!inside) {
        const s = (t - begin) / 1000;
        tx = 0.5 + Math.sin(s * 0.38 + 0.4) * 0.38;
        ty = 0.5 + Math.sin(s * 0.67 + 1) * 0.12;
      }
      x += (tx - x) * 0.1;
      y += (ty - y) * 0.1;
      set();
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = box.getBoundingClientRect();
      inside = true;
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      glass.setAttribute('data-near', '');
    };
    const leave = () => {
      inside = false;
      glass.removeAttribute('data-near');
    };
    set();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    raf = requestAnimationFrame(tick);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerleave', leave);
    };
  }, []);

  // In the work index, a photo follows the cursor (mouse only).
  const followMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const box = index.current;
    const card = follow.current;
    if (!box || !card || e.pointerType !== 'mouse') return;
    const r = box.getBoundingClientRect();
    card.style.setProperty('--pf-fx', \`\${e.clientX - r.left}px\`);
    card.style.setProperty('--pf-fy', \`\${e.clientY - r.top}px\`);
  }, []);

  // The lab rail can be dragged with a mouse; touch scrolls it natively.
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = 0;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setRailP(max > 0 ? el.scrollLeft / max : 1);
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true;
      moved = 0;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setAttribute('data-dragging', '');
    };
    const drag = (e: PointerEvent) => {
      if (!down) return;
      moved = Math.abs(e.clientX - startX);
      el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const release = () => {
      down = false;
      el.removeAttribute('data-dragging');
    };
    const click = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    el.addEventListener('pointerdown', press);
    window.addEventListener('pointermove', drag);
    window.addEventListener('pointerup', release);
    window.addEventListener('resize', onScroll);
    el.addEventListener('click', click, true);
    return () => {
      el.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', press);
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('resize', onScroll);
      el.removeEventListener('click', click, true);
    };
  }, []);

  const nudgeRail = (dir: number) => {
    const el = rail.current;
    if (!el) return;
    const item = el.querySelector<HTMLElement>('li');
    el.scrollBy({ left: dir * ((item?.offsetWidth ?? 320) + 16), behavior: 'smooth' });
  };

  const copyEmail = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(EMAIL).then(done, done);
    else done();
  };

  const askAbout = (k: string) => {
    setKind(k);
    setSent('');
    root.current?.querySelector('#pf-contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const who = String(data.get('name') || '').trim().split(/\\s+/)[0];
    const form = e.currentTarget;
    void deliver('brief', form, { kind: kind ?? '', budget: budget ?? '' }, () => {
      setSent(\`Thanks\${who ? \`, \${who}\` : ''}. I read every note myself and reply within two working days.\`);
      form.reset();
    });
  };

  const freeAt = ROOM.findIndex((r) => r !== 'Booked');
  const nextFree = months[freeAt] ?? '';
  const shown = MORE.filter((m) => group === 'All' || m.group === group);
  const style = {
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
    '--pf-accent': \`var(--cg-accent, \${accent})\`,
    '--pf-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
  } as CSSProperties;

  return (
    <div ref={root} className={\`portfolio-template \${className}\`} data-theme={theme} style={style}>
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav
        className="portfolio-template__nav"
        data-scrolled={scrolled ? '' : undefined}
        data-open={menu ? '' : undefined}
        aria-label="Main"
      >
        <a href="#pf-top" className="portfolio-template__brand" onClick={() => setMenu(false)}>
          <span className="portfolio-template__monogram" aria-hidden="true">
            {initials(brand)}
          </span>
          <span>{brand}</span>
        </a>
        <ul className="portfolio-template__nav-links">
          {NAV.map((n, i) => (
            <li key={n.href}>
              <a href={n.href}>
                <small>{String(i + 1).padStart(2, '0')}</small>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="portfolio-template__nav-end">
          <span className="portfolio-template__clock">
            {CITY} <b>{now ? now.time : '--:--'}</b>
          </span>
          <a href="#pf-contact" className="portfolio-template__status">
            <i aria-hidden="true" />
            {nextFree ? \`Free from \${nextFree.split(' ')[0]}\` : 'Available'}
          </a>
          <button
            type="button"
            className="portfolio-template__burger"
            data-menu-button="" aria-expanded={menu}
            aria-controls="pf-sheet"
            onClick={() => setMenu((m) => !m)}
          >
            <span aria-hidden="true" />
            <span className="portfolio-template__sr">{menu ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </nav>
      <div id="pf-sheet" className="portfolio-template__sheet" data-open={menu ? '' : undefined} hidden={!menu}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.href} style={{ '--i': i } as CSSProperties}>
              <a href={n.href} onClick={() => setMenu(false)}>
                <small>{String(i + 1).padStart(2, '0')}</small>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="portfolio-template__sheet-mail" onClick={copyEmail}>
          {copied ? 'Email copied' : EMAIL}
        </button>
      </div>

      {/* ── Hero ───────────────────────────────────────────── */}
      <header id="pf-top" className="portfolio-template__hero">
        <div className="portfolio-template__hero-meta">
          <span>Portfolio 2019 to 2026</span>
          <span>Independent designer and developer</span>
          <span>38.72° N, 9.14° W</span>
        </div>
        <div ref={hero} className="portfolio-template__stage">
          <Name text={brand} as="h1" className="portfolio-template__name" />
          <div ref={lens} className="portfolio-template__lens" aria-hidden="true">
            <img
              src={photo(PHOTO.portrait, 640, 640)}
              srcSet={\`\${photo(PHOTO.portrait, 640, 640)} 640w, \${photo(PHOTO.portrait, 1000, 1000)} 1000w\`}
              sizes="(max-width: 900px) 320px, 560px"
              alt=""
              loading="eager"
              decoding="async"
            />
            <Name text={brand} className="portfolio-template__name portfolio-template__name--lens" />
          </div>
        </div>
        <div className="portfolio-template__hero-foot">
          <p className="portfolio-template__intro">
            I design and build{' '}
            <span className="portfolio-template__word">
              {WORDS.map((w, i) => (
                <span key={w} data-on={i === word ? '' : undefined} aria-hidden={i !== word}>
                  {w}
                </span>
              ))}
            </span>{' '}
            products for teams who care about the small things.{' '}
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ verticalAlign: 'middle', width: 28, height: 28 }} />
          </p>
          <aside className="portfolio-template__now-card">
            <img src={photo(PHOTO.portrait, 160, 160)} alt={\`\${brand}, portrait\`} loading="eager" />
            <div>
              <small>Now</small>
              <p>Designing a savings feature for Harbor. Booking new work{nextFree ? \` from \${nextFree}\` : ' soon'}.</p>
            </div>
          </aside>
          <div className="portfolio-template__hero-actions">
            <a href="#pf-work" className="portfolio-template__button">
              See selected work
              <Arrow d="M8 2v12M3 9l5 5 5-5" />
            </a>
            <button type="button" className="portfolio-template__button portfolio-template__button--ghost" onClick={copyEmail}>
              {copied ? 'Copied to clipboard' : 'Copy email'}
            </button>
          </div>
        </div>
        <div className="portfolio-template__clients">
          <span>Trusted by</span>
          <ul>
            {CLIENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </header>

      {/* ── Case studies (stacking) ────────────────────────── */}
      <section id="pf-work" className="portfolio-template__cases" aria-labelledby="pf-cases-title">
        <div className="portfolio-template__head" data-reveal>
          <small>(01) Selected work</small>
          <h2 id="pf-cases-title">
            Three projects I would <em>happily</em> do again.
          </h2>
        </div>
        <ol className="portfolio-template__stack">
          {CASES.map((c, i) => (
            <li key={c.name} className="portfolio-template__case" data-stack style={{ '--i': i } as CSSProperties}>
              <article>
                <div className="portfolio-template__case-text">
                  <div className="portfolio-template__case-top">
                    <span>{String(i + 1).padStart(2, '0')} / 03</span>
                    <span>{c.kind}</span>
                    <span>{c.year}</span>
                  </div>
                  <h3>
                    <small>{c.name}</small>
                    {c.title}
                  </h3>
                  <p>{c.text}</p>
                  <dl className="portfolio-template__stats">
                    {c.stats.map((s) => (
                      <div key={s.label}>
                        <dt>{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="portfolio-template__case-foot">
                    <ul className="portfolio-template__tags">
                      {c.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <a href="#pf-work" className="portfolio-template__link">
                      Read the case study
                      <Arrow />
                    </a>
                  </div>
                </div>
                <figure className="portfolio-template__case-photo">
                  <img
                    src={photo(c.image, 1400)}
                    srcSet={srcSet(c.image, 1800)}
                    sizes="(max-width: 900px) 100vw, 55vw"
                    alt={\`\${c.name}, \${c.kind.toLowerCase()}\`}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{c.role}</figcaption>
                </figure>
              </article>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Work index (cursor photo) ──────────────────────── */}
      <section className="portfolio-template__index" aria-labelledby="pf-index-title">
        <div className="portfolio-template__index-head" data-reveal>
          <h2 id="pf-index-title">
            More work <sup>{String(shown.length).padStart(2, '0')}</sup>
          </h2>
          <div className="portfolio-template__filters" role="group" aria-label="Filter projects">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => {
                  setGroup(g);
                  setOpen(-1);
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div ref={index} className="portfolio-template__rows" onPointerMove={followMove} onPointerLeave={() => setHovered(-1)}>
          <div ref={follow} className="portfolio-template__follow" data-on={hovered >= 0 && open < 0 ? '' : undefined} aria-hidden="true">
            {MORE.map((m, i) => (
              <img key={m.name} src={photo(m.image, 720, 540)} alt="" data-on={hovered === i ? '' : undefined} loading="lazy" />
            ))}
          </div>
          <ul>
            {MORE.map((m, i) =>
              shown.includes(m) ? (
                <li key={m.name} className="portfolio-template__row" data-open={open === i ? '' : undefined}>
                  <button
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={\`pf-row-\${i}\`}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}
                    onClick={() => setOpen((o) => (o === i ? -1 : i))}
                  >
                    <span className="portfolio-template__row-year">{m.year}</span>
                    <span className="portfolio-template__row-name">{m.name}</span>
                    <span className="portfolio-template__row-kind">{m.kind}</span>
                    <span className="portfolio-template__row-role">{m.role}</span>
                    <img className="portfolio-template__row-thumb" src={photo(m.image, 240, 180)} alt="" loading="lazy" />
                    <span className="portfolio-template__row-plus" aria-hidden="true" />
                  </button>
                  <div id={\`pf-row-\${i}\`} className="portfolio-template__row-body" role="region" aria-label={m.name}>
                    <div>
                      <img src={photo(m.image, 900, 560)} alt={\`\${m.name}, \${m.kind.toLowerCase()}\`} loading="lazy" />
                      <div>
                        <p>{m.text}</p>
                        <a href="#pf-work" className="portfolio-template__link" tabIndex={open === i ? 0 : -1}>
                          Visit project
                          <Arrow />
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </section>

      {/* ── About (desk with pins) ─────────────────────────── */}
      <section id="pf-about" className="portfolio-template__about" aria-labelledby="pf-about-title">
        <figure className="portfolio-template__desk" data-reveal>
          <img
            src={photo(PHOTO.desk, 1400)}
            srcSet={srcSet(PHOTO.desk, 1800)}
            sizes="(max-width: 900px) 100vw, 50vw"
            alt={\`\${first} at the desk in the studio\`}
            loading="lazy"
            decoding="async"
          />
          {DESK.map((d, i) => (
            <button
              key={d.title}
              type="button"
              className="portfolio-template__pin"
              style={{ left: \`\${d.x}%\`, top: \`\${d.y}%\` }}
              aria-pressed={pin === i}
              aria-label={d.title}
              onClick={() => setPin(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setPin(i)}
            >
              {i + 1}
            </button>
          ))}
          <figcaption aria-live="polite">
            <b>
              {pin + 1}. {DESK[pin]!.title}
            </b>
            {DESK[pin]!.text}
          </figcaption>
        </figure>
        <div className="portfolio-template__about-text">
          <small data-reveal>(02) About</small>
          <h2 id="pf-about-title" data-reveal>
            Hi, I’m {first}. I turn complicated products into ones that feel <em>obvious</em>.
          </h2>
          <p data-reveal>
            For eight years I have worked between design and code, first in studios, now on my own from a small room above a
            bakery in {CITY}. I take on four projects a year, so each one gets my full attention from the first call to the
            last line of CSS.
          </p>
          <dl className="portfolio-template__facts" data-reveal>
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
            <div>
              <dt>Time in {CITY}</dt>
              <dd>{now ? now.time : '--:--'}</dd>
            </div>
          </dl>
          <ul className="portfolio-template__now" data-reveal>
            {NOW.map((n) => (
              <li key={n.label}>
                <span>{n.label}</span>
                {n.value}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Services + process ─────────────────────────────── */}
      <section id="pf-services" className="portfolio-template__services" aria-labelledby="pf-services-title">
        <div className="portfolio-template__head" data-reveal>
          <small>(03) Services</small>
          <h2 id="pf-services-title">
            Three ways I can <em>help</em>.
          </h2>
        </div>
        <ul className="portfolio-template__offers">
          {SERVICES.map((s, i) => (
            <li key={s.name} data-reveal style={{ '--i': i } as CSSProperties}>
              <span className="portfolio-template__offer-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <div className="portfolio-template__offer-foot">
                <span>
                  <b>{s.from}</b>
                  {s.time}
                </span>
                <button type="button" onClick={() => askAbout(s.kind)}>
                  Ask about this
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="portfolio-template__process" data-scroll>
          <h3 data-reveal>How a project goes</h3>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.name} style={{ '--i': i } as CSSProperties}>
                <small>{s.week}</small>
                <b>{s.name}</b>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <ul className="portfolio-template__tools" aria-label="Tools I use" data-reveal>
            {TOOLS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Lab (drag rail) ────────────────────────────────── */}
      <section id="pf-lab" className="portfolio-template__lab" aria-labelledby="pf-lab-title">
        <div className="portfolio-template__lab-head" data-reveal>
          <div>
            <small>(04) Lab</small>
            <h2 id="pf-lab-title">
              Things I make on <em>Sundays</em>.
            </h2>
          </div>
          <div className="portfolio-template__lab-nav">
            <button type="button" onClick={() => nudgeRail(-1)} aria-label="Previous experiments" aria-disabled={railP <= 0.01 || undefined}>
              <Arrow d="M14 8H2M7 3 2 8l5 5" />
            </button>
            <button type="button" onClick={() => nudgeRail(1)} aria-label="More experiments" aria-disabled={railP >= 0.99 || undefined}>
              <Arrow d="M2 8h12M9 3l5 5-5 5" />
            </button>
          </div>
        </div>
        <ul ref={rail} className="portfolio-template__rail" aria-label="Experiments" tabIndex={0}>
          {LAB.map((l, i) => (
            <li key={l.name} style={{ '--i': i } as CSSProperties}>
              <figure>
                <img src={photo(l.image, 800, 1000)} alt={\`\${l.name}, an experiment made with \${l.tool}\`} loading="lazy" draggable={false} />
                <figcaption>
                  <b>{l.name}</b>
                  <span>
                    {l.tool} · {l.year}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="portfolio-template__rail-bar" aria-hidden="true">
          <span style={{ '--pf-rail': railP } as CSSProperties} />
        </div>
      </section>

      {/* ── Kind words ─────────────────────────────────────── */}
      <section
        className="portfolio-template__words"
        aria-labelledby="pf-words-title"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <small id="pf-words-title" data-reveal>
          (05) Kind words
        </small>
        <div className="portfolio-template__quotes" data-reveal>
          {QUOTES.map((q, i) => (
            <figure key={q.name} data-on={i === quote ? '' : undefined} aria-hidden={i !== quote}>
              <blockquote>
                <p>“{q.text.replace(/^Ada /, \`\${first} \`)}”</p>
              </blockquote>
              <figcaption>
                <img src={photo(q.image, 120, 120)} alt="" loading="lazy" />
                <span>
                  <b>{q.name}</b>
                  {q.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="portfolio-template__quote-nav" role="group" aria-label="Choose a quote" data-paused={paused ? '' : undefined}>
          {QUOTES.map((q, i) => (
            <button key={q.name} type="button" aria-pressed={i === quote} aria-label={\`Quote from \${q.name}\`} onClick={() => setQuote(i)}>
              <span key={i === quote ? \`on-\${quote}\` : 'off'} />
            </button>
          ))}
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 12 }} />
        </div>
      </section>

      {/* ── Recognition + writing ──────────────────────────── */}
      <section className="portfolio-template__notes" aria-label="Recognition and writing">
        <div data-reveal>
          <h2>Recognition</h2>
          <ul className="portfolio-template__awards">
            {AWARDS.map((a) => (
              <li key={a.what}>
                <b>{a.name}</b>
                <span>{a.what}</span>
                <small>{a.year}</small>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <h2>Writing</h2>
          <ul className="portfolio-template__posts">
            {WRITING.map((w) => (
              <li key={w.title}>
                <a href="#pf-contact">
                  <span>{w.title}</span>
                  <small>
                    {w.date} · {w.read}
                  </small>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────── */}
      <section id="pf-contact" className="portfolio-template__contact" aria-labelledby="pf-contact-title">
        <div className="portfolio-template__contact-top">
          <small data-reveal>(06) Contact</small>
          <h2 id="pf-contact-title" data-reveal>
            Have a project? <em>Let’s talk.</em>
          </h2>
          <button type="button" className="portfolio-template__email" onClick={copyEmail} data-reveal>
            <span>{EMAIL}</span>
            <small aria-live="polite">{copied ? 'Copied' : 'Click to copy'}</small>
          </button>
        </div>
        <div className="portfolio-template__contact-grid">
          <div className="portfolio-template__calendar" data-reveal>
            <h3>Open months</h3>
            <ol>
              {months.map((m, i) => (
                <li key={m} data-room={ROOM[i] === 'Booked' ? 'booked' : ROOM[i] === 'Open' ? 'open' : 'few'}>
                  <span>{m}</span>
                  <i aria-hidden="true" />
                  <small>{ROOM[i]}</small>
                </li>
              ))}
            </ol>
            <figure className="portfolio-template__city">
              <img src={photo(PHOTO.lisbon, 900, 640)} alt={\`A street in \${CITY}\`} loading="lazy" />
              <figcaption>
                {CITY}, {now ? now.time : '--:--'}
                {now ? (now.hour >= 9 && now.hour < 19 ? ', at my desk' : ', off for the day') : ''}
              </figcaption>
            </figure>
          </div>
          <form className="portfolio-template__form" onSubmit={send} data-reveal>
            <fieldset>
              <legend>What do you need?</legend>
              <div className="portfolio-template__chips">
                {KINDS.map((k) => (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                    {k}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Budget</legend>
              <div className="portfolio-template__chips">
                {BUDGETS.map((b) => (
                  <button key={b} type="button" aria-pressed={budget === b} onClick={() => setBudget(b)}>
                    {b}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="portfolio-template__fields">
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
            </div>
            <label>
              <span>About the project</span>
              <textarea name="message" rows={4} placeholder={\`\${kind}, \${budget}. What are you making, and by when?\`} />
            </label>
            <button type="submit" className="portfolio-template__button">
              Send note
              <Arrow d="M2 8h12M9 3l5 5-5 5" />
            </button>
            <p className="portfolio-template__sent" aria-live="polite">
              {sent}
            </p>
          </form>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="portfolio-template__footer">
        <div className="portfolio-template__footer-row">
          <ul>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
          <a href="#pf-top" className="portfolio-template__top">
            Back to top
            <Arrow d="M8 14V2M3 7l5-5 5 5" />
          </a>
        </div>
        <div className="portfolio-template__footer-name" data-reveal>
          <Name text={brand} className="portfolio-template__name portfolio-template__name--footer" />
        </div>
        <div className="portfolio-template__legal">
          <span>© 2026 {brand}</span>
          <span>Set in Bricolage Grotesque and IBM Plex Mono</span>
          <span>
            {CITY}, {now ? now.time : '--:--'}
          </span>
        </div>
      </footer>
      <div
        role="status"
        style={{ position: 'fixed', insetInline: 16, bottom: 16, zIndex: 90, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}
      >
        {notice && (
          <p
            style={{ display: 'flex', alignItems: 'center', gap: 12, margin: 0, padding: '10px 10px 10px 16px', borderRadius: 10, background: '#16161a', color: '#fff', font: '500 14px/1.4 system-ui, sans-serif', pointerEvents: 'auto' }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{ flex: 'none', minHeight: 32, padding: '0 12px', border: 0, borderRadius: 6, background: '#fff', color: '#16161a', font: 'inherit', cursor: 'pointer' }}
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