import { useEffect, useRef, useState } from 'react';
import './LawFirmTemplate.css';

/**
 * LawFirmTemplate — a whole site for a law firm, with sections made only for
 * it: a phone and hours bar, a classic serif navbar, a hero with a quick case
 * review card, practice areas that open one at a time, verdicts that count
 * up, three principles, the lawyers with their admissions, client words that
 * turn on their own, a consultation form and a footer with both offices.
 * Change the words right here to fit your firm. Dark or light theme, one
 * accent colour. Zero dependencies.
 */

const PRACTICE = [
  {
    name: 'Personal injury',
    text: 'Road accidents, injuries at work and medical negligence. We visit you at home or in hospital and arrange the medical experts.',
    fee: 'No win, no fee',
  },
  {
    name: 'Family law',
    text: 'Divorce, separation, child arrangements and prenups. We try mediation first and keep every meeting calm and private.',
    fee: 'Fixed fee from $450',
  },
  {
    name: 'Employment',
    text: 'Unfair dismissal, discrimination and settlement agreements, for staff and for employers. We reply within one working day.',
    fee: 'Fixed fee from $350',
  },
  {
    name: 'Property',
    text: 'Buying, selling, leases and boundary disputes, with an online tracker so you always know where your case stands.',
    fee: 'Fixed fee from $900',
  },
  {
    name: 'Wills and estates',
    text: 'Wills, power of attorney, probate and trusts. Free storage for your will and home visits when you need them.',
    fee: 'Fixed fee from $280',
  },
];

const VERDICTS = [
  {
    value: 4.2,
    decimals: 1,
    prefix: '$',
    suffix: 'M',
    kind: 'Personal injury',
    text: 'Settlement for a cyclist hit by a delivery truck.',
    year: '2025',
  },
  {
    value: 1.8,
    decimals: 1,
    prefix: '$',
    suffix: 'M',
    kind: 'Medical negligence',
    text: 'Award after a missed diagnosis at a county hospital.',
    year: '2024',
  },
  {
    value: 640,
    decimals: 0,
    prefix: '$',
    suffix: 'K',
    kind: 'Employment',
    text: 'Settlement for a manager dismissed after raising safety concerns.',
    year: '2025',
  },
  {
    value: 94,
    decimals: 0,
    prefix: '',
    suffix: '%',
    kind: 'All cases',
    text: 'Of our cases are settled without going to court.',
    year: 'Since 2015',
  },
];

const PRINCIPLES = [
  {
    mark: 'I',
    title: 'Straight answers',
    text: 'In your first call we tell you honestly whether you have a case, and what it is likely to be worth.',
  },
  {
    mark: 'II',
    title: 'One named lawyer',
    text: 'The partner you meet is the lawyer who runs your case and returns your calls, every time.',
  },
  {
    mark: 'III',
    title: 'Fees in writing',
    text: 'A fixed fee, or no fee at all if we lose an injury claim. Never a bill you did not expect.',
  },
];

const LAWYERS = [
  {
    initials: 'EH',
    name: 'Eleanor Hale',
    role: 'Founding partner',
    area: 'Personal injury',
    bar: 'State Bar, 1994',
    quote: 'I take every case as if it were my own family’s.',
  },
  {
    initials: 'JM',
    name: 'James Mercer',
    role: 'Founding partner',
    area: 'Business disputes',
    bar: 'State Bar, 1996',
    quote: 'Court is the last resort. A good deal is usually the first.',
  },
  {
    initials: 'AO',
    name: 'Amara Osei',
    role: 'Partner',
    area: 'Family law',
    bar: 'State Bar, 2008',
    quote: 'Children come first in every family case I handle.',
  },
  {
    initials: 'LB',
    name: 'Lucas Brandt',
    role: 'Senior associate',
    area: 'Employment',
    bar: 'State Bar, 2014',
    quote: 'Most people only need one clear letter. I write it.',
  },
];

const WORDS = [
  {
    quote:
      'They returned every call within the hour and settled my claim without a day in court. I never once felt like a file number.',
    name: 'Daniel R.',
    case: 'Personal injury client',
  },
  {
    quote:
      'Amara made the hardest year of my life manageable. Clear fees, clear advice and real kindness when I needed it.',
    name: 'Priya S.',
    case: 'Family law client',
  },
  {
    quote: 'Fixed fee, done in three weeks, and the settlement was double what my employer first offered.',
    name: 'Marcus T.',
    case: 'Employment client',
  },
];

const CASE_TYPES = ['Injury', 'Family', 'Employment', 'Property', 'Other'];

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

