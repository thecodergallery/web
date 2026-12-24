var e=`import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent } from 'react';
import './CodeDiff.css';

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
    <button data-m="key" type="button" className="cg-cdiff__expand" onClick={(e) => expand(r.start, r.count, e)}>
      {svg(ICON_FOLD)}
      <span>{'Show ' + r.count + ' unchanged lines'}</span>
    </button>
  );

  const unified = (fallback: boolean) => (
    <div data-m="hatch" className="cg-cdiff__pane cg-cdiff__unified" data-pane="" data-fallback={fallback || undefined} tabIndex={0} role="region" aria-label={name + ', unified view'}>
      <div className="cg-cdiff__rows">
        {rows.map((r) =>
          r.type === 'gap' ? (
            <div key={'g' + r.key} className="cg-cdiff__gap">
              {gapButton(r)}
            </div>
          ) : (
            <div key={r.key} className="cg-cdiff__line" data-kind={r.line.kind}>
              <span className="cg-cdiff__gutter" aria-hidden="true">
                <span className="cg-cdiff__no">{r.line.oldNo ?? ''}</span>
                <span className="cg-cdiff__no">{r.line.newNo ?? ''}</span>
                <span className="cg-cdiff__sign">{SIGN[r.line.kind]}</span>
              </span>
              <span className="cg-cdiff__src">
                {SR[r.line.kind] && <span className="cg-cdiff__sr">{SR[r.line.kind]}</span>}
                {r.line.text}
              </span>
            </div>
          ),
        )}
      </div>
    </div>
  );

  const side = (which: 'left' | 'right') => (
    <div data-m="hatch" className="cg-cdiff__pane" data-pane="" tabIndex={0} role="region" aria-label={(which === 'left' ? beforeLabel : afterLabel) + (file ? ': ' + file : '')}>
      <div className="cg-cdiff__rows">
        {pairs.map((r) => {
          if (r.type === 'gap')
            return (
              <div key={'g' + r.key} className="cg-cdiff__gap">
                {which === 'left' ? (
                  gapButton(r)
                ) : (
                  <span className="cg-cdiff__expand" data-ghost="" aria-hidden="true">
                    {svg(ICON_FOLD)}
                    <span>{r.count + ' unchanged lines'}</span>
                  </span>
                )}
              </div>
            );
          const line = which === 'left' ? r.left : r.right;
          if (!line)
            return (
              <div key={r.key} className="cg-cdiff__line" data-kind="none" aria-hidden="true">
                <span className="cg-cdiff__gutter">
                  <span className="cg-cdiff__no" />
                  <span className="cg-cdiff__sign"> </span>
                </span>
                <span className="cg-cdiff__src"> </span>
              </div>
            );
          return (
            <div key={r.key} className="cg-cdiff__line" data-kind={line.kind}>
              <span className="cg-cdiff__gutter" aria-hidden="true">
                <span className="cg-cdiff__no">{(which === 'left' ? line.oldNo : line.newNo) ?? ''}</span>
                <span className="cg-cdiff__sign">{SIGN[line.kind]}</span>
              </span>
              <span className="cg-cdiff__src">
                {SR[line.kind] && <span className="cg-cdiff__sr">{SR[line.kind]}</span>}
                {line.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div id={id} data-mech="code-diff" className={'cg-cdiff ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      <div data-m="pane" className="cg-cdiff__card">
        <div className="cg-cdiff__head">
          <div className="cg-cdiff__info">
            {file && <span className="cg-cdiff__file">{file}</span>}
            {(note ?? (sample ? 'Sample code' : '')) && <span data-m="tag" className="cg-cdiff__note">{note ?? 'Sample code'}</span>}
            <span className="cg-cdiff__stats">
              <span className="cg-cdiff__stat" data-kind="add" aria-hidden="true">
                +{adds}
              </span>
              <span className="cg-cdiff__stat" data-kind="del" aria-hidden="true">
                −{dels}
              </span>
              <span className="cg-cdiff__sr">{adds + (adds === 1 ? ' line' : ' lines') + ' added, ' + dels + ' removed'}</span>
            </span>
          </div>
          <div className="cg-cdiff__tools">
            <div className="cg-cdiff__switch" role="group" aria-label="Diff view">
              <button data-m="key" type="button" className="cg-cdiff__opt" aria-pressed={view === 'unified'} onClick={() => pick('unified')}>
                Unified
              </button>
              <button data-m="key" type="button" className="cg-cdiff__opt" aria-pressed={view === 'split'} onClick={() => pick('split')}>
                Split
              </button>
            </div>
            <button data-m="key" type="button" className="cg-cdiff__copy" data-state={copy} onClick={onCopy}>
              {svg(copy === 'copied' ? ICON_DONE : copy === 'failed' ? ICON_FAIL : ICON_COPY)}
              <span>{copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy new version'}</span>
            </button>
          </div>
        </div>
        {copy === 'failed' && (
          <div className="cg-cdiff__fail">
            <label htmlFor={uid + '-box'} className="cg-cdiff__fail-text">
              Copy failed. The new version is selected below: press <kbd data-m="cap" className="cg-cdiff__kbd">{mac ? '⌘C' : 'Ctrl+C'}</kbd> to copy it.
            </label>
            <textarea ref={boxRef} id={uid + '-box'} className="cg-cdiff__box" readOnly value={newText} rows={4} spellCheck={false} />
            <button data-m="key"
              type="button"
              className="cg-cdiff__hide"
              onClick={() => {
                setCopy('idle');
                setMessage('');
              }}
            >
              Hide
            </button>
          </div>
        )}
        {view === 'split' && <p className="cg-cdiff__narrow">Not enough room side by side here, so both versions are shown in one column.</p>}
        {(empty || identical) && <p className="cg-cdiff__empty">{empty ? 'Nothing to compare: both versions are empty.' : 'No changes: both versions are identical.'}</p>}
        {!empty && (
          <div className="cg-cdiff__body" style={height}>
            {view === 'split' ? (
              <>
                {unified(true)}
                <div className="cg-cdiff__split">
                  <div className="cg-cdiff__col">
                    <p className="cg-cdiff__side" aria-hidden="true">
                      {beforeLabel}
                    </p>
                    {side('left')}
                  </div>
                  <div className="cg-cdiff__col">
                    <p className="cg-cdiff__side" aria-hidden="true">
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
      <span className="cg-cdiff__sr" role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}

`;export{e as default};