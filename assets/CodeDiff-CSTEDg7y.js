var e=`import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='code-diff'] {
  --m-a: var(--cdiff-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='code-diff'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export type DiffKind = 'same' | 'add' | 'del';

/** One line of a diff. Line numbers count from 1; null where the line does not exist on that side. */
export interface DiffLine {
  kind: DiffKind;
  text: string;
  oldNo: number | null;
  newNo: number | null;
}

/**
 * CodeDiff — a before/after code viewer. The line diff is a pure Myers diff
 * (exported as diffLines), shown unified or side by side; long runs of
 * unchanged lines fold away behind a button, every change carries a + or −
 * sign and screen-reader text, and a copy button takes the new version.
 */
export interface CodeDiffProps {
  /** The old code. Defaults to a sample. */
  before?: string;
  /** The new code. Defaults to a sample. */
  after?: string;
  /** Shown in the header, e.g. 'src/price.ts'. */
  filename?: string;
  /** View shown first. */
  defaultView?: 'unified' | 'split';
  /** Called when the view changes. */
  onViewChange?: (view: 'unified' | 'split') => void;
  /** Unchanged lines kept around each change. */
  context?: number;
  /** Limit the height (px); longer diffs scroll inside. */
  maxHeight?: number;
  beforeLabel?: string;
  afterLabel?: string;
  /** Pill in the header. Defaults to 'Sample code' with the sample. */
  note?: string;
  /** Accessible name of the viewer. Defaults to the filename. */
  label?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample code: replace it with your own. */
const SAMPLE_BEFORE = \`// Sample code: cart total before the change
import { formatMoney } from './money';

export function cartTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price * items[i].qty;
  }
  return formatMoney(total);
}

export function isEmpty(items) {
  return items.length === 0;
}

export function itemCount(items) {
  return items.reduce((n, item) => n + item.qty, 0);
}

export const CURRENCY = 'USD';\`;

const SAMPLE_AFTER = \`// Sample code: cart total after the change
import { formatMoney } from './money';

export function cartTotal(items, { discount = 0 } = {}) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = Math.max(0, subtotal - discount);
  return formatMoney(total);
}

export function isEmpty(items) {
  return items.length === 0;
}

export function itemCount(items) {
  return items.reduce((n, item) => n + item.qty, 0);
}

export const CURRENCY = 'EUR';\`;

const SAME = 0;
const DEL = 1;
const ADD = 2;

const toLines = (s: string) => (s === '' ? [] : s.replace(/\\r\\n?/g, '\\n').replace(/\\n$/, '').split('\\n'));
const at = (a: Int32Array, i: number) => a[i] ?? 0;

/** Myers' O(ND) diff of a[a0..a1) against b[b0..b1). Returns ops, or null past maxCost edits. */
function myers(a: Int32Array, b: Int32Array, a0: number, a1: number, b0: number, b1: number, maxCost: number): number[] | null {
  const n = a1 - a0;
  const m = b1 - b0;
  if (!n) return new Array<number>(m).fill(ADD);
  if (!m) return new Array<number>(n).fill(DEL);
  const max = n + m;
  const off = max + 1;
  const v = new Int32Array(2 * max + 3);
  const trace: Int32Array[] = [];
  for (let d = 0; d <= max; d++) {
    if (d > maxCost) return null;
    let found = false;
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && at(v, off + k - 1) < at(v, off + k + 1)) ? at(v, off + k + 1) : at(v, off + k - 1) + 1;
      let y = x - k;
      while (x < n && y < m && a[a0 + x] === b[b0 + y]) {
        x++;
        y++;
      }
      v[off + k] = x;
      if (x >= n && y >= m) {
        found = true;
        break;
      }
    }
    trace.push(v.slice(off - d, off + d + 1));
    if (!found) continue;
    // Walk back from the end through the saved rows.
    const ops: number[] = [];
    let x = n;
    let y = m;
    for (let e = d; e > 0; e--) {
      const prev = trace[e - 1];
      if (!prev) break;
      const k = x - y;
      const get = (kk: number) => at(prev, kk + e - 1);
      const down = k === -e || (k !== e && get(k - 1) < get(k + 1));
      const pk = down ? k + 1 : k - 1;
      const px = get(pk);
      const py = px - pk;
      while (x > px && y > py) {
        ops.push(SAME);
        x--;
        y--;
      }
      if (down) {
        ops.push(ADD);
        y--;
      } else {
        ops.push(DEL);
        x--;
      }
    }
    while (x > 0 && y > 0) {
      ops.push(SAME);
      x--;
      y--;
    }
    return ops.reverse();
  }
  return null;
}

/**
 * Line diff of two texts (Myers). Pure: no DOM, no clock. Within each change,
 * removed lines come before added ones. Past maxCost edits it stops searching
 * and marks the changed middle as removed then added, so huge rewrites stay fast.
 */
// oxlint-disable-next-line react/only-export-components
export function diffLines(before: string, after: string, maxCost = 1000): DiffLine[] {
  const la = toLines(before);
  const lb = toLines(after);
  const ids = new Map<string, number>();
  const id = (t: string) => {
    let n = ids.get(t);
    if (n === undefined) {
      n = ids.size;
      ids.set(t, n);
    }
    return n;
  };
  const a = Int32Array.from(la, id);
  const b = Int32Array.from(lb, id);
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const middle = myers(a, b, start, endA, start, endB, maxCost) ?? [...new Array<number>(endA - start).fill(DEL), ...new Array<number>(endB - start).fill(ADD)];
  const ops = [...new Array<number>(start).fill(SAME), ...middle, ...new Array<number>(a.length - endA).fill(SAME)];
  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  let k = 0;
  while (k < ops.length) {
    if (ops[k] === SAME) {
      out.push({ kind: 'same', text: la[i] ?? '', oldNo: i + 1, newNo: j + 1 });
      i++;
      j++;
      k++;
      continue;
    }
    // A run of changes: removed lines first, then added ones.
    const adds: DiffLine[] = [];
    while (k < ops.length && ops[k] !== SAME) {
      if (ops[k] === DEL) {
        out.push({ kind: 'del', text: la[i] ?? '', oldNo: i + 1, newNo: null });
        i++;
      } else {
        adds.push({ kind: 'add', text: lb[j] ?? '', oldNo: null, newNo: j + 1 });
        j++;
      }
      k++;
    }
    out.push(...adds);
  }
  return out;
}

type Row = { type: 'line'; line: DiffLine; key: number } | { type: 'gap'; start: number; count: number; key: number };
type SplitRow = { type: 'pair'; left: DiffLine | null; right: DiffLine | null; key: number } | { type: 'gap'; start: number; count: number; key: number };

/** Keeps changes plus \`context\` lines around them; longer unchanged runs become gaps unless opened. */
function fold(lines: DiffLine[], context: number, open: Set<number>): Row[] {
  const keep = new Uint8Array(lines.length);
  lines.forEach((l, i) => {
    if (l.kind === 'same') return;
    for (let c = Math.max(0, i - context); c <= Math.min(lines.length - 1, i + context); c++) keep[c] = 1;
  });
  const rows: Row[] = [];
  let i = 0;
  while (i < lines.length) {
    if (keep[i]) {
      const line = lines[i];
      if (line) rows.push({ type: 'line', line, key: i });
      i++;
      continue;
    }
    let j = i;
    while (j < lines.length && !keep[j]) j++;
    if (j - i <= 2 || open.has(i)) {
      for (let c = i; c < j; c++) {
        const line = lines[c];
        if (line) rows.push({ type: 'line', line, key: c });
      }
    } else rows.push({ type: 'gap', start: i, count: j - i, key: i });
    i = j;
  }
  return rows;
}

function pairUp(rows: Row[]): SplitRow[] {
  const out: SplitRow[] = [];
  let i = 0;
  while (i < rows.length) {
    const r = rows[i];
    if (!r) break;
    if (r.type === 'gap') {
      out.push(r);
      i++;
    } else if (r.line.kind === 'same') {
      out.push({ type: 'pair', left: r.line, right: r.line, key: r.key });
      i++;
    } else {
      const dels: DiffLine[] = [];
      const adds: DiffLine[] = [];
      const first = r.key;
      while (i < rows.length) {
        const c = rows[i];
        if (!c || c.type === 'gap' || c.line.kind === 'same') break;
        (c.line.kind === 'del' ? dels : adds).push(c.line);
        i++;
      }
      for (let n = 0; n < Math.max(dels.length, adds.length); n++) out.push({ type: 'pair', left: dels[n] ?? null, right: adds[n] ?? null, key: first + n });
    }
  }
  return out;
}

const SIGN: Record<DiffKind, string> = { same: ' ', add: '+', del: '−' };
const SR: Record<DiffKind, string> = { same: '', add: 'Added: ', del: 'Removed: ' };

const noop = () => () => {};
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const svg = (d: string) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON_COPY = 'M9 9h10v11H9zM5 15V4h10';
const ICON_DONE = 'm5 12.5 4.5 4.5L19 7.5';
const ICON_FAIL = 'M12 8v5m0 3.5v.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z';
const ICON_FOLD = 'M8 7l4-4 4 4M8 17l4 4 4-4M12 3v6M12 15v6';

type CopyState = 'idle' | 'copied' | 'failed';

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/cd box-border @container w-full min-w-0 [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--cdiff-accent:var(--cg-accent,var(--cdiff-accent-prop,#ff5a1f))] [--cdiff-focus:var(--cg-focus,var(--cdiff-fg))] [--cdiff-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--cdiff-bg:var(--cg-card,#232328)] data-[theme=dark]:[--cdiff-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--cdiff-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--cdiff-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--cdiff-code:color-mix(in_oklab,var(--cdiff-bg)_70%,#000)] data-[theme=dark]:[--cdiff-strong:color-mix(in_oklab,var(--cdiff-accent)_62%,#fff)] data-[theme=dark]:[--cdiff-add-fg:#7ee2a0] data-[theme=dark]:[--cdiff-add-bg:color-mix(in_oklab,#3fb950_16%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-add-gut:color-mix(in_oklab,#3fb950_26%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-del-fg:#ff9a9a] data-[theme=dark]:[--cdiff-del-bg:color-mix(in_oklab,#f85149_16%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-del-gut:color-mix(in_oklab,#f85149_26%,var(--cdiff-code))] data-[theme=dark]:[--cdiff-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--cdiff-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--cdiff-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--cdiff-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--cdiff-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--cdiff-code:var(--cdiff-bg)] data-[theme=light]:[--cdiff-strong:color-mix(in_oklab,var(--cdiff-accent)_80%,#000)] data-[theme=light]:[--cdiff-add-fg:#116329] data-[theme=light]:[--cdiff-add-bg:color-mix(in_oklab,#2da44e_12%,var(--cdiff-code))] data-[theme=light]:[--cdiff-add-gut:color-mix(in_oklab,#2da44e_22%,var(--cdiff-code))] data-[theme=light]:[--cdiff-del-fg:#a40e26] data-[theme=light]:[--cdiff-del-bg:color-mix(in_oklab,#cf222e_10%,var(--cdiff-code))] data-[theme=light]:[--cdiff-del-gut:color-mix(in_oklab,#cf222e_18%,var(--cdiff-code))] data-[theme=light]:[--cdiff-shadow:0_6px_0_rgb(0_0_0_/_0.32)]",
  card: "relative isolate box-border min-w-0 overflow-hidden border border-[color:var(--cdiff-border)] rounded-[16px] bg-[color:var(--cdiff-bg)] text-[color:var(--cdiff-fg)] [box-shadow:var(--cdiff-shadow)] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[140px] before:-z-10 before:pointer-events-none before:[background:radial-gradient(60%_130px_at_100%_0%,color-mix(in_oklab,var(--cdiff-accent)_22%,transparent),transparent_75%),linear-gradient(90deg,transparent_5%,color-mix(in_oklab,var(--cdiff-accent)_65%,transparent)_60%,transparent)_top/100%_1px_no-repeat] group-data-[decoration=none]/cd:before:hidden forced-colors:before:hidden",
  head: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 py-3 pr-3 pl-[18px] border-b border-[color:var(--cdiff-border)]",
  info: "flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0",
  file: "min-w-0 [font:600_13.5px/1.4_var(--cdiff-mono)] [overflow-wrap:anywhere]",
  note: "py-[3px] px-[9px] border border-[color:var(--cdiff-border)] rounded-[10px] text-[color:var(--cdiff-muted)] text-[13px] leading-[1.3]",
  stats: "inline-flex gap-2 [font:600_13px/1_var(--cdiff-mono)] tabular-nums",
  stat: "data-[kind=add]:text-[color:var(--cdiff-add-fg)] data-[kind=del]:text-[color:var(--cdiff-del-fg)]",
  tools: "flex flex-wrap gap-2",
  switch: "inline-flex border border-[color:var(--cdiff-border)] rounded-[10px] overflow-hidden",
  opt: "inline-flex items-center gap-[7px] min-h-11 min-w-11 px-3.5 border-0 bg-transparent text-[color:var(--cdiff-muted)] [font:550_13px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] [&+&]:border-l [&+&]:border-[color:var(--cdiff-border)] hover:text-[color:var(--cdiff-fg)] aria-pressed:bg-[color:var(--cdiff-accent)] aria-pressed:text-[color:var(--cg-on-accent,oklch(from_var(--cdiff-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText]",
  copy: "inline-flex items-center gap-[7px] min-h-11 min-w-11 px-3.5 border border-[color:var(--cdiff-border)] rounded-[10px] bg-transparent text-[color:var(--cdiff-muted)] [font:550_13px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,background-color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--cdiff-fg)] data-[state=copied]:border-[color:var(--cdiff-strong)] data-[state=copied]:text-[color:var(--cdiff-strong)] data-[state=failed]:border-[color:var(--cdiff-del-fg)] data-[state=failed]:text-[color:var(--cdiff-del-fg)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",
  fail: "grid gap-2.5 pt-3 px-[18px] pb-3.5 border-b border-[color:var(--cdiff-border)] bg-[color-mix(in_oklab,var(--cdiff-del-fg)_10%,var(--cdiff-bg))]",
  failText: "text-[13.5px] leading-normal [overflow-wrap:anywhere]",
  kbd: "inline-block py-px px-1.5 border border-b-2 border-[color:var(--cdiff-border)] rounded-[6px] bg-[color:var(--cdiff-bg)] [font:500_13px/1.4_var(--cdiff-mono)]",
  box: "box-border w-full min-h-[88px] max-h-[200px] py-2.5 px-3 border border-[color:var(--cdiff-border)] rounded-[10px] bg-[color:var(--cdiff-code)] text-[color:var(--cdiff-fg)] [font:13px/1.6_var(--cdiff-mono)] whitespace-pre resize-y focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",
  hide: "justify-self-start inline-flex items-center gap-[7px] min-h-11 min-w-11 px-3.5 border border-[color:var(--cdiff-border)] rounded-[10px] bg-transparent text-[color:var(--cdiff-muted)] [font:550_13px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] hover:text-[color:var(--cdiff-fg)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",
  narrow: "m-0 py-2.5 px-[18px] border-b border-[color:var(--cdiff-border)] text-[color:var(--cdiff-muted)] text-[13px] leading-normal @min-[640px]:hidden",
  empty: "m-0 py-2.5 px-[18px] border-b border-[color:var(--cdiff-border)] text-[color:var(--cdiff-fg)] text-[13px] leading-normal",
  body: "[contain:inline-size] overflow-x-hidden overflow-y-auto bg-[color:var(--cdiff-code)] [scrollbar-width:thin]",
  pane: "[contain:inline-size] overflow-x-auto overflow-y-hidden [overscroll-behavior-x:contain] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",
  unified: "@min-[640px]:data-[fallback]:hidden",
  rows: "grid w-max min-w-full py-2 px-0 [font:13px/1.7_var(--cdiff-mono)]",
  line: "group/line flex min-h-[1lh] data-[kind=add]:bg-[color:var(--cdiff-add-bg)] data-[kind=del]:bg-[color:var(--cdiff-del-bg)] data-[kind=none]:[background:repeating-linear-gradient(135deg,transparent_0_6px,color-mix(in_oklab,var(--cdiff-fg)_6%,transparent)_6px_7px)] forced-colors:data-[kind=none]:[background:none]",
  gutter: "sticky left-0 z-[1] flex flex-none bg-[color:var(--cdiff-code)] text-[color:var(--cdiff-muted)] select-none group-data-[kind=add]/line:bg-[color:var(--cdiff-add-gut)] group-data-[kind=add]/line:[box-shadow:inset_3px_0_0_var(--cdiff-add-fg)] group-data-[kind=del]/line:bg-[color:var(--cdiff-del-gut)] group-data-[kind=del]/line:[box-shadow:inset_3px_0_0_var(--cdiff-del-fg)] group-data-[kind=none]/line:bg-transparent forced-colors:group-data-[kind=add]/line:[box-shadow:none] forced-colors:group-data-[kind=del]/line:[box-shadow:none] forced-colors:group-data-[kind=add]/line:border-l-[3px] forced-colors:group-data-[kind=del]/line:border-l-[3px] forced-colors:border-[CanvasText]",
  no: "box-content w-[calc(var(--cdiff-digits,2)*1ch)] pr-2 pl-3 py-0 text-right tabular-nums",
  sign: "w-[2ch] pr-1 text-center font-bold group-data-[kind=add]/line:text-[color:var(--cdiff-add-fg)] group-data-[kind=del]/line:text-[color:var(--cdiff-del-fg)]",
  src: "flex-[1_0_auto] pr-6 whitespace-pre [tab-size:4] text-[color:var(--cdiff-fg)]",
  gap: "flex min-h-11 my-0.5 mx-0 border-y border-dashed border-[color:var(--cdiff-border)] bg-[color-mix(in_oklab,var(--cdiff-accent)_7%,var(--cdiff-code))]",
  expand: "sticky left-0 inline-flex items-center gap-2 min-h-11 px-3.5 border-0 bg-transparent text-[color:var(--cdiff-strong)] [font:550_13px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] whitespace-nowrap cursor-pointer hover:text-[color:var(--cdiff-fg)] data-[ghost]:text-[color:var(--cdiff-muted)] data-[ghost]:cursor-default focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--cdiff-focus)]",
  split: "hidden grid-cols-[minmax(0,1fr)_minmax(0,1fr)] @min-[640px]:grid",
  col: "min-w-0 [&+&]:border-l [&+&]:border-[color:var(--cdiff-border)]",
  side: "m-0 py-2 px-3.5 border-b border-[color:var(--cdiff-border)] text-[color:var(--cdiff-muted)] [font:600_13px/1.3_var(--cdiff-mono)] ",
  sr: "sr-only",
};

export default function CodeDiff({
  before,
  after,
  filename,
  defaultView = 'unified',
  onViewChange,
  context = 3,
  maxHeight,
  beforeLabel = 'Before',
  afterLabel = 'After',
  note,
  label,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: CodeDiffProps) {
  const uid = useId();
  const sample = before === undefined && after === undefined;
  const oldText = before ?? (sample ? SAMPLE_BEFORE : '');
  const newText = after ?? (sample ? SAMPLE_AFTER : '');
  const file = filename ?? (sample ? 'src/cart.js' : '');
  const name = label ?? (file ? 'Changes to ' + file : 'Code changes');
  const [view, setView] = useState(defaultView);
  const [copy, setCopy] = useState<CopyState>('idle');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState<{ src: DiffLine[] | null; set: Set<number> }>({ src: null, set: new Set() });
  const mac = useSyncExternalStore(noop, isMac, () => false);
  const lines = useMemo(() => diffLines(oldText, newText), [oldText, newText]);
  const open = opened.src === lines ? opened.set : null;
  const rows = useMemo(() => fold(lines, Math.max(0, Math.floor(context)), open ?? new Set()), [lines, context, open]);
  const pairs = useMemo(() => (view === 'split' ? pairUp(rows) : []), [rows, view]);
  const adds = useMemo(() => lines.filter((l) => l.kind === 'add').length, [lines]);
  const dels = useMemo(() => lines.filter((l) => l.kind === 'del').length, [lines]);
  const digits = String(lines.reduce((n, l) => Math.max(n, l.oldNo ?? 0, l.newNo ?? 0), 1)).length;
  const timer = useRef(0);
  const alive = useRef(false);
  const boxRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  // When the clipboard fails, select the new version so it can be copied by hand.
  useEffect(() => {
    if (copy !== 'failed') return;
    boxRef.current?.focus();
    boxRef.current?.select();
  }, [copy]);

  const pick = (next: 'unified' | 'split') => {
    if (next === view) return;
    setView(next);
    onViewChange?.(next);
  };

  const expand = (start: number, count: number, e: MouseEvent<HTMLButtonElement>) => {
    const pane = e.currentTarget.closest<HTMLElement>('[data-pane]');
    setOpened((o) => {
      const set = new Set(o.src === lines ? o.set : []);
      set.add(start);
      return { src: lines, set };
    });
    setMessage(count + ' unchanged lines shown.');
    pane?.focus();
  };

  const onCopy = async () => {
    window.clearTimeout(timer.current);
    try {
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(newText);
      if (!alive.current) return;
      setCopy('copied');
      setMessage('New version copied to the clipboard.');
      timer.current = window.setTimeout(() => {
        setCopy('idle');
        setMessage('');
      }, 2000);
    } catch {
      if (!alive.current) return;
      setCopy('failed');
      setMessage('Copy failed. The new version is selected in a box below the header: press ' + (isMac() ? 'Command' : 'Control') + ' C to copy it.');
    }
  };

  const vars = { '--cdiff-accent-prop': accent, '--cdiff-digits': digits } as CSSProperties;
  const height = maxHeight ? { maxHeight } : undefined;
  const empty = lines.length === 0;
  const identical = !empty && adds === 0 && dels === 0;

  const gapButton = (r: { start: number; count: number }) => (
    <button data-m="key" type="button" className={C.expand} onClick={(e) => expand(r.start, r.count, e)}>
      {svg(ICON_FOLD)}
      <span>{'Show ' + r.count + ' unchanged lines'}</span>
    </button>
  );

  const unified = (fallback: boolean) => (
    <div data-m="hatch" className={C.pane + ' ' + C.unified} data-pane="" data-fallback={fallback || undefined} tabIndex={0} role="region" aria-label={name + ', unified view'}>
      <div className={C.rows}>
        {rows.map((r) =>
          r.type === 'gap' ? (
            <div key={'g' + r.key} className={C.gap}>
              {gapButton(r)}
            </div>
          ) : (
            <div key={r.key} className={C.line} data-kind={r.line.kind}>
              <span className={C.gutter} aria-hidden="true">
                <span className={C.no}>{r.line.oldNo ?? ''}</span>
                <span className={C.no}>{r.line.newNo ?? ''}</span>
                <span className={C.sign}>{SIGN[r.line.kind]}</span>
              </span>
              <span className={C.src}>
                {SR[r.line.kind] && <span className={C.sr}>{SR[r.line.kind]}</span>}
                {r.line.text}
              </span>
            </div>
          ),
        )}
      </div>
    </div>
  );

  const side = (which: 'left' | 'right') => (
    <div data-m="hatch" className={C.pane} data-pane="" tabIndex={0} role="region" aria-label={(which === 'left' ? beforeLabel : afterLabel) + (file ? ': ' + file : '')}>
      <div className={C.rows}>
        {pairs.map((r) => {
          if (r.type === 'gap')
            return (
              <div key={'g' + r.key} className={C.gap}>
                {which === 'left' ? (
                  gapButton(r)
                ) : (
                  <span className={C.expand} data-ghost="" aria-hidden="true">
                    {svg(ICON_FOLD)}
                    <span>{r.count + ' unchanged lines'}</span>
                  </span>
                )}
              </div>
            );
          const line = which === 'left' ? r.left : r.right;
          if (!line)
            return (
              <div key={r.key} className={C.line} data-kind="none" aria-hidden="true">
                <span className={C.gutter}>
                  <span className={C.no} />
                  <span className={C.sign}> </span>
                </span>
                <span className={C.src}> </span>
              </div>
            );
          return (
            <div key={r.key} className={C.line} data-kind={line.kind}>
              <span className={C.gutter} aria-hidden="true">
                <span className={C.no}>{(which === 'left' ? line.oldNo : line.newNo) ?? ''}</span>
                <span className={C.sign}>{SIGN[line.kind]}</span>
              </span>
              <span className={C.src}>
                {SR[line.kind] && <span className={C.sr}>{SR[line.kind]}</span>}
                {line.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div id={id} data-mech="code-diff" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      <div data-m="pane" className={C.card}>
        <div className={C.head}>
          <div className={C.info}>
            {file && <span className={C.file}>{file}</span>}
            {(note ?? (sample ? 'Sample code' : '')) && <span data-m="tag" className={C.note}>{note ?? 'Sample code'}</span>}
            <span className={C.stats}>
              <span className={C.stat} data-kind="add" aria-hidden="true">
                +{adds}
              </span>
              <span className={C.stat} data-kind="del" aria-hidden="true">
                −{dels}
              </span>
              <span className={C.sr}>{adds + (adds === 1 ? ' line' : ' lines') + ' added, ' + dels + ' removed'}</span>
            </span>
          </div>
          <div className={C.tools}>
            <div className={C.switch} role="group" aria-label="Diff view">
              <button data-m="key" type="button" className={C.opt} aria-pressed={view === 'unified'} onClick={() => pick('unified')}>
                Unified
              </button>
              <button data-m="key" type="button" className={C.opt} aria-pressed={view === 'split'} onClick={() => pick('split')}>
                Split
              </button>
            </div>
            <button data-m="key" type="button" className={C.copy} data-state={copy} onClick={onCopy}>
              {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}
              <span>{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy new version'}</span>
            </button>
          </div>
        </div>
        {copy === 'failed' && (
          <div className={C.fail}>
            <label htmlFor={uid + '-box'} className={C.failText}>
              Copy failed. The new version is selected below: press <kbd data-m="cap" className={C.kbd}>{mac ? '⌘C' : 'Ctrl+C'}</kbd> to copy it.
            </label>
            <textarea ref={boxRef} id={uid + '-box'} className={C.box} readOnly value={newText} rows={4} spellCheck={false} />
            <button data-m="key"
              type="button"
              className={C.hide}
              onClick={() => {
                setCopy('idle');
                setMessage('');
              }}
            >
              Hide
            </button>
          </div>
        )}
        {view === 'split' && <p className={C.narrow}>Not enough room side by side here, so both versions are shown in one column.</p>}
        {(empty || identical) && <p className={C.empty}>{empty ? 'Nothing to compare: both versions are empty.' : 'No changes: both versions are identical.'}</p>}
        {!empty && (
          <div className={C.body} style={height}>
            {view === 'split' ? (
              <>
                {unified(true)}
                <div className={C.split}>
                  <div className={C.col}>
                    <p className={C.side} aria-hidden="true">
                      {beforeLabel}
                    </p>
                    {side('left')}
                  </div>
                  <div className={C.col}>
                    <p className={C.side} aria-hidden="true">
                      {afterLabel}
                    </p>
                    {side('right')}
                  </div>
                </div>
              </>
            ) : (
              unified(false)
            )}
          </div>
        )}
      </div>
      <span className={C.sr} role="status" aria-live="polite">
        {message}
      </span>
    <style>{mech}</style></div>
  );
}

`;export{e as default};