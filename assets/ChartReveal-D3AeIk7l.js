var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';\r
\r
/** One line, area or set of bars. */\r
export interface ChartSeries {\r
  /** Name shown in the legend, the readout and the data table. */\r
  name: string;\r
  /** One value per label. Missing values count as 0. */\r
  values: number[];\r
}\r
\r
/**\r
 * ChartReveal — an SVG line, area or bar chart that draws itself in when it\r
 * scrolls into view. A scrub cursor shows the values at a point with the mouse,\r
 * touch, pen or the keyboard, and a hidden data table carries every value for\r
 * screen readers.\r
 */\r
export interface ChartRevealProps {\r
  /** Labels along the bottom, one per point. */\r
  labels?: string[];\r
  /** Up to 3 series. Defaults to sample data. */\r
  series?: ChartSeries[];\r
  /** area (the first series is filled), line or bar. */\r
  type?: 'area' | 'line' | 'bar';\r
  /** Title of the chart. */\r
  title?: string;\r
  /** Small note next to the title, e.g. 'Sample data' or a source. */\r
  note?: string;\r
  /** Formats every value shown (axis, readout, table). */\r
  format?: (value: number) => string;\r
  /** Height of the plot in px. */\r
  height?: number;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/cr relative box-border grid grid-cols-[minmax(0,1fr)_auto] max-[420px]:grid-cols-[minmax(0,1fr)] items-start gap-x-4 gap-y-3.5 w-full max-w-full min-w-0 m-0 p-[clamp(16px,4vw,24px)] isolate overflow-hidden border border-[color:var(--chrev-border)] rounded-[20px] bg-[color:var(--chrev-bg)] text-[color:var(--chrev-fg)] [box-shadow:var(--chrev-shadow)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--chrev-accent:var(--cg-accent,var(--chrev-accent-prop,#4cb8ff))] [--chrev-focus:var(--cg-focus,var(--chrev-s1))] data-[theme=dark]:[--chrev-bg:var(--cg-card,#0a1622)] data-[theme=dark]:[--chrev-fg:var(--cg-card-fg,var(--cg-fg,#e6f0f8))] data-[theme=dark]:[--chrev-muted:var(--cg-muted,#8fa3b5)] data-[theme=dark]:[--chrev-border:var(--cg-border,#1b2c3c)] data-[theme=dark]:[--chrev-s1:var(--chrev-accent)] data-[theme=dark]:[--chrev-s2:#f2c14e] data-[theme=dark]:[--chrev-s3:#ff8f7a] data-[theme=dark]:[--chrev-shadow:0_30px_70px_-42px_rgb(0_0_0/0.85)] data-[theme=dark]:[--chrev-glow:#f2c14e] data-[theme=light]:[--chrev-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--chrev-fg:var(--cg-card-fg,var(--cg-fg,#0d1b2a))] data-[theme=light]:[--chrev-muted:var(--cg-muted,#55687a)] data-[theme=light]:[--chrev-border:var(--cg-border,#dbe5ee)] data-[theme=light]:[--chrev-s1:color-mix(in_oklab,var(--chrev-accent)_62%,#001428)] data-[theme=light]:[--chrev-s2:#8a6100] data-[theme=light]:[--chrev-s3:#b4402f] data-[theme=light]:[--chrev-shadow:0_30px_70px_-46px_rgb(10_40_70/0.35)] data-[theme=light]:[--chrev-glow:#f5b83d] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(60%_170px_at_100%_0%,color-mix(in_oklab,var(--chrev-glow)_16%,transparent),transparent_72%),radial-gradient(70%_220px_at_0%_100%,color-mix(in_oklab,var(--chrev-accent)_14%,transparent),transparent_75%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  cap: "flex flex-wrap items-center gap-x-2.5 gap-y-2 min-w-0",\r
  title: "min-w-0 [font:600_clamp(17px,2.4vw,20px)/1.25_var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] tracking-[-0.01em] [overflow-wrap:anywhere]",\r
  note: "py-1 px-[9px] border border-[color:var(--chrev-border)] rounded-full text-[color:var(--chrev-muted)] text-[11.5px] font-semibold tracking-[0.06em] leading-[1.2] uppercase [overflow-wrap:anywhere]",\r
  big: "grid justify-items-end max-[420px]:justify-items-start min-w-0 text-right max-[420px]:text-left",\r
  bigValue: "[font:700_clamp(22px,4vw,30px)/1.05_var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] tabular-nums tracking-[-0.02em]",\r
  bigLabel: "mt-1 text-[color:var(--chrev-muted)] text-[12.5px] [overflow-wrap:anywhere]",\r
  legend: "col-span-full flex flex-wrap gap-x-[18px] gap-y-1.5 m-0 p-0 list-none",\r
  key: "inline-flex items-center gap-2 min-w-0 text-[color:var(--chrev-fg)] text-[13px] leading-[1.3]",\r
  keyName: "[overflow-wrap:anywhere]",\r
  swatch: "flex-none overflow-visible",\r
  frame: "col-span-full grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 min-w-0",\r
  yaxis: "relative h-[var(--chrev-h)] text-[color:var(--chrev-muted)] text-[11.5px] tabular-nums text-right",\r
  sizer: "block invisible h-0 overflow-hidden whitespace-nowrap",\r
  ytick: "absolute right-0 -translate-y-1/2 whitespace-nowrap leading-none",\r
  plot: "relative h-[var(--chrev-h)] min-w-0 rounded-lg touch-pan-y cursor-crosshair outline-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--chrev-focus)]",\r
  svg: "block w-full overflow-visible",\r
  empty: "grid place-items-center h-[var(--chrev-h)] m-0 border border-dashed border-[color:var(--chrev-border)] rounded-xl text-[color:var(--chrev-muted)] text-[14px]",\r
  grid: "[stroke:color-mix(in_oklab,var(--chrev-fg)_11%,transparent)] [stroke-width:1] [stroke-dasharray:2_5] data-[zero]:[stroke:color-mix(in_oklab,var(--chrev-fg)_30%,transparent)] data-[zero]:[stroke-dasharray:none] forced-colors:[stroke:GrayText]",\r
  stopA: "[stop-color:var(--chrev-s1)] [stop-opacity:0.42] group-data-[decoration=none]/cr:[stop-opacity:0.14]",\r
  stopB: "[stop-color:var(--chrev-s1)] [stop-opacity:0] group-data-[decoration=none]/cr:[stop-opacity:0.14]",\r
  area: "forced-colors:[fill:none]",\r
  line: "[fill:none] [stroke:var(--c)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round] forced-colors:[stroke:CanvasText]",\r
  marker: "[fill:var(--chrev-bg)] [stroke:var(--c)] [stroke-width:2] forced-colors:[stroke:CanvasText] forced-colors:[fill:Canvas]",\r
  bar: "[fill:var(--c)] [stroke:none] [transform-box:fill-box] [transform-origin:50%_100%] data-[neg]:[transform-origin:50%_0%] data-[k=1]:[stroke:var(--chrev-s2)] data-[k=1]:[stroke-width:1.5] data-[k=2]:[fill:color-mix(in_oklab,var(--chrev-s3)_18%,transparent)] data-[k=2]:[stroke:var(--chrev-s3)] data-[k=2]:[stroke-width:1.5] group-data-[anim]/cr:[transform:scaleY(0)] group-data-[anim=play]/cr:[transform:scaleY(1)] group-data-[anim=play]/cr:[transition:transform_.7s_cubic-bezier(.22,1,.36,1)_var(--d,0ms)] motion-reduce:[transform:none]! motion-reduce:[transition:none]! forced-colors:[stroke:CanvasText] forced-colors:data-[k=0]:[fill:CanvasText] forced-colors:data-[k=2]:[fill:Canvas]",\r
  keyBar: "[fill:var(--c)] [stroke:none] data-[k=1]:[stroke:var(--chrev-s2)] data-[k=1]:[stroke-width:1.5] data-[k=2]:[fill:color-mix(in_oklab,var(--chrev-s3)_18%,transparent)] data-[k=2]:[stroke:var(--chrev-s3)] data-[k=2]:[stroke-width:1.5] forced-colors:[stroke:CanvasText] forced-colors:data-[k=0]:[fill:CanvasText] forced-colors:data-[k=2]:[fill:Canvas]",\r
  hatchBg: "[fill:color-mix(in_oklab,var(--chrev-s2)_16%,transparent)] forced-colors:[fill:Canvas]",\r
  hatch: "[stroke:var(--chrev-s2)] [stroke-width:3] forced-colors:[stroke:CanvasText]",\r
  band: "[fill:color-mix(in_oklab,var(--chrev-fg)_7%,transparent)]",\r
  cursor: "",\r
  cursorLine: "[stroke:color-mix(in_oklab,var(--chrev-fg)_55%,transparent)] [stroke-width:1] forced-colors:[stroke:Highlight] forced-colors:[stroke-width:2]",\r
  dot: "[fill:var(--c)] [stroke:var(--chrev-bg)] [stroke-width:2.5] forced-colors:[fill:CanvasText] forced-colors:[stroke:Canvas]",\r
  wipe: "group-data-[anim]/cr:[transform:scaleX(0)] group-data-[anim=play]/cr:[transform:scaleX(1)] group-data-[anim=play]/cr:[transition:transform_1.5s_cubic-bezier(.5,.05,.25,1)] motion-reduce:[transform:none]! motion-reduce:[transition:none]!",\r
  tip: "absolute top-0.5 z-[2] grid gap-1 box-border w-max max-w-[min(240px,calc(50%_-_14px))] py-[7px] px-2.5 border border-[color:var(--chrev-border)] rounded-[10px] bg-[color-mix(in_oklab,var(--chrev-bg)_92%,var(--chrev-fg))] [box-shadow:0_10px_24px_-14px_rgb(0_0_0/0.6)] text-[color:var(--chrev-fg)] text-[12px] leading-[1.3] pointer-events-none forced-colors:border-[CanvasText]",\r
  tipLabel: "font-bold [overflow-wrap:anywhere]",\r
  tipRow: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1.5",\r
  tipName: "text-[color:var(--chrev-muted)] [overflow-wrap:anywhere]",\r
  tipValue: "font-semibold tabular-nums",\r
  tipKey: "w-2 h-2 border-2 border-[color:var(--c)] rounded-full bg-[color:var(--c)] data-[k=1]:rounded-[1px] data-[k=2]:rounded-[1px] data-[k=2]:bg-transparent data-[k=2]:[transform:rotate(45deg)_scale(.85)] forced-colors:[forced-color-adjust:none] forced-colors:border-[CanvasText] forced-colors:bg-[CanvasText] forced-colors:data-[k=2]:bg-[Canvas]",\r
  xaxis: "relative h-7 overflow-hidden text-[color:var(--chrev-muted)] text-[11.5px]",\r
  xtick: "absolute top-2 [transform:translateX(-50%)] data-[edge=start]:[transform:translateX(-14px)] data-[edge=end]:[transform:translateX(calc(-100%_+_14px))] overflow-hidden text-ellipsis whitespace-nowrap leading-[1.3] data-[on]:text-[color:var(--chrev-fg)] data-[on]:font-semibold",\r
  sr: "sr-only",\r
};\r
\r
/** Sample data: replace it with your own. */\r
const SAMPLE_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];\r
const SAMPLE_SERIES: ChartSeries[] = [\r
  { name: 'This year', values: [3200, 3750, 4100, 3980, 5150, 5900, 6420, 6100, 7280, 7900, 8650, 9400] },\r
  { name: 'Last year', values: [2900, 3100, 2980, 3620, 3900, 4380, 4200, 4870, 5120, 5600, 5890, 6300] },\r
];\r
\r
const NO_LABELS: string[] = [];\r
const COMPACT = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });\r
const defaultFormat = (v: number) => COMPACT.format(v);\r
\r
const PAD_T = 14;\r
const PAD_B = 10;\r
const PAD_X = 14;\r
const DASHES = ['', '7 5', '1.5 5'];\r
const r2 = (v: number) => Math.round(v * 100) / 100;\r
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
\r
/** Round axis bounds and 4–6 ticks that include zero. */\r
function scale(values: number[]) {\r
  let lo = Math.min(0, ...values);\r
  let hi = Math.max(0, ...values);\r
  if (lo === hi) hi = lo + 1;\r
  const raw = (hi - lo) / 4;\r
  const mag = 10 ** Math.floor(Math.log10(raw));\r
  const norm = raw / mag;\r
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;\r
  lo = Math.floor(lo / step) * step;\r
  hi = Math.ceil(hi / step) * step;\r
  const ticks: number[] = [];\r
  for (let k = 0; lo + k * step <= hi + step / 2; k++) ticks.push(Number((lo + k * step).toFixed(10)));\r
  return { lo, hi, ticks };\r
}\r
\r
/** A smooth curve through the points that never overshoots them (monotone in x). */\r
function curve(pts: [number, number][]) {\r
  const n = pts.length;\r
  if (n < 3) return pts.map((p, i) => (i ? 'L' : 'M') + r2(p[0]) + ' ' + r2(p[1])).join(' ');\r
  const xs = pts.map((p) => p[0]);\r
  const ys = pts.map((p) => p[1]);\r
  const at = (a: number[], i: number) => a[i] ?? 0;\r
  const s: number[] = [];\r
  for (let i = 0; i < n - 1; i++) s.push((at(ys, i + 1) - at(ys, i)) / (at(xs, i + 1) - at(xs, i) || 1));\r
  const t: number[] = [at(s, 0)];\r
  for (let i = 1; i < n - 1; i++) {\r
    const a = at(s, i - 1);\r
    const b = at(s, i);\r
    t.push(a * b <= 0 ? 0 : 2 / (1 / a + 1 / b));\r
  }\r
  t.push(at(s, n - 2));\r
  let d = 'M' + r2(at(xs, 0)) + ' ' + r2(at(ys, 0));\r
  for (let i = 0; i < n - 1; i++) {\r
    const h = (at(xs, i + 1) - at(xs, i)) / 3;\r
    d += ' C' + r2(at(xs, i) + h) + ' ' + r2(at(ys, i) + at(t, i) * h) + ' ' + r2(at(xs, i + 1) - h) + ' ' + r2(at(ys, i + 1) - at(t, i + 1) * h) + ' ' + r2(at(xs, i + 1)) + ' ' + r2(at(ys, i + 1));\r
  }\r
  return d;\r
}\r
\r
/** Marker shape per series, so the series differ by more than colour. */\r
function Marker({ shape, x, y, size, className }: { shape: number; x: number; y: number; size: number; className: string }) {\r
  if (shape === 1) return <rect className={className} x={r2(x - size)} y={r2(y - size)} width={size * 2} height={size * 2} rx={1} />;\r
  if (shape === 2) {\r
    const k = size * 1.35;\r
    return <path className={className} d={'M' + r2(x) + ' ' + r2(y - k) + 'L' + r2(x + k) + ' ' + r2(y) + 'L' + r2(x) + ' ' + r2(y + k) + 'L' + r2(x - k) + ' ' + r2(y) + 'Z'} />;\r
  }\r
  return <circle className={className} cx={r2(x)} cy={r2(y)} r={size} />;\r
}\r
\r
export default function ChartReveal({\r
  labels,\r
  series,\r
  type = 'area',\r
  title = 'Monthly readers',\r
  note,\r
  format = defaultFormat,\r
  height = 240,\r
  theme = 'dark',\r
  accent = '#4CB8FF',\r
  decoration = 'default',\r
  className = '',\r
}: ChartRevealProps) {\r
  const uid = useId();\r
  const sid = 'chrev' + uid.replace(/[^\\w-]/g, '');\r
  const sample = series === undefined;\r
  const allSeries = useMemo(() => (series ?? SAMPLE_SERIES).slice(0, 3), [series]);\r
  const names = labels ?? (sample ? SAMPLE_LABELS : NO_LABELS);\r
  const n = allSeries.length ? Math.max(names.length, ...allSeries.map((s) => s.values.length)) : 0;\r
  const noteText = note ?? (sample ? 'Sample data' : '');\r
  const H = Math.max(120, height);\r
\r
  const [W, setW] = useState(640);\r
  const [measured, setMeasured] = useState(false);\r
  const [picked, setPicked] = useState(-1);\r
  const [scrub, setScrub] = useState(false);\r
  const [live, setLive] = useState('');\r
  const rootRef = useRef<HTMLElement>(null);\r
  const plotRef = useRef<HTMLDivElement>(null);\r
  const capture = useRef(-1);\r
  const timer = useRef(0);\r
  const active = n ? (picked < 0 ? n - 1 : clamp(picked, 0, n - 1)) : -1;\r
\r
  const data = useMemo(() => {\r
    const label = (i: number) => names[i] ?? 'Point ' + (i + 1);\r
    const rows = allSeries.map((s) => Array.from({ length: n }, (_, i) => {\r
      const v = s.values[i];\r
      return typeof v === 'number' && Number.isFinite(v) ? v : 0;\r
    }));\r
    const { lo, hi, ticks } = scale(rows.flat());\r
    const top = PAD_T;\r
    const bottom = H - PAD_B;\r
    const y = (v: number) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);\r
    const band = n ? W / n : W;\r
    const x = (i: number) => (type === 'bar' ? band * (i + 0.5) : n <= 1 ? W / 2 : PAD_X + (i * (W - PAD_X * 2)) / (n - 1));\r
    const base = y(clamp(0, lo, hi));\r
    const lines = rows.map((row) => curve(row.map((v, i) => [x(i), y(v)] as [number, number])));\r
    const area = type === 'area' && n > 1 && rows[0] ? (lines[0] ?? '') + ' L' + r2(x(n - 1)) + ' ' + r2(base) + ' L' + r2(x(0)) + ' ' + r2(base) + ' Z' : '';\r
    return { label, rows, ticks, y, x, band, base, lines, area };\r
  }, [allSeries, names, n, H, W, type]);\r
