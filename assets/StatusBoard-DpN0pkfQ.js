var e=`import { useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='status-board'] {
  --m-a: var(--stb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='status-board'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
}
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "relative box-border w-full max-w-full min-w-0 @container isolate [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] bg-[color:var(--stb-bg)] text-[color:var(--stb-fg)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--stb-accent:var(--cg-accent,var(--stb-accent-prop,#ff5a1f))] [--stb-focus:var(--cg-focus,var(--stb-fg))] [--stb-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--stb-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--stb-c:var(--stb-muted)] [--stb-h:1] data-[theme=dark]:[--stb-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--stb-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--stb-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--stb-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--stb-raised:#141414] data-[theme=dark]:[--stb-tint:rgb(255_255_255/0.04)] data-[theme=dark]:[--stb-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=dark]:[--stb-ok:#5a5a5a] data-[theme=dark]:[--stb-deg:#d4a72c] data-[theme=dark]:[--stb-part:#e07b39] data-[theme=dark]:[--stb-major:#e5484d] data-[theme=dark]:[--stb-maint:var(--stb-accent)] data-[theme=light]:[--stb-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--stb-fg:var(--cg-fg,#101011)] data-[theme=light]:[--stb-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--stb-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--stb-raised:#ffffff] data-[theme=light]:[--stb-tint:rgb(0_0_0/0.035)] data-[theme=light]:[--stb-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--stb-ok:#b0b0b0] data-[theme=light]:[--stb-deg:#946800] data-[theme=light]:[--stb-part:#b35309] data-[theme=light]:[--stb-major:#c5282d] data-[theme=light]:[--stb-maint:var(--stb-accent)] [&_[role=slider]>span]:flex-[1_1_0] [&_[role=slider]>span]:min-w-0 [&_[role=slider]>span]:box-border [&_[role=slider]>span]:h-[calc(var(--stb-h)*100%)] [&_[role=slider]>span]:rounded-[1px] [&_[role=slider]>span]:bg-[color:var(--stb-c)] [&_[role=slider]>span]:[transition:transform_.18s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[&_[role=slider]>span]:[transition:none] [&_[role=slider]>[data-status=maintenance]]:[background:repeating-linear-gradient(135deg,var(--stb-c)_0_2px,transparent_2px_4px)] [&_[role=slider]>[data-status=maintenance]]:[box-shadow:inset_0_0_0_1px_var(--stb-c)] [&_[role=slider]>[data-status=none]]:bg-transparent [&_[role=slider]>[data-status=none]]:border [&_[role=slider]>[data-status=none]]:border-dashed [&_[role=slider]>[data-status=none]]:border-[color:var(--stb-muted)] [&_[role=slider]>[data-active]]:outline-2 [&_[role=slider]>[data-active]]:outline-offset-1 [&_[role=slider]>[data-active]]:outline-[color:var(--stb-fg)] [&_[role=slider]>[data-active]]:[transform:translateY(-3px)] @max-[640px]:[&_[role=slider]>span:nth-last-child(n+31)]:hidden forced-colors:[&_[role=slider]>span]:[forced-color-adjust:none] forced-colors:[&_[role=slider]>span]:bg-[CanvasText] forced-colors:[&_[role=slider]>[data-status=maintenance]]:[background:repeating-linear-gradient(135deg,CanvasText_0_2px,transparent_2px_4px)] forced-colors:[&_[role=slider]>[data-status=maintenance]]:[box-shadow:inset_0_0_0_1px_CanvasText] forced-colors:[&_[role=slider]>[data-status=none]]:bg-transparent forced-colors:[&_[role=slider]>[data-status=none]]:border-[GrayText] forced-colors:[&_[role=slider]>[data-active]]:outline-[Highlight] [&_[data-status=operational]]:[--stb-c:var(--stb-ok)] [&_[data-status=operational]]:[--stb-h:1] [&_[data-status=degraded]]:[--stb-c:var(--stb-deg)] [&_[data-status=degraded]]:[--stb-h:0.72] [&_[data-status=partial]]:[--stb-c:var(--stb-part)] [&_[data-status=partial]]:[--stb-h:0.5] [&_[data-status=major]]:[--stb-c:var(--stb-major)] [&_[data-status=major]]:[--stb-h:0.28] [&_[data-status=maintenance]]:[--stb-c:var(--stb-maint)] [&_[data-status=maintenance]]:[--stb-h:1]",
  head: "grid gap-2.5 max-w-[680px] mb-6",
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",
  eyebrow: "inline-flex items-center gap-2.5 text-[color:var(--stb-muted)] text-[14px] font-medium leading-[1.3] before:content-[''] before:flex-none before:size-1.5 before:rounded-full before:bg-[color:var(--stb-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  note: "py-0.5 px-2 border border-[color:var(--stb-border)] rounded-[6px] text-[color:var(--stb-muted)] text-[13px] font-medium leading-[1.5]",
  title: "m-0 [font-family:var(--stb-display)] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold leading-[1.08] tracking-[-0.03em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[60ch] text-[color:var(--stb-muted)] text-[15.5px] leading-[1.6] [overflow-wrap:anywhere]",
  banner: "group/bn flex flex-wrap items-center gap-x-4 gap-y-3 mb-8 py-4 px-[18px] border border-[color:var(--stb-border)] rounded-[10px]",
  bannerIcon: "grid place-items-center flex-none size-9 border border-[color:var(--stb-border)] rounded-full bg-[color:var(--stb-bg)] text-[color:var(--stb-c)] group-data-[status=operational]/bn:text-[color:var(--stb-fg)] [&>svg]:size-5",
  bannerText: "grid gap-0.5 flex-[1_1_14em] min-w-0 m-0 [overflow-wrap:anywhere]",
  bannerStrong: "[font-family:var(--stb-display)] text-[17px] font-semibold leading-[1.3]",
  bannerSub: "text-[color:var(--stb-muted)] text-[13.5px] leading-[1.4]",
  asof: "m-0 text-[color:var(--stb-muted)] text-[13.5px] leading-[1.4] tabular-nums",
  axis: "flex items-center gap-2.5 mb-1 text-[color:var(--stb-muted)] text-[13px] leading-[1.3] tabular-nums",
  axisWide: "@max-[640px]:hidden",
  axisNarrow: "hidden @max-[640px]:inline",
  axisLine: "flex-1 min-w-3 border-t border-solid border-[color:var(--stb-border)] forced-colors:border-[CanvasText]",
  services: "m-0 p-0 list-none",
  row: "grid gap-2 min-w-0 pt-4 pb-3.5 border-b border-[color:var(--stb-border)]",
  rowHead: "flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0",
  name: "flex-[1_1_12ch] min-w-0 m-0 text-[15.5px] font-[550] leading-[1.35] [overflow-wrap:anywhere]",
  pill: "inline-flex items-center gap-1.5 py-[3px] pr-[9px] pl-[7px] border border-[color:var(--stb-border)] rounded-[6px] text-[color:var(--stb-fg)] text-[13px] font-medium leading-[1.25] [&_svg]:flex-none [&_svg]:text-[color:var(--stb-c)] data-[status=operational]:[&_svg]:text-[color:var(--stb-muted)]",
  uptime: "text-[color:var(--stb-muted)] text-[13px] leading-[1.4] tabular-nums",
  desc: "-mt-1 mb-0 text-[color:var(--stb-muted)] text-[13.5px] leading-[1.45] [overflow-wrap:anywhere]",
  stripWrap: "relative min-w-0",
  strip: "flex items-end gap-0.5 box-border h-11 pt-1.5 pb-1 rounded-[6px] cursor-default touch-pan-y [-webkit-tap-highlight-color:transparent] focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--stb-focus)] @max-[640px]:gap-[1.5px]",
  tip: "absolute bottom-[calc(100%+10px)] left-0 z-[5] grid gap-1 box-border w-max max-w-[min(280px,100%)] py-2.5 px-3 border border-[color:var(--stb-border)] rounded-[10px] bg-[color:var(--stb-raised)] [box-shadow:var(--stb-shadow)] pointer-events-none after:content-[''] after:absolute after:-bottom-1.5 after:left-[var(--stb-arrow,50%)] after:size-2.5 after:border-r after:border-b after:border-[color:var(--stb-border)] after:bg-[color:var(--stb-raised)] after:[transform:translateX(-50%)_rotate(45deg)]",
  tipDate: "text-[color:var(--stb-muted)] text-[13px] leading-[1.3] tabular-nums",
  tipStatus: "inline-flex items-center gap-1.5 text-[14px] font-[550] leading-[1.3] [&_svg]:flex-none [&_svg]:text-[color:var(--stb-c)] data-[status=operational]:[&_svg]:text-[color:var(--stb-muted)]",
  tipUptime: "text-[color:var(--stb-muted)] text-[13px] tabular-nums",
  tipNote: "max-w-[34ch] text-[13px] leading-[1.4] [overflow-wrap:anywhere]",
  help: "mt-3 mb-0 text-[color:var(--stb-muted)] text-[13px] leading-[1.4]",
  legend: "flex flex-wrap gap-x-[18px] gap-y-2 mt-2.5 mb-0 p-0 list-none",
  legendItem: "inline-flex items-center gap-1.5 text-[color:var(--stb-muted)] text-[13px] leading-[1.3] [&_svg]:flex-none [&_svg]:text-[color:var(--stb-c)]",
  legendBar: "flex-none box-border w-1.5 h-[calc(var(--stb-h)*18px)] self-end mb-px rounded-[1px] bg-[color:var(--stb-c)] data-[status=maintenance]:[background:repeating-linear-gradient(135deg,var(--stb-c)_0_2px,transparent_2px_4px)] data-[status=maintenance]:[box-shadow:inset_0_0_0_1px_var(--stb-c)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText] forced-colors:data-[status=maintenance]:[background:repeating-linear-gradient(135deg,CanvasText_0_2px,transparent_2px_4px)] forced-colors:data-[status=maintenance]:[box-shadow:inset_0_0_0_1px_CanvasText]",
  empty: "m-0 py-[18px] text-[color:var(--stb-muted)] text-[14.5px] leading-[1.5]",
  incidents: "mt-9",
  incTitle: "m-0 mb-1.5 text-[color:var(--stb-fg)] text-[14px] font-semibold leading-[1.3]",
  incList: "m-0 p-0 list-none",
  inc: "group relative grid grid-cols-[30px_minmax(0,1fr)] gap-3.5 py-3.5 before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-[14.5px] before:border-l before:border-[color:var(--stb-border)] first:before:top-[22px] last:before:bottom-[calc(100%-22px)] only:before:hidden forced-colors:before:border-[CanvasText]",
  incNode: "relative grid place-items-center box-border size-[30px] border border-solid border-[color:var(--stb-border)] rounded-full bg-[color:var(--stb-bg)] text-[color:var(--stb-c)] group-data-[ongoing]:border-[color:var(--stb-c)]",
  incBody: "grid gap-1.5 min-w-0",
  incName: "mt-1 mb-0 text-[15.5px] font-[550] leading-[1.35] [overflow-wrap:anywhere]",
  incMeta: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 m-0",
  incState: "text-[color:var(--stb-muted)] text-[13px] font-medium",
  incWhen: "m-0 text-[color:var(--stb-muted)] text-[13.5px] leading-[1.45] tabular-nums [overflow-wrap:anywhere]",
  incDur: "tabular-nums",
  incSummary: "m-0 max-w-[70ch] text-[14.5px] leading-[1.55] [overflow-wrap:anywhere]",
};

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
    <section id={id} data-mech="status-board" className={C.root + ' ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <header className={C.head}>
        <div className={C.kicker}>
          <span className={C.eyebrow}>Status</span>
          {shownNote && <span data-m="tag" className={C.note}>{shownNote}</span>}
        </div>
        <h2 id={titleId} className={C.title}>
          {title}
        </h2>
        {desc && <p className={C.text}>{desc}</p>}
      </header>

      <div data-m="pane" className={C.banner} data-status={worst ?? undefined}>
        <span className={C.bannerIcon}>
          <Icon status={worst} />
        </span>
        <p className={C.bannerText}>
          <strong className={C.bannerStrong}>{worst ? BANNER[worst] : 'No services to show'}</strong>
          {rows.length > 0 && <span className={C.bannerSub}>{affected === 0 ? rows.length + (rows.length === 1 ? ' service' : ' services') + ' running normally' : affected + ' of ' + rows.length + (rows.length === 1 ? ' service' : ' services') + ' affected'}</span>}
        </p>
        {end !== null && (
          <p className={C.asof}>
            Data up to <time dateTime={dayKey(end)}>{fmt.day(dayKey(end))}</time>
          </p>
        )}
      </div>

      {rows.length > 0 && (
        <>
          <div className={C.axis} aria-hidden="true">
            <span className={n > NARROW ? C.axisWide : undefined}>{startKey ? fmt.day(startKey) : n + ' days ago'}</span>
            {n > NARROW && <span className={C.axisNarrow}>{narrowKey ? fmt.day(narrowKey) : NARROW + ' days ago'}</span>}
            <span className={C.axisLine} />
            <span>{end !== null ? fmt.day(dayKey(end)) : 'Latest'}</span>
          </div>
          <ul data-m="pane" className={C.services} aria-label="Services">
            {rows.map((r, ri) => {
              const sel = dayOf(ri);
              const shown = active?.row === ri;
              const cell = r.cells[sel];
              const dayIncidents = cell?.date ? (byDay.get(cell.date) ?? []).filter((i) => !i.services || i.services.includes(r.service.id)) : [];
              return (
                <li key={r.service.id + '-' + ri} className={C.row}>
                  <div className={C.rowHead}>
                    <h3 className={C.name}>{r.service.name}</h3>
                    <span data-m="tag" className={C.pill} data-status={r.now}>
                      <Icon status={r.now} />
                      {label(r.now)}
                    </span>
                    <span className={C.uptime}>{r.avg === null ? 'No uptime data' : fmt.pct(r.avg) + ' uptime, ' + n + ' days'}</span>
                  </div>
                  {r.service.description && <p className={C.desc}>{r.service.description}</p>}
                  <div className={C.stripWrap}>
                    <div
                      ref={(el) => {
                        if (el) stripRefs.current.set(ri, el);
                        else stripRefs.current.delete(ri);
                      }}
                      className={C.strip}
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
                      <div data-m="drop" ref={tipRef} className={C.tip} aria-hidden="true">
                        <span className={C.tipDate}>{cell.date ? fmt.day(cell.date) : cellText(cell, sel).split(':')[0]}</span>
                        <span className={C.tipStatus} data-status={cell.status ?? 'none'}>
                          <Icon status={cell.status} />
                          {cell.status ? label(cell.status) : 'No data'}
                        </span>
                        <span className={C.tipUptime}>{cell.uptime !== null ? fmt.pct(cell.uptime) + ' uptime' : 'Uptime not recorded'}</span>
                        {(cell.note || dayIncidents.length > 0) && <span className={C.tipNote}>{dayIncidents.length ? dayIncidents.map((i) => i.title).join(' · ') : cell.note}</span>}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <p id={uid + '-help'} className={C.help}>
            Arrow keys move between days. Home and End jump to the first and last day.
          </p>
          <ul className={C.legend} aria-label="Legend">
            {STATUSES.map((s) => (
              <li key={s} data-status={s} className={C.legendItem}>
                <span className={C.legendBar} data-status={s} aria-hidden="true" />
                <Icon status={s} />
                {label(s)}
              </li>
            ))}
          </ul>
        </>
      )}
      {rows.length === 0 && <p className={C.empty}>No services have been added yet.</p>}

      <div data-m="pane" className={C.incidents}>
        <h3 id={incId} className={C.incTitle}>
          Incident history
        </h3>
        {list.length === 0 ? (
          <p className={C.empty}>{'No incidents in the last ' + n + (n === 1 ? ' day.' : ' days.')}</p>
        ) : (
          <ol className={C.incList} aria-labelledby={incId}>
            {list.map((i) => {
              const s = parseTime(i.start);
              const e = parseTime(i.end);
              const mins = s !== null && e !== null && e >= s ? Math.round((e - s) / 60_000) : null;
              const dur = mins === null ? null : mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');
              const impact = isStatus(i.impact) ? i.impact : 'degraded';
              return (
                <li key={i.id} className={C.inc} data-status={impact} data-ongoing={!i.end || undefined}>
                  <span data-m="lamp" className={C.incNode} aria-hidden="true">
                    <Icon status={impact} />
                  </span>
                  <div className={C.incBody}>
                    <h4 className={C.incName}>{i.title}</h4>
                    <p className={C.incMeta}>
                      <span data-m="tag" className={C.pill} data-status={impact}>
                        <Icon status={impact} />
                        {label(impact)}
                      </span>
                      <span className={C.incState}>{i.state ?? (i.end ? 'Resolved' : 'Ongoing')}</span>
                    </p>
                    <p className={C.incWhen}>
                      <time dateTime={i.start} suppressHydrationWarning>{fmt.time(i.start)}</time>
                      {i.end ? (
                        <>
                          {' to '}
                          <time dateTime={i.end} suppressHydrationWarning>{fmt.time(i.end)}</time>
                          {dur && <span className={C.incDur}>{' (' + dur + ')'}</span>}
                        </>
                      ) : (
                        <span className={C.incDur}> · ongoing</span>
                      )}
                    </p>
                    {i.services && i.services.length > 0 && <p className={C.incWhen}>{'Affected: ' + i.services.map(nameOf).join(', ')}</p>}
                    {i.summary && <p className={C.incSummary}>{i.summary}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};