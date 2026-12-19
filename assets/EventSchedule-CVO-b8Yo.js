var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import './EventSchedule.css';

export interface ScheduleTrack {
  id: string;
  name: string;
}

export interface ScheduleSpeaker {
  name: string;
  /** Job title or company, shown after the name. */
  role?: string;
}

export interface ScheduleSession {
  id: string;
  title: string;
  /** ISO date-time with an offset, e.g. '2027-06-08T09:30:00Z'. */
  start: string;
  /** ISO date-time. Without it the session has no length and never clashes. */
  end?: string;
  /** Id of one of the tracks. */
  track?: string;
  room?: string;
  speakers?: ScheduleSpeaker[];
  description?: string;
  /** 'break' rows (coffee, lunch) can't be starred and hide while a filter is on. */
  kind?: 'session' | 'break';
}

export interface ScheduleDay {
  /** 'YYYY-MM-DD' in the schedule's time zone. */
  date: string;
  /** Short name under the date, e.g. 'Workshops'. */
  label?: string;
}

/**
 * EventSchedule — a conference agenda section: ticket-stub day tabs, track
 * filters, time slots with parallel sessions, and a star on every session
 * that punches its ticket and adds it to "My schedule". Starred sessions
 * that overlap say so. Times come from props and are printed with a fixed
 * time zone and locale; the "now" line only appears when you pass \`now\`.
 * Ultramarine accent, zero dependencies besides React.
 */
export interface EventScheduleProps {
  title?: string;
  /** Small label above the title. Defaults to the sample event's name, or 'Schedule'. Empty hides it. */
  eyebrow?: string;
  description?: string;
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample sessions. */
  note?: string;
  sessions?: ScheduleSession[];
  /** Track names and order. Tracks used by sessions but not listed here are added by id. */
  tracks?: ScheduleTrack[];
  /** Days to show as tabs, in order. Defaults to the days that have sessions. */
  days?: ScheduleDay[];
  /** Time zone used to print times and split sessions into days. */
  timeZone?: string;
  /** Fixed locale for dates and times, so server and client print the same text. */
  locale?: string;
  /** ISO date-time treated as "now": draws the now line and marks sessions on now. Never read from the clock. */
  now?: string;
  /** Starred session ids (controlled). */
  starred?: string[];
  /** Starred session ids at first render (uncontrolled). */
  defaultStarred?: string[];
  /** Called with the new list of starred ids and the change. */
  onStarChange?: (starred: string[], change: { id: string; starred: boolean }) => void;
  /** 'YYYY-MM-DD' of the tab to open first. Defaults to the day of \`now\`, else the first day. */
  defaultDay?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  mode?: 'wave' | 'pulse';
  secondary?: string;
  strands?: number;
  speed?: number;
  intensity?: number;
  response?: number;
  glow?: number;
  grain?: number;
  className?: string;
}

const TONES = 6;
const MIN = 60_000;

const parseTime = (s: string | undefined) => {
  const t = s ? Date.parse(s) : NaN;
  return Number.isFinite(t) ? t : null;
};
function parseDay(s: string | undefined): number | null {
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isFinite(t) ? t : null;
}
function zone(tz: string) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return tz;
  } catch {
    return 'UTC';
  }
}
function lang(l: string) {
  try {
    new Intl.DateTimeFormat(l);
    return l;
  } catch {
    return 'en-GB';
  }
}
const duration = (mins: number) =>
  mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');