function Count({ value, decimals, prefix, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
      let start = -1;
      const tick = (t) => {
        if (start < 0) start = t;
        const p = Math.min(1, Math.max(0, (t - start) / 1600));
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) return run();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        run();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref} className="law-template__count">
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function LawFirmTemplate({
  brand = 'Hale & Mercer',
  theme = 'dark', // 'dark' | 'light'
  accent = '#D6B477',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [kind, setKind] = useState(CASE_TYPES[0]);
  const [asked, setAsked] = useState(false);
  const [sent, setSent] = useState(false);
  const [word, setWord] = useState(0);
  const [paused, setPaused] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const ask = (e) => {
    e.preventDefault();
    setAsked(true);
  };
  const send = (e) => {
    e.preventDefault();
    setSent(true);
  };
  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const links = [
    { label: 'Practice areas', href: '#practice' },
    { label: 'Results', href: '#results' },
    { label: 'Our lawyers', href: '#lawyers' },
    { label: 'Offices', href: '#offices' },
  ];

  return (
    <div ref={root} className={`law-template ${className}`} data-theme={theme} style={{ '--lw-accent': accent }}>
      <div className="law-template__util">
        <a className="law-template__util-link" href="tel:+15550142290">
          Call us 24/7 <strong className="law-template__util-strong">(555) 014-2290</strong>
        </a>
        <span className="law-template__util-hours">Offices open Mon to Fri, 8 am to 6 pm</span>
      </div>

      <header className="law-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <a className="law-template__brand" href="#top">
          <span className="law-template__seal" aria-hidden="true">
            <span className="law-template__seal-letter">{brand.charAt(0)}</span>
          </span>
          <span className="law-template__brand-name">{brand}</span>
        </a>
        <nav className="law-template__links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} className="law-template__link" href={l.href} onClick={go}>
              {l.label}
            </a>
          ))}
          <a className="law-template__nav-cta" href="#consult" onClick={go}>
            Free case review
          </a>
        </nav>
        <button
          className="law-template__burger"
          type="button"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          <span className="law-template__burger-line" />
          <span className="law-template__burger-line" />
        </button>
      </header>

      <main>
        <section id="top" className="law-template__hero" style={{ minHeight: height }}>
          <div className="law-template__hero-copy">
            <span className="law-template__eyebrow">Trial lawyers since 1994</span>
            <h1 className="law-template__hero-title">
              When it matters most, we stand <em className="law-template__hero-em">beside you.</em>
            </h1>
            <p className="law-template__hero-text">
              Straight answers from lawyers who return your calls. Thirty years of winning cases for people and small
              businesses across the county.
            </p>
            <div className="law-template__hero-actions">
              <a className="law-template__btn" href="#consult">
                Book a free consultation
              </a>
              <a className="law-template__ghost" href="#results">
                See our results
              </a>
            </div>
            <ul className="law-template__trust">
              <li className="law-template__trust-item">
                <strong className="law-template__trust-strong">4.9 / 5</strong> from 600+ client reviews
              </li>
              <li className="law-template__trust-item">
                <strong className="law-template__trust-strong">No fee</strong> unless we win your injury claim
              </li>
            </ul>
          </div>

          <form className="law-template__review" onSubmit={ask}>
            {asked ? (
              <div className="law-template__done" role="status">
                <span className="law-template__tick" aria-hidden="true">
                  ✓
                </span>
                <strong className="law-template__review-title">Thank you.</strong>
                <p className="law-template__review-note">
                  A lawyer will call you back within the hour, in office hours.
                </p>
              </div>
            ) : (
              <>
                <span className="law-template__review-label">Free case review</span>
                <strong className="law-template__review-title">What happened?</strong>
                <div className="law-template__chips" role="radiogroup" aria-label="Type of case">
                  {CASE_TYPES.map((c) => (
                    <button
                      key={c}
                      className="law-template__chip"
                      type="button"
                      role="radio"
                      aria-checked={kind === c}
                      data-on={kind === c || undefined}
                      onClick={() => setKind(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <input
                  className="law-template__input"
                  name="name"
                  placeholder="Your name"
                  required
                  autoComplete="name"
                />
                <input
                  className="law-template__input"
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  required
                  autoComplete="tel"
                />
                <button className="law-template__btn" type="submit">
                  Request a call back
                </button>
                <span className="law-template__review-note">Confidential. No obligation.</span>
              </>
            )}
          </form>
        </section>

        <section id="practice" className="law-template__section">
          <div className="law-template__head" data-reveal="">
            <span className="law-template__eyebrow">Practice areas</span>
            <h2 className="law-template__title">Five areas of law, one team that knows your case.</h2>
          </div>
          <ol className="law-template__practice">
            {PRACTICE.map((p, i) => (
              <li key={p.name} className="law-template__area" data-open={open === i || undefined} data-reveal="">
                <button
                  className="law-template__area-head"
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span className="law-template__area-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="law-template__area-name">{p.name}</span>
                  <span className="law-template__area-icon" aria-hidden="true" />
                </button>
                <div className="law-template__area-body">
                  <div className="law-template__area-inner">
                    <p className="law-template__area-text">{p.text}</p>
                    <span className="law-template__area-fee">{p.fee}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="results" className="law-template__verdicts">
          <div className="law-template__head" data-reveal="">
            <span className="law-template__eyebrow">Results</span>
            <h2 className="law-template__title">Thirty years of standing our ground.</h2>
          </div>
          <div className="law-template__verdict-grid">
            {VERDICTS.map((v) => (
              <article key={v.kind} className="law-template__verdict" data-reveal="">
                <Count value={v.value} decimals={v.decimals} prefix={v.prefix} suffix={v.suffix} />
                <span className="law-template__verdict-kind">{v.kind}</span>
                <p className="law-template__verdict-text">{v.text}</p>
                <span className="law-template__verdict-year">{v.year}</span>
              </article>
            ))}
          </div>
          <p className="law-template__fine">Past results do not guarantee a similar outcome in your case.</p>
        </section>

        <section className="law-template__section">
          <div className="law-template__principles">
            {PRINCIPLES.map((p) => (
              <div key={p.mark} className="law-template__principle" data-reveal="">
                <span className="law-template__roman">{p.mark}</span>
                <h3 className="law-template__principle-title">{p.title}</h3>
                <p className="law-template__principle-text">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="lawyers" className="law-template__section">
          <div className="law-template__head" data-reveal="">
            <span className="law-template__eyebrow">Our lawyers</span>
            <h2 className="law-template__title">The people who will take your call.</h2>
          </div>
          <div className="law-template__lawyers">
            {LAWYERS.map((l) => (
              <article key={l.name} className="law-template__lawyer" data-reveal="" tabIndex={0}>
                <div className="law-template__portrait">
                  <span className="law-template__initials" aria-hidden="true">
                    {l.initials}
                  </span>
                  <p className="law-template__lawyer-quote">“{l.quote}”</p>
                </div>
                <strong className="law-template__lawyer-name">{l.name}</strong>
                <span className="law-template__lawyer-role">
                  {l.role}, {l.area}
                </span>
                <span className="law-template__lawyer-bar">{l.bar}</span>
              </article>
            ))}
          </div>
        </section>

        <section
          className="law-template__words"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <span className="law-template__quote-mark" aria-hidden="true">
            “
          </span>
          <div className="law-template__word-stage" aria-live="polite">
            {WORDS.map((w, i) => (
              <figure
                key={w.name}
                className="law-template__word"
                data-on={word === i || undefined}
                aria-hidden={word !== i}
              >
                <blockquote className="law-template__word-text">{w.quote}</blockquote>
                <figcaption className="law-template__word-by">
                  <strong className="law-template__word-name">{w.name}</strong> · {w.case}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="law-template__dots">
            {WORDS.map((w, i) => (
              <button
                key={w.name}
                className="law-template__dot"
                type="button"
                aria-label={`Show review ${i + 1}`}
                data-on={word === i || undefined}
                onClick={() => setWord(i)}
              />
            ))}
          </div>
        </section>

        <section id="consult" className="law-template__consult">
          <div className="law-template__consult-copy" data-reveal="">
            <span className="law-template__eyebrow">Free consultation</span>
            <h2 className="law-template__title">Tell us what happened. We will tell you where you stand.</h2>
            <p className="law-template__consult-text">
              Thirty minutes with a partner, by phone or in person, at no cost. Everything you say stays confidential.
            </p>
          </div>
          <form className="law-template__form" onSubmit={send} data-reveal="">
            {sent ? (
              <div className="law-template__done" role="status">
                <span className="law-template__tick" aria-hidden="true">
                  ✓
                </span>
                <strong className="law-template__review-title">Your message is with us.</strong>
                <p className="law-template__review-note">We will reply within one working day.</p>
              </div>
            ) : (
              <>
                <div className="law-template__row">
                  <input
                    className="law-template__input"
                    name="name"
                    placeholder="Full name"
                    required
                    autoComplete="name"
                  />
                  <input
                    className="law-template__input"
                    name="email"
                    type="email"
                    placeholder="Email"
                    required
                    autoComplete="email"
                  />
                </div>
                <textarea
                  className="law-template__textarea"
                  name="message"
                  rows={4}
                  placeholder="A few lines about your situation"
                  required
                />
                <button className="law-template__btn" type="submit">
                  Send to a lawyer
                </button>
              </>
            )}
          </form>
        </section>
      </main>

      <footer id="offices" className="law-template__footer">
        <div className="law-template__footer-top">
          <div className="law-template__footer-brand">
            <span className="law-template__seal" aria-hidden="true">
              <span className="law-template__seal-letter">{brand.charAt(0)}</span>
            </span>
            <strong className="law-template__footer-name">{brand}</strong>
            <p className="law-template__footer-text">Attorneys at law. Serving the county since 1994.</p>
          </div>
          <div className="law-template__office">
            <span className="law-template__eyebrow">Downtown office</span>
            <p className="law-template__office-text">
              210 Court Street, Suite 400
              <br />
              Mon to Fri, 8 am to 6 pm
            </p>
          </div>
          <div className="law-template__office">
            <span className="law-template__eyebrow">Riverside office</span>
            <p className="law-template__office-text">
              48 Mill Lane
              <br />
              Mon to Thu, 9 am to 5 pm
            </p>
          </div>
        </div>
        <div className="law-template__footer-bottom">
          <span className="law-template__legal">
            © {year} {brand}. All rights reserved.
          </span>
          <span className="law-template__legal">This site is general information, not legal advice.</span>
        </div>
      </footer>
    </div>
  );
}
