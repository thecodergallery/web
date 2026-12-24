var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './AgencyTemplate.css';

/**
 * AgencyTemplate — a whole site for a design studio, in an editorial style
 * with real photography and sections made only for it: a sticky navbar with a
 * live clock and a full-screen menu, a full-width hero whose photo opens to the
 * edges as you scroll, a statement that lights up word by word, a case-study
 * grid with a "View" cursor, a service list with a crossfading photo, a
 * process line that fills as you scroll, the studio and team, client quotes,
 * awards, a contact form with project and budget pickers, and a footer whose
 * wordmark fills the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own work, or swap photo() for your own image URLs.
 * Fonts: Instrument Serif and Inter Tight from Google Fonts (set fonts={false}
 * to load your own).
 */

const PHOTO = {
  hero: '1613759612065-d5971d32ca49',
  moss: '1763503839418-2b45c3d7a3c3',
  kumo: '1767721887917-ad186b3f5f2d',
  northlight: '1487958449943-2429e8be8625',
  fable: '1769490315625-6e669d53e698',
  arc: '1758506971683-c080e6f16ce9',
  brand: '1498075702571-ecb018f3752d',
  digital: '1512295767273-ac109ac3acfa',
  motion: '1767130298927-2df12c33e5d6',
  campaign: '1654120606734-105182b34b34',
  studio: '1565791380713-1756b9a05343',
  ana: '1534528741775-53994a69daeb',
  marco: '1507003211169-0a1dd7228f2d',
  theo: '1500648767791-00dcc994a43e',
  ines: '1494790108377-be9c29b29330',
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

const OFFICES = [
  { city: 'Lisbon', zone: 'Europe/Lisbon', street: 'Rua das Flores 28', post: '1200-195 Lisboa' },
  { city: 'New York', zone: 'America/New_York', street: '41 Bond Street', post: 'New York, NY 10012' },
];

const STATEMENT =
  'We are an independent studio of twelve designers, writers and makers. We help ambitious companies find the idea that makes them different, then show it everywhere people meet them.';

const FACTS = [
  { value: '12', label: 'People in two studios' },
  { value: '140+', label: 'Brands launched since 2014' },
  { value: '9', label: 'Industry awards' },
];

const PROJECTS = [
  {
    name: 'Moss & Co',
    kind: 'Skincare',
    tags: ['Identity', 'Packaging'],
    year: '2026',
    photo: PHOTO.moss,
    alt: 'A jar of white cream with its lid floating above it, over a grey rock',
    size: 'a',
  },
  {
    name: 'Kumo Matcha',
    kind: 'Tea',
    tags: ['Packaging', 'Retail'],
    year: '2026',
    photo: PHOTO.kumo,
    alt: 'Two green matcha tins with copper lettering, tilted against a pale wall',
    size: 'b',
  },
  {
    name: 'Northlight',
    kind: 'Architecture',
    tags: ['Website', 'Art direction'],
    year: '2025',
    photo: PHOTO.northlight,
    alt: 'A white geometric building with a glass facade against a bright sky',
    size: 'c',
  },
  {
    name: 'Fable Books',
    kind: 'Publishing',
    tags: ['Book design', 'Campaign'],
    year: '2025',
    photo: PHOTO.fable,
    alt: 'A sage green book cover with a small photo, lying in late sunlight on a dark table',
    size: 'd',
  },
  {
    name: 'Arc Running',
    kind: 'Sportswear',
    tags: ['Brand', 'Film'],
    year: '2024',
    photo: PHOTO.arc,
    alt: 'Black and white photo of a runner’s legs mid-stride, casting a long shadow',
    size: 'e',
  },
];

const SERVICES = [
  {
    name: 'Brand identity',
    text: 'Who you are, said in one look. We find the idea, then build a system strong enough to carry it for years.',
    items: ['Strategy and naming', 'Logo and type', 'Brand guidelines', 'Tone of voice'],
    photo: PHOTO.brand,
    alt: 'A designer drawing letters on tracing paper over a light table',
  },
  {
    name: 'Digital',
    text: 'Websites and products that feel as good as they look and load fast on every screen.',
    items: ['Websites', 'E-commerce', 'Design systems', 'Prototypes'],
    photo: PHOTO.digital,
    alt: 'A keyboard, drawing tablet and pen on a bright yellow desk',
  },
  {
    name: 'Motion and film',
    text: 'Logos that move, launch films and the small animations that make a brand feel alive.',
    items: ['Logo animation', 'Launch films', 'Social content', 'Product photography'],
    photo: PHOTO.motion,
    alt: 'A photo studio lit in warm orange and violet, with stands and reflectors',
  },
  {
    name: 'Campaigns',
    text: 'Ideas big enough for a billboard and small enough for a phone screen.',
    items: ['Campaign ideas', 'Art direction', 'Posters and print', 'Out of home'],
    photo: PHOTO.campaign,
    alt: 'Layers of torn event posters pasted on a city wall',
  },
];

const PROCESS = [
  {
    title: 'Listen',
    time: 'Weeks 1–2',
    text: 'Questions, workshops and coffee. We learn your business before we touch a pencil.',
  },
  {
    title: 'Explore',
    time: 'Weeks 3–5',
    text: 'Three bold routes, shown in the real world, so you can choose with confidence.',
  },
  {
    title: 'Craft',
    time: 'Weeks 6–10',
    text: 'We build the chosen route in detail, from the logo down to the last button.',
  },
  {
    title: 'Launch',
    time: 'Week 11 on',
    text: 'We ship it with you, then stay close for the first months to keep it sharp.',
  },
];

const TEAM = [
  { name: 'Ana Ferreira', role: 'Founder, creative director', photo: PHOTO.ana },
  { name: 'Marco Reyes', role: 'Design director', photo: PHOTO.marco },
  { name: 'Theo Laurent', role: 'Head of digital', photo: PHOTO.theo },
  { name: 'Inês Duarte', role: 'Motion lead', photo: PHOTO.ines },
];

const QUOTES = [
  {
    text: 'They did not just give us a logo. They gave us a way to talk about ourselves that the whole team believes in.',
    name: 'Lena Ortiz',
    role: 'Founder, Moss & Co',
    photo: PHOTO.moss,
  },
  {
    text: 'Our tins sold out in the first week. People keep them long after the tea is gone, which is the best review we could ask for.',
    name: 'Kenji Mori',
    role: 'Co-founder, Kumo Matcha',
    photo: PHOTO.kumo,
  },
  {
    text: 'The new site finally feels like our buildings: calm, precise and full of light. Enquiries doubled in three months.',
    name: 'Sofia Brandt',
    role: 'Partner, Northlight',
    photo: PHOTO.northlight,
  },
];

const AWARDS = [
  { name: 'Awwwards', prize: 'Site of the Day', project: 'Northlight', year: '2025' },
  { name: 'D&AD', prize: 'Wood Pencil', project: 'Kumo Matcha', year: '2025' },
  { name: 'Brand New', prize: 'Best of the Year', project: 'Moss & Co', year: '2024' },
  { name: 'Type Directors Club', prize: 'Certificate of Excellence', project: 'Fable Books', year: '2024' },
];

const KINDS = ['Brand', 'Website', 'Motion', 'Campaign'];
const BUDGETS = ['Under $25k', '$25k–75k', '$75k–150k', '$150k+'];
const SOCIAL = ['Instagram', 'Behance', 'LinkedIn', 'Vimeo'];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap';

function useFonts(on) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */
function useReveal(root) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    // A fully clipped element never counts as on screen, so its parent is watched for it.
    const watch = new Map();
    items.forEach((i) => {
      const seen = getComputedStyle(i).clipPath !== 'none' && i.parentElement ? i.parentElement : i;
      watch.set(seen, [...(watch.get(seen) ?? []), i]);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            watch.get(e.target)?.forEach((i) => i.setAttribute('data-shown', ''));
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    watch.forEach((_, seen) => io.observe(seen));
    return () => io.disconnect();
  }, [root]);
}

