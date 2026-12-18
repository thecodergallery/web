var e=`import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import './BookingWidget.css';

export interface Service {
  name: string;
  /** Length, such as 45 min. */
  duration?: string;
  /** Price as shown, such as $120. */
  price?: string;
}

export interface Booking {
  service: Service;
  date: Date;
  time: string;
}

/**
 * BookingWidget — an appointment booking section for dentists, salons,
 * clinics and restaurants. Pick a service, a day on the calendar and a free
 * time; the times slide in, and booking draws a tick and shows a summary.
 * Closed days and past days are greyed out. Sizes itself to its own width.
 * Dark or light theme. Zero dependencies.
 */
export interface BookingWidgetProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** What people can book: { name, duration?, price? }. */
  services?: Service[];
  /** Times offered each open day, in the order shown. */
  times?: string[];
  /** Days of the week you are closed: 0 is Sunday, 6 is Saturday. */
  closedDays?: number[];
  /** How many days ahead people can book. */
  daysAhead?: number;
  /** Return true when a time is already taken. By default a few times look taken, for the demo. */
  isTaken?: (date: Date, time: string) => boolean;
  /** Small line under the services, such as your cancellation policy. Empty hides it. */
  note?: string;
  buttonLabel?: string;
  /** Gets the booking. Throw to show an error. Without it the form only pretends. */
  onBook?: (booking: Booking) => void | Promise<void>;
  /** Locale for month and day names. */
  locale?: string;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the selected day, times and button. */
  decoration?: 'default' | 'none';
  accent?: string;
  className?: string;
}

const iso = (d: Date) => \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;
const demoTaken = (d: Date, t: string) => {
  let h = d.getDate() * 31 + d.getMonth() * 7;
  for (const c of t) h = (h * 33 + c.charCodeAt(0)) % 9973;
  return h % 3 === 0;
};

export default function BookingWidget({
  eyebrow = 'Book online',
  title = 'Pick a time that suits you.',
  text = 'Choose what you need, then a day and a time. You will get a confirmation straight away.',
  services = [
    { name: 'Check-up and clean', duration: '45 min', price: '$120' },
    { name: 'Teeth whitening', duration: '60 min', price: '$350' },
    { name: 'Emergency visit', duration: '30 min', price: '$90' },
    { name: 'Child check-up', duration: '30 min', price: '$70' },
  ],
  times = ['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM', '1:00 PM', '1:45 PM', '2:30 PM', '3:15 PM', '4:00 PM'],
  closedDays = [0],
  daysAhead = 60,
  isTaken = demoTaken,
  note = 'Free to cancel up to 24 hours before.',
  buttonLabel = 'Book appointment',
  onBook,
  locale = 'en-US',
  theme = 'light', // 'dark' | 'light'
  decoration = 'default',
  accent = '#7ADAC9',
  className = '',
}: BookingWidgetProps) {
  // Dates depend on the visitor's clock, so the calendar fills in after the page loads.
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState({ y: 2000, m: 0 });
  const [service, setService] = useState(0);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      setToday(now);
      setView({ y: now.getFullYear(), m: now.getMonth() });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const cells = useMemo(() => {
    if (!today) return Array.from({ length: 42 }, () => null);
    const first = new Date(view.y, view.m, 1);
    const offset = (first.getDay() + 6) % 7; // weeks start on Monday
    const last = new Date(today);
    last.setDate(last.getDate() + daysAhead);
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(view.y, view.m, 1 - offset + i);
      const inMonth = d.getMonth() === view.m;
      const open = d >= today && d <= last && !closedDays.includes(d.getDay());
      return { d, key: iso(d), inMonth, open, isToday: iso(d) === iso(today) };
    });
  }, [today, view, closedDays, daysAhead]);

  const picked = day ? cells.find((c) => c?.key === day)?.d ?? new Date(\`\${day}T00:00:00\`) : null;
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, o);
  const monthLabel = today ? fmt(new Date(view.y, view.m, 1), { month: 'long', year: 'numeric' }) : '';
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' })), [locale]);
  const canBack = today ? view.y > today.getFullYear() || view.m > today.getMonth() : false;
  const lastDay = today ? new Date(today.getTime() + daysAhead * 864e5) : null;
  const canNext = lastDay ? view.y < lastDay.getFullYear() || (view.y === lastDay.getFullYear() && view.m < lastDay.getMonth()) : false;
  const move = (by: number) => setView((v) => ({ y: v.y + Math.floor((v.m + by) / 12), m: (((v.m + by) % 12) + 12) % 12 }));

  const book = async () => {
    if (!picked || !time || status === 'sending') return;
    setStatus('sending');
    try {
      const booking = { service: services[service]!, date: picked, time };
      if (onBook) await onBook(booking);
      else await new Promise((r) => setTimeout(r, 900));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setDay(null);
    setTime(null);
    setStatus('idle');
  };

  const s = services[service]!;

  return (
    <section className={\`booking-widget \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bk-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="booking-widget__inner">
        <div className="booking-widget__intro">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="booking-widget__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="booking-widget__title">{title}</h2>
          {text && <p className="booking-widget__text">{text}</p>}

          <div className="booking-widget__services" role="radiogroup" aria-label="Service">
            {services.map((sv, i) => (
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={sv.name}
                type="button"
                role="radio"
                aria-checked={i === service}
                className="booking-widget__service"
                data-on={i === service || undefined}
                disabled={status === 'done'}
                onClick={() => setService(i)}
              >
                <span className="booking-widget__radio" aria-hidden="true" />
                <span className="booking-widget__service-name">{sv.name}</span>
                <span className="booking-widget__service-meta">{[sv.duration, sv.price].filter(Boolean).join(' · ')}</span>
              </button>
            ))}
          </div>
          {note && <p className="booking-widget__note">{note}</p>}
        </div>

        <div className="booking-widget__card">
          {status === 'done' && picked && time ? (
            <div className="booking-widget__done" role="status">
              <svg className="booking-widget__done-icon" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-15" />
              </svg>
              <p className="booking-widget__done-title">You're booked.</p>
              <dl className="booking-widget__summary">
                <div className="booking-widget__summary-row">
                  <dt>Service</dt>
                  <dd>{s.name}</dd>
                </div>
                <div className="booking-widget__summary-row">
                  <dt>When</dt>
                  <dd>
                    {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })} at {time}
                  </dd>
                </div>
                {s.duration && (
                  <div className="booking-widget__summary-row">
                    <dt>Length</dt>
                    <dd>{s.duration}</dd>
                  </div>
                )}
              </dl>
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="booking-widget__ghost" onClick={reset}>
                Book another time
              </button>
            </div>
          ) : (
            <>
              <div className="booking-widget__month">
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="booking-widget__arrow" aria-label="Previous month" disabled={!canBack} onClick={() => move(-1)}>
                  ←
                </button>
                <p className="booking-widget__month-label" aria-live="polite">
                  {monthLabel}
                </p>
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="booking-widget__arrow" aria-label="Next month" disabled={!canNext} onClick={() => move(1)}>
                  →
                </button>
              </div>

              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="booking-widget__weekdays" aria-hidden="true">
                {weekdays.map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </div>
              <div className="booking-widget__days" key={\`\${view.y}-\${view.m}\`}>
                {cells.map((c, i) =>
                  c && c.inMonth ? (
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      key={c.key}
                      type="button"
                      className="booking-widget__day"
                      disabled={!c.open}
                      aria-pressed={day === c.key}
                      aria-label={fmt(c.d, { weekday: 'long', month: 'long', day: 'numeric' })}
                      data-on={day === c.key || undefined}
                      data-today={c.isToday || undefined}
                      onClick={() => {
                        setDay(c.key);
                        setTime(null);
                        setStatus('idle');
                      }}
                    >
                      {c.d.getDate()}
                    </button>
                  ) : (
                    <span key={i} className="booking-widget__blank" />
                  ),
                )}
              </div>

              <div className="booking-widget__times" key={day ?? 'none'}>
                {picked ? (
                  <>
                    <p className="booking-widget__times-label">{fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    <div className="booking-widget__slots">
                      {times.map((t, i) => {
                        const taken = isTaken(picked, t);
                        return (
                          <button
                            key={t}
                            type="button"
                            className="booking-widget__slot"
                            style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--bk-i': i } as CSSProperties}
                            disabled={taken}
                            aria-pressed={time === t}
                            data-on={time === t || undefined}
                            onClick={() => setTime(t)}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="booking-widget__hint">Pick a day to see free times.</p>
                )}
              </div>

              <div className="booking-widget__footer">
                <p className="booking-widget__pick" aria-live="polite">
                  {status === 'error' ? (
                    <span className="booking-widget__error">That didn't go through. Please try again.</span>
                  ) : picked && time ? (
                    <>
                      <strong>{s.name}</strong>
                      <span>
                        {fmt(picked, { weekday: 'short', month: 'short', day: 'numeric' })} at {time}
                      </span>
                    </>
                  ) : (
                    <span>{s.name}</span>
                  )}
                </p>
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="booking-widget__book" disabled={!picked || !time} data-sending={status === 'sending' || undefined} onClick={book}>
                  {status === 'sending' ? 'Booking' : buttonLabel}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};