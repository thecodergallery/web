var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './DentalClinicTemplate.css';

/**
 * DentalClinicTemplate — a whole site for a dental clinic, set up like a calm
 * modern studio in porcelain white and cobalt, with sections made only for
 * it: a floating pill navbar that knows if the clinic is open, a big type
 * hero whose photo widens to the full page as you scroll, a ticker of
 * insurers, a "what brings you in?" treatment finder, a pinned story about
 * the rooms, a whitening shade guide you can play with, numbers that count
 * up, the team, fees with a membership toggle, reviews, a booking card with
 * real days and free times, questions and answers, and a footer whose
 * wordmark fills the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Funnel Display and Funnel Sans from Google Fonts (set fonts={false}
 * to load your own).
 */

const PHOTO = {
  hero: '1777331903190-341a3dd0441b',
  chair: '1728342057953-94bfad8f0e7e',
  room: '1629909613654-28e377c37b09',
  plant: '1603472218083-7a8eb036e840',
  lounge: '1637665759389-41818b867562',
  mirror: '1698749778813-ad5f2814e50f',
  tools: '1606811856475-5e6fcdc6e509',
  implant: '1771442873035-474765b40ac6',
  aligner: '1777793636393-a0fec488f3fb',
  smile: '1654373535457-383a0a4d00f9',
  checkup: '1663755489920-5e09f66d011a',
  child: '1631051103633-24959376b92d',
  mei: '1758600587683-d86675a2f6e9',
  daniel: '1758691463582-11aea602cd4a',
  arjun: '1612349317150-e413f6a5b16d',
  clara: '1559839734-2b71ea197ec2',
  hannah: '1489278353717-f64c6ee8a4d2',
  amara: '1684607632599-748b1792a116',
};

const WIDTHS = [480, 800, 1200, 1800, 2400];

