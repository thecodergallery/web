var e=`import { useEffect, useMemo, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-booking-widget]{--bk-bg:var(--cg-bg, #121210);--bk-fg:var(--cg-fg, #ece8df);--bk-muted:var(--cg-muted, rgba(236,232,223,0.62));--bk-faint:rgba(236,232,223,0.26);--bk-line:var(--cg-border, rgba(236,232,223,0.14));--bk-card:var(--cg-card, #1b1b18);--bk-soft:rgba(236,232,223,0.06);--bk-bad:#e0876a}\r
[data-booking-widget][data-theme='light']{--bk-bg:var(--cg-bg, #def6f1);--bk-fg:var(--cg-fg, #123733);--bk-muted:var(--cg-muted, rgba(18,18,16,0.62));--bk-faint:rgba(18,18,16,0.26);--bk-line:var(--cg-border, rgba(18,18,16,0.12));--bk-card:var(--cg-card, #ffffff);--bk-soft:rgba(18,18,16,0.05);--bk-bad:#b5482a}\r
[data-bk-service]:hover:not(:disabled){background:var(--bk-soft)}\r
[data-bk-service][data-on]{border-color:var(--bk-accent);background:var(--bk-soft)}\r
[data-bk-service]:disabled{cursor:default}\r
[data-bk-service]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}\r
[data-bk-radio]::after{content:'';position:absolute;inset:4px;border-radius:50%;background:var(--bk-accent);transform:scale(0);transition:transform 0.25s cubic-bezier(0.3,1.6,0.5,1)}\r
[data-bk-service][data-on] [data-bk-radio]{border-color:var(--bk-accent)}\r
[data-bk-service][data-on] [data-bk-radio]::after{transform:scale(1)}\r
[data-bk-arrow]{font:inherit;font-size:16px}\r
[data-bk-arrow]:hover:not(:disabled){background:var(--bk-soft)}\r
[data-bk-arrow]:disabled{opacity:0.3;cursor:default}\r
[data-bk-arrow]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}\r
@keyframes booking-widget-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\r
[data-bk-day]{font:inherit;font-size:15px;font-variant-numeric:tabular-nums}\r
[data-bk-day]:hover:not(:disabled){background:var(--bk-soft)}\r
[data-bk-day]:disabled{color:var(--bk-faint);cursor:default}\r
[data-bk-day][data-today]::after{content:'';position:absolute;bottom:6px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--bk-accent)}\r
[data-bk-day][data-on]{background:var(--bk-accent);color:var(--cg-ink, #121210);font-weight:600;transform:scale(1.04)}\r
[data-bk-day][data-on]::after{background:var(--cg-ink, #121210)}\r
[data-bk-day]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:1px}\r
[data-bk-slot]{font:inherit;font-size:14px;font-variant-numeric:tabular-nums;animation:booking-widget-fade 0.35s backwards;animation-delay:calc(var(--bk-i) * 30ms)}\r
[data-bk-slot]:hover:not(:disabled){border-color:var(--bk-accent)}\r
[data-bk-slot]:disabled{color:var(--bk-faint);text-decoration:line-through;cursor:default}\r
[data-bk-slot][data-on]{border-color:var(--bk-accent);background:var(--bk-accent);color:var(--cg-ink, #121210);font-weight:600}\r
[data-bk-slot]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}\r
[data-bk-pick] strong{color:var(--bk-fg);font-weight:600}\r
[data-bk-book]{font:inherit;font-size:15px;font-weight:600}\r
[data-bk-book]:hover:not(:disabled){transform:translateY(-1px)}\r
[data-bk-book]:disabled{opacity:0.35;cursor:default}\r
[data-bk-book][data-sending]{cursor:progress;animation:booking-widget-pulse 0.9s infinite alternate}\r
@keyframes booking-widget-pulse{to{opacity:0.6}}\r
[data-bk-book]:focus-visible{outline:2px solid var(--bk-fg);outline-offset:3px}\r
[data-bk-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:booking-widget-draw 0.6s 0.1s forwards}\r
[data-bk-done-icon] path{stroke-dasharray:36;stroke-dashoffset:36;animation:booking-widget-draw 0.35s 0.6s forwards}\r
@keyframes booking-widget-draw{to{stroke-dashoffset:0}}\r
[data-bk-summary-row] dt{color:var(--bk-muted)}\r
[data-bk-summary-row] dd{margin:0;font-weight:500;text-align:right}\r
[data-bk-ghost]{font:inherit;font-size:14px}\r
[data-bk-ghost]:hover{background:var(--bk-soft)}\r
[data-bk-ghost]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}\r
@container (min-width:820px){[data-bk-inner]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);align-items:start}}\r
@media (prefers-reduced-motion:reduce){[data-bk-days],[data-bk-slot],[data-bk-done],[data-bk-book][data-sending]{animation:none}[data-bk-done-icon] circle,[data-bk-done-icon] path{animation:none;stroke-dashoffset:0}}\r
[data-booking-widget][data-theme='light'] {background-image: var(--cg-decoration, radial-gradient(ellipse at 30% 0%,#f6fffc,transparent 75%));}\r
[data-booking-widget] h2 {letter-spacing: -.06em; font-weight: 550;}\`;\r
\r
export interface Service {\r
  name: string;\r
  /** Length, such as 45 min. */\r
  duration?: string;\r
  /** Price as shown, such as $120. */\r
  price?: string;\r
}\r
\r
export interface Booking {\r
  service: Service;\r
  date: Date;\r
  time: string;\r
}\r
\r
/**\r
 * BookingWidget — an appointment booking section for dentists, salons,\r
 * clinics and restaurants. Pick a service, a day on the calendar and a free\r
 * time; the times slide in, and booking draws a tick and shows a summary.\r
 * Closed days and past days are greyed out. Sizes itself to its own width.\r
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface BookingWidgetProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** What people can book: { name, duration?, price? }. */\r
  services?: Service[];\r
  /** Times offered each open day, in the order shown. */\r
  times?: string[];\r
  /** Days of the week you are closed: 0 is Sunday, 6 is Saturday. */\r
  closedDays?: number[];\r
  /** How many days ahead people can book. */\r
  daysAhead?: number;\r
  /** Return true when a time is already taken. By default a few times look taken, for the demo. */\r
  isTaken?: (date: Date, time: string) => boolean;\r
  /** Small line under the services, such as your cancellation policy. Empty hides it. */\r
  note?: string;\r
  buttonLabel?: string;\r
  /** Gets the booking. Throw to show an error. Without it the form only pretends. */\r
  onBook?: (booking: Booking) => void | Promise<void>;\r
  /** Locale for month and day names. */\r
  locale?: string;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the selected day, times and button. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const iso = (d: Date) => \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;\r
const demoTaken = (d: Date, t: string) => {\r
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
}: BookingWidgetProps) {\r
  // Dates depend on the visitor's clock, so the calendar fills in after the page loads.\r
  const [today, setToday] = useState<Date | null>(null);\r
  const [view, setView] = useState({ y: 2000, m: 0 });\r
  const [service, setService] = useState(0);\r
  const [day, setDay] = useState<string | null>(null);\r
  const [time, setTime] = useState<string | null>(null);\r
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');\r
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
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, o);\r
  const monthLabel = today ? fmt(new Date(view.y, view.m, 1), { month: 'long', year: 'numeric' }) : '';\r
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' })), [locale]);\r
  const canBack = today ? view.y > today.getFullYear() || view.m > today.getMonth() : false;\r
  const lastDay = today ? new Date(today.getTime() + daysAhead * 864e5) : null;\r
  const canNext = lastDay ? view.y < lastDay.getFullYear() || (view.y === lastDay.getFullYear() && view.m < lastDay.getMonth()) : false;\r
  const move = (by: number) => setView((v) => ({ y: v.y + Math.floor((v.m + by) / 12), m: (((v.m + by) % 12) + 12) % 12 }));\r
\r
  const book = async () => {\r
    if (!picked || !time || status === 'sending') return;\r
    setStatus('sending');\r
    try {\r
      const booking = { service: services[service]!, date: picked, time };\r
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
  const s = services[service]!;\r
\r
  return (\r
    <section\r
      data-booking-widget=""\r
      className={\`[container-type:inline-size] bg-[var(--bk-bg)] text-[color:var(--bk-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bk-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-bk-inner="" className="grid gap-[clamp(36px,5cqi,64px)] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <div className="flex flex-col items-start gap-[16px] min-w-[0]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--bk-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[11em] m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[28em] m-0 text-[color:var(--bk-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
\r
          <div className="flex flex-col gap-[8px] w-full max-w-[460px] mt-[12px]" role="radiogroup" aria-label="Service">\r
            {services.map((sv, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={sv.name}\r
                type="button"\r
                role="radio"\r
                aria-checked={i === service}\r
                data-bk-service=""\r
                className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-[14px] w-full p-[16px_18px] [border:1px_solid_var(--bk-line)] rounded-[16px] bg-transparent text-inherit [font:inherit] text-left cursor-pointer [transition:border-color_0.2s,background_0.2s]"\r
                data-on={i === service || undefined}\r
                disabled={status === 'done'}\r
                onClick={() => setService(i)}\r
              >\r
                <span\r
                  data-bk-radio=""\r
                  className="relative w-[20px] h-[20px] [border:1.5px_solid_var(--bk-faint)] rounded-full [transition:border-color_0.2s]"\r
                  aria-hidden="true"\r
                />\r
                <span className="[font-size:16px] font-medium">{sv.name}</span>\r
                <span className="text-[color:var(--bk-muted)] [font-size:14px] whitespace-nowrap">{[sv.duration, sv.price].filter(Boolean).join(' · ')}</span>\r
              </button>\r
            ))}\r
          </div>\r
          {note && <p className="m-[0_0_0_4px] text-[color:var(--bk-muted)] [font-size:13px]">{note}</p>}\r
        </div>\r
\r
        <div className="flex flex-col gap-[16px] min-w-[0] p-[clamp(20px,3.4cqi,32px)] [border:1px_solid_var(--bk-line)] rounded-[28px] bg-[var(--bk-card)]">\r
          {status === 'done' && picked && time ? (\r
            <div data-bk-done="" className="flex flex-col items-center gap-[14px] p-[24px_4px] text-center [animation:booking-widget-fade_0.45s]" role="status">\r
              <svg\r
                data-bk-done-icon=""\r
                className="w-[64px] h-[64px] fill-none [stroke:var(--bk-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"\r
                viewBox="0 0 52 52"\r
                aria-hidden="true"\r
              >\r
                <circle cx="26" cy="26" r="24" />\r
                <path d="M15 27l7 7 15-15" />\r
              </svg>\r
              <p className="m-0 [font-size:26px] font-semibold tracking-[-0.02em]">You're booked.</p>\r
              <dl className="flex flex-col w-full max-w-[380px] m-[4px_0_0] text-left">\r
                <div data-bk-summary-row="" className="flex justify-between gap-[16px] p-[12px_0] [border-top:1px_solid_var(--bk-line)] [font-size:15px]">\r
                  <dt>Service</dt>\r
                  <dd>{s.name}</dd>\r
                </div>\r
                <div data-bk-summary-row="" className="flex justify-between gap-[16px] p-[12px_0] [border-top:1px_solid_var(--bk-line)] [font-size:15px]">\r
                  <dt>When</dt>\r
                  <dd>\r
                    {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })} at {time}\r
                  </dd>\r
                </div>\r
                {s.duration && (\r
                  <div data-bk-summary-row="" className="flex justify-between gap-[16px] p-[12px_0] [border-top:1px_solid_var(--bk-line)] [font-size:15px]">\r
                    <dt>Length</dt>\r
                    <dd>{s.duration}</dd>\r
                  </div>\r
                )}\r
              </dl>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-bk-ghost=""\r
                className="mt-[6px] p-[12px_20px] [border:1px_solid_var(--bk-line)] rounded-full bg-transparent text-inherit cursor-pointer"\r
                onClick={reset}\r
              >\r
                Book another time\r
              </button>\r
            </div>\r
          ) : (\r
            <>\r
              <div className="flex items-center justify-between gap-[12px]">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-bk-arrow=""\r
                  className="grid place-items-center w-[38px] h-[38px] [border:1px_solid_var(--bk-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s,opacity_0.2s]"\r
                  aria-label="Previous month"\r
                  disabled={!canBack}\r
                  onClick={() => move(-1)}\r
                >\r
                  ←\r
                </button>\r
                <p className="m-0 [font-size:18px] font-semibold tracking-[-0.01em]" aria-live="polite">\r
                  {monthLabel}\r
                </p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-bk-arrow=""\r
                  className="grid place-items-center w-[38px] h-[38px] [border:1px_solid_var(--bk-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s,opacity_0.2s]"\r
                  aria-label="Next month"\r
                  disabled={!canNext}\r
                  onClick={() => move(1)}\r
                >\r
                  →\r
                </button>\r
              </div>\r
\r
              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="grid grid-cols-[repeat(7,minmax(0,1fr))] text-[color:var(--bk-muted)] font-mono [font-size:11px] text-center" aria-hidden="true">\r
                {weekdays.map((w, i) => (\r
                  <span key={i}>{w}</span>\r
                ))}\r
              </div>\r
              <div\r
                data-bk-days=""\r
                className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-[4px] [animation:booking-widget-fade_0.35s]"\r
                key={\`\${view.y}-\${view.m}\`}\r
              >\r
                {cells.map((c, i) =>\r
                  c && c.inMonth ? (\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      key={c.key}\r
                      type="button"\r
                      data-bk-day=""\r
                      className="relative aspect-[1] [max-height:48px] border-0 rounded-[12px] bg-transparent text-inherit cursor-pointer [transition:background_0.2s,color_0.2s,transform_0.2s]"\r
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
                    <span key={i} className="aspect-[1] [max-height:48px]" />\r
                  ),\r
                )}\r
              </div>\r
\r
              <div className="min-h-[112px] pt-[16px] [border-top:1px_solid_var(--bk-line)]" key={day ?? 'none'}>\r
                {picked ? (\r
                  <>\r
                    <p className="m-[0_0_12px] text-[color:var(--bk-muted)] [font-size:14px]">\r
                      {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })}\r
                    </p>\r
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-[8px]">\r
                      {times.map((t, i) => {\r
                        const taken = isTaken(picked, t);\r
                        return (\r
                          <button\r
                            key={t}\r
                            type="button"\r
                            data-bk-slot=""\r
                            className="p-[10px_8px] [border:1px_solid_var(--bk-line)] rounded-[12px] bg-transparent text-inherit whitespace-nowrap cursor-pointer [transition:border-color_0.2s,background_0.2s,color_0.2s]"\r
                            style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--bk-i': i } as CSSProperties}\r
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
                  <p className="m-0 pt-[28px] text-[color:var(--bk-muted)] [font-size:14px] text-center">Pick a day to see free times.</p>\r
                )}\r
              </div>\r
\r
              <div className="flex flex-wrap items-center justify-between gap-[14px] pt-[16px] [border-top:1px_solid_var(--bk-line)]">\r
                <p data-bk-pick="" className="flex flex-col gap-[2px] min-w-[0] m-0 text-[color:var(--bk-muted)] [font-size:14px]" aria-live="polite">\r
                  {status === 'error' ? (\r
                    <span className="text-[color:var(--bk-bad)]">That didn't go through. Please try again.</span>\r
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
                  data-bk-book=""\r
                  className="p-[14px_22px] border-0 rounded-full bg-[var(--bk-accent)] text-[var(--cg-ink,#121210)] cursor-pointer [transition:transform_0.2s,opacity_0.2s]"\r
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