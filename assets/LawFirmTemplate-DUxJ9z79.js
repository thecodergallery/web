var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './LawFirmTemplate.css';

/**
 * LawFirmTemplate — a whole site for a law firm, typeset like a fine legal
 * document, with sections made only for it: a navbar whose phone menu reads
 * like a table of contents, a full-width hero with pleading-paper line
 * numbers and a turning wax seal, a ledger of honours, a firm statement whose
 * redaction bars lift as you scroll, practice areas that open like clauses,
 * case files you can drag through with their outcome stamps, a pinned "how we
 * work" story, the partners, client words that turn on their own, a journal,
 * a consultation form with live office hours, and a footer whose wordmark
 * fills the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Libre Caslon Display, Libre Caslon Text and Hanken Grotesk from
 * Google Fonts (set fonts={false} to load your own).
 */

const PHOTO = {
  library: '1502700807168-484a3e7889d0',
  columns: '1780445333332-3abb7dde9ad1',
  justice: '1589994965851-a8f479c573a9',
  boardroom: '1431540015161-0bf868a2d407',
  meeting: '1758518730327-98070967caab',
  hands: '1557236751-b60abca1479e',
  tower: '1526546334624-2afe5b01088d',
  pen: '1455390582262-044cdead277a',
  writing: '1450101499163-c8848c66ca85',
  shelves: '1479142506502-19b3a3b7ff33',
  eleanor: '1573497019940-1c28c88b4f3e',
  james: '1560250097-0b93528c311a',
  claire: '1573496359142-b8d87734a5a2',
  lucas: '1519085360753-af0119f7cbe7',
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

const PHONE = '+1 (416) 555-0194';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;

const OFFICES = [
  { city: 'Toronto', zone: 'America/Toronto', street: '88 Bay Street, 31st floor', post: 'Toronto, ON M5J 2S1' },
  { city: 'New York', zone: 'America/New_York', street: '410 Park Avenue, 12th floor', post: 'New York, NY 10022' },
];

const HONOURS = [
  { body: 'The Counsel Review', prize: 'Tier 1, Litigation', year: '2026' },
  { body: 'Regional Bar Awards', prize: 'Firm of the Year', year: '2025' },
  { body: 'Client Choice', prize: 'Highest rated firm', year: '2025' },
  { body: 'Women in Law', prize: 'Partner of the Year', year: '2024' },
  { body: 'Pro Bono Honour Roll', prize: 'Six years running', year: '2020–25' },
];

const STATEMENT =
  'We are thirty-eight lawyers in two cities. We take on fewer cases than most firms our size, so every client has a partner who knows the file by heart, answers the phone, and stays until the matter is settled.';

const FACTS = [
  { value: 32, decimals: 0, prefix: '', suffix: '', label: 'Years in practice', note: false },
  { value: 1.2, decimals: 1, prefix: '$', suffix: 'B', label: 'Recovered for clients', note: true },
  { value: 4800, decimals: 0, prefix: '', suffix: '+', label: 'Matters resolved', note: false },
  { value: 94, decimals: 0, prefix: '', suffix: '%', label: 'Settled before trial', note: true },
];

const PRACTICE = [
  {
    name: 'Litigation',
    tag: 'Trial-ready from day one',
    lawyers: 12,
    text: 'Commercial disputes, contract claims and appeals. We prepare every case as if it will go to trial, which is why most of them never need to.',
    items: ['Commercial disputes', 'Breach of contract', 'Appeals', 'Urgent injunctions'],
    photo: PHOTO.justice,
    alt: 'A bronze statue of Justice, blindfolded, holding up a pair of scales',
  },
  {
    name: 'Corporate',
    tag: 'Deals that hold',
    lawyers: 9,
    text: 'Company formation, mergers, shareholder agreements and the quiet paperwork that keeps a growing business safe.',
    items: ['Mergers and acquisitions', 'Shareholder agreements', 'Financing', 'Governance'],
    photo: PHOTO.boardroom,
    alt: 'An empty boardroom with a long table and leather chairs in front of tall windows',
  },
  {
    name: 'Employment',
    tag: 'Reply within one day',
    lawyers: 6,
    text: 'Unfair dismissal, discrimination and settlement agreements, for staff and for employers who want to do things properly.',
    items: ['Wrongful dismissal', 'Discrimination', 'Settlement agreements', 'Workplace policies'],
    photo: PHOTO.meeting,
    alt: 'A lawyer in a grey suit showing a document to a client across a desk',
  },
  {
    name: 'Family',
    tag: 'Mediation first',
    lawyers: 5,
    text: 'Divorce, separation, parenting plans and prenuptial agreements. We try to settle calmly and keep children at the centre of every decision.',
    items: ['Divorce and separation', 'Parenting plans', 'Prenuptial agreements', 'Relocation'],
    photo: PHOTO.hands,
    alt: 'The hands of a father, a mother and a baby raised together against a grey wall',
  },
  {
    name: 'Real estate',
    tag: 'Fixed fees',
    lawyers: 4,
    text: 'Buying, selling, leasing and development, with an online tracker so you always know where your file stands.',
    items: ['Purchases and sales', 'Commercial leases', 'Development', 'Boundary disputes'],
    photo: PHOTO.tower,
    alt: 'A single slim tower rising into a pale evening sky',
  },
  {
    name: 'Wills & estates',
    tag: 'Home visits available',
    lawyers: 2,
    text: 'Wills, powers of attorney, trusts and estate disputes. We store your will free of charge and visit you at home when that is easier.',
    items: ['Wills', 'Powers of attorney', 'Trusts', 'Contested estates'],
    photo: PHOTO.pen,
    alt: 'The nib of a fountain pen writing on lined paper',
  },
];

const MATTERS = [
  {
    no: '24-CV-01182',
    court: 'Superior Court',
    kind: 'Personal injury',
    result: '$4.2M',
    stamp: 'Settled',
    text: 'For a cyclist struck by a delivery truck. Settled eleven days before trial.',
    year: '2025',
  },
  {
    no: '23-CA-00471',
    court: 'Court of Appeal',
    kind: 'Commercial',
    result: '$12.6M',
    stamp: 'Upheld',
    text: 'Breach of a supply contract. The verdict for our client was upheld in full on appeal.',
    year: '2025',
  },
  {
    no: '24-EM-00219',
    court: 'Employment Tribunal',
    kind: 'Employment',
    result: '$640K',
    stamp: 'Settled',
    text: 'For a plant manager dismissed after raising safety concerns.',
    year: '2024',
  },
  {
    no: '22-FA-01930',
    court: 'Family Court',
    kind: 'Family',
    result: 'Custody',
    stamp: 'Granted',
    text: 'Relocation and full custody for a mother of two, agreed without a contested hearing.',
    year: '2024',
  },
  {
    no: '23-ES-00085',
    court: 'Probate Court',
    kind: 'Estates',
    result: '$3.1M',
    stamp: 'Recovered',
    text: 'An estate returned to three siblings after a will signed under pressure was set aside.',
    year: '2023',
  },
];

const STEPS = [
  {
    mark: 'I',
    title: 'The first call',
    text: 'Within two hours of your message a partner calls you back. No assistant, no intake script. We listen, then tell you honestly whether you have a case.',
  },
  {
    mark: 'II',
    title: 'A plan in writing',
    text: 'Within a week you have the strategy, the likely outcomes, every step ahead, and a fixed fee or a no-win, no-fee agreement. All on one page.',
  },
  {
    mark: 'III',
    title: 'One named partner',
    text: 'The partner you meet runs your case and returns your calls, from the first letter to the last hearing. You will never be passed down the hall.',
  },
  {
    mark: 'IV',
    title: 'Resolution',
    text: 'Most matters settle on strong terms because the other side can see we are ready for trial. When they do not, we go to court and finish the work.',
  },
];

const COUNSEL = [
  {
    name: 'Eleanor Hale',
    role: 'Founding partner',
    area: 'Litigation',
    bar: 'Called to the Bar, 1994',
    quote: 'I take every case as if it were my own family’s.',
    photo: PHOTO.eleanor,
  },
  {
    name: 'James Mercer',
    role: 'Founding partner',
    area: 'Corporate',
    bar: 'Called to the Bar, 1996',
    quote: 'Court is the last resort. A good deal is usually the first.',
    photo: PHOTO.james,
  },
  {
    name: 'Claire Whitlock',
    role: 'Partner',
    area: 'Family',
    bar: 'Called to the Bar, 2009',
    quote: 'Children come first in every family file I open.',
    photo: PHOTO.claire,
  },
  {
    name: 'Lucas Brandt',
    role: 'Senior associate',
    area: 'Employment',
    bar: 'Called to the Bar, 2014',
    quote: 'Most people only need one clear letter. I write it.',
    photo: PHOTO.lucas,
  },
];

const WORDS = [
  {
    quote:
      'They returned every call within the hour and settled my claim without a single day in court. I never once felt like a file number.',
    name: 'Daniel R.',
    matter: 'Personal injury',
  },
  {
    quote:
      'Claire made the hardest year of my life manageable. Clear fees, clear advice, and real kindness when I needed it most.',
    name: 'Priya S.',
    matter: 'Family',
  },
  {
    quote:
      'A fixed fee, done in three weeks, and a settlement twice what my employer first offered. I wish I had called sooner.',
    name: 'Marcus T.',
    matter: 'Employment',
  },
];

const JOURNAL = [
  {
    kind: 'Employment',
    date: 'Dec 2, 2026',
    read: '6 min read',
    title: 'What to do in the first 48 hours after you are let go',
    photo: PHOTO.writing,
    alt: 'A man in a blue shirt signing a document at a dark desk',
  },
  {
    kind: 'Estates',
    date: 'Nov 18, 2026',
    read: '4 min read',
    title: 'Five questions to answer before you sign a will',
    photo: PHOTO.shelves,
    alt: 'Old leather-bound books behind the glass doors of a bookcase',
  },
  {
    kind: 'Litigation',
    date: 'Oct 30, 2026',
    read: '8 min read',
    title: 'Why the best cases are the ones that never reach a courtroom',
    photo: PHOTO.columns,
    alt: 'A row of stone columns in strong sunlight, in black and white',
  },
];

const MATTER_TYPES = ['Injury', 'Business', 'Employment', 'Family', 'Property', 'Estate', 'Other'];
const URGENCY = ['This week', 'This month', 'Just exploring'];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap';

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
  if (!m) return '#fbf8f2';
  const n = parseInt(m[1], 16);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.36 ? '#14120e' : '#fbf8f2';
}

