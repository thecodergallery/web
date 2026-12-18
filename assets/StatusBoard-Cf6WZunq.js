var e=`import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';\r
import './StatusBoard.css';\r
\r
/**\r
 * StatusBoard — a status page section: an overall banner, one row per service\r
 * with its current status and a daily uptime skyline (the worse a day, the\r
 * lower its bar), and the incident history. Every status is an icon plus\r
 * text, every day is reachable by keyboard, mouse and touch with a detail\r
 * panel. Dates come from props, never the clock. Steel accent, zero\r
 * dependencies besides React.\r
 */\r
\r
const LABELS = {\r
  operational: 'Operational',\r
  degraded: 'Degraded performance',\r
  partial: 'Partial outage',\r
  major: 'Major outage',\r
  maintenance: 'Under maintenance',\r
};\r
const BANNER = {\r
  operational: 'All systems operational',\r
  degraded: 'Some systems are degraded',\r
  partial: 'Partial outage',\r
  major: 'Major outage',\r
  maintenance: 'Maintenance in progress',\r
};\r
const RANK = { operational: 0, maintenance: 1, degraded: 2, partial: 3, major: 4 };\r
const STATUSES = ['operational', 'degraded', 'partial', 'major', 'maintenance'];\r
const isStatus = (s) => typeof s === 'string' && s in RANK;\r
\r
const DAY = 86_400_000;\r
/** Bars drawn on narrow screens; must match the CSS. */\r
const NARROW = 30;\r
\r
function parseDay(s) {\r
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;\r
  if (!m) return null;\r
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));\r
  return Number.isFinite(t) ? t : null;\r
}\r
const dayKey = (t) => new Date(t).toISOString().slice(0, 10);\r
const parseTime = (s) => {\r
  const t = s ? Date.parse(s) : NaN;\r
  return Number.isFinite(t) ? t : null;\r
};\r
\r
function Icon({ status }) {\r
  const p = {\r
    viewBox: '0 0 20 20',\r
    width: 18,\r
    height: 18,\r
    fill: 'none',\r
    stroke: 'currentColor',\r
    strokeWidth: 1.9,\r
    strokeLinecap: 'round',\r
    strokeLinejoin: 'round',\r
    'aria-hidden': true,\r
  };\r
  switch (status) {\r
    case 'operational':\r
      return (\r
        <svg {...p}>\r
          <circle cx="10" cy="10" r="7.5" />\r
          <path d="m6.6 10.2 2.3 2.3 4.6-4.8" />\r
        </svg>\r
      );\r
    case 'degraded':\r
      return (\r
        <svg {...p}>\r
          <circle cx="10" cy="10" r="7.5" />\r
          <path d="M6 11.5c1.3-2.4 2.7-2.4 4 0s2.7 2.4 4 0" />\r
        </svg>\r
      );\r
    case 'partial':\r
      return (\r
        <svg {...p}>\r
          <path d="M10 2.8 18 16.5H2z" />\r
          <path d="M10 8v3.6M10 14h0" />\r
        </svg>\r
      );\r
    case 'major':\r
      return (\r
        <svg {...p}>\r
          <path d="M6.9 2.5h6.2l4.4 4.4v6.2l-4.4 4.4H6.9l-4.4-4.4V6.9z" />\r
          <path d="m7.5 7.5 5 5m0-5-5 5" />\r
        </svg>\r
      );\r
    case 'maintenance':\r
      return (\r
        <svg {...p}>\r
          <path d="M12.6 3.2a3.6 3.6 0 0 0-4 4.9L3.4 13.3a1.6 1.6 0 0 0 2.3 2.3l5.2-5.2a3.6 3.6 0 0 0 4.9-4l-2.2 2.1-2-.5-.5-2z" />\r
        </svg>\r
      );\r
    default:\r
      return (\r
        <svg {...p}>\r
          <circle cx="10" cy="10" r="7.5" strokeDasharray="2.5 2.5" />\r
        </svg>\r
      );\r
  }\r
}\r
\r
/* ------- Sample data: fictional services and incidents, not real ones ------- */\r
const SAMPLE_END = '2026-12-16';\r
const SAMPLE_INCIDENTS = [\r
  {\r
    id: 'i5',\r
    title: 'Delayed webhook deliveries',\r
    impact: 'degraded',\r
    start: '2026-12-16T08:12:00Z',\r
    services: ['webhooks'],\r
    state: 'Monitoring',\r
    summary: 'A backlog in one queue delays deliveries by up to four minutes. A fix is rolling out.',\r
  },\r
  {\r
    id: 'i4',\r
    title: 'Elevated API error rates',\r
    impact: 'partial',\r
    start: '2026-12-02T14:05:00Z',\r
    end: '2026-12-02T15:47:00Z',\r
    services: ['api', 'dashboard'],\r
    state: 'Resolved',\r
    summary: 'A bad configuration push made about 8% of requests fail. It was rolled back.',\r
  },\r
  {\r
    id: 'i3',\r
    title: 'Planned database upgrade',\r
    impact: 'maintenance',\r
    start: '2026-11-23T02:00:00Z',\r
    end: '2026-11-23T04:00:00Z',\r
    services: ['database'],\r
    state: 'Completed',\r
  },\r
  {\r
    id: 'i2',\r
    title: 'Edge network outage in one region',\r
    impact: 'major',\r
    start: '2026-11-07T19:20:00Z',\r
    end: '2026-11-07T20:02:00Z',\r
    services: ['cdn'],\r
    state: 'Resolved',\r
    summary: 'An upstream provider lost power. Traffic was moved to other regions.',\r
  },\r
  {\r
    id: 'i1',\r
    title: 'Slow dashboard loads',\r
    impact: 'degraded',\r
    start: '2026-10-14T10:30:00Z',\r
    end: '2026-10-14T11:15:00Z',\r
    services: ['dashboard'],\r
    state: 'Resolved',\r
  },\r
];\r
\r
function sampleHistory(id) {\r
  const end = parseDay(SAMPLE_END) ?? 0;\r
  const out = [];\r
  for (let i = 89; i >= 0; i--) out.push({ date: dayKey(end - i * DAY), status: 'operational', uptime: 100 });\r
  for (const inc of SAMPLE_INCIDENTS) {\r
    if (!inc.services?.includes(id)) continue;\r
    const s = parseTime(inc.start) ?? 0;\r
    const day = out.find((d) => d.date === dayKey(s - (s % DAY)));\r
    if (!day) continue;\r
    const minutes = inc.end ? ((parseTime(inc.end) ?? s) - s) / 60_000 : 0;\r
    day.status = inc.impact;\r
    day.uptime =\r
      inc.impact === 'major' || inc.impact === 'partial' ? Math.round((100 - (minutes / 1440) * 100) * 100) / 100 : 100;\r
    day.note = inc.title;\r
  }\r
  return out;\r
}\r
\r
const SAMPLE_SERVICES = [\r
  { id: 'api', name: 'Public API', description: 'REST and GraphQL endpoints' },\r
  { id: 'dashboard', name: 'Dashboard', description: 'The web app' },\r
  { id: 'webhooks', name: 'Webhooks' },\r
  { id: 'database', name: 'Managed database' },\r
  { id: 'cdn', name: 'Edge network (CDN)' },\r
  { id: 'email', name: 'Email delivery' },\r
].map((s) => ({ ...s, history: sampleHistory(s.id) }));\r
\r
/** @param {Record<string, any>} props */\r
export default function StatusBoard({\r
  title = 'System status',\r
  description,\r
  note,\r
  services = SAMPLE_SERVICES,\r
  incidents = SAMPLE_INCIDENTS,\r
  days = 90,\r
  endDate,\r
  locale = 'en-US',\r
  timeZone = 'UTC',\r
  statusLabels,\r
  incidentLimit = 10,\r
  theme = 'dark',\r
  accent = '#A9C1D9',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const uid = useId();\r
  const n = Math.max(1, Math.min(365, Math.round(days) || 90));\r
  const label = (s) => statusLabels?.[s] ?? LABELS[s];\r
  const shownNote = note ?? (services === SAMPLE_SERVICES ? 'Sample data' : '');\r
  const desc = description ?? 'Live health of every service, ' + n + ' days of uptime and what went wrong.';\r
\r
  const fmt = useMemo(() => {\r
    const day = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });\r
    const time = new Intl.DateTimeFormat(locale, {\r
      timeZone,\r
      month: 'short',\r
      day: 'numeric',\r
      year: 'numeric',\r
      hour: '2-digit',\r
      minute: '2-digit',\r
      hourCycle: 'h23',\r
      timeZoneName: 'short',\r
    });\r
    const keyParts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });\r
    const pct = new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 });\r
    return {\r
      day: (key) => {\r
        const t = parseDay(key);\r
        return t === null ? key : day.format(t);\r
      },\r
      time: (iso) => {\r
        const t = parseTime(iso);\r
        return t === null ? iso : time.format(t);\r
      },\r
      /** Calendar day of an instant in the board's time zone. */\r
      key: (t) => {\r
        const parts = keyParts.formatToParts(t);\r
        const get = (type) => parts.find((x) => x.type === type)?.value ?? '';\r
        return get('year') + '-' + get('month') + '-' + get('day');\r
      },\r
      pct: (v) => pct.format(v / 100),\r
    };\r
  }, [locale, timeZone]);\r
\r
  // The last day: from the prop, else the newest date in the data. Never the clock.\r
  const end = useMemo(() => {\r
    const given = parseDay(endDate);\r
    if (given !== null) return given;\r
    let best = null;\r
    for (const s of services)\r
      for (const d of s.history ?? []) {\r
        const t = typeof d === 'string' ? null : parseDay(d.date);\r
        if (t !== null && (best === null || t > best)) best = t;\r
      }\r
    for (const i of incidents) {\r
      const t = parseTime(i.end ?? i.start);\r
      const k = t === null ? null : parseDay(fmt.key(t));\r
      if (k !== null && (best === null || k > best)) best = k;\r
    }\r
    return best;\r
  }, [endDate, services, incidents, fmt]);\r
\r
  const rows = useMemo(\r
    () =>\r
      services.map((s) => {\r
        const hist = s.history ?? [];\r
        const byDate = new Map();\r
        for (const d of hist) if (typeof d !== 'string' && d.date) byDate.set(d.date.slice(0, 10), d);\r
        const cells = [];\r
        for (let i = 0; i < n; i++) {\r
          const date = end === null ? null : dayKey(end - (n - 1 - i) * DAY);\r
          let d = date ? byDate.get(date) : undefined;\r
          if (!d) {\r
            const cand = hist[hist.length - (n - i)];\r
            if (cand !== undefined && (typeof cand === 'string' || !cand.date)) d = cand;\r
          }\r
          const day = d === undefined ? null : typeof d === 'string' ? { status: d } : d;\r
          const uptime =\r
            day && typeof day.uptime === 'number' && Number.isFinite(day.uptime)\r
              ? Math.min(100, Math.max(0, day.uptime))\r
              : null;\r
          cells.push({ date, status: day && isStatus(day.status) ? day.status : null, uptime, note: day?.note ?? '' });\r
        }\r
        const ups = cells.filter((c) => c.uptime !== null).map((c) => c.uptime ?? 0);\r
        const avg = ups.length ? ups.reduce((a, b) => a + b, 0) / ups.length : null;\r
        const last = cells[cells.length - 1]?.status ?? null;\r
        const now = isStatus(s.status) ? s.status : (last ?? 'operational');\r
        return { service: s, cells, avg, now };\r
      }),\r
    [services, n, end],\r
  );\r
\r
  const worst = rows.reduce((w, r) => (w === null || RANK[r.now] > RANK[w] ? r.now : w), null);\r
  const affected = rows.filter((r) => r.now !== 'operational').length;\r
\r
  const list = useMemo(() => {\r
    const sorted = incidents\r
      .map((i, idx) => ({ i, idx, t: parseTime(i.start) ?? -Infinity }))\r
      .sort((a, b) => b.t - a.t || a.idx - b.idx)\r
      .map((x) => x.i);\r
    return sorted.slice(0, Math.max(0, incidentLimit));\r
  }, [incidents, incidentLimit]);\r
  const byDay = useMemo(() => {\r
    const m = new Map();\r
    for (const i of incidents) {\r
      const t = parseTime(i.start);\r
      if (t === null) continue;\r
      const k = fmt.key(t);\r
      m.set(k, [...(m.get(k) ?? []), i]);\r
    }\r
    return m;\r
  }, [incidents, fmt]);\r
  const nameOf = (id) => services.find((s) => s.id === id)?.name ?? id;\r
\r
  // Which day is open: one row at a time. Each row remembers its last day.\r
  const [active, setActive] = useState(null);\r
  const [memory, setMemory] = useState({});\r
  const firstVisible = useRef(0);\r
  const stripRefs = useRef(new Map());\r
  const tipRef = useRef(null);\r
\r
  const dayOf = (row) => Math.min(n - 1, active?.row === row ? active.day : (memory[row] ?? n - 1));\r
  const open = (row, day) => {\r
    const d = Math.max(firstVisible.current, Math.min(n - 1, day));\r
    setMemory((m) => (m[row] === d ? m : { ...m, [row]: d }));\r
    setActive((a) => (a && a.row === row && a.day === d ? a : { row, day: d }));\r
  };\r
  const measure = (strip) => {\r
    const bars = strip.children;\r
    let first = 0;\r
    while (first < bars.length - 1 && bars[first]?.getClientRects().length === 0) first++;\r
    firstVisible.current = first;\r
    return first;\r
  };\r
  const dayAt = (strip, x) => {\r
    const first = firstVisible.current;\r
    const r = strip.getBoundingClientRect();\r
    const f = r.width > 0 ? (x - r.left) / r.width : 1;\r
    return first + Math.min(n - first - 1, Math.max(0, Math.floor(f * (n - first))));\r
  };\r
\r
  // Place the detail panel over its day, kept inside the row.\r
  useLayoutEffect(() => {\r
    const tip = tipRef.current;\r
    const strip = active ? stripRefs.current.get(active.row) : undefined;\r
    const bar = active ? strip?.children[active.day] : undefined;\r
    if (!tip || !strip || !bar) return;\r
    const place = () => {\r
      const w = strip.clientWidth;\r
      const x = bar.offsetLeft + bar.offsetWidth / 2;\r
      const tw = Math.min(tip.offsetWidth, w);\r
      const left = Math.max(0, Math.min(w - tw, x - tw / 2));\r
      tip.style.transform = 'translateX(' + left + 'px)';\r
      tip.style.setProperty('--stb-arrow', x - left + 'px');\r
    };\r
    place();\r
    const ro = new ResizeObserver(place);\r
    ro.observe(strip);\r
    return () => ro.disconnect();\r
  }, [active]);\r
\r
  const onKey = (row, e) => {\r
    const first = measure(e.currentTarget);\r
    const cur = Math.max(first, dayOf(row));\r
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageUp: 7, PageDown: -7 };\r
    let next = null;\r
    if (e.key in step) next = cur + (step[e.key] ?? 0);\r
    else if (e.key === 'Home') next = first;\r
    else if (e.key === 'End') next = n - 1;\r
    else if (e.key === 'Escape' && active?.row === row) {\r
      e.preventDefault();\r
      setActive(null);\r
      return;\r
    }\r
    if (next === null) return;\r
    e.preventDefault();\r
    open(row, next);\r
  };\r
  const onPointer = (row, e) => {\r
    if (e.type === 'pointerdown') {\r
      measure(e.currentTarget);\r
      if (e.pointerType !== 'mouse') e.currentTarget.focus({ preventScroll: true });\r
    } else if (e.pointerType !== 'mouse' && e.buttons === 0) return;\r
    open(row, dayAt(e.currentTarget, e.clientX));\r
  };\r
\r
  const vars = { '--stb-accent-prop': accent };\r
  const titleId = uid + '-t';\r
  const incId = uid + '-inc';\r
  const startKey = end === null ? null : dayKey(end - (n - 1) * DAY);\r
  const narrowKey = end === null ? null : dayKey(end - (Math.min(n, NARROW) - 1) * DAY);\r
  const cellText = (c, i) => {\r
    const when = c.date\r
      ? fmt.day(c.date)\r
      : n - 1 - i === 0\r
        ? 'Last day'\r
        : n - 1 - i + (n - 1 - i === 1 ? ' day ago' : ' days ago');\r
    const what = c.status ? label(c.status) : 'No data';\r
    return when + ': ' + what + (c.uptime !== null ? ', ' + fmt.pct(c.uptime) + ' uptime' : '');\r
  };\r
\r
  return (\r
    <section\r
      className={'cg-stb ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <header className="cg-stb__head">\r
        <div className="cg-stb__kicker">\r
          <span className="cg-stb__eyebrow">Status</span>\r
          {shownNote && <span className="cg-stb__note">{shownNote}</span>}\r
        </div>\r
        <h2 id={titleId} className="cg-stb__title">\r
          {title}\r
        </h2>\r
        {desc && <p className="cg-stb__text">{desc}</p>}\r
      </header>\r
\r
      <div className="cg-stb__banner" data-status={worst ?? undefined}>\r
        <span className="cg-stb__banner-icon">\r
          <Icon status={worst} />\r
        </span>\r
        <p className="cg-stb__banner-text">\r
          <strong>{worst ? BANNER[worst] : 'No services to show'}</strong>\r
          {rows.length > 0 && (\r
            <span>\r
              {affected === 0\r
                ? rows.length + (rows.length === 1 ? ' service' : ' services') + ' running normally'\r
                : affected + ' of ' + rows.length + (rows.length === 1 ? ' service' : ' services') + ' affected'}\r
            </span>\r
          )}\r
        </p>\r
        {end !== null && (\r
          <p className="cg-stb__asof">\r
            Data up to <time dateTime={dayKey(end)}>{fmt.day(dayKey(end))}</time>\r
          </p>\r
        )}\r
      </div>\r
\r
      {rows.length > 0 && (\r
        <>\r
          <div className="cg-stb__axis" aria-hidden="true">\r
            <span className={n > NARROW ? 'cg-stb__axis-wide' : undefined}>\r
              {startKey ? fmt.day(startKey) : n + ' days ago'}\r
            </span>\r
            {n > NARROW && (\r
              <span className="cg-stb__axis-narrow">{narrowKey ? fmt.day(narrowKey) : NARROW + ' days ago'}</span>\r
            )}\r
            <span className="cg-stb__axis-line" />\r
            <span>{end !== null ? fmt.day(dayKey(end)) : 'Latest'}</span>\r
          </div>\r
          <ul className="cg-stb__services" aria-label="Services">\r
            {rows.map((r, ri) => {\r
              const sel = dayOf(ri);\r
              const shown = active?.row === ri;\r
              const cell = r.cells[sel];\r
              const dayIncidents = cell?.date\r
                ? (byDay.get(cell.date) ?? []).filter((i) => !i.services || i.services.includes(r.service.id))\r
                : [];\r
              return (\r
                <li key={r.service.id + '-' + ri} className="cg-stb__row">\r
                  <div className="cg-stb__row-head">\r
                    <h3 className="cg-stb__name">{r.service.name}</h3>\r
                    <span className="cg-stb__pill" data-status={r.now}>\r
                      <Icon status={r.now} />\r
                      {label(r.now)}\r
                    </span>\r
                    <span className="cg-stb__uptime">\r
                      {r.avg === null ? 'No uptime data' : fmt.pct(r.avg) + ' uptime, ' + n + ' days'}\r
                    </span>\r
                  </div>\r
                  {r.service.description && <p className="cg-stb__desc">{r.service.description}</p>}\r
                  <div className="cg-stb__strip-wrap">\r
                    <div\r
                      ref={(el) => {\r
                        if (el) stripRefs.current.set(ri, el);\r
                        else stripRefs.current.delete(ri);\r
                      }}\r
                      className="cg-stb__strip"\r
                      tabIndex={0}\r
                      role="slider"\r
                      aria-label={r.service.name + ', daily status'}\r
                      aria-valuemin={1}\r
                      aria-valuemax={n}\r
                      aria-valuenow={sel + 1}\r
                      aria-valuetext={\r
                        cell\r
                          ? cellText(cell, sel) +\r
                            (dayIncidents.length\r
                              ? ', ' + dayIncidents.length + (dayIncidents.length === 1 ? ' incident' : ' incidents')\r
                              : '')\r
                          : undefined\r
                      }\r
                      aria-describedby={uid + '-help'}\r
                      onKeyDown={(e) => onKey(ri, e)}\r
                      onFocus={(e) => {\r
                        measure(e.currentTarget);\r
                        open(ri, sel);\r
                      }}\r
                      onBlur={() => setActive((a) => (a?.row === ri ? null : a))}\r
                      onPointerDown={(e) => onPointer(ri, e)}\r
                      onPointerMove={(e) => onPointer(ri, e)}\r
                      onPointerEnter={(e) => measure(e.currentTarget)}\r
                      onPointerLeave={(e) => {\r
                        if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget)\r
                          setActive((a) => (a?.row === ri ? null : a));\r
                      }}\r
                    >\r
                      {r.cells.map((c, i) => (\r
                        <span\r
                          key={i}\r
                          data-status={c.status ?? 'none'}\r
                          data-active={(shown && i === sel) || undefined}\r
                        />\r
                      ))}\r
                    </div>\r
                    {shown && cell && (\r
                      <div ref={tipRef} className="cg-stb__tip" aria-hidden="true">\r
                        <span className="cg-stb__tip-date">\r
                          {cell.date ? fmt.day(cell.date) : cellText(cell, sel).split(':')[0]}\r
                        </span>\r
                        <span className="cg-stb__tip-status" data-status={cell.status ?? 'none'}>\r
                          <Icon status={cell.status} />\r
                          {cell.status ? label(cell.status) : 'No data'}\r
                        </span>\r
                        <span className="cg-stb__tip-uptime">\r
                          {cell.uptime !== null ? fmt.pct(cell.uptime) + ' uptime' : 'Uptime not recorded'}\r
                        </span>\r
                        {(cell.note || dayIncidents.length > 0) && (\r
                          <span className="cg-stb__tip-note">\r
                            {dayIncidents.length ? dayIncidents.map((i) => i.title).join(' · ') : cell.note}\r
                          </span>\r
                        )}\r
                      </div>\r
                    )}\r
                  </div>\r
                </li>\r
              );\r
            })}\r
          </ul>\r
          <p id={uid + '-help'} className="cg-stb__help">\r
            Arrow keys move between days. Home and End jump to the first and last day.\r
          </p>\r
          <ul className="cg-stb__legend" aria-label="Legend">\r
            {STATUSES.map((s) => (\r
              <li key={s} data-status={s}>\r
                <span className="cg-stb__legend-bar" data-status={s} aria-hidden="true" />\r
                <Icon status={s} />\r
                {label(s)}\r
              </li>\r
            ))}\r
          </ul>\r
        </>\r
      )}\r
      {rows.length === 0 && <p className="cg-stb__empty">No services have been added yet.</p>}\r
\r
      <div className="cg-stb__incidents">\r
        <h3 id={incId} className="cg-stb__inc-title">\r
          Incident history\r
        </h3>\r
        {list.length === 0 ? (\r
          <p className="cg-stb__empty">{'No incidents in the last ' + n + (n === 1 ? ' day.' : ' days.')}</p>\r
        ) : (\r
          <ol className="cg-stb__inc-list" aria-labelledby={incId}>\r
            {list.map((i) => {\r
              const s = parseTime(i.start);\r
              const e = parseTime(i.end);\r
              const mins = s !== null && e !== null && e >= s ? Math.round((e - s) / 60_000) : null;\r
              const dur =\r
                mins === null\r
                  ? null\r
                  : mins < 60\r
                    ? mins + ' min'\r
                    : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');\r
              const impact = isStatus(i.impact) ? i.impact : 'degraded';\r
              return (\r
                <li key={i.id} className="cg-stb__inc" data-status={impact} data-ongoing={!i.end || undefined}>\r
                  <span className="cg-stb__inc-node" aria-hidden="true">\r
                    <Icon status={impact} />\r
                  </span>\r
                  <div className="cg-stb__inc-body">\r
                    <h4 className="cg-stb__inc-name">{i.title}</h4>\r
                    <p className="cg-stb__inc-meta">\r
                      <span className="cg-stb__pill" data-status={impact}>\r
                        <Icon status={impact} />\r
                        {label(impact)}\r
                      </span>\r
                      <span className="cg-stb__inc-state">{i.state ?? (i.end ? 'Resolved' : 'Ongoing')}</span>\r
                    </p>\r
                    <p className="cg-stb__inc-when">\r
                      <time dateTime={i.start}>{fmt.time(i.start)}</time>\r
                      {i.end ? (\r
                        <>\r
                          {' to '}\r
                          <time dateTime={i.end}>{fmt.time(i.end)}</time>\r
                          {dur && <span className="cg-stb__inc-dur">{' (' + dur + ')'}</span>}\r
                        </>\r
                      ) : (\r
                        <span className="cg-stb__inc-dur"> · ongoing</span>\r
                      )}\r
                    </p>\r
                    {i.services && i.services.length > 0 && (\r
                      <p className="cg-stb__inc-affects">{'Affected: ' + i.services.map(nameOf).join(', ')}</p>\r
                    )}\r
                    {i.summary && <p className="cg-stb__inc-summary">{i.summary}</p>}\r
                  </div>\r
                </li>\r
              );\r
            })}\r
          </ol>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};