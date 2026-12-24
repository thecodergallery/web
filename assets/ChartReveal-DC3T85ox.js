var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='chart-reveal'] {
  --m-a: var(--chrev-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='chart-reveal'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/** One line, area or set of bars. */
export interface ChartSeries {
  /** Name shown in the legend, the readout and the data table. */
  name: string;
  /** One value per label. Missing values count as 0. */
  values: number[];
}

/**
 * ChartReveal — an SVG line, area or bar chart that draws itself in when it
 * scrolls into view. A scrub cursor shows the values at a point with the mouse,
 * touch, pen or the keyboard, and a hidden data table carries every value for
 * screen readers.
 */
export interface ChartRevealProps {
  radius?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  seriesCount?: number;
  /** Labels along the bottom, one per point. */
  labels?: string[];
  /** Up to 3 series. Defaults to sample data. */
  series?: ChartSeries[];
  /** area (the first series is filled), line or bar. */
  type?: 'area' | 'line' | 'bar';
  /** Title of the chart. */
  title?: string;
  /** Small note next to the title, e.g. 'Sample data' or a source. */
  note?: string;
  /** Formats every value shown (axis, readout, table). */
  format?: (value: number) => string;
  /** Height of the plot in px. */
  height?: number;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/cr relative box-border grid grid-cols-[minmax(0,1fr)_auto] max-[420px]:grid-cols-[minmax(0,1fr)] items-start gap-x-4 gap-y-3.5 w-full max-w-full min-w-0 m-0 p-[clamp(16px,4vw,24px)] isolate overflow-hidden border border-[color:var(--chrev-border)] rounded-[var(--chrev-radius)] bg-[color:var(--chrev-bg)] text-[color:var(--chrev-fg)] [box-shadow:var(--chrev-shadow)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--chrev-accent:var(--cg-accent,var(--chrev-accent-prop,#ff5a1f))] [--chrev-focus:var(--cg-focus,var(--chrev-s1))] data-[theme=dark]:[--chrev-bg:var(--cg-card,#232328)] data-[theme=dark]:[--chrev-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--chrev-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--chrev-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--chrev-s1:var(--chrev-accent)] data-[theme=dark]:[--chrev-s2:#bfbfbf] data-[theme=dark]:[--chrev-s3:#909090] data-[theme=dark]:[--chrev-shadow:0_0_transparent] data-[theme=dark]:[--chrev-glow:#bfbfbf] data-[theme=light]:[--chrev-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--chrev-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--chrev-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--chrev-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--chrev-s1:color-mix(in_oklab,var(--chrev-accent)_62%,#001428)] data-[theme=light]:[--chrev-s2:#515151] data-[theme=light]:[--chrev-s3:#767676] data-[theme=light]:[--chrev-shadow:0_0_transparent] data-[theme=light]:[--chrev-glow:#f5b83d] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none  data-[decoration=none]:before:hidden forced-colors:before:hidden",
  cap: "flex flex-wrap items-center gap-x-2.5 gap-y-2 min-w-0",
  title: "min-w-0 [font:600_clamp(17px,2.4vw,20px)/1.25_var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] tracking-[-0.01em] [overflow-wrap:anywhere]",
  note: "py-1 px-[9px] border border-[color:var(--chrev-border)] rounded-[10px] text-[color:var(--chrev-muted)] text-[13px] font-semibold leading-[1.2] [overflow-wrap:anywhere]",
  big: "grid justify-items-end max-[420px]:justify-items-start min-w-0 text-right max-[420px]:text-left",
  bigValue: "[font:700_clamp(22px,4vw,30px)/1.05_var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] tabular-nums tracking-[-0.02em]",
  bigLabel: "mt-1 text-[color:var(--chrev-muted)] text-[13px] [overflow-wrap:anywhere]",
  legend: "col-span-full flex flex-wrap gap-x-[18px] gap-y-1.5 m-0 p-0 list-none",
  key: "inline-flex items-center gap-2 min-w-0 text-[color:var(--chrev-fg)] text-[13px] leading-[1.3]",
  keyName: "[overflow-wrap:anywhere]",
  swatch: "flex-none overflow-visible",
  frame: "col-span-full grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 min-w-0",
  yaxis: "relative h-[var(--chrev-h)] text-[color:var(--chrev-muted)] text-[13px] tabular-nums text-right",
  sizer: "block invisible h-0 overflow-hidden whitespace-nowrap",
  ytick: "absolute right-0 -translate-y-1/2 whitespace-nowrap leading-none",
  plot: "relative h-[var(--chrev-h)] min-w-0 rounded-[10px] touch-pan-y cursor-crosshair [-webkit-tap-highlight-color:transparent] focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--chrev-focus)]",
  svg: "block w-full overflow-visible",
  empty: "grid place-items-center h-[var(--chrev-h)] m-0 border border-dashed border-[color:var(--chrev-border)] rounded-[10px] text-[color:var(--chrev-muted)] text-[14px]",
  grid: "[stroke:color-mix(in_oklab,var(--chrev-fg)_11%,transparent)] [stroke-width:1] [stroke-dasharray:2_5] data-[zero]:[stroke:color-mix(in_oklab,var(--chrev-fg)_30%,transparent)] data-[zero]:[stroke-dasharray:none] forced-colors:[stroke:GrayText]",
  stopA: "[stop-color:var(--chrev-s1)] [stop-opacity:0.42] group-data-[decoration=none]/cr:[stop-opacity:0.14]",
  stopB: "[stop-color:var(--chrev-s1)] [stop-opacity:0] group-data-[decoration=none]/cr:[stop-opacity:0.14]",
  area: "forced-colors:[fill:none]",
  line: "[fill:none] [stroke:var(--c)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round] forced-colors:[stroke:CanvasText]",
  marker: "[fill:var(--chrev-bg)] [stroke:var(--c)] [stroke-width:2] forced-colors:[stroke:CanvasText] forced-colors:[fill:Canvas]",
  bar: "[fill:var(--c)] [stroke:none] [transform-box:fill-box] [transform-origin:50%_100%] data-[neg]:[transform-origin:50%_0%] data-[k=1]:[stroke:var(--chrev-s2)] data-[k=1]:[stroke-width:1.5] data-[k=2]:[fill:color-mix(in_oklab,var(--chrev-s3)_18%,transparent)] data-[k=2]:[stroke:var(--chrev-s3)] data-[k=2]:[stroke-width:1.5] group-data-[anim]/cr:[transform:scaleY(0)] group-data-[anim=play]/cr:[transform:scaleY(1)] group-data-[anim=play]/cr:[transition:transform_.7s_cubic-bezier(0.2,0.8,0.2,1)_var(--d,0ms)] motion-reduce:[transform:none]! motion-reduce:[transition:none]! forced-colors:[stroke:CanvasText] forced-colors:data-[k=0]:[fill:CanvasText] forced-colors:data-[k=2]:[fill:Canvas]",
  keyBar: "[fill:var(--c)] [stroke:none] data-[k=1]:[stroke:var(--chrev-s2)] data-[k=1]:[stroke-width:1.5] data-[k=2]:[fill:color-mix(in_oklab,var(--chrev-s3)_18%,transparent)] data-[k=2]:[stroke:var(--chrev-s3)] data-[k=2]:[stroke-width:1.5] forced-colors:[stroke:CanvasText] forced-colors:data-[k=0]:[fill:CanvasText] forced-colors:data-[k=2]:[fill:Canvas]",
  hatchBg: "[fill:color-mix(in_oklab,var(--chrev-s2)_16%,transparent)] forced-colors:[fill:Canvas]",
  hatch: "[stroke:var(--chrev-s2)] [stroke-width:3] forced-colors:[stroke:CanvasText]",
  band: "[fill:color-mix(in_oklab,var(--chrev-fg)_7%,transparent)]",
  cursor: "",
  cursorLine: "[stroke:color-mix(in_oklab,var(--chrev-fg)_55%,transparent)] [stroke-width:1] forced-colors:[stroke:Highlight] forced-colors:[stroke-width:2]",
  dot: "[fill:var(--c)] [stroke:var(--chrev-bg)] [stroke-width:2.5] forced-colors:[fill:CanvasText] forced-colors:[stroke:Canvas]",
  wipe: "group-data-[anim]/cr:[transform:scaleX(0)] group-data-[anim=play]/cr:[transform:scaleX(1)] group-data-[anim=play]/cr:[transition:transform_1.5s_cubic-bezier(0.5,0.05,0.25,1)] motion-reduce:[transform:none]! motion-reduce:[transition:none]!",
  tip: "absolute top-0.5 z-[2] grid gap-1 box-border w-max max-w-[min(240px,calc(100%_-_28px))] py-[7px] px-2.5 border border-[color:var(--chrev-border)] rounded-[10px] bg-[color-mix(in_oklab,var(--chrev-bg)_92%,var(--chrev-fg))] [box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] text-[color:var(--chrev-fg)] text-[13px] leading-[1.3] pointer-events-none forced-colors:border-[CanvasText]",
  tipLabel: "font-bold [overflow-wrap:anywhere]",
  tipRow: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1.5",
  tipName: "text-[color:var(--chrev-muted)] whitespace-nowrap",
  tipValue: "font-semibold tabular-nums",
  tipKey: "w-2 h-2 border-2 border-[color:var(--c)] rounded-full bg-[color:var(--c)] data-[k=1]:rounded-[1px] data-[k=2]:rounded-[1px] data-[k=2]:bg-transparent data-[k=2]:[transform:rotate(45deg)_scale(.85)] forced-colors:[forced-color-adjust:none] forced-colors:border-[CanvasText] forced-colors:bg-[CanvasText] forced-colors:data-[k=2]:bg-[Canvas]",
  xaxis: "relative h-7 overflow-hidden text-[color:var(--chrev-muted)] text-[13px]",
  xtick: "absolute top-2 [transform:translateX(-50%)] data-[edge=start]:[transform:translateX(-14px)] data-[edge=end]:[transform:translateX(calc(-100%_+_14px))] overflow-hidden text-ellipsis whitespace-nowrap leading-[1.3] data-[on]:text-[color:var(--chrev-fg)] data-[on]:font-semibold",
  sr: "sr-only",
};

/** Sample data: replace it with your own. */
const SAMPLE_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SAMPLE_SERIES: ChartSeries[] = [
  { name: 'This year', values: [3200, 3750, 4100, 3980, 5150, 5900, 6420, 6100, 7280, 7900, 8650, 9400] },
  { name: 'Last year', values: [2900, 3100, 2980, 3620, 3900, 4380, 4200, 4870, 5120, 5600, 5890, 6300] },
];

const NO_LABELS: string[] = [];
const COMPACT = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const defaultFormat = (v: number) => COMPACT.format(v);

const PAD_T = 14;
const PAD_B = 10;
const PAD_X = 14;
const DASHES = ['', '7 5', '1.5 5'];
const r2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Round axis bounds and 4–6 ticks that include zero. */
function scale(values: number[]) {
  let lo = Math.min(0, ...values);
  let hi = Math.max(0, ...values);
  if (lo === hi) hi = lo + 1;
  const raw = (hi - lo) / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  lo = Math.floor(lo / step) * step;
  hi = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let k = 0; lo + k * step <= hi + step / 2; k++) ticks.push(Number((lo + k * step).toFixed(10)));
  return { lo, hi, ticks };
}

/** A smooth curve through the points that never overshoots them (monotone in x). */
function curve(pts: [number, number][]) {
  const n = pts.length;
  if (n < 3) return pts.map((p, i) => (i ? 'L' : 'M') + r2(p[0]) + ' ' + r2(p[1])).join(' ');
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const at = (a: number[], i: number) => a[i] ?? 0;
  const s: number[] = [];
  for (let i = 0; i < n - 1; i++) s.push((at(ys, i + 1) - at(ys, i)) / (at(xs, i + 1) - at(xs, i) || 1));
  const t: number[] = [at(s, 0)];
  for (let i = 1; i < n - 1; i++) {
    const a = at(s, i - 1);
    const b = at(s, i);
    t.push(a * b <= 0 ? 0 : 2 / (1 / a + 1 / b));
  }
  t.push(at(s, n - 2));
  let d = 'M' + r2(at(xs, 0)) + ' ' + r2(at(ys, 0));
  for (let i = 0; i < n - 1; i++) {
    const h = (at(xs, i + 1) - at(xs, i)) / 3;
    d += ' C' + r2(at(xs, i) + h) + ' ' + r2(at(ys, i) + at(t, i) * h) + ' ' + r2(at(xs, i + 1) - h) + ' ' + r2(at(ys, i + 1) - at(t, i + 1) * h) + ' ' + r2(at(xs, i + 1)) + ' ' + r2(at(ys, i + 1));
  }
  return d;
}

/** Marker shape per series, so the series differ by more than colour. */
function Marker({ shape, x, y, size, className }: { shape: number; x: number; y: number; size: number; className: string }) {
  if (shape === 1) return <rect className={className} x={r2(x - size)} y={r2(y - size)} width={size * 2} height={size * 2} rx={1} />;
  if (shape === 2) {
    const k = size * 1.35;
    return <path className={className} d={'M' + r2(x) + ' ' + r2(y - k) + 'L' + r2(x + k) + ' ' + r2(y) + 'L' + r2(x) + ' ' + r2(y + k) + 'L' + r2(x - k) + ' ' + r2(y) + 'Z'} />;
  }
  return <circle className={className} cx={r2(x)} cy={r2(y)} r={size} />;
}

export default function ChartReveal({
  radius = 16,
  showLegend = true,
  showGrid = true,
  seriesCount = 3,
  labels,
  series,
  type = 'area',
  title = 'Monthly readers',
  note,
  format = defaultFormat,
  height = 240,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: ChartRevealProps) {
  const uid = useId();
  const sid = 'chrev' + uid.replace(/[^\\w-]/g, '');
  const sample = series === undefined;
  const allSeries = useMemo(() => (series ?? SAMPLE_SERIES).slice(0, Math.max(1, Math.min(3, seriesCount))), [series, seriesCount]);
  const names = labels ?? (sample ? SAMPLE_LABELS : NO_LABELS);
  const n = allSeries.length ? Math.max(names.length, ...allSeries.map((s) => s.values.length)) : 0;
  const noteText = note ?? (sample ? 'Sample data' : '');
  const H = Math.max(120, height);

  const [W, setW] = useState(640);
  const [measured, setMeasured] = useState(false);
  const [picked, setPicked] = useState(-1);
  const [scrub, setScrub] = useState(false);
  const [live, setLive] = useState('');
  const rootRef = useRef<HTMLElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const capture = useRef(-1);
  const timer = useRef(0);
  const active = n ? (picked < 0 ? n - 1 : clamp(picked, 0, n - 1)) : -1;

  const data = useMemo(() => {
    const label = (i: number) => names[i] ?? 'Point ' + (i + 1);
    const rows = allSeries.map((s) => Array.from({ length: n }, (_, i) => {
      const v = s.values[i];
      return typeof v === 'number' && Number.isFinite(v) ? v : 0;
    }));
    const { lo, hi, ticks } = scale(rows.flat());
    const top = PAD_T;
    const bottom = H - PAD_B;
    const y = (v: number) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
    const band = n ? W / n : W;
    const x = (i: number) => (type === 'bar' ? band * (i + 0.5) : n <= 1 ? W / 2 : PAD_X + (i * (W - PAD_X * 2)) / (n - 1));
    const base = y(clamp(0, lo, hi));
    const lines = rows.map((row) => curve(row.map((v, i) => [x(i), y(v)] as [number, number])));
    const area = type === 'area' && n > 1 && rows[0] ? (lines[0] ?? '') + ' L' + r2(x(n - 1)) + ' ' + r2(base) + ' L' + r2(x(0)) + ' ' + r2(base) + ' Z' : '';
    return { label, rows, ticks, y, x, band, base, lines, area };
  }, [allSeries, names, n, H, W, type]);

  const readout = (i: number) => data.rows.map((row, k) => (allSeries[k]?.name ?? '') + ' ' + format(row[i] ?? 0)).join(', ');
  const announce = (i: number) => data.label(i) + '. ' + readout(i) + '. Point ' + (i + 1) + ' of ' + n + '.';

  // Measure the plot so the SVG is drawn 1:1 (text and strokes never stretch).
  useEffect(() => {
    const el = plotRef.current;
    if (!el) return;
    const read = () => {
      const w = Math.round(el.clientWidth);
      if (w > 0) setW(w);
      setMeasured(true);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n]);

  // Draw-in: the server renders the finished chart. Only after this effect
  // arms it does it hide, and it draws in once it scrolls into view.
  const hasData = n > 0;
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !hasData || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.setAttribute('data-anim', 'armed');
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        void root.getBoundingClientRect();
        root.setAttribute('data-anim', 'play');
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      root.removeAttribute('data-anim');
    };
  }, [hasData]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const go = (i: number) => {
    const next = clamp(i, 0, n - 1);
    setPicked(next);
    setScrub(true);
    // Throttled: only the point the user settles on is read out.
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLive(announce(next)), 320);
  };

  const indexAt = (clientX: number) => {
    const el = plotRef.current;
    if (!el) return active;
    const rect = el.getBoundingClientRect();
    const px = ((clientX - rect.left) / (rect.width || 1)) * W;
    if (type === 'bar') return Math.floor(px / data.band);
    return n <= 1 ? 0 : Math.round(((px - PAD_X) / (W - PAD_X * 2)) * (n - 1));
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!n || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.pointerType !== 'mouse') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        capture.current = e.pointerId;
      } catch {
        capture.current = -1;
      }
    }
    go(indexAt(e.clientX));
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!n) return;
    if (e.pointerType === 'mouse' || capture.current === e.pointerId) {
      const i = clamp(indexAt(e.clientX), 0, n - 1);
      if (i !== active || !scrub) go(i);
    }
  };
  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (capture.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    capture.current = -1;
  };
  const onPointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && document.activeElement !== e.currentTarget) setScrub(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!n) return;
    const page = Math.max(1, Math.round(n / 10));
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowUp: active + 1,
      ArrowLeft: active - 1,
      ArrowDown: active - 1,
      Home: 0,
      End: n - 1,
      PageUp: active + page,
      PageDown: active - page,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next);
  };

  const vars = { '--chrev-radius': Math.max(0, radius) + 'px', '--chrev-accent-prop': accent, '--chrev-h': H + 'px' } as CSSProperties;
  const showMarkers = type !== 'bar' && n <= 24;
  const tickLabels = data.ticks.map((t) => format(t));
  const widest = tickLabels.reduce((a, b) => (b.length > a.length ? b : a), '');
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 52))));
  const ax = active >= 0 ? data.x(active) : 0;
  const tipRight = ax > W / 2;
  const summary =
    title + '. ' + (type === 'bar' ? 'Bar' : type === 'line' ? 'Line' : 'Area') + ' chart of ' + allSeries.map((s) => s.name).join(', ') +
    (n ? ' over ' + n + ' points, from ' + data.label(0) + ' to ' + data.label(n - 1) + '.' : '.') + (noteText ? ' ' + noteText + '.' : '') + ' All values are in the table that follows.';
  const groupW = data.band * 0.72;
  const slot = allSeries.length ? groupW / allSeries.length : groupW;

  return (
    <figure data-m="pane" id={id} data-mech="chart-reveal" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-type={type} style={vars}>
      <figcaption className={C.cap}>
        <span className={C.title}>{title}</span>
        {noteText && <span data-m="tag" className={C.note}>{noteText}</span>}
      </figcaption>
      {active >= 0 && (
        <div className={C.big} aria-hidden="true">
          <span className={C.bigValue}><MechDrum text={String(format(data.rows[0]?.[active] ?? 0))} /></span>
          <span className={C.bigLabel}>{data.label(active) + ' · ' + (allSeries[0]?.name ?? '')}</span>
        </div>
      )}
      {showLegend && n > 0 && (
        <ul className={C.legend} aria-label="Legend">
          {allSeries.map((s, k) => (
            <li key={k} className={C.key} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>
              <svg className={C.swatch} viewBox="0 0 28 12" width="28" height="12" aria-hidden="true" focusable="false">
                {type === 'bar' ? (
                  <rect className={C.keyBar} data-k={k} x="5" y="1" width="18" height="10" rx="2" style={k === 1 ? { fill: 'url(#' + sid + '-hatch)' } : undefined} />
                ) : (
                  <>
                    <line className={C.line} x1="1" y1="6" x2="27" y2="6" strokeDasharray={DASHES[k] || undefined} />
                    <Marker shape={k} x={14} y={6} size={3.2} className={C.marker} />
                  </>
                )}
              </svg>
              <span className={C.keyName}>{s.name}</span>
            </li>
          ))}
        </ul>
      )}
      <div className={C.frame}>
        <div className={C.yaxis} aria-hidden="true">
          <span className={C.sizer}>{widest}</span>
          {n > 0 &&
            data.ticks.map((t, i) => (
              <span key={i} className={C.ytick} style={{ top: r2(data.y(t)) + 'px' }}>
                {tickLabels[i]}
              </span>
            ))}
        </div>
        {n === 0 ? (
          <p className={C.empty}>No data to show.</p>
        ) : (
          <div
            ref={plotRef}
            className={C.plot}
            role="slider"
            tabIndex={0}
            aria-label={title + ', move through points'}
            aria-orientation="horizontal"
            aria-valuemin={1}
            aria-valuemax={n}
            aria-valuenow={active + 1}
            aria-valuetext={data.label(active) + ': ' + readout(active)}
            aria-describedby={sid + '-sum ' + sid + '-hint'}
            data-scrub={scrub || undefined}
            onKeyDown={onKeyDown}
            onFocus={() => setScrub(true)}
            onBlur={() => setScrub(false)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onPointerLeave={onPointerLeave}
          >
            <svg
              className={C.svg}
              viewBox={'0 0 ' + W + ' ' + H}
              width="100%"
              height={H}
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>

                <pattern id={sid + '-hatch'} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect className={C.hatchBg} width="6" height="6" />
                  <line className={C.hatch} x1="0" y1="0" x2="0" y2="6" />
                </pattern>
                <clipPath id={sid + '-wipe'}>
                  <rect className={C.wipe} x="0" y="0" width={W} height={H} />
                </clipPath>
              </defs>
              {showGrid && data.ticks.map((t, i) => (
                <line key={i} className={C.grid} data-zero={t === 0 || undefined} x1="0" x2={W} y1={r2(data.y(t))} y2={r2(data.y(t))} vectorEffect={measured ? undefined : 'non-scaling-stroke'} />
              ))}
              {type === 'bar' && scrub && <rect className={C.band} x={r2(data.band * active)} y={PAD_T - 6} width={r2(data.band)} height={H - PAD_T - PAD_B + 6} />}
              {type === 'bar' ? (
                <g>
                  {data.rows.map((row, k) =>
                    row.map((v, i) => {
                      const y0 = data.y(Math.max(v, 0));
                      const h = Math.max(Math.abs(data.y(v) - data.base), v === 0 ? 0 : 1);
                      return (
                        <rect
                          key={k + '-' + i}
                          className={C.bar}
                          data-k={k}
                          data-neg={v < 0 || undefined}
                          x={r2(data.x(i) - groupW / 2 + k * slot + 1)}
                          y={r2(v < 0 ? data.base : y0)}
                          width={r2(Math.max(1, slot - 2))}
                          height={r2(h)}
                          rx={Math.min(3, slot / 4)}
                          style={{ '--c': 'var(--chrev-s' + (k + 1) + ')', '--d': Math.round(i * Math.min(45, 700 / n)) + 'ms', fill: k === 1 ? 'url(#' + sid + '-hatch)' : undefined } as CSSProperties}
                        />
                      );
                    }),
                  )}
                </g>
              ) : (
                <g clipPath={'url(#' + sid + '-wipe)'}>
                  {data.area && <path className={C.area} d={data.area} fill="var(--chrev-s1)" fillOpacity={0.15} />}
                  {data.lines.map((d, k) => (
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>
                      {n > 1 && <path className={C.line} d={d} strokeDasharray={DASHES[k] || undefined} vectorEffect={measured ? undefined : 'non-scaling-stroke'} />}
                      {(showMarkers || n === 1) && (data.rows[k] ?? []).map((v, i) => <Marker key={i} shape={k} x={data.x(i)} y={data.y(v)} size={3.4} className={C.marker} />)}
                    </g>
                  ))}
                </g>
              )}
              {type !== 'bar' && scrub && (
                <g className={C.cursor}>
                  <line className={C.cursorLine} x1={r2(ax)} x2={r2(ax)} y1={PAD_T - 6} y2={H - PAD_B} />
                  {data.rows.map((row, k) => (
                    <g key={k} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>
                      <Marker shape={k} x={ax} y={data.y(row[active] ?? 0)} size={5.2} className={C.dot} />
                    </g>
                  ))}
                </g>
              )}
            </svg>
            {scrub && (
              <div data-m="drop"
                className={C.tip}
                aria-hidden="true"
                style={tipRight ? { right: r2(((W - ax) / W) * 100) + '%', marginRight: 12 } : { left: r2((ax / W) * 100) + '%', marginLeft: 12 }}
              >
                <span className={C.tipLabel}>{data.label(active)}</span>
                {data.rows.map((row, k) => (
                  <span key={k} className={C.tipRow} style={{ '--c': 'var(--chrev-s' + (k + 1) + ')' } as CSSProperties}>
                    <span className={C.tipKey} data-k={k} />
                    <span className={C.tipName}>{allSeries[k]?.name}</span>
                    <span className={C.tipValue}>{format(row[active] ?? 0)}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
        <span aria-hidden="true" />
        {n > 0 && (
          <div className={C.xaxis} aria-hidden="true">
            {Array.from({ length: n }, (_, i) =>
              (n - 1 - i) % every === 0 ? (
                <span
                  key={i}
                  className={C.xtick}
                  data-edge={i === 0 && type !== 'bar' ? 'start' : i === n - 1 && type !== 'bar' ? 'end' : undefined}
                  data-on={(scrub && i === active) || undefined}
                  style={{ left: r2((data.x(i) / W) * 100) + '%', maxWidth: Math.round(Math.max(36, (W / n) * every - 6)) + 'px' }}
                >
                  {data.label(i)}
                </span>
              ) : null,
            )}
          </div>
        )}
      </div>
      <p id={sid + '-sum'} className={C.sr}>
        {summary}
      </p>
      <p id={sid + '-hint'} className={C.sr}>
        Use the arrow keys to move between points, Page Up and Page Down to move by a tenth, Home and End to jump to the first or last point.
      </p>
      {n > 0 && (
        <table className={C.sr}>
          <caption>{title + (noteText ? ' (' + noteText + ')' : '')}</caption>
          <thead>
            <tr>
              <th scope="col">Point</th>
              {allSeries.map((s, k) => (
                <th key={k} scope="col">
                  {s.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: n }, (_, i) => (
              <tr key={i}>
                <th scope="row">{data.label(i)}</th>
                {data.rows.map((row, k) => (
                  <td key={k}>{format(row[i] ?? 0)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className={C.sr} role="status" aria-live="polite" aria-atomic="true">
        {live}
      </div>
    <style>{mech}</style></figure>
  );
}
`;export{e as default};