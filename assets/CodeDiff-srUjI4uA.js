var e=`import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent } from 'react';\r
\r
export type DiffKind = 'same' | 'add' | 'del';\r
\r
/** One line of a diff. Line numbers count from 1; null where the line does not exist on that side. */\r
export interface DiffLine {\r
  kind: DiffKind;\r
  text: string;\r
  oldNo: number | null;\r
  newNo: number | null;\r
}\r
\r
/**\r
 * CodeDiff — a before/after code viewer. The line diff is a pure Myers diff\r
 * (exported as diffLines), shown unified or side by side; long runs of\r
 * unchanged lines fold away behind a button, every change carries a + or −\r
 * sign and screen-reader text, and a copy button takes the new version.\r
 */\r
export interface CodeDiffProps {\r
  /** The old code. Defaults to a sample. */\r
  before?: string;\r
  /** The new code. Defaults to a sample. */\r
  after?: string;\r
  /** Shown in the header, e.g. 'src/price.ts'. */\r
  filename?: string;\r
  /** View shown first. */\r
  defaultView?: 'unified' | 'split';\r
  /** Called when the view changes. */\r
  onViewChange?: (view: 'unified' | 'split') => void;\r
  /** Unchanged lines kept around each change. */\r
  context?: number;\r
  /** Limit the height (px); longer diffs scroll inside. */\r
  maxHeight?: number;\r
  beforeLabel?: string;\r
  afterLabel?: string;\r
  /** Pill in the header. Defaults to 'Sample code' with the sample. */\r
  note?: string;\r
  /** Accessible name of the viewer. Defaults to the filename. */\r
  label?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample code: replace it with your own. */\r
const SAMPLE_BEFORE = \`// Sample code: cart total before the change\r
import { formatMoney } from './money';\r
\r
export function cartTotal(items) {\r
  let total = 0;\r
  for (let i = 0; i < items.length; i++) {\r
    total += items[i].price * items[i].qty;\r
  }\r
  return formatMoney(total);\r
}\r
\r
export function isEmpty(items) {\r
  return items.length === 0;\r
}\r
\r
export function itemCount(items) {\r
  return items.reduce((n, item) => n + item.qty, 0);\r
}\r
\r
export const CURRENCY = 'USD';\`;\r
\r
const SAMPLE_AFTER = \`// Sample code: cart total after the change\r
import { formatMoney } from './money';\r
\r
export function cartTotal(items, { discount = 0 } = {}) {\r
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);\r
  const total = Math.max(0, subtotal - discount);\r
  return formatMoney(total);\r
}\r
\r
export function isEmpty(items) {\r
  return items.length === 0;\r
}\r
\r
export function itemCount(items) {\r
  return items.reduce((n, item) => n + item.qty, 0);\r
}\r
\r
export const CURRENCY = 'EUR';\`;\r
\r
const SAME = 0;\r
const DEL = 1;\r
const ADD = 2;\r
\r
const toLines = (s: string) => (s === '' ? [] : s.replace(/\\r\\n?/g, '\\n').replace(/\\n$/, '').split('\\n'));\r
const at = (a: Int32Array, i: number) => a[i] ?? 0;\r
\r
/** Myers' O(ND) diff of a[a0..a1) against b[b0..b1). Returns ops, or null past maxCost edits. */\r
function myers(a: Int32Array, b: Int32Array, a0: number, a1: number, b0: number, b1: number, maxCost: number): number[] | null {\r
  const n = a1 - a0;\r
  const m = b1 - b0;\r
  if (!n) return new Array<number>(m).fill(ADD);\r
  if (!m) return new Array<number>(n).fill(DEL);\r
  const max = n + m;\r
  const off = max + 1;\r
  const v = new Int32Array(2 * max + 3);\r
  const trace: Int32Array[] = [];\r
  for (let d = 0; d <= max; d++) {\r
    if (d > maxCost) return null;\r
    let found = false;\r
    for (let k = -d; k <= d; k += 2) {\r
      let x = k === -d || (k !== d && at(v, off + k - 1) < at(v, off + k + 1)) ? at(v, off + k + 1) : at(v, off + k - 1) + 1;\r
      let y = x - k;\r
      while (x < n && y < m && a[a0 + x] === b[b0 + y]) {\r
        x++;\r
        y++;\r
      }\r
      v[off + k] = x;\r
      if (x >= n && y >= m) {\r
        found = true;\r
        break;\r
      }\r
    }\r
    trace.push(v.slice(off - d, off + d + 1));\r
    if (!found) continue;\r
    // Walk back from the end through the saved rows.\r
    const ops: number[] = [];\r
    let x = n;\r
    let y = m;\r
    for (let e = d; e > 0; e--) {\r
      const prev = trace[e - 1];\r
      if (!prev) break;\r
      const k = x - y;\r
      const get = (kk: number) => at(prev, kk + e - 1);\r
      const down = k === -e || (k !== e && get(k - 1) < get(k + 1));\r
      const pk = down ? k + 1 : k - 1;\r
      const px = get(pk);\r
      const py = px - pk;\r
      while (x > px && y > py) {\r
        ops.push(SAME);\r
        x--;\r
        y--;\r
      }\r
      if (down) {\r
        ops.push(ADD);\r
        y--;\r
      } else {\r
        ops.push(DEL);\r
        x--;\r
      }\r
    }\r
    while (x > 0 && y > 0) {\r
      ops.push(SAME);\r
      x--;\r
      y--;\r
    }\r
    return ops.reverse();\r
  }\r
  return null;\r
}\r
\r
/**\r
 * Line diff of two texts (Myers). Pure: no DOM, no clock. Within each change,\r
 * removed lines come before added ones. Past maxCost edits it stops searching\r
 * and marks the changed middle as removed then added, so huge rewrites stay fast.\r
 */\r
// oxlint-disable-next-line react/only-export-components\r
export function diffLines(before: string, after: string, maxCost = 1000): DiffLine[] {\r
  const la = toLines(before);\r
  const lb = toLines(after);\r
  const ids = new Map<string, number>();\r
  const id = (t: string) => {\r
    let n = ids.get(t);\r
    if (n === undefined) {\r
      n = ids.size;\r
      ids.set(t, n);\r
    }\r
    return n;\r
  };\r
  const a = Int32Array.from(la, id);\r
  const b = Int32Array.from(lb, id);\r
  let start = 0;\r
  while (start < a.length && start < b.length && a[start] === b[start]) start++;\r
  let endA = a.length;\r
  let endB = b.length;\r
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {\r
    endA--;\r
    endB--;\r
  }\r
  const middle = myers(a, b, start, endA, start, endB, maxCost) ?? [...new Array<number>(endA - start).fill(DEL), ...new Array<number>(endB - start).fill(ADD)];\r
  const ops = [...new Array<number>(start).fill(SAME), ...middle, ...new Array<number>(a.length - endA).fill(SAME)];\r
  const out: DiffLine[] = [];\r
  let i = 0;\r
  let j = 0;\r
  let k = 0;\r
  while (k < ops.length) {\r
    if (ops[k] === SAME) {\r
      out.push({ kind: 'same', text: la[i] ?? '', oldNo: i + 1, newNo: j + 1 });\r
      i++;\r
      j++;\r
      k++;\r
      continue;\r
    }\r
    // A run of changes: removed lines first, then added ones.\r
    const adds: DiffLine[] = [];\r
    while (k < ops.length && ops[k] !== SAME) {\r
      if (ops[k] === DEL) {\r
        out.push({ kind: 'del', text: la[i] ?? '', oldNo: i + 1, newNo: null });\r
        i++;\r
      } else {\r
        adds.push({ kind: 'add', text: lb[j] ?? '', oldNo: null, newNo: j + 1 });\r
        j++;\r
      }\r
      k++;\r
    }\r
    out.push(...adds);\r
  }\r
  return out;\r
}\r
\r
type Row = { type: 'line'; line: DiffLine; key: number } | { type: 'gap'; start: number; count: number; key: number };\r
type SplitRow = { type: 'pair'; left: DiffLine | null; right: DiffLine | null; key: number } | { type: 'gap'; start: number; count: number; key: number };\r
\r
/** Keeps changes plus \`context\` lines around them; longer unchanged runs become gaps unless opened. */\r
function fold(lines: DiffLine[], context: number, open: Set<number>): Row[] {\r
  const keep = new Uint8Array(lines.length);\r
  lines.forEach((l, i) => {\r
    if (l.kind === 'same') return;\r
    for (let c = Math.max(0, i - context); c <= Math.min(lines.length - 1, i + context); c++) keep[c] = 1;\r
  });\r
  const rows: Row[] = [];\r
  let i = 0;\r
  while (i < lines.length) {\r
    if (keep[i]) {\r
      const line = lines[i];\r
      if (line) rows.push({ type: 'line', line, key: i });\r
      i++;\r
      continue;\r
    }\r
    let j = i;\r
    while (j < lines.length && !keep[j]) j++;\r
    if (j - i <= 2 || open.has(i)) {\r
      for (let c = i; c < j; c++) {\r
        const line = lines[c];\r
        if (line) rows.push({ type: 'line', line, key: c });\r
      }\r
    } else rows.push({ type: 'gap', start: i, count: j - i, key: i });\r
    i = j;\r
  }\r
  return rows;\r
}\r
\r
function pairUp(rows: Row[]): SplitRow[] {\r
  const out: SplitRow[] = [];\r
  let i = 0;\r
  while (i < rows.length) {\r
    const r = rows[i];\r
    if (!r) break;\r
    if (r.type === 'gap') {\r
      out.push(r);\r
      i++;\r
    } else if (r.line.kind === 'same') {\r
      out.push({ type: 'pair', left: r.line, right: r.line, key: r.key });\r
      i++;\r
    } else {\r
      const dels: DiffLine[] = [];\r
      const adds: DiffLine[] = [];\r
      const first = r.key;\r
      while (i < rows.length) {\r
        const c = rows[i];\r
        if (!c || c.type === 'gap' || c.line.kind === 'same') break;\r
        (c.line.kind === 'del' ? dels : adds).push(c.line);\r
        i++;\r
      }\r
      for (let n = 0; n < Math.max(dels.length, adds.length); n++) out.push({ type: 'pair', left: dels[n] ?? null, right: adds[n] ?? null, key: first + n });\r
    }\r
  }\r
  return out;\r
}\r
\r
const SIGN: Record<DiffKind, string> = { same: ' ', add: '+', del: '−' };\r
const SR: Record<DiffKind, string> = { same: '', add: 'Added: ', del: 'Removed: ' };\r
\r
const noop = () => () => {};\r
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);\r
const svg = (d: string) => (\r
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
const ICON_COPY = 'M9 9h10v11H9zM5 15V4h10';\r
const ICON_DONE = 'm5 12.5 4.5 4.5L19 7.5';\r
const ICON_FAIL = 'M12 8v5m0 3.5v.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z';\r
const ICON_FOLD = 'M8 7l4-4 4 4M8 17l4 4 4-4M12 3v6M12 15v6';\r
\r
type CopyState = 'idle' | 'copied' | 'failed';\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/cd box-border @container w-full min-w-0 [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--cdiff-accent:var(--cg-accent,var(--cdiff-accent-prop,#3366ff))] [--cdiff-focus:var(--cg-focus,var(--cdiff-accent))] [--cdiff-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace)] data-[theme=dark]:[--cdiff-bg:var(--cg-card,#101216)] data-[theme=dark]:[--cdiff-fg:var(--cg-card-fg,var(--cg-fg,#e6e9ef))] data-[theme=dark]:[--cdiff-muted:var(--cg-muted,#8a93a3)] data-[theme=dark]:[--cdiff-border:var(--cg-border,#232833)] data-[theme=dark]:[--cdiff-code:color-mix(in_oklab,var(--cdiff-bg)_70%,#000)] data-[theme=dark]:[--cdiff-strong:color-mix(in_oklab,var(--cdiff-accent)_62%,#fff)] data-[theme=dark]:[--cdiff-add-fg:#7ee2a0] data-[theme=dark]:[--cdiff-add-bg:color-mix(in_oklab,#3fb950_16%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-add-gut:color-mix(in_oklab,#3fb950_26%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-del-fg:#ff9a9a] data-[theme=dark]:[--cdiff-del-bg:color-mix(in_oklab,#f85149_16%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-del-gut:color-mix(in_oklab,#f85149_26%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-shadow:0_30px_70px_-40px_rgb(0_0_0/0.8)] data-[theme=light]:[--cdiff-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--cdiff-fg:var(--cg-card-fg,var(--cg-fg,#1a1d23))] data-[theme=light]:[--cdiff-muted:var(--cg-muted,#5c6370)] data-[theme=light]:[--cdiff-border:var(--cg-border,#e1e4ea)] data-[theme=light]:[--cdiff-code:var(--cdiff-bg)] data-[theme=light]:[--cdiff-strong:color-mix(in_oklab,var(--cdiff-accent)_80%,#000)] data-[theme=light]:[--cdiff-add-fg:#116329] data-[theme=light]:[--cdiff-add-bg:color-mix(in_oklab,#2da44e_12%,var(--cdiff-code))] data-[theme=light]:[--cdiff-add-gut:color-mix(in_oklab,#2da44e_22%,var(--cdiff-code))] data-[theme=light]:[--cdiff-del-fg:#a40e26] data-[theme=light]:[--cdiff-del-bg:color-mix(in_oklab,#cf222e_10%,var(--cdiff-code))] data-[theme=light]:[--cdiff-del-gut:color-mix(in_oklab,#cf222e_18%,var(--cdiff-code))] data-[theme=light]:[--cdiff-shadow:0_30px_70px_-46px_rgb(20_30_60/0.3)]",\r
  card: "relative isolate box-border min-w-0 overflow-hidden border border-[color:var(--cdiff-border)] rounded-[18px] bg-[color:var(--cdiff-bg)] text-[color:var(--cdiff-fg)] [box-shadow:var(--cdiff-shadow)] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[140px] before:-z-10 before:pointer-events-none before:[background:radial-gradient(60%_130px_at_100%_0%,color-mix(in_oklab,var(--cdiff-accent)_22%,transparent),transparent_75%),linear-gradient(90deg,transparent_5%,color-mix(in_oklab,var(--cdiff-accent)_65%,transparent)_60%,transparent)_top/100%_1px_no-repeat] group-data-[decoration=none]/cd:before:hidden forced-colors:before:hidden",\r
  head: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 py-3 pr-3 pl-[18px] border-b border-[color:var(--cdiff-border)]",\r
  info: "flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0",\r
  file: "min-w-0 [font:600_13.5px/1.4_var(--cdiff-mono)] [overflow-wrap:anywhere]",\r
  note: "py-[3px] px-[9px] border border-[color:var(--cdiff-border)] rounded-full text-[color:var(--cdiff-muted)] text-[11.5px] leading-[1.3]",\r
  stats: "inline-flex gap-2 [font:600_12.5px/1_var(--cdiff-mono)] tabular-nums",\r
  stat: "data-[kind=add]:text-[color:var(--cdiff-add-fg)] data-[kind=del]:text-[color:var(--cdiff-del-fg)]",\r
  tools: "flex flex-wrap gap-2",\r
  switch: "inline-flex border border-[color:var(--cdiff-border)] rounded-xl overflow-hidden",\r
  opt: "inline-flex items-center gap-[7px] min-h-11 min-w-11 px-3.5 border-0 bg-transparent text-[color:var(--cdiff-muted)] [font:550_13px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] [&+&]:border-l [&+&]:border-[color:var(--cdiff-border)] hover:text-[color:var(--cdiff-fg)] aria-pressed:bg-[color:var(--cdiff-accent)] aria-pressed:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText]",\r
  copy: "inline-flex items-center gap-[7px] min-h-11 min-w-11 px-3.5 border border-[color:var(--cdiff-border)] rounded-xl bg-transparent text-[color:var(--cdiff-muted)] [font:550_13px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--cdiff-fg)] data-[state=copied]:border-[color:var(--cdiff-strong)] data-[state=copied]:text-[color:var(--cdiff-strong)] data-[state=failed]:border-[color:var(--cdiff-del-fg)] data-[state=failed]:text-[color:var(--cdiff-del-fg)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",\r
  fail: "grid gap-2.5 pt-3 px-[18px] pb-3.5 border-b border-[color:var(--cdiff-border)] bg-[color-mix(in_oklab,var(--cdiff-del-fg)_10%,var(--cdiff-bg))]",\r
  failText: "text-[13.5px] leading-normal [overflow-wrap:anywhere]",\r
  kbd: "inline-block py-px px-1.5 border border-b-2 border-[color:var(--cdiff-border)] rounded-md bg-[color:var(--cdiff-bg)] [font:500_12px/1.4_var(--cdiff-mono)]",\r
  box: "box-border w-full min-h-[88px] max-h-[200px] py-2.5 px-3 border border-[color:var(--cdiff-border)] rounded-[10px] bg-[color:var(--cdiff-code)] text-[color:var(--cdiff-fg)] [font:12.5px/1.6_var(--cdiff-mono)] whitespace-pre resize-y focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",\r
  hide: "justify-self-start inline-flex items-center gap-[7px] min-h-11 min-w-11 px-3.5 border border-[color:var(--cdiff-border)] rounded-xl bg-transparent text-[color:var(--cdiff-muted)] [font:550_13px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--cdiff-fg)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",\r
  narrow: "m-0 py-2.5 px-[18px] border-b border-[color:var(--cdiff-border)] text-[color:var(--cdiff-muted)] text-[13px] leading-normal @min-[640px]:hidden",\r
  empty: "m-0 py-2.5 px-[18px] border-b border-[color:var(--cdiff-border)] text-[color:var(--cdiff-fg)] text-[13px] leading-normal",\r
  body: "[contain:inline-size] overflow-x-hidden overflow-y-auto bg-[color:var(--cdiff-code)] [scrollbar-width:thin]",\r
  pane: "[contain:inline-size] overflow-x-auto overflow-y-hidden [overscroll-behavior-x:contain] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",\r
  unified: "@min-[640px]:data-[fallback]:hidden",\r
  rows: "grid w-max min-w-full py-2 px-0 [font:13px/1.7_var(--cdiff-mono)]",\r
  line: "group/line flex min-h-[1lh] data-[kind=add]:bg-[color:var(--cdiff-add-bg)] data-[kind=del]:bg-[color:var(--cdiff-del-bg)] data-[kind=none]:[background:repeating-linear-gradient(135deg,transparent_0_6px,color-mix(in_oklab,var(--cdiff-fg)_6%,transparent)_6px_7px)] forced-colors:data-[kind=none]:[background:none]",\r
  gutter: "sticky left-0 z-[1] flex flex-none bg-[color:var(--cdiff-code)] text-[color:var(--cdiff-muted)] select-none group-data-[kind=add]/line:bg-[color:var(--cdiff-add-gut)] group-data-[kind=add]/line:[box-shadow:inset_3px_0_0_var(--cdiff-add-fg)] group-data-[kind=del]/line:bg-[color:var(--cdiff-del-gut)] group-data-[kind=del]/line:[box-shadow:inset_3px_0_0_var(--cdiff-del-fg)] group-data-[kind=none]/line:bg-transparent forced-colors:group-data-[kind=add]/line:[box-shadow:none] forced-colors:group-data-[kind=del]/line:[box-shadow:none] forced-colors:group-data-[kind=add]/line:border-l-[3px] forced-colors:group-data-[kind=del]/line:border-l-[3px] forced-colors:border-[CanvasText]",\r
  no: "box-content w-[calc(var(--cdiff-digits,2)*1ch)] pr-2 pl-3 py-0 text-right tabular-nums",\r
  sign: "w-[2ch] pr-1 text-center font-bold group-data-[kind=add]/line:text-[color:var(--cdiff-add-fg)] group-data-[kind=del]/line:text-[color:var(--cdiff-del-fg)]",\r
  src: "flex-[1_0_auto] pr-6 whitespace-pre [tab-size:4] text-[color:var(--cdiff-fg)]",\r
  gap: "flex min-h-11 my-0.5 mx-0 border-y border-dashed border-[color:var(--cdiff-border)] bg-[color-mix(in_oklab,var(--cdiff-accent)_7%,var(--cdiff-code))]",\r
  expand: "sticky left-0 inline-flex items-center gap-2 min-h-11 px-3.5 border-0 bg-transparent text-[color:var(--cdiff-strong)] [font:550_12.5px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] whitespace-nowrap cursor-pointer hover:text-[color:var(--cdiff-fg)] data-[ghost]:text-[color:var(--cdiff-muted)] data-[ghost]:cursor-default focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",\r
  split: "hidden grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @min-[640px]:grid",\r
  col: "min-w-0 [&+&]:border-l [&+&]:border-[color:var(--cdiff-border)]",\r
  side: "m-0 py-2 px-3.5 border-b border-[color:var(--cdiff-border)] text-[color:var(--cdiff-muted)] [font:600_11px/1.3_var(--cdiff-mono)] tracking-[0.14em] uppercase",\r
  sr: "sr-only",\r
};\r
\r
export default function CodeDiff({\r
  before,\r
  after,\r
  filename,\r
  defaultView = 'unified',\r
  onViewChange,\r
  context = 3,\r
  maxHeight,\r
  beforeLabel = 'Before',\r
  afterLabel = 'After',\r
  note,\r
  label,\r
  theme = 'dark',\r
  accent = '#3366FF',\r
  decoration = 'default',\r
  className = '',\r
}: CodeDiffProps) {\r
  const uid = useId();\r
  const sample = before === undefined && after === undefined;\r
  const oldText = before ?? (sample ? SAMPLE_BEFORE : '');\r
  const newText = after ?? (sample ? SAMPLE_AFTER : '');\r
  const file = filename ?? (sample ? 'src/cart.js' : '');\r
  const name = label ?? (file ? 'Changes to ' + file : 'Code changes');\r
  const [view, setView] = useState(defaultView);\r
  const [copy, setCopy] = useState<CopyState>('idle');\r
  const [message, setMessage] = useState('');\r
  const [opened, setOpened] = useState<{ src: DiffLine[] | null; set: Set<number> }>({ src: null, set: new Set() });\r
  const mac = useSyncExternalStore(noop, isMac, () => false);\r
  const lines = useMemo(() => diffLines(oldText, newText), [oldText, newText]);\r
  const open = opened.src === lines ? opened.set : null;\r
  const rows = useMemo(() => fold(lines, Math.max(0, Math.floor(context)), open ?? new Set()), [lines, context, open]);\r
  const pairs = useMemo(() => (view === 'split' ? pairUp(rows) : []), [rows, view]);\r
  const adds = useMemo(() => lines.filter((l) => l.kind === 'add').length, [lines]);\r
  const dels = useMemo(() => lines.filter((l) => l.kind === 'del').length, [lines]);\r
  const digits = String(lines.reduce((n, l) => Math.max(n, l.oldNo ?? 0, l.newNo ?? 0), 1)).length;\r
  const timer = useRef(0);\r
  const alive = useRef(false);\r
  const boxRef = useRef<HTMLTextAreaElement>(null);\r
\r
  useEffect(() => {\r
    alive.current = true;\r
    return () => {\r
      alive.current = false;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  // When the clipboard fails, select the new version so it can be copied by hand.\r
  useEffect(() => {\r
    if (copy !== 'failed') return;\r
    boxRef.current?.focus();\r
    boxRef.current?.select();\r
  }, [copy]);\r
\r
  const pick = (next: 'unified' | 'split') => {\r
    if (next === view) return;\r
    setView(next);\r
    onViewChange?.(next);\r
  };\r
\r
  const expand = (start: number, count: number, e: MouseEvent<HTMLButtonElement>) => {\r
    const pane = e.currentTarget.closest<HTMLElement>('[data-pane]');\r
    setOpened((o) => {\r
      const set = new Set(o.src === lines ? o.set : []);\r
      set.add(start);\r
      return { src: lines, set };\r
    });\r
    setMessage(count + ' unchanged lines shown.');\r
    pane?.focus();\r
  };\r
\r
  const onCopy = async () => {\r
    window.clearTimeout(timer.current);\r
    try {\r
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');\r
      await navigator.clipboard.writeText(newText);\r
      if (!alive.current) return;\r
      setCopy('copied');\r
      setMessage('New version copied to the clipboard.');\r
      timer.current = window.setTimeout(() => {\r
        setCopy('idle');\r
        setMessage('');\r
      }, 2000);\r
    } catch {\r
      if (!alive.current) return;\r
      setCopy('failed');\r
      setMessage('Copy failed. The new version is selected in a box below the header: press ' + (isMac() ? 'Command' : 'Control') + ' C to copy it.');\r
    }\r
  };\r
\r
  const vars = { '--cdiff-accent-prop': accent, '--cdiff-digits': digits } as CSSProperties;\r
  const height = maxHeight ? { maxHeight } : undefined;\r
  const empty = lines.length === 0;\r
  const identical = !empty && adds === 0 && dels === 0;\r
\r
  const gapButton = (r: { start: number; count: number }) => (\r
    <button type="button" className={C.expand} onClick={(e) => expand(r.start, r.count, e)}>\r
      {svg(ICON_FOLD)}\r
      <span>{'Show ' + r.count + ' unchanged lines'}</span>\r
    </button>\r
  );\r
\r
  const unified = (fallback: boolean) => (\r
    <div className={C.pane + ' ' + C.unified} data-pane="" data-fallback={fallback || undefined} tabIndex={0} role="region" aria-label={name + ', unified view'}>\r
      <div className={C.rows}>\r
        {rows.map((r) =>\r
          r.type === 'gap' ? (\r
            <div key={'g' + r.key} className={C.gap}>\r
              {gapButton(r)}\r
            </div>\r
          ) : (\r
            <div key={r.key} className={C.line} data-kind={r.line.kind}>\r
              <span className={C.gutter} aria-hidden="true">\r
                <span className={C.no}>{r.line.oldNo ?? ''}</span>\r
                <span className={C.no}>{r.line.newNo ?? ''}</span>\r
                <span className={C.sign}>{SIGN[r.line.kind]}</span>\r
              </span>\r
              <span className={C.src}>\r
                {SR[r.line.kind] && <span className={C.sr}>{SR[r.line.kind]}</span>}\r
                {r.line.text}\r
              </span>\r
            </div>\r
          ),\r
        )}\r
      </div>\r
    </div>\r
  );\r
\r
  const side = (which: 'left' | 'right') => (\r
    <div className={C.pane} data-pane="" tabIndex={0} role="region" aria-label={(which === 'left' ? beforeLabel : afterLabel) + (file ? ': ' + file : '')}>\r
      <div className={C.rows}>\r
        {pairs.map((r) => {\r
          if (r.type === 'gap')\r
            return (\r
              <div key={'g' + r.key} className={C.gap}>\r
                {which === 'left' ? (\r
                  gapButton(r)\r
                ) : (\r
                  <span className={C.expand} data-ghost="" aria-hidden="true">\r
                    {svg(ICON_FOLD)}\r
                    <span>{r.count + ' unchanged lines'}</span>\r
                  </span>\r
                )}\r
              </div>\r
            );\r
          const line = which === 'left' ? r.left : r.right;\r
          if (!line)\r
            return (\r
              <div key={r.key} className={C.line} data-kind="none" aria-hidden="true">\r
                <span className={C.gutter}>\r
                  <span className={C.no} />\r
                  <span className={C.sign}> </span>\r
                </span>\r
                <span className={C.src}> </span>\r
              </div>\r
            );\r
          return (\r
            <div key={r.key} className={C.line} data-kind={line.kind}>\r
              <span className={C.gutter} aria-hidden="true">\r
                <span className={C.no}>{(which === 'left' ? line.oldNo : line.newNo) ?? ''}</span>\r
                <span className={C.sign}>{SIGN[line.kind]}</span>\r
              </span>\r
              <span className={C.src}>\r
                {SR[line.kind] && <span className={C.sr}>{SR[line.kind]}</span>}\r
                {line.text}\r
              </span>\r
            </div>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
\r
  return (\r
    <div className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      <div className={C.card}>\r
        <div className={C.head}>\r
          <div className={C.info}>\r
            {file && <span className={C.file}>{file}</span>}\r
            {(note ?? (sample ? 'Sample code' : '')) && <span className={C.note}>{note ?? 'Sample code'}</span>}\r
            <span className={C.stats}>\r
              <span className={C.stat} data-kind="add" aria-hidden="true">\r
                +{adds}\r
              </span>\r
              <span className={C.stat} data-kind="del" aria-hidden="true">\r
                −{dels}\r
              </span>\r
              <span className={C.sr}>{adds + (adds === 1 ? ' line' : ' lines') + ' added, ' + dels + ' removed'}</span>\r
            </span>\r
          </div>\r
          <div className={C.tools}>\r
            <div className={C.switch} role="group" aria-label="Diff view">\r
              <button type="button" className={C.opt} aria-pressed={view === 'unified'} onClick={() => pick('unified')}>\r
                Unified\r
              </button>\r
              <button type="button" className={C.opt} aria-pressed={view === 'split'} onClick={() => pick('split')}>\r
                Split\r
              </button>\r
            </div>\r
            <button type="button" className={C.copy} data-state={copy} onClick={onCopy}>\r
              {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}\r
              <span>{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy new version'}</span>\r
            </button>\r
          </div>\r
        </div>\r
        {copy === 'failed' && (\r
          <div className={C.fail}>\r
            <label htmlFor={uid + '-box'} className={C.failText}>\r
              Copy failed. The new version is selected below: press <kbd className={C.kbd}>{mac ? '⌘C' : 'Ctrl+C'}</kbd> to copy it.\r
            </label>\r
            <textarea ref={boxRef} id={uid + '-box'} className={C.box} readOnly value={newText} rows={4} spellCheck={false} />\r
            <button\r
              type="button"\r
              className={C.hide}\r
              onClick={() => {\r
                setCopy('idle');\r
                setMessage('');\r
              }}\r
            >\r
              Hide\r
            </button>\r
          </div>\r
        )}\r
        {view === 'split' && <p className={C.narrow}>Not enough room side by side here, so both versions are shown in one column.</p>}\r
        {(empty || identical) && <p className={C.empty}>{empty ? 'Nothing to compare: both versions are empty.' : 'No changes: both versions are identical.'}</p>}\r
        {!empty && (\r
          <div className={C.body} style={height}>\r
            {view === 'split' ? (\r
              <>\r
                {unified(true)}\r
                <div className={C.split}>\r
                  <div className={C.col}>\r
                    <p className={C.side} aria-hidden="true">\r
                      {beforeLabel}\r
                    </p>\r
                    {side('left')}\r
                  </div>\r
                  <div className={C.col}>\r
                    <p className={C.side} aria-hidden="true">\r
                      {afterLabel}\r
                    </p>\r
                    {side('right')}\r
                  </div>\r
                </div>\r
              </>\r
            ) : (\r
              unified(false)\r
            )}\r
          </div>\r
        )}\r
      </div>\r
      <span className={C.sr} role="status" aria-live="polite">\r
        {message}\r
      </span>\r
    </div>\r
  );\r
}\r
\r
`;export{e as default};