\r
  const readout = (i: number) => data.rows.map((row, k) => (allSeries[k]?.name ?? '') + ' ' + format(row[i] ?? 0)).join(', ');\r
  const announce = (i: number) => data.label(i) + '. ' + readout(i) + '. Point ' + (i + 1) + ' of ' + n + '.';\r
\r
  // Measure the plot so the SVG is drawn 1:1 (text and strokes never stretch).\r
  useEffect(() => {\r
    const el = plotRef.current;\r
    if (!el) return;\r
    const read = () => {\r
      const w = Math.round(el.clientWidth);\r
      if (w > 0) setW(w);\r
      setMeasured(true);\r
    };\r
    read();\r
    const ro = new ResizeObserver(read);\r
    ro.observe(el);\r
    return () => ro.disconnect();\r
  }, [n]);\r
\r
  // Draw-in: the server renders the finished chart. Only after this effect\r
  // arms it does it hide, and it draws in once it scrolls into view.\r
  const hasData = n > 0;\r
  useLayoutEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !hasData || typeof IntersectionObserver === 'undefined') return;\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    root.setAttribute('data-anim', 'armed');\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        if (!entries.some((e) => e.isIntersecting)) return;\r
        void root.getBoundingClientRect();\r
        root.setAttribute('data-anim', 'play');\r
        io.disconnect();\r
      },\r
      { threshold: 0.25 },\r
    );\r
    io.observe(root);\r
    return () => {\r
      io.disconnect();\r
      root.removeAttribute('data-anim');\r
    };\r
  }, [hasData]);\r