/** Two letters for the seal: the first letters of the first two words. */
function initials(name) {
  const words = name.split(/[\\s&+]+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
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
      { root: scrollContainer?.current ?? null, threshold: 0.1 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/**
 * Writes --lw-p on every [data-scroll] element once per frame: 0 when the
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.
 * The CSS turns that number into the scroll effects. Also reports whether the
 * page has scrolled, for the navbar.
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
          item.style.setProperty('--lw-p', '1');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--lw-p', Math.min(1, Math.max(0, p)).toFixed(4));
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

/** The local time in a time zone and whether the office is open (Mon–Fri, 8:30–18:00). */
function useOffices() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 20000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return (zone) => {
    if (!now) return { time: '--:--', open: false, known: false };
    const parts = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short',
      hourCycle: 'h23',
      timeZone: zone,
    }).formatToParts(now);
    const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));
    const weekday = !['Sat', 'Sun'].includes(get('weekday'));
    return {
      time: \`\${get('hour')}:\${get('minute')}\`,
      open: weekday && minutes >= 510 && minutes < 1080,
      known: true,
    };
  };
}

/** A number that counts up once it scrolls into view. */
function Count({ value, decimals, prefix, suffix, scrollContainer }) {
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
        let start = -1;
        const tick = (t) => {
          if (start < 0) start = t;
          const p = Math.min(1, Math.max(0, (t - start) / 1800));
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
  const text = Math.max(0, n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref} className="law-template__count">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

/** A circle of text around the firm's initials. Turns slowly, and with the page. */
function Seal({ brand, id }) {
  const ring = \`\${brand.toUpperCase()} · ATTORNEYS AT LAW · EST. 1994 · \`;
  return (
    <div className="law-template__seal" data-scroll aria-hidden="true">
      <svg viewBox="0 0 200 200" className="law-template__seal-svg">
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" className="law-template__seal-disc" />
        <circle cx="100" cy="100" r="88" className="law-template__seal-rule" />
        <circle cx="100" cy="100" r="58" className="law-template__seal-rule" />
        <g className="law-template__seal-ring">
          <text style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__seal-text">
            <textPath href={\`#\${id}\`} textLength="462" lengthAdjust="spacingAndGlyphs">
              {ring}
            </textPath>
          </text>
        </g>
      </svg>
      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__seal-mark">
        {initials(brand)}
      </span>
    </div>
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
    document.fonts?.ready.then(fit);
  }, [text]);
  return (
    <svg
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
      className="law-template__wordmark"
      viewBox={box}
      aria-hidden="true"
    >
      <text ref={ref} x="0" y="0">
        {text}
      </text>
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
export default function LawFirmTemplate({
  brand = 'Hale & Mercer',
  theme = 'dark',
  decoration = 'default',
  accent = '#B8432C',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  // The founding partners take their surnames from the firm's name: "Hale & Mercer".
  const [one, two] = brand.split(/\\s*(?:&|\\+|,|\\band\\b)\\s*/);
  const founders = one && two ? [\`Eleanor \${one}\`, \`James \${two}\`] : ['Eleanor Hale', 'James Mercer'];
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

  const files = useRef(null);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [area, setArea] = useState(0);
  const [step, setStep] = useState(0);
  const [word, setWord] = useState(0);
  const [hold, setHold] = useState(false);
  const [filesAt, setFilesAt] = useState(0);
  const [matter, setMatter] = useState('');
  const [urgency, setUrgency] = useState(URGENCY[0]);
  const [sent, setSent] = useState('');
  const office = useOffices();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);

  // Client words turn every seven seconds, unless the reader is on them.
  useEffect(() => {
    if (hold || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setWord((i) => (i + 1) % WORDS.length), 7000);
    return () => window.clearTimeout(id);
  }, [word, hold, held]);

  // The step in the middle of the view is the active one.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const items = Array.from(el.querySelectorAll('[data-step]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStep(Number(e.target.dataset['step']));
        });
      },
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [scrollContainer]);

  // Case files: drag with a mouse, and keep the progress line in step.
  const onFiles = () => {
    const el = files.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setFilesAt(max > 0 ? el.scrollLeft / max : 0);
  };
  const grab = (e) => {
    if (e.pointerType !== 'mouse' || !files.current) return;
    drag.current = { on: true, x: e.clientX, left: files.current.scrollLeft, moved: false };
  };
  const pull = (e) => {
    const d = drag.current;
    if (!d.on || !files.current) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      files.current.setAttribute('data-dragging', '');
    }
    if (d.moved) files.current.scrollLeft = d.left - dx;
  };
  const drop = () => {
    drag.current.on = false;
    files.current?.removeAttribute('data-dragging');
  };
  const page = (dir) => {
    const el = files.current;
    if (!el) return;
    const card = el.querySelector('[data-file]');
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : el.clientWidth * 0.8), behavior: 'smooth' });
  };

  const send = (e) => {
    e.preventDefault();
    const n = String(Math.floor(1000 + Math.random() * 9000));
    const reference = \`\${initials(brand)}-\${new Date().getFullYear()}-\${n}\`;
    void deliver('consultation', e.currentTarget, { matter: matter ?? '', urgency: urgency ?? '', reference }, () =>
      setSent(reference),
    );
  };

  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const words = STATEMENT.split(' ');
  const q = WORDS[word];
  const sealId = \`lw-seal-\${initials(brand).toLowerCase()}\`;
  const links = [
    { n: '1', label: 'Practice', long: 'Practice areas', href: '#lw-practice', page: '02' },
    { n: '2', label: 'Results', long: 'Results', href: '#lw-results', page: '03' },
    { n: '3', label: 'Counsel', long: 'Our counsel', href: '#lw-counsel', page: '05' },
    { n: '4', label: 'Journal', long: 'Journal', href: '#lw-journal', page: '07' },
  ];
  const contents = [
    ...links,
    { n: '5', label: 'Contact', long: 'Book a consultation', href: '#lw-consult', page: '08' },
  ];
  const go = () => setMenu(false);

  return (
    <div
      ref={root}
      className={\`law-template \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--lw-accent': \`var(--cg-accent, \${accent})\`,
        '--lw-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
      }}
    >
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <header className="law-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          href="#lw-top"
          className="law-template__brand"
          onClick={go}
        >
          <span
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="law-template__brand-seal"
            aria-hidden="true"
          >
            {initials(brand)}
          </span>
          <span
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="law-template__brand-name"
          >
            {brand}
          </span>
        </a>
        <nav className="law-template__links" aria-label="Main">
          {links.map((l) => (
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              key={l.href}
              href={l.href}
              className="law-template__link"
            >
              <span className="law-template__link-n">§{l.n}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="law-template__nav-end">
          <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} href={TEL} className="law-template__nav-phone">
            {PHONE}
          </a>
          <a
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            href="#lw-consult"
            className="law-template__nav-cta"
            onClick={go}
          >
            Book a consultation
          </a>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="law-template__menu-btn"
            data-menu-button=""
            aria-expanded={menu}
            aria-controls="lw-contents"
            onClick={() => setMenu((m) => !m)}
          >
            <span className="law-template__menu-label">{menu ? 'Close' : 'Contents'}</span>
            <span className="law-template__menu-icon" aria-hidden="true" />
          </button>
        </div>
        <div id="lw-contents" className="law-template__contents" aria-hidden={!menu}>
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-head">
            <span>Contents</span>
            <span>Page</span>
          </p>
          <ol className="law-template__contents-list">
            {contents.map((l, i) => (
              <li key={l.href} style={{ '--lw-i': i }}>
                <a href={l.href} className="law-template__contents-link" tabIndex={menu ? 0 : -1} onClick={go}>
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="law-template__contents-n"
                  >
                    §{l.n}
                  </span>
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="law-template__contents-name"
                  >
                    {l.long}
                  </span>
                  <span className="law-template__leader" aria-hidden="true" />
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="law-template__contents-page"
                  >
                    {l.page}
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__contents-foot">
            <a href={TEL} tabIndex={menu ? 0 : -1}>
              {PHONE}
            </a>
            <span>A partner replies within two hours</span>
          </div>
        </div>
      </header>

      <main>
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section id="lw-top" className="law-template__hero" aria-labelledby="lw-hero-title">
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__hero-meta">
            <span>Attorneys at law</span>
            <span>Toronto · New York</span>
            <span className="law-template__hide-sm">Litigation · Corporate · Private client</span>
            <span>Est. 1994</span>
          </div>
          <div className="law-template__hero-head">
            <ol
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="law-template__lines"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }, (_, i) => (
                <li key={i}>{i + 1}</li>
              ))}
            </ol>
            <h1
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-hero-title"
              className="law-template__hero-title"
            >
              <span className="law-template__line">
                <span style={{ '--lw-i': 0 }}>Counsel for</span>
              </span>
              <span className="law-template__line">
                <span style={{ '--lw-i': 1 }}>the moments that</span>
              </span>
              <span className="law-template__line">
                <span style={{ '--lw-i': 2 }}>
                  <em>decide</em> everything.
                </span>
              </span>
            </h1>
          </div>
          <div className="law-template__hero-body">
            <div className="law-template__hero-intro">
              <p className="law-template__lede">
                A litigation and private client firm that takes on fewer cases than most, and sees every one of them
                through, from the first call to the final word.
              </p>
              <div className="law-template__hero-actions">
                <a
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  href="#lw-consult"
                  className="law-template__button"
                >
                  Book a free consultation
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  href="#lw-results"
                  className="law-template__text-link"
                >
                  See our results
                </a>
              </div>
              <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__promises">
                <li>A partner replies within two hours</li>
                <li>First meeting free of charge</li>
                <li>No win, no fee on injury claims</li>
              </ul>
            </div>
            <figure className="law-template__hero-figure" data-scroll>
              <div className="law-template__hero-frame">
                <img
                  className="law-template__hero-img"
                  src={photo(PHOTO.library, 1800)}
                  srcSet={srcSet(PHOTO.library)}
                  sizes="(min-width: 900px) 66vw, 100vw"
                  alt="A long library with dark wooden shelves of old books and white marble busts"
                  fetchPriority="high"
                />
              </div>
              <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__caption">
                <span>Plate I</span>
                <span>The reading room, where every case begins</span>
              </figcaption>
              <Seal brand={brand} id={sealId} />
            </figure>
          </div>
        </section>

        {/* ── Honours ledger ────────────────────────────────────── */}
        <section className="law-template__ledger" aria-label="Honours">
          <div className="law-template__ledger-track" style={{ animationPlayState: held ? 'paused' : undefined }}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="law-template__ledger-row" aria-hidden={copy === 1 || undefined}>
                {HONOURS.map((h) => (
                  <li key={h.body} className="law-template__honour">
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      className="law-template__honour-body"
                    >
                      {h.body}
                    </span>
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      className="law-template__honour-prize"
                    >
                      {h.prize}
                    </span>
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      className="law-template__honour-year"
                    >
                      {h.year}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '14px 16px 0' }}>
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
          </div>
        </section>

        {/* ── The firm ──────────────────────────────────────────── */}
        <section className="law-template__firm" aria-labelledby="lw-firm-title">
          <aside className="law-template__margin">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
              § 01
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-firm-title"
              className="law-template__section-name"
            >
              The firm
            </h2>
            <p className="law-template__marginalia">
              Founded by {founders.join(' and ')} in a two-room office above a bakery on Queen Street.
            </p>
          </aside>
          <div className="law-template__firm-body">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="law-template__statement"
              data-scroll
            >
              {words.map((w, i) => (
                <span
                  key={i}
                  className="law-template__word"
                  style={{
                    fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))',
                    '--lw-w': i / words.length,
                  }}
                >
                  {w}
                </span>
              ))}
            </p>
            <dl className="law-template__facts">
              {FACTS.map((f, i) => (
                <div
                  key={f.label}
                  className="law-template__fact"
                  data-reveal
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--lw-i': i }}
                >
                  <dt>
                    {f.label}
                    {f.note && <sup className="law-template__note-ref">*</sup>}
                  </dt>
                  <dd>
                    <Count
                      value={f.value}
                      decimals={f.decimals}
                      prefix={f.prefix}
                      suffix={f.suffix}
                      scrollContainer={scrollContainer}
                    />
                  </dd>
                </div>
              ))}
            </dl>
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footnote">
              * Past results do not guarantee a similar outcome in your matter.
            </p>
          </div>
        </section>

        {/* ── Practice areas ────────────────────────────────────── */}
        <section id="lw-practice" className="law-template__practice" aria-labelledby="lw-practice-title">
          <div className="law-template__head">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
              § 02
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-practice-title"
              className="law-template__title"
            >
              Six practices, <em>one standard</em>
            </h2>
            <p className="law-template__head-note">
              Every matter is led by a partner who has practised in that field for at least ten years.
            </p>
          </div>
          <ol className="law-template__clauses">
            {PRACTICE.map((p, i) => {
              const open = area === i;
              return (
                <li
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={p.name}
                  className="law-template__clause"
                  data-open={open || undefined}
                >
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="law-template__clause-h"
                  >
                    <button
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="button"
                      className="law-template__clause-btn"
                      aria-expanded={open}
                      aria-controls={\`lw-area-\${i}\`}
                      onClick={() => setArea(open ? -1 : i)}
                    >
                      <span
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="law-template__clause-n"
                      >
                        2.{i + 1}
                      </span>
                      <span
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="law-template__clause-name"
                      >
                        {p.name}
                      </span>
                      <span className="law-template__leader" aria-hidden="true" />
                      <span
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="law-template__clause-tag"
                      >
                        {p.tag}
                      </span>
                      <span className="law-template__clause-plus" aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={\`lw-area-\${i}\`} className="law-template__clause-panel" role="region" aria-label={p.name}>
                    <div className="law-template__clause-inner">
                      <div className="law-template__clause-copy">
                        <p className="law-template__clause-text">{p.text}</p>
                        <ul
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          className="law-template__clause-items"
                        >
                          {p.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                        <p
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          className="law-template__clause-meta"
                        >
                          {p.lawyers} {p.lawyers === 1 ? 'lawyer' : 'lawyers'} in this practice
                        </p>
                      </div>
                      <div className="law-template__clause-photo">
                        <img
                          src={photo(p.photo, 1200, 900)}
                          srcSet={\`\${photo(p.photo, 600, 450)} 600w, \${photo(p.photo, 1200, 900)} 1200w\`}
                          sizes="(min-width: 900px) 40vw, 90vw"
                          alt={p.alt}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Results: case files ───────────────────────────────── */}
        <section id="lw-results" className="law-template__results" aria-labelledby="lw-results-title">
          <div className="law-template__head law-template__head--row">
            <div>
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
                § 03
              </p>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                id="lw-results-title"
                className="law-template__title"
              >
                The record <em>speaks</em>
              </h2>
            </div>
            <div className="law-template__files-ctrl">
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                className="law-template__round"
                aria-label="Previous case"
                onClick={() => page(-1)}
              >
                ←
              </button>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                className="law-template__round"
                aria-label="Next case"
                onClick={() => page(1)}
              >
                →
              </button>
            </div>
          </div>
          <div
            ref={files}
            className="law-template__files"
            onScroll={onFiles}
            onPointerDown={grab}
            onPointerMove={pull}
            onPointerUp={drop}
            onPointerLeave={drop}
            onClickCapture={(e) => {
              if (drag.current.moved) {
                e.preventDefault();
                e.stopPropagation();
                drag.current.moved = false;
              }
            }}
            tabIndex={0}
            role="region"
            aria-label="Case files, scroll sideways"
          >
            {MATTERS.map((m, i) => (
              <article key={m.no} className="law-template__file" data-file data-reveal style={{ '--lw-i': i }}>
                <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-tab">
                  <span>Case No. {m.no}</span>
                  <span>{m.year}</span>
                </div>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-court">
                  {m.court}
                </p>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-result">
                  {m.result}
                </p>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-kind">
                  {m.kind}
                </p>
                <p className="law-template__file-text">{m.text}</p>
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__stamp">
                  {m.stamp}
                </span>
              </article>
            ))}
            <a href="#lw-consult" className="law-template__file law-template__file--cta" draggable={false}>
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-court">
                Your matter
              </span>
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__file-result">
                Next?
              </span>
              <span className="law-template__file-text">
                Tell us what happened. A partner will call you back today.
              </span>
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__text-link">
                Start a case review
              </span>
            </a>
          </div>
          <div className="law-template__files-bar" aria-hidden="true">
            <span style={{ '--lw-at': filesAt }} />
          </div>
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footnote">
            Case numbers are shortened. Past results do not guarantee a similar outcome.
          </p>
        </section>

        {/* ── How we work ───────────────────────────────────────── */}
        <section className="law-template__approach" aria-labelledby="lw-approach-title">
          <div className="law-template__approach-pin">
            <figure className="law-template__approach-figure" style={{ '--lw-step': step }}>
              <img
                src={photo(PHOTO.columns, 1400)}
                srcSet={srcSet(PHOTO.columns, 1800)}
                sizes="(min-width: 900px) 45vw, 100vw"
                alt="A row of stone columns in strong sunlight, in black and white"
                loading="lazy"
              />
              <figcaption
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="law-template__approach-count"
              >
                <span>{STEPS[step].mark}</span>
                <span>of IV</span>
              </figcaption>
            </figure>
          </div>
          <div className="law-template__approach-body">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
              § 04
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-approach-title"
              className="law-template__title"
            >
              How a case <em>runs</em> here
            </h2>
            <ol className="law-template__steps">
              {STEPS.map((s, i) => (
                <li key={s.mark} className="law-template__step" data-step={i} data-active={step === i || undefined}>
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__step-mark">
                    {s.mark}
                  </span>
                  <div>
                    <h3
                      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                      className="law-template__step-title"
                    >
                      {s.title}
                    </h3>
                    <p className="law-template__step-text">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Counsel ───────────────────────────────────────────── */}
        <section id="lw-counsel" className="law-template__counsel" aria-labelledby="lw-counsel-title">
          <div className="law-template__head law-template__head--row">
            <div>
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
                § 05
              </p>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                id="lw-counsel-title"
                className="law-template__title"
              >
                The people <em>on your side</em>
              </h2>
            </div>
            <p className="law-template__head-note">
              Thirty-eight lawyers, eleven partners. These four lead our largest practices.
            </p>
          </div>
          <ul className="law-template__people">
            {COUNSEL.map((c, i) => ({ ...c, name: founders[i] ?? c.name })).map((c, i) => (
              <li key={c.name} className="law-template__person" data-reveal style={{ '--lw-i': i }}>
                <figure className="law-template__portrait">
                  <img
                    src={photo(c.photo, 800, 1040)}
                    srcSet={\`\${photo(c.photo, 480, 624)} 480w, \${photo(c.photo, 800, 1040)} 800w\`}
                    sizes="(min-width: 900px) 25vw, 50vw"
                    alt={\`Portrait of \${c.name}\`}
                    loading="lazy"
                  />
                  <blockquote className="law-template__portrait-quote">“{c.quote}”</blockquote>
                </figure>
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="law-template__person-name"
                >
                  {c.name}
                </h3>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__person-role">
                  {c.role} · {c.area}
                </p>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__person-bar">
                  {c.bar}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Client words ──────────────────────────────────────── */}
        <section
          className="law-template__words"
          aria-labelledby="lw-words-title"
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div className="law-template__words-side">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
              § 06
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-words-title"
              className="law-template__section-name"
            >
              In their words
            </h2>
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="law-template__quote-mark"
              aria-hidden="true"
            >
              “
            </span>
          </div>
          <div className="law-template__words-main">
            <figure className="law-template__testimony" id="lw-word" role="tabpanel" aria-label={q.matter} key={word}>
              <blockquote
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="law-template__testimony-text"
              >
                {q.quote}
              </blockquote>
              <figcaption
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="law-template__testimony-who"
              >
                {q.name} <span>· {q.matter} client</span>
              </figcaption>
            </figure>
            <div
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="law-template__word-tabs"
              role="tablist"
              aria-label="Client words"
              onKeyDown={tabKeys}
            >
              {WORDS.map((w, i) => (
                <button
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  key={w.name}
                  type="button"
                  role="tab"
                  aria-selected={word === i}
                  aria-controls="lw-word"
                  tabIndex={word === i ? 0 : -1}
                  className="law-template__word-tab"
                  data-active={word === i || undefined}
                  data-hold={hold || undefined}
                  onClick={() => setWord(i)}
                >
                  <span
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="law-template__word-tab-n"
                  >
                    0{i + 1}
                  </span>
                  <span>{w.matter}</span>
                  <span
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="law-template__word-tab-bar"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginTop: 16 }} />
          </div>
        </section>

        {/* ── Journal ───────────────────────────────────────────── */}
        <section id="lw-journal" className="law-template__journal" aria-labelledby="lw-journal-title">
          <div className="law-template__head law-template__head--row">
            <div>
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
                § 07
              </p>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                id="lw-journal-title"
                className="law-template__title"
              >
                From the <em>journal</em>
              </h2>
            </div>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href="#lw-journal"
              className="law-template__text-link"
            >
              All articles
            </a>
          </div>
          <div className="law-template__articles">
            {JOURNAL.map((a, i) => (
              <article key={a.title} className="law-template__article" data-reveal style={{ '--lw-i': i }}>
                <a href="#lw-journal" className="law-template__article-link">
                  <div className="law-template__article-photo">
                    <img src={photo(a.photo, i === 0 ? 1400 : 900, i === 0 ? 900 : 700)} alt={a.alt} loading="lazy" />
                  </div>
                  <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__article-meta">
                    <span>{a.kind}</span>
                    <span>{a.date}</span>
                    <span>{a.read}</span>
                  </p>
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="law-template__article-title"
                  >
                    {a.title}
                  </h3>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ── Consultation ──────────────────────────────────────── */}
        <section id="lw-consult" className="law-template__consult" aria-labelledby="lw-consult-title">
          <div className="law-template__consult-copy">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
              § 08
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-consult-title"
              className="law-template__consult-title"
            >
              Tell us what happened. <em>We’ll take it from here.</em>
            </h2>
            <p className="law-template__consult-lede">
              Your first meeting is free and confidential. A partner reads every message and calls back within two
              working hours.
            </p>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href={TEL}
              className="law-template__consult-phone"
            >
              {PHONE}
            </a>
            <ul className="law-template__offices">
              {OFFICES.map((o) => {
                const s = office(o.zone);
                return (
                  <li key={o.city} className="law-template__office">
                    <p
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      className="law-template__office-city"
                    >
                      {o.city}
                    </p>
                    <p>
                      {o.street}
                      <br />
                      {o.post}
                    </p>
                    <p
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      className="law-template__office-status"
                      data-open={(s.known && s.open) || undefined}
                    >
                      <span aria-hidden="true" />
                      {s.known ? \`\${s.open ? 'Open now' : 'Closed now'} · \${s.time} local\` : 'Mon–Fri, 8:30–18:00'}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="law-template__consult-card">
            {sent ? (
              <div className="law-template__sent" role="status">
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__section-no">
                  Received
                </p>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__sent-title">
                  Thank you. A partner will call you today.
                </p>
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__sent-ref">
                  Your reference: {sent}
                </p>
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="button"
                  className="law-template__text-link"
                  onClick={() => setSent('')}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="law-template__form" onSubmit={send}>
                <fieldset className="law-template__fieldset">
                  <legend style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__legend">
                    What is it about?
                  </legend>
                  <div className="law-template__chips">
                    {MATTER_TYPES.map((t) => (
                      <label
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        key={t}
                        className="law-template__chip"
                      >
                        <input
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          type="radio"
                          name="lw-matter"
                          value={t}
                          checked={matter === t}
                          onChange={() => setMatter(t)}
                        />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="law-template__fields">
                  <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__field">
                    <span>Full name</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__field">
                    <span>Phone</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                    />
                  </label>
                  <label className="law-template__field law-template__field--wide">
                    <span>Email</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label className="law-template__field law-template__field--wide">
                    <span>In a few lines, what happened?</span>
                    <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="message" rows={4} />
                  </label>
                </div>
                <fieldset className="law-template__fieldset">
                  <legend style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__legend">
                    How soon do you need help?
                  </legend>
                  <div className="law-template__segment">
                    {URGENCY.map((u) => (
                      <label
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        key={u}
                        className="law-template__segment-opt"
                      >
                        <input
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          type="radio"
                          name="lw-urgency"
                          value={u}
                          checked={urgency === u}
                          onChange={() => setUrgency(u)}
                        />
                        <span>{u}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="law-template__form-end">
                  <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__fine">
                    Sending this form does not make us your lawyers, and everything you tell us stays confidential.
                  </p>
                  <button
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    type="submit"
                    className="law-template__button"
                  >
                    Request a call back
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="law-template__footer">
        <div className="law-template__footer-grid">
          <div className="law-template__footer-lead">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-line">
              Steady counsel <em>since 1994.</em>
            </p>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href="#lw-consult"
              className="law-template__text-link"
            >
              Book a consultation
            </a>
          </div>
          {OFFICES.map((o) => (
            <div key={o.city} className="law-template__footer-col">
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-h">
                {o.city}
              </p>
              <p>
                {o.street}
                <br />
                {o.post}
              </p>
            </div>
          ))}
          <div className="law-template__footer-col">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-h">
              Practice
            </p>
            <ul>
              {PRACTICE.slice(0, 4).map((p) => (
                <li key={p.name}>
                  <a href="#lw-practice">{p.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="law-template__footer-col">
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-h">
              Firm
            </p>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.long}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Wordmark text={brand} />
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="law-template__footer-base">
          <span>
            © {year} {brand} LLP
          </span>
          <span>Attorney advertising. Prior results do not guarantee a similar outcome.</span>
          <a href="#lw-top">Return to top ↑</a>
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