var e=`import { useEffect, useMemo, useState } from 'react';\r
import './BookingWidget.css';\r
\r
/**\r
 * BookingWidget — an appointment booking section for dentists, salons,\r
 * clinics and restaurants. Pick a service, a day on the calendar and a free\r
 * time; the times slide in, and booking draws a tick and shows a summary.\r
 * Closed days and past days are greyed out. Sizes itself to its own width.\r
 * Dark or light theme. Zero dependencies.\r
 */\r
\r
const iso = (d) =>\r
  \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;\r
const demoTaken = (d, t) => {\r
  let h = d.getDate() * 31 + d.getMonth() * 7;\r
  for (const c of t) h = (h * 33 + c.charCodeAt(0)) % 9973;\r
  return h % 3 === 0;\r
};\r
\r
export default function BookingWidget({\r
  eyebrow = 'Book online',\r
  title = 'Pick a time that suits you.',\r
  text = 'Choose what you need, then a day and a time. You will get a confirmation straight away.',\r
  services = [\r
    { name: 'Check-up and clean', duration: '45 min', price: '$120' },\r
    { name: 'Teeth whitening', duration: '60 min', price: '$350' },\r
    { name: 'Emergency visit', duration: '30 min', price: '$90' },\r
    { name: 'Child check-up', duration: '30 min', price: '$70' },\r
  ],\r
  times = ['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM', '1:00 PM', '1:45 PM', '2:30 PM', '3:15 PM', '4:00 PM'],\r
  closedDays = [0],\r
  daysAhead = 60,\r
  isTaken = demoTaken,\r
  note = 'Free to cancel up to 24 hours before.',\r
  buttonLabel = 'Book appointment',\r
  onBook,\r
  locale = 'en-US',\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#7ADAC9',\r
  className = '',\r
}) {\r
  // Dates depend on the visitor's clock, so the calendar fills in after the page loads.\r
  const [today, setToday] = useState(null);\r
  const [view, setView] = useState({ y: 2000, m: 0 });\r
  const [service, setService] = useState(0);\r
  const [day, setDay] = useState(null);\r
  const [time, setTime] = useState(null);\r
  const [status, setStatus] = useState('idle');\r
\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => {\r
      const now = new Date();\r
      now.setHours(0, 0, 0, 0);\r
      setToday(now);\r
      setView({ y: now.getFullYear(), m: now.getMonth() });\r
    });\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
\r
  const cells = useMemo(() => {\r
    if (!today) return Array.from({ length: 42 }, () => null);\r
    const first = new Date(view.y, view.m, 1);\r
    const offset = (first.getDay() + 6) % 7; // weeks start on Monday\r
    const last = new Date(today);\r
    last.setDate(last.getDate() + daysAhead);\r
    return Array.from({ length: 42 }, (_, i) => {\r
      const d = new Date(view.y, view.m, 1 - offset + i);\r
      const inMonth = d.getMonth() === view.m;\r
      const open = d >= today && d <= last && !closedDays.includes(d.getDay());\r
      return { d, key: iso(d), inMonth, open, isToday: iso(d) === iso(today) };\r
    });\r
  }, [today, view, closedDays, daysAhead]);\r
\r
  const picked = day ? (cells.find((c) => c?.key === day)?.d ?? new Date(\`\${day}T00:00:00\`)) : null;\r
  const fmt = (d, o) => d.toLocaleDateString(locale, o);\r
  const monthLabel = today ? fmt(new Date(view.y, view.m, 1), { month: 'long', year: 'numeric' }) : '';\r
  const weekdays = useMemo(\r
    () =>\r
      Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' })),\r
    [locale],\r
  );\r
  const canBack = today ? view.y > today.getFullYear() || view.m > today.getMonth() : false;\r
  const lastDay = today ? new Date(today.getTime() + daysAhead * 864e5) : null;\r
  const canNext = lastDay\r
    ? view.y < lastDay.getFullYear() || (view.y === lastDay.getFullYear() && view.m < lastDay.getMonth())\r
    : false;\r
  const move = (by) => setView((v) => ({ y: v.y + Math.floor((v.m + by) / 12), m: (((v.m + by) % 12) + 12) % 12 }));\r
\r
  const book = async () => {\r
    if (!picked || !time || status === 'sending') return;\r
    setStatus('sending');\r
    try {\r
      const booking = { service: services[service], date: picked, time };\r
      if (onBook) await onBook(booking);\r
      else await new Promise((r) => setTimeout(r, 900));\r
      setStatus('done');\r
    } catch {\r
      setStatus('error');\r
    }\r
  };\r
\r
  const reset = () => {\r
    setDay(null);\r
    setTime(null);\r
    setStatus('idle');\r
  };\r
\r
  const s = services[service];\r
\r
  return (\r
    <section className={\`booking-widget \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bk-accent': \`var(--cg-accent, \${accent})\` }}>\r
      <div className="booking-widget__inner">\r
        <div className="booking-widget__intro">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="booking-widget__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="booking-widget__title">{title}</h2>\r
          {text && <p className="booking-widget__text">{text}</p>}\r
\r
          <div className="booking-widget__services" role="radiogroup" aria-label="Service">\r
            {services.map((sv, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={sv.name}\r
                type="button"\r
                role="radio"\r
                aria-checked={i === service}\r
                className="booking-widget__service"\r
                data-on={i === service || undefined}\r
                disabled={status === 'done'}\r
                onClick={() => setService(i)}\r
              >\r
                <span className="booking-widget__radio" aria-hidden="true" />\r
                <span className="booking-widget__service-name">{sv.name}</span>\r
                <span className="booking-widget__service-meta">\r
                  {[sv.duration, sv.price].filter(Boolean).join(' · ')}\r
                </span>\r
              </button>\r
            ))}\r
          </div>\r
          {note && <p className="booking-widget__note">{note}</p>}\r
        </div>\r
\r
        <div className="booking-widget__card">\r
          {status === 'done' && picked && time ? (\r
            <div className="booking-widget__done" role="status">\r
              <svg className="booking-widget__done-icon" viewBox="0 0 52 52" aria-hidden="true">\r
                <circle cx="26" cy="26" r="24" />\r
                <path d="M15 27l7 7 15-15" />\r
              </svg>\r
              <p className="booking-widget__done-title">You're booked.</p>\r
              <dl className="booking-widget__summary">\r
                <div className="booking-widget__summary-row">\r
                  <dt>Service</dt>\r
                  <dd>{s.name}</dd>\r
                </div>\r
                <div className="booking-widget__summary-row">\r
                  <dt>When</dt>\r
                  <dd>\r
                    {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })} at {time}\r
                  </dd>\r
                </div>\r
                {s.duration && (\r
                  <div className="booking-widget__summary-row">\r
                    <dt>Length</dt>\r
                    <dd>{s.duration}</dd>\r
                  </div>\r
                )}\r
              </dl>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="booking-widget__ghost" onClick={reset}>\r
                Book another time\r
              </button>\r
            </div>\r
          ) : (\r
            <>\r
              <div className="booking-widget__month">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  className="booking-widget__arrow"\r
                  aria-label="Previous month"\r
                  disabled={!canBack}\r
                  onClick={() => move(-1)}\r
                >\r
                  ←\r
                </button>\r
                <p className="booking-widget__month-label" aria-live="polite">\r
                  {monthLabel}\r
                </p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  className="booking-widget__arrow"\r
                  aria-label="Next month"\r
                  disabled={!canNext}\r
                  onClick={() => move(1)}\r
                >\r
                  →\r
                </button>\r
              </div>\r
\r
              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="booking-widget__weekdays" aria-hidden="true">\r
                {weekdays.map((w, i) => (\r
                  <span key={i}>{w}</span>\r
                ))}\r
              </div>\r
              <div className="booking-widget__days" key={\`\${view.y}-\${view.m}\`}>\r
                {cells.map((c, i) =>\r
                  c && c.inMonth ? (\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      key={c.key}\r
                      type="button"\r
                      className="booking-widget__day"\r
                      disabled={!c.open}\r
                      aria-pressed={day === c.key}\r
                      aria-label={fmt(c.d, { weekday: 'long', month: 'long', day: 'numeric' })}\r
                      data-on={day === c.key || undefined}\r
                      data-today={c.isToday || undefined}\r
                      onClick={() => {\r
                        setDay(c.key);\r
                        setTime(null);\r
                        setStatus('idle');\r
                      }}\r
                    >\r
                      {c.d.getDate()}\r
                    </button>\r
                  ) : (\r
                    <span key={i} className="booking-widget__blank" />\r
                  ),\r
                )}\r
              </div>\r
\r
              <div className="booking-widget__times" key={day ?? 'none'}>\r
                {picked ? (\r
                  <>\r
                    <p className="booking-widget__times-label">\r
                      {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })}\r
                    </p>\r
                    <div className="booking-widget__slots">\r
                      {times.map((t, i) => {\r
                        const taken = isTaken(picked, t);\r
                        return (\r
                          <button\r
                            key={t}\r
                            type="button"\r
                            className="booking-widget__slot"\r
                            style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--bk-i': i }}\r
                            disabled={taken}\r
                            aria-pressed={time === t}\r
                            data-on={time === t || undefined}\r
                            onClick={() => setTime(t)}\r
                          >\r
                            {t}\r
                          </button>\r
                        );\r
                      })}\r
                    </div>\r
                  </>\r
                ) : (\r
                  <p className="booking-widget__hint">Pick a day to see free times.</p>\r
                )}\r
              </div>\r
\r
              <div className="booking-widget__footer">\r
                <p className="booking-widget__pick" aria-live="polite">\r
                  {status === 'error' ? (\r
                    <span className="booking-widget__error">That didn't go through. Please try again.</span>\r
                  ) : picked && time ? (\r
                    <>\r
                      <strong>{s.name}</strong>\r
                      <span>\r
                        {fmt(picked, { weekday: 'short', month: 'short', day: 'numeric' })} at {time}\r
                      </span>\r
                    </>\r
                  ) : (\r
                    <span>{s.name}</span>\r
                  )}\r
                </p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  className="booking-widget__book"\r
                  disabled={!picked || !time}\r
                  data-sending={status === 'sending' || undefined}\r
                  onClick={book}\r
                >\r
                  {status === 'sending' ? 'Booking' : buttonLabel}\r
                </button>\r
              </div>\r
            </>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};