\r
  useEffect(() => () => window.clearTimeout(timer.current), []);\r
\r
  const go = (i: number) => {\r
    const next = clamp(i, 0, n - 1);\r
    setPicked(next);\r
    setScrub(true);\r
    // Throttled: only the point the user settles on is read out.\r
    window.clearTimeout(timer.current);\r
    timer.current = window.setTimeout(() => setLive(announce(next)), 320);\r
  };\r
\r
  const indexAt = (clientX: number) => {\r
    const el = plotRef.current;\r
    if (!el) return active;\r
    const rect = el.getBoundingClientRect();\r
    const px = ((clientX - rect.left) / (rect.width || 1)) * W;\r
    if (type === 'bar') return Math.floor(px / data.band);\r
    return n <= 1 ? 0 : Math.round(((px - PAD_X) / (W - PAD_X * 2)) * (n - 1));\r
  };\r
\r
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {\r
    if (!n || (e.pointerType === 'mouse' && e.button !== 0)) return;\r
    if (e.pointerType !== 'mouse') {\r
      try {\r
        e.currentTarget.setPointerCapture(e.pointerId);\r
        capture.current = e.pointerId;\r
      } catch {\r
        capture.current = -1;\r
      }\r
    }\r
    go(indexAt(e.clientX));\r
  };\r
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {\r
    if (!n) return;\r
    if (e.pointerType === 'mouse' || capture.current === e.pointerId) {\r
      const i = clamp(indexAt(e.clientX), 0, n - 1);\r
      if (i !== active || !scrub) go(i);\r
    }\r
  };\r
  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {\r
    if (capture.current !== e.pointerId) return;\r
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);\r
    capture.current = -1;\r
  };\r
  const onPointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {\r
    if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget) setScrub(false);\r
  };\r
