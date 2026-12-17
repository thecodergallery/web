var e=`import { useId, useEffect, useState, type CSSProperties } from 'react';\r
import './LocationsHours.css';\r
\r
export interface Location {\r
  name: string;\r
  /** Short area name under the location name, such as Old Town. */\r
  area?: string;\r
  address: string;\r
  phone?: string;\r
  email?: string;\r
  /** Seven entries, Monday first: '09:00-17:30', or null when closed. */\r
  hours: (string | null)[];\r
  /** Where the pin sits on the drawn map, 0 to 100 from the left. */\r
  x?: number;\r
  /** Where the pin sits on the drawn map, 0 to 100 from the top. */\r
  y?: number;\r
  /** One short line, such as Parking at the back. */\r
  note?: string;\r
}\r
\r
/**\r
 * LocationsHours — a "visit us" section for a business with one or more\r
 * places. Pick a location from the list or tap its pin and the drawn map\r
 * glides over to it. Each location shows its address, phone, a live "Open\r
 * now, closes at 17:30" line worked out from the visitor's clock, the week's\r
 * hours with today marked, and a directions button. No map service or key\r
 * needed. Sizes itself to its own width. Dark or light theme, flat colours.\r
 * Zero dependencies.\r
 */\r
export interface LocationsHoursProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The places: { name, area?, address, phone?, email?, hours, x?, y?, note? }. */\r
  locations?: Location[];\r
  /** Day names, Monday first. */\r
  days?: string[];\r
  directionsLabel?: string;\r
  openLabel?: string;\r
  closedLabel?: string;\r
  /** Use a 12-hour clock for times. */\r
  twelveHour?: boolean;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the pin, today's row and the button. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];\r
\r
const toMin = (t: string) => {\r
  const [h, m] = t.split(':').map(Number);\r
  return h! * 60 + (m || 0);\r
};\r
\r
const fmt = (t: string, twelve: boolean) => {\r
  if (!twelve) return t;\r
  const [h, m] = t.split(':').map(Number);\r
  const hh = h! % 12 || 12;\r
  return \`\${hh}\${m ? \`:\${String(m).padStart(2, '0')}\` : ''}\${h! < 12 || h === 24 ? 'am' : 'pm'}\`;\r
};\r
\r
// what to say about a place right now: open until, or when it opens next\r
function status(hours: (string | null)[], now: Date, days: string[], twelve: boolean, openLabel: string, closedLabel: string) {\r
  const today = (now.getDay() + 6) % 7; // Monday = 0\r
  const mins = now.getHours() * 60 + now.getMinutes();\r
  const span = hours[today];\r
  if (span) {\r
    const [a, b] = span.split('-');\r
    if (mins >= toMin(a!) && mins < toMin(b!)) return { open: true, text: \`\${openLabel}, closes at \${fmt(b!, twelve)}\` };\r
    if (mins < toMin(a!)) return { open: false, text: \`\${closedLabel}, opens today at \${fmt(a!, twelve)}\` };\r
  }\r
  for (let i = 1; i <= 7; i++) {\r
    const d = (today + i) % 7;\r
    const next = hours[d];\r
    if (next) {\r
      const when = i === 1 ? 'tomorrow' : days[d];\r
      return { open: false, text: \`\${closedLabel}, opens \${when} at \${fmt(next.split('-')[0]!, twelve)}\` };\r
    }\r
  }\r
  return { open: false, text: closedLabel };\r
}\r
\r
export default function LocationsHours({\r
  eyebrow = 'Visit us',\r
  title = 'Three studios, one team.',\r
  text = 'Walk in for a chat or book ahead. Every studio has free parking and step-free access.',\r
  locations = [\r
    {\r
      name: 'Harbour Street',\r
      area: 'Old Town',\r
      address: '14 Harbour Street, Portview',\r
      phone: '+1 (555) 014 7731',\r
      email: 'harbour@yourdomain.com',\r
      hours: ['08:30-18:00', '08:30-18:00', '08:30-20:00', '08:30-18:00', '08:30-17:00', '09:00-14:00', null],\r
      x: 34,\r
      y: 58,\r
      note: 'Parking at the back, two hours free.',\r
    },\r
    {\r
      name: 'Riverside',\r
      area: 'Mill Quarter',\r
      address: '2 Weaver Lane, Portview',\r
      phone: '+1 (555) 014 2290',\r
      hours: ['09:00-17:30', '09:00-17:30', '09:00-17:30', '09:00-19:00', '09:00-17:30', null, null],\r
      x: 68,\r
      y: 34,\r
      note: 'Across the bridge from the station.',\r
    },\r
    {\r
      name: 'Northgate',\r
      area: 'Hillside',\r
      address: '81 Northgate Road, Portview',\r
      phone: '+1 (555) 014 8812',\r
      hours: [null, '10:00-18:00', '10:00-18:00', '10:00-18:00', '10:00-18:00', '09:00-16:00', '10:00-14:00'],\r
      x: 22,\r
      y: 22,\r
      note: 'Open on Sundays.',\r
    },\r
  ],\r
  days = DAYS,\r
  directionsLabel = 'Get directions',\r
  openLabel = 'Open now',\r
  closedLabel = 'Closed',\r
  twelveHour = false,\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#92D4B0',\r
  className = '',\r
}: LocationsHoursProps) {\r
  const id = useId();\r
  const [selection, setSel] = useState(0);\r
  const sel = Math.min(selection, locations.length - 1);\r
  const [now, setNow] = useState<Date | null>(null); // set after mount so the server and browser agree\r
\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const t = setInterval(() => setNow(new Date()), 60_000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      clearInterval(t);\r
    };\r
  }, []);\r
\r
  const loc = locations[sel];\r
  if (!loc) return null;\r
  const today = now ? (now.getDay() + 6) % 7 : -1;\r
  const st = now ? status(loc.hours, now, days, twelveHour, openLabel, closedLabel) : null;\r
  const px = ((loc.x ?? 50) / 100) * 400;\r
  const py = ((loc.y ?? 50) / 100) * 300;\r
  // pan so the chosen pin sits near the middle, zoomed in a little\r
  const pan = \`translate(200px, 150px) scale(1.25) translate(\${-px}px, \${-py}px)\`;\r
\r
  return (\r
    <section className={\`locations-hours \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--lh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="locations-hours__inner">\r
        <header className="locations-hours__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="locations-hours__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="locations-hours__title">{title}</h2>\r
          {text && <p className="locations-hours__text">{text}</p>}\r
        </header>\r
\r
        <div className="locations-hours__layout">\r
          <div className="locations-hours__map">\r
            <svg className="locations-hours__svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={\`Map showing \${loc.name}\`}>\r
              <g className="locations-hours__pan" style={{ transform: pan }}>\r
                <rect className="locations-hours__land" x="-400" y="-300" width="1200" height="900" />\r
                <path className="locations-hours__park" d="M40 200c30-24 80-20 96 6s-6 60-44 64-82-44-52-70z" />\r
                <path className="locations-hours__park" d="M300 190c24-10 58 0 62 28s-26 44-52 38-34-56-10-66z" />\r
                <path className="locations-hours__water" d="M-400 120C-200 110 0 150 120 128S300 60 420 90 640 140 800 120" />\r
                {[-60, 30, 90, 150, 210, 270, 340, 400].map((x) => (\r
                  <path key={\`v\${x}\`} className="locations-hours__street" d={\`M\${x} -300 L\${x + 30} 600\`} />\r
                ))}\r
                {[-40, 40, 100, 170, 240, 320].map((y) => (\r
                  <path key={\`h\${y}\`} className="locations-hours__street" d={\`M-400 \${y} L800 \${y + 14}\`} />\r
                ))}\r
                <path className="locations-hours__road" d="M-400 250 L120 200 L260 230 L800 150" />\r
                <path className="locations-hours__road" d="M180 -300 L200 80 L170 600" />\r
                {locations.map((l, i) => {\r
                  const x = ((l.x ?? 50) / 100) * 400;\r
                  const y = ((l.y ?? 50) / 100) * 300;\r
                  const on = i === sel;\r
                  return (\r
                    <g\r
                      key={l.name}\r
                      className="locations-hours__pin"\r
                      data-on={on || undefined}\r
                      transform={\`translate(\${x} \${y})\`}\r
                      onClick={() => setSel(i)}\r
                      aria-hidden="true"\r
                    >\r
                      {on && <circle className="locations-hours__pulse" r="10" />}\r
                      <path className="locations-hours__marker" d="M0 0c-6-7-10-11.5-10-17a10 10 0 0 1 20 0c0 5.5-4 10-10 17z" />\r
                      <circle className="locations-hours__dot" cy="-17" r="3.6" />\r
                      {on && (\r
                        <text className="locations-hours__label" y="-34" textAnchor="middle">\r
                          {l.name}\r
                        </text>\r
                      )}\r
                    </g>\r
                  );\r
                })}\r
              </g>\r
            </svg>\r
          </div>\r
\r
          <div className="locations-hours__side">\r
            {locations.length > 1 && (\r
              <div className="locations-hours__tabs" role="tablist" aria-label="Locations"\r
                onKeyDown={(event) => {\r
                  const count = locations.length;\r
                  let next = sel;\r
                  switch (event.key) {\r
                    case 'Home': next = 0; break;\r
                    case 'End': next = count - 1; break;\r
                    case 'ArrowLeft': next = (sel + count - 1) % count; break;\r
                    case 'ArrowRight': next = (sel + 1) % count; break;\r
                    default: return;\r
                  }\r
                  event.preventDefault();\r
                  setSel(next);\r
                  event.currentTarget.querySelectorAll('button')[next]?.focus();\r
                }}>\r
                {locations.map((l, i) => (\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={l.name} type="button" role="tab" id={id + '-tab-' + i} aria-controls={id + '-panel'} tabIndex={i === sel ? 0 : -1} className="locations-hours__tab" aria-selected={i === sel} onClick={() => setSel(i)}>\r
                    <span className="locations-hours__tab-name">{l.name}</span>\r
                    {l.area && <span className="locations-hours__tab-area">{l.area}</span>}\r
                  </button>\r
                ))}\r
              </div>\r
            )}\r
\r
            <div className="locations-hours__card" key={sel} role="tabpanel" id={id + '-panel'} aria-labelledby={id + '-tab-' + sel}>\r
              <div className="locations-hours__status" data-open={st?.open || undefined}>\r
                <span className="locations-hours__led" aria-hidden="true" />\r
                {st ? st.text : 'Opening hours'}\r
              </div>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="locations-hours__name">{loc.name}</h3>\r
              <p className="locations-hours__address">{loc.address}</p>\r
              {(loc.phone || loc.email) && (\r
                <div className="locations-hours__contact">\r
                  {loc.phone && (\r
                    <a className="locations-hours__link" href={\`tel:\${loc.phone.replace(/[^+\\d]/g, '')}\`}>\r
                      {loc.phone}\r
                    </a>\r
                  )}\r
                  {loc.email && (\r
                    <a className="locations-hours__link" href={\`mailto:\${loc.email}\`}>\r
                      {loc.email}\r
                    </a>\r
                  )}\r
                </div>\r
              )}\r
\r
              <ul className="locations-hours__week">\r
                {days.map((d, i) => {\r
                  const span = loc.hours[i];\r
                  return (\r
                    <li key={d} className="locations-hours__day" data-today={i === today || undefined} data-closed={!span || undefined}>\r
                      <span className="locations-hours__day-name">{d}</span>\r
                      <span className="locations-hours__day-time">\r
                        {span\r
                          ? span\r
                              .split('-')\r
                              .map((t) => fmt(t, twelveHour))\r
                              .join(' to ')\r
                          : closedLabel}\r
                      </span>\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
\r
              <div className="locations-hours__foot">\r
                <a\r
                  className="locations-hours__button"\r
                  href={\`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(loc.address)}\`}\r
                  target="_blank"\r
                  rel="noreferrer"\r
                >\r
                  {directionsLabel}\r
                  <span aria-hidden="true">↗</span>\r
                </a>\r
                {loc.note && <span className="locations-hours__note">{loc.note}</span>}\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};