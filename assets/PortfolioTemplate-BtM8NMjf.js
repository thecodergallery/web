var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './PortfolioTemplate.css';

/**
 * PortfolioTemplate — a whole personal site for a designer or developer, with
 * sections made only for it: a navbar with an "available for work" light and
 * your local time, a big name hero with a rotating role, stacked work cards
 * that pile up as you scroll, two skill rows that slide past each other, an
 * experience list that opens, a list of writing, a contact block that copies
 * your email, and a small footer. Change the words right here to make it
 * yours. Dark or light theme, one accent colour. Zero dependencies.
 */
export interface PortfolioTemplateProps {
  /** Your name, used in the navbar, the hero and the footer. */
  brand?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for links, the status light and highlights. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Minimum height of the hero. */
  height?: string;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const EMAIL = 'hello@adareyes.design';
const TIME_ZONE = 'Europe/Lisbon';
const CITY = 'Lisbon';

const ROLES = ['product designer', 'front-end developer', 'design systems lead'];

const WORK = [
  { name: 'Fieldnote', kind: 'Mobile app', year: '2026', role: 'Design and build', text: 'A calm notes app for researchers. Took it from sketch to 40k users.', tags: ['iOS', 'React Native', 'Brand'], tone: '0' },
  { name: 'Harbor Bank', kind: 'Web platform', year: '2025', role: 'Lead designer', text: 'A new online bank for small shops, with a design system of 120 parts.', tags: ['Design system', 'Figma', 'Research'], tone: '1' },
  { name: 'Kiln Studio', kind: 'E-commerce', year: '2025', role: 'Design and build', text: 'A ceramics shop that sells out every drop in under an hour.', tags: ['Shopify', 'Motion', 'Art direction'], tone: '2' },
  { name: 'Orbit Labs', kind: 'SaaS dashboard', year: '2024', role: 'Front-end lead', text: 'Real-time charts for a space start-up, fast on any laptop.', tags: ['React', 'Data viz', 'WebGL'], tone: '3' },
];

const SKILLS_A = ['Product design', 'Design systems', 'Prototyping', 'Brand identity', 'User research', 'Motion design', 'Art direction'];
const SKILLS_B = ['React', 'TypeScript', 'Next.js', 'CSS', 'Figma', 'Framer', 'Node.js', 'Accessibility'];

const JOBS = [
  { years: '2024 to now', company: 'Independent', role: 'Designer and developer', text: 'Working with start-ups and studios on products, sites and design systems, from first sketch to launch.' },
  { years: '2021 to 2024', company: 'Harbor', role: 'Lead product designer', text: 'Led a team of five, shipped the new app and built the design system used by 60 engineers.' },
  { years: '2019 to 2021', company: 'Kite Studio', role: 'Designer and front-end developer', text: 'Designed and built sites for brands in fashion, food and music.' },
  { years: '2017 to 2019', company: 'Freelance', role: 'Web designer', text: 'First clients, first mistakes and a lot of learning.' },
];

const WRITING = [
  { title: 'A design system in one week', date: 'Nov 2026', read: '9 min' },
  { title: 'Making a React site feel instant', date: 'Oct 2026', read: '6 min' },
  { title: 'How I price a website project', date: 'Oct 2026', read: '5 min' },
  { title: 'Notes on calm interfaces', date: 'Aug 2026', read: '7 min' },
];

const SOCIAL = ['Dribbble', 'GitHub', 'LinkedIn', 'Read.cv'];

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
      { threshold: 0.15 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

export default function PortfolioTemplate({
  brand = 'Ada Reyes',
  theme = 'light', // 'dark' | 'light'
  decoration = 'default',
  accent = '#AA97F6',
  height = '100svh',
  scrollContainer,
  className = '',
}: PortfolioTemplateProps) {
  const root = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [role, setRole] = useState(0);
  const [clock, setClock] = useState('');
  const [job, setJob] = useState(0);
  const [copied, setCopied] = useState(false);
  useReveal(root);

  useEffect(() => {
    const read = () =>
      setClock(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE }));
    read();
    const id = window.setInterval(read, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  const copy = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, done);
    else done();
  };

  const go = () => setMenu(false);
  const initials = brand
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
  const [first, ...rest] = brand.split(' ');
  const last = rest.join(' ');
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const links = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Writing', href: '#writing' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div ref={root} className={\`folio-template \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--fo-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <header className="folio-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__brand" href="#top" aria-label={brand}>
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__initials">{initials}</span>
        </a>
        <span className="folio-template__status">
          <span className="folio-template__status-dot" aria-hidden="true" />
          Available for work
        </span>
        <span className="folio-template__clock">
          {CITY} {clock || '--:--'}
        </span>
        <nav className="folio-template__links" aria-label="Main">
          {links.map((l) => (
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={l.href} className="folio-template__link" href={l.href} onClick={go}>
              {l.label}
            </a>
          ))}
        </nav>
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__burger" type="button" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu((m) => !m)}>
          <span className="folio-template__burger-line" />
          <span className="folio-template__burger-line" />
        </button>
      </header>

      <section id="top" className="folio-template__hero" style={{ minHeight: height }}>
        <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__hello">Hello, I am</p>
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__name" aria-label={brand}>
          <span className="folio-template__name-row" aria-hidden="true">
            {first.split('').map((c, i) => (
              <span key={i} className="folio-template__char" style={{ '--fo-i': i } as CSSProperties}>
                {c}
              </span>
            ))}
          </span>
          {last && (
            <span className="folio-template__name-row" aria-hidden="true">
              {last.split('').map((c, i) => (
                <span key={i} className="folio-template__char" data-outline="" style={{ '--fo-i': i + first.length } as CSSProperties}>
                  {c === ' ' ? '\xA0' : c}
                </span>
              ))}
            </span>
          )}
        </h1>
        <div className="folio-template__hero-foot">
          <p className="folio-template__intro">
            A{' '}
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__role" key={role}>
              {ROLES[role]}
            </span>{' '}
            who makes calm, fast products for the web. Eight years, forty launches, one rule: make it simple.
          </p>
          <a className="folio-template__scroll" href="#work">
            <span className="folio-template__scroll-line" aria-hidden="true" />
            See my work
          </a>
        </div>
      </section>

      <section id="work" className="folio-template__section">
        <div className="folio-template__head" data-reveal="">
          <span className="folio-template__eyebrow">01 / Selected work</span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__title">Things I made with good people.</h2>
        </div>
        <div className="folio-template__stack">
          {WORK.map((w, i) => (
            <article key={w.name} className="folio-template__card" style={{ '--fo-i': i } as CSSProperties}>
              <div className="folio-template__card-info">
                <div className="folio-template__card-top">
                  <span className="folio-template__card-num">0{i + 1}</span>
                  <span className="folio-template__card-year">{w.year}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__card-name">{w.name}</h3>
                <p className="folio-template__card-kind">
                  {w.kind} · {w.role}
                </p>
                <p className="folio-template__card-text">{w.text}</p>
                <ul className="folio-template__tags">
                  {w.tags.map((t) => (
                    <li key={t} className="folio-template__tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <a className="folio-template__card-link" href="#contact">
                  View case study
                </a>
              </div>
              <div className="folio-template__screen" data-tone={w.tone} aria-hidden="true">
                <span className="folio-template__screen-bar" />
                <span className="folio-template__screen-block" />
                <span className="folio-template__screen-block" />
                <span className="folio-template__screen-block" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="folio-template__skills" aria-label="Skills">
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__skill-row">
          <div className="folio-template__skill-track">
            {[...SKILLS_A, ...SKILLS_A].map((s, i) => (
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={i} className="folio-template__skill" aria-hidden={i >= SKILLS_A.length || undefined}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__skill-row" data-reverse="">
          <div className="folio-template__skill-track">
            {[...SKILLS_B, ...SKILLS_B].map((s, i) => (
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={i} className="folio-template__skill" aria-hidden={i >= SKILLS_B.length || undefined}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="folio-template__section">
        <div className="folio-template__about">
          <div className="folio-template__head" data-reveal="">
            <span className="folio-template__eyebrow">02 / Experience</span>
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__title">Where I have been.</h2>
            <p className="folio-template__muted">I like small teams, clear goals and shipping every week. Open a row to read more.</p>
          </div>
          <ul className="folio-template__jobs" data-reveal="">
            {JOBS.map((j, i) => (
              <li key={j.years} className="folio-template__job" data-open={job === i || undefined}>
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__job-head" type="button" aria-expanded={job === i} onClick={() => setJob(job === i ? -1 : i)}>
                  <span className="folio-template__job-years">{j.years}</span>
                  <span className="folio-template__job-company">{j.company}</span>
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__job-role">{j.role}</span>
                  <span className="folio-template__job-icon" aria-hidden="true" />
                </button>
                <div className="folio-template__job-body">
                  <p className="folio-template__job-text">{j.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="writing" className="folio-template__section">
        <div className="folio-template__head" data-reveal="">
          <span className="folio-template__eyebrow">03 / Writing</span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__title">Notes from the work.</h2>
        </div>
        <ul className="folio-template__posts" data-reveal="">
          {WRITING.map((p) => (
            <li key={p.title}>
              <a className="folio-template__post" href="#writing">
                <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__post-title">{p.title}</span>
                <span className="folio-template__post-meta">
                  {p.date} · {p.read}
                </span>
                <span className="folio-template__post-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="folio-template__contact">
        <div className="folio-template__contact-inner" data-reveal="">
          <span className="folio-template__eyebrow">04 / Contact</span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="folio-template__contact-title">
            Have a project? <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__contact-accent">Let us talk.</span>
          </h2>
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="folio-template__email" type="button" onClick={copy} data-on={copied || undefined}>
            <span className="folio-template__email-text">{EMAIL}</span>
            <span className="folio-template__email-hint">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <p className="folio-template__muted">I reply within a day. Booking new projects from next month.</p>
          <ul className="folio-template__social">
            {SOCIAL.map((s) => (
              <li key={s}>
                <a className="folio-template__social-link" href="#contact">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="folio-template__footer">
        <span className="folio-template__footer-name">
          © {year} {brand}
        </span>
        <span className="folio-template__footer-note">Designed and built by hand in {CITY}.</span>
        <a className="folio-template__top" href="#top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}
`;export{e as default};