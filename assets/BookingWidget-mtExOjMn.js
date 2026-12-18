var e=`import { useRef, useEffect, useMemo, useState, type CSSProperties } from 'react';\r
import './BookingWidget.css';\r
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
 * Dark or light theme. Zero dependencies.\r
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
  mode?: 'arc' | 'ring';\r
  secondary?: string;\r
  ticks?: number;\r
  speed?: number;\r
  intensity?: number;\r
  response?: number;\r
  glow?: number;\r
  grain?: number;\r
  className?: string;\r
}\r
\r
const iso = (d: Date) =>\r
  \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;\r
const demoTaken = (d: Date, t: string) => {\r
  let h = d.getDate() * 31 + d.getMonth() * 7;\r
  for (const c of t) h = (h * 33 + c.charCodeAt(0)) % 9973;\r
  return h % 3 === 0;\r
};\r
\r
export default function BookingWidget({\r
  eyebrow = 'Book online',\r
  title = 'Book a visit.',\r
  text = 'Select a service, date and time.',\r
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
  accent = '#65dac5',\r
  mode = 'arc',\r
  secondary = '#ffb37a',\r
  ticks = 72,\r
  speed = 1,\r
  intensity = 1,\r
  response = 1,\r
  glow = 0.6,\r
  grain = 0.25,\r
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
  const move = (by: number) =>\r
    setView((v) => ({ y: v.y + Math.floor((v.m + by) / 12), m: (((v.m + by) % 12) + 12) % 12 }));\r
\r
  const pending = useRef(0);\r
  useEffect(() => () => window.clearTimeout(pending.current), []);\r
  const book = async () => {\r
    if (!picked || !time || isTaken(picked, time) || status === 'sending') return;\r
    setStatus('sending');\r
    try {\r
      const booking = { service: services[service]!, date: picked, time };\r
      if (onBook) await onBook(booking);\r
      else await new Promise((r) => (pending.current = window.setTimeout(r, 900)));\r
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
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const preview = picked ?? cells.find((c) => c?.open && c.inMonth && times.some((t) => !isTaken(c.d, t)))?.d;\r
  const available = times.map((t) => !!preview && !isTaken(preview, t));\r
  const previewLabel = preview ? fmt(preview, { weekday: 'short', month: 'short', day: 'numeric' }) : 'Choose a date';\r
  const flags = available.map(Number).join('');\r
  const [focusSlot, setFocusSlot] = useState(-1);\r
  const selected = time ? times.indexOf(time) : -1;\r
  const active =\r
    focusSlot >= 0 && available[focusSlot] ? focusSlot : selected >= 0 ? selected : available.indexOf(true);\r
  const count = times.length;\r
  const sweep = mode === 'ring' ? Math.PI * 2 : Math.PI * 1.5;\r
  const stepAngle = sweep / Math.max(1, count);\r
  const start = -Math.PI / 2 - sweep / 2;\r
  const labels = JSON.stringify(times);\r
  const needle = useRef({ angle: 0, v: 0 });\r
  const locked = status === 'sending' || status === 'done';\r
  const locate = (e: React.MouseEvent<HTMLCanvasElement>) => {\r
    const box = e.currentTarget.getBoundingClientRect();\r
    const dx = (e.clientX - box.left) / box.width - 0.5,\r
      dy = (e.clientY - box.top) / box.height - 0.5;\r
    if (Math.hypot(dx, dy) > 0.47 || Math.hypot(dx, dy) < 0.25 || locked) return -1;\r
    const angle = (Math.atan2(dy, dx) - start + Math.PI * 2) % (Math.PI * 2);\r
    const index = Math.floor(angle / stepAngle);\r
    return available[index] ? index : -1;\r
  };\r
\r
  useEffect(() => {\r
    const canvas = canvasRef.current,\r
      ctx = canvas?.getContext('2d');\r
    if (!canvas || !ctx) return;\r
    const motion = matchMedia('(prefers-reduced-motion: reduce)');\r
    let visible = false,\r
      frame = 0,\r
      last = 0,\r
      clock = 0,\r
      x = 0,\r
      y = 0,\r
      px = 0,\r
      py = 0;\r
    const host = canvas.parentElement!;\r
    const noise = document.createElement('canvas');\r
    noise.width = noise.height = 128;\r
    const nc = noise.getContext('2d')!;\r
    for (let j = 0; j < 6000; j++) {\r
      nc.fillStyle = j % 2 ? 'white' : 'black';\r
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);\r
    }\r
    const pattern = ctx.createPattern(noise, 'repeat');\r
    const paint = (now: number) => {\r
      frame = 0;\r
      if (!visible) return;\r
      const still = motion.matches,\r
        dt = Math.min(2, (now - last) * 0.06);\r
      last = now;\r
      const w = canvas.clientWidth,\r
        h = canvas.clientHeight,\r
        d = Math.min(2, devicePixelRatio);\r
      if (w && h) {\r
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {\r
          canvas.width = Math.round(w * d);\r
          canvas.height = Math.round(h * d);\r
        }\r
        ctx.setTransform(d, 0, 0, d, 0, 0);\r
        ctx.clearRect(0, 0, w, h);\r
        ctx.save();\r
        clock = still ? 0 : clock + dt * 0.016 * speed;\r
        x = still ? 0 : x + (px - x) * 0.09 * dt;\r
        y = still ? 0 : y + (py - y) * 0.09 * dt;\r
        const tint = getComputedStyle(canvas).color;\r
\r
        const r = w * 0.405;\r
        ctx.translate(w / 2, h / 2);\r
        const dark = theme === 'dark';\r
        const ink = dark ? '#e0fff9' : '#123733';\r
        const disk = ctx.createRadialGradient(-r * 0.35, -r * 0.52, 0, 0, 0, r * 1.18);\r
        disk.addColorStop(0, '#244a4d');\r
        disk.addColorStop(0.76, '#0a2024');\r
        disk.addColorStop(0.9, '#112e33');\r
        disk.addColorStop(1, '#071619');\r
        ctx.beginPath();\r
        ctx.arc(0, 0, r * 1.15, 0, 7);\r
        ctx.fillStyle = disk;\r
        ctx.shadowColor = decoration === 'none' ? 'transparent' : tint;\r
        ctx.shadowBlur = glow * 36;\r
        ctx.fill();\r
        ctx.shadowBlur = 0;\r
        ctx.strokeStyle = ink;\r
        ctx.globalAlpha = 0.22;\r
        ctx.stroke();\r
        ctx.globalAlpha = 1;\r
        function arc(radius: number, a: number, b: number, color: string, width: number) {\r
          if (!ctx) return;\r
          ctx.beginPath();\r
          ctx.arc(0, 0, r * radius, a, b);\r
          ctx.strokeStyle = color;\r
          ctx.lineWidth = width;\r
          ctx.stroke();\r
        }\r
        arc(0.66, 0, 7, '#ffffff25', 1);\r
        for (let j = 0; j < Math.min(300, ticks); j++) {\r
          ctx.save();\r
          ctx.rotate((j * 2 * Math.PI) / ticks);\r
          ctx.fillStyle = j % 6 ? '#ffffff60' : 'white';\r
          ctx.fillRect(-0.7, r * 1.02, 1.4, r * (j % 6 ? 0.028 : 0.068));\r
          ctx.restore();\r
        }\r
        const target = start + (active + 0.5) * stepAngle;\r
        const spring = needle.current;\r
        const delta = Math.atan2(Math.sin(target - spring.angle), Math.cos(target - spring.angle));\r
        const k = Math.min(1.5, dt * speed);\r
        spring.v = (spring.v + delta * 0.095 * k) * Math.pow(0.64, k);\r
        spring.angle = still ? target : spring.angle + spring.v * k;\r
        for (let j = 0; j < count; j++) {\r
          const a = start + j * stepAngle;\r
          const color = flags[j] === '0' ? '#ffffff20' : j === active ? secondary : tint;\r
          const lift = j === active ? 0.04 + 0.018 * intensity * Math.sin(clock * 3) : 0;\r
          ctx.globalAlpha = j === active ? 1 : 0.82;\r
          arc(0.83 + lift, a + stepAngle * 0.035, a + stepAngle * 0.965, color, r * 0.19);\r
        }\r
        ctx.globalAlpha = 1;\r
        if (active >= 0) {\r
          ctx.rotate(spring.angle);\r
          ctx.beginPath();\r
          ctx.moveTo(r * 0.72, 0);\r
          ctx.lineTo(r * 0.61, -r * 0.045);\r
          ctx.lineTo(r * 0.61, r * 0.045);\r
          ctx.fillStyle = secondary;\r
          ctx.fill();\r
          ctx.rotate(-spring.angle);\r
        }\r
        ctx.translate(x * response * 7, y * response * 7);\r
        ctx.fillStyle = '#eafffb';\r
        ctx.textAlign = 'center';\r
        ctx.textBaseline = 'middle';\r
        const label = JSON.parse(labels)[active] ?? 'No slots';\r
        ctx.font = '600 ' + r * 0.215 + 'px system-ui';\r
        ctx.fillText(label, 0, 0, r * 1.1);\r
        ctx.font = '500 ' + Math.max(10, r * 0.078) + 'px monospace';\r
        ctx.fillStyle = tint;\r
        ctx.fillText(\r
          status === 'done' ? 'CONFIRMED' : selected === active && active >= 0 ? 'SELECTED' : 'AVAILABILITY',\r
          0,\r
          -r * 0.26,\r
        );\r
        ctx.fillStyle = '#c3d9d9';\r
        ctx.fillText(previewLabel, 0, r * 0.26, r * 0.94);\r
\r
        ctx.restore();\r
        if (pattern && grain) {\r
          ctx.globalAlpha = grain * 0.15;\r
          ctx.fillStyle = pattern;\r
          ctx.fillRect(0, 0, w, h);\r
          ctx.globalAlpha = 1;\r
        }\r
      }\r
      if (!still) wake();\r
    };\r
    function wake() {\r
      if (visible && !frame) frame = requestAnimationFrame(paint);\r
    }\r
    const observer = new IntersectionObserver(([entry]) => {\r
      visible = !!entry?.isIntersecting;\r
      wake();\r
    });\r
    observer.observe(canvas);\r
    const resize = new ResizeObserver(wake);\r
    resize.observe(canvas);\r
    function move(e: PointerEvent) {\r
      const rect = canvas!.getBoundingClientRect();\r
      px = (e.clientX - rect.left) / rect.width - 0.5;\r
      py = (e.clientY - rect.top) / rect.height - 0.5;\r
    }\r
    function leave() {\r
      px = py = 0;\r
    }\r
    host.addEventListener('pointermove', move);\r
    host.addEventListener('pointerleave', leave);\r
    motion.addEventListener('change', wake);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      observer.disconnect();\r
      resize.disconnect();\r
      host.removeEventListener('pointermove', move);\r
      host.removeEventListener('pointerleave', leave);\r
      motion.removeEventListener('change', wake);\r
    };\r
  }, [\r
    theme,\r
    accent,\r
    decoration,\r
    mode,\r
    secondary,\r
    ticks,\r
    speed,\r
    intensity,\r
    response,\r
    glow,\r
    grain,\r
    flags,\r
    active,\r
    count,\r
    start,\r
    stepAngle,\r
    selected,\r
    status,\r
    previewLabel,\r
    labels,\r
  ]);\r
  if (!s) return null;\r
\r
  return (\r
    <section\r
      className={\`booking-widget \${className}\`}\r
      data-theme={theme}\r
      style={\r
        {\r
          fontFamily: 'var(--cg-font-body, system-ui)',\r
          '--cg-decoration': decoration === 'none' ? 'none' : undefined,\r
          '--bk-accent': \`var(--cg-accent, \${accent})\`,\r
        } as CSSProperties\r
      }\r
    >\r
      <div className="booking-widget__inner">\r
        <div className="booking-widget__intro">\r
          {eyebrow && (\r
            <span style={{ fontFamily: 'var(--cg-font-body, system-ui)' }} className="booking-widget__eyebrow">\r
              {eyebrow}\r
            </span>\r
          )}\r
          <h2\r
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, system-ui))' }}\r
            className="booking-widget__title"\r
          >\r
            {title}\r
          </h2>\r
          {text && <p className="booking-widget__text">{text}</p>}\r
\r
          <div className="booking-widget__services" role="radiogroup" aria-label="Service">\r
            {services.map((sv, i) => (\r
              <button\r
                style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                key={sv.name}\r
                type="button"\r
                role="radio"\r
                aria-checked={i === service}\r
                className="booking-widget__service"\r
                data-on={i === service || undefined}\r
                disabled={locked}\r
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
        <figure className="booking-widget__dial">\r
          <canvas\r
            ref={canvasRef}\r
            aria-hidden="true"\r
            onPointerMove={(e) => setFocusSlot(locate(e))}\r
            onPointerLeave={() => setFocusSlot(-1)}\r
            onClick={(e) => {\r
              const j = locate(e);\r
              if (j >= 0 && preview && times[j]) {\r
                setDay(iso(preview));\r
                setTime(times[j]!);\r
                setStatus('idle');\r
                setFocusSlot(-1);\r
              }\r
            }}\r
          />\r
          <figcaption>\r
            {locked\r
              ? previewLabel\r
              : preview\r
                ? previewLabel + ' · ' + available.filter(Boolean).length + ' open · Tap an arc'\r
                : 'Select an available day'}\r
          </figcaption>\r
        </figure>\r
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
              <button\r
                style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                type="button"\r
                className="booking-widget__ghost"\r
                onClick={reset}\r
              >\r
                Book another time\r
              </button>\r
            </div>\r
          ) : (\r
            <>\r
              <div className="booking-widget__month">\r
                <button\r
                  style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                  type="button"\r
                  className="booking-widget__arrow"\r
                  aria-label="Previous month"\r
                  disabled={locked || !canBack}\r
                  onClick={() => move(-1)}\r
                >\r
                  ←\r
                </button>\r
                <p className="booking-widget__month-label" aria-live="polite">\r
                  {monthLabel}\r
                </p>\r
                <button\r
                  style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                  type="button"\r
                  className="booking-widget__arrow"\r
                  aria-label="Next month"\r
                  disabled={locked || !canNext}\r
                  onClick={() => move(1)}\r
                >\r
                  →\r
                </button>\r
              </div>\r
\r
              <div\r
                style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                className="booking-widget__weekdays"\r
                aria-hidden="true"\r
              >\r
                {weekdays.map((w, i) => (\r
                  <span key={i}>{w}</span>\r
                ))}\r
              </div>\r
              <div className="booking-widget__days" key={\`\${view.y}-\${view.m}\`}>\r
                {cells.map((c, i) =>\r
                  c && c.inMonth ? (\r
                    <button\r
                      style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                      key={c.key}\r
                      type="button"\r
                      className="booking-widget__day"\r
                      disabled={locked || !c.open}\r
                      aria-pressed={day === c.key}\r
                      aria-label={fmt(c.d, { weekday: 'long', month: 'long', day: 'numeric' })}\r
                      data-on={day === c.key || undefined}\r
                      data-today={c.isToday || undefined}\r
                      onClick={() => {\r
                        setFocusSlot(-1);\r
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
                            style={{ fontFamily: 'var(--cg-font-body, system-ui)', '--bk-i': i } as CSSProperties}\r
                            disabled={locked || taken}\r
                            onFocus={() => setFocusSlot(i)}\r
                            onBlur={() => setFocusSlot(-1)}\r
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
                <button\r
                  style={{ fontFamily: 'var(--cg-font-body, system-ui)' }}\r
                  type="button"\r
                  className="booking-widget__book"\r
                  disabled={locked || !picked || !time || isTaken(picked, time)}\r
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