var e=`import { useEffect, useRef, useState } from 'react';
import './ConstructionTemplate.css';

/**
 * ConstructionTemplate — a whole site for a builder, with sections made only
 * for it: a licence bar and a hazard stripe, a block navbar, a hero with a
 * video (or a moving blueprint grid) and a live strip of numbers, numbered
 * service tiles, projects you can filter, a before and after slider, a build
 * timeline that draws itself, safety badges, a three step quote form and a
 * striped footer. Change the words right here to fit your company. Dark or
 * light theme, one accent colour. Zero dependencies.
 */

const STATS = [
  { value: '420+', label: 'Projects handed over' },
  { value: '28', label: 'Years building' },
  { value: '0', label: 'Lost-time injuries in 2025' },
  { value: '5 yr', label: 'Guarantee on our work' },
];

const SERVICES = [
  { name: 'New homes', text: 'Custom homes from bare land to keys in the door, with one fixed price.' },
  { name: 'Extensions', text: 'Single and double storey additions, planning and permits handled.' },
  { name: 'Commercial fit-out', text: 'Offices, shops and restaurants built around your opening date.' },
  { name: 'Renovations', text: 'Kitchens, bathrooms and whole-house refits, lived-in or empty.' },
  { name: 'Roofing and structure', text: 'New roofs, steel beams and foundation repairs by our own crews.' },
  { name: 'Project management', text: 'We run your architect, trades and inspections on one schedule.' },
];

const PROJECTS = [
  { name: 'Cedar Ridge House', kind: 'Homes', place: 'North Hills', size: '3,400 sq ft', weeks: '38 weeks', tone: 0 },
  { name: 'Foundry Lofts', kind: 'Commercial', place: 'Old Town', size: '18 units', weeks: '64 weeks', tone: 1 },
  { name: 'Lakeview Kitchen', kind: 'Renovation', place: 'Westlake', size: '420 sq ft', weeks: '6 weeks', tone: 2 },
  {
    name: 'Harbor Clinic',
    kind: 'Commercial',
    place: 'Harbor District',
    size: '9,800 sq ft',
    weeks: '22 weeks',
    tone: 3,
  },
  { name: 'Maple Street Addition', kind: 'Homes', place: 'Elm Park', size: '850 sq ft', weeks: '14 weeks', tone: 4 },
  { name: 'Brickworks Café', kind: 'Renovation', place: 'Riverside', size: '1,900 sq ft', weeks: '9 weeks', tone: 5 },
];

const KINDS = ['All', 'Homes', 'Commercial', 'Renovation'];

const TIMELINE = [
  {
    week: 'Week 0',
    title: 'Site visit and quote',
    text: 'We walk the site with you and send a fixed, itemised quote within five days.',
  },
  {
    week: 'Week 2',
    title: 'Drawings and permits',
    text: 'Our architects draw it up and we file every permit for you.',
  },
  {
    week: 'Week 6',
    title: 'Groundwork and frame',
    text: 'Foundations poured, frame up, with a photo update every Friday.',
  },
  {
    week: 'Week 14',
    title: 'Fit-out and finish',
    text: 'Trades in, finishes chosen with you, snag list cleared as we go.',
  },
  {
    week: 'Handover',
    title: 'Keys and guarantee',
    text: 'A final walk-through, a clean site and a five year guarantee in writing.',
  },
];

const BADGES = [
  'Licensed and insured',
  'OSHA 30 certified crews',
  'Green building partner',
  'BBB A+ rated',
  '$5M liability cover',
];

const TYPES = ['New home', 'Extension', 'Renovation', 'Commercial'];

function useReveal(root) {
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
      { threshold: 0.15 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

export default function ConstructionTemplate({
  brand = 'Northbeam Build',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'default',
  accent = '#E8A13A',
  video = '',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [kind, setKind] = useState('All');
  const [split, setSplit] = useState(50);
  const [step, setStep] = useState(0);
  const [type, setType] = useState(TYPES[0]);
  const [budget, setBudget] = useState(150);
  const [sent, setSent] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  const list = PROJECTS.filter((p) => kind === 'All' || p.kind === kind);
  const next = (e) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else setSent(true);
  };
  const go = () => setMenu(false);
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'How we build', href: '#process' },
    { label: 'Contact', href: '#quote' },
  ];

  return (
    <div ref={root} className={\`build-template \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bt-accent': \`var(--cg-accent, \${accent})\` }}>
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__licence">
        <span className="build-template__licence-text">Licensed and insured · Lic. CB-204417</span>
        <span className="build-template__licence-text">Mon to Sat, 7 am to 5 pm</span>
      </div>
      <div className="build-template__stripe" aria-hidden="true" />

      <header className="build-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__brand" href="#top">
          <span className="build-template__mark" aria-hidden="true">
            <span className="build-template__beam" />
            <span className="build-template__beam" />
          </span>
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__brand-name">{brand}</span>
        </a>
        <nav className="build-template__links" aria-label="Main">
          {links.map((l, i) => (
            <a key={l.href} className="build-template__link" href={l.href} onClick={go}>
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__link-num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="build-template__nav-cta" href="#quote" onClick={go}>
          Get a quote
        </a>
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          className="build-template__burger"
          type="button"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? 'Close' : 'Menu'}
        </button>
      </header>

      <main>
        <section id="top" className="build-template__hero" style={{ minHeight: height }}>
          {video ? (
            <video className="build-template__video" src={video} autoPlay muted loop playsInline aria-hidden="true" />
          ) : (
            <div className="build-template__grid" aria-hidden="true">
              <span className="build-template__cross" />
            </div>
          )}
          <div className="build-template__shade" aria-hidden="true" />
          <div className="build-template__hero-inner">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__live">
              <span className="build-template__live-dot" aria-hidden="true" />
              Now on site: 6 projects across the county
            </span>
            <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__hero-title">
              We build
              <br />
              what <span className="build-template__hero-accent">lasts.</span>
            </h1>
            <p className="build-template__hero-text">
              Homes, extensions and commercial builds with one fixed price, one site lead and a five year guarantee.
            </p>
            <div className="build-template__hero-actions">
              <a className="build-template__btn" href="#quote">
                Get a fixed quote
              </a>
              <a className="build-template__line-btn" href="#projects">
                See our projects
              </a>
            </div>
          </div>
          <dl className="build-template__stats">
            {STATS.map((s, i) => (
              <div key={s.label} className="build-template__stat" style={{ '--bt-i': i }}>
                <dt style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__stat-label">{s.label}</dt>
                <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__stat-value">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="services" className="build-template__section">
          <div className="build-template__head" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">01 / Services</span>
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__title">One crew. Every trade.</h2>
          </div>
          <div className="build-template__services">
            {SERVICES.map((s, i) => (
              <a key={s.name} className="build-template__service" href="#quote" data-reveal="">
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__service-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__service-name">{s.name}</h3>
                <p className="build-template__service-text">{s.text}</p>
                <span className="build-template__service-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="projects" className="build-template__projects">
          <div className="build-template__projects-head" data-reveal="">
            <div className="build-template__head">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">02 / Projects</span>
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__title">Built, signed off, lived in.</h2>
            </div>
            <div className="build-template__filters" role="tablist" aria-label="Project type">
              {KINDS.map((k) => (
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={k}
                  className="build-template__filter"
                  type="button"
                  role="tab"
                  aria-selected={kind === k}
                  data-on={kind === k || undefined}
                  onClick={() => setKind(k)}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <div className="build-template__project-grid" key={kind}>
            {list.map((p, i) => (
              <article key={p.name} className="build-template__project" style={{ '--bt-i': i }}>
                <div className="build-template__photo" data-tone={p.tone} aria-hidden="true" />
                <div className="build-template__project-meta">
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__project-kind">{p.kind}</span>
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__project-name">{p.name}</h3>
                  <span className="build-template__project-facts">
                    {p.place} · {p.size} · {p.weeks}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="build-template__compare" data-reveal="" style={{ '--bt-split': \`\${split}%\` }}>
            <div className="build-template__compare-after" aria-hidden="true">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__compare-label">After</span>
            </div>
            <div className="build-template__compare-before" aria-hidden="true">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__compare-label">Before</span>
            </div>
            <span className="build-template__compare-handle" aria-hidden="true" />
            <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="build-template__compare-range"
              type="range"
              min={0}
              max={100}
              value={split}
              aria-label="Drag to compare before and after"
              onChange={(e) => setSplit(Number(e.target.value))}
            />
            <span className="build-template__compare-caption">Lakeview Kitchen, Westlake. Drag to compare.</span>
          </div>
        </section>

        <section id="process" className="build-template__section">
          <div className="build-template__head" data-reveal="">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">03 / How we build</span>
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__title">A schedule you can hold us to.</h2>
          </div>
          <ol className="build-template__timeline" data-reveal="">
            {TIMELINE.map((t, i) => (
              <li key={t.title} className="build-template__phase" style={{ '--bt-i': i }}>
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__phase-week">{t.week}</span>
                <span className="build-template__phase-pin" aria-hidden="true" />
                <div className="build-template__phase-body">
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__phase-title">{t.title}</h3>
                  <p className="build-template__phase-text">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="build-template__badges" aria-label="Safety and accreditations">
          <div className="build-template__badge-track">
            {[...BADGES, ...BADGES].map((b, i) => (
              <span key={i} className="build-template__badge" aria-hidden={i >= BADGES.length || undefined}>
                <span className="build-template__badge-mark" aria-hidden="true">
                  ◆
                </span>
                {b}
              </span>
            ))}
          </div>
        </section>

        <section id="quote" className="build-template__section">
          <div className="build-template__quote" data-reveal="">
            <div className="build-template__quote-copy">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">04 / Fixed quote</span>
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__title">Tell us what you want to build.</h2>
              <p className="build-template__muted">
                Three quick steps. A site lead calls you within one working day to book a free visit.
              </p>
            </div>
            <form className="build-template__form" onSubmit={next}>
              {sent ? (
                <div className="build-template__done" role="status">
                  <strong className="build-template__done-title">Request received.</strong>
                  <p className="build-template__muted">
                    {type}, around \${budget}k. We will call you tomorrow to book your site visit.
                  </p>
                </div>
              ) : (
                <>
                  <div className="build-template__progress" aria-hidden="true">
                    {[0, 1, 2].map((s) => (
                      <span key={s} className="build-template__progress-step" data-on={step >= s || undefined} />
                    ))}
                  </div>
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__step-label">Step {step + 1} of 3</span>
                  {step === 0 && (
                    <fieldset className="build-template__fieldset">
                      <legend className="build-template__legend">What are we building?</legend>
                      <div className="build-template__types">
                        {TYPES.map((t) => (
                          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                            key={t}
                            className="build-template__type"
                            type="button"
                            aria-pressed={type === t}
                            data-on={type === t || undefined}
                            onClick={() => setType(t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                  {step === 1 && (
                    <fieldset className="build-template__fieldset">
                      <legend className="build-template__legend">Rough budget</legend>
                      <output className="build-template__budget">\${budget}k</output>
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="build-template__slider"
                        type="range"
                        min={20}
                        max={900}
                        step={10}
                        value={budget}
                        aria-label="Budget in thousands of dollars"
                        onChange={(e) => setBudget(Number(e.target.value))}
                      />
                      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__slider-ends">
                        <span>$20k</span>
                        <span>$900k+</span>
                      </div>
                    </fieldset>
                  )}
                  {step === 2 && (
                    <fieldset className="build-template__fieldset">
                      <legend className="build-template__legend">Where can we reach you?</legend>
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="build-template__input"
                        name="name"
                        placeholder="Name"
                        required
                        autoComplete="name"
                      />
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="build-template__input"
                        name="phone"
                        type="tel"
                        placeholder="Phone"
                        required
                        autoComplete="tel"
                      />
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="build-template__input"
                        name="postcode"
                        placeholder="Site postcode"
                        required
                        autoComplete="postal-code"
                      />
                    </fieldset>
                  )}
                  <div className="build-template__form-actions">
                    {step > 0 && (
                      <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__line-btn" type="button" onClick={() => setStep(step - 1)}>
                        Back
                      </button>
                    )}
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__btn" type="submit">
                      {step < 2 ? 'Next' : 'Send request'}
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="build-template__footer">
        <div className="build-template__stripe" aria-hidden="true" />
        <div className="build-template__footer-inner">
          <strong style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="build-template__footer-brand">{brand}</strong>
          <div className="build-template__footer-cols">
            <div className="build-template__footer-col">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">Yard</span>
              <p className="build-template__muted">
                900 Industrial Way, Unit 4
                <br />
                Mon to Sat, 7 am to 5 pm
              </p>
            </div>
            <div className="build-template__footer-col">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">Talk to us</span>
              <a className="build-template__footer-link" href="tel:+15550188300">
                (555) 018-8300
              </a>
              <a className="build-template__footer-link" href="#quote">
                Request a quote
              </a>
            </div>
            <div className="build-template__footer-col">
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__tag">Pages</span>
              {links.map((l) => (
                <a key={l.href} className="build-template__footer-link" href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div className="build-template__footer-bottom">
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__small">
              © {year} {brand}. Lic. CB-204417.
            </span>
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="build-template__small">Built to code. Built to last.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
`;export{e as default};