\r
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {\r
    if (!n) return;\r
    const page = Math.max(1, Math.round(n / 10));\r
    const moves: Record<string, number> = {\r
      ArrowRight: active + 1,\r
      ArrowUp: active + 1,\r
      ArrowLeft: active - 1,\r
      ArrowDown: active - 1,\r
      Home: 0,\r
      End: n - 1,\r
      PageUp: active + page,\r
      PageDown: active - page,\r
    };\r
    const next = moves[e.key];\r
    if (next === undefined) return;\r
    e.preventDefault();\r
    go(next);\r
  };\r
\r
  const vars = { '--chrev-accent-prop': accent, '--chrev-h': H + 'px' } as CSSProperties;\r
  const showMarkers = type !== 'bar' && n <= 24;\r
  const tickLabels = data.ticks.map((t) => format(t));\r
  const widest = tickLabels.reduce((a, b) => (b.length > a.length ? b : a), '');\r
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 52))));\r
  const ax = active >= 0 ? data.x(active) : 0;\r
  const tipRight = ax > W / 2;\r
  const summary =\r
    title + '. ' + (type === 'bar' ? 'Bar' : type === 'line' ? 'Line' : 'Area') + ' chart of ' + allSeries.map((s) => s.name).join(', ') +\r
    (n ? ' over ' + n + ' points, from ' + data.label(0) + ' to ' + data.label(n - 1) + '.' : '.') + (noteText ? ' ' + noteText + '.' : '') + ' All values are in the table that follows.';\r
  const groupW = data.band * 0.72;\r
  const slot = allSeries.length ? groupW / allSeries.length : groupW;\r
