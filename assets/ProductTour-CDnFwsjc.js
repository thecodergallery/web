var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';\r
\r
export interface TourStep {\r
  /** Matches a data-tour="…" attribute inside the tour's screen. */\r
  target: string;\r
  title: string;\r
  body: string;\r
  /** Where the popover prefers to sit on wide containers. Narrow containers always use below (or above). */\r
  placement?: 'auto' | 'top' | 'bottom' | 'left' | 'right';\r
}\r
\r
/**\r
 * ProductTour — a guided tour over an app screen. A rose-gold spotlight\r
 * cut-out glides from step to step while a non-modal popover explains each\r
 * stop, with Next, Back and Skip, a step counter and Esc to leave. Ships with\r
 * a sample dashboard; pass your own screen as children with data-tour keys.\r
 */\r
export interface ProductTourProps {\r
  /** The stops. Each names a data-tour key inside the screen. Defaults to a sample tour. */\r
  steps?: TourStep[];\r
  /** Your own screen. Mark spots with data-tour="key". Defaults to a sample dashboard. */\r
  children?: ReactNode;\r
  /** Start the tour after mount. It does not move focus away from where the visitor is. */\r
  autoStart?: boolean;\r
  /** Called with the index and step each time a step opens. */\r
  onStepChange?: (index: number, step: TourStep) => void;\r
  /** Called when the tour ends: true after the last step, false when skipped or closed with Esc. */\r
  onFinish?: (completed: boolean) => void;\r
  eyebrow?: string;\r
  /** Heading; also names the region. */\r
  title?: string;\r
  text?: string;\r
  /** Pill next to the eyebrow. Empty hides it. */\r
  note?: string;\r
  startLabel?: string;\r
  /** Shown instead of the Start button when there are no steps. */\r
  emptyText?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
interface Rect {\r
  x: number;\r
  y: number;\r
  w: number;\r
  h: number;\r
}\r
\r
/** Sample tour: replace it with your own steps. */\r
const SAMPLE_STEPS: TourStep[] = [\r
  { target: 'search', title: 'Find anything', body: 'Search reports, customers and settings from one field. Press / anywhere to jump here.' },\r
  { target: 'create', title: 'Start a report', body: 'Build a new report from a blank page or a template. Drafts save as you type.' },\r
  { target: 'stats', title: 'Your numbers at a glance', body: 'The three figures that matter most, compared with the period before.' },\r
  { target: 'chart', title: 'Spot the trend', body: 'Weekly sign-ups for the range you picked. Change the range with the chips above.' },\r
  { target: 'activity', title: 'See what changed', body: 'The latest edits, comments and invites from your team, newest first.' },\r
];\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/tour relative box-border grid gap-4 w-full min-w-0 p-[clamp(12px,3vw,24px)] border border-[color:var(--pt-border)] rounded-[22px] bg-[color:var(--pt-bg)] text-[color:var(--pt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left overflow-hidden isolate [--pt-accent:var(--cg-accent,var(--pt-accent-prop,#e8a598))] [--pt-focus:var(--cg-focus,var(--pt-strong))] [--pt-ink:var(--cg-ink,#131316)] data-[theme=dark]:[--pt-bg:var(--cg-card,#141114)] data-[theme=dark]:[--pt-fg:var(--cg-card-fg,var(--cg-fg,#f5f0ee))] data-[theme=dark]:[--pt-muted:var(--cg-muted,#a59d9b)] data-[theme=dark]:[--pt-border:var(--cg-border,#2c272a)] data-[theme=dark]:[--pt-app:color-mix(in_oklab,var(--pt-fg)_3%,var(--pt-bg))] data-[theme=dark]:[--pt-panel:color-mix(in_oklab,var(--pt-fg)_6%,var(--pt-bg))] data-[theme=dark]:[--pt-pop:color-mix(in_oklab,var(--pt-fg)_5%,var(--pt-bg))] data-[theme=dark]:[--pt-strong:var(--pt-accent)] data-[theme=dark]:[--pt-on-strong:var(--pt-ink)] data-[theme=dark]:[--pt-dim:rgb(5_4_6/0.66)] data-[theme=dark]:[--pt-shadow:0_24px_60px_-18px_rgb(0_0_0/0.8)] data-[theme=light]:[--pt-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--pt-fg:var(--cg-card-fg,var(--cg-fg,#1b1719))] data-[theme=light]:[--pt-muted:var(--cg-muted,#625a58)] data-[theme=light]:[--pt-border:var(--cg-border,#e6dfdb)] data-[theme=light]:[--pt-app:color-mix(in_oklab,var(--pt-fg)_3%,var(--pt-bg))] data-[theme=light]:[--pt-panel:var(--pt-bg)] data-[theme=light]:[--pt-pop:var(--pt-bg)] data-[theme=light]:[--pt-strong:color-mix(in_oklab,var(--pt-accent)_48%,#1f0d12)] data-[theme=light]:[--pt-on-strong:#ffffff] data-[theme=light]:[--pt-dim:rgb(27_20_24/0.5)] data-[theme=light]:[--pt-shadow:0_24px_60px_-22px_rgb(40_20_25/0.45)] before:content-[''] before:absolute before:top-0 before:right-0 before:-z-10 before:w-[70%] before:h-[220px] before:bg-[radial-gradient(60%_90%_at_85%_0%,color-mix(in_oklab,var(--pt-accent)_20%,transparent),transparent_70%)] before:pointer-events-none data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  bar: "flex flex-wrap items-end justify-between gap-x-6 gap-y-3.5",\r
  intro: "flex-[1_1_260px] min-w-0",\r
  eyebrow: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-0 mx-0 mb-2 text-[color:var(--pt-strong)] [font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.12em] uppercase",\r
  note: "py-[3px] px-2 border border-[color:var(--pt-border)] rounded-full text-[color:var(--pt-muted)] text-[11px] tracking-[0.06em]",\r
  title: "m-0 [font-family:var(--cg-font-display,inherit)] text-[clamp(22px,3.2vw,30px)] font-[650] leading-[1.15] tracking-[-0.02em] [overflow-wrap:anywhere]",\r
  text: "mt-2 mx-0 mb-0 text-[color:var(--pt-muted)] text-[15px] leading-normal [overflow-wrap:anywhere]",\r
  start: "inline-flex items-center justify-center gap-2 min-h-11 max-w-full py-0 px-[18px] border-0 rounded-full bg-[color:var(--pt-strong)] text-[color:var(--pt-on-strong)] [font:inherit] text-[15px] font-semibold cursor-pointer [transition:transform_.2s_ease] hover:[transform:translateY(-1px)] active:[transform:translateY(0)] [overflow-wrap:anywhere] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",\r
  empty: "m-0 py-2.5 px-3.5 border border-dashed border-[color:var(--pt-border)] rounded-xl text-[color:var(--pt-muted)] text-sm",\r
  stage: "relative min-w-0 rounded-2xl",\r
  clip: "absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none",\r
  spot: "absolute top-0 left-0 w-0 h-0 box-border border-2 border-solid border-[color:var(--pt-strong)] rounded-xl [box-shadow:0_0_0_9999px_var(--pt-dim)] group-data-[decoration=default]/tour:[box-shadow:0_0_0_9999px_var(--pt-dim),0_0_0_6px_color-mix(in_oklab,var(--pt-accent)_22%,transparent),0_0_34px_4px_color-mix(in_oklab,var(--pt-accent)_30%,transparent)] origin-top-left opacity-0 group-data-[active]/tour:opacity-100 [transition:opacity_.3s_ease,transform_.55s_cubic-bezier(.22,.9,.24,1)] motion-reduce:[transition:none] forced-colors:border-[3px]",\r
  probe: "absolute left-0 w-full top-0 h-0 invisible pointer-events-none scroll-m-4",\r
  pop: "absolute top-0 left-0 box-border flex flex-col gap-2 w-[min(320px,calc(100%-24px))] p-4 border border-[color:var(--pt-border)] border-t-[3px] border-t-[color:var(--pt-strong)] rounded-2xl bg-[color:var(--pt-pop)] text-[color:var(--pt-fg)] [box-shadow:var(--pt-shadow)] overflow-y-auto [contain:inline-size] [transition:opacity_.25s_ease,transform_.5s_cubic-bezier(.22,.9,.24,1)] starting:opacity-0 [&[hidden]]:hidden focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pt-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText]",\r
  meta: "flex items-center gap-3",\r
  count: "flex-none text-[color:var(--pt-strong)] [font:600_12px/1.2_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.06em] tabular-nums",\r
  track: "relative flex-1 h-[3px] rounded-[3px] bg-[color:var(--pt-border)] overflow-hidden",\r
  fill: "absolute inset-0 rounded-[inherit] bg-[color:var(--pt-strong)] origin-left [transition:transform_.45s_cubic-bezier(.22,.9,.24,1)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",\r
  ptitle: "mt-0.5 mx-0 mb-0 [font-family:var(--cg-font-display,inherit)] text-lg font-[650] leading-[1.25] tracking-[-0.01em] [overflow-wrap:anywhere]",\r
  pbody: "m-0 text-[color:var(--pt-muted)] text-sm leading-[1.55] [overflow-wrap:anywhere]",\r
  actions: "flex flex-wrap items-center gap-2 mt-1.5",\r
  skip: "min-w-11 min-h-11 mr-auto py-0 px-2.5 border-0 rounded-xl bg-transparent text-[color:var(--pt-muted)] [font:inherit] text-sm font-semibold cursor-pointer hover:text-[color:var(--pt-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)]",\r
  back: "min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:var(--pt-border)] rounded-xl bg-transparent text-[color:var(--pt-fg)] [font:inherit] text-sm font-semibold cursor-pointer aria-disabled:text-[color:var(--pt-muted)] aria-disabled:cursor-not-allowed aria-disabled:border-dashed forced-colors:aria-disabled:text-[GrayText] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)]",\r
  next: "min-w-11 min-h-11 py-0 px-[18px] border-0 rounded-xl bg-[color:var(--pt-strong)] text-[color:var(--pt-on-strong)] [font:inherit] text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",\r
  app: "@container grid border border-[color:var(--pt-border)] rounded-2xl bg-[color:var(--pt-app)] text-[color:var(--pt-fg)] text-[13px] leading-[1.35] overflow-hidden",\r
  top: "flex flex-wrap items-center gap-2.5 py-3 px-3.5 border-b border-[color:var(--pt-border)]",\r
  brand: "inline-flex items-center gap-2 min-w-0 font-[650]",\r
  mark: "flex-none w-5 h-5 rounded-md bg-[linear-gradient(135deg,var(--pt-strong),color-mix(in_oklab,var(--pt-strong)_40%,var(--pt-app)))] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",\r
  search: "inline-flex items-center gap-2 flex-[1_1_160px] min-w-0 min-h-[34px] py-0 pr-2 pl-2.5 border border-[color:var(--pt-border)] rounded-[10px] bg-[color:var(--pt-panel)] text-[color:var(--pt-muted)] @max-[440px]:order-5 @max-[440px]:basis-full",\r
  grow: "flex-1 min-w-0 overflow-hidden text-ellipsis whitespace-nowrap",\r
  kbd: "flex-none min-w-[18px] py-px px-[5px] border border-[color:var(--pt-border)] rounded-[5px] text-[color:var(--pt-muted)] [font:500_11px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] text-center @max-[440px]:hidden",\r
  newBtn: "inline-flex items-center gap-1.5 min-h-[34px] py-0 px-3 rounded-[10px] bg-[color:var(--pt-strong)] text-[color:var(--pt-on-strong)] font-semibold whitespace-nowrap @max-[440px]:ml-auto",\r
  avatar: "grid place-items-center flex-none w-[34px] h-[34px] border border-[color:var(--pt-border)] rounded-full bg-[color:var(--pt-panel)] text-[11px] font-[650] tracking-[0.04em]",\r
  body: "grid grid-cols-[168px_minmax(0,1fr)] @max-[640px]:grid-cols-[minmax(0,1fr)]",\r
  side: "flex flex-col gap-1 py-3 px-2.5 border-r border-[color:var(--pt-border)] @max-[640px]:flex-row @max-[640px]:flex-wrap @max-[640px]:py-2 @max-[640px]:border-r-0 @max-[640px]:border-b",\r
  nav: "flex items-center gap-2 min-h-8 py-0 px-2.5 rounded-lg text-[color:var(--pt-muted)] data-[current]:bg-[color:var(--pt-panel)] data-[current]:text-[color:var(--pt-fg)] data-[current]:font-semibold data-[current]:[box-shadow:inset_2px_0_0_var(--pt-strong)]",\r
  main: "grid gap-3 min-w-0 p-3.5",\r
  head: "flex flex-wrap items-center gap-x-3 gap-y-2",\r
  h: "mr-auto [font-family:var(--cg-font-display,inherit)] text-[17px] font-[650]",\r
  chips: "inline-flex gap-1 p-[3px] border border-[color:var(--pt-border)] rounded-[10px]",\r
  chip: "py-1 px-[9px] rounded-[7px] text-[color:var(--pt-muted)] text-xs whitespace-nowrap data-[on]:bg-[color:var(--pt-panel)] data-[on]:text-[color:var(--pt-fg)] data-[on]:font-semibold",\r
  exportBtn: "inline-flex items-center gap-1.5 min-h-[30px] py-0 px-2.5 border border-[color:var(--pt-border)] rounded-[9px] text-[color:var(--pt-fg)]",\r
  stats: "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2.5 @max-[440px]:grid-cols-[minmax(0,1fr)]",\r
  stat: "flex flex-col gap-1 min-w-0 p-3 border border-[color:var(--pt-border)] rounded-xl bg-[color:var(--pt-panel)]",\r
  panel: "flex flex-col gap-1 min-w-0 p-3 border border-[color:var(--pt-border)] rounded-xl bg-[color:var(--pt-panel)]",\r
  label: "text-[color:var(--pt-muted)] text-xs",\r
  value: "[font-family:var(--cg-font-display,inherit)] text-[22px] font-[650] tracking-[-0.02em] tabular-nums",\r
  delta: "text-[color:var(--pt-muted)] text-xs [overflow-wrap:anywhere]",\r
  split: "grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-2.5 @max-[640px]:grid-cols-[minmax(0,1fr)]",\r
  bars: "flex items-end gap-[8%] h-[92px] mt-2 py-0 px-1 border-b border-[color:var(--pt-border)]",\r
  col: "flex-1 rounded-t-[5px] bg-[color-mix(in_oklab,var(--pt-strong)_38%,var(--pt-panel))] data-[peak]:bg-[color:var(--pt-strong)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText] forced-colors:data-[peak]:bg-[Highlight]",\r
  days: "flex gap-[8%] pt-1 px-1 pb-0 text-[color:var(--pt-muted)] text-[11px] *:flex-1 *:text-center",\r
  item: "flex items-baseline gap-2 py-1.5 px-0 border-t border-[color:var(--pt-border)] [overflow-wrap:anywhere]",\r
  dot: "flex-none w-[7px] h-[7px] rounded-full bg-[color:var(--pt-strong)] [transform:translateY(-1px)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",\r
  foot: "flex items-center justify-between gap-2.5 text-[color:var(--pt-muted)] text-xs",\r
  help: "inline-flex items-center gap-1.5 min-h-[30px] py-0 px-2.5 border border-[color:var(--pt-border)] rounded-full text-[color:var(--pt-fg)]",\r
  sr: "absolute w-px h-px -m-px p-0 overflow-hidden [clip-path:inset(50%)] whitespace-nowrap border-0",\r
};\r
\r
const PAD = 12;\r
const GAP = 14;\r
const SPOT_PAD = 6;\r
const POP_W = 320;\r
const NARROW = 560;\r
\r
const icon = (d: string, size = 16) => (\r
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
\r
const BARS = [42, 58, 50, 71, 64, 86, 78];\r
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];\r
\r
function SampleScreen() {\r
  return (\r
    <div className={C.app} role="group" aria-label="Sample app screen">\r
      <div className={C.top}>\r
        <span className={C.brand}>\r
          <span className={C.mark} aria-hidden="true" />\r
          Sample workspace\r
        </span>\r
        <span className={C.search} data-tour="search">\r
          {icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4', 15)}\r
          <span className={C.grow}>Search reports…</span>\r
          <kbd className={C.kbd}>/</kbd>\r
        </span>\r
        <span className={C.newBtn} data-tour="create">\r
          {icon('M12 5v14M5 12h14', 15)}\r
          New report\r
        </span>\r
        <span className={C.avatar} data-tour="profile">\r
          AK\r
        </span>\r
      </div>\r
      <div className={C.body}>\r
        <div className={C.side} data-tour="nav">\r
          <span className={C.nav} data-current="">\r
            {icon('M4 11 12 4l8 7M6 10v10h12V10', 15)}\r
            Overview\r
          </span>\r
          <span className={C.nav}>\r
            {icon('M6 4h12v16H6zM9 8h6M9 12h6M9 16h3', 15)}\r
            Reports\r
          </span>\r
          <span className={C.nav}>\r
            {icon('M16 19a4 4 0 0 0-8 0M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 15)}\r
            Customers\r
          </span>\r
          <span className={C.nav}>\r
            {icon('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 12h2M18 12h2M12 4v2M12 18v2', 15)}\r
            Settings\r
          </span>\r
        </div>\r
        <div className={C.main}>\r
          <div className={C.head}>\r
            <span className={C.h}>Overview</span>\r
            <span className={C.chips} data-tour="filters">\r
              <span className={C.chip} data-on="">7 days</span>\r
              <span className={C.chip}>30 days</span>\r
              <span className={C.chip}>Year</span>\r
            </span>\r
            <span className={C.exportBtn} data-tour="export">\r
              {icon('M12 4v11m0 0 4-4m-4 4-4-4M5 20h14', 15)}\r
              Export\r
            </span>\r
          </div>\r
          <div className={C.stats} data-tour="stats">\r
            <span className={C.stat}>\r
              <span className={C.label}>Visitors</span>\r
              <span className={C.value}>12.4k</span>\r
              <span className={C.delta}>+8% vs last week</span>\r
            </span>\r
            <span className={C.stat}>\r
              <span className={C.label}>Sign-ups</span>\r
              <span className={C.value}>864</span>\r
              <span className={C.delta}>+12% vs last week</span>\r
            </span>\r
            <span className={C.stat}>\r
              <span className={C.label}>Churn</span>\r
              <span className={C.value}>1.9%</span>\r
              <span className={C.delta}>−0.3 pts vs last week</span>\r
            </span>\r
          </div>\r
          <div className={C.split}>\r
            <div className={C.panel} data-tour="chart">\r
              <span className={C.label}>Weekly sign-ups</span>\r
              <span className={C.bars} aria-hidden="true">\r
                {BARS.map((h, i) => (\r
                  <span key={i} className={C.col} style={{ height: h + '%' }} data-peak={i === 5 ? '' : undefined} />\r
                ))}\r
              </span>\r
              <span className={C.days} aria-hidden="true">\r
                {DAYS.map((d, i) => (\r
                  <span key={i}>{d}</span>\r
                ))}\r
              </span>\r
            </div>\r
            <div className={C.panel} data-tour="activity">\r
              <span className={C.label}>Recent activity</span>\r
              <span className={C.item}>\r
                <span className={C.dot} aria-hidden="true" />\r
                Mira edited “Q3 summary”\r
              </span>\r
              <span className={C.item}>\r
                <span className={C.dot} aria-hidden="true" />\r
                Leo commented on “Pricing test”\r
              </span>\r
              <span className={C.item}>\r
                <span className={C.dot} aria-hidden="true" />\r
                Sam invited two teammates\r
              </span>\r
            </div>\r
          </div>\r
          <div className={C.foot}>\r
            <span>Sample data</span>\r
            <span className={C.help} data-tour="help">\r
              {icon('M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01', 15)}\r
              Help\r
            </span>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
const fit = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));\r
const round = (n: number) => Math.round(n * 10) / 10;\r
\r
export default function ProductTour({\r
  steps = SAMPLE_STEPS,\r
  children,\r
  autoStart = false,\r
  onStepChange,\r
  onFinish,\r
  eyebrow = 'Product tour',\r
  title = 'Take the two-minute tour',\r
  text = 'A few quick stops around the screen below.',\r
  note = 'Sample app',\r
  startLabel = 'Start tour',\r
  emptyText = 'No tour steps yet.',\r
  theme = 'dark',\r
  accent = '#E8A598',\r
  decoration = 'default',\r
  className = '',\r
}: ProductTourProps) {\r
  const uid = useId();\r
  const [step, setStep] = useState(-1);\r
  const [announce, setAnnounce] = useState('');\r
  const count = steps.length;\r
  const index = step < 0 || !count ? -1 : Math.min(step, count - 1);\r
  const active = index >= 0;\r
  const current = active ? steps[index] : undefined;\r
\r
  const rootRef = useRef<HTMLElement>(null);\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const spotRef = useRef<HTMLDivElement>(null);\r
  const popRef = useRef<HTMLDivElement>(null);\r
  const probeRef = useRef<HTMLDivElement>(null);\r
  const startRef = useRef<HTMLButtonElement>(null);\r
  const prevRect = useRef<Rect | null>(null);\r
  const lastIndex = useRef(-1);\r
  const focusOnOpen = useRef(false);\r
  const scrollOnStep = useRef(false);\r
  const lastSize = useRef('');\r
\r
  const titleId = uid + '-t';\r
  const popTitleId = uid + '-pt';\r
  const popBodyId = uid + '-pb';\r
\r
  /** Measures the target inside the stage and moves the spotlight and popover. */\r
  const place = (animate: boolean) => {\r
    const stage = stageRef.current;\r
    const spot = spotRef.current;\r
    const pop = popRef.current;\r
    const probe = probeRef.current;\r
    const s = index >= 0 ? steps[index] : undefined;\r
    if (!stage || !spot || !pop || !probe || !s) return;\r
    const sw = stage.clientWidth;\r
    const sh = stage.clientHeight;\r
    lastSize.current = sw + 'x' + sh;\r
    const box = stage.getBoundingClientRect();\r
    let el: Element | null = null;\r
    try {\r
      el = stage.querySelector('[data-tour="' + CSS.escape(s.target) + '"]');\r
    } catch {\r
      el = null;\r
    }\r
    let r: Rect;\r
    if (el) {\r
      const t = el.getBoundingClientRect();\r
      const x = fit(t.left - box.left - SPOT_PAD, 2, sw - 2);\r
      const y = fit(t.top - box.top - SPOT_PAD, 2, sh - 2);\r
      r = { x, y, w: Math.max(8, fit(t.right - box.left + SPOT_PAD, 2, sw - 2) - x), h: Math.max(8, fit(t.bottom - box.top + SPOT_PAD, 2, sh - 2) - y) };\r
    } else {\r
      r = { x: PAD, y: PAD, w: Math.max(8, sw - PAD * 2), h: Math.max(8, sh - PAD * 2) };\r
    }\r
    r = { x: round(r.x), y: round(r.y), w: round(r.w), h: round(r.h) };\r
\r
    // Spotlight: size set at once, the move glides as a transform (FLIP). Reduced motion turns the transition off in CSS.\r
    const prev = prevRect.current;\r
    const to = 'translate(' + r.x + 'px,' + r.y + 'px)';\r
    spot.style.width = r.w + 'px';\r
    spot.style.height = r.h + 'px';\r
    const sx = prev ? prev.w / r.w : 1;\r
    const sy = prev ? prev.h / r.h : 1;\r
    if (animate && prev && sx > 0.2 && sx < 5 && sy > 0.2 && sy < 5) {\r
      spot.style.transitionProperty = 'opacity';\r
      spot.style.transform = 'translate(' + prev.x + 'px,' + prev.y + 'px) scale(' + sx + ',' + sy + ')';\r
      void spot.offsetWidth;\r
      spot.style.transitionProperty = '';\r
      spot.style.transform = to;\r
    } else {\r
      spot.style.transitionProperty = 'opacity';\r
      spot.style.transform = to;\r
      void spot.offsetWidth;\r
      spot.style.transitionProperty = '';\r
    }\r
    prevRect.current = r;\r
\r
    // Popover: below or above on narrow containers, otherwise the step's side or the first that fits. Always clamped inside.\r
    const pw = Math.max(120, Math.min(POP_W, sw - PAD * 2));\r
    pop.style.width = pw + 'px';\r
    pop.style.maxHeight = Math.max(140, sh - PAD * 2) + 'px';\r
    const ph = pop.offsetHeight;\r
    const room = {\r
      bottom: r.y + r.h + GAP + ph <= sh - PAD,\r
      top: r.y - GAP - ph >= PAD,\r
      right: r.x + r.w + GAP + pw <= sw - PAD,\r
      left: r.x - GAP - pw >= PAD,\r
    };\r
    const wanted = s.placement && s.placement !== 'auto' ? s.placement : null;\r
    const order: (keyof typeof room)[] = sw < NARROW ? ['bottom', 'top'] : wanted ? [wanted, 'bottom', 'right', 'left', 'top'] : ['bottom', 'right', 'left', 'top'];\r
    const side = el ? order.find((k) => room[k]) ?? 'bottom' : 'center';\r
    let px = r.x + r.w / 2 - pw / 2;\r
    let py = r.y + r.h + GAP;\r
    if (side === 'top') py = r.y - GAP - ph;\r
    else if (side === 'right' || side === 'left') {\r
      px = side === 'right' ? r.x + r.w + GAP : r.x - GAP - pw;\r
      py = r.y + r.h / 2 - ph / 2;\r
    } else if (side === 'center') py = sh / 2 - ph / 2;\r
    px = round(fit(px, PAD, Math.max(PAD, sw - pw - PAD)));\r
    py = round(fit(py, PAD, Math.max(PAD, sh - ph - PAD)));\r
    pop.dataset['side'] = side;\r
    const pto = 'translate(' + px + 'px,' + py + 'px)';\r
    if (animate) pop.style.transform = pto;\r
    else {\r
      pop.style.transitionProperty = 'opacity';\r
      pop.style.transform = pto;\r
      void pop.offsetWidth;\r
      pop.style.transitionProperty = '';\r
    }\r
\r
    // An unmoved box covering target and popover, so scrolling can bring both into view mid-glide.\r
    const top = Math.min(r.y, py);\r
    const bottom = Math.max(r.y + r.h, py + ph);\r
    probe.style.top = top + 'px';\r
    probe.style.height = bottom - top + 'px';\r
  };\r
\r
  const placeRef = useRef(place);\r
  useLayoutEffect(() => {\r
    placeRef.current = place;\r
  });\r
\r
  useLayoutEffect(() => {\r
    const changed = lastIndex.current !== index;\r
    lastIndex.current = index;\r
    if (index < 0) {\r
      prevRect.current = null;\r
      return;\r
    }\r
    placeRef.current(changed && prevRect.current !== null);\r
    if (!changed) return;\r
    const pop = popRef.current;\r
    if (focusOnOpen.current && pop) {\r
      focusOnOpen.current = false;\r
      pop.focus({ preventScroll: true });\r
    }\r
    if (scrollOnStep.current) {\r
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
      probeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });\r
    }\r
    // The latest place() is read from its ref; index and steps are what matter here.\r
  }, [index, steps]);\r
\r
  // Re-measure when the stage or the screen inside it changes size.\r
  useEffect(() => {\r
    const stage = stageRef.current;\r
    if (!active || !stage) return;\r
    const ro = new ResizeObserver(() => {\r
      if (stage.clientWidth + 'x' + stage.clientHeight !== lastSize.current) placeRef.current(false);\r
    });\r
    ro.observe(stage);\r
    const screen = stage.firstElementChild;\r
    if (screen) ro.observe(screen);\r
    return () => ro.disconnect();\r
  }, [active]);\r
\r
  const go = (i: number) => {\r
    const s = steps[i];\r
    if (!s) return;\r
    scrollOnStep.current = true;\r
    setStep(i);\r
    setAnnounce('Step ' + (i + 1) + ' of ' + count + ': ' + s.title);\r
    onStepChange?.(i, s);\r
  };\r
\r
  const start = () => {\r
    const s = steps[0];\r
    if (!s) return;\r
    if (index === 0) {\r
      popRef.current?.focus();\r
      return;\r
    }\r
    focusOnOpen.current = true;\r
    scrollOnStep.current = true;\r
    setStep(0);\r
    setAnnounce('');\r
    onStepChange?.(0, s);\r
  };\r
\r
  const end = (completed: boolean) => {\r
    const root = rootRef.current;\r
    const a = document.activeElement;\r
    if (!a || a === document.body || (root && root.contains(a))) startRef.current?.focus({ preventScroll: true });\r
    setStep(-1);\r
    setAnnounce(completed ? 'Tour finished.' : 'Tour closed.');\r
    onFinish?.(completed);\r
  };\r
\r
  const endRef = useRef(end);\r
  useLayoutEffect(() => {\r
    endRef.current = end;\r
  });\r
\r
  // Esc ends the tour while focus is in the component or nowhere in particular.\r
  useEffect(() => {\r
    if (!active) return;\r
    const onKey = (e: globalThis.KeyboardEvent) => {\r
      if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;\r
      const a = document.activeElement;\r
      const root = rootRef.current;\r
      if (a && a !== document.body && !(root && root.contains(a))) return;\r
      e.preventDefault();\r
      endRef.current(false);\r
    };\r
    document.addEventListener('keydown', onKey);\r
    return () => document.removeEventListener('keydown', onKey);\r
  }, [active]);\r
\r
  // Optional start after mount (once, after the first paint); focus stays where the visitor is.\r
  const autoDone = useRef(false);\r
  useEffect(() => {\r
    const first = steps[0];\r
    if (!autoStart || autoDone.current || !first) return;\r
    const raf = requestAnimationFrame(() => {\r
      autoDone.current = true;\r
      focusOnOpen.current = false;\r
      scrollOnStep.current = false;\r
      setStep(0);\r
      onStepChange?.(0, first);\r
    });\r
    return () => cancelAnimationFrame(raf);\r
  }, [autoStart, steps, onStepChange]);\r
\r
  const next = () => (index >= count - 1 ? end(true) : go(index + 1));\r
  const back = () => {\r
    if (index > 0) go(index - 1);\r
  };\r
\r
  const onPopKey = (e: KeyboardEvent<HTMLDivElement>) => {\r
    if (e.altKey || e.ctrlKey || e.metaKey) return;\r
    if (e.key === 'ArrowRight') {\r
      e.preventDefault();\r
      next();\r
    } else if (e.key === 'ArrowLeft') {\r
      e.preventDefault();\r
      back();\r
    }\r
  };\r
\r
  const vars = { '--pt-accent-prop': accent } as CSSProperties;\r
  const last = index === count - 1;\r
  const progress = { transform: 'scaleX(' + (active ? (index + 1) / count : 0) + ')' } as CSSProperties;\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      className={C.root + ' ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      data-active={active || undefined}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <div className={C.bar}>\r
        <div className={C.intro}>\r
          <p className={C.eyebrow}>\r
            <span>{eyebrow}</span>\r
            {note && <span className={C.note}>{note}</span>}\r
          </p>\r
          <h2 id={titleId} className={C.title}>\r
            {title}\r
          </h2>\r
          {text && <p className={C.text}>{text}</p>}\r
        </div>\r
        {count > 0 ? (\r
          <button ref={startRef} type="button" className={C.start} onClick={start}>\r
            {icon('M8 5.5v13l10.5-6.5z')}\r
            <span>{startLabel}</span>\r
          </button>\r
        ) : (\r
          <p className={C.empty}>{emptyText}</p>\r
        )}\r
      </div>\r
\r
      <div ref={stageRef} className={C.stage}>\r
        {children ?? <SampleScreen />}\r
        <div className={C.clip} aria-hidden="true">\r
          <div ref={spotRef} className={C.spot} />\r
        </div>\r
        <div ref={probeRef} className={C.probe} aria-hidden="true" />\r
        <div\r
          ref={popRef}\r
          className={C.pop}\r
          role="dialog"\r
          aria-labelledby={popTitleId}\r
          aria-describedby={popBodyId}\r
          tabIndex={-1}\r
          hidden={!active}\r
          onKeyDown={onPopKey}\r
        >\r
          <div className={C.meta}>\r
            <span className={C.count}>{active ? index + 1 + ' of ' + count : ''}</span>\r
            <span className={C.track} aria-hidden="true">\r
              <span className={C.fill} style={progress} />\r
            </span>\r
          </div>\r
          <h3 id={popTitleId} className={C.ptitle}>\r
            {current?.title}\r
          </h3>\r
          <p id={popBodyId} className={C.pbody}>\r
            {current?.body}\r
          </p>\r
          <div className={C.actions}>\r
            <button type="button" className={C.skip} onClick={() => end(false)}>\r
              Skip\r
            </button>\r
            {count > 1 && (\r
              <button type="button" className={C.back} aria-disabled={index <= 0 || undefined} onClick={back}>\r
                Back\r
              </button>\r
            )}\r
            <button type="button" className={C.next} onClick={next}>\r
              {last ? 'Finish' : 'Next'}\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
      <div className={C.sr} role="status" aria-live="polite">\r
        {announce}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};