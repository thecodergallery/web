import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type RefObject } from 'react';
import './AgencyTemplate.css';

/**
 * AgencyTemplate — a whole site for a creative studio, with sections made
 * only for it: a navbar that opens a full-screen menu, a hero in huge type
 * with a sliding list of services, a project list with a preview that follows
 * the pointer, a service picker, playful process cards, a client quote, an
 * awards table, a contact block with a magnetic button and a budget picker,
 * and a footer with the studio name across the whole width. Change the words
 * right here to fit your studio. Dark or light theme, one accent colour.
 * Zero dependencies.
 */
export interface AgencyTemplateProps {
  /** Studio name, used in the navbar and the footer. */
  brand?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for highlights and buttons. */
  accent?: string;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const SERVICES_LINE = ['Brand identity', 'Websites', 'Motion', 'Strategy', 'Packaging', 'Campaigns'];

const PROJECTS = [
  { name: 'Moss & Co', kind: 'Brand identity', year: '2026', tone: '0' },
  { name: 'Pilot Coffee', kind: 'Packaging', year: '2026', tone: '1' },
  { name: 'Northlight', kind: 'Website', year: '2025', tone: '2' },
  { name: 'Fable Books', kind: 'Campaign', year: '2025', tone: '3' },
  { name: 'Arc Running', kind: 'Brand and web', year: '2024', tone: '4' },
];

const SERVICES = [
  { name: 'Brand', text: 'Who you are, said in one look. We find the idea, then build the system around it.', items: ['Strategy and naming', 'Logo and type', 'Brand guidelines', 'Tone of voice'] },
  { name: 'Digital', text: 'Sites and products that feel as good as they look, and load fast everywhere.', items: ['Websites', 'E-commerce', 'Design systems', 'Prototypes'] },
  { name: 'Motion', text: 'Logos that move, launch films and the small animations that make a brand feel alive.', items: ['Logo animation', 'Launch films', 'Social content', 'UI motion'] },
  { name: 'Campaign', text: 'Ideas big enough for a billboard and small enough for a phone screen.', items: ['Campaign ideas', 'Art direction', 'Photo and film', 'Out of home'] },
];

const PROCESS = [
  { title: 'Listen', text: 'Two weeks of questions, workshops and coffee. We learn your business before we touch a pencil.' },
  { title: 'Explore', text: 'Three bold routes, shown in the real world, so you can pick with confidence.' },
  { title: 'Craft', text: 'We build the chosen route in detail, from the logo to the last button.' },
  { title: 'Launch', text: 'We ship it with you, then stay close for the first months to keep it sharp.' },
];

const AWARDS = [
  { name: 'Awwwards, Site of the Day', project: 'Northlight', year: '2025' },
  { name: 'D&AD, Wood Pencil', project: 'Pilot Coffee', year: '2025' },
  { name: 'Brand New, Best of the Year', project: 'Moss & Co', year: '2024' },
  { name: 'Type Directors Club', project: 'Fable Books', year: '2024' },
];

const BUDGETS = ['Under $25k', '$25k to $75k', '$75k to $150k', '$150k+'];

const SOCIAL = ['Instagram', 'Behance', 'LinkedIn', 'Vimeo'];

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

export default function AgencyTemplate({
  brand = 'Studio Atlas',
  theme = 'light', // 'dark' | 'light'
  accent = '#DC6B46',
  scrollContainer,
  className = '',
}: AgencyTemplateProps) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const magnet = useRef<HTMLAnchorElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState(-1);
  const [service, setService] = useState(0);
  const [budget, setBudget] = useState('');
  const [sent, setSent] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [menu]);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const el = list.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--ag-y', `${e.clientY - r.top}px`);
  };

  const pull = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = magnet.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-mx', `${(e.clientX - r.left - r.width / 2) * 0.3}px`);
    el.style.setProperty('--ag-my', `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
  };
  const release = () => {
    magnet.current?.style.setProperty('--ag-mx', '0px');
    magnet.current?.style.setProperty('--ag-my', '0px');
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const s = SERVICES[service];
  const shown = PROJECTS[hover] ?? PROJECTS[0];
  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Studio', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div ref={root} className={`agency-template ${className}`} data-theme={theme} style={{ '--ag-accent': accent } as CSSProperties}>
      <header className="agency-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a className="agency-template__brand" href="#top" onClick={go}>
          {brand}
          <span className="agency-template__brand-dot" aria-hidden="true" />
        </a>
        <a className="agency-template__talk" href="#contact">
          Start a project
        </a>
        <button className="agency-template__menu-btn" type="button" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <span className="agency-template__menu-label">{menu ? 'Close' : 'Menu'}</span>
          <span className="agency-template__menu-icon" aria-hidden="true" />
        </button>
        <div className="agency-template__overlay" aria-hidden={!menu}>
          <nav className="agency-template__overlay-links" aria-label="Main">
            {links.map((l, i) => (
              <a key={l.href} className="agency-template__overlay-link" href={l.href} onClick={go} tabIndex={menu ? 0 : -1} style={{ '--ag-i': i } as CSSProperties}>
                <span className="agency-template__overlay-num">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="agency-template__overlay-foot">
            <span>hello@studioatlas.co</span>
            <span>Lisbon · New York</span>
          </div>
        </div>
      </header>

      <section id="top" className="agency-template__hero">
        <h1 className="agency-template__hero-title">
          <span className="agency-template__line">
            <span className="agency-template__line-inner" style={{ '--ag-i': 0 } as CSSProperties}>
              We make
            </span>
          </span>
          <span className="agency-template__line">
            <span className="agency-template__line-inner" style={{ '--ag-i': 1 } as CSSProperties}>
              brands people
            </span>
          </span>
          <span className="agency-template__line">
            <span className="agency-template__line-inner" style={{ '--ag-i': 2 } as CSSProperties}>
              <em className="agency-template__hero-accent">remember.</em>
            </span>
          </span>
        </h1>
        <div className="agency-template__hero-foot">
          <p className="agency-template__hero-text">
            {brand} is an independent studio of twelve. We help bold companies find their voice and show it everywhere.
          </p>
          <a className="agency-template__round" href="#work" aria-label="See our work">
            ↓
          </a>
        </div>
      </section>

      <div className="agency-template__ticker" aria-label="What we do">
        <div className="agency-template__ticker-track">
          {[...SERVICES_LINE, ...SERVICES_LINE].map((t, i) => (
            <span key={i} className="agency-template__ticker-item" aria-hidden={i >= SERVICES_LINE.length || undefined}>
              {t}
              <span className="agency-template__ticker-star" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="agency-template__section">
        <div className="agency-template__head" data-reveal="">
          <span className="agency-template__eyebrow">Selected work</span>
          <h2 className="agency-template__title">Recent projects</h2>
        </div>
        <div ref={list} className="agency-template__work" onPointerMove={follow} onPointerLeave={() => setHover(-1)} data-active={hover >= 0 || undefined}>
          <div className="agency-template__preview" data-tone={shown.tone} aria-hidden="true">
            <span className="agency-template__preview-name">{shown.name}</span>
          </div>
          {PROJECTS.map((p, i) => (
            <a
              key={p.name}
              className="agency-template__row"
              href="#contact"
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              data-dim={hover >= 0 && hover !== i ? '' : undefined}
              data-reveal=""
            >
              <span className="agency-template__thumb" data-tone={p.tone} aria-hidden="true" />
              <span className="agency-template__row-name">{p.name}</span>
              <span className="agency-template__row-kind">{p.kind}</span>
              <span className="agency-template__row-year">{p.year}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="services" className="agency-template__services">
        <div className="agency-template__services-inner">
          <div className="agency-template__head" data-reveal="">
            <span className="agency-template__eyebrow">What we do</span>
            <h2 className="agency-template__title">Four ways we help</h2>
          </div>
          <div className="agency-template__picker" data-reveal="">
            <div className="agency-template__picker-list" role="tablist" aria-label="Services">
              {SERVICES.map((sv, i) => (
                <button
                  key={sv.name}
                  className="agency-template__picker-btn"
                  type="button"
                  role="tab"
                  aria-selected={service === i}
                  data-on={service === i || undefined}
                  onClick={() => setService(i)}
                  onPointerEnter={() => setService(i)}
                >
                  <span className="agency-template__picker-num">0{i + 1}</span>
                  {sv.name}
                </button>
              ))}
            </div>
            <div className="agency-template__picker-panel" role="tabpanel" key={service}>
              <p className="agency-template__picker-text">{s.text}</p>
              <ul className="agency-template__picker-items">
                {s.items.map((it, i) => (
                  <li key={it} className="agency-template__picker-item" style={{ '--ag-i': i } as CSSProperties}>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="agency-template__section">
        <div className="agency-template__head" data-reveal="">
          <span className="agency-template__eyebrow">How we work</span>
          <h2 className="agency-template__title">Four steps, no surprises</h2>
        </div>
        <ol className="agency-template__process">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="agency-template__step" style={{ '--ag-i': i } as CSSProperties} data-reveal="">
              <span className="agency-template__step-num">{i + 1}</span>
              <h3 className="agency-template__step-title">{p.title}</h3>
              <p className="agency-template__step-text">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="agency-template__quote" data-reveal="">
        <span className="agency-template__quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote className="agency-template__quote-text">
          They did not just give us a logo. They gave us a way to talk about ourselves that the whole team believes in.
        </blockquote>
        <p className="agency-template__quote-by">Lena Ortiz, founder of Moss & Co</p>
      </section>

      <section className="agency-template__section">
        <div className="agency-template__head" data-reveal="">
          <span className="agency-template__eyebrow">Recognition</span>
          <h2 className="agency-template__title">Awards</h2>
        </div>
        <ul className="agency-template__awards" data-reveal="">
          {AWARDS.map((a) => (
            <li key={a.name} className="agency-template__award">
              <span className="agency-template__award-name">{a.name}</span>
              <span className="agency-template__award-project">{a.project}</span>
              <span className="agency-template__award-year">{a.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="agency-template__contact">
        <div className="agency-template__contact-inner">
          <div className="agency-template__contact-copy" data-reveal="">
            <h2 className="agency-template__contact-title">
              Got an idea?
              <br />
              <em className="agency-template__hero-accent">Let us talk.</em>
            </h2>
            <a ref={magnet} className="agency-template__magnet" href="#contact-form" onPointerMove={pull} onPointerLeave={release}>
              <span className="agency-template__magnet-label">Say hello</span>
            </a>
          </div>
          {sent ? (
            <div className="agency-template__sent" role="status">
              <strong className="agency-template__sent-title">Thank you.</strong>
              <span>We will write back within two working days.</span>
            </div>
          ) : (
            <form id="contact-form" className="agency-template__form" onSubmit={send} data-reveal="">
              <input className="agency-template__input" required placeholder="Your name" aria-label="Your name" />
              <input className="agency-template__input" type="email" required placeholder="Email" aria-label="Email" />
              <textarea className="agency-template__input" rows={3} placeholder="Tell us about the project" aria-label="About the project" />
              <fieldset className="agency-template__budgets">
                <legend className="agency-template__budgets-label">Budget</legend>
                {BUDGETS.map((b) => (
                  <button key={b} className="agency-template__budget" type="button" data-on={budget === b || undefined} aria-pressed={budget === b} onClick={() => setBudget(b)}>
                    {b}
                  </button>
                ))}
              </fieldset>
              <button className="agency-template__submit" type="submit">
                Send message <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="agency-template__footer">
        <div className="agency-template__footer-top">
          <div className="agency-template__footer-col">
            <span className="agency-template__footer-label">Lisbon</span>
            <span>Rua das Flores 28</span>
          </div>
          <div className="agency-template__footer-col">
            <span className="agency-template__footer-label">New York</span>
            <span>41 Bond Street</span>
          </div>
          <div className="agency-template__footer-col">
            <span className="agency-template__footer-label">Follow</span>
            {SOCIAL.map((x) => (
              <a key={x} className="agency-template__footer-link" href="#top">
                {x}
              </a>
            ))}
          </div>
        </div>
        <span className="agency-template__footer-brand" aria-hidden="true">
          {brand}
        </span>
        <div className="agency-template__footer-bottom">
          <span>
            © {year} {brand}
          </span>
          <a className="agency-template__footer-link" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