\r
  return (\r
    <figure ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-type={type} style={vars}>\r
      <figcaption className={C.cap}>\r
        <span className={C.title}>{title}</span>\r
        {noteText && <span className={C.note}>{noteText}</span>}\r
      </figcaption>\r
      {active >= 0 && (\r
        <div className={C.big} aria-hidden="true">\r
          <span className={C.bigValue}>{format(data.rows[0]?.[active] ?? 0)}</span>\r
          <span className={C.bigLabel}>{data.label(active) + ' · ' + (allSeries[0]?.name ?? '')}</span>\r
        </div>\r
      )}\r
      {n > 0 && (\r
        <ul className={C.legend} aria-label="Legend">\r
          {allSeries.map((s, k) => (\r
            <li key={k} className={C.key} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>\r
              <svg className={C.swatch} viewBox="0 0 28 12" width="28" height="12" aria-hidden="true" focusable="false">\r
                {type === 'bar' ? (\r
                  <rect className={C.keyBar} data-k={k} x="5" y="1" width="18" height="10" rx="2" style={k === 1 ? { fill: 'url(#' + sid + '-hatch)' } : undefined} />\r
                ) : (\r
                  <>\r
                    <line className={C.line} x1="1" y1="6" x2="27" y2="6" strokeDasharray={DASHES[k] || undefined} />\r
                    <Marker shape={k} x={14} y={6} size={3.2} className={C.marker} />\r
                  </>\r
                )}\r
              </svg>\r
              <span className={C.keyName}>{s.name}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
      <div className={C.frame}>\r
        <div className={C.yaxis} aria-hidden="true">\r
          <span className={C.sizer}>{widest}</span>\r
          {n > 0 &&\r
            data.ticks.map((t, i) => (\r
              <span key={i} className={C.ytick} style={{ top: r2(data.y(t)) + 'px' }}>\r
                {tickLabels[i]}\r
              </span>\r
            ))}\r
        </div>\r
        {n === 0 ? (\r
          <p className={C.empty}>No data to show.</p>\r
        ) : (\r
          <div\r
            ref={plotRef}\r
            className={C.plot}\r
            role="slider"\r
            tabIndex={0}\r
            aria-label={title + ', move through points'}\r
            aria-orientation="horizontal"\r
            aria-valuemin={1}\r
            aria-valuemax={n}\r
            aria-valuenow={active + 1}\r
            aria-valuetext={data.label(active) + ': ' + readout(active)}\r
            aria-describedby={sid + '-sum ' + sid + '-hint'}\r
            data-scrub={scrub || undefined}\r
            onKeyDown={onKeyDown}\r
            onFocus={() => setScrub(true)}\r
            onBlur={() => setScrub(false)}\r
            onPointerDown={onPointerDown}\r
            onPointerMove={onPointerMove}\r
            onPointerUp={onPointerEnd}\r
            onPointerCancel={onPointerEnd}\r
            onPointerLeave={onPointerLeave}\r
          >\r
            <svg\r
              className={C.svg}\r
              viewBox={'0 0 ' + W + ' ' + H}\r
              width="100%"\r
              height={H}\r
              preserveAspectRatio="none"\r
              aria-hidden="true"\r
              focusable="false"\r
            >\r
              <defs>\r
                <linearGradient id={sid + '-fill'} x1="0" y1="0" x2="0" y2="1">\r
                  <stop className={C.stopA} offset="0" />\r
                  <stop className={C.stopB} offset="1" />\r
                </linearGradient>\r
                <pattern id={sid + '-hatch'} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\r
                  <rect className={C.hatchBg} width="6" height="6" />\r
                  <line className={C.hatch} x1="0" y1="0" x2="0" y2="6" />\r
                </pattern>\r
                <clipPath id={sid + '-wipe'}>\r
                  <rect className={C.wipe} x="0" y="0" width={W} height={H} />\r
                </clipPath>\r
              </defs>\r
              {data.ticks.map((t, i) => (\r
                <line key={i} className={C.grid} data-zero={t === 0 || undefined} x1="0" x2={W} y1={r2(data.y(t))} y2={r2(data.y(t))} vectorEffect={measured ? undefined : 'non-scaling-stroke'} />\r
              ))}\r
              {type === 'bar' && scrub && <rect className={C.band} x={r2(data.band * active)} y={PAD_T - 6} width={r2(data.band)} height={H - PAD_T - PAD_B + 6} />}\r
              {type === 'bar' ? (\r
                <g>\r
                  {data.rows.map((row, k) =>\r
                    row.map((v, i) => {\r
                      const y0 = data.y(Math.max(v, 0));\r
                      const h = Math.max(Math.abs(data.y(v) - data.base), v === 0 ? 0 : 1);\r
                      return (\r
                        <rect\r
                          key={k + '-' + i}\r
                          className={C.bar}\r
                          data-k={k}\r
                          data-neg={v < 0 || undefined}\r
                          x={r2(data.x(i) - groupW / 2 + k * slot + 1)}\r
                          y={r2(v < 0 ? data.base : y0)}\r
                          width={r2(Math.max(1, slot - 2))}\r
                          height={r2(h)}\r
                          rx={Math.min(3, slot / 4)}\r
                          style={{ '--c': 'var(--chrev-s' + (k + 1) + ')', '--d': Math.round(i * Math.min(45, 700 / n)) + 'ms', fill: k === 1 ? 'url(#' + sid + '-hatch)' : undefined } as CSSProperties}\r
                        />\r
                      );\r
                    }),\r
                  )}\r
                </g>\r
              ) : (\r
                <g clipPath={'url(#' + sid + '-wipe)'}>\r
                  {data.area && <path className={C.area} d={data.area} fill={'url(#' + sid + '-fill)'} />}\r
                  {data.lines.map((d, k) => (\r
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>\r
                      {n > 1 && <path className={C.line} d={d} strokeDasharray={DASHES[k] || undefined} vectorEffect={measured ? undefined : 'non-scaling-stroke'} />}\r
                      {(showMarkers || n === 1) && (data.rows[k] ?? []).map((v, i) => <Marker key={i} shape={k} x={data.x(i)} y={data.y(v)} size={3.4} className={C.marker} />)}\r
                    </g>\r
                  ))}\r
                </g>\r
              )}\r
              {type !== 'bar' && scrub && (\r
                <g className={C.cursor}>\r
                  <line className={C.cursorLine} x1={r2(ax)} x2={r2(ax)} y1={PAD_T - 6} y2={H - PAD_B} />\r
                  {data.rows.map((row, k) => (\r
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>\r
                      <Marker shape={k} x={ax} y={data.y(row[active] ?? 0)} size={5.2} className={C.dot} />\r
                    </g>\r
                  ))}\r
                </g>\r
              )}\r
            </svg>\r
            {scrub && (\r
              <div\r
                className={C.tip}\r
                aria-hidden="true"\r
                style={tipRight ? { right: r2(((W - ax) / W) * 100) + '%', marginRight: 12 } : { left: r2((ax / W) * 100) + '%', marginLeft: 12 }}\r
              >\r
                <span className={C.tipLabel}>{data.label(active)}</span>\r
                {data.rows.map((row, k) => (\r
                  <span key={k} className={C.tipRow} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>\r
                    <span className={C.tipKey} data-k={k} />\r
                    <span className={C.tipName}>{allSeries[k]?.name}</span>\r
                    <span className={C.tipValue}>{format(row[active] ?? 0)}</span>\r
                  </span>\r
                ))}\r
              </div>\r
            )}\r
          </div>\r
        )}\r
        <span aria-hidden="true" />\r
        {n > 0 && (\r
          <div className={C.xaxis} aria-hidden="true">\r
            {Array.from({ length: n }, (_, i) =>\r
              (n - 1 - i) % every === 0 ? (\r
                <span\r
                  key={i}\r
                  className={C.xtick}\r
                  data-edge={i === 0 && type !== 'bar' ? 'start' : i === n - 1 && type !== 'bar' ? 'end' : undefined}\r
                  data-on={(scrub && i === active) || undefined}\r
                  style={{ left: r2((data.x(i) / W) * 100) + '%', maxWidth: Math.round(Math.max(36, (W / n) * every - 6)) + 'px' }}\r
                >\r
                  {data.label(i)}\r
                </span>\r
              ) : null,\r
            )}\r
          </div>\r
        )}\r
      </div>\r
      <p id={sid + '-sum'} className={C.sr}>\r
        {summary}\r
      </p>\r
      <p id={sid + '-hint'} className={C.sr}>\r
        Use the arrow keys to move between points, Page Up and Page Down to move by a tenth, Home and End to jump to the first or last point.\r
      </p>\r
      {n > 0 && (\r
        <table className={C.sr}>\r
          <caption>{title + (noteText ? ' (' + noteText + ')' : '')}</caption>\r
          <thead>\r
            <tr>\r
              <th scope="col">Point</th>\r
              {allSeries.map((s, k) => (\r
                <th key={k} scope="col">\r
                  {s.name}\r
                </th>\r
              ))}\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {Array.from({ length: n }, (_, i) => (\r
              <tr key={i}>\r
                <th scope="row">{data.label(i)}</th>\r
                {data.rows.map((row, k) => (\r
                  <td key={k}>{format(row[i] ?? 0)}</td>\r
                ))}\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      )}\r
      <div className={C.sr} role="status" aria-live="polite" aria-atomic="true">\r
        {live}\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};