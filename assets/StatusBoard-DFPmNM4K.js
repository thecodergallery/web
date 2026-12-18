var e=`import { useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';\r
\r
export type ServiceStatus = 'operational' | 'degraded' | 'partial' | 'major' | 'maintenance';\r
\r
/** One day of a service's history. */\r
export interface StatusDay {\r
  /** 'YYYY-MM-DD'. Without it, days line up from the end of the list (last item = end date). */\r
  date?: string;\r
  status: ServiceStatus;\r
  /** Uptime that day, 0–100. Days without it are left out of the uptime average. */\r
  uptime?: number;\r
  /** Short note shown in the day's details. */\r
  note?: string;\r
}\r
\r
export interface StatusService {\r
  id: string;\r
  name: string;\r
  description?: string;\r
  /** Status right now. Defaults to the last day's status. */\r
  status?: ServiceStatus;\r
  /** Daily history, oldest first. A plain status string is a day without uptime. */\r
  history?: (StatusDay | ServiceStatus)[];\r
}\r
\r
export interface StatusIncident {\r
  id: string;\r
  title: string;\r
  impact: ServiceStatus;\r
  /** ISO date-time, e.g. '2026-12-02T14:05:00Z'. */\r
  start: string;\r
  /** ISO date-time. Leave out while the incident is ongoing. */\r
  end?: string;\r
  /** Ids of the affected services. */\r
  services?: string[];\r
  /** Latest state, e.g. 'Resolved', 'Monitoring'. */\r
  state?: string;\r
  summary?: string;\r
}\r
\r
/**\r
 * StatusBoard — a status page section: an overall banner, one row per service\r
 * with its current status and a daily uptime skyline (the worse a day, the\r
 * lower its bar), and the incident history. Every status is an icon plus\r
 * text, every day is reachable by keyboard, mouse and touch with a detail\r
 * panel. Dates come from props, never the clock. Steel accent, zero\r
 * dependencies besides React.\r
 */\r
export interface StatusBoardProps {\r
  title?: string;\r
  /** Line under the title. Defaults to one that names the number of days. */\r
  description?: string;\r
  /** Small pill by the title, e.g. 'Sample data'. Defaults to that with the sample services. */\r
  note?: string;\r
  services?: StatusService[];\r
  incidents?: StatusIncident[];\r
  /** Days of history to show. On narrow screens only the last 30 are drawn. */\r
  days?: number;\r
  /** Last day shown, 'YYYY-MM-DD'. Defaults to the newest date in the data. */\r
  endDate?: string;\r
  /** Fixed locale for dates and numbers, so server and client print the same text. */\r
  locale?: string;\r
  /** Time zone for incident times. */\r
  timeZone?: string;\r
  /** Rename the statuses, e.g. for another language. */\r
  statusLabels?: Partial<Record<ServiceStatus, string>>;\r
  /** How many incidents to list. */\r
  incidentLimit?: number;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "relative box-border w-full max-w-full min-w-0 @container isolate p-[clamp(20px,4.5vw,48px)] border border-[color:var(--stb-border)] rounded-[24px] bg-[color:var(--stb-bg)] text-[color:var(--stb-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--stb-accent:var(--cg-accent,var(--stb-accent-prop,#a9c1d9))] [--stb-focus:var(--cg-focus,var(--stb-strong))] [--stb-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--stb-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--stb-c:var(--stb-muted)] [--stb-h:1] data-[theme=dark]:[--stb-bg:var(--cg-card,#0f1216)] data-[theme=dark]:[--stb-fg:var(--cg-card-fg,var(--cg-fg,#e8edf2))] data-[theme=dark]:[--stb-muted:var(--cg-muted,#9aa6b2)] data-[theme=dark]:[--stb-border:var(--cg-border,#232a32)] data-[theme=dark]:[--stb-strong:var(--cg-accent-text,var(--stb-accent))] data-[theme=dark]:[--stb-raised:color-mix(in_oklab,var(--stb-fg)_5%,var(--stb-bg))] data-[theme=dark]:[--stb-shadow:0_18px_40px_-18px_rgb(0_0_0/0.8)] data-[theme=dark]:[--stb-ok:#3ccf8e] data-[theme=dark]:[--stb-deg:#e3c546] data-[theme=dark]:[--stb-part:#ff9a4d] data-[theme=dark]:[--stb-major:#ff6b6b] data-[theme=dark]:[--stb-maint:#63a9ff] data-[theme=light]:[--stb-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--stb-fg:var(--cg-card-fg,var(--cg-fg,#121820))] data-[theme=light]:[--stb-muted:var(--cg-muted,#55616e)] data-[theme=light]:[--stb-border:var(--cg-border,#dfe5eb)] data-[theme=light]:[--stb-strong:var(--cg-accent-text,color-mix(in_oklab,var(--stb-accent)_55%,#0b1520))] data-[theme=light]:[--stb-raised:var(--stb-bg)] data-[theme=light]:[--stb-shadow:0_18px_40px_-20px_rgb(20_40_60/0.35)] data-[theme=light]:[--stb-ok:#12804f] data-[theme=light]:[--stb-deg:#8a6a00] data-[theme=light]:[--stb-part:#b0500c] data-[theme=light]:[--stb-major:#c62828] data-[theme=light]:[--stb-maint:#1f63c6] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(70%_260px_at_0%_0%,color-mix(in_oklab,var(--stb-accent)_15%,transparent),transparent_72%),repeating-linear-gradient(0deg,color-mix(in_oklab,var(--stb-accent)_5%,transparent)_0_1px,transparent_1px_6px)] before:[-webkit-mask-image:linear-gradient(to_bottom,#000,transparent_300px)] before:[mask-image:linear-gradient(to_bottom,#000,transparent_300px)] data-[decoration=none]:before:hidden forced-colors:before:hidden [&_[role=slider]>span]:flex-[1_1_0] [&_[role=slider]>span]:min-w-0 [&_[role=slider]>span]:box-border [&_[role=slider]>span]:h-[calc(var(--stb-h)*100%)] [&_[role=slider]>span]:rounded-[2px] [&_[role=slider]>span]:bg-[color:var(--stb-c)] [&_[role=slider]>span]:[transition:transform_.18s_cubic-bezier(.2,.9,.2,1)] motion-reduce:[&_[role=slider]>span]:[transition:none] [&_[role=slider]>[data-status=maintenance]]:[background:repeating-linear-gradient(135deg,var(--stb-c)_0_2px,transparent_2px_4px)] [&_[role=slider]>[data-status=maintenance]]:[box-shadow:inset_0_0_0_1px_var(--stb-c)] [&_[role=slider]>[data-status=none]]:bg-transparent [&_[role=slider]>[data-status=none]]:border [&_[role=slider]>[data-status=none]]:border-dashed [&_[role=slider]>[data-status=none]]:border-[color:var(--stb-muted)] [&_[role=slider]>[data-active]]:outline-2 [&_[role=slider]>[data-active]]:outline-offset-1 [&_[role=slider]>[data-active]]:outline-[color:var(--stb-fg)] [&_[role=slider]>[data-active]]:[transform:translateY(-3px)] @max-[640px]:[&_[role=slider]>span:nth-last-child(n+31)]:hidden forced-colors:[&_[role=slider]>span]:[forced-color-adjust:none] forced-colors:[&_[role=slider]>span]:bg-[CanvasText] forced-colors:[&_[role=slider]>[data-status=maintenance]]:[background:repeating-linear-gradient(135deg,CanvasText_0_2px,transparent_2px_4px)] forced-colors:[&_[role=slider]>[data-status=maintenance]]:[box-shadow:inset_0_0_0_1px_CanvasText] forced-colors:[&_[role=slider]>[data-status=none]]:bg-transparent forced-colors:[&_[role=slider]>[data-status=none]]:border-[GrayText] forced-colors:[&_[role=slider]>[data-active]]:outline-[Highlight] [&_[data-status=operational]]:[--stb-c:var(--stb-ok)] [&_[data-status=operational]]:[--stb-h:1] [&_[data-status=degraded]]:[--stb-c:var(--stb-deg)] [&_[data-status=degraded]]:[--stb-h:0.72] [&_[data-status=partial]]:[--stb-c:var(--stb-part)] [&_[data-status=partial]]:[--stb-h:0.5] [&_[data-status=major]]:[--stb-c:var(--stb-major)] [&_[data-status=major]]:[--stb-h:0.28] [&_[data-status=maintenance]]:[--stb-c:var(--stb-maint)] [&_[data-status=maintenance]]:[--stb-h:1]",\r
  head: "grid gap-2.5 max-w-[680px] mb-6",\r
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",\r
  eyebrow: "text-[color:var(--stb-strong)] [font:600_12px/1.3_var(--stb-mono)] tracking-[0.16em] uppercase",\r
  note: "py-[3px] px-2.5 border border-[color:var(--stb-border)] rounded-full text-[color:var(--stb-muted)] text-[12px] leading-[1.4]",\r
  title: "m-0 [font-family:var(--stb-display)] text-[length:clamp(28px,4.6cqi,44px)] font-[650] leading-[1.08] tracking-[-0.02em] [overflow-wrap:anywhere]",\r
  text: "m-0 max-w-[60ch] text-[color:var(--stb-muted)] text-[15.5px] leading-[1.6] [overflow-wrap:anywhere]",\r
  banner: "flex flex-wrap items-center gap-x-4 gap-y-3 mb-7 py-4 px-[18px] border border-[color:color-mix(in_oklab,var(--stb-c)_45%,var(--stb-border))] rounded-2xl bg-[color:color-mix(in_oklab,var(--stb-c)_12%,var(--stb-bg))]",\r
  bannerIcon: "grid place-items-center flex-none size-10 rounded-full bg-[color:var(--stb-bg)] text-[color:var(--stb-c)] [&>svg]:size-6",\r
  bannerText: "grid gap-0.5 flex-[1_1_14em] min-w-0 m-0 [overflow-wrap:anywhere]",\r
  bannerStrong: "[font-family:var(--stb-display)] text-[19px] font-[650] leading-[1.3]",\r
  bannerSub: "text-[color:var(--stb-muted)] text-[13.5px] leading-[1.4]",\r
  asof: "m-0 text-[color:var(--stb-muted)] text-[13.5px] leading-[1.4] tabular-nums",\r
  axis: "flex items-center gap-2.5 mb-1 text-[color:var(--stb-muted)] [font:500_12px/1.3_var(--stb-mono)] tabular-nums",\r
  axisWide: "@max-[640px]:hidden",\r
  axisNarrow: "hidden @max-[640px]:inline",\r
  axisLine: "flex-1 min-w-3 border-t border-dashed border-[color:var(--stb-border)] forced-colors:border-[CanvasText]",\r
  services: "m-0 p-0 list-none",\r
  row: "grid gap-2 min-w-0 pt-4 pb-3.5 border-b border-[color:var(--stb-border)]",\r
  rowHead: "flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0",\r
  name: "flex-[1_1_12ch] min-w-0 m-0 text-[16px] font-[620] leading-[1.35] [overflow-wrap:anywhere]",\r
  pill: "inline-flex items-center gap-1.5 py-1 pr-[11px] pl-2 border border-[color:color-mix(in_oklab,var(--stb-c)_40%,var(--stb-border))] rounded-full bg-[color:color-mix(in_oklab,var(--stb-c)_12%,var(--stb-bg))] text-[color:var(--stb-fg)] text-[13px] font-semibold leading-[1.25] [&_svg]:flex-none [&_svg]:text-[color:var(--stb-c)]",\r
  uptime: "text-[color:var(--stb-muted)] [font:500_12.5px/1.4_var(--stb-mono)] tabular-nums",\r
  desc: "-mt-1 mb-0 text-[color:var(--stb-muted)] text-[13.5px] leading-[1.45] [overflow-wrap:anywhere]",\r
  stripWrap: "relative min-w-0",\r
  strip: "flex items-end gap-0.5 box-border h-11 pt-1.5 pb-1 rounded-md cursor-default touch-pan-y [-webkit-tap-highlight-color:transparent] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--stb-focus)] @max-[640px]:gap-[1.5px]",\r
  tip: "absolute bottom-[calc(100%+10px)] left-0 z-[5] grid gap-1 box-border w-max max-w-[min(280px,100%)] py-2.5 px-3 border border-[color:var(--stb-border)] rounded-xl bg-[color:var(--stb-raised)] [box-shadow:var(--stb-shadow)] pointer-events-none after:content-[''] after:absolute after:-bottom-1.5 after:left-[var(--stb-arrow,50%)] after:size-2.5 after:border-r after:border-b after:border-[color:var(--stb-border)] after:bg-[color:var(--stb-raised)] after:[transform:translateX(-50%)_rotate(45deg)]",\r
  tipDate: "text-[color:var(--stb-muted)] [font:500_12px/1.3_var(--stb-mono)]",\r
  tipStatus: "inline-flex items-center gap-1.5 text-[14px] font-[620] leading-[1.3] [&_svg]:flex-none [&_svg]:text-[color:var(--stb-c)]",\r
  tipUptime: "text-[color:var(--stb-muted)] text-[13px] tabular-nums",\r
  tipNote: "max-w-[34ch] text-[13px] leading-[1.4] [overflow-wrap:anywhere]",\r
  help: "mt-3 mb-0 text-[color:var(--stb-muted)] text-[12.5px] leading-[1.4]",\r
  legend: "flex flex-wrap gap-x-[18px] gap-y-2 mt-2.5 mb-0 p-0 list-none",\r
  legendItem: "inline-flex items-center gap-1.5 text-[color:var(--stb-muted)] text-[13px] leading-[1.3] [&_svg]:flex-none [&_svg]:text-[color:var(--stb-c)]",\r
  legendBar: "flex-none box-border w-1.5 h-[calc(var(--stb-h)*18px)] self-end mb-px rounded-[2px] bg-[color:var(--stb-c)] data-[status=maintenance]:[background:repeating-linear-gradient(135deg,var(--stb-c)_0_2px,transparent_2px_4px)] data-[status=maintenance]:[box-shadow:inset_0_0_0_1px_var(--stb-c)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText] forced-colors:data-[status=maintenance]:[background:repeating-linear-gradient(135deg,CanvasText_0_2px,transparent_2px_4px)] forced-colors:data-[status=maintenance]:[box-shadow:inset_0_0_0_1px_CanvasText]",\r
  empty: "m-0 py-[18px] text-[color:var(--stb-muted)] text-[14.5px] leading-[1.5]",\r
  incidents: "mt-9",\r
  incTitle: "m-0 mb-1.5 text-[color:var(--stb-muted)] [font:600_12px/1.3_var(--stb-mono)] tracking-[0.14em] uppercase",\r
  incList: "m-0 p-0 list-none",\r
  inc: "group relative grid grid-cols-[30px_minmax(0,1fr)] gap-3.5 py-3.5 before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-[14.5px] before:border-l before:border-[color:var(--stb-border)] first:before:top-[22px] last:before:bottom-[calc(100%-22px)] only:before:hidden forced-colors:before:border-[CanvasText]",\r
  incNode: "relative grid place-items-center box-border size-[30px] border-[1.5px] border-solid border-[color:var(--stb-c)] rounded-full bg-[color:var(--stb-bg)] text-[color:var(--stb-c)] group-data-[ongoing]:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--stb-c)_22%,transparent)]",\r
  incBody: "grid gap-1.5 min-w-0",\r
  incName: "mt-1 mb-0 text-[16px] font-[620] leading-[1.35] [overflow-wrap:anywhere]",\r
  incMeta: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 m-0",\r
  incState: "text-[color:var(--stb-muted)] text-[13px] font-semibold",\r
  incWhen: "m-0 text-[color:var(--stb-muted)] text-[13.5px] leading-[1.45] tabular-nums [overflow-wrap:anywhere]",\r
  incDur: "tabular-nums",\r
  incSummary: "m-0 max-w-[70ch] text-[14.5px] leading-[1.55] [overflow-wrap:anywhere]",\r
};\r
\r
const LABELS: Record<ServiceStatus, string> = {\r
  operational: 'Operational',\r
  degraded: 'Degraded performance',\r
  partial: 'Partial outage',\r
  major: 'Major outage',\r
  maintenance: 'Under maintenance',\r
};\r
const BANNER: Record<ServiceStatus, string> = {\r
  operational: 'All systems operational',\r
  degraded: 'Some systems are degraded',\r
  partial: 'Partial outage',\r
  major: 'Major outage',\r
  maintenance: 'Maintenance in progress',\r
};\r
const RANK: Record<ServiceStatus, number> = { operational: 0, maintenance: 1, degraded: 2, partial: 3, major: 4 };\r
const STATUSES: ServiceStatus[] = ['operational', 'degraded', 'partial', 'major', 'maintenance'];\r
const isStatus = (s: unknown): s is ServiceStatus => typeof s === 'string' && s in RANK;\r
\r
const DAY = 86_400_000;\r
/** Bars drawn on narrow screens; must match the CSS. */\r
const NARROW = 30;\r
\r
function parseDay(s: string | undefined): number | null {\r
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;\r
  if (!m) return null;\r
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));\r
  return Number.isFinite(t) ? t : null;\r
}\r
const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);\r
const parseTime = (s: string | undefined) => {\r
  const t = s ? Date.parse(s) : NaN;\r
  return Number.isFinite(t) ? t : null;\r
};\r
\r
function Icon({ status }: { status: ServiceStatus | null }) {\r
  const p = { viewBox: '0 0 20 20', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;\r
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
interface Cell {\r
  date: string | null;\r
  status: ServiceStatus | null;\r
  uptime: number | null;\r
  note: string;\r
}\r
\r
/* ------- Sample data: fictional services and incidents, not real ones ------- */\r
const SAMPLE_END = '2026-12-16';\r
const SAMPLE_INCIDENTS: StatusIncident[] = [\r
  { id: 'i5', title: 'Delayed webhook deliveries', impact: 'degraded', start: '2026-12-16T08:12:00Z', services: ['webhooks'], state: 'Monitoring', summary: 'A backlog in one queue delays deliveries by up to four minutes. A fix is rolling out.' },\r
  { id: 'i4', title: 'Elevated API error rates', impact: 'partial', start: '2026-12-02T14:05:00Z', end: '2026-12-02T15:47:00Z', services: ['api', 'dashboard'], state: 'Resolved', summary: 'A bad configuration push made about 8% of requests fail. It was rolled back.' },\r
  { id: 'i3', title: 'Planned database upgrade', impact: 'maintenance', start: '2026-11-23T02:00:00Z', end: '2026-11-23T04:00:00Z', services: ['database'], state: 'Completed' },\r
  { id: 'i2', title: 'Edge network outage in one region', impact: 'major', start: '2026-11-07T19:20:00Z', end: '2026-11-07T20:02:00Z', services: ['cdn'], state: 'Resolved', summary: 'An upstream provider lost power. Traffic was moved to other regions.' },\r
  { id: 'i1', title: 'Slow dashboard loads', impact: 'degraded', start: '2026-10-14T10:30:00Z', end: '2026-10-14T11:15:00Z', services: ['dashboard'], state: 'Resolved' },\r
];\r
\r
function sampleHistory(id: string): StatusDay[] {\r
  const end = parseDay(SAMPLE_END) ?? 0;\r
  const out: StatusDay[] = [];\r
  for (let i = 89; i >= 0; i--) out.push({ date: dayKey(end - i * DAY), status: 'operational', uptime: 100 });\r
  for (const inc of SAMPLE_INCIDENTS) {\r
    if (!inc.services?.includes(id)) continue;\r
    const s = parseTime(inc.start) ?? 0;\r
    const day = out.find((d) => d.date === dayKey(s - (s % DAY)));\r
    if (!day) continue;\r
    const minutes = inc.end ? ((parseTime(inc.end) ?? s) - s) / 60_000 : 0;\r
    day.status = inc.impact;\r
    day.uptime = inc.impact === 'major' || inc.impact === 'partial' ? Math.round((100 - (minutes / 1440) * 100) * 100) / 100 : 100;\r
    day.note = inc.title;\r
  }\r
  return out;\r
}\r
\r
const SAMPLE_SERVICES: StatusService[] = [\r
  { id: 'api', name: 'Public API', description: 'REST and GraphQL endpoints' },\r
  { id: 'dashboard', name: 'Dashboard', description: 'The web app' },\r
  { id: 'webhooks', name: 'Webhooks' },\r
  { id: 'database', name: 'Managed database' },\r
  { id: 'cdn', name: 'Edge network (CDN)' },\r
  { id: 'email', name: 'Email delivery' },\r
].map((s) => ({ ...s, history: sampleHistory(s.id) }));\r
\r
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
}: StatusBoardProps) {\r
  const uid = useId();\r
  const n = Math.max(1, Math.min(365, Math.round(days) || 90));\r
  const label = (s: ServiceStatus) => statusLabels?.[s] ?? LABELS[s];\r
  const shownNote = note ?? (services === SAMPLE_SERVICES ? 'Sample data' : '');\r
  const desc = description ?? 'Live health of every service, ' + n + ' days of uptime and what went wrong.';\r
\r
  const fmt = useMemo(() => {\r
    const day = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' });\r
    const time = new Intl.DateTimeFormat(locale, { timeZone, month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });\r
    const keyParts = new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });\r
    const pct = new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 });\r
    return {\r
      day: (key: string) => {\r
        const t = parseDay(key);\r
        return t === null ? key : day.format(t);\r
      },\r
      time: (iso: string) => {\r
        const t = parseTime(iso);\r
        return t === null ? iso : time.format(t);\r
      },\r
      /** Calendar day of an instant in the board's time zone. */\r
      key: (t: number) => {\r
        const parts = keyParts.formatToParts(t);\r
        const get = (type: string) => parts.find((x) => x.type === type)?.value ?? '';\r
        return get('year') + '-' + get('month') + '-' + get('day');\r
      },\r
      pct: (v: number) => pct.format(v / 100),\r
    };\r
  }, [locale, timeZone]);\r
\r
  // The last day: from the prop, else the newest date in the data. Never the clock.\r
  const end = useMemo(() => {\r
    const given = parseDay(endDate);\r
    if (given !== null) return given;\r
    let best: number | null = null;\r
    for (const s of services) for (const d of s.history ?? []) {\r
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
        const byDate = new Map<string, StatusDay>();\r
        for (const d of hist) if (typeof d !== 'string' && d.date) byDate.set(d.date.slice(0, 10), d);\r
        const cells: Cell[] = [];\r
        for (let i = 0; i < n; i++) {\r
          const date = end === null ? null : dayKey(end - (n - 1 - i) * DAY);\r
          let d: StatusDay | ServiceStatus | undefined = date ? byDate.get(date) : undefined;\r
          if (!d) {\r
            const cand = hist[hist.length - (n - i)];\r
            if (cand !== undefined && (typeof cand === 'string' || !cand.date)) d = cand;\r
          }\r
          const day: StatusDay | null = d === undefined ? null : typeof d === 'string' ? { status: d } : d;\r
          const uptime = day && typeof day.uptime === 'number' && Number.isFinite(day.uptime) ? Math.min(100, Math.max(0, day.uptime)) : null;\r
          cells.push({ date, status: day && isStatus(day.status) ? day.status : null, uptime, note: day?.note ?? '' });\r
        }\r
        const ups = cells.filter((c) => c.uptime !== null).map((c) => c.uptime ?? 0);\r
        const avg = ups.length ? ups.reduce((a, b) => a + b, 0) / ups.length : null;\r
        const last = cells[cells.length - 1]?.status ?? null;\r
        const now: ServiceStatus = isStatus(s.status) ? s.status : last ?? 'operational';\r
        return { service: s, cells, avg, now };\r
      }),\r
    [services, n, end],\r
  );\r
\r
  const worst = rows.reduce<ServiceStatus | null>((w, r) => (w === null || RANK[r.now] > RANK[w] ? r.now : w), null);\r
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
    const m = new Map<string, StatusIncident[]>();\r
    for (const i of incidents) {\r
      const t = parseTime(i.start);\r
      if (t === null) continue;\r
      const k = fmt.key(t);\r
      m.set(k, [...(m.get(k) ?? []), i]);\r
    }\r
    return m;\r
  }, [incidents, fmt]);\r
  const nameOf = (id: string) => services.find((s) => s.id === id)?.name ?? id;\r
\r
  // Which day is open: one row at a time. Each row remembers its last day.\r
  const [active, setActive] = useState<{ row: number; day: number } | null>(null);\r
  const [memory, setMemory] = useState<Record<number, number>>({});\r
  const firstVisible = useRef(0);\r
  const stripRefs = useRef(new Map<number, HTMLDivElement>());\r
  const tipRef = useRef<HTMLDivElement>(null);\r
\r
  const dayOf = (row: number) => Math.min(n - 1, active?.row === row ? active.day : memory[row] ?? n - 1);\r
  const open = (row: number, day: number) => {\r
    const d = Math.max(firstVisible.current, Math.min(n - 1, day));\r
    setMemory((m) => (m[row] === d ? m : { ...m, [row]: d }));\r
    setActive((a) => (a && a.row === row && a.day === d ? a : { row, day: d }));\r
  };\r
  const measure = (strip: HTMLElement) => {\r
    const bars = strip.children;\r
    let first = 0;\r
    while (first < bars.length - 1 && (bars[first] as HTMLElement | undefined)?.getClientRects().length === 0) first++;\r
    firstVisible.current = first;\r
    return first;\r
  };\r
  const dayAt = (strip: HTMLElement, x: number) => {\r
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
    const bar = active ? (strip?.children[active.day] as HTMLElement | undefined) : undefined;\r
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
  const onKey = (row: number, e: KeyboardEvent<HTMLDivElement>) => {\r
    const first = measure(e.currentTarget);\r
    const cur = Math.max(first, dayOf(row));\r
    const step: Record<string, number> = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageUp: 7, PageDown: -7 };\r
    let next: number | null = null;\r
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
  const onPointer = (row: number, e: PointerEvent<HTMLDivElement>) => {\r
    if (e.type === 'pointerdown') {\r
      measure(e.currentTarget);\r
      if (e.pointerType !== 'mouse') e.currentTarget.focus({ preventScroll: true });\r
    } else if (e.pointerType !== 'mouse' && e.buttons === 0) return;\r
    open(row, dayAt(e.currentTarget, e.clientX));\r
  };\r
\r
  const vars = { '--stb-accent-prop': accent } as CSSProperties;\r
  const titleId = uid + '-t';\r
  const incId = uid + '-inc';\r
  const startKey = end === null ? null : dayKey(end - (n - 1) * DAY);\r
  const narrowKey = end === null ? null : dayKey(end - (Math.min(n, NARROW) - 1) * DAY);\r
  const cellText = (c: Cell, i: number) => {\r
    const when = c.date ? fmt.day(c.date) : n - 1 - i === 0 ? 'Last day' : n - 1 - i + (n - 1 - i === 1 ? ' day ago' : ' days ago');\r
    const what = c.status ? label(c.status) : 'No data';\r
    return when + ': ' + what + (c.uptime !== null ? ', ' + fmt.pct(c.uptime) + ' uptime' : '');\r
  };\r
\r
  return (\r
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className={C.head}>\r
        <div className={C.kicker}>\r
          <span className={C.eyebrow}>Status</span>\r
          {shownNote && <span className={C.note}>{shownNote}</span>}\r
        </div>\r
        <h2 id={titleId} className={C.title}>\r
          {title}\r
        </h2>\r
        {desc && <p className={C.text}>{desc}</p>}\r
      </header>\r
\r
      <div className={C.banner} data-status={worst ?? undefined}>\r
        <span className={C.bannerIcon}>\r
          <Icon status={worst} />\r
        </span>\r
        <p className={C.bannerText}>\r
          <strong className={C.bannerStrong}>{worst ? BANNER[worst] : 'No services to show'}</strong>\r
          {rows.length > 0 && <span className={C.bannerSub}>{affected === 0 ? rows.length + (rows.length === 1 ? ' service' : ' services') + ' running normally' : affected + ' of ' + rows.length + (rows.length === 1 ? ' service' : ' services') + ' affected'}</span>}\r
        </p>\r
        {end !== null && (\r
          <p className={C.asof}>\r
            Data up to <time dateTime={dayKey(end)}>{fmt.day(dayKey(end))}</time>\r
          </p>\r
        )}\r
      </div>\r
\r
      {rows.length > 0 && (\r
        <>\r
          <div className={C.axis} aria-hidden="true">\r
            <span className={n > NARROW ? C.axisWide : undefined}>{startKey ? fmt.day(startKey) : n + ' days ago'}</span>\r
            {n > NARROW && <span className={C.axisNarrow}>{narrowKey ? fmt.day(narrowKey) : NARROW + ' days ago'}</span>}\r
            <span className={C.axisLine} />\r
            <span>{end !== null ? fmt.day(dayKey(end)) : 'Latest'}</span>\r
          </div>\r
          <ul className={C.services} aria-label="Services">\r
            {rows.map((r, ri) => {\r
              const sel = dayOf(ri);\r
              const shown = active?.row === ri;\r
              const cell = r.cells[sel];\r
              const dayIncidents = cell?.date ? (byDay.get(cell.date) ?? []).filter((i) => !i.services || i.services.includes(r.service.id)) : [];\r
              return (\r
                <li key={r.service.id + '-' + ri} className={C.row}>\r
                  <div className={C.rowHead}>\r
                    <h3 className={C.name}>{r.service.name}</h3>\r
                    <span className={C.pill} data-status={r.now}>\r
                      <Icon status={r.now} />\r
                      {label(r.now)}\r
                    </span>\r
                    <span className={C.uptime}>{r.avg === null ? 'No uptime data' : fmt.pct(r.avg) + ' uptime, ' + n + ' days'}</span>\r
                  </div>\r
                  {r.service.description && <p className={C.desc}>{r.service.description}</p>}\r
                  <div className={C.stripWrap}>\r
                    <div\r
                      ref={(el) => {\r
                        if (el) stripRefs.current.set(ri, el);\r
                        else stripRefs.current.delete(ri);\r
                      }}\r
                      className={C.strip}\r
                      tabIndex={0}\r
                      role="slider"\r
                      aria-label={r.service.name + ', daily status'}\r
                      aria-valuemin={1}\r
                      aria-valuemax={n}\r
                      aria-valuenow={sel + 1}\r
                      aria-valuetext={cell ? cellText(cell, sel) + (dayIncidents.length ? ', ' + dayIncidents.length + (dayIncidents.length === 1 ? ' incident' : ' incidents') : '') : undefined}\r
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
                        if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget) setActive((a) => (a?.row === ri ? null : a));\r
                      }}\r
                    >\r
                      {r.cells.map((c, i) => (\r
                        <span key={i} data-status={c.status ?? 'none'} data-active={(shown && i === sel) || undefined} />\r
                      ))}\r
                    </div>\r
                    {shown && cell && (\r
                      <div ref={tipRef} className={C.tip} aria-hidden="true">\r
                        <span className={C.tipDate}>{cell.date ? fmt.day(cell.date) : cellText(cell, sel).split(':')[0]}</span>\r
                        <span className={C.tipStatus} data-status={cell.status ?? 'none'}>\r
                          <Icon status={cell.status} />\r
                          {cell.status ? label(cell.status) : 'No data'}\r
                        </span>\r
                        <span className={C.tipUptime}>{cell.uptime !== null ? fmt.pct(cell.uptime) + ' uptime' : 'Uptime not recorded'}</span>\r
                        {(cell.note || dayIncidents.length > 0) && <span className={C.tipNote}>{dayIncidents.length ? dayIncidents.map((i) => i.title).join(' · ') : cell.note}</span>}\r
                      </div>\r
                    )}\r
                  </div>\r
                </li>\r
              );\r
            })}\r
          </ul>\r
          <p id={uid + '-help'} className={C.help}>\r
            Arrow keys move between days. Home and End jump to the first and last day.\r
          </p>\r
          <ul className={C.legend} aria-label="Legend">\r
            {STATUSES.map((s) => (\r
              <li key={s} data-status={s} className={C.legendItem}>\r
                <span className={C.legendBar} data-status={s} aria-hidden="true" />\r
                <Icon status={s} />\r
                {label(s)}\r
              </li>\r
            ))}\r
          </ul>\r
        </>\r
      )}\r
      {rows.length === 0 && <p className={C.empty}>No services have been added yet.</p>}\r
\r
      <div className={C.incidents}>\r
        <h3 id={incId} className={C.incTitle}>\r
          Incident history\r
        </h3>\r
        {list.length === 0 ? (\r
          <p className={C.empty}>{'No incidents in the last ' + n + (n === 1 ? ' day.' : ' days.')}</p>\r
        ) : (\r
          <ol className={C.incList} aria-labelledby={incId}>\r
            {list.map((i) => {\r
              const s = parseTime(i.start);\r
              const e = parseTime(i.end);\r
              const mins = s !== null && e !== null && e >= s ? Math.round((e - s) / 60_000) : null;\r
              const dur = mins === null ? null : mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');\r
              const impact = isStatus(i.impact) ? i.impact : 'degraded';\r
              return (\r
                <li key={i.id} className={C.inc} data-status={impact} data-ongoing={!i.end || undefined}>\r
                  <span className={C.incNode} aria-hidden="true">\r
                    <Icon status={impact} />\r
                  </span>\r
                  <div className={C.incBody}>\r
                    <h4 className={C.incName}>{i.title}</h4>\r
                    <p className={C.incMeta}>\r
                      <span className={C.pill} data-status={impact}>\r
                        <Icon status={impact} />\r
                        {label(impact)}\r
                      </span>\r
                      <span className={C.incState}>{i.state ?? (i.end ? 'Resolved' : 'Ongoing')}</span>\r
                    </p>\r
                    <p className={C.incWhen}>\r
                      <time dateTime={i.start}>{fmt.time(i.start)}</time>\r
                      {i.end ? (\r
                        <>\r
                          {' to '}\r
                          <time dateTime={i.end}>{fmt.time(i.end)}</time>\r
                          {dur && <span className={C.incDur}>{' (' + dur + ')'}</span>}\r
                        </>\r
                      ) : (\r
                        <span className={C.incDur}> · ongoing</span>\r
                      )}\r
                    </p>\r
                    {i.services && i.services.length > 0 && <p className={C.incWhen}>{'Affected: ' + i.services.map(nameOf).join(', ')}</p>}\r
                    {i.summary && <p className={C.incSummary}>{i.summary}</p>}\r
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