/** One Unsplash photo at a given width (and an optional height for a fixed crop). */
function photo(id, w, h) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}
function srcSet(id, max = 2400) {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => \`\${photo(id, w)} \${w}w\`)
    .join(', ');
}

const PHONE = '+1 (604) 555-0142';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Vancouver';
const STREET = '1180 Marine Drive, second floor';
const CITY = 'North Vancouver, BC V7P 1S8';

const NAV = [
  { label: 'Treatments', href: '#dc-treatments' },
  { label: 'The studio', href: '#dc-studio' },
  { label: 'Team', href: '#dc-team' },
  { label: 'Fees', href: '#dc-fees' },
  { label: 'Visit', href: '#dc-visit' },
];

/** Opening hours in minutes from midnight, Sunday first. null is closed. */
const HOURS = [null, [480, 1140], [480, 1140], [480, 1140], [480, 1140], [480, 1020], [540, 900]];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const INSURERS = [
  'Pacific Blue Cross',
  'Sun Life',
  'Manulife',
  'Canada Life',
  'Green Shield',
  'Desjardins',
  'Great-West',
  'Equitable',
];

const REASONS = [
  {
    key: 'checkup',
    label: 'A check-up',
    title: 'Check-up and clean',
    text: 'A full exam, a gentle clean with our hygienist and photos of every tooth, so you see exactly what we see.',
    time: '50 min',
    price: '$145',
    plan: 'Included',
    photo: PHOTO.checkup,
    alt: 'A dentist in blue gloves checking a smiling man’s teeth in a bright room',
  },
  {
    key: 'pain',
    label: 'A toothache',
    title: 'Same-day emergency visit',
    text: 'Call before 11 and we will see you today. We find the cause, stop the pain and talk you through every option first.',
    time: '30 min',
    price: '$95',
    plan: '$0',
    photo: PHOTO.tools,
    alt: 'A dental mirror and a probe resting on a white surface',
  },
  {
    key: 'whiter',
    label: 'Whiter teeth',
    title: 'Whitening, made to measure',
    text: 'Custom trays you wear at home and one visit to check the shade. Most people go six to eight shades lighter.',
    time: '2 visits',
    price: '$420',
    plan: '$336',
    photo: PHOTO.smile,
    alt: 'A close-up of a smile with even, white teeth',
  },
  {
    key: 'straighter',
    label: 'Straighter teeth',
    title: 'Clear aligners',
    text: 'A 3D scan instead of moulds, a preview of your new smile before you start, and aligners almost nobody notices.',
    time: '6 to 14 months',
    price: 'from $3,200',
    plan: 'from $2,880',
    photo: PHOTO.aligner,
    alt: 'A woman pressing a clear aligner onto her upper teeth',
  },
  {
    key: 'missing',
    label: 'A missing tooth',
    title: 'Implants and crowns',
    text: 'A titanium root and a porcelain crown, shaped in our own lab and matched to the teeth around it.',
    time: '3 visits',
    price: 'from $3,900',
    plan: 'from $3,510',
    photo: PHOTO.implant,
    alt: 'A gloved hand holding a dental implant with its porcelain crown',
  },
  {
    key: 'child',
    label: 'My child’s visit',
    title: 'Dentistry for children',
    text: 'A ride up and down in the chair, a count of every tooth and a sticker on the way out. Under fives come free.',
    time: '30 min',
    price: '$70',
    plan: 'Included',
    photo: PHOTO.child,
    alt: 'A smiling boy giving a thumbs up from the dental chair',
  },
  {
    key: 'nervous',
    label: 'I’m nervous',
    title: 'Calm care, at your pace',
    text: 'A longer first visit with no treatment at all, just a chat. Lift a hand and we stop. Gentle sedation if you would like it.',
    time: '45 min',
    price: 'Free',
    plan: 'Free',
    photo: PHOTO.plant,
    alt: 'A quiet corner with a leather chair and a tall green plant',
  },
];

const COMFORTS = [
  {
    title: 'Rooms with windows',
    text: 'Every treatment room looks out over trees, not a wall. Daylight is calmer, and it helps us match the shade of a crown.',
    photo: PHOTO.chair,
    alt: 'A white dental chair in a bright room with a tall window',
  },
  {
    title: 'A lounge, not a waiting room',
    text: 'Fresh coffee, soft chairs and no television. Most people wait less than five minutes, but you will not mind if you do.',
    photo: PHOTO.lounge,
    alt: 'Two pale blue armchairs and a potted plant against a soft blue wall',
  },
  {
    title: 'Lift a hand and we stop',
    text: 'We agree a signal before we begin. Raise your hand and everything pauses, no questions asked, for as long as you need.',
    photo: PHOTO.room,
    alt: 'A tidy treatment room with a dental chair and white cabinets',
  },
  {
    title: 'Numbing that does not sting',
    text: 'A cool gel first, then a slow, warmed anaesthetic. Most patients tell us they never felt the needle at all.',
    photo: PHOTO.mirror,
    alt: 'A dental mirror held up in front of a softly blurred dental chair',
  },
];

/** The classic shade guide, lightest first. */
const SHADES = [
  { name: 'B1', hex: '#f4efe2' },
  { name: 'A1', hex: '#f0e7d3' },
  { name: 'B2', hex: '#ece0c7' },
  { name: 'D2', hex: '#e8ddca' },
  { name: 'A2', hex: '#e9d9bb' },
  { name: 'C1', hex: '#e5dac6' },
  { name: 'C2', hex: '#dfd1b5' },
  { name: 'D4', hex: '#ddcca9' },
  { name: 'A3', hex: '#e1c99f' },
  { name: 'D3', hex: '#dacaad' },
  { name: 'B3', hex: '#dfc495' },
  { name: 'A3.5', hex: '#d8bb8d' },
  { name: 'B4', hex: '#d6b683' },
  { name: 'C3', hex: '#cfbd9b' },
  { name: 'A4', hex: '#ccae7f' },
  { name: 'C4', hex: '#c2a984' },
];

/** Six front teeth along a gentle smile line: x, width, height, drop. */
// Six upper front teeth: canine, lateral, central, central, lateral, canine.
// x and w place each tooth, b is the biting edge, gum is the top of the gum arch over it.
const TEETH = [
  { x: 14, w: 54, b: 128, gum: 30, canine: true },
  { x: 72, w: 56, b: 126, gum: 37, canine: false },
  { x: 132, w: 68, b: 146, gum: 31, canine: false },
  { x: 204, w: 68, b: 146, gum: 31, canine: false },
  { x: 276, w: 56, b: 126, gum: 37, canine: false },
  { x: 336, w: 54, b: 128, gum: 30, canine: true },
];

const FACTS = [
  { value: 18, decimals: 0, suffix: '', label: 'Years on Marine Drive' },
  { value: 12400, decimals: 0, suffix: '+', label: 'Patients who call us their dentist' },
  { value: 4.9, decimals: 1, suffix: '', label: 'Average from 1,240 reviews' },
  { value: 97, decimals: 0, suffix: '%', label: 'Seen the same day they called in pain' },
];

const TEAM = [
  { name: 'Dr Mei Tan', role: 'Principal dentist', good: 'Nervous patients and second opinions', photo: PHOTO.mei },
  { name: 'Dr Daniel Reyes', role: 'Implant dentist', good: 'Implants, crowns and bridges', photo: PHOTO.daniel },
  { name: 'Dr Arjun Mehta', role: 'Orthodontist', good: 'Clear aligners for grown-ups', photo: PHOTO.arjun },
  { name: 'Clara Novak', role: 'Hygienist', good: 'Deep cleans and fresh starts', photo: PHOTO.clara },
];

const FEES = [
  { name: 'New patient exam and X-rays', price: 145, plan: 0 },
  { name: 'Hygienist clean', price: 120, plan: 0 },
  { name: 'Emergency visit', price: 95, plan: 0 },
  { name: 'White filling', price: 180, plan: 162 },
  { name: 'Whitening, home kit', price: 420, plan: 336 },
  { name: 'Porcelain crown', price: 1350, plan: 1215 },
];

const PLAN = {
  name: 'Studio Plan',
  price: 24,
  items: [
    'Two check-ups and cleans a year',
    'All X-rays and emergency visits',
    '10% off treatment, 20% off whitening',
    'Cancel any month, no forms',
  ],
};

const STARS = [
  { stars: 5, share: 91 },
  { stars: 4, share: 7 },
  { stars: 3, share: 1 },
  { stars: 2, share: 1 },
  { stars: 1, share: 0 },
];

const REVIEWS = [
  {
    text: 'I had not been to a dentist in eleven years. Dr Tan spent the first visit just talking, and I booked my clean on the way out.',
    name: 'Hannah W.',
    meta: 'Patient since 2023',
    photo: PHOTO.hannah,
  },
  {
    text: 'Clear prices before anything started and a room with a view of the trees. My kids now ask when they can go back.',
    name: 'Amara O.',
    meta: 'Family plan',
    photo: PHOTO.amara,
  },
  {
    text: 'Called at 8 with a cracked molar, sat in the chair at 10:20 and was back at work by lunch. Calm, quick and kind.',
    name: 'Ravi S.',
    meta: 'Emergency visit',
    photo: '',
  },
];

const FAQ = [
  {
    q: 'Do you take new patients?',
    a: 'Yes, every week. Book online or call, and we will find you a first visit within seven days, usually sooner.',
  },
  {
    q: 'Do you bill my insurance directly?',
    a: 'We send the claim for you with most plans, so you only pay your share on the day. Bring your plan card to the first visit.',
  },
  {
    q: 'I am very nervous. What happens first?',
    a: 'A free 45 minute visit with no treatment. We talk, show you the room and agree a stop signal. You decide what happens next.',
  },
  {
    q: 'How much does a check-up cost?',
    a: 'A new patient exam with X-rays is $145, and a clean with our hygienist is $120. Both are included in the Studio Plan.',
  },
  {
    q: 'Can I come in the evening?',
    a: 'We are open until 7 pm Monday to Thursday and on Saturday mornings, so you rarely need to miss work or school.',
  },
];

const SLOTS = ['8:00', '9:10', '10:20', '11:40', '1:30', '2:50', '4:10', '5:30'];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:ital,wght@0,300..800;1,300..800&display=swap';

function useFonts(on) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

/** Dark or light text for a background colour, whichever reads better. */
function textOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1], 16);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.4 ? '#0d1626' : '#ffffff';
}

/** A time of day in minutes, written like "7 pm" or "10:20 am". */
function clock(m) {
  const h = Math.floor(m / 60);
  return \`\${((h + 11) % 12) + 1}\${m % 60 ? \`:\${String(m % 60).padStart(2, '0')}\` : ''} \${h >= 12 ? 'pm' : 'am'}\`;
}

/** Minutes from midnight for a slot like "1:30" (times before 8 are afternoon). */
function slotMinutes(slot) {
  const [h, m] = slot.split(':').map(Number);
  return (h < 8 ? h + 12 : h) * 60 + m;
}
function slotLabel(slot) {
  return clock(slotMinutes(slot));
}

/** The next open days, starting today. */
function openDays(now, count) {
  const days = [];
  for (let i = 0; days.length < count && i < 30; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    if (!HOURS[d.getDay()]) continue;
    days.push({
      key: d.toDateString(),
      offset: i,
      weekday: d.getDay(),
      date: d.getDate(),
      month: d.toLocaleString('en-US', { month: 'short' }),
    });
  }
  return days;
}

/** The times on a day, and whether each one is already booked. */
function daySlots(day, now) {
  const hours = HOURS[day.weekday];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return SLOTS.filter((s) => hours && slotMinutes(s) >= hours[0] && slotMinutes(s) + 50 <= hours[1]).map((s) => {
    const seed = (day.date * 37 + slotMinutes(s) * 11 + day.weekday * 5) % 7;
    const past = day.offset === 0 && slotMinutes(s) < nowMin + 60;
    return { slot: s, taken: past || seed === 0 || seed === 3 };
  });
}

function dayName(day) {
  if (day.offset === 0) return 'Today';
  if (day.offset === 1) return 'Tomorrow';
  return DAY_NAMES[day.weekday];
}

/** Whether the clinic is open right now, in its own time zone. */
function useClinicClock() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  if (!now) return { now, known: false, open: false, weekday: -1, note: '' };
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
    timeZone: ZONE,
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const hours = HOURS[weekday];
  const open = !!hours && minutes >= hours[0] && minutes < hours[1];
  const note = open && hours ? \`Open until \${clock(hours[1])}\` : 'Closed now';
  return { now, known: true, open, weekday, note };
}

/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */
function useReveal(root, scrollContainer) {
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
      { root: scrollContainer?.current ?? null, threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/**
 * Writes --dc-p on every [data-scroll] element once per frame: 0 when the
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.
 * Also reports whether the page has scrolled, for the navbar.
 */
function useScrollProgress(root, scrollContainer, onScrolled) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll('[data-scroll]'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = !(target instanceof HTMLElement)
        ? { top: 0, height: window.innerHeight }
        : target.getBoundingClientRect();
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--dc-p', '1');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--dc-p', Math.min(1, Math.max(0, p)).toFixed(4));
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
function Count({ value, decimals, suffix, scrollContainer }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const resetFrame = requestAnimationFrame(() => setN(0));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let begin = -1;
        const tick = (t) => {
          if (begin < 0) begin = t;
          const p = Math.min(1, Math.max(0, (t - begin) / 1700));
          setN(value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { root: scrollContainer?.current ?? null, threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(resetFrame);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, scrollContainer]);
  return (
    <span ref={ref}>
      {Math.max(0, n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** A small porcelain tooth for the logo. */
function Mark() {
  return (
    <svg className="dental-template__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M9.5 4.5c2.6 0 4 1.4 6.5 1.4s3.9-1.4 6.5-1.4c4 0 6 3.2 6 7.2 0 4.6-2.2 7.4-3.2 11.6-.7 2.9-1.3 5.2-3.1 5.2-2.4 0-2.2-6.9-6.2-6.9s-3.8 6.9-6.2 6.9c-1.8 0-2.4-2.3-3.1-5.2-1-4.2-3.2-7-3.2-11.6 0-4 2-7.2 6-7.2Z" />
    </svg>
  );
}

/** A wordmark that fills its row exactly, whatever the name. */
function Wordmark({ text }) {
  const ref = useRef(null);
  const [box, setBox] = useState('0 -80 1000 100');
  useLayoutEffect(() => {
    const fit = () => {
      const b = ref.current?.getBBox();
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);
    };
    fit();
    document.fonts?.ready.then(fit);
  }, [text]);
  return (
    <svg
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
      className="dental-template__wordmark"
      viewBox={box}
      aria-hidden="true"
    >
      <text ref={ref} x="0" y="0">
        {text}
      </text>
    </svg>
  );
}

/** Six front teeth in one shade. */
function toothPath({ x, w, b, canine }) {
  const top = 10;
  const inset = w * 0.06;
  const left = x + inset;
  const right = x + w - inset;
  if (canine) {
    const mid = x + w / 2;
    return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - 46} \${right} \${b - 14} \${mid + 9} \${b + 1} Q\${mid} \${b + 8} \${mid - 9} \${b + 1} C\${left} \${b - 14} \${left - 2} \${b - 46} \${x} \${top} Z\`;
  }
  const r = w * 0.3;
  return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - r * 2} \${right} \${b} \${right - r} \${b} Q\${x + w / 2} \${b + 3} \${left + r} \${b} C\${left} \${b} \${left - 2} \${b - r * 2} \${x} \${top} Z\`;
}

const GUM_TOP = 'M0 46 C2 14 70 0 202 0 C334 0 402 14 404 46';
const TEETH_CLIP = \`\${GUM_TOP} V160 H0 Z\`;

function gumPath() {
  const edge = 46;
  const papilla = 56;
  let d = GUM_TOP;
  for (let i = TEETH.length - 1; i >= 0; i--) {
    const t = TEETH[i];
    const startX = i === TEETH.length - 1 ? 404 : t.x + t.w + 2;
    const endX = i === 0 ? 0 : t.x - 2;
    const startY = i === TEETH.length - 1 ? edge : papilla;
    const endY = i === 0 ? edge : papilla;
    if (i === TEETH.length - 1) d += \` L\${startX} \${startY}\`;
    d += \` Q\${t.x + t.w / 2} \${2 * t.gum - papilla} \${endX} \${endY}\`;
  }
  return \`\${d} Z\`;
}

const GUM = gumPath();

function Teeth({ hex, name }) {
  return (
    <svg
      className="dental-template__teeth"
      viewBox="0 0 404 160"
      role="img"
      aria-label={\`Six front teeth in shade \${name}\`}
    >
      <defs>
        <clipPath id="dental-template-teeth-clip">
          <path d={TEETH_CLIP} />
        </clipPath>
      </defs>
      <g clipPath="url(#dental-template-teeth-clip)">
        {TEETH.map((t, i) => (
          <g key={i}>
            <path className="dental-template__tooth" style={{ fill: hex }} d={toothPath(t)} />
            <path
              className="dental-template__edge"
              d={\`M\${t.x + t.w * 0.2} \${t.b - 16} Q\${t.x + t.w / 2} \${t.b - 8} \${t.x + t.w * 0.8} \${t.b - 16}\`}
            />
            <path
              className="dental-template__shine"
              d={\`M\${t.x + t.w * 0.26} \${t.gum + 26} Q\${t.x + t.w * 0.2} \${(t.gum + t.b) / 2} \${t.x + t.w * 0.3} \${t.b - 26}\`}
            />
          </g>
        ))}
      </g>
      <path className="dental-template__gum" d={GUM} />
    </svg>
  );
}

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
export default function DentalClinicTemplate({
  brand = 'Porcelain',
  email = '',
  theme = 'light',
  decoration = 'default',
  accent = '#2B4BD8',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`hello@\${handle}.example\`;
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

  const booking = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [reason, setReason] = useState(0);
  const [comfort, setComfort] = useState(0);
  const [start, setStart] = useState(8);
  const [days, setDays] = useState(10);
  const [plan, setPlan] = useState(false);
  const [dayKey, setDayKey] = useState('');
  const [slot, setSlot] = useState('');
  const [visitReason, setVisitReason] = useState(REASONS[0].key);
  const [sent, setSent] = useState('');
  const clinic = useClinicClock();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);

  // The comfort in the middle of the view is the one shown in the pinned photo.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const items = Array.from(el.querySelectorAll('[data-comfort]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setComfort(Number(e.target.dataset['comfort']));
        });
      },
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [scrollContainer]);

  const calendar = clinic.now ? openDays(clinic.now, 10) : [];
  const freeDay = calendar.find((d) => clinic.now && daySlots(d, clinic.now).some((s) => !s.taken));
  const activeDay = calendar.find((d) => d.key === dayKey) ?? freeDay;
  const times = activeDay && clinic.now ? daySlots(activeDay, clinic.now) : [];
  const firstSlot = freeDay && clinic.now ? daySlots(freeDay, clinic.now).find((s) => !s.taken) : undefined;
  const firstFree = freeDay && firstSlot ? \`\${dayName(freeDay)}, \${slotLabel(firstSlot.slot)}\` : '';

  const shade = Math.max(0, start - Math.round((days / 14) * 8));
  const lighter = start - shade;
  const picked = REASONS[reason];

  const bookThis = () => {
    setVisitReason(picked.key);
    setSent('');
    booking.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const send = (e) => {
    e.preventDefault();
    if (!activeDay || !slot) return;
    const code =
      brand
        .replace(/[^a-z]/gi, '')
        .slice(0, 2)
        .toUpperCase() || 'DC';
    const day = \`\${dayName(activeDay)} \${activeDay.date} \${activeDay.month}\`;
    const reference = \`\${code}-\${Math.floor(1000 + Math.random() * 9000)}\`;
    void deliver(
      'booking',
      e.currentTarget,
      { reason: visitReason, day, date: String(activeDay.key), time: slotLabel(slot), reference },
      () => setSent(\`\${day}, \${slotLabel(slot)}. Reference \${reference}.\`),
    );
  };

  const style = {
    fontFamily: 'var(--cg-font-body, revert-layer)',
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
    '--dc-accent': \`var(--cg-accent, \${accent})\`,
    '--dc-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
  };

  return (
    <div ref={root} className={\`dental-template \${className}\`} data-theme={theme} style={style}>
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav
        className="dental-template__nav"
        data-scrolled={scrolled ? '' : undefined}
        data-open={menu ? '' : undefined}
        aria-label="Main"
      >
        <div className="dental-template__nav-pill">
          <a
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            href="#dc-top"
            className="dental-template__brand"
            onClick={() => setMenu(false)}
          >
            <Mark />
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{brand}</span>
          </a>
          <ul className="dental-template__nav-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
          <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>
            <i aria-hidden="true" />
            {clinic.known ? clinic.note : 'Mon to Sat'}
          </span>
          <a href="#dc-visit" className="dental-template__nav-cta">
            Book a visit
          </a>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="dental-template__burger"
            data-menu-button=""
            aria-expanded={menu}
            aria-controls="dc-sheet"
            onClick={() => setMenu((m) => !m)}
          >
            <span className="dental-template__burger-lines" aria-hidden="true" />
            <span className="dental-template__sr">{menu ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
        <div
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          id="dc-sheet"
          className="dental-template__sheet"
        >
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--dc-i': i }}>
                <a href={n.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="dental-template__sheet-foot">
            <a href={TEL} tabIndex={menu ? 0 : -1}>
              {PHONE}
            </a>
            <span>{clinic.known ? clinic.note : 'Mon to Sat'}</span>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <header id="dc-top" className="dental-template__hero">
        <p className="dental-template__eyebrow dental-template__rise" style={{ '--dc-i': 0 }}>
          <span aria-hidden="true" />
          Dental studio in North Vancouver
        </p>
        <h1
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="dental-template__title"
        >
          <span className="dental-template__line">
            <span style={{ '--dc-i': 1 }}>Dentistry that feels</span>
          </span>
          <span className="dental-template__line">
            <span style={{ '--dc-i': 2 }}>
              like a{' '}
              <em>
                deep breath.
                <svg
                  className="dental-template__arc"
                  viewBox="0 0 400 40"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M6 8 Q200 44 394 8" />
                </svg>
              </em>
            </span>
          </span>
        </h1>
        <div className="dental-template__hero-foot">
          <p className="dental-template__lede dental-template__rise" style={{ '--dc-i': 3 }}>
            Gentle, unhurried care for the whole family, in bright rooms with a view of the trees. Clear prices before
            we start, and same-day help when it hurts.
          </p>
          <div className="dental-template__actions dental-template__rise" style={{ '--dc-i': 4 }}>
            <a href="#dc-visit" className="dental-template__button">
              Book a visit <span aria-hidden="true">→</span>
            </a>
            <a href={TEL} className="dental-template__ghost">
              Call {PHONE}
            </a>
          </div>
          <div className="dental-template__proof dental-template__rise" style={{ '--dc-i': 5 }}>
            <div className="dental-template__faces" aria-hidden="true">
              {[PHOTO.hannah, PHOTO.amara, PHOTO.mei].map((p) => (
                <img key={p} src={photo(p, 96, 96)} alt="" loading="lazy" />
              ))}
            </div>
            <p>
              <strong>4.9</strong> from 1,240 reviews
              <br />
              <span>New patients welcome this week</span>
            </p>
          </div>
        </div>
        <figure className="dental-template__hero-media" data-scroll>
          <div className="dental-template__hero-frame">
            <img
              src={photo(PHOTO.hero, 1800)}
              srcSet={srcSet(PHOTO.hero)}
              sizes="100vw"
              alt="A dentist in a light shirt chatting with a smiling patient in a bright treatment room"
              fetchPriority="high"
            />
          </div>
          <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__slot">
            <span>Next free visit</span>
            <strong>{firstFree || 'Tomorrow morning'}</strong>
            <a href="#dc-visit">
              Take it <span aria-hidden="true">→</span>
            </a>
          </figcaption>
        </figure>
      </header>

      {/* ── Insurers ticker ────────────────────────────────── */}
      <section
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
        className="dental-template__ticker"
        aria-label="Insurance plans we bill directly"
      >
        <p>We bill your plan directly</p>
        <div className="dental-template__ticker-track">
          <ul style={{ animationPlayState: held ? 'paused' : undefined }}>
            {[...INSURERS, ...INSURERS].map((name, i) => (
              <li key={i} aria-hidden={i >= INSURERS.length ? true : undefined}>
                {name}
              </li>
            ))}
          </ul>
        </div>
        <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
      </section>

      {/* ── Treatment finder ───────────────────────────────── */}
      <section id="dc-treatments" className="dental-template__section dental-template__finder">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">01 · Treatments</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            What brings you <em>in?</em>
          </h2>
        </div>
        <div className="dental-template__finder-grid">
          <div
            className="dental-template__reasons"
            role="tablist"
            aria-label="Reasons for a visit"
            aria-orientation="vertical"
            data-reveal
          >
            {REASONS.map((r, i) => (
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={r.key}
                type="button"
                role="tab"
                id={\`dc-reason-\${r.key}\`}
                aria-selected={reason === i}
                aria-controls="dc-reason-panel"
                tabIndex={reason === i ? 0 : -1}
                onClick={() => setReason(i)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
                  e.preventDefault();
                  const next = (reason + (e.key === 'ArrowDown' ? 1 : -1) + REASONS.length) % REASONS.length;
                  setReason(next);
                  e.currentTarget.parentElement?.children[next]?.focus();
                }}
              >
                <span className="dental-template__reason-no">{String(i + 1).padStart(2, '0')}</span>
                <span
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="dental-template__reason-label"
                >
                  {r.label}
                </span>
                <span className="dental-template__reason-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
          <article
            id="dc-reason-panel"
            className="dental-template__answer"
            role="tabpanel"
            aria-labelledby={\`dc-reason-\${picked.key}\`}
            data-reveal
          >
            <div className="dental-template__answer-photos">
              {REASONS.map((r, i) => (
                <img
                  key={r.key}
                  src={photo(r.photo, 1200, 900)}
                  srcSet={\`\${photo(r.photo, 800, 600)} 800w, \${photo(r.photo, 1200, 900)} 1200w, \${photo(r.photo, 1600, 1200)} 1600w\`}
                  sizes="(min-width: 900px) 50vw, 100vw"
                  alt={i === reason ? r.alt : ''}
                  data-on={i === reason ? '' : undefined}
                  loading="lazy"
                />
              ))}
            </div>
            <div
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="dental-template__answer-body"
              key={picked.key}
            >
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                {picked.title}
              </h3>
              <p>{picked.text}</p>
              <dl>
                <div>
                  <dt>Time in the chair</dt>
                  <dd>{picked.time}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                    {picked.price}
                  </dd>
                </div>
                <div>
                  <dt>With the plan</dt>
                  <dd>{picked.plan}</dd>
                </div>
              </dl>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                className="dental-template__button"
                onClick={bookThis}
              >
                Book this visit <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* ── The studio (pinned photo) ─────────────────────── */}
      <section id="dc-studio" className="dental-template__section dental-template__studio">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">02 · The studio</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Built for calm, <em>down to the chairs.</em>
          </h2>
        </div>
        <div className="dental-template__studio-grid">
          <div className="dental-template__studio-pin" aria-hidden="true">
            {COMFORTS.map((c, i) => (
              <img
                key={c.title}
                src={photo(c.photo, 1200, 1500)}
                srcSet={\`\${photo(c.photo, 800, 1000)} 800w, \${photo(c.photo, 1200, 1500)} 1200w\`}
                sizes="45vw"
                alt=""
                data-on={i === comfort ? '' : undefined}
                loading="lazy"
              />
            ))}
            <span className="dental-template__studio-count">
              {String(comfort + 1).padStart(2, '0')} / {String(COMFORTS.length).padStart(2, '0')}
            </span>
          </div>
          <ol style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__comforts">
            {COMFORTS.map((c, i) => (
              <li key={c.title} data-comfort={i} data-on={i === comfort ? '' : undefined}>
                <img
                  className="dental-template__comfort-photo"
                  src={photo(c.photo, 900, 700)}
                  alt={c.alt}
                  loading="lazy"
                />
                <span className="dental-template__comfort-no">{String(i + 1).padStart(2, '0')}</span>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Shade guide ───────────────────────────────────── */}
      <section className="dental-template__section dental-template__shade-wrap">
        <div className="dental-template__shade" data-reveal>
          <div className="dental-template__shade-copy">
            <p className="dental-template__kicker">03 · Whitening</p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="dental-template__h2"
            >
              See your shade <em>before you start.</em>
            </h2>
            <p className="dental-template__shade-text">
              Pick the shade closest to your teeth today, then slide to see where our two-week home whitening usually
              takes it.
            </p>
            <fieldset className="dental-template__swatches">
              <legend>Your shade today</legend>
              <div>
                {SHADES.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={start === i}
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-swatch': s.hex }}
                    onClick={() => setStart(i)}
                  >
                    <span className="dental-template__sr">Shade </span>
                    {s.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__range">
              <span>
                Days of whitening <output>{days}</output>
              </span>
              <input
                type="range"
                min={0}
                max={14}
                aria-label="Days of whitening"
                aria-valuetext={\`\${days} days\`}
                step={1}
                value={days}
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-fill': \`\${(days / 14) * 100}%\` }}
                onChange={(e) => setDays(Number(e.target.value))}
              />
            </label>
          </div>
          <div className="dental-template__shade-view">
            <Teeth hex={SHADES[shade].hex} name={SHADES[shade].name} />
            <div className="dental-template__shade-result" aria-live="polite">
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__shade-names">
                <span>{SHADES[start].name}</span>
                <span aria-hidden="true">→</span>
                <strong>{SHADES[shade].name}</strong>
              </p>
              <p>
                {lighter > 0
                  ? \`\${lighter} \${lighter === 1 ? 'shade' : 'shades'} lighter after \${days} \${days === 1 ? 'day' : 'days'}.\`
                  : start === 0
                    ? 'Already the lightest shade on the guide.'
                    : 'Slide to start whitening.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Numbers ────────────────────────────────────────── */}
      <section className="dental-template__facts" aria-label="The clinic in numbers">
        {FACTS.map((f, i) => (
          <div key={f.label} data-reveal style={{ '--dc-i': i }}>
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__fact">
              <Count value={f.value} decimals={f.decimals} suffix={f.suffix} scrollContainer={scrollContainer} />
            </p>
            <p className="dental-template__fact-label">{f.label}</p>
          </div>
        ))}
      </section>

      {/* ── Team ───────────────────────────────────────────── */}
      <section id="dc-team" className="dental-template__section">
        <div className="dental-template__head dental-template__head--split" data-reveal>
          <div>
            <p className="dental-template__kicker">04 · The team</p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="dental-template__h2"
            >
              Four people, <em>one standard.</em>
            </h2>
          </div>
          <p className="dental-template__head-note">
            The same dentist at every visit, unless you would like to switch. No rotating locums, and no rushing.
          </p>
        </div>
        <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__team">
          {TEAM.map((t, i) => (
            <li key={t.name} data-reveal style={{ '--dc-i': i }}>
              <figure>
                <div className="dental-template__portrait">
                  <img
                    src={photo(t.photo, 800, 1000)}
                    srcSet={\`\${photo(t.photo, 500, 625)} 500w, \${photo(t.photo, 800, 1000)} 800w\`}
                    sizes="(min-width: 900px) 25vw, 70vw"
                    alt={\`Portrait of \${t.name}\`}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <em>Good with {t.good.toLowerCase()}</em>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Fees ───────────────────────────────────────────── */}
      <section id="dc-fees" className="dental-template__section dental-template__fees">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">05 · Fees</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Prices, <em>in writing.</em>
          </h2>
        </div>
        <div className="dental-template__fees-grid">
          <div
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="dental-template__fee-table"
            data-reveal
          >
            <div className="dental-template__toggle" role="group" aria-label="Show prices">
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                aria-pressed={!plan}
                onClick={() => setPlan(false)}
              >
                Pay per visit
              </button>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                aria-pressed={plan}
                onClick={() => setPlan(true)}
              >
                With the {PLAN.name}
              </button>
            </div>
            <ul>
              {FEES.map((f) => {
                const value = plan ? f.plan : f.price;
                return (
                  <li key={f.name}>
                    <span>{f.name}</span>
                    <span className="dental-template__fee-dots" aria-hidden="true" />
                    {plan && f.plan < f.price && <s>\${f.price.toLocaleString('en-US')}</s>}
                    <strong data-free={value === 0 ? '' : undefined}>
                      {value === 0 ? 'Included' : \`$\${value.toLocaleString('en-US')}\`}
                    </strong>
                  </li>
                );
              })}
            </ul>
            <p className="dental-template__fine">
              Prices in CAD. You get a written plan with every price before any treatment starts.
            </p>
          </div>
          <aside className="dental-template__plan" data-reveal>
            <p className="dental-template__plan-name">{PLAN.name}</p>
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__plan-price">
              <strong>\${PLAN.price}</strong>
              <span>a month</span>
            </p>
            <ul>
              {PLAN.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href="#dc-visit" className="dental-template__plan-cta">
              Join at your first visit <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </section>

      {/* ── Reviews ────────────────────────────────────────── */}
      <section className="dental-template__section dental-template__reviews" aria-labelledby="dc-reviews-title">
        <div className="dental-template__score" data-reveal>
          <p className="dental-template__kicker">06 · Reviews</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            id="dc-reviews-title"
            className="dental-template__score-big"
          >
            4.9
          </h2>
          <p className="dental-template__score-note">Average from 1,240 reviews on Google</p>
          <ul className="dental-template__bars">
            {STARS.map((s) => (
              <li key={s.stars}>
                <span>{s.stars} star</span>
                <span className="dental-template__bar">
                  <i style={{ '--dc-w': \`\${s.share}%\` }} />
                </span>
                <span>{s.share}%</span>
              </li>
            ))}
          </ul>
        </div>
        <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__quotes">
          {REVIEWS.map((r, i) => (
            <li key={r.name} data-reveal style={{ '--dc-i': i }}>
              <blockquote>
                <p>“{r.text}”</p>
              </blockquote>
              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__who">
                {r.photo ? (
                  <img src={photo(r.photo, 120, 120)} alt="" loading="lazy" />
                ) : (
                  <span aria-hidden="true">{r.name.slice(0, 1)}</span>
                )}
                <p>
                  <strong>{r.name}</strong>
                  <br />
                  {r.meta}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Booking and visit ──────────────────────────────── */}
      <section id="dc-visit" ref={booking} className="dental-template__section dental-template__visit">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">07 · Book</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Pick a time. <em>We will do the rest.</em>
          </h2>
        </div>
        <div className="dental-template__visit-grid">
          <div className="dental-template__book" data-reveal>
            {sent ? (
              <div
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="dental-template__done"
                role="status"
              >
                <Mark />
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                  You are booked in.
                </h3>
                <p>{sent}</p>
                <p className="dental-template__fine">
                  We sent the details by text. Reply to it any time to move or cancel.
                </p>
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="button"
                  className="dental-template__ghost"
                  onClick={() => {
                    setSent('');
                    setSlot('');
                  }}
                >
                  Book another visit
                </button>
              </div>
            ) : (
              <form onSubmit={send}>
                <label className="dental-template__field">
                  <span>What is it for?</span>
                  <select
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    value={visitReason}
                    onChange={(e) => setVisitReason(e.target.value)}
                  >
                    {REASONS.map((r) => (
                      <option
                        style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                        key={r.key}
                        value={r.key}
                      >
                        {r.title}
                      </option>
                    ))}
                  </select>
                </label>
                <fieldset style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__days">
                  <legend>Day</legend>
                  <div>
                    {calendar.length === 0
                      ? Array.from({ length: 7 }, (_, i) => <span key={i} className="dental-template__day-ghost" />)
                      : calendar.map((d) => (
                          <button
                            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                            key={d.key}
                            type="button"
                            aria-pressed={activeDay?.key === d.key}
                            onClick={() => {
                              setDayKey(d.key);
                              setSlot('');
                            }}
                          >
                            <span>{d.offset < 2 ? dayName(d) : DAY_NAMES[d.weekday].slice(0, 3)}</span>
                            <strong>{d.date}</strong>
                            <span>{d.month}</span>
                          </button>
                        ))}
                  </div>
                </fieldset>
                <fieldset className="dental-template__times">
                  <legend>Time</legend>
                  <div>
                    {times.map((t) => (
                      <button
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        key={t.slot}
                        type="button"
                        disabled={t.taken}
                        aria-pressed={slot === t.slot}
                        onClick={() => setSlot(t.slot)}
                      >
                        {slotLabel(t.slot)}
                        {t.taken && <span className="dental-template__sr"> (taken)</span>}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="dental-template__pair">
                  <label className="dental-template__field">
                    <span>Name</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="dental-template__field">
                    <span>Mobile</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="For a reminder text"
                    />
                  </label>
                </div>
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="submit"
                  className="dental-template__button dental-template__submit"
                  disabled={!slot}
                >
                  {slot && activeDay ? \`Book \${dayName(activeDay)} at \${slotLabel(slot)}\` : 'Choose a time'}
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
          <aside className="dental-template__info" data-reveal>
            <div className="dental-template__info-block">
              <p className="dental-template__info-label">Find us</p>
              <p>
                {STREET}
                <br />
                {CITY}
              </p>
              <p className="dental-template__fine">Free parking behind the building. The 239 bus stops at the door.</p>
            </div>
            <div className="dental-template__info-block">
              <p className="dental-template__info-label">
                Hours
                {clinic.known && (
                  <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>
                    <i aria-hidden="true" />
                    {clinic.open ? 'Open now' : 'Closed now'}
                  </span>
                )}
              </p>
              <ul className="dental-template__hours">
                {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                  const h = HOURS[d];
                  return (
                    <li key={d} data-today={clinic.weekday === d ? '' : undefined}>
                      <span>{DAY_NAMES[d]}</span>
                      <span>{h ? \`\${clock(h[0])} to \${clock(h[1])}\` : 'Closed'}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href={TEL}
              className="dental-template__emergency"
            >
              <span>Toothache or a broken tooth?</span>
              <strong>{PHONE}</strong>
              <span>Call before 11 for a same-day visit</span>
            </a>
          </aside>
        </div>
      </section>

      {/* ── Questions ──────────────────────────────────────── */}
      <section className="dental-template__section dental-template__faq">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">08 · Questions</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Good to <em>know.</em>
          </h2>
        </div>
        <div className="dental-template__faq-list" data-reveal>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="dental-template__footer">
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="dental-template__cta" data-reveal>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
            Your smile, <em>looked after.</em>
          </h2>
          <a href="#dc-visit" className="dental-template__button dental-template__button--big">
            Book a visit <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="dental-template__footer-cols">
          <div>
            <p className="dental-template__info-label">Visit</p>
            <p>
              {STREET}
              <br />
              {CITY}
            </p>
          </div>
          <div>
            <p className="dental-template__info-label">Talk to us</p>
            <p>
              <a href={TEL}>{PHONE}</a>
              <br />
              <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
            </p>
          </div>
          <div>
            <p className="dental-template__info-label">Explore</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="dental-template__info-label">Follow</p>
            <ul>
              <li>
                <a href="#dc-top">Instagram</a>
              </li>
              <li>
                <a href="#dc-top">Google reviews</a>
              </li>
            </ul>
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="dental-template__legal">
          <span>
            © {brand}
            {/dental/i.test(brand) ? '' : ' Dental Studio'}. Prices in CAD.
          </span>
          <a href="#dc-top">
            Back to top <span aria-hidden="true">↑</span>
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