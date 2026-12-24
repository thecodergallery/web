var e=`import { useId, useEffect, useState } from 'react';
import './LocationsHours.css';

/**
 * LocationsHours — a "visit us" section for a business with one or more
 * places. Pick a location from the list or tap its pin and the drawn map
 * glides over to it. Each location shows its address, phone, a live "Open
 * now, closes at 17:30" line worked out from the visitor's clock, the week's
 * hours with today marked, and a directions button. No map service or key
 * needed. Sizes itself to its own width. Dark or light theme, flat colours.
 * Zero dependencies.
 */

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const toMin = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + (m || 0);
};

const fmt = (t, twelve) => {
  if (!twelve) return t;
  const [h, m] = t.split(':').map(Number);
  const hh = h % 12 || 12;
  return \`\${hh}\${m ? \`:\${String(m).padStart(2, '0')}\` : ''}\${h < 12 || h === 24 ? 'am' : 'pm'}\`;
};

// what to say about a place right now: open until, or when it opens next
function status(hours, now, days, twelve, openLabel, closedLabel) {
  const today = (now.getDay() + 6) % 7; // Monday = 0
  const mins = now.getHours() * 60 + now.getMinutes();
  const span = hours[today];
  if (span) {
    const [a, b] = span.split('-');
    if (mins >= toMin(a) && mins < toMin(b)) return { open: true, text: \`\${openLabel}, closes at \${fmt(b, twelve)}\` };
    if (mins < toMin(a)) return { open: false, text: \`\${closedLabel}, opens today at \${fmt(a, twelve)}\` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (today + i) % 7;
    const next = hours[d];
    if (next) {
      const when = i === 1 ? 'tomorrow' : days[d];
      return { open: false, text: \`\${closedLabel}, opens \${when} at \${fmt(next.split('-')[0], twelve)}\` };
    }
  }
  return { open: false, text: closedLabel };
}

/** @param {Record<string, any>} props */
export default function LocationsHours({
  eyebrow = 'Visit us',
  title = 'Three studios, one team.',
  text = 'Walk in for a chat or book ahead. Every studio has free parking and step-free access.',
  locations = [
    {
      name: 'Harbour Street',
      area: 'Old Town',
      address: '14 Harbour Street, Portview',
      phone: '+1 (555) 014 7731',
      email: 'harbour@yourdomain.com',
      hours: ['08:30-18:00', '08:30-18:00', '08:30-20:00', '08:30-18:00', '08:30-17:00', '09:00-14:00', null],
      x: 34,
      y: 58,
      note: 'Parking at the back, two hours free.',
    },
    {
      name: 'Riverside',
      area: 'Mill Quarter',
      address: '2 Weaver Lane, Portview',
      phone: '+1 (555) 014 2290',
      hours: ['09:00-17:30', '09:00-17:30', '09:00-17:30', '09:00-19:00', '09:00-17:30', null, null],
      x: 68,
      y: 34,
      note: 'Across the bridge from the station.',
    },
    {
      name: 'Northgate',
      area: 'Hillside',
      address: '81 Northgate Road, Portview',
      phone: '+1 (555) 014 8812',
      hours: [null, '10:00-18:00', '10:00-18:00', '10:00-18:00', '10:00-18:00', '09:00-16:00', '10:00-14:00'],
      x: 22,
      y: 22,
      note: 'Open on Sundays.',
    },
  ],
  days = DAYS,
  directionsLabel = 'Get directions',
  openLabel = 'Open now',
  closedLabel = 'Closed',
  twelveHour = false,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}) {
  const id = useId();
  const [selection, setSel] = useState(0);
  const sel = Math.min(selection, locations.length - 1);
  const [now, setNow] = useState(null); // set after mount so the server and browser agree

  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(t);
    };
  }, []);

  const loc = locations[sel];
  if (!loc) return null;
  const today = now ? (now.getDay() + 6) % 7 : -1;
  const st = now ? status(loc.hours, now, days, twelveHour, openLabel, closedLabel) : null;
  const px = ((loc.x ?? 50) / 100) * 400;
  const py = ((loc.y ?? 50) / 100) * 300;
  // pan so the chosen pin sits near the middle, zoomed in a little
  const pan = \`translate(200px, 150px) scale(1.25) translate(\${-px}px, \${-py}px)\`;

  return (
    <section
      id={anchor}
      data-mech="locations-hours"
      className={\`locations-hours \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--lh-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="locations-hours__inner">
        <header className="locations-hours__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="locations-hours__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="locations-hours__title"
          >
            {title}
          </h2>
          {text && <p className="locations-hours__text">{text}</p>}
        </header>

        <div className="locations-hours__layout">
          <div className="locations-hours__map">
            <svg
              className="locations-hours__svg"
              viewBox="0 0 400 300"
              preserveAspectRatio="xMidYMid slice"
              role="img"
              aria-label={\`Map showing \${loc.name}\`}
            >
              <g className="locations-hours__pan" style={{ transform: pan }}>
                <rect className="locations-hours__land" x="-400" y="-300" width="1200" height="900" />
                <path className="locations-hours__park" d="M40 200c30-24 80-20 96 6s-6 60-44 64-82-44-52-70z" />
                <path className="locations-hours__park" d="M300 190c24-10 58 0 62 28s-26 44-52 38-34-56-10-66z" />
                <path
                  className="locations-hours__water"
                  d="M-400 120C-200 110 0 150 120 128S300 60 420 90 640 140 800 120"
                />
                {[-60, 30, 90, 150, 210, 270, 340, 400].map((x) => (
                  <path key={\`v\${x}\`} className="locations-hours__street" d={\`M\${x} -300 L\${x + 30} 600\`} />
                ))}
                {[-40, 40, 100, 170, 240, 320].map((y) => (
                  <path key={\`h\${y}\`} className="locations-hours__street" d={\`M-400 \${y} L800 \${y + 14}\`} />
                ))}
                <path className="locations-hours__road" d="M-400 250 L120 200 L260 230 L800 150" />
                <path className="locations-hours__road" d="M180 -300 L200 80 L170 600" />
                {locations.map((l, i) => {
                  const x = ((l.x ?? 50) / 100) * 400;
                  const y = ((l.y ?? 50) / 100) * 300;
                  const on = i === sel;
                  return (
                    <g
                      key={l.name}
                      className="locations-hours__pin"
                      data-on={on || undefined}
                      transform={\`translate(\${x} \${y})\`}
                      onClick={() => setSel(i)}
                      aria-hidden="true"
                    >
                      {on && <circle className="locations-hours__pulse" r="10" />}
                      <path
                        className="locations-hours__marker"
                        d="M0 0c-6-7-10-11.5-10-17a10 10 0 0 1 20 0c0 5.5-4 10-10 17z"
                      />
                      <circle className="locations-hours__dot" cy="-17" r="3.6" />
                      {on && (
                        <text className="locations-hours__label" y="-34" textAnchor="middle">
                          {l.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="locations-hours__side">
            {locations.length > 1 && (
              <div
                className="locations-hours__tabs"
                role="tablist"
                aria-label="Locations"
                onKeyDown={(event) => {
                  const count = locations.length;
                  let next = sel;
                  switch (event.key) {
                    case 'Home':
                      next = 0;
                      break;
                    case 'End':
                      next = count - 1;
                      break;
                    case 'ArrowLeft':
                      next = (sel + count - 1) % count;
                      break;
                    case 'ArrowRight':
                      next = (sel + 1) % count;
                      break;
                    default:
                      return;
                  }
                  event.preventDefault();
                  setSel(next);
                  event.currentTarget.querySelectorAll('button')[next]?.focus();
                  event.currentTarget
                    .querySelectorAll('button')
                    [next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}
              >
                {locations.map((l, i) => (
                  <button
                    data-m="key"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    key={l.name}
                    type="button"
                    role="tab"
                    id={id + '-tab-' + i}
                    aria-controls={id + '-panel'}
                    tabIndex={i === sel ? 0 : -1}
                    className="locations-hours__tab"
                    aria-selected={i === sel}
                    onClick={(e) => {
                      setSel(i);
                      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                    }}
                  >
                    <span className="locations-hours__tab-name">{l.name}</span>
                    {l.area && <span className="locations-hours__tab-area">{l.area}</span>}
                  </button>
                ))}
              </div>
            )}

            <div
              data-m="flap pane"
              className="locations-hours__card"
              key={sel}
              role="tabpanel"
              id={id + '-panel'}
              aria-labelledby={id + '-tab-' + sel}
            >
              <div data-m="tag" className="locations-hours__status" data-open={st?.open || undefined}>
                <span data-m="lamp" className="locations-hours__led" aria-hidden="true" />
                {st ? st.text : 'Opening hours'}
              </div>
              <h3
                style={{
                  fontFamily:
                    'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                }}
                className="locations-hours__name"
              >
                {loc.name}
              </h3>
              <p className="locations-hours__address">{loc.address}</p>
              {(loc.phone || loc.email) && (
                <div className="locations-hours__contact">
                  {loc.phone && (
                    <a className="locations-hours__link" href={\`tel:\${loc.phone.replace(/[^+\\d]/g, '')}\`}>
                      {loc.phone}
                    </a>
                  )}
                  {loc.email && (
                    <a className="locations-hours__link" href={\`mailto:\${loc.email}\`}>
                      {loc.email}
                    </a>
                  )}
                </div>
              )}

              <ul className="locations-hours__week">
                {days.map((d, i) => {
                  const span = loc.hours[i];
                  return (
                    <li
                      key={d}
                      className="locations-hours__day"
                      data-today={i === today || undefined}
                      data-closed={!span || undefined}
                    >
                      <span className="locations-hours__day-name">{d}</span>
                      <span className="locations-hours__day-time">
                        {span
                          ? span
                              .split('-')
                              .map((t) => fmt(t, twelveHour))
                              .join(' to ')
                          : closedLabel}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="locations-hours__foot">
                <a
                  data-m="main"
                  className="locations-hours__button"
                  href={\`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(loc.address)}\`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {directionsLabel}
                  <span aria-hidden="true">↗</span>
                </a>
                {loc.note && <span className="locations-hours__note">{loc.note}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};