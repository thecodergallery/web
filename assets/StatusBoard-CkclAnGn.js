var e=`import { useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import './StatusBoard.css';

export type ServiceStatus = 'operational' | 'degraded' | 'partial' | 'major' | 'maintenance';

/** One day of a service's history. */
export interface StatusDay {
  /** 'YYYY-MM-DD'. Without it, days line up from the end of the list (last item = end date). */
  date?: string;
  status: ServiceStatus;
  /** Uptime that day, 0–100. Days without it are left out of the uptime average. */
  uptime?: number;
  /** Short note shown in the day's details. */
  note?: string;
}

export interface StatusService {
  id: string;
  name: string;
  description?: string;
  /** Status right now. Defaults to the last day's status. */
  status?: ServiceStatus;
  /** Daily history, oldest first. A plain status string is a day without uptime. */
  history?: (StatusDay | ServiceStatus)[];
}

export interface StatusIncident {
  id: string;
  title: string;
  impact: ServiceStatus;
  /** ISO date-time, e.g. '2026-12-02T14:05:00Z'. */
  start: string;
  /** ISO date-time. Leave out while the incident is ongoing. */
  end?: string;
  /** Ids of the affected services. */
  services?: string[];
  /** Latest state, e.g. 'Resolved', 'Monitoring'. */
  state?: string;
  summary?: string;
}

/**
 * StatusBoard — a status page section: an overall banner, one row per service
 * with its current status and a daily uptime skyline (the worse a day, the
 * lower its bar), and the incident history. Every status is an icon plus
 * text, every day is reachable by keyboard, mouse and touch with a detail
 * panel. Dates come from props, never the clock. Steel accent, zero
 * dependencies besides React.
 */
export interface StatusBoardProps {
  title?: string;
  /** Line under the title. Defaults to one that names the number of days. */
  description?: string;
  /** Small pill by the title, e.g. 'Sample data'. Defaults to that with the sample services. */
  note?: string;
  services?: StatusService[];
  incidents?: StatusIncident[];
  /** Days of history to show. On narrow screens only the last 30 are drawn. */
  days?: number;
  /** Last day shown, 'YYYY-MM-DD'. Defaults to the newest date in the data. */
  endDate?: string;
  /** Fixed locale for dates and numbers, so server and client print the same text. */
  locale?: string;
  /** Time zone for incident times. */
  timeZone?: string;
  /** Rename the statuses, e.g. for another language. */
  statusLabels?: Partial<Record<ServiceStatus, string>>;
  /** How many incidents to list. */
  incidentLimit?: number;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated Has no effect: the board no longer draws a glow or scan lines. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const LABELS: Record<ServiceStatus, string> = {
  operational: 'Operational',
  degraded: 'Degraded performance',
  partial: 'Partial outage',
  major: 'Major outage',
  maintenance: 'Under maintenance',
};
const BANNER: Record<ServiceStatus, string> = {
  operational: 'All systems operational',
  degraded: 'Some systems are degraded',
  partial: 'Partial outage',
  major: 'Major outage',
  maintenance: 'Maintenance in progress',
};
const RANK: Record<ServiceStatus, number> = { operational: 0, maintenance: 1, degraded: 2, partial: 3, major: 4 };
const STATUSES: ServiceStatus[] = ['operational', 'degraded', 'partial', 'major', 'maintenance'];
const isStatus = (s: unknown): s is ServiceStatus => typeof s === 'string' && s in RANK;

const DAY = 86_400_000;
/** Bars drawn on narrow screens; must match the CSS. */
const NARROW = 30;

function parseDay(s: string | undefined): number | null {
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isFinite(t) ? t : null;
}
const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);
const parseTime = (s: string | undefined) => {
  const t = s ? Date.parse(s) : NaN;
  return Number.isFinite(t) ? t : null;
};

function Icon({ status }: { status: ServiceStatus | null }) {
  const p = { viewBox: '0 0 20 20', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
  switch (status) {
    case 'operational':
      return (
        <svg {...p}>
          <circle cx="10" cy="10" r="7.5" />
          <path d="m6.6 10.2 2.3 2.3 4.6-4.8" />
        </svg>
      );
    case 'degraded':
      return (
        <svg {...p}>
          <circle cx="10" cy="10" r="7.5" />
          <path d="M6 11.5c1.3-2.4 2.7-2.4 4 0s2.7 2.4 4 0" />
        </svg>
      );
    case 'partial':
      return (
        <svg {...p}>
          <path d="M10 2.8 18 16.5H2z" />
          <path d="M10 8v3.6M10 14h0" />
        </svg>
      );
    case 'major':
      return (
        <svg {...p}>
          <path d="M6.9 2.5h6.2l4.4 4.4v6.2l-4.4 4.4H6.9l-4.4-4.4V6.9z" />
          <path d="m7.5 7.5 5 5m0-5-5 5" />
        </svg>
      );
    case 'maintenance':
      return (
        <svg {...p}>
          <path d="M12.6 3.2a3.6 3.6 0 0 0-4 4.9L3.4 13.3a1.6 1.6 0 0 0 2.3 2.3l5.2-5.2a3.6 3.6 0 0 0 4.9-4l-2.2 2.1-2-.5-.5-2z" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <circle cx="10" cy="10" r="7.5" strokeDasharray="2.5 2.5" />
        </svg>
      );
  }
}

interface Cell {
  date: string | null;
  status: ServiceStatus | null;
  uptime: number | null;
  note: string;
}

/* ------- Sample data: fictional services and incidents, not real ones ------- */
const SAMPLE_END = '2026-12-16';
const SAMPLE_INCIDENTS: StatusIncident[] = [
  { id: 'i5', title: 'Delayed webhook deliveries', impact: 'degraded', start: '2026-12-16T08:12:00Z', services: ['webhooks'], state: 'Monitoring', summary: 'A backlog in one queue delays deliveries by up to four minutes. A fix is rolling out.' },
  { id: 'i4', title: 'Elevated API error rates', impact: 'partial', start: '2026-12-02T14:05:00Z', end: '2026-12-02T15:47:00Z', services: ['api', 'dashboard'], state: 'Resolved', summary: 'A bad configuration push made about 8% of requests fail. It was rolled back.' },
  { id: 'i3', title: 'Planned database upgrade', impact: 'maintenance', start: '2026-11-23T02:00:00Z', end: '2026-11-23T04:00:00Z', services: ['database'], state: 'Completed' },
  { id: 'i2', title: 'Edge network outage in one region', impact: 'major', start: '2026-11-07T19:20:00Z', end: '2026-11-07T20:02:00Z', services: ['cdn'], state: 'Resolved', summary: 'An upstream provider lost power. Traffic was moved to other regions.' },
  { id: 'i1', title: 'Slow dashboard loads', impact: 'degraded', start: '2026-10-14T10:30:00Z', end: '2026-10-14T11:15:00Z', services: ['dashboard'], state: 'Resolved' },
];

function sampleHistory(id: string): StatusDay[] {
  const end = parseDay(SAMPLE_END) ?? 0;
  const out: StatusDay[] = [];
  for (let i = 89; i >= 0; i--) out.push({ date: dayKey(end - i * DAY), status: 'operational', uptime: 100 });
  for (const inc of SAMPLE_INCIDENTS) {
    if (!inc.services?.includes(id)) continue;
    const s = parseTime(inc.start) ?? 0;
    const day = out.find((d) => d.date === dayKey(s - (s % DAY)));
    if (!day) continue;
    const minutes = inc.end ? ((parseTime(inc.end) ?? s) - s) / 60_000 : 0;
    day.status = inc.impact;
    day.uptime = inc.impact === 'major' || inc.impact === 'partial' ? Math.round((100 - (minutes / 1440) * 100) * 100) / 100 : 100;
    day.note = inc.title;
  }
  return out;
}

const SAMPLE_SERVICES: StatusService[] = [
  { id: 'api', name: 'Public API', description: 'REST and GraphQL endpoints' },
  { id: 'dashboard', name: 'Dashboard', description: 'The web app' },
  { id: 'webhooks', name: 'Webhooks' },
  { id: 'database', name: 'Managed database' },
  { id: 'cdn', name: 'Edge network (CDN)' },
  { id: 'email', name: 'Email delivery' },
].map((s) => ({ ...s, history: sampleHistory(s.id) }));

export default function StatusBoard({
  title = 'System status',
  description,
  note,
  services = SAMPLE_SERVICES,
  incidents = SAMPLE_INCIDENTS,
  days = 90,
  endDate,
  locale = 'en-US',
  timeZone = 'UTC',
  statusLabels,
  incidentLimit = 10,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: StatusBoardProps) {
  const uid = useId();
  const n = Math.max(1, Math.min(365, Math.round(days) || 90));
  const label = (s: ServiceStatus) => statusLabels?.[s] ?? LABELS[s];
  const shownNote = note ?? (services === SAMPLE_SERVICES ? 'Sample data' : '');
  const desc = description ?? 'Live health of every service, ' + n + ' days of uptime and what went wrong.';

  const fmt = useMemo(() => {
    const day = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });
    const time = new Intl.DateTimeFormat(locale, { timeZone, month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });
    const keyParts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
    const pct = new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return {
      day: (key: string) => {
        const t = parseDay(key);
        return t === null ? key : day.format(t);
      },
      time: (iso: string) => {
        const t = parseTime(iso);
        return t === null ? iso : time.format(t);
      },
      /** Calendar day of an instant in the board's time zone. */
      key: (t: number) => {
        const parts = keyParts.formatToParts(t);
        const get = (type: string) => parts.find((x) => x.type === type)?.value ?? '';
        return get('year') + '-' + get('month') + '-' + get('day');
      },
      pct: (v: number) => pct.format(v / 100),
    };
  }, [locale, timeZone]);

  // The last day: from the prop, else the newest date in the data. Never the clock.
  const end = useMemo(() => {
    const given = parseDay(endDate);
    if (given !== null) return given;
    let best: number | null = null;
    for (const s of services) for (const d of s.history ?? []) {
      const t = typeof d === 'string' ? null : parseDay(d.date);
      if (t !== null && (best === null || t > best)) best = t;
    }
    for (const i of incidents) {
      const t = parseTime(i.end ?? i.start);
      const k = t === null ? null : parseDay(fmt.key(t));
      if (k !== null && (best === null || k > best)) best = k;
    }
    return best;
  }, [endDate, services, incidents, fmt]);

  const rows = useMemo(
    () =>
      services.map((s) => {
        const hist = s.history ?? [];
        const byDate = new Map<string, StatusDay>();
        for (const d of hist) if (typeof d !== 'string' && d.date) byDate.set(d.date.slice(0, 10), d);
        const cells: Cell[] = [];
        for (let i = 0; i < n; i++) {
          const date = end === null ? null : dayKey(end - (n - 1 - i) * DAY);
          let d: StatusDay | ServiceStatus | undefined = date ? byDate.get(date) : undefined;
          if (!d) {
            const cand = hist[hist.length - (n - i)];
            if (cand !== undefined && (typeof cand === 'string' || !cand.date)) d = cand;
          }
          const day: StatusDay | null = d === undefined ? null : typeof d === 'string' ? { status: d } : d;
          const uptime = day && typeof day.uptime === 'number' && Number.isFinite(day.uptime) ? Math.min(100, Math.max(0, day.uptime)) : null;
          cells.push({ date, status: day && isStatus(day.status) ? day.status : null, uptime, note: day?.note ?? '' });
        }
        const ups = cells.filter((c) => c.uptime !== null).map((c) => c.uptime ?? 0);
        const avg = ups.length ? ups.reduce((a, b) => a + b, 0) / ups.length : null;
        const last = cells[cells.length - 1]?.status ?? null;
        const now: ServiceStatus = isStatus(s.status) ? s.status : last ?? 'operational';
        return { service: s, cells, avg, now };
      }),
    [services, n, end],
  );

  const worst = rows.reduce<ServiceStatus | null>((w, r) => (w === null || RANK[r.now] > RANK[w] ? r.now : w), null);
  const affected = rows.filter((r) => r.now !== 'operational').length;

  const list = useMemo(() => {
    const sorted = incidents
      .map((i, idx) => ({ i, idx, t: parseTime(i.start) ?? -Infinity }))
      .sort((a, b) => b.t - a.t || a.idx - b.idx)
      .map((x) => x.i);
    return sorted.slice(0, Math.max(0, incidentLimit));
  }, [incidents, incidentLimit]);
  const byDay = useMemo(() => {
    const m = new Map<string, StatusIncident[]>();
    for (const i of incidents) {
      const t = parseTime(i.start);
      if (t === null) continue;
      const k = fmt.key(t);
      m.set(k, [...(m.get(k) ?? []), i]);
    }
    return m;
  }, [incidents, fmt]);
  const nameOf = (id: string) => services.find((s) => s.id === id)?.name ?? id;

  // Which day is open: one row at a time. Each row remembers its last day.
  const [active, setActive] = useState<{ row: number; day: number } | null>(null);
  const [memory, setMemory] = useState<Record<number, number>>({});
  const firstVisible = useRef(0);
  const stripRefs = useRef(new Map<number, HTMLDivElement>());
  const tipRef = useRef<HTMLDivElement>(null);

  const dayOf = (row: number) => Math.min(n - 1, active?.row === row ? active.day : memory[row] ?? n - 1);
  const open = (row: number, day: number) => {
    const d = Math.max(firstVisible.current, Math.min(n - 1, day));
    setMemory((m) => (m[row] === d ? m : { ...m, [row]: d }));
    setActive((a) => (a && a.row === row && a.day === d ? a : { row, day: d }));
  };
  const measure = (strip: HTMLElement) => {
    const bars = strip.children;
    let first = 0;
    while (first < bars.length - 1 && (bars[first] as HTMLElement | undefined)?.getClientRects().length === 0) first++;
    firstVisible.current = first;
    return first;
  };
  const dayAt = (strip: HTMLElement, x: number) => {
    const first = firstVisible.current;
    const r = strip.getBoundingClientRect();
    const f = r.width > 0 ? (x - r.left) / r.width : 1;
    return first + Math.min(n - first - 1, Math.max(0, Math.floor(f * (n - first))));
  };

  // Place the detail panel over its day, kept inside the row.
  useLayoutEffect(() => {
    const tip = tipRef.current;
    const strip = active ? stripRefs.current.get(active.row) : undefined;
    const bar = active ? (strip?.children[active.day] as HTMLElement | undefined) : undefined;
    if (!tip || !strip || !bar) return;
    const place = () => {
      const w = strip.clientWidth;
      const x = bar.offsetLeft + bar.offsetWidth / 2;
      const tw = Math.min(tip.offsetWidth, w);
      const left = Math.max(0, Math.min(w - tw, x - tw / 2));
      tip.style.transform = 'translateX(' + left + 'px)';
      tip.style.setProperty('--stb-arrow', x - left + 'px');
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(strip);
    return () => ro.disconnect();
  }, [active]);

  const onKey = (row: number, e: KeyboardEvent<HTMLDivElement>) => {
    const first = measure(e.currentTarget);
    const cur = Math.max(first, dayOf(row));
    const step: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageUp: 7, PageDown: -7 };
    let next: number | null = null;
    if (e.key in step) next = cur + (step[e.key] ?? 0);
    else if (e.key === 'Home') next = first;
    else if (e.key === 'End') next = n - 1;
    else if (e.key === 'Escape' && active?.row === row) {
      e.preventDefault();
      setActive(null);
      return;
    }
    if (next === null) return;
    e.preventDefault();
    open(row, next);
  };
  const onPointer = (row: number, e: PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointerdown') {
      measure(e.currentTarget);
      if (e.pointerType !== 'mouse') e.currentTarget.focus({ preventScroll: true });
    } else if (e.pointerType !== 'mouse' && e.buttons === 0) return;
    open(row, dayAt(e.currentTarget, e.clientX));
  };

  const vars = { '--stb-accent-prop': accent } as CSSProperties;
  const titleId = uid + '-t';
  const incId = uid + '-inc';
  const startKey = end === null ? null : dayKey(end - (n - 1) * DAY);
  const narrowKey = end === null ? null : dayKey(end - (Math.min(n, NARROW) - 1) * DAY);
  const cellText = (c: Cell, i: number) => {
    const when = c.date ? fmt.day(c.date) : n - 1 - i === 0 ? 'Last day' : n - 1 - i + (n - 1 - i === 1 ? ' day ago' : ' days ago');
    const what = c.status ? label(c.status) : 'No data';
    return when + ': ' + what + (c.uptime !== null ? ', ' + fmt.pct(c.uptime) + ' uptime' : '');
  };

  return (
    <section id={id} data-mech="status-board" className={'cg-stb ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <header className="cg-stb__head">
        <div className="cg-stb__kicker">
          <span className="cg-stb__eyebrow">Status</span>
          {shownNote && <span data-m="tag" className="cg-stb__note">{shownNote}</span>}
        </div>
        <h2 id={titleId} className="cg-stb__title">
          {title}
        </h2>
        {desc && <p className="cg-stb__text">{desc}</p>}
      </header>

      <div data-m="pane" className="cg-stb__banner" data-status={worst ?? undefined}>
        <span className="cg-stb__banner-icon">
          <Icon status={worst} />
        </span>
        <p className="cg-stb__banner-text">
          <strong>{worst ? BANNER[worst] : 'No services to show'}</strong>
          {rows.length > 0 && <span>{affected === 0 ? rows.length + (rows.length === 1 ? ' service' : ' services') + ' running normally' : affected + ' of ' + rows.length + (rows.length === 1 ? ' service' : ' services') + ' affected'}</span>}
        </p>
        {end !== null && (
          <p className="cg-stb__asof">
            Data up to <time dateTime={dayKey(end)}>{fmt.day(dayKey(end))}</time>
          </p>
        )}
      </div>

      {rows.length > 0 && (
        <>
          <div className="cg-stb__axis" aria-hidden="true">
            <span className={n > NARROW ? 'cg-stb__axis-wide' : undefined}>{startKey ? fmt.day(startKey) : n + ' days ago'}</span>
            {n > NARROW && <span className="cg-stb__axis-narrow">{narrowKey ? fmt.day(narrowKey) : NARROW + ' days ago'}</span>}
            <span className="cg-stb__axis-line" />
            <span>{end !== null ? fmt.day(dayKey(end)) : 'Latest'}</span>
          </div>
          <ul data-m="pane" className="cg-stb__services" aria-label="Services">
            {rows.map((r, ri) => {
              const sel = dayOf(ri);
              const shown = active?.row === ri;
              const cell = r.cells[sel];
              const dayIncidents = cell?.date ? (byDay.get(cell.date) ?? []).filter((i) => !i.services || i.services.includes(r.service.id)) : [];
              return (
                <li key={r.service.id + '-' + ri} className="cg-stb__row">
                  <div className="cg-stb__row-head">
                    <h3 className="cg-stb__name">{r.service.name}</h3>
                    <span data-m="tag" className="cg-stb__pill" data-status={r.now}>
                      <Icon status={r.now} />
                      {label(r.now)}
                    </span>
                    <span className="cg-stb__uptime">{r.avg === null ? 'No uptime data' : fmt.pct(r.avg) + ' uptime, ' + n + ' days'}</span>
                  </div>
                  {r.service.description && <p className="cg-stb__desc">{r.service.description}</p>}
                  <div className="cg-stb__strip-wrap">
                    <div
                      ref={(el) => {
                        if (el) stripRefs.current.set(ri, el);
                        else stripRefs.current.delete(ri);
                      }}
                      className="cg-stb__strip"
                      tabIndex={0}
                      role="slider"
                      aria-label={r.service.name + ', daily status'}
                      aria-valuemin={1}
                      aria-valuemax={n}
                      aria-valuenow={sel + 1}
                      aria-valuetext={cell ? cellText(cell, sel) + (dayIncidents.length ? ', ' + dayIncidents.length + (dayIncidents.length === 1 ? ' incident' : ' incidents') : '') : undefined}
                      aria-describedby={uid + '-help'}
                      onKeyDown={(e) => onKey(ri, e)}
                      onFocus={(e) => {
                        measure(e.currentTarget);
                        open(ri, sel);
                      }}
                      onBlur={() => setActive((a) => (a?.row === ri ? null : a))}
                      onPointerDown={(e) => onPointer(ri, e)}
                      onPointerMove={(e) => onPointer(ri, e)}
                      onPointerEnter={(e) => measure(e.currentTarget)}
                      onPointerLeave={(e) => {
                        if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget) setActive((a) => (a?.row === ri ? null : a));
                      }}
                    >
                      {r.cells.map((c, i) => (
                        <span key={i} data-status={c.status ?? 'none'} data-active={(shown && i === sel) || undefined} />
                      ))}
                    </div>
                    {shown && cell && (
                      <div data-m="drop" ref={tipRef} className="cg-stb__tip" aria-hidden="true">
                        <span className="cg-stb__tip-date">{cell.date ? fmt.day(cell.date) : cellText(cell, sel).split(':')[0]}</span>
                        <span className="cg-stb__tip-status" data-status={cell.status ?? 'none'}>
                          <Icon status={cell.status} />
                          {cell.status ? label(cell.status) : 'No data'}
                        </span>
                        <span className="cg-stb__tip-uptime">{cell.uptime !== null ? fmt.pct(cell.uptime) + ' uptime' : 'Uptime not recorded'}</span>
                        {(cell.note || dayIncidents.length > 0) && <span className="cg-stb__tip-note">{dayIncidents.length ? dayIncidents.map((i) => i.title).join(' · ') : cell.note}</span>}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <p id={uid + '-help'} className="cg-stb__help">
            Arrow keys move between days. Home and End jump to the first and last day.
          </p>
          <ul className="cg-stb__legend" aria-label="Legend">
            {STATUSES.map((s) => (
              <li key={s} data-status={s}>
                <span className="cg-stb__legend-bar" data-status={s} aria-hidden="true" />
                <Icon status={s} />
                {label(s)}
              </li>
            ))}
          </ul>
        </>
      )}
      {rows.length === 0 && <p className="cg-stb__empty">No services have been added yet.</p>}

      <div data-m="pane" className="cg-stb__incidents">
        <h3 id={incId} className="cg-stb__inc-title">
          Incident history
        </h3>
        {list.length === 0 ? (
          <p className="cg-stb__empty">{'No incidents in the last ' + n + (n === 1 ? ' day.' : ' days.')}</p>
        ) : (
          <ol className="cg-stb__inc-list" aria-labelledby={incId}>
            {list.map((i) => {
              const s = parseTime(i.start);
              const e = parseTime(i.end);
              const mins = s !== null && e !== null && e >= s ? Math.round((e - s) / 60_000) : null;
              const dur = mins === null ? null : mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');
              const impact = isStatus(i.impact) ? i.impact : 'degraded';
              return (
                <li key={i.id} className="cg-stb__inc" data-status={impact} data-ongoing={!i.end || undefined}>
                  <span data-m="lamp" className="cg-stb__inc-node" aria-hidden="true">
                    <Icon status={impact} />
                  </span>
                  <div className="cg-stb__inc-body">
                    <h4 className="cg-stb__inc-name">{i.title}</h4>
                    <p className="cg-stb__inc-meta">
                      <span data-m="tag" className="cg-stb__pill" data-status={impact}>
                        <Icon status={impact} />
                        {label(impact)}
                      </span>
                      <span className="cg-stb__inc-state">{i.state ?? (i.end ? 'Resolved' : 'Ongoing')}</span>
                    </p>
                    <p className="cg-stb__inc-when">
                      <time dateTime={i.start} suppressHydrationWarning>{fmt.time(i.start)}</time>
                      {i.end ? (
                        <>
                          {' to '}
                          <time dateTime={i.end} suppressHydrationWarning>{fmt.time(i.end)}</time>
                          {dur && <span className="cg-stb__inc-dur">{' (' + dur + ')'}</span>}
                        </>
                      ) : (
                        <span className="cg-stb__inc-dur"> · ongoing</span>
                      )}
                    </p>
                    {i.services && i.services.length > 0 && <p className="cg-stb__inc-affects">{'Affected: ' + i.services.map(nameOf).join(', ')}</p>}
                    {i.summary && <p className="cg-stb__inc-summary">{i.summary}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
`;export{e as default};