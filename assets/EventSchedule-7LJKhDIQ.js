var e=`import { useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';\r
import './EventSchedule.css';\r
\r
export interface ScheduleTrack {\r
  id: string;\r
  name: string;\r
}\r
\r
export interface ScheduleSpeaker {\r
  name: string;\r
  /** Job title or company, shown after the name. */\r
  role?: string;\r
}\r
\r
export interface ScheduleSession {\r
  id: string;\r
  title: string;\r
  /** ISO date-time with an offset, e.g. '2027-06-08T09:30:00Z'. */\r
  start: string;\r
  /** ISO date-time. Without it the session has no length and never clashes. */\r
  end?: string;\r
  /** Id of one of the tracks. */\r
  track?: string;\r
  room?: string;\r
  speakers?: ScheduleSpeaker[];\r
  description?: string;\r
  /** 'break' rows (coffee, lunch) can't be starred and hide while a filter is on. */\r
  kind?: 'session' | 'break';\r
}\r
\r
export interface ScheduleDay {\r
  /** 'YYYY-MM-DD' in the schedule's time zone. */\r
  date: string;\r
  /** Short name under the date, e.g. 'Workshops'. */\r
  label?: string;\r
}\r
\r
/**\r
 * EventSchedule — a conference agenda section: ticket-stub day tabs, track\r
 * filters, time slots with parallel sessions, and a star on every session\r
 * that punches its ticket and adds it to "My schedule". Starred sessions\r
 * that overlap say so. Times come from props and are printed with a fixed\r
 * time zone and locale; the "now" line only appears when you pass \`now\`.\r
 * Ultramarine accent, zero dependencies besides React.\r
 */\r
export interface EventScheduleProps {\r
  title?: string;\r
  /** Small label above the title. Defaults to the sample event's name, or 'Schedule'. Empty hides it. */\r
  eyebrow?: string;\r
  description?: string;\r
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample sessions. */\r
  note?: string;\r
  sessions?: ScheduleSession[];\r
  /** Track names and order. Tracks used by sessions but not listed here are added by id. */\r
  tracks?: ScheduleTrack[];\r
  /** Days to show as tabs, in order. Defaults to the days that have sessions. */\r
  days?: ScheduleDay[];\r
  /** Time zone used to print times and split sessions into days. */\r
  timeZone?: string;\r
  /** Fixed locale for dates and times, so server and client print the same text. */\r
  locale?: string;\r
  /** ISO date-time treated as "now": draws the now line and marks sessions on now. Never read from the clock. */\r
  now?: string;\r
  /** Starred session ids (controlled). */\r
  starred?: string[];\r
  /** Starred session ids at first render (uncontrolled). */\r
  defaultStarred?: string[];\r
  /** Called with the new list of starred ids and the change. */\r
  onStarChange?: (starred: string[], change: { id: string; starred: boolean }) => void;\r
  /** 'YYYY-MM-DD' of the tab to open first. Defaults to the day of \`now\`, else the first day. */\r
  defaultDay?: string;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
const TONES = 6;\r
const MIN = 60_000;\r
\r
const parseTime = (s: string | undefined) => {\r
  const t = s ? Date.parse(s) : NaN;\r
  return Number.isFinite(t) ? t : null;\r
};\r
function parseDay(s: string | undefined): number | null {\r
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;\r
  if (!m) return null;\r
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));\r
  return Number.isFinite(t) ? t : null;\r
}\r
function zone(tz: string) {\r
  try {\r
    new Intl.DateTimeFormat('en-US', { timeZone: tz });\r
    return tz;\r
  } catch {\r
    return 'UTC';\r
  }\r
}\r
function lang(l: string) {\r
  try {\r
    new Intl.DateTimeFormat(l);\r
    return l;\r
  } catch {\r
    return 'en-GB';\r
  }\r
}\r
const duration = (mins: number) => (mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : ''));\r
\r
/** A small shape per track, so tracks never rely on colour alone. */\r
function Glyph({ tone }: { tone: number }) {\r
  const p = { viewBox: '0 0 12 12', width: 12, height: 12, 'aria-hidden': true, className: 'cg-evs__glyph' } as const;\r
  switch (tone % TONES) {\r
    case 0:\r
      return (\r
        <svg {...p}>\r
          <circle cx="6" cy="6" r="4.5" fill="currentColor" />\r
        </svg>\r
      );\r
    case 1:\r
      return (\r
        <svg {...p}>\r
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" />\r
        </svg>\r
      );\r
    case 2:\r
      return (\r
        <svg {...p}>\r
          <path d="M6 1 11 6 6 11 1 6z" fill="currentColor" />\r
        </svg>\r
      );\r
    case 3:\r
      return (\r
        <svg {...p}>\r
          <path d="M6 1.5 11 10.5H1z" fill="currentColor" />\r
        </svg>\r
      );\r
    case 4:\r
      return (\r
        <svg {...p}>\r
          <circle cx="6" cy="6" r="3.8" fill="none" stroke="currentColor" strokeWidth="2" />\r
        </svg>\r
      );\r
    default:\r
      return (\r
        <svg {...p}>\r
          <path d="M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z" fill="currentColor" />\r
        </svg>\r
      );\r
  }\r
}\r
\r
function Star() {\r
  return (\r
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="cg-evs__star">\r
      <path d="m12 3.2 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" strokeLinejoin="round" />\r
    </svg>\r
  );\r
}\r
\r
/* ---------- Sample data: an invented event, invented people, not a real programme ---------- */\r
const SAMPLE_TRACKS: ScheduleTrack[] = [\r
  { id: 'main', name: 'Main stage' },\r
  { id: 'build', name: 'Build' },\r
  { id: 'design', name: 'Design' },\r
  { id: 'lab', name: 'Hands-on lab' },\r
];\r
const SAMPLE_DAYS: ScheduleDay[] = [\r
  { date: '2027-06-08', label: 'Talks' },\r
  { date: '2027-06-09', label: 'Talks' },\r
  { date: '2027-06-10', label: 'Workshops' },\r
];\r
const at = (d: string, h: string) => d + 'T' + h + ':00Z';\r
const D1 = '2027-06-08';\r
const D2 = '2027-06-09';\r
const D3 = '2027-06-10';\r
const SAMPLE_SESSIONS: ScheduleSession[] = [\r
  { id: 'd1-doors', title: 'Doors open and coffee', start: at(D1, '08:30'), end: at(D1, '09:15'), room: 'Foyer', kind: 'break' },\r
  { id: 'd1-key', title: 'Opening keynote: the next ten years of the web platform', start: at(D1, '09:15'), end: at(D1, '10:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }], description: 'Where browsers, tooling and teams are heading, and what to learn first.' },\r
  { id: 'd1-rsc', title: 'Server components without the mystery', start: at(D1, '10:15'), end: at(D1, '11:00'), track: 'build', room: 'Room 2', speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }] },\r
  { id: 'd1-type', title: 'Type that holds a page together', start: at(D1, '10:15'), end: at(D1, '11:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }] },\r
  { id: 'd1-lab-a11y', title: 'Lab: test a form with a screen reader', start: at(D1, '10:15'), end: at(D1, '11:45'), track: 'lab', room: 'Lab', speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }] },\r
  { id: 'd1-perf', title: 'Fast by default: budgets that teams keep', start: at(D1, '11:15'), end: at(D1, '12:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Priya Raman', role: 'Sample speaker' }] },\r
  { id: 'd1-motion', title: 'Motion with manners', start: at(D1, '11:15'), end: at(D1, '12:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Leo Martins', role: 'Sample speaker' }], description: 'Animation that helps, and how to switch it off for people who need it off.' },\r
  { id: 'd1-lunch', title: 'Lunch', start: at(D1, '12:00'), end: at(D1, '13:00'), room: 'Terrace', kind: 'break' },\r
  { id: 'd1-edge', title: 'Edge functions in practice', start: at(D1, '13:00'), end: at(D1, '13:45'), track: 'build', room: 'Room 2', speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }] },\r
  { id: 'd1-panel', title: 'Panel: shipping design systems in small teams', start: at(D1, '13:00'), end: at(D1, '14:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }, { name: 'Tomás Rey', role: 'Sample speaker' }, { name: 'Mira Kovač', role: 'Sample speaker' }] },\r
  { id: 'd1-close', title: 'Lightning talks', start: at(D1, '14:15'), end: at(D1, '15:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Open call', role: 'Five-minute talks' }] },\r
  { id: 'd2-key', title: 'Morning keynote: building for slow networks', start: at(D2, '09:15'), end: at(D2, '10:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Yusuf Demir', role: 'Sample speaker' }] },\r
  { id: 'd2-css', title: 'Modern CSS: container queries in real layouts', start: at(D2, '10:15'), end: at(D2, '11:00'), track: 'build', room: 'Room 2', speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }] },\r
  { id: 'd2-research', title: 'Research on a shoestring', start: at(D2, '10:15'), end: at(D2, '11:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Jonas Feld', role: 'Sample speaker' }] },\r
  { id: 'd2-break', title: 'Coffee break', start: at(D2, '11:00'), end: at(D2, '11:30'), room: 'Foyer', kind: 'break' },\r
  { id: 'd2-ai', title: 'Pairing with AI without losing the plot', start: at(D2, '11:30'), end: at(D2, '12:15'), track: 'main', room: 'Hall A', speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }] },\r
  { id: 'd2-lab', title: 'Lab: build an accessible date picker', start: at(D2, '11:30'), end: at(D2, '13:00'), track: 'lab', room: 'Lab', speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }] },\r
  { id: 'd2-close', title: 'Closing talk and thanks', start: at(D2, '15:00'), end: at(D2, '15:45'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }] },\r
  { id: 'd3-ws1', title: 'Workshop: design tokens from scratch', start: at(D3, '09:30'), end: at(D3, '12:30'), track: 'lab', room: 'Studio 1', speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }] },\r
  { id: 'd3-ws2', title: 'Workshop: testing React apps the useful way', start: at(D3, '09:30'), end: at(D3, '12:30'), track: 'lab', room: 'Studio 2', speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }] },\r
];\r
\r
const NO_TRACKS: ScheduleTrack[] = [];\r
\r
interface Item {\r
  s: ScheduleSession;\r
  t0: number;\r
  t1: number | null;\r
  day: string;\r
  tone: number;\r
  track: string;\r
  isBreak: boolean;\r
}\r
\r
export default function EventSchedule({\r
  title = 'Programme',\r
  eyebrow,\r
  description,\r
  note,\r
  sessions = SAMPLE_SESSIONS,\r
  tracks,\r
  days,\r
  timeZone = 'UTC',\r
  locale = 'en-GB',\r
  now,\r
  starred,\r
  defaultStarred,\r
  onStarChange,\r
  defaultDay,\r
  height,\r
  theme = 'dark',\r
  accent = '#7C86FF',\r
  decoration = 'default',\r
  className = '',\r
}: EventScheduleProps) {\r
  const uid = useId();\r
  const sample = sessions === SAMPLE_SESSIONS;\r
  const shownNote = note ?? (sample ? 'Sample data' : '');\r
  const kicker = eyebrow ?? (sample ? 'Northlight Dev Summit' : 'Schedule');\r
  const desc = description ?? (sample ? 'Three days of talks and workshops. Names, talks and times are invented for this demo.' : '');\r
  const trackDefs = tracks ?? (sample ? SAMPLE_TRACKS : NO_TRACKS);\r
  const dayDefs = days ?? (sample ? SAMPLE_DAYS : undefined);\r
\r
  const fmt = useMemo(() => {\r
    const tz = zone(timeZone);\r
    const loc = lang(locale);\r
    const time = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit' });\r
    const keyParts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' });\r
    const wd = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'short' });\r
    const dn = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', day: 'numeric' });\r
    const mo = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', month: 'short' });\r
    const long = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });\r
    const one = (f: Intl.DateTimeFormat, key: string) => {\r
      const t = parseDay(key);\r
      return t === null ? key : f.format(t);\r
    };\r
    return {\r
      time: (t: number) => time.format(t),\r
      key: (t: number) => {\r
        const parts = keyParts.formatToParts(t);\r
        const get = (type: string) => parts.find((x) => x.type === type)?.value ?? '';\r
        return get('year') + '-' + get('month') + '-' + get('day');\r
      },\r
      weekday: (key: string) => one(wd, key),\r
      dayNum: (key: string) => one(dn, key),\r
      month: (key: string) => one(mo, key),\r
      long: (key: string) => one(long, key),\r
    };\r
  }, [locale, timeZone]);\r
\r
  // Tracks: listed ones first, then any id a session uses that isn't listed.\r
  const trackList = useMemo(() => {\r
    const list: ScheduleTrack[] = trackDefs.filter((t, i, a) => a.findIndex((x) => x.id === t.id) === i);\r
    for (const s of sessions) if (s.track && !list.some((t) => t.id === s.track)) list.push({ id: s.track, name: s.track });\r
    return list;\r
  }, [trackDefs, sessions]);\r
\r
  const items = useMemo(() => {\r
    const out: Item[] = [];\r
    sessions.forEach((s) => {\r
      const t0 = parseTime(s.start);\r
      if (t0 === null) return;\r
      const e = parseTime(s.end);\r
      const ti = s.track ? trackList.findIndex((t) => t.id === s.track) : -1;\r
      out.push({ s, t0, t1: e !== null && e > t0 ? e : null, day: fmt.key(t0), tone: Math.max(0, ti) % TONES, track: ti >= 0 ? (trackList[ti]?.name ?? '') : '', isBreak: s.kind === 'break' });\r
    });\r
    return out.sort((a, b) => a.t0 - b.t0 || (a.isBreak ? 1 : 0) - (b.isBreak ? 1 : 0));\r
  }, [sessions, trackList, fmt]);\r
\r
  const dayList = useMemo<ScheduleDay[]>(() => {\r
    if (dayDefs) return dayDefs.filter((d, i, a) => parseDay(d.date) !== null && a.findIndex((x) => x.date === d.date) === i);\r
    return [...new Set(items.map((i) => i.day))].sort().map((date) => ({ date }));\r
  }, [dayDefs, items]);\r
\r
  const nowT = parseTime(now);\r
  const nowDay = nowT === null ? null : fmt.key(nowT);\r
  const firstDay = dayList.find((d) => d.date === defaultDay)?.date ?? dayList.find((d) => d.date === nowDay)?.date ?? dayList[0]?.date ?? '';\r
  const [picked, setPicked] = useState<string | null>(null);\r
  const active = picked !== null && dayList.some((d) => d.date === picked) ? picked : firstDay;\r
  const activeIndex = Math.max(0, dayList.findIndex((d) => d.date === active));\r
\r
  const [inner, setInner] = useState<string[]>(() => defaultStarred ?? []);\r
  const starList = starred ?? inner;\r
  const starSet = useMemo(() => new Set(starList), [starList]);\r
  const [filter, setFilter] = useState<string[]>([]);\r
  const [mine, setMine] = useState(false);\r
  const [msg, setMsg] = useState('');\r
  const flip = useRef(false);\r
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
\r
  const say = (text: string) => {\r
    flip.current = !flip.current;\r
    setMsg(text + (flip.current ? '\\u00a0' : ''));\r
  };\r
\r
  const starrable = (i: Item) => !i.isBreak;\r
  const myCount = items.filter((i) => starrable(i) && starSet.has(i.s.id)).length;\r
\r
  const toggle = (i: Item) => {\r
    const on = !starSet.has(i.s.id);\r
    const next = on ? [...starList.filter((x) => x !== i.s.id), i.s.id] : starList.filter((x) => x !== i.s.id);\r
    if (starred === undefined) setInner(next);\r
    onStarChange?.(next, { id: i.s.id, starred: on });\r
    const count = items.filter((x) => starrable(x) && next.includes(x.s.id)).length;\r
    say((on ? 'Added ' : 'Removed ') + i.s.title + (on ? ' to' : ' from') + ' My schedule. ' + count + (count === 1 ? ' session' : ' sessions') + ' starred.');\r
  };\r
\r
  const visible = (i: Item) => {\r
    if (i.isBreak) return !mine && filter.length === 0;\r
    if (mine && !starSet.has(i.s.id)) return false;\r
    if (filter.length && !filter.includes(i.s.track ?? '')) return false;\r
    return true;\r
  };\r
\r
  // Starred sessions that overlap another starred session.\r
  const clashes = useMemo(() => {\r
    const m = new Map<string, string[]>();\r
    const mineItems = items.filter((i) => !i.isBreak && i.t1 !== null && starSet.has(i.s.id));\r
    for (const a of mineItems)\r
      for (const b of mineItems) {\r
        if (a === b || a.t1 === null || b.t1 === null) continue;\r
        if (a.t0 < b.t1 && b.t0 < a.t1) m.set(a.s.id, [...(m.get(a.s.id) ?? []), b.s.title]);\r
      }\r
    return m;\r
  }, [items, starSet]);\r
\r
  const dayItems = items.filter((i) => i.day === active);\r
  const shown = dayItems.filter(visible);\r
  const slots: { t0: number; list: Item[] }[] = [];\r
  for (const i of shown) {\r
    const last = slots[slots.length - 1];\r
    if (last && last.t0 === i.t0) last.list.push(i);\r
    else slots.push({ t0: i.t0, list: [i] });\r
  }\r
  const nowAt = nowT !== null && nowDay === active && slots.length > 0 ? slots.findIndex((s) => s.t0 > nowT) : -2;\r
  const nowIndex = nowAt === -1 ? slots.length : nowAt;\r
\r
  const setFilterTo = (next: string[], m = mine) => {\r
    setFilter(next);\r
    const n = dayItems.filter((i) => {\r
      if (i.isBreak) return false;\r
      if (m && !starSet.has(i.s.id)) return false;\r
      return !next.length || next.includes(i.s.track ?? '');\r
    }).length;\r
    say(n + (n === 1 ? ' session' : ' sessions') + ' shown on ' + fmt.long(active) + '.');\r
  };\r
  const pickDay = (i: number, focus: boolean) => {\r
    const d = dayList[i];\r
    if (!d) return;\r
    setPicked(d.date);\r
    if (focus) tabRefs.current[i]?.focus();\r
  };\r
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {\r
    const n = dayList.length;\r
    let next = -1;\r
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % n;\r
    else if (e.key === 'ArrowLeft') next = (activeIndex - 1 + n) % n;\r
    else if (e.key === 'Home') next = 0;\r
    else if (e.key === 'End') next = n - 1;\r
    if (next < 0 || !n) return;\r
    e.preventDefault();\r
    pickDay(next, true);\r
  };\r
\r
  const vars = { '--evs-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const titleId = uid + '-t';\r
  const usedTracks = trackList.filter((t) => items.some((i) => i.s.track === t.id));\r
  const realCount = dayItems.filter((i) => !i.isBreak).length;\r
\r
  const sessionRow = (i: Item) => {\r
    const on = starSet.has(i.s.id);\r
    const live = nowT !== null && i.t0 <= nowT && (i.t1 === null ? false : nowT < i.t1);\r
    const past = nowT !== null && i.t1 !== null && i.t1 <= nowT;\r
    const mins = i.t1 === null ? null : Math.round((i.t1 - i.t0) / MIN);\r
    const when = fmt.time(i.t0) + (i.t1 !== null ? '–' + fmt.time(i.t1) : '');\r
    const hId = uid + '-s-' + i.s.id;\r
    if (i.isBreak)\r
      return (\r
        <li key={i.s.id} className="cg-evs__break">\r
          <span className="cg-evs__break-rule" aria-hidden="true" />\r
          <span className="cg-evs__break-text">\r
            <strong>{i.s.title}</strong>\r
            <span>\r
              <time dateTime={i.s.start}>{when}</time>\r
              {i.s.room ? ' · ' + i.s.room : ''}\r
            </span>\r
          </span>\r
          <span className="cg-evs__break-rule" aria-hidden="true" />\r
        </li>\r
      );\r
    const clash = clashes.get(i.s.id);\r
    return (\r
      <li key={i.s.id} className="cg-evs__session" data-tone={i.tone} data-starred={on || undefined} data-live={live || undefined} data-past={past || undefined}>\r
        <div className="cg-evs__body">\r
          <p className="cg-evs__meta">\r
            {i.track && (\r
              <span className="cg-evs__track">\r
                <Glyph tone={i.tone} />\r
                {i.track}\r
              </span>\r
            )}\r
            <time className="cg-evs__when" dateTime={i.s.start}>\r
              {when}\r
            </time>\r
            {i.s.room && <span className="cg-evs__room">{i.s.room}</span>}\r
            {live && <span className="cg-evs__live">On now</span>}\r
            {past && <span className="cg-evs__ended">Ended</span>}\r
          </p>\r
          <h4 id={hId} className="cg-evs__name">\r
            {i.s.title}\r
          </h4>\r
          {i.s.speakers && i.s.speakers.length > 0 && (\r
            <ul className="cg-evs__people" aria-label="Speakers">\r
              {i.s.speakers.map((p, k) => (\r
                <li key={k}>\r
                  <span className="cg-evs__avatar" aria-hidden="true">\r
                    {p.name\r
                      .split(/\\s+/)\r
                      .slice(0, 2)\r
                      .map((w) => w.charAt(0))\r
                      .join('')}\r
                  </span>\r
                  <span>\r
                    <strong>{p.name}</strong>\r
                    {p.role && <span className="cg-evs__role">{p.role}</span>}\r
                  </span>\r
                </li>\r
              ))}\r
            </ul>\r
          )}\r
          {i.s.description && <p className="cg-evs__desc">{i.s.description}</p>}\r
          {clash && on && (\r
            <p className="cg-evs__clash">\r
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">\r
                <path d="M8 1.8 15 14H1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />\r
                <path d="M8 6.2v3.6M8 11.6v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />\r
              </svg>\r
              <span>{'Overlaps with ' + clash.map((t) => '“' + t + '”').join(', ')}</span>\r
            </p>\r
          )}\r
        </div>\r
        <div className="cg-evs__stub">\r
          <span className="cg-evs__dur" aria-hidden="true">\r
            {mins === null ? '·' : duration(mins)}\r
          </span>\r
          <button type="button" className="cg-evs__save" aria-pressed={on} onClick={() => toggle(i)}>\r
            <span className="cg-evs__hole" aria-hidden="true">\r
              <span className="cg-evs__chad" />\r
            </span>\r
            <Star />\r
            <span className="cg-evs__save-text">\r
              Save<span className="cg-evs__sr">{' ' + i.s.title}</span>\r
            </span>\r
          </button>\r
        </div>\r
      </li>\r
    );\r
  };\r
\r
  return (\r
    <section className={'cg-evs ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className="cg-evs__head">\r
        <div className="cg-evs__kicker">\r
          {kicker && <span className="cg-evs__eyebrow">{kicker}</span>}\r
          {shownNote && <span className="cg-evs__note">{shownNote}</span>}\r
        </div>\r
        <h2 id={titleId} className="cg-evs__title">\r
          {title}\r
        </h2>\r
        {desc && <p className="cg-evs__text">{desc}</p>}\r
      </header>\r
\r
      {dayList.length === 0 ? (\r
        <p className="cg-evs__empty">The programme will be announced soon.</p>\r
      ) : (\r
        <>\r
          <div className="cg-evs__days" role="tablist" aria-label={title + ': days'} onKeyDown={onTabKey}>\r
            {dayList.map((d, i) => {\r
              const sel = d.date === active;\r
              const n = items.filter((x) => x.day === d.date && !x.isBreak && starSet.has(x.s.id)).length;\r
              return (\r
                <button\r
                  key={d.date}\r
                  ref={(el) => {\r
                    tabRefs.current[i] = el;\r
                  }}\r
                  id={uid + '-tab' + i}\r
                  type="button"\r
                  role="tab"\r
                  className="cg-evs__day"\r
                  aria-selected={sel}\r
                  aria-controls={uid + '-panel' + i}\r
                  tabIndex={sel ? 0 : -1}\r
                  onClick={() => pickDay(i, false)}\r
                >\r
                  <span className="cg-evs__ticket">\r
                    <span className="cg-evs__wd">{fmt.weekday(d.date)}</span>\r
                    <span className="cg-evs__dn">{fmt.dayNum(d.date)}</span>\r
                    <span className="cg-evs__mo">{fmt.month(d.date)}</span>\r
                    {d.label && <span className="cg-evs__dl">{d.label}</span>}\r
                    {n > 0 && <span className="cg-evs__dstar">{'★ ' + n + ' starred'}</span>}\r
                  </span>\r
                </button>\r
              );\r
            })}\r
          </div>\r
\r
          <div className="cg-evs__tools">\r
            {usedTracks.length > 0 && (\r
              <div className="cg-evs__chips" role="group" aria-label="Filter by track">\r
                <button type="button" className="cg-evs__chip" aria-pressed={filter.length === 0} onClick={() => setFilterTo([])}>\r
                  All tracks\r
                </button>\r
                {usedTracks.map((t) => {\r
                  const tone = trackList.indexOf(t) % TONES;\r
                  const on = filter.includes(t.id);\r
                  return (\r
                    <button key={t.id} type="button" className="cg-evs__chip" data-tone={tone} aria-pressed={on} onClick={() => setFilterTo(on ? filter.filter((x) => x !== t.id) : [...filter, t.id])}>\r
                      <Glyph tone={tone} />\r
                      {t.name}\r
                    </button>\r
                  );\r
                })}\r
              </div>\r
            )}\r
            <button\r
              type="button"\r
              className="cg-evs__mine"\r
              aria-pressed={mine}\r
              onClick={() => {\r
                setMine(!mine);\r
                setFilterTo(filter, !mine);\r
              }}\r
            >\r
              <Star />\r
              My schedule\r
              <span className="cg-evs__count">{myCount}</span>\r
            </button>\r
          </div>\r
\r
          {dayList.map((d, i) => (\r
            <div key={d.date} id={uid + '-panel' + i} role="tabpanel" aria-labelledby={uid + '-tab' + i} className="cg-evs__panel" hidden={d.date !== active} tabIndex={d.date === active && shown.every((x) => x.isBreak) ? 0 : undefined}>\r
              {d.date === active && (\r
                <>\r
                  <h3 className="cg-evs__dayhead">\r
                    {fmt.long(d.date)}\r
                    <span>{(mine || filter.length ? shown.filter((x) => !x.isBreak).length + ' of ' : '') + realCount + (realCount === 1 ? ' session' : ' sessions')}</span>\r
                  </h3>\r
                  {slots.length === 0 ? (\r
                    <div className="cg-evs__none">\r
                      <p>{realCount === 0 ? 'No sessions on this day yet.' : mine ? 'Nothing starred on this day yet. Use Save on a session to add it to My schedule.' : 'No sessions in the chosen tracks on this day.'}</p>\r
                      {realCount > 0 && (mine || filter.length > 0) && (\r
                        <button\r
                          type="button"\r
                          className="cg-evs__chip"\r
                          onClick={() => {\r
                            setMine(false);\r
                            setFilterTo([], false);\r
                          }}\r
                        >\r
                          Show all sessions\r
                        </button>\r
                      )}\r
                    </div>\r
                  ) : (\r
                    <ol className="cg-evs__slots">\r
                      {slots.map((slot, k) => (\r
                        <li key={slot.t0} className="cg-evs__slot-wrap">\r
                          {k === nowIndex && nowT !== null && <NowLine time={fmt.time(nowT)} iso={now ?? ''} />}\r
                          <div className="cg-evs__slot">\r
                            <p className="cg-evs__at">\r
                              <time dateTime={slot.list[0]?.s.start}>{fmt.time(slot.t0)}</time>\r
                              {slot.list.filter((x) => !x.isBreak).length > 1 && <span>{slot.list.filter((x) => !x.isBreak).length + ' at once'}</span>}\r
                            </p>\r
                            <ul className="cg-evs__list">{slot.list.map(sessionRow)}</ul>\r
                          </div>\r
                        </li>\r
                      ))}\r
                      {nowIndex === slots.length && nowT !== null && (\r
                        <li className="cg-evs__slot-wrap">\r
                          <NowLine time={fmt.time(nowT)} iso={now ?? ''} />\r
                        </li>\r
                      )}\r
                    </ol>\r
                  )}\r
                </>\r
              )}\r
            </div>\r
          ))}\r
          <p className="cg-evs__tz">{'Times shown in ' + zone(timeZone).replace(/_/g, ' ') + '.'}</p>\r
        </>\r
      )}\r
      <p className="cg-evs__sr" role="status" aria-live="polite">\r
        {msg}\r
      </p>\r
    </section>\r
  );\r
}\r
\r
function NowLine({ time, iso }: { time: string; iso: string }) {\r
  return (\r
    <p className="cg-evs__now">\r
      <span className="cg-evs__now-tag">\r
        Now <time dateTime={iso}>{time}</time>\r
      </span>\r
      <span className="cg-evs__now-line" aria-hidden="true" />\r
    </p>\r
  );\r
}\r
`;export{e as default};