/**
 * Writes --ag-p on every [data-scroll] element once per frame: 0 when the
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
          item.style.setProperty('--ag-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--ag-p', Math.min(1, Math.max(0, p)).toFixed(4));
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

/** Returns a function that gives the time in a time zone, updated every 20 seconds. */
function useClock() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 20000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return (zone) =>
    now
      ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now)
      : '--:--';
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
      className="agency-template__wordmark"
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

/** @param {Record<string, any>} props */
export default function AgencyTemplate({
  brand = 'Studio Atlas',
  email = '',
  theme = 'light',
  decoration = 'default',
  accent = '#DC6B46',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`hello@\${handle}.example\`;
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

  const work = useRef(null);
  const magnet = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [service, setService] = useState(0);
  const [quote, setQuote] = useState(0);
  const [kinds, setKinds] = useState([]);
  const [budget, setBudget] = useState('');
  const [sent, setSent] = useState(false);
  const time = useClock();
  useFonts(fonts);
  useReveal(root);
  useScrollProgress(root, scrollContainer, setScrolled);

  const follow = (e) => {
    const el = work.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-cx', \`\${e.clientX - r.left}px\`);
    el.style.setProperty('--ag-cy', \`\${e.clientY - r.top}px\`);
  };

  const pull = (e) => {
    const el = magnet.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-mx', \`\${(e.clientX - r.left - r.width / 2) * 0.35}px\`);
    el.style.setProperty('--ag-my', \`\${(e.clientY - r.top - r.height / 2) * 0.35}px\`);
  };
  const release = () => {
    magnet.current?.style.setProperty('--ag-mx', '0px');
    magnet.current?.style.setProperty('--ag-my', '0px');
  };

  const toggleKind = (k) => setKinds((list) => (list.includes(k) ? list.filter((x) => x !== k) : [...list, k]));
  const send = (e) => {
    e.preventDefault();
    void deliver('contact', e.currentTarget, { help: kinds.join(', '), budget }, () => setSent(true));
  };

  const go = () => setMenu(false);
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const words = STATEMENT.split(' ');
  const q = QUOTES[quote];
  const step = (d) => setQuote((i) => (i + d + QUOTES.length) % QUOTES.length);
  const pad = (n) => String(n).padStart(2, '0');
  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Studio', href: '#studio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      ref={root}
      className={\`agency-template \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--ag-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <header className="agency-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="agency-template__brand"
          href="#top"
          onClick={go}
        >
          {brand}
          <sup
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__brand-mark"
          >
            ®
          </sup>
        </a>
        <nav className="agency-template__links" aria-label="Sections">
          {links.map((l, i) => (
            <a key={l.href} className="agency-template__link" href={l.href}>
              {l.label}
              <sup className="agency-template__link-num">0{i + 1}</sup>
            </a>
          ))}
        </nav>
        <span className="agency-template__clock">
          <span className="agency-template__clock-dot" aria-hidden="true" />
          {OFFICES[0].city} {time(OFFICES[0].zone)}
        </span>
        <a className="agency-template__cta" href="#contact">
          Start a project
        </a>
        <button
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          className="agency-template__menu-btn"
          type="button"
          data-menu-button=""
          aria-expanded={menu}
          aria-controls="agency-template-menu"
          onClick={() => setMenu((m) => !m)}
        >
          <span>{menu ? 'Close' : 'Menu'}</span>
          <span className="agency-template__menu-icon" aria-hidden="true" />
        </button>
        <div id="agency-template-menu" className="agency-template__overlay" aria-hidden={!menu}>
          <nav className="agency-template__overlay-links" aria-label="Main">
            {links.map((l, i) => (
              <a
                key={l.href}
                className="agency-template__overlay-link"
                href={l.href}
                onClick={go}
                tabIndex={menu ? 0 : -1}
                style={{ '--ag-i': i }}
              >
                <span className="agency-template__overlay-num">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="agency-template__overlay-foot">
            <a className="agency-template__overlay-mail" href={\`mailto:\${EMAIL}\`} tabIndex={menu ? 0 : -1}>
              {EMAIL}
            </a>
            <span>{OFFICES.map((o) => o.city).join(' · ')}</span>
          </div>
        </div>
      </header>

      <section id="top" className="agency-template__hero">
        <div className="agency-template__hero-meta">
          <span>(01) Independent design studio</span>
          <span>Brand, digital and motion</span>
          <span>{OFFICES.map((o) => o.city).join(' / ')}</span>
          <span>Since 2014</span>
        </div>
        <h1
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="agency-template__hero-title"
        >
          <span className="agency-template__line">
            <span className="agency-template__line-inner" style={{ '--ag-i': 0 }}>
              Design that makes
            </span>
          </span>
          <span className="agency-template__line">
            <span className="agency-template__line-inner" style={{ '--ag-i': 1 }}>
              people{' '}
              <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">
                feel
              </em>{' '}
              something
            </span>
          </span>
        </h1>
        <div className="agency-template__hero-row">
          <p
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__hero-text"
          >
            {brand} builds brands, websites and films for companies that would rather be remembered than liked.
          </p>
          <a className="agency-template__hero-link" href="#work">
            See selected work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <figure className="agency-template__reel" data-scroll="">
          <img
            className="agency-template__reel-img"
            src={photo(PHOTO.hero, 1800)}
            srcSet={srcSet(PHOTO.hero)}
            sizes="100vw"
            width={2400}
            height={1600}
            alt="Two designers walking past a studio wall covered in printed logo sketches and photos"
            fetchPriority="high"
          />
          <figcaption className="agency-template__reel-cap">
            <span>Inside the studio, Lisbon</span>
            <span>Moss & Co identity review</span>
          </figcaption>
          <a className="agency-template__badge" href="#contact" aria-label="Start a project">
            <svg
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="agency-template__badge-ring"
              viewBox="0 0 120 120"
              aria-hidden="true"
            >
              <defs>
                <path id="agency-template-circle" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />
              </defs>
              <text>
                <textPath href="#agency-template-circle" textLength="282">
                  Start a project · Start a project ·
                </textPath>
              </text>
            </svg>
            <span className="agency-template__badge-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </figure>
      </section>

      <section className="agency-template__intro">
        <span className="agency-template__label">(02) The studio</span>
        <p className="agency-template__statement" data-scroll="" style={{ '--ag-n': words.length }}>
          {words.map((w, i) => (
            <span
              key={i}
              className="agency-template__word"
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--ag-i': i }}
            >
              {w}{' '}
            </span>
          ))}
        </p>
        <dl className="agency-template__facts">
          {FACTS.map((f, i) => (
            <div key={f.label} className="agency-template__fact" data-reveal="" style={{ '--ag-i': i }}>
              <dt className="agency-template__fact-value">{f.value}</dt>
              <dd className="agency-template__fact-label">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="agency-template__section">
        <div className="agency-template__head">
          <span className="agency-template__label">(03) Selected work</span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__title"
          >
            Recent{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">
              projects
            </em>
            <sup className="agency-template__count">{pad(PROJECTS.length)}</sup>
          </h2>
        </div>
        <div ref={work} className="agency-template__work" onPointerMove={follow}>
          <span className="agency-template__cursor" aria-hidden="true">
            View
          </span>
          {PROJECTS.map((p) => (
            <a key={p.name} className="agency-template__case" href="#contact" data-size={p.size}>
              <span className="agency-template__case-media" data-reveal="" data-scroll="">
                <img
                  className="agency-template__case-img"
                  src={photo(p.photo, 1200)}
                  srcSet={srcSet(p.photo)}
                  sizes={p.size === 'c' ? '100vw' : '(min-width: 900px) 60vw, 100vw'}
                  width={1600}
                  height={1200}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="agency-template__case-info">
                <span className="agency-template__case-name">{p.name}</span>
                <span className="agency-template__case-kind">{p.kind}</span>
                <span className="agency-template__case-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="agency-template__tag">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="agency-template__case-year">{p.year}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="services" className="agency-template__services">
        <div className="agency-template__head">
          <span className="agency-template__label">(04) What we do</span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__title"
          >
            Four ways{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">
              we help
            </em>
          </h2>
        </div>
        <div className="agency-template__services-grid">
          <div className="agency-template__service-list">
            {SERVICES.map((sv, i) => (
              <div key={sv.name} className="agency-template__service" data-on={service === i || undefined}>
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="agency-template__service-heading"
                >
                  <button
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="agency-template__service-btn"
                    type="button"
                    id={\`agency-template-service-\${i}\`}
                    aria-expanded={service === i}
                    aria-controls={\`agency-template-panel-\${i}\`}
                    onClick={() => setService(i)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setService(i)}
                  >
                    <span className="agency-template__service-num">0{i + 1}</span>
                    <span className="agency-template__service-name">{sv.name}</span>
                    <span className="agency-template__service-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="agency-template__service-panel"
                  id={\`agency-template-panel-\${i}\`}
                  role="region"
                  aria-labelledby={\`agency-template-service-\${i}\`}
                >
                  <div className="agency-template__service-body">
                    <p className="agency-template__service-text">{sv.text}</p>
                    <ul className="agency-template__service-items">
                      {sv.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <img
                      className="agency-template__service-thumb"
                      src={photo(sv.photo, 900, 600)}
                      width={900}
                      height={600}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="agency-template__service-frame">
            {SERVICES.map((sv, i) => (
              <img
                key={sv.name}
                className="agency-template__service-img"
                data-on={service === i || undefined}
                src={photo(sv.photo, 1400, 1700)}
                width={1400}
                height={1700}
                alt={service === i ? sv.alt : ''}
                loading="lazy"
                decoding="async"
              />
            ))}
            <span className="agency-template__service-caption">
              {pad(service + 1)} / {pad(SERVICES.length)} · {SERVICES[service].name}
            </span>
          </div>
        </div>
      </section>

      <section className="agency-template__section">
        <div className="agency-template__head">
          <span className="agency-template__label">(05) How we work</span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__title"
          >
            Eleven weeks,{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">
              no surprises
            </em>
          </h2>
        </div>
        <ol className="agency-template__process" data-scroll="">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="agency-template__step" data-reveal="" style={{ '--ag-i': i }}>
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__step-num">
                {pad(i + 1)}
              </span>
              <span className="agency-template__step-time">{p.time}</span>
              <h3
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="agency-template__step-title"
              >
                {p.title}
              </h3>
              <p className="agency-template__step-text">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="studio" className="agency-template__section">
        <div className="agency-template__studio">
          <figure className="agency-template__studio-photo" data-reveal="" data-scroll="">
            <img
              className="agency-template__studio-img"
              src={photo(PHOTO.studio, 1400)}
              srcSet={srcSet(PHOTO.studio, 1800)}
              sizes="(min-width: 900px) 55vw, 100vw"
              width={1600}
              height={1600}
              alt="A sunlit studio with a long wooden table and a stool against a white wall"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="agency-template__studio-copy">
            <span className="agency-template__label">(06) People</span>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="agency-template__title"
            >
              Small on{' '}
              <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">
                purpose
              </em>
            </h2>
            <p className="agency-template__studio-text">
              No account managers and no hand-offs. The people you meet on the first call are the people who design your
              work, from the first sketch to launch day.
            </p>
            <a className="agency-template__text-link" href="#contact">
              We are hiring a senior designer <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <ul className="agency-template__team">
          {TEAM.map((m, i) => (
            <li key={m.name} className="agency-template__member" data-reveal="" style={{ '--ag-i': i }}>
              <span className="agency-template__member-photo">
                <img
                  src={photo(m.photo, 700, 900)}
                  width={700}
                  height={900}
                  alt={\`Portrait of \${m.name}\`}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="agency-template__member-name">{m.name}</span>
              <span className="agency-template__member-role">{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="agency-template__quotes" aria-roledescription="carousel" aria-label="What clients say">
        <span className="agency-template__label">(07) Kind words</span>
        <div className="agency-template__quote" key={quote} aria-live="polite">
          <img
            className="agency-template__quote-img"
            src={photo(q.photo, 600, 750)}
            width={600}
            height={750}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <blockquote
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="agency-template__quote-text"
          >
            <p>“{q.text}”</p>
            <footer className="agency-template__quote-by">
              <strong>{q.name}</strong>
              <span>{q.role}</span>
            </footer>
          </blockquote>
        </div>
        <div className="agency-template__quote-nav">
          <span className="agency-template__quote-count">
            {pad(quote + 1)} / {pad(QUOTES.length)}
          </span>
          <span className="agency-template__quote-bar" aria-hidden="true">
            <span
              className="agency-template__quote-fill"
              style={{ width: \`\${((quote + 1) / QUOTES.length) * 100}%\` }}
            />
          </span>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="agency-template__arrow"
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous quote"
          >
            ←
          </button>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="agency-template__arrow"
            type="button"
            onClick={() => step(1)}
            aria-label="Next quote"
          >
            →
          </button>
        </div>
      </section>

      <section className="agency-template__section">
        <div className="agency-template__head">
          <span className="agency-template__label">(08) Recognition</span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__title"
          >
            Awards
          </h2>
        </div>
        <ul className="agency-template__awards">
          {AWARDS.map((a) => (
            <li key={a.name} className="agency-template__award" data-reveal="">
              <span className="agency-template__award-name">{a.name}</span>
              <span className="agency-template__award-prize">{a.prize}</span>
              <span className="agency-template__award-project">{a.project}</span>
              <span className="agency-template__award-year">{a.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="agency-template__contact">
        <div className="agency-template__contact-copy">
          <span className="agency-template__label">(09) Contact</span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="agency-template__contact-title"
          >
            Have an idea?{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__serif">
              Let us talk.
            </em>
          </h2>
          <div className="agency-template__contact-row">
            <a
              ref={magnet}
              className="agency-template__magnet"
              href="#contact-form"
              onPointerMove={pull}
              onPointerLeave={release}
            >
              <span>Say hello</span>
            </a>
            <div className="agency-template__contact-direct">
              <a className="agency-template__text-link" href={\`mailto:\${EMAIL}\`}>
                {EMAIL}
              </a>
              <a className="agency-template__text-link" href="tel:+351210000000">
                +351 21 000 0000
              </a>
              <span className="agency-template__muted">We reply within two working days.</span>
            </div>
          </div>
        </div>
        {sent ? (
          <div className="agency-template__sent" role="status">
            <strong style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="agency-template__sent-title">
              Thank you.
            </strong>
            <span>We will write back within two working days.</span>
          </div>
        ) : (
          <form id="contact-form" className="agency-template__form" onSubmit={send}>
            <fieldset className="agency-template__chips">
              <legend className="agency-template__chips-label">I need help with</legend>
              {KINDS.map((k) => (
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={k}
                  className="agency-template__chip"
                  type="button"
                  aria-pressed={kinds.includes(k)}
                  data-on={kinds.includes(k) || undefined}
                  onClick={() => toggleKind(k)}
                >
                  {k}
                </button>
              ))}
            </fieldset>
            <div className="agency-template__fields">
              <label className="agency-template__field">
                <span className="agency-template__field-label">Name</span>
                <input
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="agency-template__input"
                  required
                  name="name"
                  autoComplete="name"
                />
              </label>
              <label className="agency-template__field">
                <span className="agency-template__field-label">Email</span>
                <input
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="agency-template__input"
                  type="email"
                  required
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="agency-template__field">
              <span className="agency-template__field-label">About the project</span>
              <textarea
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="agency-template__input"
                name="message"
                rows={3}
              />
            </label>
            <fieldset className="agency-template__chips">
              <legend className="agency-template__chips-label">Budget</legend>
              {BUDGETS.map((b) => (
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={b}
                  className="agency-template__chip"
                  type="button"
                  aria-pressed={budget === b}
                  data-on={budget === b || undefined}
                  onClick={() => setBudget(b)}
                >
                  {b}
                </button>
              ))}
            </fieldset>
            <button
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="agency-template__submit"
              type="submit"
            >
              Send message <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </section>

      <footer className="agency-template__footer">
        <div className="agency-template__footer-top">
          {OFFICES.map((o) => (
            <div key={o.city} className="agency-template__footer-col">
              <span className="agency-template__footer-label">
                {o.city} <span className="agency-template__footer-time">{time(o.zone)}</span>
              </span>
              <span>{o.street}</span>
              <span>{o.post}</span>
            </div>
          ))}
          <div className="agency-template__footer-col">
            <span className="agency-template__footer-label">Follow</span>
            {SOCIAL.map((x) => (
              <a key={x} className="agency-template__footer-link" href="#top">
                {x}
              </a>
            ))}
          </div>
          <div className="agency-template__footer-col">
            <span className="agency-template__footer-label">New work, once a month</span>
            <a className="agency-template__footer-link" href="#contact">
              Join the newsletter →
            </a>
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="agency-template__footer-bottom">
          <span>
            © {year} {brand}
          </span>
          <span>Photos from Unsplash</span>
          <a className="agency-template__footer-link" href="#top">
            Back to top ↑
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