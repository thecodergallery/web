var e=`import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import './ConstructionTemplate.css';

/**
 * ConstructionTemplate — a whole site for a general contractor, drawn like a
 * set of building plans, with sections made only for it: a licence bar, a
 * navbar with grid-line letters and a live elevation readout that climbs as
 * you scroll, a full-width hero laid out on a structural grid with a
 * dimensioned photo, credentials, the practice in numbers, services as
 * columns that open up, a featured project with a drawing title block and
 * projects you can filter, a pinned "how we build" section where a tower
 * rises floor by floor as you scroll, a drawing-to-built photo slider, a
 * live safety record, client words, a quote sheet that prices the job as
 * you choose, and a footer with live office clocks and a full-width
 * wordmark.
 * Change the words, numbers and photos right here to fit your company.
 * Light or dark theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Archivo and JetBrains Mono from Google Fonts (set fonts={false} to
 * load your own).
 */
export interface ConstructionTemplateProps {
  /** Company name, in the navbar, the copy and the big footer wordmark. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** Show the drawing grids behind the page, or none for flat backgrounds. */
  decoration?: 'default' | 'none';
  /** One accent colour for buttons, dimension marks and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Load Archivo and JetBrains Mono from Google Fonts. */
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
  hero: '1601074231509-dce351c05199',
  menu: '1591955506264-3f5a6834570a',
  aerial: '1504307651254-35680f356dfd',
  homes: '1613490493576-7fde63acd811',
  commercial: '1497366754035-f200968a6e72',
  renovation: '1618832515490-e181c4794a45',
  structure: '1527335988388-b40ee248d80c',
  precon: '1772442198624-4fc4d7281e89',
  lakeside: '1787088988806-7ec503692b85',
  glow: '1748063578185-3d68121b11ff',
  black: '1627141234469-24711efb373c',
  aframe: '1768578927091-2f02d499ac61',
  lobby: '1758448500688-3ababa93fd67',
  studio: '1497366811353-6870744d04b2',
  gallery: '1771678040857-51d00a11be7a',
  cubes: '1479839672679-a46483c0e7c8',
  pool: '1600596542815-ffad4c1539a9',
  crew: '1768926968986-a88590ce5025',
  dusk: '1535732759880-bbd5c7265e3f',
};

const WIDTHS = [320, 640, 960, 1400, 2000, 2600];

/** One Unsplash photo at a given width. */
function photo(id: string, w: number) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=76&w=\${w}\`;
}

interface PicProps {
  id: string;
  alt: string;
  /** Widest file to offer, in pixels. */
  max?: number;
  /** How wide the photo shows, so the browser picks the right file. */
  sizes?: string;
  eager?: boolean;
  className?: string;
}

function Pic({ id, alt, max = 2000, sizes = '100vw', eager = false, className = 'ct-pic' }: PicProps) {
  const widths = WIDTHS.filter((w) => w <= max);
  return (
    <img
      className={className}
      src={photo(id, widths[widths.length - 1]!)}
      srcSet={widths.map((w) => \`\${photo(id, w)} \${w}w\`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );
}

const LICENCE = 'Licensed general contractor · BC 48120';
const PHONE = '+1 604 555 0142';
const SITES_LIVE = 14;

/** Grid-line letters, as on a structural plan. Each nav link gets one. */
const AXES = ['A', 'B', 'C', 'D', 'E', 'F'];

const LINKS = [
  { label: 'Services', href: '#ct-services' },
  { label: 'Projects', href: '#ct-projects' },
  { label: 'Method', href: '#ct-method' },
  { label: 'Safety', href: '#ct-safety' },
];

const CREDENTIALS = [
  { code: 'ISO 9001', text: 'Quality management' },
  { code: 'ISO 45001', text: 'Health and safety' },
  { code: 'LEED', text: 'Gold building partner' },
  { code: 'COR', text: 'Certificate of recognition' },
  { code: '$10M', text: 'Bonded and insured' },
];

const FACTS = [
  { value: 96, suffix: '%', decimals: 0, label: 'Projects handed over on the agreed date' },
  { value: 1.8, suffix: '%', decimals: 1, label: 'Average budget variance, last five years' },
  { value: 420, suffix: '', decimals: 0, label: 'Buildings handed over since 1998' },
  { value: 0, suffix: '', decimals: 0, label: 'Lost-time injuries this year' },
];

interface Service {
  name: string;
  text: string;
  scope: string[];
  photo: string;
  alt: string;
}

const SERVICES: Service[] = [
  {
    name: 'New homes',
    text: 'Custom houses from bare land to keys in the door, on one fixed price agreed before we dig.',
    scope: ['Site survey and groundworks', 'Concrete, timber or steel frame', 'Passive house detailing'],
    photo: PHOTO.homes,
    alt: 'A white modern house with a long pool in front',
  },
  {
    name: 'Commercial fit-out',
    text: 'Offices, clinics and shops built around your opening date, with work done at night when it has to be.',
    scope: ['Glazed partitions and joinery', 'Mechanical and electrical', 'Out-of-hours programmes'],
    photo: PHOTO.commercial,
    alt: 'A bright office corridor lined with black-framed glass walls',
  },
  {
    name: 'Renovation',
    text: 'Kitchens, bathrooms and whole-house refits, lived-in or empty, with dust walls and a clean site every evening.',
    scope: ['Structural openings', 'Kitchens and bathrooms', 'Heritage repair'],
    photo: PHOTO.renovation,
    alt: 'A kitchen in the middle of a renovation, cabinets covered in plastic',
  },
  {
    name: 'Structure',
    text: 'Steel frames, new foundations and beam replacements by our own crews, signed off by our engineers.',
    scope: ['Steel erection', 'Underpinning', 'Seismic upgrades'],
    photo: PHOTO.structure,
    alt: 'A steel building frame going up next to two tower cranes',
  },
  {
    name: 'Pre-construction',
    text: 'Drawings, costings and permits worked out together, so the price you sign is the price you pay.',
    scope: ['Feasibility and budgets', 'Permits and inspections', 'Design and build'],
    photo: PHOTO.precon,
    alt: 'A man holding up a sheet of building drawings',
  },
];

interface Project {
  code: string;
  name: string;
  kind: string;
  place: string;
  area: string;
  weeks: number;
  year: number;
  photo: string;
  alt: string;
}

const FEATURED = {
  name: 'Lakeside Residence',
  line: 'A low stone and glass house on a sloping lot, built around three old cedars we were asked to keep.',
  photo: PHOTO.lakeside,
  alt: 'A long single-storey house with a stone wall and a glass front facing a green lawn',
  sheet: [
    ['Client', 'Private'],
    ['Type', 'New home'],
    ['Area', '4,200 sq ft'],
    ['Duration', '41 weeks'],
    ['Handed over', 'June 2026'],
    ['Sheet', 'P-01 / 08'],
  ],
};

const PROJECTS: Project[] = [
  { code: 'P-02', name: 'Ridge House', kind: 'Homes', place: 'West Vancouver', area: '3,800 sq ft', weeks: 38, year: 2026, photo: PHOTO.glow, alt: 'A white modern house with warm lights on at dusk' },
  { code: 'P-03', name: 'Fenwick Lobby', kind: 'Commercial', place: 'Downtown', area: '6,400 sq ft', weeks: 16, year: 2025, photo: PHOTO.lobby, alt: 'A building lobby with a stone reception desk and a timber wall' },
  { code: 'P-04', name: 'Cedar Pair', kind: 'Homes', place: 'Squamish', area: '2 × 1,900 sq ft', weeks: 30, year: 2025, photo: PHOTO.aframe, alt: 'Two dark A-frame houses with tall windows on a lawn' },
  { code: 'P-05', name: 'Kerr Street Infill', kind: 'Renovation', place: 'Kitsilano', area: '2,600 sq ft', weeks: 22, year: 2026, photo: PHOTO.black, alt: 'A modern black and timber house beside an older home' },
  { code: 'P-06', name: 'Northlight Studio', kind: 'Commercial', place: 'Mount Pleasant', area: '9,800 sq ft', weeks: 24, year: 2024, photo: PHOTO.studio, alt: 'An open office with black window frames and a concrete ceiling' },
  { code: 'P-07', name: 'Atrium Gallery', kind: 'Renovation', place: 'Gastown', area: '5,100 sq ft', weeks: 19, year: 2024, photo: PHOTO.gallery, alt: 'A white double-height interior with columns and tall windows' },
  { code: 'P-08', name: 'Block Twelve', kind: 'Commercial', place: 'Seattle', area: '48 units', weeks: 64, year: 2025, photo: PHOTO.cubes, alt: 'A white apartment building made of stacked boxes against a blue sky' },
];

const KINDS = ['All', 'Homes', 'Commercial', 'Renovation'];

/** Card sizes on the 12-column grid, by position after filtering. */
const SIZES = ['l', 'm', 'm', 'l', 's', 's', 's'];

const PHASES = [
  { week: 'Wk 0', title: 'Survey and ground', text: 'We walk the site, test the soil and send a fixed, itemised price within five working days.' },
  { week: 'Wk 4', title: 'Foundations', text: 'Excavation, footings and the slab, inspected and signed off before anything goes up.' },
  { week: 'Wk 9', title: 'Frame', text: 'Columns and floors rise level by level. A photo report lands in your inbox every Friday.' },
  { week: 'Wk 22', title: 'Envelope', text: 'Roof, windows and cladding close the building in, so the inside trades can start.' },
  { week: 'Wk 30', title: 'Fit-out', text: 'Services, joinery and finishes, chosen with you on site, with the snag list cleared as we go.' },
  { week: 'Wk 41', title: 'Handover', text: 'A final walk-through, a clean site, the drawings as built and a ten year warranty in writing.' },
];

const FLOORS = 12;
const FLOOR_HEIGHT = 3.6;

const SAFETY_SINCE = new Date('2020-06-01T07:00:00');
const SAFETY = [
  { name: 'ISO 45001', text: 'Audited every year by an outside body' },
  { name: 'OSHA 30', text: 'Held by every site lead and foreman' },
  { name: '4 walks', text: 'Safety walks on every site, every week' },
  { name: 'Stop work', text: 'Anyone on site can stop the job, no questions asked' },
];

const QUOTES = [
  {
    text: 'They gave us a date in March and handed us the keys on that date. Two years on, nothing has needed fixing.',
    name: 'Amara Okafor',
    role: 'Owner, Ridge House',
    photo: PHOTO.glow,
    alt: 'A white modern house with warm lights on at dusk',
  },
  {
    text: 'We stayed open through the whole fit-out. They worked nights, cleaned every morning and our guests never knew.',
    name: 'Daniel Reyes',
    role: 'Operations, Fenwick',
    photo: PHOTO.lobby,
    alt: 'A building lobby with a stone reception desk and a timber wall',
  },
  {
    text: 'The price in the contract was the price on the last invoice. In thirty years of developing, that is a first.',
    name: 'Helen Marsh',
    role: 'Developer, Block Twelve',
    photo: PHOTO.cubes,
    alt: 'A white apartment building made of stacked boxes against a blue sky',
  },
];

interface JobType {
  name: string;
  /** Build cost per square foot, low and high, in dollars. */
  rate: [number, number];
  /** Weeks per 1,000 sq ft, and the weeks every job takes whatever its size. */
  pace: [number, number];
}

const JOB_TYPES: JobType[] = [
  { name: 'New home', rate: [340, 440], pace: [6, 16] },
  { name: 'Extension', rate: [290, 390], pace: [6, 8] },
  { name: 'Renovation', rate: [180, 300], pace: [4, 4] },
  { name: 'Commercial', rate: [150, 260], pace: [1.6, 8] },
];

const FINISHES = [
  { name: 'Essential', factor: 1 },
  { name: 'Premium', factor: 1.25 },
  { name: 'Bespoke', factor: 1.6 },
];

const STARTS = ['Within 3 months', '3 to 6 months', 'Later'];

const AREA_MIN = 200;
const AREA_MAX = 20000;

const OFFICES = [
  { city: 'Vancouver', zone: 'America/Vancouver', street: '1180 Granville Street' },
  { city: 'Seattle', zone: 'America/Los_Angeles', street: '410 Western Avenue' },
  { city: 'Calgary', zone: 'America/Edmonton', street: '220 9 Avenue SW' },
];

const FOOTER_LINKS = [
  { title: 'Company', links: ['About us', 'Careers', 'Our crews', 'Press'] },
  { title: 'Follow', links: ['Instagram', 'LinkedIn', 'YouTube'] },
];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=JetBrains+Mono:wght@400;500&display=swap';

/** Text colour that reads on the accent: dark ink on light accents, white on dark ones. */
function inkOn(hex: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#111111';
  const full = m[1]!.length === 3 ? m[1]!.replace(/./g, (c) => c + c) : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full!.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.36 ? '#111111' : '#ffffff';
}

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Money in a short form: $640k, $1.24M. */
function money(n: number) {
  if (n >= 1e6) return \`$\${(n / 1e6).toFixed(2)}M\`;
  return \`$\${Math.round(n / 1000)}k\`;
}

/** The area slider moves along a curve, so small jobs get as much room as big ones. */
const areaFromSlider = (t: number) => Math.round((AREA_MIN * (AREA_MAX / AREA_MIN) ** t) / 50) * 50;
const sliderFromArea = (a: number) => Math.log(a / AREA_MIN) / Math.log(AREA_MAX / AREA_MIN);

function useFonts(on: boolean) {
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
  const [now, setNow] = useState<Date | null>(null);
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
function useReveal(root: RefObject<HTMLElement | null>) {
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
      { threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

/**
 * Scroll effects, once per frame:
 * - --ct-p on every [data-scroll]: 0 when its top meets the bottom of the view, 1 when its bottom leaves the top.
 * - the [data-rise] section gets the height it needs to stay pinned while the reader scrolls through it,
 *   and reports how far through it the reader is, from 0 to 1. On narrow or short screens it stays unpinned
 *   and reports how far its drawing has crossed the view instead.
 * - the elevation readout in the navbar turns how far down the page the reader is into metres.
 * - --ct-vh on the root: the height of the view, for parts that fill it.
 */
function useScrollFx(
  root: RefObject<HTMLElement | null>,
  scrollContainer: RefObject<HTMLElement | null> | undefined,
  onScrolled: (scrolled: boolean) => void,
  onRise: (progress: number, pinned: boolean) => void,
  onElevation: (text: string) => void,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));
    const rise = el.querySelector<HTMLElement>('[data-rise]');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let pinned = false;
    const view = () => (!(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect());

    const measure = () => {
      const v = view();
      el.style.setProperty('--ct-vh', \`\${Math.round(v.height)}px\`);
      pinned = el.clientWidth >= 900 && v.height >= 520 && !still.matches;
      if (rise) {
        rise.dataset['pinned'] = pinned ? 'true' : 'false';
        rise.style.height = pinned ? \`\${Math.round(v.height * 3.4)}px\` : '';
      }
    };

    const update = () => {
      frame = 0;
      const v = view();
      const top = !(target instanceof HTMLElement) ? window.scrollY : target.scrollTop;
      const max =
        !(target instanceof HTMLElement) ? document.documentElement.scrollHeight - window.innerHeight : target.scrollHeight - target.clientHeight;
      onScrolled(top > 24);
      const metres = clamp(max > 0 ? top / max : 0) * FLOORS * FLOOR_HEIGHT * 2;
      onElevation(\`+\${metres.toFixed(2).padStart(5, '0')}\`);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--ct-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (v.top + v.height - r.top) / (v.height + r.height);
        item.style.setProperty('--ct-p', clamp(p).toFixed(4));
      });
      if (rise) {
        if (!pinned) {
          // Stacked layout: the tower builds while its drawing crosses the screen, done when it is 70% of the way up.
          const d = (rise.querySelector('.ct-rise__drawing') ?? rise).getBoundingClientRect();
          onRise(still.matches ? 1 : clamp((v.top + v.height - d.top) / (d.height + v.height * 0.3)), false);
        } else {
          const r = rise.getBoundingClientRect();
          onRise(clamp((v.top - r.top) / Math.max(1, r.height - v.height)), true);
        }
      }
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
  }, [root, scrollContainer, onScrolled, onRise, onElevation]);
}

/** A number that counts up the first time it scrolls into view. */
function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (done.current || !el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const settle = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(settle);
    }
    let raf = requestAnimationFrame(() => setShown(0));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e!.isIntersecting) return;
        io.disconnect();
        done.current = true;
        const start = performance.now();
        const tick = (t: number) => {
          const k = clamp((t - start) / 1800);
          setShown(value * (1 - (1 - k) ** 4));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {shown.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

function Arrow({ className = 'ct-arrow' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** The company mark: a site plan with one corner cut and a survey point. */
function Mark() {
  return (
    <svg className="ct-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3 3h18l8 8v18H3z" />
      <path d="M3 16h26M16 3v26" />
      <circle cx="16" cy="16" r="3.2" />
    </svg>
  );
}

/** Crosshair marks in the corners of a frame, as on a drawing sheet. */
function Corners() {
  return (
    <span className="ct-corners" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

/** A big wordmark that always fills the full width, whatever the name. */
function Wordmark({ text }: { text: string }) {
  const ref = useRef<SVGTextElement>(null);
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
    <svg className="ct-wordmark" viewBox={box} aria-hidden="true">
      <text ref={ref} x="0" y="0">
        {text}
      </text>
    </svg>
  );
}

/** The tower in the Method section. It builds itself as progress goes from 0 to 1. */
function Tower({ progress }: { progress: number }) {
  const n = PHASES.length;
  // How far each stage of the build has come, from 0 to 1.
  const stage = (i: number) => clamp(progress * n - i);
  const ground = stage(0);
  const footing = stage(1);
  const frame = stage(2);
  const envelope = stage(3);
  const fitout = stage(4);
  const handover = stage(5);

  const base = 520;
  const floorH = 34;
  const left = 110;
  const width = 200;
  const built = frame * FLOORS;
  const top = base - built * floorH;
  const craneTop = Math.min(base - 120, top - 46);
  const hook = 250 + Math.sin(progress * 9) * 30;
  const col = (c: number) => left + (c * width) / 3;

  return (
    <svg className="ct-tower" viewBox="0 0 420 600" role="img" aria-label={\`A building, \${Math.round(built)} of \${FLOORS} floors up\`}>
      <defs>
        <pattern id="ct-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v7" className="ct-tower__hatch" />
        </pattern>
      </defs>
      {/* Survey grid with the grid-line letters */}
      <g className="ct-tower__survey" style={{ opacity: 0.35 + 0.65 * (1 - handover) }}>
        {AXES.slice(0, 4).map((a, i) => (
          <g key={a} style={{ opacity: ground }}>
            <line x1={col(i)} y1="40" x2={col(i)} y2="580" />
            <circle cx={col(i)} cy="24" r="11" />
            <text x={col(i)} y="28">
              {a}
            </text>
          </g>
        ))}
      </g>
      {/* Ground and foundations */}
      <line x1="10" y1={base} x2="410" y2={base} className="ct-tower__ground" />
      <rect x={left - 14} y={base} width={(width + 28) * footing} height="40" className="ct-tower__footing" />
      <rect x={left - 14} y={base} width={(width + 28) * footing} height="40" fill="url(#ct-hatch)" />
      {/* Frame, glass and lights, floor by floor */}
      {Array.from({ length: FLOORS }, (_, f) => {
        const k = clamp(built - f);
        if (k <= 0) return null;
        const y = base - (f + 1) * floorH;
        const glass = clamp(envelope * FLOORS - f);
        return (
          <g key={f}>
            {[0, 1, 2, 3].map((c) => (
              <line key={c} className="ct-tower__column" x1={col(c)} y1={base - f * floorH} x2={col(c)} y2={base - f * floorH - floorH * k} />
            ))}
            <rect x={left - 6} y={y} width={width + 12} height="5" className="ct-tower__slab" style={{ opacity: k >= 1 ? 1 : 0 }} />
            {[0, 1, 2].map((c) => (
              <rect
                key={c}
                x={col(c) + 5}
                y={y + 8}
                width={width / 3 - 10}
                height={floorH - 11}
                className="ct-tower__glass"
                style={{ opacity: glass }}
              />
            ))}
            {[0, 1, 2].map((c) => (
              <rect
                key={\`light\${c}\`}
                x={col(c) + 5}
                y={y + 8}
                width={width / 3 - 10}
                height={floorH - 11}
                className="ct-tower__light"
                style={{ opacity: clamp(fitout * 2.2 - ((f * 7 + c * 5) % 11) / 11) * 0.85 }}
              />
            ))}
          </g>
        );
      })}
      {/* Roof */}
      <rect x={left - 6} y={top - 10} width={width + 12} height="10" className="ct-tower__slab" style={{ opacity: envelope >= 1 ? 1 : 0 }} />
      {/* Tower crane: climbs with the frame and leaves at handover */}
      <g className="ct-tower__crane" style={{ opacity: 1 - handover }}>
        <line x1="344" y1={base} x2="344" y2={craneTop} />
        <line x1="354" y1={base} x2="354" y2={craneTop} />
        {Array.from({ length: Math.max(1, Math.floor((base - craneTop) / 14)) }, (_, i) => (
          <line key={i} x1="344" y1={base - i * 14} x2="354" y2={base - (i + 1) * 14} />
        ))}
        <line x1="180" y1={craneTop} x2="412" y2={craneTop} className="ct-tower__jib" />
        <line x1="349" y1={craneTop - 24} x2="180" y2={craneTop} />
        <line x1="349" y1={craneTop - 24} x2="412" y2={craneTop} />
        <rect x="394" y={craneTop} width="16" height="12" className="ct-tower__load" />
        <line x1={hook} y1={craneTop} x2={hook} y2={craneTop + 36 + frame * 24} className="ct-tower__cable" />
        <rect x={hook - 9} y={craneTop + 36 + frame * 24} width="18" height="8" className="ct-tower__load" />
      </g>
      {/* Height, dimensioned */}
      <g className="ct-tower__dim" style={{ opacity: built > 0.2 ? 1 : 0 }}>
        <line x1="70" y1={base} x2="70" y2={top} />
        <line x1="62" y1={base} x2="78" y2={base} />
        <line x1="62" y1={top} x2="78" y2={top} />
        <text x="58" y={(base + top) / 2} transform={\`rotate(-90 58 \${(base + top) / 2})\`}>
          {(built * FLOOR_HEIGHT).toFixed(1)} m
        </text>
      </g>
      {/* Trees go in at handover */}
      <g className="ct-tower__trees" style={{ opacity: handover }}>
        {[38, 78, 372, 404].map((x, i) => (
          <circle key={x} cx={x} cy={base - 14 - (i % 2) * 6} r={12 + (i % 2) * 5} />
        ))}
      </g>
    </svg>
  );
}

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

export default function ConstructionTemplate({
  brand = 'Halvard Build',
  email = '',
  theme = 'light',
  decoration = 'default',
  accent = '#FF5B1F',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: ConstructionTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`build@\${handle}.example\`;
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

  const elevation = useRef<HTMLSpanElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  // How far down the screen the navbar sits when the menu opens, so the menu ends at the bottom of the screen.
  const [menuTop, setMenuTop] = useState(0);
  const [service, setService] = useState(0);
  const [kind, setKind] = useState('All');
  const [rise, setRise] = useState({ progress: 1, pinned: false });
  const [plan, setPlan] = useState(50);
  const [quote, setQuote] = useState(0);
  const now = useNow();
  useFonts(fonts);

  const onRise = useCallback((progress: number, pinned: boolean) => {
    setRise((r) => (Math.abs(r.progress - progress) < 0.002 && r.pinned === pinned ? r : { progress, pinned }));
  }, []);
  // Written straight to the DOM so scrolling never re-renders the page.
  const onElevation = useCallback((text: string) => {
    if (elevation.current) elevation.current.textContent = text;
  }, []);
  useScrollFx(root, scrollContainer, setScrolled, onRise, onElevation);
  useReveal(root);

  // Close the menu with Escape.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  // Client words turn over every 8 seconds.
  useEffect(() => {
    if (held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setQuote((q) => (q + 1) % QUOTES.length), 8000);
    return () => window.clearTimeout(id);
  }, [quote, held]);

  const style = {
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
    '--ct-accent': \`var(--cg-accent, \${accent})\`,
    '--ct-on-accent': \`var(--cg-on-accent, \${inkOn(accent)})\`,
  } as CSSProperties;
  const projects = PROJECTS.filter((p) => kind === 'All' || p.kind === kind);
  const phase = Math.min(PHASES.length - 1, Math.floor(rise.progress * PHASES.length));
  // The week counter follows the stage list, so it reads Wk 9 when Frame starts.
  const weekAt = PHASES.map((ph) => Number(ph.week.replace(/\\D/g, '')));
  const stageAt = Math.min(rise.progress * PHASES.length - phase, 1);
  const week = Math.round(phase < PHASES.length - 1 ? weekAt[phase]! + stageAt * (weekAt[phase + 1]! - weekAt[phase]!) : weekAt[phase]!);

  // Drawing-to-built slider
  const planFrame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const movePlan = (clientX: number) => {
    const r = planFrame.current?.getBoundingClientRect();
    if (r) setPlan(clamp(((clientX - r.left) / r.width) * 100, 0, 100));
  };
  const planKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') setPlan((p) => clamp(p - step, 0, 100));
    else if (e.key === 'ArrowRight') setPlan((p) => clamp(p + step, 0, 100));
    else if (e.key === 'Home') setPlan(0);
    else if (e.key === 'End') setPlan(100);
    else return;
    e.preventDefault();
  };

  // Safety record, counted from the date of the last lost-time injury.
  const safeMs = now ? now.getTime() - SAFETY_SINCE.getTime() : 0;
  const safeDays = Math.floor(safeMs / 86400000);
  const safeHours = Math.floor((safeMs % 86400000) / 3600000);
  const safeMinutes = Math.floor((safeMs % 3600000) / 60000);

  // Quote sheet
  const [job, setJob] = useState(0);
  const [area, setArea] = useState(2400);
  const [finish, setFinish] = useState(1);
  const [start, setStart] = useState(0);
  const [sent, setSent] = useState<string | null>(null);
  const type = JOB_TYPES[job]!;
  const factor = FINISHES[finish]!.factor;
  const low = area * type.rate[0] * factor;
  const high = area * type.rate[1] * factor;
  const weeks = Math.round(type.pace[1] + (area / 1000) * type.pace[0] * (0.85 + factor * 0.15));
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const reference = \`Q-\${new Date().getFullYear()}-\${String(Math.floor(1000 + Math.random() * 9000))}\`;
    const chosen = {
      project: type.name,
      area: String(area),
      finish: FINISHES[finish]!.name,
      start: STARTS[start]!,
      estimate: \`\${Math.round(low)} to \${Math.round(high)}\`,
      reference,
    };
    void deliver('quote', e.currentTarget, chosen, () => setSent(reference));
  };

  return (
    <div ref={root} className={\`construction-template \${className}\`} data-theme={theme} style={style}>
      {/* Licence bar */}
      <div className="ct-topbar">
        <span>{LICENCE}</span>
        <span className="ct-topbar__live">
          <i aria-hidden="true" />
          {SITES_LIVE} sites live now
        </span>
        <a href={\`tel:\${PHONE.replace(/\\s/g, '')}\`} className="ct-topbar__end">
          Mon to Fri, 7:00 to 17:00 · {PHONE}
        </a>
      </div>

      {/* Navbar */}
      <header className="ct-nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a className="ct-brand" href="#ct-top" onClick={() => setMenu(false)}>
          <Mark />
          <span>{brand}</span>
        </a>
        <nav className="ct-nav__links" aria-label="Main">
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} className="ct-nav__link">
              <i>{AXES[i]}</i>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ct-nav__end">
          <span className="ct-nav__el" aria-hidden="true">
            <b>EL</b>
            <span ref={elevation}>+00.00</span>m
          </span>
          <a className="ct-btn ct-btn--accent ct-nav__cta" href="#ct-quote">
            Get a price
            <Arrow />
          </a>
          <button type="button" className="ct-nav__toggle" data-menu-button="" aria-expanded={menu} aria-controls="ct-menu"
            onClick={(e) => {
              setMenuTop(Math.max(0, Math.round(e.currentTarget.closest('header')?.getBoundingClientRect().top ?? 0)));
              setMenu((m) => !m);
            }}
          >
            <span>{menu ? 'Close' : 'Menu'}</span>
            <span className="ct-nav__toggle-icon" aria-hidden="true" />
          </button>
        </div>
        <div className="ct-menu" id="ct-menu" aria-hidden={!menu} style={{ '--ct-menu-top': \`\${menuTop}px\` } as CSSProperties}>
          <nav className="ct-menu__links" aria-label="Menu">
            {[...LINKS, { label: 'Get a price', href: '#ct-quote' }].map((l, i) => (
              <a key={l.href} href={l.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)} style={{ '--ct-i': i } as CSSProperties}>
                <i>{AXES[i]}</i>
                {l.label}
              </a>
            ))}
          </nav>
          <figure className="ct-menu__photo">
            <Pic id={PHOTO.menu} alt="Tower cranes above a building going up, in black and white" max={1400} sizes="40vw" />
          </figure>
          <div className="ct-menu__foot">
            <span>{PHONE}</span>
            <span>{EMAIL}</span>
          </div>
        </div>
      </header>

      <main className="ct-main">
        {/* Hero */}
        <section className="ct-hero" id="ct-top">
          <div className="ct-axes" aria-hidden="true">
            {AXES.map((a) => (
              <span key={a}>
                <i>{a}</i>
              </span>
            ))}
          </div>
          <div className="ct-hero__body">
            <p className="ct-eyebrow">
              <span>General contractor</span>
              <span>Est. 1998</span>
              <span>Vancouver · Seattle · Calgary</span>
            </p>
            <h1 className="ct-hero__title">
              {['We build', 'what the', 'city keeps.'].map((line, i) => (
                <span key={line} className="ct-hero__line" style={{ '--ct-i': i } as CSSProperties}>
                  <span>{i === 2 ? <em>{line}</em> : line}</span>
                </span>
              ))}
            </h1>
            <div className="ct-hero__foot">
              <p>
                Homes, offices and the buildings in between, built by our own crews on one fixed price and handed over on the date we
                agree before we dig.
              </p>
              <div className="ct-hero__actions">
                <a className="ct-btn ct-btn--accent" href="#ct-quote">
                  Price your project
                  <Arrow />
                </a>
                <a className="ct-btn ct-btn--line" href="#ct-projects">
                  See the work
                </a>
              </div>
            </div>
          </div>
          <figure className="ct-hero__media" data-scroll>
            <div className="ct-hero__frame">
              <Pic id={PHOTO.hero} alt="A dark tower under construction with a yellow crane beside it" eager max={2000} sizes="(min-width: 900px) 42vw, 100vw" />
              <Corners />
            </div>
            <span className="ct-dim ct-dim--v" aria-hidden="true">
              <b>H 86.40</b>
            </span>
            <span className="ct-dim ct-dim--h" aria-hidden="true">
              <b>W 32.00</b>
            </span>
            <figcaption>
              <span>Fig. 01 · Harbour Tower</span>
              <span className="ct-meter" aria-hidden="true">
                <i style={{ width: '64%' }} />
              </span>
              <span>Level 14 of 22</span>
            </figcaption>
          </figure>
          <dl className="ct-hero__stats">
            {[
              ['420+', 'Buildings handed over'],
              ['28', 'Years on site'],
              ['310', 'People on our own payroll'],
              ['10 yr', 'Warranty, in writing'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Credentials */}
        <ul className="ct-creds" aria-label="Certificates and memberships">
          {CREDENTIALS.map((c, i) => (
            <li key={c.code} data-reveal style={{ '--ct-i': i } as CSSProperties}>
              <b>{c.code}</b>
              <span>{c.text}</span>
            </li>
          ))}
        </ul>

        {/* Practice */}
        <section className="ct-practice">
          <p className="ct-label" data-reveal>
            <span>01</span> Practice
          </p>
          <p className="ct-practice__text" data-reveal>
            One crew, one schedule, one fixed price. Since 1998 we have poured, framed and finished <em>420 buildings</em>, and handed
            over every one with the keys, the drawings as built and a warranty in writing.
          </p>
          <figure className="ct-practice__photo" data-scroll data-reveal>
            <Pic id={PHOTO.aerial} alt="Two workers in hard hats on a concrete deck full of steel bars, seen from above" max={1400} sizes="(min-width: 900px) 40vw, 100vw" />
            <Corners />
            <figcaption>Section A–A · Deck pour, level 6</figcaption>
          </figure>
          <div className="ct-practice__side">
            <p className="ct-practice__note" data-reveal>
              No subcontracting chains. Our own carpenters, concrete crews and site leads build every job, and the person who prices it runs
              it to handover.
            </p>
            <dl className="ct-facts">
              {FACTS.map((f, i) => (
                <div key={f.label} className="ct-fact" data-reveal style={{ '--ct-i': i } as CSSProperties}>
                  <dt>{f.label}</dt>
                  <dd>
                    <CountUp value={f.value} decimals={f.decimals} suffix={f.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section className="ct-services" id="ct-services">
          <div className="ct-head">
            <p className="ct-label" data-reveal>
              <span>02</span> Services
            </p>
            <h2 className="ct-h2" data-reveal>
              Every trade, <em>one contract.</em>
            </h2>
          </div>
          <div className="ct-cols">
            {SERVICES.map((s, i) => (
              <article
                key={s.name}
                className="ct-col"
                data-active={service === i || undefined}
                tabIndex={0}
                onMouseEnter={() => setService(i)}
                onFocus={() => setService(i)}
                onClick={() => setService(i)}
              >
                <Pic id={s.photo} alt={s.alt} max={1400} sizes="(min-width: 900px) 50vw, 100vw" />
                <span className="ct-col__shade" aria-hidden="true" />
                <span className="ct-col__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ct-col__spine" aria-hidden="true">
                  {s.name}
                </span>
                <div className="ct-col__body">
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                  <ul>
                    {s.scope.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="ct-work" id="ct-projects">
          <div className="ct-head">
            <p className="ct-label" data-reveal>
              <span>03</span> Selected work
            </p>
            <h2 className="ct-h2" data-reveal>
              Handed over on the date <em>we promised.</em>
            </h2>
          </div>
          <article className="ct-feature" data-reveal>
            <div className="ct-feature__photo" data-scroll>
              <Pic id={FEATURED.photo} alt={FEATURED.alt} max={2600} sizes="100vw" />
              <Corners />
            </div>
            <div className="ct-block">
              <div className="ct-block__title">
                <span className="ct-tag">Featured project</span>
                <h3>{FEATURED.name}</h3>
                <p>{FEATURED.line}</p>
              </div>
              <dl className="ct-block__rows">
                {FEATURED.sheet.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
          <div className="ct-filter" role="group" aria-label="Filter projects">
            {KINDS.map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {k}
                <sup>{k === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.kind === k).length}</sup>
              </button>
            ))}
          </div>
          <div className="ct-grid" key={kind}>
            {projects.map((p, i) => (
              <article key={p.code} className="ct-card" data-size={SIZES[i] ?? 's'} style={{ '--ct-i': i } as CSSProperties}>
                <a className="ct-card__photo" href="#ct-projects" aria-label={\`\${p.name}, \${p.place}\`}>
                  <Pic id={p.photo} alt={p.alt} max={1400} sizes="(min-width: 900px) 50vw, 100vw" />
                  <span className="ct-card__code">{p.code}</span>
                  <span className="ct-card__view" aria-hidden="true">
                    View project
                    <Arrow />
                  </span>
                </a>
                <h3>{p.name}</h3>
                <p className="ct-card__meta">
                  <span>{p.kind}</span>
                  <span>{p.place}</span>
                  <span>{p.area}</span>
                  <span>
                    {p.weeks} wks · {p.year}
                  </span>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Method: the tower rises as you scroll */}
        <section className="ct-rise" id="ct-method" data-rise>
          <div className="ct-rise__stage">
            <div className="ct-rise__head">
              <p className="ct-label">
                <span>04</span> Method
              </p>
              <h2 className="ct-h2">
                Bare ground to keys in <em>six stages.</em>
              </h2>
            </div>
            <div className="ct-rise__body">
              <div className="ct-rise__drawing">
                <Tower progress={rise.progress} />
                <div className="ct-rise__meter">
                  <span>
                    Week <b>{String(week).padStart(2, '0')}</b> / 41
                  </span>
                  <span className="ct-meter" aria-hidden="true">
                    <i style={{ width: \`\${rise.progress * 100}%\` }} />
                  </span>
                </div>
              </div>
              <ol className="ct-steps">
                {PHASES.map((p, i) => (
                  <li key={p.title} data-done={!rise.pinned || i < phase || undefined} data-current={(rise.pinned && i === phase) || undefined}>
                    <span className="ct-steps__week">{p.week}</span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Drawing to built */}
        <section className="ct-plan">
          <div className="ct-head">
            <p className="ct-label" data-reveal>
              <span>05</span> Drawing to keys
            </p>
            <h2 className="ct-h2" data-reveal>
              The drawing is the promise. <em>The house is the proof.</em>
            </h2>
          </div>
          <div
            className="ct-plan__frame"
            ref={planFrame}
            data-reveal
            onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              movePlan(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging.current) movePlan(e.clientX);
            }}
            onPointerUp={() => {
              dragging.current = false;
            }}
            onPointerCancel={() => {
              dragging.current = false;
            }}
          >
            <Pic id={PHOTO.pool} alt="The finished house: white walls, tall glass and a pool" max={2600} sizes="100vw" />
            <div className="ct-plan__drawing" style={{ clipPath: \`inset(0 \${100 - plan}% 0 0)\` }} aria-hidden="true">
              <Pic id={PHOTO.pool} alt="" max={2600} sizes="100vw" />
              <span className="ct-plan__grid" />
              <span className="ct-plan__note ct-plan__note--a">Roof slab · +7.20</span>
              <span className="ct-plan__note ct-plan__note--b">Glazing type G-03</span>
              <span className="ct-plan__note ct-plan__note--c">Pool deck · ±0.00</span>
            </div>
            <span className="ct-plan__tag ct-plan__tag--l">Drawing A-201</span>
            <span className="ct-plan__tag ct-plan__tag--r">Built, 2025</span>
            <div
              className="ct-plan__handle"
              style={{ left: \`\${plan}%\` }}
              role="slider"
              tabIndex={0}
              aria-label="Compare the drawing with the finished house"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(plan)}
              onKeyDown={planKey}
            >
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </div>
          <dl className="ct-plan__rows">
            {[
              ['Project', 'Westcliff House'],
              ['Architect', 'Studio Lund'],
              ['Duration', '44 weeks'],
              ['Budget variance', '+0.9%'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Safety */}
        <section className="ct-safety" id="ct-safety">
          <figure className="ct-safety__photo" data-scroll>
            <Pic id={PHOTO.crew} alt="Two workers in hard hats and safety vests building a steel frame" max={1400} sizes="(min-width: 900px) 45vw, 100vw" />
            <Corners />
            <figcaption>Crew briefing at 6:45, on every site, every day</figcaption>
          </figure>
          <div className="ct-safety__body">
            <p className="ct-label" data-reveal>
              <span>06</span> Safety record
            </p>
            <p className="ct-safety__count" data-reveal>
              {now ? <CountUp value={safeDays} /> : '0'}
            </p>
            <p className="ct-safety__line" data-reveal>
              days since our last lost-time injury
              <span>{now ? \`and \${safeHours} h \${String(safeMinutes).padStart(2, '0')} min, still counting\` : 'and still counting'}</span>
            </p>
            <ul className="ct-safety__list">
              {SAFETY.map((s, i) => (
                <li key={s.name} data-reveal style={{ '--ct-i': i } as CSSProperties}>
                  <b>{s.name}</b>
                  <span>{s.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Client words */}
        <section className="ct-words" aria-label="What clients say">
          <span className="ct-words__mark" aria-hidden="true">
            “
          </span>
          <div className="ct-words__stack">
            {QUOTES.map((q, i) => (
              <figure key={q.name} className="ct-quote" data-on={quote === i || undefined} aria-hidden={quote !== i}>
                <blockquote>
                  <p>{q.text}</p>
                </blockquote>
                <figcaption>
                  <b>{q.name}</b>
                  <span>{q.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="ct-words__photo" data-reveal>
            {QUOTES.map((q, i) => (
              <Pic key={q.name} id={q.photo} alt={quote === i ? q.alt : ''} max={1400} sizes="(min-width: 900px) 32vw, 100vw" className={\`ct-pic\${quote === i ? ' ct-is-on' : ''}\`} />
            ))}
            <Corners />
            <span className="ct-words__tag">{QUOTES[quote]!.role.split(', ')[1]}</span>
          </div>
          <div className="ct-words__nav">
            {QUOTES.map((q, i) => (
              <button key={q.name} type="button" aria-pressed={quote === i} aria-label={\`Show what \${q.name} said\`} onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHeld(true)} onClick={() => setQuote(i)}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <i />
              </button>
            ))}
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 12 }} />
          </div>
        </section>

        {/* Quote sheet */}
        <section className="ct-estimate" id="ct-quote">
          <div className="ct-estimate__intro">
            <p className="ct-label" data-reveal>
              <span>07</span> Price your project
            </p>
            <h2 className="ct-h2" data-reveal>
              A rough price now. <em>A fixed one in five days.</em>
            </h2>
            <p className="ct-estimate__lead" data-reveal>
              Choose what you are building and how big it is. After one free visit to the site, we send a fixed, itemised price.
            </p>
            <ul className="ct-estimate__contact" data-reveal>
              <li>
                <span>Call</span>
                {PHONE}
              </li>
              <li>
                <span>Write</span>
                {EMAIL}
              </li>
            </ul>
          </div>
          {sent ? (
            <div className="ct-sheet ct-sheet--done" role="status">
              <Corners />
              <span className="ct-tag">Request {sent}</span>
              <h3>Thank you. Your request is in.</h3>
              <p>
                A project lead will call you within one working day to book a site visit for your {type.name.toLowerCase()} of{' '}
                {area.toLocaleString('en-US')} sq ft.
              </p>
              <button type="button" className="ct-btn ct-btn--line" onClick={() => setSent(null)}>
                Price another project
              </button>
            </div>
          ) : (
            <form className="ct-sheet" onSubmit={send}>
              <Corners />
              <div className="ct-sheet__head" aria-hidden="true">
                <span>Estimate sheet</span>
                <span>Rev. A</span>
              </div>
              <fieldset className="ct-field">
                <legend>
                  <i>1</i> What are you building?
                </legend>
                <div className="ct-seg">
                  {JOB_TYPES.map((t, i) => (
                    <button key={t.name} type="button" aria-pressed={job === i} onClick={() => setJob(i)}>
                      {t.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="ct-field">
                <label htmlFor="ct-area" className="ct-field__label">
                  <span>
                    <i>2</i> Floor area
                  </span>
                  <b>{area.toLocaleString('en-US')} sq ft</b>
                </label>
                <input
                  id="ct-area"
                  className="ct-range"
                  type="range"
                  min={0}
                  max={1000}
                  value={Math.round(sliderFromArea(area) * 1000)}
                  aria-valuetext={\`\${area.toLocaleString('en-US')} square feet\`}
                  onKeyDown={(e) => {
                    const by = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
                    if (!by) return;
                    e.preventDefault();
                    const step = area < 1000 ? 50 : area < 5000 ? 100 : 500;
                    setArea(Math.min(AREA_MAX, Math.max(AREA_MIN, area + by * step)));
                  }}
                  onChange={(e) => setArea(areaFromSlider(Number(e.target.value) / 1000))}
                  style={{ '--ct-fill': \`\${sliderFromArea(area) * 100}%\` } as CSSProperties}
                />
                <span className="ct-ruler" aria-hidden="true">
                  <span>200</span>
                  <span>2,000</span>
                  <span>20,000</span>
                </span>
              </div>
              <fieldset className="ct-field">
                <legend>
                  <i>3</i> Finish
                </legend>
                <div className="ct-seg">
                  {FINISHES.map((f, i) => (
                    <button key={f.name} type="button" aria-pressed={finish === i} onClick={() => setFinish(i)}>
                      {f.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="ct-field">
                <legend>
                  <i>4</i> When do you want to start?
                </legend>
                <div className="ct-seg">
                  {STARTS.map((s, i) => (
                    <button key={s} type="button" aria-pressed={start === i} onClick={() => setStart(i)}>
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <dl className="ct-calc" aria-live="polite">
                <div>
                  <dt>Rate</dt>
                  <dd>
                    \${Math.round(type.rate[0] * factor)} to \${Math.round(type.rate[1] * factor)} / sq ft
                  </dd>
                </div>
                <div>
                  <dt>Build time</dt>
                  <dd>about {weeks} weeks</dd>
                </div>
                <div className="ct-calc__total">
                  <dt>Rough price</dt>
                  <dd>
                    {money(low)} to {money(high)}
                  </dd>
                </div>
              </dl>
              <div className="ct-inputs">
                <label>
                  <span>Name</span>
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  <span>Phone (optional)</span>
                  <input name="phone" type="tel" autoComplete="tel" />
                </label>
              </div>
              <button type="submit" className="ct-btn ct-btn--accent ct-sheet__send">
                Ask for a fixed price
                <Arrow />
              </button>
              <p className="ct-sheet__note">A rough guide from our 2026 prices, not an offer. Taxes and permit fees are extra.</p>
            </form>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="ct-foot">
        <div className="ct-foot__cta" data-scroll>
          <Pic id={PHOTO.dusk} alt="" max={2600} sizes="100vw" />
          <div className="ct-foot__cta-body">
            <h2>
              Let’s build something <em>that outlasts us.</em>
            </h2>
            <a className="ct-btn ct-btn--accent" href="#ct-quote">
              Book a site visit
              <Arrow />
            </a>
          </div>
        </div>
        <div className="ct-foot__grid">
          <div className="ct-foot__about">
            <a className="ct-brand" href="#ct-top">
              <Mark />
              <span>{brand}</span>
            </a>
            <p>General contractor for homes, commercial fit-outs and renovation. Building in the Pacific Northwest since 1998.</p>
          </div>
          <ul className="ct-foot__offices">
            {OFFICES.map((o) => (
              <li key={o.city}>
                <b>{o.city}</b>
                <span>{o.street}</span>
                <span className="ct-foot__time">
                  <i aria-hidden="true" />
                  {now
                    ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: o.zone }).format(now)
                    : '--:--'}{' '}
                  local time
                </span>
              </li>
            ))}
          </ul>
          {FOOTER_LINKS.map((c) => (
            <div key={c.title} className="ct-foot__col">
              <b>{c.title}</b>
              <ul>
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#ct-top">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Wordmark text={brand} />
        <div className="ct-foot__base">
          <span>
            © {now ? now.getFullYear() : 2026} {brand}
          </span>
          <span>{LICENCE}</span>
          <a href="#ct-top">
            Back to ground · EL ±0.00
            <Arrow className="ct-arrow ct-arrow--up" />
          </a>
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