/** A small shape per track, so tracks never rely on colour alone. */
function Glyph({ tone }: { tone: number }) {
  const p = { viewBox: '0 0 12 12', width: 12, height: 12, 'aria-hidden': true, className: 'cg-evs__glyph' } as const;
  switch (tone % TONES) {
    case 0:
      return (
        <svg {...p}>
          <circle cx="6" cy="6" r="4.5" fill="currentColor" />
        </svg>
      );
    case 1:
      return (
        <svg {...p}>
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" />
        </svg>
      );
    case 2:
      return (
        <svg {...p}>
          <path d="M6 1 11 6 6 11 1 6z" fill="currentColor" />
        </svg>
      );
    case 3:
      return (
        <svg {...p}>
          <path d="M6 1.5 11 10.5H1z" fill="currentColor" />
        </svg>
      );
    case 4:
      return (
        <svg {...p}>
          <circle cx="6" cy="6" r="3.8" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z" fill="currentColor" />
        </svg>
      );
  }
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="cg-evs__star">
      <path d="m12 3.2 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Sample data: an invented event, invented people, not a real programme ---------- */
const SAMPLE_TRACKS: ScheduleTrack[] = [
  { id: 'main', name: 'Main stage' },
  { id: 'build', name: 'Build' },
  { id: 'design', name: 'Design' },
  { id: 'lab', name: 'Hands-on lab' },
];
const SAMPLE_DAYS: ScheduleDay[] = [
  { date: '2027-06-08', label: 'Talks' },
  { date: '2027-06-09', label: 'Talks' },
  { date: '2027-06-10', label: 'Workshops' },
];
const at = (d: string, h: string) => d + 'T' + h + ':00Z';
const D1 = '2027-06-08';
const D2 = '2027-06-09';
const D3 = '2027-06-10';
const SAMPLE_SESSIONS: ScheduleSession[] = [
  {
    id: 'd1-doors',
    title: 'Doors open and coffee',
    start: at(D1, '08:30'),
    end: at(D1, '09:15'),
    room: 'Foyer',
    kind: 'break',
  },
  {
    id: 'd1-key',
    title: 'Opening keynote: the next ten years of the web platform',
    start: at(D1, '09:15'),
    end: at(D1, '10:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }],
    description: 'Where browsers, tooling and teams are heading, and what to learn first.',
  },
  {
    id: 'd1-rsc',
    title: 'Server components without the mystery',
    start: at(D1, '10:15'),
    end: at(D1, '11:00'),
    track: 'build',
    room: 'Room 2',
    speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }],
  },
  {
    id: 'd1-type',
    title: 'Type that holds a page together',
    start: at(D1, '10:15'),
    end: at(D1, '11:00'),
    track: 'design',
    room: 'Room 3',
    speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }],
  },
  {
    id: 'd1-lab-a11y',
    title: 'Lab: test a form with a screen reader',
    start: at(D1, '10:15'),
    end: at(D1, '11:45'),
    track: 'lab',
    room: 'Lab',
    speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }],
  },
  {
    id: 'd1-perf',
    title: 'Fast by default: budgets that teams keep',
    start: at(D1, '11:15'),
    end: at(D1, '12:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Priya Raman', role: 'Sample speaker' }],
  },
  {
    id: 'd1-motion',
    title: 'Motion with manners',
    start: at(D1, '11:15'),
    end: at(D1, '12:00'),
    track: 'design',
    room: 'Room 3',
    speakers: [{ name: 'Leo Martins', role: 'Sample speaker' }],
    description: 'Animation that helps, and how to switch it off for people who need it off.',
  },
  { id: 'd1-lunch', title: 'Lunch', start: at(D1, '12:00'), end: at(D1, '13:00'), room: 'Terrace', kind: 'break' },
  {
    id: 'd1-edge',
    title: 'Edge functions in practice',
    start: at(D1, '13:00'),
    end: at(D1, '13:45'),
    track: 'build',
    room: 'Room 2',
    speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }],
  },
  {
    id: 'd1-panel',
    title: 'Panel: shipping design systems in small teams',
    start: at(D1, '13:00'),
    end: at(D1, '14:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [
      { name: 'Ines Duarte', role: 'Sample speaker' },
      { name: 'Tomás Rey', role: 'Sample speaker' },
      { name: 'Mira Kovač', role: 'Sample speaker' },
    ],
  },
  {
    id: 'd1-close',
    title: 'Lightning talks',
    start: at(D1, '14:15'),
    end: at(D1, '15:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Open call', role: 'Five-minute talks' }],
  },
  {
    id: 'd2-key',
    title: 'Morning keynote: building for slow networks',
    start: at(D2, '09:15'),
    end: at(D2, '10:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Yusuf Demir', role: 'Sample speaker' }],
  },
  {
    id: 'd2-css',
    title: 'Modern CSS: container queries in real layouts',
    start: at(D2, '10:15'),
    end: at(D2, '11:00'),
    track: 'build',
    room: 'Room 2',
    speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }],
  },
  {
    id: 'd2-research',
    title: 'Research on a shoestring',
    start: at(D2, '10:15'),
    end: at(D2, '11:00'),
    track: 'design',
    room: 'Room 3',
    speakers: [{ name: 'Jonas Feld', role: 'Sample speaker' }],
  },
  { id: 'd2-break', title: 'Coffee break', start: at(D2, '11:00'), end: at(D2, '11:30'), room: 'Foyer', kind: 'break' },
  {
    id: 'd2-ai',
    title: 'Pairing with AI without losing the plot',
    start: at(D2, '11:30'),
    end: at(D2, '12:15'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }],
  },
  {
    id: 'd2-lab',
    title: 'Lab: build an accessible date picker',
    start: at(D2, '11:30'),
    end: at(D2, '13:00'),
    track: 'lab',
    room: 'Lab',
    speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }],
  },
  {
    id: 'd2-close',
    title: 'Closing talk and thanks',
    start: at(D2, '15:00'),
    end: at(D2, '15:45'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }],
  },
  {
    id: 'd3-ws1',
    title: 'Workshop: design tokens from scratch',
    start: at(D3, '09:30'),
    end: at(D3, '12:30'),
    track: 'lab',
    room: 'Studio 1',
    speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }],
  },
  {
    id: 'd3-ws2',
    title: 'Workshop: testing React apps the useful way',
    start: at(D3, '09:30'),
    end: at(D3, '12:30'),
    track: 'lab',
    room: 'Studio 2',
    speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }],
  },
];

