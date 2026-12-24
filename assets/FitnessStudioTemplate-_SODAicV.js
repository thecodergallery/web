var e=`import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from 'react';
import './FitnessStudioTemplate.css';

/**
 * FitnessStudioTemplate — a whole site for a bold fitness studio, with
 * sections made only for it: a navbar that shows the class running right
 * now, a full-screen hero that plays like a film (or your own video), a
 * disciplines band, programs with an intensity meter, a live weekly class
 * schedule with day tabs, filters, spots left and booking, coaches on cards
 * that turn over, member results that count up, membership pricing with a
 * monthly or yearly switch, a gallery of the floor, member quotes, questions
 * and answers, a free-week sign-up and a footer with live hours and the
 * name across the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Big Shoulders Display and Manrope from Google Fonts (set
 * fonts={false} to load your own).
 */
export interface FitnessStudioTemplateProps {
  /** Studio name, used in the navbar, the copy and the big footer wordmark. */
  brand?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for buttons, meters and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Set to 'none' to drop the decorative gradients. */
  decoration?: 'default' | 'none';
  /** Optional video file for the hero background. Without it the hero plays a photo reel. */
  videoSrc?: string | undefined;
  /** Load Big Shoulders Display and Manrope from Google Fonts. */
  fonts?: boolean;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null> | undefined;
  /**
   * Called for every form on the page with the form's name and its values. Return a promise to wait for your server and
   * throw to show an error. Without it the page says that nothing was sent.
   */
  onSubmit?: (form: string, values: Record<string, string>) => void | Promise<void>;
  className?: string;
}

const PHOTO = {
  hero: '1534438327276-14e5300c3a48',
  strength: '1541534741688-6078c6bfb5c5',
  hiit: '1599058917765-a780eda07a3e',
  boxing: '1517438322307-e67111335449',
  ring: '1495555687398-3f50d6e79e1e',
  ride: '1520877880798-5ee004e3f11e',
  flow: '1544367567-0f2fcb009e0b',
  recovery: '1518611012118-696072aa579a',
  pushup: '1594737625785-a6cbdabd333c',
  squat: '1574680096145-d05b474e2155',
  dumbbell: '1532384748853-8f54a8f476e2',
  dumbbells: '1576678927484-cc907957088c',
  floor: '1593079831268-3381b0db4a77',
  studio: '1518310383802-640c2de311b2',
  maya: '1548690312-e3b507d8c110',
  leo: '1567013127542-490d757e51fc',
  priya: '1550345332-09e3ac987658',
  diego: '1611672585731-fa10603fb9e0',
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

const PHONE = '+1 (416) 555-0187';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Toronto';
const STREET = '88 Foundry Lane, unit 2';
const CITY = 'Toronto, ON M6K 1X9';

const NAV = [
  { label: 'Programs', href: '#kn-programs' },
  { label: 'Schedule', href: '#kn-schedule' },
  { label: 'Coaches', href: '#kn-coaches' },
  { label: 'Membership', href: '#kn-membership' },
  { label: 'Visit', href: '#kn-visit' },
];

/** Opening hours in minutes from midnight, Sunday first. */
const HOURS: [number, number][] = [
  [480, 1140],
  [330, 1320],
  [330, 1320],
  [330, 1320],
  [330, 1320],
  [330, 1260],
  [420, 1140],
];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** Schedule tabs run Monday to Sunday. */
const WEEK = [1, 2, 3, 4, 5, 6, 0];

type Kind = 'strength' | 'hiit' | 'boxing' | 'ride' | 'flow' | 'recovery';

const PROGRAMS: { key: Kind; name: string; line: string; text: string; level: number; length: string; burn: string; photo: string; alt: string }[] = [
  {
    key: 'strength',
    name: 'Strength',
    line: 'Barbells, coached',
    text: 'Small groups on the platforms, a coach on every lift and a plan that adds weight week by week.',
    level: 4,
    length: '55 min',
    burn: '450 kcal',
    photo: PHOTO.strength,
    alt: 'A woman gripping a loaded barbell in the rack',
  },
  {
    key: 'hiit',
    name: 'HIIT',
    line: 'Short, sharp, done',
    text: 'Intervals on rowers, sleds and the floor, timed to the beat. You will hate the last round and love the rest.',
    level: 5,
    length: '40 min',
    burn: '620 kcal',
    photo: PHOTO.hiit,
    alt: 'A man swinging heavy battle ropes on the gym floor',
  },
  {
    key: 'boxing',
    name: 'Boxing',
    line: 'Pads, bags, footwork',
    text: 'Real technique from coaches who fought, then rounds on the bags. Gloves and wraps are on us for your first month.',
    level: 4,
    length: '50 min',
    burn: '580 kcal',
    photo: PHOTO.boxing,
    alt: 'A coach holding pads for a boxer in white gloves',
  },
  {
    key: 'ride',
    name: 'Ride',
    line: 'Lights down, legs up',
    text: 'Forty-five minutes on the bikes with the lights down, a live leaderboard and a playlist built for every climb.',
    level: 3,
    length: '45 min',
    burn: '520 kcal',
    photo: PHOTO.ride,
    alt: 'A row of riders on indoor bikes in a class',
  },
  {
    key: 'flow',
    name: 'Flow',
    line: 'Strong, slow yoga',
    text: 'Heated vinyasa that builds real strength in your hips and shoulders, with time to breathe at the end.',
    level: 2,
    length: '60 min',
    burn: '300 kcal',
    photo: PHOTO.flow,
    alt: 'A woman holding a low lunge yoga pose at sunset',
  },
  {
    key: 'recovery',
    name: 'Recovery',
    line: 'Mobility and breath',
    text: 'Rollers, bands and long holds for tired legs and stiff backs. The class most members wish they had found sooner.',
    level: 1,
    length: '35 min',
    burn: '150 kcal',
    photo: PHOTO.recovery,
    alt: 'A class stretching on mats in a bright room',
  },
];

const COACHES = [
  {
    key: 'maya',
    name: 'Maya Okafor',
    role: 'Head of strength',
    photo: PHOTO.maya,
    alt: 'Coach Maya with battle ropes over her shoulders',
    quote: 'Lift with good form, then lift a little more.',
    tags: ['Powerlifting', 'Women’s strength', 'Return from injury'],
    since: 'Coaching since 2014',
  },
  {
    key: 'leo',
    name: 'Leo Brandt',
    role: 'Boxing lead',
    photo: PHOTO.leo,
    alt: 'Coach Leo training in the gym',
    quote: 'Fast hands come from slow practice.',
    tags: ['Amateur champion', 'Pad work', 'Conditioning'],
    since: '42 amateur fights',
  },
  {
    key: 'priya',
    name: 'Priya Nair',
    role: 'Flow and recovery',
    photo: PHOTO.priya,
    alt: 'Coach Priya in black and white, mid workout',
    quote: 'Strong is also knowing when to rest.',
    tags: ['500h yoga teacher', 'Mobility', 'Breath work'],
    since: 'Teaching since 2016',
  },
  {
    key: 'diego',
    name: 'Diego Santos',
    role: 'Ride and HIIT',
    photo: PHOTO.diego,
    alt: 'Coach Diego between sets in the gym',
    quote: 'The last minute is where you change.',
    tags: ['Endurance', 'Cycling', 'Interval design'],
    since: 'Ex pro cyclist',
  },
];
type CoachKey = (typeof COACHES)[number]['key'];

/** The base week: each row is [start minutes, class, coach, length, room, places]. */
const BASE: [number, Kind, CoachKey, number, string, number][] = [
  [360, 'ride', 'diego', 45, 'Ride room', 24],
  [420, 'strength', 'maya', 55, 'Platforms', 12],
  [720, 'hiit', 'diego', 40, 'The floor', 20],
  [1050, 'boxing', 'leo', 50, 'Ring room', 16],
  [1110, 'strength', 'maya', 55, 'Platforms', 12],
  [1155, 'flow', 'priya', 60, 'Studio two', 22],
  [1215, 'recovery', 'priya', 35, 'Studio two', 18],
];
const WEEKEND: [number, Kind, CoachKey, number, string, number][] = [
  [480, 'ride', 'diego', 45, 'Ride room', 24],
  [540, 'hiit', 'diego', 40, 'The floor', 20],
  [600, 'boxing', 'leo', 50, 'Ring room', 16],
  [660, 'strength', 'maya', 55, 'Platforms', 12],
  [960, 'flow', 'priya', 60, 'Studio two', 22],
];

interface Session {
  id: string;
  start: number;
  kind: Kind;
  coach: CoachKey;
  length: number;
  room: string;
  places: number;
  taken: number;
}

/** Classes for a weekday (0 is Sunday). The same each week, with some places already taken. */
function sessionsFor(day: number): Session[] {
  const rows = day === 0 || day === 6 ? WEEKEND : BASE;
  return rows
    .filter((_, i) => !(day === 3 && i === 2) && !(day === 5 && i === 6))
    .map(([start, kind, coach, length, room, places], i) => {
      const seed = (day * 37 + i * 11 + start) % 97;
      const taken = seed % 5 === 0 ? places : Math.min(places, Math.round((places * (35 + (seed % 60))) / 100));
      return { id: \`\${day}-\${start}\`, start, kind, coach, length, room, places, taken };
    });
}

const STORIES = [
  { name: 'Hannah, 34', what: 'Deadlift', from: 55, to: 120, unit: 'kg', time: 'in 9 months', photo: PHOTO.squat, alt: 'A woman lifting a barbell, in black and white' },
  { name: 'Marcus, 41', what: '5 km row', from: 24, to: 19, unit: 'min', time: 'in 14 weeks', photo: PHOTO.pushup, alt: 'A man doing push-ups on a pair of dumbbells' },
  { name: 'Ana, 28', what: 'Classes a month', from: 4, to: 18, unit: '', time: 'since joining', photo: PHOTO.dumbbell, alt: 'A woman training with a dumbbell' },
];

const NUMBERS = [
  { value: 52, suffix: '', label: 'classes every week' },
  { value: 12, suffix: '', label: 'coaches on the floor' },
  { value: 4.9, suffix: '', label: 'average member rating', decimals: 1 },
  { value: 93, suffix: '%', label: 'still training after a year' },
];

const PLANS = [
  {
    name: 'Ten pack',
    note: 'For busy weeks',
    month: 180,
    year: 180,
    unit: '10 classes',
    fixed: true,
    perks: ['Any class, any coach', 'Valid for 3 months', 'Share with a friend', 'Towel and lockers'],
    featured: false,
  },
  {
    name: 'Unlimited',
    note: 'Most members',
    month: 189,
    year: 157,
    unit: 'a month',
    fixed: false,
    perks: ['Every class, every day', 'Book 14 days ahead', 'Two guest passes a month', 'A progress check each quarter', 'Freeze up to 8 weeks'],
    featured: true,
  },
  {
    name: 'Kinetik Black',
    note: 'Coached all the way',
    month: 269,
    year: 224,
    unit: 'a month',
    fixed: false,
    perks: ['Everything in Unlimited', 'A coach and a plan made for you', 'Monthly body scan', 'Recovery room any time', 'Priority on full classes'],
    featured: false,
  },
];

const GALLERY = [
  { photo: PHOTO.floor, alt: 'The main training floor with rows of machines', caption: 'The floor', size: 'wide' },
  { photo: PHOTO.ride, alt: 'Riders on the bikes in the ride room', caption: 'Ride room', size: 'base' },
  { photo: PHOTO.ring, alt: 'Two boxers sparring in the ring room', caption: 'Ring room', size: 'tall' },
  { photo: PHOTO.studio, alt: 'A dumbbell class in the bright brick studio', caption: 'Studio two', size: 'base' },
  { photo: PHOTO.dumbbells, alt: 'Dumbbells racked in a long row', caption: 'Free weights', size: 'wide' },
];

const QUOTES = [
  {
    text: 'I walked in unable to do a push-up. Eight months later I am doing them on the rings, and the coaches still know my name every morning.',
    name: 'Jordan P.',
    since: 'Member since 2024',
  },
  {
    text: 'The 6 AM ride is the best hour of my day. The room is dark, the music is loud and nobody cares what you look like.',
    name: 'Selin K.',
    since: 'Member since 2023',
  },
  {
    text: 'I tried four gyms before this one. Here the classes are small enough that someone actually fixes your form.',
    name: 'Tomás R.',
    since: 'Member since 2025',
  },
  {
    text: 'Leo’s boxing class is the only thing that fully clears my head after work. I have not missed a Thursday in a year.',
    name: 'Grace L.',
    since: 'Member since 2024',
  },
];

const FAQ = [
  {
    q: 'I have never trained before. Is this for me?',
    a: 'Yes. Every class has an easier and a harder version of each move, and your first visit starts with a 15 minute walk-through with a coach.',
  },
  {
    q: 'What happens in the free week?',
    a: 'Seven days of any class you like, a locker, a towel and one progress check. No card needed, and nothing renews on its own.',
  },
  {
    q: 'Can I pause my membership?',
    a: 'Unlimited and Black members can freeze for up to eight weeks a year for travel, injury or anything else. Just tell the front desk.',
  },
  {
    q: 'How far ahead can I book?',
    a: 'Members book 14 days ahead, ten-pack holders 7 days. Cancel up to 4 hours before a class to keep your place for someone else.',
  },
  {
    q: 'Is there parking and somewhere to shower?',
    a: 'Free parking behind the building after 5 PM and on weekends, plus eight private showers with towels and products.',
  },
];

const KIND_NAMES: Record<Kind, string> = {
  strength: 'Strength',
  hiit: 'HIIT',
  boxing: 'Boxing',
  ride: 'Ride',
  flow: 'Flow',
  recovery: 'Recovery',
};

const REEL = [
  { photo: PHOTO.hero, label: 'Opening the floor, 5:30 AM' },
  { photo: PHOTO.strength, label: 'Strength, the heavy day' },
  { photo: PHOTO.boxing, label: 'Boxing, round six' },
  { photo: PHOTO.ride, label: 'Ride, lights down' },
];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Manrope:wght@400;500;600;700&display=swap';

function useFonts(on: boolean) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

function textOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#0b0b0c';
  const n = parseInt(m[1]!, 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  // Pick whichever of near-black and white reads better on the accent.
  return (l + 0.05) / 0.0535 >= 1.05 / (l + 0.05) ? '#0b0b0c' : '#ffffff';
}

function clock(m: number) {
  const h = Math.floor(m / 60) % 24;
  const min = m % 60;
  return \`\${h % 12 || 12}:\${String(min).padStart(2, '0')} \${h < 12 ? 'AM' : 'PM'}\`;
}

/** The studio's own day and time, read in its time zone. Unknown until the page is running. */
function useStudioClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  if (!now) return { known: false, weekday: -1, minutes: 0 };
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
    timeZone: ZONE,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return {
    known: true,
    weekday: DAY_SHORT.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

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

/** Sets --kn-p (0 to 1) on every [data-scroll] element as it passes through the view. */
function useScrollProgress(
  root: RefObject<HTMLElement | null>,
  scrollContainer: RefObject<HTMLElement | null> | undefined,
  onScrolled: (scrolled: boolean) => void,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--kn-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--kn-p', Math.min(1, Math.max(0, p)).toFixed(4));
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

/** A number that counts up once it scrolls into view. */
function Count({
  value,
  decimals = 0,
  suffix = '',
  scrollContainer,
}: {
  value: number;
  decimals?: number | undefined;
  suffix?: string | undefined;
  scrollContainer?: RefObject<HTMLElement | null> | undefined;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = requestAnimationFrame(() => setShown(0));
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const begin = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, Math.max(0, (t - begin) / 1400));
          setShown(value * (1 - Math.pow(1 - k, 3)));
          if (k < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { root: scrollContainer?.current ?? null, threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, scrollContainer]);
  return (
    <span ref={ref}>
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** The studio's mark: three rising bars, like a level meter. */
function Mark() {
  return (
    <svg className="fitness-template__mark" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M3 25 L9 25 L12 15 L6 15 Z" />
      <path d="M10.5 25 L16.5 25 L21 9 L15 9 Z" />
      <path d="M18 25 L24 25 L27 3 L21 3 Z" />
    </svg>
  );
}

/** Intensity from 1 to 5, drawn as five rising bars. */
function Meter({ level, label = true }: { level: number; label?: boolean }) {
  return (
    <span className="fitness-template__meter" role="img" aria-label={\`Intensity \${level} of 5\`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} data-on={n <= level ? '' : undefined} style={{ '--kn-i': n } as CSSProperties} />
      ))}
      {label ? <b aria-hidden="true">{level}/5</b> : null}
    </span>
  );
}

/** The brand name, stretched to fill the full width of the footer. */
function Wordmark({ text }: { text: string }) {
  const ref = useRef<SVGTextElement>(null);
  const [box, setBox] = useState('0 -80 1000 100');
  useLayoutEffect(() => {
    const fit = () => {
      const b = ref.current?.getBBox();
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);
    };
    fit();
    document.fonts?.ready.then(fit);
    // The display font can arrive after the first fit, so measure again when it does.
    document.fonts?.addEventListener('loadingdone', fit);
    return () => document.fonts?.removeEventListener('loadingdone', fit);
  }, [text]);
  return (
    <svg className="fitness-template__wordmark" viewBox={box} aria-hidden="true">
      <text ref={ref} x="0" y="0">
        {text.toUpperCase()}
      </text>
    </svg>
  );
}

/** A running timecode for the hero, like the corner of a camera. */
function Timecode() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const begin = performance.now();
    const id = window.setInterval(() => setT(Math.floor((performance.now() - begin) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = 754 + t;
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <span className="fitness-template__timecode" aria-hidden="true">
      <i />
      REC {pad(Math.floor(s / 3600))}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}
    </span>
  );
}

/** The film dialog: a short reel of the studio with play, pause and chapters. */
function Film({ open, onClose, videoSrc }: { open: boolean; onClose: () => void; videoSrc?: string | undefined }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setChapter(0);
      setProgress(0);
      setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open || !playing || videoSrc) return;
    let frame = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const step = (t - last) / 4200;
      last = t;
      setProgress((p) => {
        const next = p + step;
        if (next >= 1) {
          setChapter((c) => (c + 1) % REEL.length);
          return 0;
        }
        return next;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [open, playing, videoSrc]);

  const current = REEL[chapter]!;
  return (
    <dialog
      ref={ref}
      className="fitness-template__film"
      aria-label="Studio film"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="fitness-template__film-frame">
        {videoSrc ? (
          <video src={videoSrc} controls autoPlay playsInline className="fitness-template__film-video" />
        ) : (
          <>
            {REEL.map((r, i) => (
              <img
                key={r.photo}
                src={photo(r.photo, 1800)}
                alt={i === chapter ? r.label : ''}
                data-on={i === chapter ? '' : undefined}
                data-playing={playing ? '' : undefined}
                loading="lazy"
                decoding="async"
              />
            ))}
            <p className="fitness-template__film-caption" aria-live="polite">
              <span>{String(chapter + 1).padStart(2, '0')}</span> {current.label}
            </p>
            <div className="fitness-template__film-bar">
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <rect x="4" y="3" width="4" height="14" />
                    <rect x="12" y="3" width="4" height="14" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 3 L17 10 L5 17 Z" />
                  </svg>
                )}
              </button>
              <ol>
                {REEL.map((r, i) => (
                  <li key={r.photo}>
                    <button
                      type="button"
                      aria-label={\`Chapter \${i + 1}: \${r.label}\`}
                      aria-current={i === chapter ? 'true' : undefined}
                      onClick={() => {
                        setChapter(i);
                        setProgress(0);
                      }}
                    >
                      <i style={{ transform: \`scaleX(\${i < chapter ? 1 : i === chapter ? progress : 0})\` }} />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
        <button type="button" className="fitness-template__film-close" onClick={onClose} aria-label="Close the film">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4 L16 16 M16 4 L4 16" />
          </svg>
        </button>
      </div>
    </dialog>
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

export default function FitnessStudioTemplate({
  brand = 'Kinetik',
  theme = 'dark',
  accent = '#D4FF3F',
  decoration = 'default',
  videoSrc,
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: FitnessStudioTemplateProps) {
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

  const trial = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [film, setFilm] = useState(false);
  const [picked, setDay] = useState<number | null>(null);
  const [filter, setFilter] = useState<Kind | 'all'>('all');
  const [booked, setBooked] = useState<string[]>([]);
  const [bookNote, setBookNote] = useState('');
  const [flipped, setFlipped] = useState('');
  const [yearly, setYearly] = useState(false);
  const [quote, setQuote] = useState(0);
  const [goal, setGoal] = useState<Kind>('strength');
  const [sent, setSent] = useState('');
  const [joined, setJoined] = useState(false);
  const studio = useStudioClock();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);


  // The class running right now, or the next one today.
  const todays = studio.known ? sessionsFor(studio.weekday) : [];
  const running = todays.find((s) => studio.minutes >= s.start && studio.minutes < s.start + s.length);
  const next = todays.find((s) => s.start > studio.minutes);
  const live = running
    ? \`\${KIND_NAMES[running.kind]} on now\`
    : next
      ? \`Next: \${KIND_NAMES[next.kind]} \${clock(next.start)}\`
      : studio.known
        ? 'Classes again tomorrow'
        : 'Classes from 5:30 AM';
  const hours = studio.known ? HOURS[studio.weekday]! : null;
  const open = !!hours && studio.minutes >= hours[0] && studio.minutes < hours[1];

  // The schedule opens on today, once the page knows the studio's day.
  const day = picked ?? (studio.known ? studio.weekday : 1);
  const list = sessionsFor(day).filter((s) => filter === 'all' || s.kind === filter);
  const past = (s: Session) => studio.known && day === studio.weekday && s.start + s.length <= studio.minutes;

  const book = (s: Session) => {
    const mine = booked.includes(s.id);
    const full = s.taken >= s.places;
    setBooked((b) => (mine ? b.filter((x) => x !== s.id) : [...b, s.id]));
    setBookNote(
      mine
        ? \`\${KIND_NAMES[s.kind]} at \${clock(s.start)} cancelled.\`
        : full
          ? \`You are on the waitlist for \${KIND_NAMES[s.kind]} at \${clock(s.start)}.\`
          : \`Booked: \${KIND_NAMES[s.kind]} on \${DAY_NAMES[day]} at \${clock(s.start)}.\`,
    );
  };

  const startTrial = (kind?: Kind) => {
    if (kind) setGoal(kind);
    setSent('');
    setMenu(false);
    trial.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim().split(' ')[0] || 'there';
    void deliver('trial', e.currentTarget, { goal: KIND_NAMES[goal] }, () =>
      setSent(\`See you soon, \${name}. Your free week of \${KIND_NAMES[goal]} and everything else starts on your first visit.\`),
    );
  };

  const style = {
    '--kn-accent': \`var(--cg-accent, \${accent})\`,
    '--kn-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
  } as CSSProperties;

  const q = QUOTES[quote]!;

  return (
    <div ref={root} className={\`fitness-template \${className}\`} data-theme={theme} style={style}>
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav
        className="fitness-template__nav"
        data-scrolled={scrolled ? '' : undefined}
        data-open={menu ? '' : undefined}
        aria-label="Main"
      >
        <a href="#kn-top" className="fitness-template__brand" onClick={() => setMenu(false)}>
          <Mark />
          <span>{brand}</span>
        </a>
        <ul className="fitness-template__nav-links">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a href="#kn-schedule" className="fitness-template__live" data-on={running ? '' : undefined}>
          <i aria-hidden="true" />
          {live}
        </a>
        <button type="button" className="fitness-template__nav-cta" onClick={() => startTrial()}>
          Book a class
        </button>
        <button
          type="button"
          className="fitness-template__burger"
          data-menu-button="" aria-expanded={menu}
          aria-controls="kn-sheet"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          onClick={() => setMenu((m) => !m)}
        >
          <i />
          <i />
        </button>
        <div id="kn-sheet" className="fitness-template__sheet" hidden={!menu}>
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--kn-i': i } as CSSProperties}>
                <a href={n.href} onClick={() => setMenu(false)}>
                  <span>0{i + 1}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="fitness-template__button" onClick={() => startTrial()}>
            Start your free week
          </button>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <header id="kn-top" className="fitness-template__hero" data-scroll>
        <div className="fitness-template__hero-media" aria-hidden="true">
          {videoSrc ? (
            <video src={videoSrc} poster={photo(PHOTO.hero, 1800)} autoPlay muted loop playsInline />
          ) : (
            REEL.map((r, i) => (
              <img
                key={r.photo}
                src={photo(r.photo, 1800)}
                srcSet={srcSet(r.photo)}
                sizes="100vw"
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ '--kn-i': i, animationPlayState: held ? 'paused' : undefined } as CSSProperties}
              />
            ))
          )}
        </div>
        <div className="fitness-template__hero-grain" aria-hidden="true" />
        <div className="fitness-template__hero-top">
          <Timecode />
          <span>
            {STREET.split(',')[0]}, {CITY.split(',')[0]}
          </span>
        </div>
        <div className="fitness-template__hero-body">
          <p className="fitness-template__eyebrow fitness-template__eyebrow--on-dark">Strength, boxing, ride and flow</p>
          <h1 className="fitness-template__hero-title">
            <span style={{ '--kn-i': 0 } as CSSProperties}>Train</span>
            <span style={{ '--kn-i': 1 } as CSSProperties}>
              <em>louder</em>.
            </span>
          </h1>
          <div className="fitness-template__hero-row">
            <p>
              {brand} is a coached studio for people who want to get properly strong, sweat hard and still be smiling on the way out.
              Small classes, real coaches, no mirrors full of selfies.
            </p>
            <div className="fitness-template__hero-actions">
              <button type="button" className="fitness-template__button" onClick={() => startTrial()}>
                Start your free week
              </button>
              <button type="button" className="fitness-template__play" onClick={() => setFilm(true)}>
                <span aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M6 3.5 L16.5 10 L6 16.5 Z" />
                  </svg>
                </span>
                Watch the film
              </button>
            </div>
          </div>
        </div>
        <dl className="fitness-template__hero-stats">
          {NUMBERS.slice(0, 3).map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>
                <Count value={n.value} decimals={n.decimals} suffix={n.suffix} scrollContainer={scrollContainer} />
              </dd>
            </div>
          ))}
          <div>
            <dt>Today</dt>
            <dd className="fitness-template__hero-today">{studio.known ? (open ? 'Open' : 'Closed') : 'Open daily'}</dd>
          </div>
        </dl>
      </header>
      <Film open={film} onClose={() => setFilm(false)} videoSrc={videoSrc} />

      {/* ── Disciplines band ───────────────────────────────── */}
      <section className="fitness-template__band" aria-label="Disciplines">
        {[0, 1].map((row) => (
          <div key={row} className="fitness-template__band-row" data-row={row}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || row === 1 ? true : undefined} style={{ animationPlayState: held ? 'paused' : undefined }}>
                {(row === 0
                  ? ['Strength', 'HIIT', 'Boxing', 'Ride', 'Flow', 'Recovery']
                  : ['Lift heavy', 'Breathe deep', 'Hit harder', 'Ride fast', 'Rest well', 'Show up']
                ).map((w) => (
                  <li key={w}>
                    {w}
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
                    </svg>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px calc(2% + 16px)' }}>
          <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
        </div>
      </section>

      {/* ── Programs ───────────────────────────────────────── */}
      <section id="kn-programs" className="fitness-template__section" aria-labelledby="kn-programs-title">
        <div className="fitness-template__head" data-reveal>
          <p className="fitness-template__eyebrow">01 / Programs</p>
          <h2 id="kn-programs-title" className="fitness-template__title">
            Six ways to <em>sweat</em>.
          </h2>
          <p className="fitness-template__lead">Pick the one you love, or mix them all. Every class shows how hard it hits before you book.</p>
        </div>
        <ul className="fitness-template__programs">
          {PROGRAMS.map((p, i) => (
            <li key={p.key} className="fitness-template__program" data-reveal style={{ '--kn-i': i % 3 } as CSSProperties}>
              <figure>
                <img
                  src={photo(p.photo, 900, 675)}
                  srcSet={\`\${photo(p.photo, 600, 450)} 600w, \${photo(p.photo, 900, 675)} 900w, \${photo(p.photo, 1200, 900)} 1200w\`}
                  sizes="(max-width: 700px) 100vw, 33vw"
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="fitness-template__program-num" aria-hidden="true">
                  0{i + 1}
                </span>
              </figure>
              <div className="fitness-template__program-body">
                <p className="fitness-template__program-line">{p.line}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <dl>
                  <div>
                    <dt>Intensity</dt>
                    <dd>
                      <Meter level={p.level} />
                    </dd>
                  </div>
                  <div>
                    <dt>Length</dt>
                    <dd>{p.length}</dd>
                  </div>
                  <div>
                    <dt>Burn</dt>
                    <dd>{p.burn}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="fitness-template__text-link"
                  onClick={() => {
                    setFilter(p.key);
                    document.getElementById('kn-schedule')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  See {p.name} times
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10 H15 M11 5 L16 10 L11 15" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Schedule ───────────────────────────────────────── */}
      <section id="kn-schedule" className="fitness-template__section fitness-template__schedule" aria-labelledby="kn-schedule-title">
        <div className="fitness-template__head fitness-template__head--row" data-reveal>
          <div>
            <p className="fitness-template__eyebrow">02 / This week</p>
            <h2 id="kn-schedule-title" className="fitness-template__title">
              Class <em>schedule</em>
            </h2>
          </div>
          <p className="fitness-template__lead">Times are studio time in Toronto. Tap Book to hold a place, and tap again to cancel.</p>
        </div>

        <div className="fitness-template__days" role="tablist" aria-label="Day of the week">
          {WEEK.map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              id={\`kn-day-\${d}\`}
              aria-selected={d === day}
              aria-controls="kn-day-panel"
              tabIndex={d === day ? 0 : -1}
              onClick={() => setDay(d)}
              onKeyDown={(e) => {
                const at = WEEK.indexOf(d);
                const go = e.key === 'ArrowRight' ? at + 1 : e.key === 'ArrowLeft' ? at - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? 6 : null;
                if (go === null) return;
                e.preventDefault();
                const target = WEEK[(go + 7) % 7]!;
                setDay(target);
                (e.currentTarget.parentElement?.querySelector(\`#kn-day-\${target}\`) as HTMLElement | null)?.focus();
              }}
            >
              <span>{DAY_SHORT[d]}</span>
              {studio.known && d === studio.weekday ? <small>Today</small> : <small aria-hidden="true">&nbsp;</small>}
            </button>
          ))}
        </div>

        <fieldset className="fitness-template__filters">
          <legend>Show</legend>
          {(['all', ...PROGRAMS.map((p) => p.key)] as (Kind | 'all')[]).map((k) => (
            <label key={k} data-on={filter === k ? '' : undefined}>
              <input type="radio" name="kn-filter" value={k} checked={filter === k} onChange={() => setFilter(k)} />
              {k === 'all' ? 'All classes' : KIND_NAMES[k]}
            </label>
          ))}
        </fieldset>

        <div id="kn-day-panel" role="tabpanel" aria-labelledby={\`kn-day-\${day}\`} className="fitness-template__rows">
          {list.length === 0 ? (
            <p className="fitness-template__empty">
              No {filter === 'all' ? '' : KIND_NAMES[filter]} classes on {DAY_NAMES[day]}.{' '}
              <button type="button" className="fitness-template__text-link" onClick={() => setFilter('all')}>
                Show every class
              </button>
            </p>
          ) : (
            <ul>
              {list.map((s) => {
                const coach = COACHES.find((c) => c.key === s.coach)!;
                const mine = booked.includes(s.id);
                const taken = s.taken + (mine && s.taken < s.places ? 1 : 0);
                const left = s.places - taken;
                const full = s.taken >= s.places;
                const done = past(s);
                const level = PROGRAMS.find((p) => p.key === s.kind)!.level;
                return (
                  <li key={s.id} className="fitness-template__row" data-kind={s.kind} data-done={done ? '' : undefined}>
                    <p className="fitness-template__row-time">
                      <b>{clock(s.start)}</b>
                      <span>{s.length} min</span>
                    </p>
                    <div className="fitness-template__row-class">
                      <h3>{KIND_NAMES[s.kind]}</h3>
                      <p>{s.room}</p>
                    </div>
                    <p className="fitness-template__row-coach">
                      <img src={photo(coach.photo, 96, 96)} alt="" loading="lazy" decoding="async" />
                      <span>{coach.name}</span>
                    </p>
                    <Meter level={level} label={false} />
                    <p className="fitness-template__row-spots" data-low={left <= 3 ? '' : undefined}>
                      <span className="fitness-template__row-bar" aria-hidden="true">
                        <i style={{ transform: \`scaleX(\${taken / s.places})\` }} />
                      </span>
                      {full ? (mine ? 'On the waitlist' : 'Full') : left === 0 ? 'Last place is yours' : \`\${left} of \${s.places} left\`}
                    </p>
                    <button
                      type="button"
                      className="fitness-template__book"
                      aria-pressed={mine}
                      disabled={done}
                      aria-label={\`\${mine ? 'Cancel' : full ? 'Join the waitlist for' : 'Book'} \${KIND_NAMES[s.kind]} at \${clock(s.start)} with \${coach.name}\`}
                      onClick={() => book(s)}
                    >
                      {done ? 'Done' : mine ? (full ? 'Waitlisted' : 'Booked') : full ? 'Waitlist' : 'Book'}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <p className="fitness-template__sr" aria-live="polite">
          {bookNote}
        </p>
      </section>

      {/* ── Coaches ────────────────────────────────────────── */}
      <section id="kn-coaches" className="fitness-template__section" aria-labelledby="kn-coaches-title">
        <div className="fitness-template__head" data-reveal>
          <p className="fitness-template__eyebrow">03 / Coaches</p>
          <h2 id="kn-coaches-title" className="fitness-template__title">
            The people who <em>push</em> you.
          </h2>
          <p className="fitness-template__lead">Every coach holds a real qualification and teaches at least ten classes a week. Turn a card to meet them.</p>
        </div>
        <ul className="fitness-template__coaches">
          {COACHES.map((c, i) => {
            const on = flipped === c.key;
            return (
              <li
                key={c.key}
                className="fitness-template__coach"
                data-flipped={on ? '' : undefined}
                data-reveal
                style={{ '--kn-i': i } as CSSProperties}
              >
                <div className="fitness-template__coach-card">
                  <div className="fitness-template__coach-front">
                    <img
                      src={photo(c.photo, 800, 1040)}
                      srcSet={\`\${photo(c.photo, 500, 650)} 500w, \${photo(c.photo, 800, 1040)} 800w\`}
                      sizes="(max-width: 700px) 90vw, 25vw"
                      alt={c.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <h3>{c.name}</h3>
                      <p>{c.role}</p>
                    </div>
                  </div>
                  <div className="fitness-template__coach-back">
                    <p className="fitness-template__coach-since">{c.since}</p>
                    <blockquote>“{c.quote}”</blockquote>
                    <ul aria-label={\`\${c.name} specialises in\`}>
                      {c.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <button type="button" className="fitness-template__text-link" tabIndex={on ? 0 : -1} onClick={() => startTrial()}>
                      Train with {c.name.split(' ')[0]}
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4 10 H15 M11 5 L16 10 L11 15" />
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="fitness-template__coach-turn"
                  aria-expanded={on}
                  onClick={() => setFlipped(on ? '' : c.key)}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 10 A7 7 0 0 1 16 6 M16 2 V6 H12 M17 10 A7 7 0 0 1 4 14 M4 18 V14 H8" />
                  </svg>
                  {on ? 'Turn back' : \`More about \${c.name.split(' ')[0]}\`}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Results ────────────────────────────────────────── */}
      <section className="fitness-template__results" aria-labelledby="kn-results-title">
        <div className="fitness-template__results-inner">
          <div className="fitness-template__head" data-reveal>
            <p className="fitness-template__eyebrow fitness-template__eyebrow--on-dark">04 / Results</p>
            <h2 id="kn-results-title" className="fitness-template__title">
              Progress you can <em>count</em>.
            </h2>
          </div>
          <dl className="fitness-template__numbers">
            {NUMBERS.map((n) => (
              <div key={n.label} data-reveal>
                <dd>
                  <Count value={n.value} decimals={n.decimals} suffix={n.suffix} scrollContainer={scrollContainer} />
                </dd>
                <dt>{n.label}</dt>
              </div>
            ))}
          </dl>
          <ul className="fitness-template__stories">
            {STORIES.map((s, i) => {
              const up = s.to > s.from;
              const ratio = up ? s.from / s.to : s.to / s.from;
              return (
                <li key={s.name} data-reveal style={{ '--kn-i': i, '--kn-from': ratio } as CSSProperties}>
                  <img src={photo(s.photo, 720, 480)} alt={s.alt} loading="lazy" decoding="async" />
                  <div>
                    <p className="fitness-template__story-who">
                      {s.name} · {s.time}
                    </p>
                    <h3>{s.what}</h3>
                    <p className="fitness-template__story-numbers">
                      <span>
                        {s.from}
                        {s.unit && <small>{s.unit}</small>}
                      </span>
                      <svg viewBox="0 0 40 20" aria-label={up ? 'up to' : 'down to'} role="img">
                        <path d="M2 10 H36 M30 4 L37 10 L30 16" />
                      </svg>
                      <b>
                        {s.to}
                        {s.unit && <small>{s.unit}</small>}
                      </b>
                    </p>
                    <span className="fitness-template__story-bar" aria-hidden="true">
                      <i />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Membership ─────────────────────────────────────── */}
      <section id="kn-membership" className="fitness-template__section" aria-labelledby="kn-membership-title">
        <div className="fitness-template__head fitness-template__head--center" data-reveal>
          <p className="fitness-template__eyebrow">05 / Membership</p>
          <h2 id="kn-membership-title" className="fitness-template__title">
            Pick your <em>pace</em>.
          </h2>
          <p className="fitness-template__lead">No joining fee, no contracts longer than a month, and your first week is free on every plan.</p>
          <div className="fitness-template__billing" role="radiogroup" aria-label="Billing">
            <label data-on={!yearly ? '' : undefined}>
              <input type="radio" name="kn-billing" checked={!yearly} onChange={() => setYearly(false)} />
              Monthly
            </label>
            <label data-on={yearly ? '' : undefined}>
              <input type="radio" name="kn-billing" checked={yearly} onChange={() => setYearly(true)} />
              Yearly <small>2 months free</small>
            </label>
            <i aria-hidden="true" data-yearly={yearly ? '' : undefined} />
          </div>
        </div>
        <ul className="fitness-template__plans">
          {PLANS.map((p, i) => {
            const price = yearly ? p.year : p.month;
            return (
              <li
                key={p.name}
                className="fitness-template__plan"
                data-featured={p.featured ? '' : undefined}
                data-reveal
                style={{ '--kn-i': i } as CSSProperties}
              >
                <p className="fitness-template__plan-note">{p.note}</p>
                <h3>{p.name === 'Kinetik Black' ? \`\${brand} Black\` : p.name}</h3>
                <p className="fitness-template__plan-price">
                  <span>$</span>
                  <b key={\`\${p.name}-\${yearly}\`}>{price}</b>
                  <small>{p.unit}</small>
                </p>
                <p className="fitness-template__plan-bill">
                  {p.fixed ? '$18 a class, no expiry worries' : yearly ? \`Billed $\${(price * 12).toLocaleString('en-US')} once a year\` : 'Billed monthly, cancel any time'}
                </p>
                <ul>
                  {p.perks.map((perk) => (
                    <li key={perk}>
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4 10.5 L8.5 15 L16 5.5" />
                      </svg>
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={p.featured ? 'fitness-template__button' : 'fitness-template__button fitness-template__button--ghost'}
                  onClick={() => startTrial()}
                >
                  Start free, then {p.name === 'Ten pack' ? 'buy the pack' : 'join'}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Gallery ────────────────────────────────────────── */}
      <section className="fitness-template__section fitness-template__gallery-wrap" aria-labelledby="kn-gallery-title">
        <div className="fitness-template__head fitness-template__head--row" data-reveal>
          <div>
            <p className="fitness-template__eyebrow">06 / The space</p>
            <h2 id="kn-gallery-title" className="fitness-template__title">
              1,400 m² of <em>floor</em>.
            </h2>
          </div>
          <p className="fitness-template__lead">Four rooms, eight private showers, a recovery room with cold plunge, and coffee at the front desk.</p>
        </div>
        <ul className="fitness-template__gallery">
          {GALLERY.map((g, i) => (
            <li key={g.caption} data-size={g.size} data-reveal style={{ '--kn-i': i } as CSSProperties} data-scroll>
              <figure>
                <img
                  src={photo(g.photo, 1200)}
                  srcSet={\`\${photo(g.photo, 800)} 800w, \${photo(g.photo, 1200)} 1200w, \${photo(g.photo, 1800)} 1800w\`}
                  sizes="(max-width: 700px) 100vw, 50vw"
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{g.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Member quotes ──────────────────────────────────── */}
      <section className="fitness-template__section fitness-template__quotes" aria-roledescription="carousel" aria-label="What members say">
        <p className="fitness-template__eyebrow">07 / Members</p>
        <figure className="fitness-template__quote" aria-live="polite">
          <blockquote key={quote}>
            <p>{q.text}</p>
          </blockquote>
          <figcaption>
            <b>{q.name}</b>
            <span>{q.since}</span>
          </figcaption>
        </figure>
        <div className="fitness-template__quote-nav">
          <button
            type="button"
            aria-label="Previous quote"
            onClick={() => setQuote((n) => (n + QUOTES.length - 1) % QUOTES.length)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16 10 H5 M9 5 L4 10 L9 15" />
            </svg>
          </button>
          <ol>
            {QUOTES.map((x, i) => (
              <li key={x.name}>
                <button type="button" aria-label={\`Quote \${i + 1} of \${QUOTES.length}\`} aria-current={i === quote ? 'true' : undefined} onClick={() => setQuote(i)} />
              </li>
            ))}
          </ol>
          <button type="button" aria-label="Next quote" onClick={() => setQuote((n) => (n + 1) % QUOTES.length)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10 H15 M11 5 L16 10 L11 15" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className="fitness-template__section fitness-template__faq" aria-labelledby="kn-faq-title">
        <div className="fitness-template__head" data-reveal>
          <p className="fitness-template__eyebrow">08 / Questions</p>
          <h2 id="kn-faq-title" className="fitness-template__title">
            Before you <em>start</em>.
          </h2>
          <p className="fitness-template__lead">
            Something else? Call us on{' '}
            <a href={TEL} className="fitness-template__inline-link">
              {PHONE}
            </a>{' '}
            and a coach will pick up.
          </p>
        </div>
        <div className="fitness-template__faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0 ? true : undefined}>
              <summary>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Free week ──────────────────────────────────────── */}
      <section ref={trial} id="kn-trial" className="fitness-template__trial" aria-labelledby="kn-trial-title">
        <div className="fitness-template__trial-inner">
          <div>
            <p className="fitness-template__eyebrow fitness-template__eyebrow--on-accent">Free for 7 days</p>
            <h2 id="kn-trial-title" className="fitness-template__trial-title">
              Your first week <span>is on us.</span>
            </h2>
            <p className="fitness-template__trial-text">Every class, a locker and a progress check. No card, and nothing renews by itself.</p>
          </div>
          {sent ? (
            <div className="fitness-template__trial-done" role="status">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10.5 L8.5 15 L16 5.5" />
              </svg>
              <p>{sent}</p>
              <button type="button" className="fitness-template__text-link" onClick={() => setSent('')}>
                Sign up someone else
              </button>
            </div>
          ) : (
            <form className="fitness-template__form" onSubmit={send}>
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" required placeholder="Alex Morgan" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required placeholder="alex@example.com" />
              </label>
              <fieldset>
                <legend>What do you want to try first?</legend>
                <div>
                  {PROGRAMS.map((p) => (
                    <label key={p.key} data-on={goal === p.key ? '' : undefined}>
                      <input type="radio" name="kn-goal" value={p.key} checked={goal === p.key} onChange={() => setGoal(p.key)} />
                      {p.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="fitness-template__button">
                Claim my free week
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer id="kn-visit" className="fitness-template__footer">
        <div className="fitness-template__footer-grid">
          <div className="fitness-template__footer-brand">
            <a href="#kn-top" className="fitness-template__brand">
              <Mark />
              <span>{brand}</span>
            </a>
            <p>A coached strength, boxing, ride and flow studio in Toronto.</p>
            <p className="fitness-template__open" data-open={open ? '' : undefined}>
              <i aria-hidden="true" />
              {studio.known && hours ? (open ? \`Open now until \${clock(hours[1])}\` : \`Closed now, opens \${clock(HOURS[(studio.weekday + (studio.minutes >= hours[1] ? 1 : 0)) % 7]![0])}\`) : 'Open every day'}
            </p>
          </div>
          <div>
            <h2 className="fitness-template__footer-title">Visit</h2>
            <address>
              {STREET}
              <br />
              {CITY}
              <br />
              <a href={TEL} className="fitness-template__inline-link">
                {PHONE}
              </a>
            </address>
          </div>
          <div>
            <h2 className="fitness-template__footer-title">Hours</h2>
            <dl className="fitness-template__hours">
              {WEEK.map((d) => (
                <div key={d} data-today={studio.known && d === studio.weekday ? '' : undefined}>
                  <dt>{DAY_SHORT[d]}</dt>
                  <dd>
                    {clock(HOURS[d]![0])} to {clock(HOURS[d]![1])}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="fitness-template__footer-title">The weekly plan</h2>
            <p>One workout, one recipe and the week’s new classes, every Monday.</p>
            {joined ? (
              <p className="fitness-template__joined" role="status">
                You are on the list. See you Monday.
              </p>
            ) : (
              <form
                className="fitness-template__news"
                onSubmit={(e) => {
                  e.preventDefault();
                  void deliver('newsletter', e.currentTarget, {}, () => setJoined(true));
                }}
              >
                <label>
                  <span className="fitness-template__sr">Email for the weekly plan</span>
                  <input type="email" required autoComplete="email" placeholder="you@example.com" />
                </label>
                <button type="submit" aria-label="Join the weekly plan">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10 H15 M11 5 L16 10 L11 15" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="fitness-template__footer-base">
          <p>
            © {brand} Studio. All rights reserved.
          </p>
          <ul>
            <li>
              <a href="#kn-top">Instagram</a>
            </li>
            <li>
              <a href="#kn-top">Strava club</a>
            </li>
            <li>
              <a href="#kn-top">Careers</a>
            </li>
          </ul>
          <a href="#kn-top" className="fitness-template__to-top">
            Back to top
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 16 V5 M5 9 L10 4 L15 9" />
            </svg>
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