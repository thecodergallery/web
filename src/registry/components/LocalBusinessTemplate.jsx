import { useEffect, useMemo, useRef, useState } from 'react';
import './LocalBusinessTemplate.css';

/**
 * LocalBusinessTemplate — a whole site for a neighbourhood restaurant, with
 * sections made only for it: a split navbar with the name in the middle, a
 * warm hero with a line of tonight's specials, a menu in tabs with dotted
 * price lines, the story of the place, a photo wall, a visit block with a
 * small map and opening hours that know if you are open now, a table booking
 * card with a guest counter, and a footer. Change the words right here to fit
 * a café, bakery, bar or shop. Dark or light theme, one accent colour.
 * Zero dependencies.
 */

const SPECIALS = [
  'Tonight: wood-fired octopus',
  'Fresh burrata from Puglia',
  'Lamb shoulder, 12 hours',
  'Natural wines by the glass',
  'Fig and honey tart',
];

const MENU = {
  Starters: [
    { name: 'Charred flatbread', text: 'Whipped feta, chilli honey, za’atar', price: '9', tags: ['V'] },
    { name: 'Burrata', text: 'Blood orange, pistachio, basil oil', price: '14', tags: ['V', 'GF'] },
    { name: 'Grilled octopus', text: 'Smoked paprika, potato, lemon', price: '17', tags: ['GF'] },
    { name: 'Crispy artichokes', text: 'Aioli, parsley, sea salt', price: '11', tags: ['V'] },
  ],
  Mains: [
    { name: 'Lamb shoulder', text: 'Slow roasted for 12 hours, herbs, yoghurt', price: '29', tags: ['GF'] },
    { name: 'Whole sea bream', text: 'From the wood oven, fennel, capers', price: '27', tags: ['GF'] },
    { name: 'Wild mushroom orzo', text: 'Brown butter, parmesan, thyme', price: '21', tags: ['V'] },
    { name: 'Half chicken', text: 'Lemon, garlic, charred greens', price: '24', tags: ['GF'] },
  ],
  Desserts: [
    { name: 'Fig and honey tart', text: 'Crème fraîche, thyme', price: '10', tags: ['V'] },
    { name: 'Olive oil cake', text: 'Orange, mascarpone', price: '9', tags: ['V'] },
    { name: 'Dark chocolate mousse', text: 'Sea salt, hazelnut', price: '10', tags: ['V', 'GF'] },
  ],
  Drinks: [
    { name: 'House negroni', text: 'Gin, bitter, vermouth, orange', price: '13' },
    { name: 'Natural wine', text: 'Ask about tonight’s bottles', price: '11' },
    { name: 'Smoked lemonade', text: 'Rosemary, soda, no alcohol', price: '6' },
  ],
};

const FACTS = [
  { value: '2014', label: 'Opened on this corner' },
  { value: '450°', label: 'Wood oven, every night' },
  { value: '12', label: 'Local farms we buy from' },
];

const GALLERY = [
  { caption: 'The wood oven', tone: '0', size: 'tall' },
  { caption: 'Sunday lunch', tone: '1', size: '' },
  { caption: 'Fresh pasta', tone: '2', size: '' },
  { caption: 'The terrace', tone: '3', size: 'wide' },
  { caption: 'Natural wine wall', tone: '4', size: 'full' },
];

const HOURS = [
  { day: 'Sunday', open: 12, close: 21 },
  { day: 'Monday', open: null, close: null },
  { day: 'Tuesday', open: 17, close: 23 },
  { day: 'Wednesday', open: 17, close: 23 },
  { day: 'Thursday', open: 17, close: 23 },
  { day: 'Friday', open: 12, close: 24 },
  { day: 'Saturday', open: 12, close: 24 },
];

const SLOTS = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

const clockHour = (h) => (h === 24 ? 'midnight' : `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`);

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

