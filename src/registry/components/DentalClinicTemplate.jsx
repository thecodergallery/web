import { useEffect, useMemo, useRef, useState } from 'react';
import './DentalClinicTemplate.css';

/**
 * DentalClinicTemplate — a whole site for a dental clinic, with sections made
 * only for it: a floating rounded navbar with an emergency line, a hero with a
 * video (or soft moving light) and the next free slot, treatments in tabs
 * with prices, a first visit timeline, a day and time booking picker, the
 * dentists, a rating summary with reviews, accepted insurance, opening hours
 * that show whether the clinic is open now, and a rounded footer. Change the
 * words right here to fit your clinic. Dark or light theme, one accent colour.
 * Zero dependencies.
 */

const TREATMENTS = {
  General: [
    {
      name: 'Check-up and clean',
      text: 'A full exam, X-rays when needed and a gentle hygienist clean.',
      price: '$95',
      time: '45 min',
    },
    { name: 'White fillings', text: 'Tooth-coloured fillings that match your smile.', price: '$140', time: '30 min' },
    { name: 'Root canal', text: 'Calm, numbed treatment that saves the tooth.', price: '$690', time: '90 min' },
  ],
  Cosmetic: [
    { name: 'Teeth whitening', text: 'Custom trays and a whiter smile in two weeks.', price: '$390', time: '2 visits' },
    {
      name: 'Clear aligners',
      text: 'Straighter teeth with nearly invisible aligners.',
      price: '$2,900',
      time: '6 to 12 months',
    },
    { name: 'Veneers', text: 'Thin porcelain shells, shaped by hand for you.', price: '$850', time: 'per tooth' },
  ],
  Children: [
    { name: 'First visit', text: 'A fun ride in the chair and a count of every tooth.', price: 'Free', time: '20 min' },
    {
      name: 'Fissure sealants',
      text: 'A clear coat that keeps back teeth safe from decay.',
      price: '$45',
      time: 'per tooth',
    },
    { name: 'Kids check-up', text: 'Exam, clean and a sticker on the way out.', price: '$60', time: '30 min' },
  ],
};

const STEPS = [
  { title: 'Book online', text: 'Pick a time that suits you. It takes one minute.' },
  { title: 'A warm welcome', text: 'Coffee, Wi-Fi and a short chat about what worries you.' },
  { title: 'Your check-up', text: 'A full exam with photos so you see what we see.' },
  { title: 'A clear plan', text: 'Options and prices in writing before any treatment.' },
];

const TIMES = ['9:00', '10:20', '11:40', '1:30', '2:50', '4:10'];

const DENTISTS = [
  { initials: 'SL', name: 'Dr Sara Lind', role: 'Principal dentist', note: 'Nervous patients' },
  { initials: 'RK', name: 'Dr Ravi Kumar', role: 'Implant dentist', note: 'Implants and crowns' },
  { initials: 'MO', name: 'Dr Mia Okafor', role: 'Orthodontist', note: 'Clear aligners' },
  { initials: 'TB', name: 'Tom Byrne', role: 'Hygienist', note: 'Deep cleans' },
];

const STARS = [
  { stars: 5, share: 88 },
  { stars: 4, share: 9 },
  { stars: 3, share: 2 },
  { stars: 2, share: 1 },
  { stars: 1, share: 0 },
];

const REVIEWS = [
  {
    text: 'I have been scared of dentists for twenty years. Dr Lind was so patient that I actually booked my next visit on the way out.',
    name: 'Hannah W.',
  },
  {
    text: 'Clear prices before anything started, and my kids now ask when they can go back. That says it all.',
    name: 'Carlos M.',
  },
  {
    text: 'Booked online at 8 am with toothache and was out of pain by lunch. Friendly, quick and spotless.',
    name: 'Grace P.',
  },
];

const INSURERS = ['Delta Dental', 'Cigna', 'MetLife', 'Aetna', 'Guardian', 'Humana', 'United Concordia'];

const HOURS = [
  { day: 'Sunday', open: null, close: null },
  { day: 'Monday', open: 8, close: 18 },
  { day: 'Tuesday', open: 8, close: 18 },
  { day: 'Wednesday', open: 8, close: 20 },
  { day: 'Thursday', open: 8, close: 18 },
  { day: 'Friday', open: 8, close: 16 },
  { day: 'Saturday', open: 9, close: 13 },
];