const NO_TRACKS: ScheduleTrack[] = [];

interface Item {
  s: ScheduleSession;
  t0: number;
  t1: number | null;
  day: string;
  tone: number;
  track: string;
  isBreak: boolean;
}

export default function EventSchedule({
  title = 'Programme',
  eyebrow,
  description,
  note,
  sessions = SAMPLE_SESSIONS,
  tracks,
  days,
  timeZone = 'UTC',
  locale = 'en-GB',
  now,
  starred,
  defaultStarred,
  onStarChange,
  defaultDay,
  height,
  theme = 'dark',
  accent = '#c1fb53',
  decoration = 'default',
  mode = 'wave',
  secondary = '#8b77ff',
  strands = 12,
  speed = 1,
  intensity = 1,
  response = 1,
  glow = 0.6,
  grain = 0.25,
  className = '',
}: EventScheduleProps) {
  const uid = useId();
  const sample = sessions === SAMPLE_SESSIONS;
  const shownNote = note ?? (sample ? 'Sample data' : '');
  const kicker = eyebrow ?? (sample ? 'Northlight Dev Summit' : 'Schedule');
  const desc = description ?? (sample ? 'Explore the lineup. Star talks to build your day.' : '');
  const trackDefs = tracks ?? (sample ? SAMPLE_TRACKS : NO_TRACKS);
  const dayDefs = days ?? (sample ? SAMPLE_DAYS : undefined);

  const fmt = useMemo(() => {
    const tz = zone(timeZone);
    const loc = lang(locale);
    const time = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit' });
    const keyParts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const wd = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'short' });
    const dn = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', day: 'numeric' });
    const mo = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', month: 'short' });
    const long = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
    const one = (f: Intl.DateTimeFormat, key: string) => {
      const t = parseDay(key);
      return t === null ? key : f.format(t);
    };
    return {
      time: (t: number) => time.format(t),
      key: (t: number) => {
        const parts = keyParts.formatToParts(t);
        const get = (type: string) => parts.find((x) => x.type === type)?.value ?? '';
        return get('year') + '-' + get('month') + '-' + get('day');
      },
      weekday: (key: string) => one(wd, key),
      dayNum: (key: string) => one(dn, key),
      month: (key: string) => one(mo, key),
      long: (key: string) => one(long, key),
    };
  }, [locale, timeZone]);

  // Tracks: listed ones first, then any id a session uses that isn't listed.
  const trackList = useMemo(() => {
    const list: ScheduleTrack[] = trackDefs.filter((t, i, a) => a.findIndex((x) => x.id === t.id) === i);
    for (const s of sessions)
      if (s.track && !list.some((t) => t.id === s.track)) list.push({ id: s.track, name: s.track });
    return list;
  }, [trackDefs, sessions]);

  const items = useMemo(() => {
    const out: Item[] = [];
    sessions.forEach((s) => {
      const t0 = parseTime(s.start);
      if (t0 === null) return;
      const e = parseTime(s.end);
      const ti = s.track ? trackList.findIndex((t) => t.id === s.track) : -1;
      out.push({
        s,
        t0,
        t1: e !== null && e > t0 ? e : null,
        day: fmt.key(t0),
        tone: Math.max(0, ti) % TONES,
        track: ti >= 0 ? (trackList[ti]?.name ?? '') : '',
        isBreak: s.kind === 'break',
      });
    });
    return out.sort((a, b) => a.t0 - b.t0 || (a.isBreak ? 1 : 0) - (b.isBreak ? 1 : 0));
  }, [sessions, trackList, fmt]);

  const dayList = useMemo<ScheduleDay[]>(() => {
    if (dayDefs)
      return dayDefs.filter((d, i, a) => parseDay(d.date) !== null && a.findIndex((x) => x.date === d.date) === i);
    return [...new Set(items.map((i) => i.day))].sort().map((date) => ({ date }));
  }, [dayDefs, items]);

  const displayNow = now ?? (sample ? at(D1, '09:35') : undefined);
  const nowT = parseTime(displayNow);
  const nowDay = nowT === null ? null : fmt.key(nowT);
  const firstDay =
    dayList.find((d) => d.date === defaultDay)?.date ??
    dayList.find((d) => d.date === nowDay)?.date ??
    dayList[0]?.date ??
    '';
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked !== null && dayList.some((d) => d.date === picked) ? picked : firstDay;
  const activeIndex = Math.max(
    0,
    dayList.findIndex((d) => d.date === active),
  );

  const [inner, setInner] = useState<string[]>(() => defaultStarred ?? []);
  const starList = starred ?? inner;
  const starSet = useMemo(() => new Set(starList), [starList]);
  const [filter, setFilter] = useState<string[]>([]);
  const [mine, setMine] = useState(false);
  const [msg, setMsg] = useState('');
  const flip = useRef(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const say = (text: string) => {
    flip.current = !flip.current;
    setMsg(text + (flip.current ? '\\u00a0' : ''));
  };

  const starrable = (i: Item) => !i.isBreak;
  const myCount = items.filter((i) => starrable(i) && starSet.has(i.s.id)).length;

  const toggle = (i: Item) => {
    const on = !starSet.has(i.s.id);
    const next = on ? [...starList.filter((x) => x !== i.s.id), i.s.id] : starList.filter((x) => x !== i.s.id);
    if (starred === undefined) setInner(next);
    onStarChange?.(next, { id: i.s.id, starred: on });
    const count = items.filter((x) => starrable(x) && next.includes(x.s.id)).length;
    say(
      (on ? 'Added ' : 'Removed ') +
        i.s.title +
        (on ? ' to' : ' from') +
        ' My schedule. ' +
        count +
        (count === 1 ? ' session' : ' sessions') +
        ' starred.',
    );
  };

  const visible = (i: Item) => {
    if (i.isBreak) return !mine && filter.length === 0;
    if (mine && !starSet.has(i.s.id)) return false;
    if (filter.length && !filter.includes(i.s.track ?? '')) return false;
    return true;
  };

  // Starred sessions that overlap another starred session.
  const clashes = useMemo(() => {
    const m = new Map<string, string[]>();
    const mineItems = items.filter((i) => !i.isBreak && i.t1 !== null && starSet.has(i.s.id));
    for (const a of mineItems)
      for (const b of mineItems) {
        if (a === b || a.t1 === null || b.t1 === null) continue;
        if (a.t0 < b.t1 && b.t0 < a.t1) m.set(a.s.id, [...(m.get(a.s.id) ?? []), b.s.title]);
      }
    return m;
  }, [items, starSet]);

  const dayItems = items.filter((i) => i.day === active);
  const shown = dayItems.filter(visible);
  const slots: { t0: number; list: Item[] }[] = [];
  for (const i of shown) {
    const last = slots[slots.length - 1];
    if (last && last.t0 === i.t0) last.list.push(i);
    else slots.push({ t0: i.t0, list: [i] });
  }
  const nowAt = nowT !== null && nowDay === active && slots.length > 0 ? slots.findIndex((s) => s.t0 > nowT) : -2;
  const nowIndex = nowAt === -1 ? slots.length : nowAt;

  const setFilterTo = (next: string[], m = mine) => {
    setFilter(next);
    const n = dayItems.filter((i) => {
      if (i.isBreak) return false;
      if (m && !starSet.has(i.s.id)) return false;
      return !next.length || next.includes(i.s.track ?? '');
    }).length;
    say(n + (n === 1 ? ' session' : ' sessions') + ' shown on ' + fmt.long(active) + '.');
  };
  const pickDay = (i: number, focus: boolean) => {
    const d = dayList[i];
    if (!d) return;
    setPicked(d.date);
    if (focus) tabRefs.current[i]?.focus();
  };
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = dayList.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % n;
    else if (e.key === 'ArrowLeft') next = (activeIndex - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0 || !n) return;
    e.preventDefault();
    pickDay(next, true);
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [inspect, setInspect] = useState<number | null>(null);
  const current = slots.findIndex((slot) =>
    slot.list.some((item) => nowT !== null && item.t0 <= nowT && item.t1 !== null && item.t1 > nowT),
  );
  const highlight = inspect === null ? current : slots.findIndex((slot) => slot.t0 === inspect);
  const summary = slots[highlight];
  const size = slots.length;
  const density = slots.map((slot) => Math.min(5, slot.list.length)).join('');
  const spring = useRef({ position: 0.5, v: 0 });
  const jump = (index: number) => {
    const el = document.getElementById(uid + '-slot-' + index);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
  };

  useEffect(() => {
    const canvas = canvasRef.current,
      ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let hover = false,
      visible = false,
      frame = 0,
      last = 0,
      clock = 0,
      x = 0,
      y = 0,
      px = 0,
      py = 0;
    const host = canvas.parentElement!;
    const noise = document.createElement('canvas');
    noise.width = noise.height = 128;
    const nc = noise.getContext('2d')!;
    for (let j = 0; j < 6000; j++) {
      nc.fillStyle = j % 2 ? 'white' : 'black';
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);
    }
    const pattern = ctx.createPattern(noise, 'repeat');
    const paint = (now: number) => {
      frame = 0;
      if (!visible) return;
      const still = motion.matches,
        dt = Math.min(2, (now - last) * 0.06);
      last = now;
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = Math.min(2, devicePixelRatio);
      if (w && h) {
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
          canvas.width = Math.round(w * d);
          canvas.height = Math.round(h * d);
        }
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        clock = still ? 0 : clock + dt * 0.016 * speed;
        x = still ? 0 : x + (px - x) * 0.09 * dt;
        y = still ? 0 : y + (py - y) * 0.09 * dt;
        const tint = getComputedStyle(canvas).color;

        const count = Math.min(40, Math.max(1, strands));
        const point = spring.current;
        const target = highlight < 0 ? 0.5 : (highlight + 0.5) / size;
        const k = Math.min(1.45, dt * speed);
        point.v = (point.v + (target - point.position) * 0.09 * k) * Math.pow(0.65, k);
        point.position = still ? target : point.position + point.v * k;
        const gradient = ctx.createLinearGradient(0, 0, w, 0);
        gradient.addColorStop(0, secondary);
        gradient.addColorStop(0.5, tint);
        gradient.addColorStop(1, secondary);
        if (decoration !== 'none') {
          const halo = ctx.createRadialGradient(point.position * w, h * 0.5, 0, point.position * w, h * 0.5, h * 1.6);
          halo.addColorStop(0, tint);
          halo.addColorStop(1, 'transparent');
          ctx.fillStyle = halo;
          ctx.globalAlpha = glow * 0.32;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.strokeStyle = gradient;
        for (let j = 0; j < count; j++) {
          ctx.globalAlpha = 0.29 + (0.65 * j) / count;
          ctx.lineWidth = 1 + j / count;
          ctx.beginPath();
          for (let pixel = 0; pixel <= w + 3; pixel += 3) {
            const t = pixel / w,
              phase = t * Math.max(1, size) * Math.PI,
              band = j / count;
            const u = Math.max(0, t * size - 0.5),
              left = Math.floor(u),
              blend = (1 - Math.cos(Math.PI * (u - left))) / 2;
            const a = Number(density[left] ?? 1),
              b = Number(density[left + 1] ?? a);
            const amp = 0.13 + 0.08 * (a + (b - a) * blend);
            const influence = hover && !still ? response * Math.exp(-65 * (t - 0.5 - x) ** 2) * y * 0.6 : 0;
            const carrier =
              mode === 'pulse'
                ? Math.sin(phase * 3 - clock * 2 + band * 2) * Math.pow(Math.sin(phase * 2), 4)
                : Math.cos(phase);
            const flow =
              carrier *
              (amp * Math.sin(clock * 1.3 + band * 3.9 + t * 8) + influence + 0.09 * Math.cos(t * 19 - clock + band));
            ctx.lineTo(pixel, h * (0.5 + Math.tanh(flow * intensity * 2) * 0.46));
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (let j = 0; j < size; j++) {
          const cx = ((j + 0.5) * w) / size;
          ctx.beginPath();
          ctx.arc(cx, h * 0.5, j === highlight ? 7 : 4, 0, 7);
          ctx.fillStyle = j === current ? tint : '#14151a';
          ctx.strokeStyle = tint;
          ctx.lineWidth = 2;
          ctx.fill();
          ctx.stroke();
          if (j === current) {
            ctx.globalAlpha = 0.52;
            ctx.beginPath();
            ctx.arc(cx, h * 0.5, 13 + 3 * Math.sin(clock * 3), 0, 7);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }

        ctx.restore();
        if (pattern && grain) {
          ctx.globalAlpha = grain * 0.15;
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }
      }
      if (!still) wake();
    };
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      wake();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(wake);
    resize.observe(canvas);
    function move(e: PointerEvent) {
      hover = true;
      const rect = canvas!.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
    }
    function leave() {
      hover = false;
      px = py = 0;
    }
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    motion.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', wake);
    };
  }, [
    theme,
    accent,
    decoration,
    mode,
    secondary,
    strands,
    speed,
    intensity,
    response,
    glow,
    grain,
    size,
    current,
    highlight,
    density,
  ]);
  const vars = { '--evs-secondary': secondary, '--evs-accent-prop': accent, minHeight: height } as CSSProperties;
  const titleId = uid + '-t';
  const usedTracks = trackList.filter((t) => items.some((i) => i.s.track === t.id));
  const realCount = dayItems.filter((i) => !i.isBreak).length;

  const sessionRow = (i: Item) => {
    const on = starSet.has(i.s.id);
    const live = nowT !== null && i.t0 <= nowT && (i.t1 === null ? false : nowT < i.t1);
    const past = nowT !== null && i.t1 !== null && i.t1 <= nowT;
    const mins = i.t1 === null ? null : Math.round((i.t1 - i.t0) / MIN);
    const when = fmt.time(i.t0) + (i.t1 !== null ? '–' + fmt.time(i.t1) : '');
    const hId = uid + '-s-' + i.s.id;
    if (i.isBreak)
      return (
        <li key={i.s.id} className="cg-evs__break">
          <span className="cg-evs__break-rule" aria-hidden="true" />
          <span className="cg-evs__break-text">
            <strong>{i.s.title}</strong>
            <span>
              <time dateTime={i.s.start}>{when}</time>
              {i.s.room ? ' · ' + i.s.room : ''}
            </span>
          </span>
          <span className="cg-evs__break-rule" aria-hidden="true" />
        </li>
      );
    const clash = clashes.get(i.s.id);
    return (
      <li
        key={i.s.id}
        className="cg-evs__session"
        data-tone={i.tone}
        data-starred={on || undefined}
        data-live={live || undefined}
        data-past={past || undefined}
      >
        <div className="cg-evs__body">
          <p className="cg-evs__meta">
            {i.track && (
              <span className="cg-evs__track">
                <Glyph tone={i.tone} />
                {i.track}
              </span>
            )}
            <time className="cg-evs__when" dateTime={i.s.start}>
              {when}
            </time>
            {i.s.room && <span className="cg-evs__room">{i.s.room}</span>}
            {live && <span className="cg-evs__live">On now</span>}
            {past && <span className="cg-evs__ended">Ended</span>}
          </p>
          <h4 id={hId} className="cg-evs__name">
            {i.s.title}
          </h4>
          {(i.s.description || !!i.s.speakers?.length) && (
            <button
              type="button"
              className="cg-evs__expand"
              aria-expanded={expanded.includes(i.s.id)}
              aria-controls={hId + '-details'}
              onClick={() =>
                setExpanded((old) => (old.includes(i.s.id) ? old.filter((id) => id !== i.s.id) : [...old, i.s.id]))
              }
            >
              {expanded.includes(i.s.id)
                ? 'Hide details −'
                : (i.s.speakers?.map((p) => p.name).join(', ') || 'Session details') + ' +'}
            </button>
          )}
          <div className="cg-evs__more" id={hId + '-details'} aria-hidden={!expanded.includes(i.s.id)}>
            <div>
              {i.s.speakers && i.s.speakers.length > 0 && (
                <ul className="cg-evs__people" aria-label="Speakers">
                  {i.s.speakers.map((p, k) => (
                    <li key={k}>
                      <span className="cg-evs__avatar" aria-hidden="true">
                        {p.name
                          .split(/\\s+/)
                          .slice(0, 2)
                          .map((w) => w.charAt(0))
                          .join('')}
                      </span>
                      <span>
                        <strong>{p.name}</strong>
                        {p.role && <span className="cg-evs__role">{p.role}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {i.s.description && <p className="cg-evs__desc">{i.s.description}</p>}
            </div>
          </div>
          {clash && on && (
            <p className="cg-evs__clash">
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                <path d="M8 1.8 15 14H1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8 6.2v3.6M8 11.6v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span>{'Overlaps with ' + clash.map((t) => '“' + t + '”').join(', ')}</span>
            </p>
          )}
        </div>
        <div className="cg-evs__stub">
          <span className="cg-evs__dur" aria-hidden="true">
            {mins === null ? '·' : duration(mins)}
          </span>
          <button type="button" className="cg-evs__save" aria-pressed={on} onClick={() => toggle(i)}>
            <span className="cg-evs__hole" aria-hidden="true">
              <span className="cg-evs__chad" />
            </span>
            <Star />
            <span className="cg-evs__save-text">
              Save<span className="cg-evs__sr">{' ' + i.s.title}</span>
            </span>
          </button>
        </div>
      </li>
    );
  };

  return (
    <section
      className={'cg-evs ' + className}
      data-theme={theme}
      data-decoration={decoration}
      style={vars}
      aria-labelledby={titleId}
    >
      <header className="cg-evs__head">
        <div className="cg-evs__kicker">
          {kicker && <span className="cg-evs__eyebrow">{kicker}</span>}
          {shownNote && <span className="cg-evs__note">{shownNote}</span>}
        </div>
        <h2 id={titleId} className="cg-evs__title">
          {title}
        </h2>
        {desc && <p className="cg-evs__text">{desc}</p>}
      </header>
      <div className="cg-evs__signal" hidden={!size}>
        <div style={{ position: 'relative', minWidth: Math.min(size * 50, 3600) }}>
          <canvas ref={canvasRef} className="cg-evs__art" aria-hidden="true" />
          <div className="cg-evs__stops" role="group" aria-label="Jump to a time">
            {slots.map((slot, index) => (
              <button
                type="button"
                key={slot.t0}
                aria-label={fmt.time(slot.t0) + ' ' + slot.list.map((x) => x.s.title).join(', ')}
                data-current={index === current || undefined}
                onFocus={() => setInspect(slot.t0)}
                onBlur={() => setInspect(null)}
                onPointerEnter={() => setInspect(slot.t0)}
                onPointerLeave={() => setInspect(null)}
                onClick={() => jump(index)}
              >
                <span>{fmt.time(slot.t0)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>{' '}
      {size > 0 && (
        <p className="cg-evs__readout">
          {summary ? (
            <>
              <strong>
                {highlight === current ? 'On now' : 'Jump to'} · {fmt.time(summary.t0)}
              </strong>{' '}
              {summary.list.map((x) => x.s.title).join(' / ')}
            </>
          ) : (
            'Choose a time to jump to a session'
          )}
        </p>
      )}
      {dayList.length === 0 ? (
        <p className="cg-evs__empty">The programme will be announced soon.</p>
      ) : (
        <>
          <div className="cg-evs__days" role="tablist" aria-label={title + ': days'} onKeyDown={onTabKey}>
            {dayList.map((d, i) => {
              const sel = d.date === active;
              const n = items.filter((x) => x.day === d.date && !x.isBreak && starSet.has(x.s.id)).length;
              return (
                <button
                  key={d.date}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={uid + '-tab' + i}
                  type="button"
                  role="tab"
                  className="cg-evs__day"
                  aria-selected={sel}
                  aria-controls={uid + '-panel' + i}
                  tabIndex={sel ? 0 : -1}
                  onClick={() => pickDay(i, false)}
                >
                  <span className="cg-evs__ticket">
                    <span className="cg-evs__wd">{fmt.weekday(d.date)}</span>
                    <span className="cg-evs__dn">{fmt.dayNum(d.date)}</span>
                    <span className="cg-evs__mo">{fmt.month(d.date)}</span>
                    {d.label && <span className="cg-evs__dl">{d.label}</span>}
                    {n > 0 && <span className="cg-evs__dstar">{'★ ' + n + ' starred'}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="cg-evs__tools">
            {usedTracks.length > 0 && (
              <div className="cg-evs__chips" role="group" aria-label="Filter by track">
                <button
                  type="button"
                  className="cg-evs__chip"
                  aria-pressed={filter.length === 0}
                  onClick={() => setFilterTo([])}
                >
                  All tracks
                </button>
                {usedTracks.map((t) => {
                  const tone = trackList.indexOf(t) % TONES;
                  const on = filter.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className="cg-evs__chip"
                      data-tone={tone}
                      aria-pressed={on}
                      onClick={() => setFilterTo(on ? filter.filter((x) => x !== t.id) : [...filter, t.id])}
                    >
                      <Glyph tone={tone} />
                      {t.name}
                    </button>
                  );
                })}
              </div>
            )}
            <button
              type="button"
              className="cg-evs__mine"
              aria-pressed={mine}
              onClick={() => {
                if (!mine && !dayItems.some((x) => starSet.has(x.s.id))) {
                  const first = items.find((x) => starSet.has(x.s.id));
                  if (first) setPicked(first.day);
                }
                setMine(!mine);
                setFilterTo(filter, !mine);
              }}
            >
              <Star />
              My schedule
              <span className="cg-evs__count">{myCount}</span>
            </button>
          </div>

          {dayList.map((d, i) => (
            <div
              key={d.date}
              id={uid + '-panel' + i}
              role="tabpanel"
              aria-labelledby={uid + '-tab' + i}
              className="cg-evs__panel"
              hidden={d.date !== active}
              tabIndex={d.date === active && shown.every((x) => x.isBreak) ? 0 : undefined}
            >
              {d.date === active && (
                <>
                  <h3 className="cg-evs__dayhead">
                    {fmt.long(d.date)}
                    <span>
                      {(mine || filter.length ? shown.filter((x) => !x.isBreak).length + ' of ' : '') +
                        realCount +
                        (realCount === 1 ? ' session' : ' sessions')}
                    </span>
                  </h3>
                  {slots.length === 0 ? (
                    <div className="cg-evs__none">
                      <p>
                        {realCount === 0
                          ? 'No sessions on this day yet.'
                          : mine
                            ? 'Nothing starred on this day yet. Use Save on a session to add it to My schedule.'
                            : 'No sessions in the chosen tracks on this day.'}
                      </p>
                      {realCount > 0 && (mine || filter.length > 0) && (
                        <button
                          type="button"
                          className="cg-evs__chip"
                          onClick={() => {
                            setMine(false);
                            setFilterTo([], false);
                          }}
                        >
                          Show all sessions
                        </button>
                      )}
                    </div>
                  ) : (
                    <ol className="cg-evs__slots">
                      {slots.map((slot, k) => (
                        <li id={uid + '-slot-' + k} tabIndex={-1} key={slot.t0} className="cg-evs__slot-wrap">
                          {k === nowIndex && nowT !== null && <NowLine time={fmt.time(nowT)} iso={displayNow ?? ''} />}
                          <div className="cg-evs__slot">
                            <p className="cg-evs__at">
                              <time dateTime={slot.list[0]?.s.start}>{fmt.time(slot.t0)}</time>
                              {slot.list.filter((x) => !x.isBreak).length > 1 && (
                                <span>{slot.list.filter((x) => !x.isBreak).length + ' at once'}</span>
                              )}
                            </p>
                            <ul className="cg-evs__list">{slot.list.map(sessionRow)}</ul>
                          </div>
                        </li>
                      ))}
                      {nowIndex === slots.length && nowT !== null && (
                        <li className="cg-evs__slot-wrap">
                          <NowLine time={fmt.time(nowT)} iso={displayNow ?? ''} />
                        </li>
                      )}
                    </ol>
                  )}
                </>
              )}
            </div>
          ))}
          <p className="cg-evs__tz">{'Times shown in ' + zone(timeZone).replace(/_/g, ' ') + '.'}</p>
        </>
      )}
      <p className="cg-evs__sr" role="status" aria-live="polite">
        {msg}
      </p>
    </section>
  );
}

function NowLine({ time, iso }: { time: string; iso: string }) {
  return (
    <p className="cg-evs__now">
      <span className="cg-evs__now-tag">
        Now <time dateTime={iso}>{time}</time>
      </span>
      <span className="cg-evs__now-line" aria-hidden="true" />
    </p>
  );
}
`;export{e as default};