export default function LocalBusinessTemplate({
  brand = 'Olive & Ash',
  theme = 'dark', // 'dark' | 'light'
  accent = '#D98E6E',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState('Starters');
  const [guests, setGuests] = useState(2);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState('19:30');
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

  // the next four evenings the restaurant is open
  const days = useMemo(() => {
    const out = [];
    const d = new Date(now ?? Date.UTC(2026, 0, 6));
    while (out.length < 4) {
      if (HOURS[d.getDay()].open !== null) {
        const isToday = !!now && d.toDateString() === now.toDateString();
        out.push({
          name: isToday ? 'Tonight' : d.toLocaleDateString('en-US', { weekday: 'short' }),
          date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }, [now]);

  const today = now ? now.getDay() : -1;
  const h = now ? now.getHours() + now.getMinutes() / 60 : -1;
  const hours = HOURS[today];
  const isOpen = !!hours && hours.open !== null && hours.close !== null && h >= hours.open && h < hours.close;
  const status = !now
    ? 'Open from 5 pm'
    : isOpen
      ? `Open now until ${clockHour(hours.close ?? 0)}`
      : 'Closed right now';

  const book = (e) => {
    e.preventDefault();
    setBooked(true);
  };
  const go = () => setMenu(false);
  const year = new Date().getFullYear();

  return (
    <div ref={root} className={`local-template ${className}`} data-theme={theme} style={{ '--lb-accent': accent }}>
      <header className="local-template__nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>
        <nav className="local-template__links" aria-label="Main">
          <a className="local-template__link" href="#menu" onClick={go}>
            Menu
          </a>
          <a className="local-template__link" href="#story" onClick={go}>
            Our story
          </a>
          <a className="local-template__link" href="#visit" onClick={go}>
            Visit
          </a>
          <a className="local-template__link" data-mobile="" href="#book" onClick={go}>
            Book a table
          </a>
        </nav>
        <a className="local-template__brand" href="#top">
          <svg className="local-template__sprig" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 30V6" />
            <path d="M16 12c-4-1-7-4-7-8 4 0 7 3 7 8z" />
            <path d="M16 18c4-1 7-4 7-8-4 0-7 3-7 8z" />
            <path d="M16 24c-4-1-7-4-7-8 4 0 7 3 7 8z" />
          </svg>
          <span className="local-template__brand-name">{brand}</span>
        </a>
        <div className="local-template__nav-end">
          <a className="local-template__book-btn" href="#book">
            Book a table
          </a>
          <button
            className="local-template__burger"
            type="button"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => setMenu((m) => !m)}
          >
            <span className="local-template__burger-line" />
            <span className="local-template__burger-line" />
            <span className="local-template__burger-line" />
          </button>
        </div>
      </header>

      <section id="top" className="local-template__hero" style={{ minHeight: height }}>
        <div className="local-template__glow" aria-hidden="true" />
        <div className="local-template__glow" data-second="" aria-hidden="true" />
        <div className="local-template__hero-inner">
          <span className="local-template__open" data-on={isOpen || undefined}>
            <span className="local-template__open-dot" aria-hidden="true" />
            {status}
          </span>
          <h1 className="local-template__hero-title">
            Wood fire.
            <br />
            <em className="local-template__hero-accent">Slow food.</em>
          </h1>
          <p className="local-template__hero-text">
            A neighbourhood kitchen cooking over olive wood since 2014. Small plates, big tables and a wine list we
            love.
          </p>
          <div className="local-template__hero-actions">
            <a className="local-template__btn" href="#book">
              Book a table
            </a>
            <a className="local-template__text-btn" href="#menu">
              See the menu →
            </a>
          </div>
        </div>
        <div className="local-template__specials" aria-label="Tonight's specials">
          <div className="local-template__specials-track">
            {[...SPECIALS, ...SPECIALS].map((s, i) => (
              <span key={i} className="local-template__special" aria-hidden={i >= SPECIALS.length || undefined}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="local-template__section">
        <div className="local-template__head" data-reveal="">
          <span className="local-template__script">from the kitchen</span>
          <h2 className="local-template__title">The menu</h2>
        </div>
        <div className="local-template__tabs" role="tablist" aria-label="Menu">
          {Object.keys(MENU).map((t) => (
            <button
              key={t}
              className="local-template__tab"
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
        <ul className="local-template__dishes" role="tabpanel" key={tab}>
          {MENU[tab].map((d, i) => (
            <li key={d.name} className="local-template__dish" style={{ '--lb-i': i }}>
              <div className="local-template__dish-line">
                <span className="local-template__dish-name">{d.name}</span>
                <span className="local-template__dots" aria-hidden="true" />
                <span className="local-template__dish-price">{d.price}</span>
              </div>
              <p className="local-template__dish-text">
                {d.text}
                {d.tags?.map((t) => (
                  <span key={t} className="local-template__diet" title={t === 'V' ? 'Vegetarian' : 'Gluten free'}>
                    {t}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="local-template__menu-note">V vegetarian · GF gluten free · Tell us about any allergies.</p>
      </section>

      <section id="story" className="local-template__story">
        <div className="local-template__story-inner">
          <div className="local-template__story-copy" data-reveal="">
            <span className="local-template__script">our story</span>
            <p className="local-template__story-lead">
              We opened {brand} with one oven, eight tables and a simple idea: cook what the farms bring us, over real
              fire, and let people stay as long as they like.
            </p>
            <p className="local-template__story-text">
              Ten years on the tables are fuller, the oven is the same, and Chef Marta still drives to the market every
              Tuesday at six.
            </p>
            <span className="local-template__signature">Marta &amp; Luis</span>
          </div>
          <dl className="local-template__facts" data-reveal="">
            {FACTS.map((f) => (
              <div key={f.label} className="local-template__fact">
                <dt className="local-template__fact-label">{f.label}</dt>
                <dd className="local-template__fact-value">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="local-template__section" aria-label="Photos">
        <div className="local-template__gallery">
          {GALLERY.map((g) => (
            <figure
              key={g.caption}
              className="local-template__photo"
              data-tone={g.tone}
              data-size={g.size || undefined}
              data-reveal=""
            >
              <figcaption className="local-template__photo-caption">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="visit" className="local-template__section">
        <div className="local-template__visit">
          <div className="local-template__map" aria-hidden="true" data-reveal="">
            <span className="local-template__street" />
            <span className="local-template__street" data-cross="" />
            <span className="local-template__park" />
            <span className="local-template__pin">
              <span className="local-template__pin-label">{brand}</span>
            </span>
          </div>
          <div className="local-template__visit-info" data-reveal="">
            <span className="local-template__script">come and see us</span>
            <h2 className="local-template__title">Visit</h2>
            <address className="local-template__address">
              18 Market Lane, Riverside
              <br />
              Five minutes from Central station
            </address>
            <ul className="local-template__hours">
              {HOURS.map((d, i) => (
                <li key={d.day} className="local-template__hours-row" data-today={i === today || undefined}>
                  <span>{d.day}</span>
                  <span>
                    {d.open === null || d.close === null ? 'Closed' : `${clockHour(d.open)} to ${clockHour(d.close)}`}
                  </span>
                </li>
              ))}
            </ul>
            <a className="local-template__text-btn" href="#visit">
              Get directions →
            </a>
          </div>
        </div>
      </section>

      <section id="book" className="local-template__section">
        <div className="local-template__ticket" data-reveal="">
          <div className="local-template__ticket-side">
            <span className="local-template__script">reserve</span>
            <h2 className="local-template__title">Book a table</h2>
            <p className="local-template__muted">For groups of nine or more, call us on (555) 014 2211.</p>
          </div>
          {booked ? (
            <div className="local-template__booked" role="status">
              <span className="local-template__booked-title">See you soon.</span>
              <span>
                Table for {guests}, {days[day]?.name.toLowerCase()} at {slot}. We sent the details to your phone.
              </span>
            </div>
          ) : (
            <form className="local-template__form" onSubmit={book}>
              <div className="local-template__field">
                <span className="local-template__label">Guests</span>
                <div className="local-template__stepper">
                  <button
                    className="local-template__step-btn"
                    type="button"
                    aria-label="Fewer guests"
                    disabled={guests <= 1}
                    onClick={() => setGuests(guests - 1)}
                  >
                    −
                  </button>
                  <span className="local-template__guests" key={guests} aria-live="polite">
                    {guests}
                  </span>
                  <button
                    className="local-template__step-btn"
                    type="button"
                    aria-label="More guests"
                    disabled={guests >= 8}
                    onClick={() => setGuests(guests + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="local-template__field">
                <span className="local-template__label">Day</span>
                <div className="local-template__chips">
                  {days.map((d, i) => (
                    <button
                      key={d.date}
                      className="local-template__chip"
                      type="button"
                      data-on={day === i || undefined}
                      aria-pressed={day === i}
                      onClick={() => setDay(i)}
                    >
                      <strong className="local-template__chip-main">{d.name}</strong>
                      <span className="local-template__chip-sub">{d.date}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="local-template__field">
                <span className="local-template__label">Time</span>
                <div className="local-template__chips">
                  {SLOTS.map((t) => (
                    <button
                      key={t}
                      className="local-template__chip"
                      type="button"
                      data-on={slot === t || undefined}
                      aria-pressed={slot === t}
                      onClick={() => setSlot(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="local-template__inputs">
                <input className="local-template__input" required placeholder="Name" aria-label="Name" />
                <input className="local-template__input" type="tel" required placeholder="Phone" aria-label="Phone" />
              </div>
              <button className="local-template__btn" type="submit">
                Book for {guests} at {slot}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="local-template__footer">
        <div className="local-template__footer-inner">
          <div className="local-template__footer-col">
            <span className="local-template__footer-label">Find us</span>
            <span>18 Market Lane, Riverside</span>
            <span>(555) 014 2211</span>
          </div>
          <div className="local-template__footer-mid">
            <svg className="local-template__sprig" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 30V6" />
              <path d="M16 12c-4-1-7-4-7-8 4 0 7 3 7 8z" />
              <path d="M16 18c4-1 7-4 7-8-4 0-7 3-7 8z" />
              <path d="M16 24c-4-1-7-4-7-8 4 0 7 3 7 8z" />
            </svg>
            <span className="local-template__footer-brand">{brand}</span>
            <span className="local-template__script">see you at the table</span>
          </div>
          <div className="local-template__footer-col" data-end="">
            <span className="local-template__footer-label">Follow</span>
            <a className="local-template__footer-link" href="#top">
              Instagram
            </a>
            <a className="local-template__footer-link" href="#top">
              Gift cards
            </a>
          </div>
        </div>
        <p className="local-template__footer-bottom">
          © {year} {brand} · Cooked over olive wood
        </p>
      </footer>
    </div>
  );
}