const hour = (h) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`;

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

export default function DentalClinicTemplate({
  brand = 'Brightside Dental',
  theme = 'light', // 'dark' | 'light'
  accent = '#8CC7B5',
  video = '',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState('General');
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [booked, setBooked] = useState(false);
  const [now, setNow] = useState(null);
  useReveal(root);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  // the next five days the clinic is open, starting today
  const days = useMemo(() => {
    const out = [];
    const d = new Date(now ?? Date.UTC(2026, 0, 5));
    while (out.length < 5) {
      if (HOURS[d.getDay()].open !== null) {
        out.push({
          label:
            out.length === 0 && now && d.toDateString() === now.toDateString()
              ? 'Today'
              : d.toLocaleDateString('en-US', { weekday: 'short' }),
          date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }, [now]);

  const today = now ? now.getDay() : -1;
  const h = now ? now.getHours() + now.getMinutes() / 60 : -1;
  const slot = HOURS[today];
  const isOpen = !!slot && slot.open !== null && slot.close !== null && h >= slot.open && h < slot.close;

  const book = (e) => {
    e.preventDefault();
    if (time) setBooked(true);
  };
  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const links = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Your first visit', href: '#visit' },
    { label: 'Our team', href: '#team' },
    { label: 'Hours', href: '#hours' },
  ];

  return (
    <div ref={root} className={`dental-template ${className}`} data-theme={theme} style={{ '--dt-accent': accent }}>
      <header className="dental-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <div className="dental-template__bar">
          <a className="dental-template__brand" href="#top">
            <span className="dental-template__logo" aria-hidden="true">
              <svg className="dental-template__logo-svg" viewBox="0 0 24 24">
                <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 6 2.5 6s1.5-4 2.5-6c.5-1 1.5-1 2 0 1 2 1 6 2.5 6s2.1-3.5 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z" />
              </svg>
            </span>
            <span className="dental-template__brand-name">{brand}</span>
          </a>
          <nav className="dental-template__links" aria-label="Main">
            {links.map((l) => (
              <a key={l.href} className="dental-template__link" href={l.href} onClick={go}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="dental-template__end">
            <a className="dental-template__sos" href="tel:+15550104477">
              <span className="dental-template__pulse" aria-hidden="true" />
              Toothache? Call now
            </a>
            <a className="dental-template__book" href="#book" onClick={go}>
              Book
            </a>
            <button
              className="dental-template__burger"
              type="button"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
            >
              <span className="dental-template__burger-line" />
              <span className="dental-template__burger-line" />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="dental-template__hero" style={{ minHeight: height }}>
          <div className="dental-template__hero-copy">
            <span className="dental-template__badge">
              <span className="dental-template__badge-dot" aria-hidden="true" />
              New patients welcome
            </span>
            <h1 className="dental-template__hero-title">
              Healthy smiles, <span className="dental-template__hero-soft">gentle hands.</span>
            </h1>
            <p className="dental-template__hero-text">
              Family dentistry with clear prices, evening hours and a team that is known for being kind to nervous
              patients.
            </p>
            <div className="dental-template__hero-actions">
              <a className="dental-template__btn" href="#book">
                Book a check-up
              </a>
              <a className="dental-template__soft-btn" href="#treatments">
                See prices
              </a>
            </div>
            <div className="dental-template__rating">
              <span className="dental-template__stars" aria-hidden="true">
                ★★★★★
              </span>
              <span className="dental-template__rating-text">
                <strong className="dental-template__rating-strong">4.9</strong> from 1,240 reviews
              </span>
            </div>
          </div>
          <div className="dental-template__media">
            {video ? (
              <video
                className="dental-template__video"
                src={video}
                autoPlay
                muted
                loop
                playsInline
                aria-hidden="true"
              />
            ) : (
              <div className="dental-template__glow" aria-hidden="true">
                <span className="dental-template__blob" />
                <span className="dental-template__blob" />
                <span className="dental-template__blob" />
              </div>
            )}
            <div className="dental-template__slot">
              <span className="dental-template__slot-label">Next free slot</span>
              <strong className="dental-template__slot-time">{days[0]?.label ?? 'Today'}, 3:40 pm</strong>
              <a className="dental-template__slot-link" href="#book">
                Take it →
              </a>
            </div>
          </div>
        </section>

        <section id="treatments" className="dental-template__section">
          <div className="dental-template__head" data-reveal="">
            <span className="dental-template__eyebrow">Treatments and prices</span>
            <h2 className="dental-template__title">Every price, before you sit down.</h2>
          </div>
          <div className="dental-template__tabs" role="tablist" aria-label="Treatment groups">
            {Object.keys(TREATMENTS).map((t) => (
              <button
                key={t}
                className="dental-template__tab"
                type="button"
                role="tab"
                aria-selected={tab === t}
                data-on={tab === t || undefined}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="dental-template__cards" key={tab} role="tabpanel">
            {TREATMENTS[tab].map((t, i) => (
              <article key={t.name} className="dental-template__card" style={{ '--dt-i': i }}>
                <div className="dental-template__card-top">
                  <h3 className="dental-template__card-title">{t.name}</h3>
                  <span className="dental-template__price">{t.price}</span>
                </div>
                <p className="dental-template__card-text">{t.text}</p>
                <span className="dental-template__time">{t.time}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="visit" className="dental-template__visit">
          <div className="dental-template__head" data-reveal="">
            <span className="dental-template__eyebrow">Your first visit</span>
            <h2 className="dental-template__title">Four calm steps, no surprises.</h2>
          </div>
          <ol className="dental-template__steps" data-reveal="">
            {STEPS.map((s, i) => (
              <li key={s.title} className="dental-template__step" style={{ '--dt-i': i }}>
                <span className="dental-template__step-num">{i + 1}</span>
                <strong className="dental-template__step-title">{s.title}</strong>
                <p className="dental-template__step-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="book" className="dental-template__section">
          <div className="dental-template__booking" data-reveal="">
            <div className="dental-template__booking-copy">
              <span className="dental-template__eyebrow">Book online</span>
              <h2 className="dental-template__title">Pick a day and a time.</h2>
              <p className="dental-template__muted">
                We confirm by text within ten minutes. Free to cancel up to 24 hours before.
              </p>
            </div>
            <form className="dental-template__picker" onSubmit={book}>
              {booked ? (
                <div className="dental-template__done" role="status">
                  <span className="dental-template__tick" aria-hidden="true">
                    ✓
                  </span>
                  <strong className="dental-template__done-title">You are booked in.</strong>
                  <p className="dental-template__muted">
                    {days[day]?.label} {days[day]?.date} at {time}. We will text you a reminder the day before.
                  </p>
                </div>
              ) : (
                <>
                  <div className="dental-template__days" role="radiogroup" aria-label="Day">
                    {days.map((d, i) => (
                      <button
                        key={d.date}
                        className="dental-template__day"
                        type="button"
                        role="radio"
                        aria-checked={day === i}
                        data-on={day === i || undefined}
                        onClick={() => setDay(i)}
                      >
                        <span className="dental-template__day-name">{d.label}</span>
                        <span className="dental-template__day-date">{d.date}</span>
                      </button>
                    ))}
                  </div>
                  <div className="dental-template__times" role="radiogroup" aria-label="Time">
                    {TIMES.map((t, i) => (
                      <button
                        key={t}
                        className="dental-template__time-btn"
                        type="button"
                        role="radio"
                        aria-checked={time === t}
                        disabled={(day + i) % 4 === 1}
                        data-on={time === t || undefined}
                        onClick={() => setTime(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="dental-template__fields">
                    <input
                      className="dental-template__input"
                      name="name"
                      placeholder="Your name"
                      required
                      autoComplete="name"
                    />
                    <input
                      className="dental-template__input"
                      name="phone"
                      type="tel"
                      placeholder="Mobile number"
                      required
                      autoComplete="tel"
                    />
                  </div>
                  <button className="dental-template__btn" type="submit" disabled={!time}>
                    {time ? `Book ${days[day]?.label} at ${time}` : 'Choose a time'}
                  </button>
                </>
              )}
            </form>
          </div>
        </section>

        <section id="team" className="dental-template__section">
          <div className="dental-template__head" data-reveal="">
            <span className="dental-template__eyebrow">Our team</span>
            <h2 className="dental-template__title">Friendly faces, fifty years of care between them.</h2>
          </div>
          <div className="dental-template__team">
            {DENTISTS.map((d) => (
              <article key={d.name} className="dental-template__person" data-reveal="">
                <span className="dental-template__avatar" aria-hidden="true">
                  {d.initials}
                </span>
                <strong className="dental-template__person-name">{d.name}</strong>
                <span className="dental-template__person-role">{d.role}</span>
                <span className="dental-template__person-note">{d.note}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="dental-template__reviews">
          <div className="dental-template__summary" data-reveal="">
            <strong className="dental-template__score">4.9</strong>
            <span className="dental-template__stars" aria-hidden="true">
              ★★★★★
            </span>
            <span className="dental-template__muted">1,240 reviews on Google</span>
            <ul className="dental-template__bars">
              {STARS.map((s) => (
                <li key={s.stars} className="dental-template__bar-row">
                  <span className="dental-template__bar-label">{s.stars} ★</span>
                  <span className="dental-template__bar-track">
                    <span className="dental-template__bar-fill" style={{ '--dt-share': `${s.share}%` }} />
                  </span>
                  <span className="dental-template__bar-label">{s.share}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dental-template__quotes">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="dental-template__quote" data-reveal="">
                <span className="dental-template__stars" aria-hidden="true">
                  ★★★★★
                </span>
                <blockquote className="dental-template__quote-text">{r.text}</blockquote>
                <figcaption className="dental-template__quote-by">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="dental-template__insurance">
          <span className="dental-template__eyebrow">We work with most insurers</span>
          <div className="dental-template__plans">
            {INSURERS.map((i) => (
              <span key={i} className="dental-template__plan">
                {i}
              </span>
            ))}
          </div>
        </section>

        <section id="hours" className="dental-template__section">
          <div className="dental-template__hours" data-reveal="">
            <div className="dental-template__hours-copy">
              <span className="dental-template__eyebrow">Opening hours</span>
              <h2 className="dental-template__title">Early mornings, late Wednesdays.</h2>
              {now && (
                <span className="dental-template__status" data-open={isOpen || undefined}>
                  <span className="dental-template__status-dot" aria-hidden="true" />
                  {isOpen ? `Open now, until ${hour(slot.close)}` : 'Closed right now'}
                </span>
              )}
              <p className="dental-template__muted">
                14 Harbour Road, second floor
                <br />
                Free parking behind the building
              </p>
            </div>
            <ul className="dental-template__week">
              {[...HOURS.slice(1), HOURS[0]].map((d) => (
                <li
                  key={d.day}
                  className="dental-template__week-row"
                  data-today={HOURS[today]?.day === d.day || undefined}
                >
                  <span className="dental-template__week-day">{d.day}</span>
                  <span className="dental-template__week-time">
                    {d.open === null || d.close === null ? 'Closed' : `${hour(d.open)} to ${hour(d.close)}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="dental-template__footer">
        <div className="dental-template__footer-cta">
          <strong className="dental-template__footer-title">Your smile, looked after.</strong>
          <a className="dental-template__btn" href="#book">
            Book a visit
          </a>
        </div>
        <div className="dental-template__footer-grid">
          <div className="dental-template__footer-col">
            <span className="dental-template__brand-name">{brand}</span>
            <p className="dental-template__muted">14 Harbour Road, second floor</p>
          </div>
          <div className="dental-template__footer-col">
            <span className="dental-template__footer-head">Visit</span>
            {links.map((l) => (
              <a key={l.href} className="dental-template__footer-link" href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="dental-template__footer-col">
            <span className="dental-template__footer-head">Emergencies</span>
            <a className="dental-template__footer-link" href="tel:+15550104477">
              (555) 010-4477
            </a>
            <span className="dental-template__muted">Same day help for pain and broken teeth.</span>
          </div>
        </div>
        <span className="dental-template__copy">
          © {year} {brand}
        </span>
      </footer>
    </div>
  );
}
