import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type RefObject } from 'react';
import './SaasTemplate.css';

/**
 * SaasTemplate — a whole landing page for a software product, with sections
 * made only for it: a floating pill navbar that tightens as you scroll, a hero
 * with a sign-up field and a live product window, a logo wall, a three-step
 * pipeline with a feature grid, numbers that count up, pricing with a
 * monthly or yearly switch, a large quote slider, questions that open, a call
 * to action that glows under the pointer, and a footer with a status light.
 * Change the words right here to fit your product. Dark or light theme, one
 * accent colour. Zero dependencies.
 */
export interface SaasTemplateProps {
  /** Product name, used in the navbar and the footer. */
  brand?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for buttons, charts and highlights. */
  accent?: string;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const LOGOS = ['Lumen', 'Parcel', 'Quartz', 'Ember', 'Kestrel', 'Tandem'];

const PIPELINE = [
  { step: 'Connect', text: 'Plug in your tools in two clicks. Over 200 apps work out of the box.' },
  { step: 'Automate', text: 'Build flows that run on every new order, ticket or sign-up.' },
  { step: 'Measure', text: 'See what each flow saves you, in hours and in money.' },
];

const FEATURES = [
  { name: 'Visual builder', text: 'Drag steps into place. No code needed.' },
  { name: 'Smart retries', text: 'Failed steps try again, then tell you why.' },
  { name: 'Team spaces', text: 'Share flows with roles and approvals.' },
  { name: 'Audit log', text: 'Every run kept for a year, easy to search.' },
  { name: 'Single sign-on', text: 'Works with Google, Okta and Microsoft.' },
  { name: 'EU and US hosting', text: 'Keep your data where it has to live.' },
];

const METRICS = [
  { value: 12, suffix: 'M', label: 'flows run every day' },
  { value: 4800, suffix: '+', label: 'teams on board' },
  { value: 99.99, suffix: '%', label: 'uptime last year', decimals: 2 },
];

const PLANS = [
  { name: 'Starter', month: 0, text: 'For trying it out on your own.', items: ['5 flows', '1,000 runs a month', 'Email support'] },
  { name: 'Team', month: 39, text: 'For teams that run on it every day.', items: ['Unlimited flows', '50,000 runs a month', 'Team spaces', 'Chat support'], featured: true },
  { name: 'Scale', month: 129, text: 'For companies with many teams.', items: ['Everything in Team', '1M runs a month', 'Single sign-on', 'A named contact'] },
];

const QUOTES = [
  { text: 'We replaced four tools and two spreadsheets with one flow. Our support team got back a full day every week.', name: 'Priya Nair', role: 'Head of Ops, Parcel' },
  { text: 'It is the first automation tool our whole team actually likes using. Setup took one afternoon.', name: 'Jonas Berg', role: 'CTO, Kestrel' },
  { text: 'The audit log alone sold our finance team. The time we save is the bonus.', name: 'Maya Chen', role: 'COO, Quartz' },
];

const FAQ = [
  { q: 'Is there a free plan?', a: 'Yes. Starter is free forever, with five flows and a thousand runs a month.' },
  { q: 'Do I need to know how to code?', a: 'No. Every flow is built by dragging steps into place. Developers can add code steps if they want.' },
  { q: 'Can I cancel at any time?', a: 'Yes. Plans run month to month, and yearly plans are refunded for the months you do not use.' },
  { q: 'Where is my data stored?', a: 'You choose the EU or the US when you sign up, and your data stays there.' },
];

const FOOTER = [
  { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press'] },
  { title: 'Help', links: ['Docs', 'Guides', 'Status', 'Contact'] },
];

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

function Count({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const run = () => {
      let start = -1;
      const tick = (t: number) => {
        if (start < 0) start = t;
        const p = Math.min(1, Math.max(0, (t - start) / 1600));
        setShown(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) {
      setShown(value);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        io.disconnect();
        run();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {shown.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export default function SaasTemplate({
  brand = 'Northwind',
  theme = 'dark', // 'dark' | 'light'
  accent = '#6EDFC3',
  scrollContainer,
  className = '',
}: SaasTemplateProps) {
  const root = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [yearly, setYearly] = useState(true);
  const [quote, setQuote] = useState(0);
  const [runs, setRuns] = useState(48210);
  const [signed, setSigned] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  useEffect(() => {
    const id = window.setInterval(() => setRuns((r) => r + Math.floor(Math.random() * 9) + 3), 900);
    return () => window.clearInterval(id);
  }, []);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = glow.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ss-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--ss-y', `${e.clientY - r.top}px`);
  };

  const sign = (e: FormEvent) => {
    e.preventDefault();
    setSigned(true);
  };

  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const q = QUOTES[quote];
  const links = [
    { label: 'Product', href: '#product' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Customers', href: '#customers' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <div ref={root} className={`saas-template ${className}`} data-theme={theme} style={{ '--ss-accent': accent } as CSSProperties}>
      <header className="saas-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <div className="saas-template__pill">
          <a className="saas-template__brand" href="#top">
            <span className="saas-template__logo" aria-hidden="true">
              <span className="saas-template__logo-wave" />
              <span className="saas-template__logo-wave" />
              <span className="saas-template__logo-wave" />
            </span>
            {brand}
          </a>
          <nav className="saas-template__links" aria-label="Main">
            {links.map((l) => (
              <a key={l.href} className="saas-template__link" href={l.href} onClick={go}>
                {l.label}
              </a>
            ))}
            <a className="saas-template__link" data-mobile="" href="#top" onClick={go}>
              Sign in
            </a>
          </nav>
          <a className="saas-template__signin" href="#top">
            Sign in
          </a>
          <a className="saas-template__cta" href="#pricing">
            Start free
          </a>
          <button className="saas-template__burger" type="button" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu((m) => !m)}>
            <span className="saas-template__burger-line" />
            <span className="saas-template__burger-line" />
          </button>
        </div>
      </header>

      <section id="top" className="saas-template__hero">
        <a className="saas-template__badge" href="#product">
          <span className="saas-template__badge-new">New</span>
          Flows 2.0 with AI steps
          <span aria-hidden="true">→</span>
        </a>
        <h1 className="saas-template__hero-title">
          Busywork, <span className="saas-template__hero-accent">handled.</span>
        </h1>
        <p className="saas-template__hero-text">
          {brand} runs the repeat tasks between your apps, so your team can do the work that needs a person.
        </p>
        {signed ? (
          <p className="saas-template__signed" role="status">
            Check your inbox. Your free workspace is ready.
          </p>
        ) : (
          <form className="saas-template__signup" onSubmit={sign}>
            <input className="saas-template__signup-input" type="email" required placeholder="you@company.com" aria-label="Work email" />
            <button className="saas-template__signup-btn" type="submit">
              Start free
            </button>
          </form>
        )}
        <p className="saas-template__note">Free forever plan. No card needed.</p>

        <div className="saas-template__window" aria-hidden="true">
          <div className="saas-template__window-bar">
            <span className="saas-template__window-dot" />
            <span className="saas-template__window-dot" />
            <span className="saas-template__window-dot" />
            <span className="saas-template__window-url">app.{brand.toLowerCase()}.com/flows</span>
          </div>
          <div className="saas-template__window-body">
            <div className="saas-template__side">
              <span className="saas-template__side-item" data-on="" />
              <span className="saas-template__side-item" />
              <span className="saas-template__side-item" />
              <span className="saas-template__side-item" />
            </div>
            <div className="saas-template__main">
              <div className="saas-template__kpis">
                <div className="saas-template__kpi">
                  <span className="saas-template__kpi-label">Runs today</span>
                  <span className="saas-template__kpi-value">{runs.toLocaleString('en-US')}</span>
                </div>
                <div className="saas-template__kpi">
                  <span className="saas-template__kpi-label">Hours saved</span>
                  <span className="saas-template__kpi-value">1,284</span>
                </div>
              </div>
              <div className="saas-template__chart">
                {[38, 52, 44, 68, 60, 82, 74, 96].map((v, i) => (
                  <span key={i} className="saas-template__bar" style={{ '--ss-h': `${v}%`, '--ss-i': i } as CSSProperties} />
                ))}
              </div>
              <div className="saas-template__flow">
                <span className="saas-template__node">New order</span>
                <span className="saas-template__wire" />
                <span className="saas-template__node">Check stock</span>
                <span className="saas-template__wire" />
                <span className="saas-template__node" data-on="">
                  Email customer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="saas-template__logos" aria-label="Teams using it">
        <p className="saas-template__logos-title">Trusted by fast-moving teams</p>
        <ul className="saas-template__logo-grid">
          {LOGOS.map((l) => (
            <li key={l} className="saas-template__logo-cell">
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section id="product" className="saas-template__section">
        <div className="saas-template__head" data-reveal="">
          <span className="saas-template__eyebrow">How it works</span>
          <h2 className="saas-template__title">Three steps. Then it runs itself.</h2>
        </div>
        <ol className="saas-template__pipeline" data-reveal="">
          {PIPELINE.map((p, i) => (
            <li key={p.step} className="saas-template__stage" style={{ '--ss-i': i } as CSSProperties}>
              <span className="saas-template__stage-num">{i + 1}</span>
              <h3 className="saas-template__stage-name">{p.step}</h3>
              <p className="saas-template__stage-text">{p.text}</p>
            </li>
          ))}
        </ol>
        <ul className="saas-template__features">
          {FEATURES.map((f) => (
            <li key={f.name} className="saas-template__feature" data-reveal="">
              <span className="saas-template__feature-icon" aria-hidden="true" />
              <h3 className="saas-template__feature-name">{f.name}</h3>
              <p className="saas-template__feature-text">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="saas-template__metrics" aria-label="In numbers">
        {METRICS.map((m) => (
          <div key={m.label} className="saas-template__metric">
            <span className="saas-template__metric-value">
              <Count value={m.value} suffix={m.suffix} decimals={m.decimals} />
            </span>
            <span className="saas-template__metric-label">{m.label}</span>
          </div>
        ))}
      </section>

      <section id="pricing" className="saas-template__section">
        <div className="saas-template__head" data-reveal="">
          <span className="saas-template__eyebrow">Pricing</span>
          <h2 className="saas-template__title">Start free. Grow when you are ready.</h2>
          <div className="saas-template__switch" role="group" aria-label="Billing period">
            <button className="saas-template__switch-btn" type="button" data-on={!yearly || undefined} aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button className="saas-template__switch-btn" type="button" data-on={yearly || undefined} aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly <span className="saas-template__save">Save 20%</span>
            </button>
          </div>
        </div>
        <div className="saas-template__plans">
          {PLANS.map((p) => {
            const price = yearly ? Math.round(p.month * 0.8) : p.month;
            return (
              <article key={p.name} className="saas-template__plan" data-featured={p.featured || undefined} data-reveal="">
                {p.featured && <span className="saas-template__plan-flag">Most popular</span>}
                <h3 className="saas-template__plan-name">{p.name}</h3>
                <p className="saas-template__plan-text">{p.text}</p>
                <p className="saas-template__price">
                  <span className="saas-template__price-num" key={`${p.name}${yearly}`}>
                    ${price}
                  </span>
                  <span className="saas-template__price-per">{price === 0 ? 'forever' : yearly ? 'a month, billed yearly' : 'a month'}</span>
                </p>
                <ul className="saas-template__plan-list">
                  {p.items.map((it) => (
                    <li key={it} className="saas-template__plan-item">
                      {it}
                    </li>
                  ))}
                </ul>
                <a className="saas-template__plan-btn" href="#top">
                  {p.month === 0 ? 'Start free' : `Choose ${p.name}`}
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section id="customers" className="saas-template__quotes">
        <div className="saas-template__quote-inner" data-reveal="">
          <blockquote className="saas-template__quote" key={quote}>
            <p className="saas-template__quote-text">“{q.text}”</p>
            <footer className="saas-template__quote-by">
              <span className="saas-template__quote-avatar" aria-hidden="true">
                {q.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')}
              </span>
              <span>
                <strong className="saas-template__quote-name">{q.name}</strong>
                <span className="saas-template__quote-role">{q.role}</span>
              </span>
            </footer>
          </blockquote>
          <div className="saas-template__quote-nav">
            <button className="saas-template__arrow" type="button" aria-label="Previous quote" onClick={() => setQuote((quote + QUOTES.length - 1) % QUOTES.length)}>
              ←
            </button>
            <span className="saas-template__quote-count">
              0{quote + 1} / 0{QUOTES.length}
            </span>
            <button className="saas-template__arrow" type="button" aria-label="Next quote" onClick={() => setQuote((quote + 1) % QUOTES.length)}>
              →
            </button>
          </div>
        </div>
      </section>

      <section id="faq" className="saas-template__section">
        <div className="saas-template__faq">
          <div className="saas-template__head" data-reveal="">
            <span className="saas-template__eyebrow">FAQ</span>
            <h2 className="saas-template__title">Questions, answered.</h2>
          </div>
          <div className="saas-template__faq-list" data-reveal="">
            {FAQ.map((f, i) => (
              <details key={f.q} className="saas-template__faq-item" open={i === 0}>
                <summary className="saas-template__faq-q">{f.q}</summary>
                <p className="saas-template__faq-a">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="saas-template__section">
        <div ref={glow} className="saas-template__final" onPointerMove={move} data-reveal="">
          <h2 className="saas-template__final-title">Give your team its Fridays back.</h2>
          <p className="saas-template__final-text">Set up your first flow in ten minutes. Free forever for small teams.</p>
          <div className="saas-template__final-actions">
            <a className="saas-template__signup-btn" href="#top">
              Start free
            </a>
            <a className="saas-template__ghost" href="#faq">
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      <footer className="saas-template__footer">
        <div className="saas-template__footer-inner">
          <div className="saas-template__footer-about">
            <span className="saas-template__brand">
              <span className="saas-template__logo" aria-hidden="true">
                <span className="saas-template__logo-wave" />
                <span className="saas-template__logo-wave" />
                <span className="saas-template__logo-wave" />
              </span>
              {brand}
            </span>
            <p className="saas-template__muted">Automation for teams who would rather be doing something else.</p>
            <a className="saas-template__status" href="#top">
              <span className="saas-template__status-dot" aria-hidden="true" />
              All systems normal
            </a>
          </div>
          {FOOTER.map((c) => (
            <div key={c.title} className="saas-template__footer-col">
              <h3 className="saas-template__footer-title">{c.title}</h3>
              {c.links.map((l) => (
                <a key={l} className="saas-template__footer-link" href="#top">
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="saas-template__footer-bottom">
          <span>
            © {year} {brand}, Inc.
          </span>
          <span>Privacy · Terms · Security</span>
        </div>
      </footer>
    </div>
  );
}
