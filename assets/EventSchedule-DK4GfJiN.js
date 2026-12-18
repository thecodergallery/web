var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';\r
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
  mode?: 'wave' | 'pulse';\r
  secondary?: string;\r
  strands?: number;\r
  speed?: number;\r
  intensity?: number;\r
  response?: number;\r
  glow?: number;\r
  grain?: number;\r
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
const duration = (mins: number) =>\r
  mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');\r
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
  {\r
    id: 'd1-doors',\r
    title: 'Doors open and coffee',\r
    start: at(D1, '08:30'),\r
    end: at(D1, '09:15'),\r
    room: 'Foyer',\r
    kind: 'break',\r
  },\r
  {\r
    id: 'd1-key',\r
    title: 'Opening keynote: the next ten years of the web platform',\r
    start: at(D1, '09:15'),\r
    end: at(D1, '10:00'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }],\r
    description: 'Where browsers, tooling and teams are heading, and what to learn first.',\r
  },\r
  {\r
    id: 'd1-rsc',\r
    title: 'Server components without the mystery',\r
    start: at(D1, '10:15'),\r
    end: at(D1, '11:00'),\r
    track: 'build',\r
    room: 'Room 2',\r
    speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd1-type',\r
    title: 'Type that holds a page together',\r
    start: at(D1, '10:15'),\r
    end: at(D1, '11:00'),\r
    track: 'design',\r
    room: 'Room 3',\r
    speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd1-lab-a11y',\r
    title: 'Lab: test a form with a screen reader',\r
    start: at(D1, '10:15'),\r
    end: at(D1, '11:45'),\r
    track: 'lab',\r
    room: 'Lab',\r
    speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd1-perf',\r
    title: 'Fast by default: budgets that teams keep',\r
    start: at(D1, '11:15'),\r
    end: at(D1, '12:00'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [{ name: 'Priya Raman', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd1-motion',\r
    title: 'Motion with manners',\r
    start: at(D1, '11:15'),\r
    end: at(D1, '12:00'),\r
    track: 'design',\r
    room: 'Room 3',\r
    speakers: [{ name: 'Leo Martins', role: 'Sample speaker' }],\r
    description: 'Animation that helps, and how to switch it off for people who need it off.',\r
  },\r
  { id: 'd1-lunch', title: 'Lunch', start: at(D1, '12:00'), end: at(D1, '13:00'), room: 'Terrace', kind: 'break' },\r
  {\r
    id: 'd1-edge',\r
    title: 'Edge functions in practice',\r
    start: at(D1, '13:00'),\r
    end: at(D1, '13:45'),\r
    track: 'build',\r
    room: 'Room 2',\r
    speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd1-panel',\r
    title: 'Panel: shipping design systems in small teams',\r
    start: at(D1, '13:00'),\r
    end: at(D1, '14:00'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [\r
      { name: 'Ines Duarte', role: 'Sample speaker' },\r
      { name: 'Tomás Rey', role: 'Sample speaker' },\r
      { name: 'Mira Kovač', role: 'Sample speaker' },\r
    ],\r
  },\r
  {\r
    id: 'd1-close',\r
    title: 'Lightning talks',\r
    start: at(D1, '14:15'),\r
    end: at(D1, '15:00'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [{ name: 'Open call', role: 'Five-minute talks' }],\r
  },\r
  {\r
    id: 'd2-key',\r
    title: 'Morning keynote: building for slow networks',\r
    start: at(D2, '09:15'),\r
    end: at(D2, '10:00'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [{ name: 'Yusuf Demir', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd2-css',\r
    title: 'Modern CSS: container queries in real layouts',\r
    start: at(D2, '10:15'),\r
    end: at(D2, '11:00'),\r
    track: 'build',\r
    room: 'Room 2',\r
    speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd2-research',\r
    title: 'Research on a shoestring',\r
    start: at(D2, '10:15'),\r
    end: at(D2, '11:00'),\r
    track: 'design',\r
    room: 'Room 3',\r
    speakers: [{ name: 'Jonas Feld', role: 'Sample speaker' }],\r
  },\r
  { id: 'd2-break', title: 'Coffee break', start: at(D2, '11:00'), end: at(D2, '11:30'), room: 'Foyer', kind: 'break' },\r
  {\r
    id: 'd2-ai',\r
    title: 'Pairing with AI without losing the plot',\r
    start: at(D2, '11:30'),\r
    end: at(D2, '12:15'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd2-lab',\r
    title: 'Lab: build an accessible date picker',\r
    start: at(D2, '11:30'),\r
    end: at(D2, '13:00'),\r
    track: 'lab',\r
    room: 'Lab',\r
    speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd2-close',\r
    title: 'Closing talk and thanks',\r
    start: at(D2, '15:00'),\r
    end: at(D2, '15:45'),\r
    track: 'main',\r
    room: 'Hall A',\r
    speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd3-ws1',\r
    title: 'Workshop: design tokens from scratch',\r
    start: at(D3, '09:30'),\r
    end: at(D3, '12:30'),\r
    track: 'lab',\r
    room: 'Studio 1',\r
    speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }],\r
  },\r
  {\r
    id: 'd3-ws2',\r
    title: 'Workshop: testing React apps the useful way',\r
    start: at(D3, '09:30'),\r
    end: at(D3, '12:30'),\r
    track: 'lab',\r
    room: 'Studio 2',\r
    speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }],\r
  },\r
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
  accent = '#c1fb53',\r
  decoration = 'default',\r
  mode = 'wave',\r
  secondary = '#8b77ff',\r
  strands = 12,\r
  speed = 1,\r
  intensity = 1,\r
  response = 1,\r
  glow = 0.6,\r
  grain = 0.25,\r
  className = '',\r
}: EventScheduleProps) {\r
  const uid = useId();\r
  const sample = sessions === SAMPLE_SESSIONS;\r
  const shownNote = note ?? (sample ? 'Sample data' : '');\r
  const kicker = eyebrow ?? (sample ? 'Northlight Dev Summit' : 'Schedule');\r
  const desc = description ?? (sample ? 'Explore the lineup. Star talks to build your day.' : '');\r
  const trackDefs = tracks ?? (sample ? SAMPLE_TRACKS : NO_TRACKS);\r
  const dayDefs = days ?? (sample ? SAMPLE_DAYS : undefined);\r
\r
  const fmt = useMemo(() => {\r
    const tz = zone(timeZone);\r
    const loc = lang(locale);\r
    const time = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit' });\r
    const keyParts = new Intl.DateTimeFormat('en-US', {\r
      timeZone: tz,\r
      year: 'numeric',\r
      month: '2-digit',\r
      day: '2-digit',\r
    });\r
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
    for (const s of sessions)\r
      if (s.track && !list.some((t) => t.id === s.track)) list.push({ id: s.track, name: s.track });\r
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
      out.push({\r
        s,\r
        t0,\r
        t1: e !== null && e > t0 ? e : null,\r
        day: fmt.key(t0),\r
        tone: Math.max(0, ti) % TONES,\r
        track: ti >= 0 ? (trackList[ti]?.name ?? '') : '',\r
        isBreak: s.kind === 'break',\r
      });\r
    });\r
    return out.sort((a, b) => a.t0 - b.t0 || (a.isBreak ? 1 : 0) - (b.isBreak ? 1 : 0));\r
  }, [sessions, trackList, fmt]);\r
\r
  const dayList = useMemo<ScheduleDay[]>(() => {\r
    if (dayDefs)\r
      return dayDefs.filter((d, i, a) => parseDay(d.date) !== null && a.findIndex((x) => x.date === d.date) === i);\r
    return [...new Set(items.map((i) => i.day))].sort().map((date) => ({ date }));\r
  }, [dayDefs, items]);\r
\r
  const displayNow = now ?? (sample ? at(D1, '09:35') : undefined);\r
  const nowT = parseTime(displayNow);\r
  const nowDay = nowT === null ? null : fmt.key(nowT);\r
  const firstDay =\r
    dayList.find((d) => d.date === defaultDay)?.date ??\r
    dayList.find((d) => d.date === nowDay)?.date ??\r
    dayList[0]?.date ??\r
    '';\r
  const [picked, setPicked] = useState<string | null>(null);\r
  const active = picked !== null && dayList.some((d) => d.date === picked) ? picked : firstDay;\r
  const activeIndex = Math.max(\r
    0,\r
    dayList.findIndex((d) => d.date === active),\r
  );\r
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
    say(\r
      (on ? 'Added ' : 'Removed ') +\r
        i.s.title +\r
        (on ? ' to' : ' from') +\r
        ' My schedule. ' +\r
        count +\r
        (count === 1 ? ' session' : ' sessions') +\r
        ' starred.',\r
    );\r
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
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const [expanded, setExpanded] = useState<string[]>([]);\r
  const [inspect, setInspect] = useState<number | null>(null);\r
  const current = slots.findIndex((slot) =>\r
    slot.list.some((item) => nowT !== null && item.t0 <= nowT && item.t1 !== null && item.t1 > nowT),\r
  );\r
  const highlight = inspect === null ? current : slots.findIndex((slot) => slot.t0 === inspect);\r
  const summary = slots[highlight];\r
  const size = slots.length;\r
  const density = slots.map((slot) => Math.min(5, slot.list.length)).join('');\r
  const spring = useRef({ position: 0.5, v: 0 });\r
  const jump = (index: number) => {\r
    const el = document.getElementById(uid + '-slot-' + index);\r
    if (!el) return;\r
    el.focus({ preventScroll: true });\r
    el.scrollIntoView({ block: 'center', behavior: 'instant' });\r
  };\r
\r
  useEffect(() => {\r
    const canvas = canvasRef.current,\r
      ctx = canvas?.getContext('2d');\r
    if (!canvas || !ctx) return;\r
    const motion = matchMedia('(prefers-reduced-motion: reduce)');\r
    let hover = false,\r
      visible = false,\r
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
        const count = Math.min(40, Math.max(1, strands));\r
        const point = spring.current;\r
        const target = highlight < 0 ? 0.5 : (highlight + 0.5) / size;\r
        const k = Math.min(1.45, dt * speed);\r
        point.v = (point.v + (target - point.position) * 0.09 * k) * Math.pow(0.65, k);\r
        point.position = still ? target : point.position + point.v * k;\r
        const gradient = ctx.createLinearGradient(0, 0, w, 0);\r
        gradient.addColorStop(0, secondary);\r
        gradient.addColorStop(0.5, tint);\r
        gradient.addColorStop(1, secondary);\r
        if (decoration !== 'none') {\r
          const halo = ctx.createRadialGradient(point.position * w, h * 0.5, 0, point.position * w, h * 0.5, h * 1.6);\r
          halo.addColorStop(0, tint);\r
          halo.addColorStop(1, 'transparent');\r
          ctx.fillStyle = halo;\r
          ctx.globalAlpha = glow * 0.32;\r
          ctx.fillRect(0, 0, w, h);\r
        }\r
        ctx.strokeStyle = gradient;\r
        for (let j = 0; j < count; j++) {\r
          ctx.globalAlpha = 0.29 + (0.65 * j) / count;\r
          ctx.lineWidth = 1 + j / count;\r
          ctx.beginPath();\r
          for (let pixel = 0; pixel <= w + 3; pixel += 3) {\r
            const t = pixel / w,\r
              phase = t * Math.max(1, size) * Math.PI,\r
              band = j / count;\r
            const u = Math.max(0, t * size - 0.5),\r
              left = Math.floor(u),\r
              blend = (1 - Math.cos(Math.PI * (u - left))) / 2;\r
            const a = Number(density[left] ?? 1),\r
              b = Number(density[left + 1] ?? a);\r
            const amp = 0.13 + 0.08 * (a + (b - a) * blend);\r
            const influence = hover && !still ? response * Math.exp(-65 * (t - 0.5 - x) ** 2) * y * 0.6 : 0;\r
            const carrier =\r
              mode === 'pulse'\r
                ? Math.sin(phase * 3 - clock * 2 + band * 2) * Math.pow(Math.sin(phase * 2), 4)\r
                : Math.cos(phase);\r
            const flow =\r
              carrier *\r
              (amp * Math.sin(clock * 1.3 + band * 3.9 + t * 8) + influence + 0.09 * Math.cos(t * 19 - clock + band));\r
            ctx.lineTo(pixel, h * (0.5 + Math.tanh(flow * intensity * 2) * 0.46));\r
          }\r
          ctx.stroke();\r
        }\r
        ctx.globalAlpha = 1;\r
        for (let j = 0; j < size; j++) {\r
          const cx = ((j + 0.5) * w) / size;\r
          ctx.beginPath();\r
          ctx.arc(cx, h * 0.5, j === highlight ? 7 : 4, 0, 7);\r
          ctx.fillStyle = j === current ? tint : '#14151a';\r
          ctx.strokeStyle = tint;\r
          ctx.lineWidth = 2;\r
          ctx.fill();\r
          ctx.stroke();\r
          if (j === current) {\r
            ctx.globalAlpha = 0.52;\r
            ctx.beginPath();\r
            ctx.arc(cx, h * 0.5, 13 + 3 * Math.sin(clock * 3), 0, 7);\r
            ctx.stroke();\r
            ctx.globalAlpha = 1;\r
          }\r
        }\r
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
      hover = true;\r
      const rect = canvas!.getBoundingClientRect();\r
      px = (e.clientX - rect.left) / rect.width - 0.5;\r
      py = (e.clientY - rect.top) / rect.height - 0.5;\r
    }\r
    function leave() {\r
      hover = false;\r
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
    strands,\r
    speed,\r
    intensity,\r
    response,\r
    glow,\r
    grain,\r
    size,\r
    current,\r
    highlight,\r
    density,\r
  ]);\r
  const vars = { '--evs-secondary': secondary, '--evs-accent-prop': accent, minHeight: height } as CSSProperties;\r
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
      <li\r
        key={i.s.id}\r
        className="cg-evs__session"\r
        data-tone={i.tone}\r
        data-starred={on || undefined}\r
        data-live={live || undefined}\r
        data-past={past || undefined}\r
      >\r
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
          {(i.s.description || !!i.s.speakers?.length) && (\r
            <button\r
              type="button"\r
              className="cg-evs__expand"\r
              aria-expanded={expanded.includes(i.s.id)}\r
              aria-controls={hId + '-details'}\r
              onClick={() =>\r
                setExpanded((old) => (old.includes(i.s.id) ? old.filter((id) => id !== i.s.id) : [...old, i.s.id]))\r
              }\r
            >\r
              {expanded.includes(i.s.id)\r
                ? 'Hide details −'\r
                : (i.s.speakers?.map((p) => p.name).join(', ') || 'Session details') + ' +'}\r
            </button>\r
          )}\r
          <div className="cg-evs__more" id={hId + '-details'} aria-hidden={!expanded.includes(i.s.id)}>\r
            <div>\r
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
            </div>\r
          </div>\r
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
    <section\r
      className={'cg-evs ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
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
      <div className="cg-evs__signal" hidden={!size}>\r
        <div style={{ position: 'relative', minWidth: Math.min(size * 50, 3600) }}>\r
          <canvas ref={canvasRef} className="cg-evs__art" aria-hidden="true" />\r
          <div className="cg-evs__stops" role="group" aria-label="Jump to a time">\r
            {slots.map((slot, index) => (\r
              <button\r
                type="button"\r
                key={slot.t0}\r
                aria-label={fmt.time(slot.t0) + ' ' + slot.list.map((x) => x.s.title).join(', ')}\r
                data-current={index === current || undefined}\r
                onFocus={() => setInspect(slot.t0)}\r
                onBlur={() => setInspect(null)}\r
                onPointerEnter={() => setInspect(slot.t0)}\r
                onPointerLeave={() => setInspect(null)}\r
                onClick={() => jump(index)}\r
              >\r
                <span>{fmt.time(slot.t0)}</span>\r
              </button>\r
            ))}\r
          </div>\r
        </div>\r
      </div>{' '}\r
      {size > 0 && (\r
        <p className="cg-evs__readout">\r
          {summary ? (\r
            <>\r
              <strong>\r
                {highlight === current ? 'On now' : 'Jump to'} · {fmt.time(summary.t0)}\r
              </strong>{' '}\r
              {summary.list.map((x) => x.s.title).join(' / ')}\r
            </>\r
          ) : (\r
            'Choose a time to jump to a session'\r
          )}\r
        </p>\r
      )}\r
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
                <button\r
                  type="button"\r
                  className="cg-evs__chip"\r
                  aria-pressed={filter.length === 0}\r
                  onClick={() => setFilterTo([])}\r
                >\r
                  All tracks\r
                </button>\r
                {usedTracks.map((t) => {\r
                  const tone = trackList.indexOf(t) % TONES;\r
                  const on = filter.includes(t.id);\r
                  return (\r
                    <button\r
                      key={t.id}\r
                      type="button"\r
                      className="cg-evs__chip"\r
                      data-tone={tone}\r
                      aria-pressed={on}\r
                      onClick={() => setFilterTo(on ? filter.filter((x) => x !== t.id) : [...filter, t.id])}\r
                    >\r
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
                if (!mine && !dayItems.some((x) => starSet.has(x.s.id))) {\r
                  const first = items.find((x) => starSet.has(x.s.id));\r
                  if (first) setPicked(first.day);\r
                }\r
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
            <div\r
              key={d.date}\r
              id={uid + '-panel' + i}\r
              role="tabpanel"\r
              aria-labelledby={uid + '-tab' + i}\r
              className="cg-evs__panel"\r
              hidden={d.date !== active}\r
              tabIndex={d.date === active && shown.every((x) => x.isBreak) ? 0 : undefined}\r
            >\r
              {d.date === active && (\r
                <>\r
                  <h3 className="cg-evs__dayhead">\r
                    {fmt.long(d.date)}\r
                    <span>\r
                      {(mine || filter.length ? shown.filter((x) => !x.isBreak).length + ' of ' : '') +\r
                        realCount +\r
                        (realCount === 1 ? ' session' : ' sessions')}\r
                    </span>\r
                  </h3>\r
                  {slots.length === 0 ? (\r
                    <div className="cg-evs__none">\r
                      <p>\r
                        {realCount === 0\r
                          ? 'No sessions on this day yet.'\r
                          : mine\r
                            ? 'Nothing starred on this day yet. Use Save on a session to add it to My schedule.'\r
                            : 'No sessions in the chosen tracks on this day.'}\r
                      </p>\r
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
                        <li id={uid + '-slot-' + k} tabIndex={-1} key={slot.t0} className="cg-evs__slot-wrap">\r
                          {k === nowIndex && nowT !== null && <NowLine time={fmt.time(nowT)} iso={displayNow ?? ''} />}\r
                          <div className="cg-evs__slot">\r
                            <p className="cg-evs__at">\r
                              <time dateTime={slot.list[0]?.s.start}>{fmt.time(slot.t0)}</time>\r
                              {slot.list.filter((x) => !x.isBreak).length > 1 && (\r
                                <span>{slot.list.filter((x) => !x.isBreak).length + ' at once'}</span>\r
                              )}\r
                            </p>\r
                            <ul className="cg-evs__list">{slot.list.map(sessionRow)}</ul>\r
                          </div>\r
                        </li>\r
                      ))}\r
                      {nowIndex === slots.length && nowT !== null && (\r
                        <li className="cg-evs__slot-wrap">\r
                          <NowLine time={fmt.time(nowT)} iso={displayNow ?? ''} />\r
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