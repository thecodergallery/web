var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';

export interface KanbanCard {
  /** Unique id, kept when the card moves. */
  id: string;
  title: string;
  /** Second line under the title. */
  note?: string;
  /** Small label, e.g. 'Design'. */
  tag?: string;
}

export interface KanbanColumn {
  /** Unique id. */
  id: string;
  title: string;
  cards: KanbanCard[];
}

/**
 * KanbanBoard — columns of paper cards you can move between and within columns:
 * drag with a mouse, pen or finger (touch: hold the card or drag its grip), or
 * focus a card, press Space to pick it up, move it with the arrow keys and press
 * Space again to drop it. Every step is announced to screen readers.
 */
export interface KanbanBoardProps {
  /** Controlled columns. Use with onChange. */
  columns?: KanbanColumn[];
  /** Starting columns when uncontrolled. Defaults to sample cards. */
  defaultColumns?: KanbanColumn[];
  /** Called with the new columns after a card is dropped somewhere new. */
  onChange?: (columns: KanbanColumn[]) => void;
  /** Name of the board. */
  title?: string;
  /** Small note next to the title, e.g. 'Sample cards'. */
  note?: string;
  /** Maximum height of a column's card list in px; more cards scroll inside it. */
  listHeight?: number;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/kb relative box-border w-full max-w-full min-w-0 p-[clamp(14px,3vw,22px)] isolate border border-[color:var(--kb-border)] rounded-[20px] bg-[color:var(--kb-bg)] text-[color:var(--kb-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--kb-accent:var(--cg-accent,var(--kb-accent-prop,#93c79c))] [--kb-strong:color-mix(in_oklab,var(--kb-accent)_50%,#0b2a16)] [--kb-focus:var(--cg-focus,var(--kb-ring))] [--kb-paper:var(--cg-paper,var(--kb-paper-default))] [--kb-ink:var(--cg-ink,#1e2a21)] [--kb-ink-muted:color-mix(in_oklab,var(--kb-ink)_72%,var(--kb-paper))] [--kb-tag-bg:color-mix(in_oklab,var(--kb-accent)_30%,var(--kb-paper))] [--kb-tag-fg:color-mix(in_oklab,var(--kb-accent)_22%,#0b2014)] data-[theme=dark]:[--kb-bg:var(--cg-card,#101814)] data-[theme=dark]:[--kb-fg:var(--cg-card-fg,var(--cg-fg,#e8efe6))] data-[theme=dark]:[--kb-muted:var(--cg-muted,#9fb0a2)] data-[theme=dark]:[--kb-border:var(--cg-border,#24332a)] data-[theme=dark]:[--kb-col:color-mix(in_oklab,var(--kb-bg)_94%,var(--kb-fg))] data-[theme=dark]:[--kb-paper-default:#f1ead8] data-[theme=dark]:[--kb-paper-edge:#d9cfb6] data-[theme=dark]:[--kb-ring:var(--kb-accent)] data-[theme=dark]:[--kb-shadow:0_1px_0_rgb(0_0_0/0.25),0_10px_18px_-12px_rgb(0_0_0/0.7)] data-[theme=light]:[--kb-bg:var(--cg-card,#f3f1e8)] data-[theme=light]:[--kb-fg:var(--cg-card-fg,var(--cg-fg,#1d2a22))] data-[theme=light]:[--kb-muted:var(--cg-muted,#566152)] data-[theme=light]:[--kb-border:var(--cg-border,#d7dccd)] data-[theme=light]:[--kb-col:color-mix(in_oklab,var(--kb-bg)_93%,#5b6b4f)] data-[theme=light]:[--kb-paper-default:#fffdf7] data-[theme=light]:[--kb-paper-edge:#ddd6c2] data-[theme=light]:[--kb-ring:var(--kb-strong)] data-[theme=light]:[--kb-shadow:0_1px_0_rgb(60_50_20/0.08),0_10px_18px_-14px_rgb(40_50_30/0.45)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(55%_160px_at_0%_0%,color-mix(in_oklab,var(--kb-accent)_18%,transparent),transparent_75%),radial-gradient(40%_140px_at_100%_100%,color-mix(in_oklab,var(--kb-accent)_10%,transparent),transparent_75%)] data-[decoration=none]:before:hidden forced-colors:before:hidden data-[dragging]:cursor-grabbing data-[dragging]:select-none",
  head: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mb-3.5",
  title: "m-0 min-w-0 [font:600_clamp(17px,2.4vw,20px)/1.25_var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] tracking-[-0.01em] [overflow-wrap:anywhere]",
  note: "py-1 px-[9px] border border-[color:var(--kb-border)] rounded-full text-[color:var(--kb-muted)] text-[11.5px] font-semibold tracking-[0.06em] leading-[1.2] uppercase",
  hint: "basis-full m-0 text-[color:var(--kb-muted)] text-[13px] leading-[1.45] [overflow-wrap:anywhere] data-[on]:text-[color:var(--kb-fg)] data-[on]:font-semibold data-[on]:before:content-[''] data-[on]:before:inline-block data-[on]:before:w-2 data-[on]:before:h-2 data-[on]:before:mr-2 data-[on]:before:rounded-full data-[on]:before:bg-[color:var(--kb-accent)] data-[on]:before:align-[0.05em]",
  board: "[contain:inline-size] flex items-start gap-3 min-w-0 pt-0.5 px-0.5 pb-2.5 overflow-x-auto [overscroll-behavior-x:contain] [scrollbar-width:thin]",
  col: "relative flex-[0_0_min(288px,86%)] flex flex-col box-border min-w-0 pt-2.5 px-1.5 pb-1.5 border border-[color:var(--kb-border)] rounded-[14px] bg-[color:var(--kb-col)]",
  colHead: "flex items-center justify-between gap-2.5 px-2 pt-0 pb-2",
  colTitle: "min-w-0 text-[14px] font-bold tracking-[0.01em] [overflow-wrap:anywhere]",
  count: "flex-none min-w-[26px] py-[3px] px-2 box-border rounded-full bg-[color-mix(in_oklab,var(--kb-fg)_9%,transparent)] text-[color:var(--kb-fg)] text-[12px] font-bold tabular-nums leading-[1.2] text-center forced-colors:border forced-colors:border-[CanvasText]",
  list: "grid content-start gap-2 max-h-[var(--kb-list-h)] m-0 p-[5px] overflow-y-auto list-none [scrollbar-width:thin]",
  item: "block min-w-0 data-[gone]:hidden",
  empty: "grid place-items-center min-h-[88px] mx-[5px] mt-0 mb-[5px] p-3 border-2 border-dashed border-[color:color-mix(in_oklab,var(--kb-muted)_55%,transparent)] rounded-[10px] text-[color:var(--kb-muted)] text-[13px] text-center",
  none: "flex-1 grid place-items-center min-h-[88px] m-0 p-3 border-2 border-dashed border-[color:color-mix(in_oklab,var(--kb-muted)_55%,transparent)] rounded-[10px] text-[color:var(--kb-muted)] text-[13px] text-center",
  card: "grid grid-cols-[22px_minmax(0,1fr)] items-start box-border w-full min-h-14 m-0 pt-3 pr-3 pb-3 pl-1 border border-[color:var(--kb-paper-edge)] rounded-[10px] bg-[color:var(--kb-paper)] bg-[image:linear-gradient(180deg,color-mix(in_oklab,var(--kb-paper)_92%,#fff)_0%,transparent_40%)] group-data-[decoration=none]/kb:bg-none [box-shadow:var(--kb-shadow)] text-[color:var(--kb-ink)] [font:inherit] text-left cursor-grab select-none [-webkit-touch-callout:none] [-webkit-tap-highlight-color:transparent] [transition:transform_.18s_ease,box-shadow_.18s_ease] motion-reduce:[transition:none] hover:[box-shadow:var(--kb-shadow),0_0_0_1px_color-mix(in_oklab,var(--kb-accent)_60%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--kb-focus)] data-[held]:border-[color:var(--kb-strong)] data-[held]:[box-shadow:inset_4px_0_0_var(--kb-strong),0_16px_26px_-14px_rgb(0_0_0/0.65)] data-[held]:[transform:rotate(-1.2deg)_translateY(-2px)] motion-reduce:data-[held]:[transform:none]! data-[ghost]:[box-shadow:0_24px_40px_-18px_rgb(0_0_0/0.7),0_0_0_2px_var(--kb-ring)] data-[ghost]:cursor-grabbing forced-colors:border-[ButtonText] forced-colors:data-[held]:border-[Highlight] forced-colors:data-[held]:border-2 forced-colors:data-[ghost]:border-[Highlight]",
  grip: "grid place-items-center self-stretch -my-3 py-3 px-0 text-[color:var(--kb-ink-muted)] fill-current touch-none cursor-grab",
  body: "grid gap-1 min-w-0",
  cardTitle: "text-[14.5px] font-semibold leading-[1.35] [overflow-wrap:anywhere]",
  cardNote: "text-[color:var(--kb-ink-muted)] text-[13px] leading-[1.4] [overflow-wrap:anywhere]",
  tag: "justify-self-start mt-0.5 py-0.5 px-2 rounded-full bg-[color:var(--kb-tag-bg)] text-[color:var(--kb-tag-fg)] text-[11.5px] font-bold tracking-[0.02em] leading-[1.4] [overflow-wrap:anywhere] forced-colors:border forced-colors:border-[CanvasText]",
  ph: "box-border border-2 border-dashed border-[color:var(--kb-ring)] rounded-[10px] bg-[color-mix(in_oklab,var(--kb-accent)_12%,transparent)] forced-colors:border-[Highlight]",
  ghost: "absolute top-0 left-0 z-20 pointer-events-none will-change-transform",
  sr: "sr-only",
};

/** Sample cards: replace them with your own. */
const SAMPLE_COLUMNS: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      { id: 's1', title: 'Write docs', note: 'Getting started guide', tag: 'Docs' },
      { id: 's2', title: 'Sketch the onboarding flow', tag: 'Design' },
      { id: 's3', title: 'Plan the roadmap review with the whole product team and collect notes from every squad first', tag: 'Planning' },
    ],
  },
  {
    id: 'doing',
    title: 'Doing',
    cards: [
      { id: 's4', title: 'Fix the login redirect', note: 'Sample bug', tag: 'Bug' },
      { id: 's5', title: 'Review pull request', tag: 'Code' },
    ],
  },
  { id: 'review', title: 'Review', cards: [] },
  { id: 'done', title: 'Done', cards: [{ id: 's6', title: 'Set up analytics', tag: 'Data' }] },
];

type Spot = { c: number; i: number };
type Held = { id: string; mode: 'key' | 'pointer' };
type Press = { id: string; pid: number; type: string; x0: number; y0: number; started: boolean; hold: number; offX: number; offY: number; el: HTMLElement; off: () => void };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function locate(cols: KanbanColumn[], id: string): Spot | null {
  for (let c = 0; c < cols.length; c++) {
    const i = cols[c]?.cards.findIndex((card) => card.id === id) ?? -1;
    if (i >= 0) return { c, i };
  }
  return null;
}

/** Returns new columns with the card at column c, index i (counted without the card itself). */
function moveCard(cols: KanbanColumn[], id: string, c: number, i: number): KanbanColumn[] {
  const at = locate(cols, id);
  const card = at ? cols[at.c]?.cards[at.i] : undefined;
  if (!at || !card || !cols[c]) return cols;
  return cols.map((col, k) => {
    const rest = col.cards.filter((x) => x.id !== id);
    if (k !== c) return k === at.c ? { ...col, cards: rest } : col;
    const idx = clamp(i, 0, rest.length);
    return { ...col, cards: [...rest.slice(0, idx), card, ...rest.slice(idx)] };
  });
}

const titleOf = (cols: KanbanColumn[], id: string) => {
  const at = locate(cols, id);
  return (at && cols[at.c]?.cards[at.i]?.title) || 'card';
};
const where = (cols: KanbanColumn[], id: string) => {
  const at = locate(cols, id);
  const col = at ? cols[at.c] : undefined;
  return at && col ? 'Column ' + col.title + ', position ' + (at.i + 1) + ' of ' + col.cards.length + '.' : '';
};

const Grip = () => (
  <svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true" focusable="false">
    {[3, 8, 13].map((y) => (
      <g key={y}>
        <circle cx="2.5" cy={y} r="1.4" />
        <circle cx="7.5" cy={y} r="1.4" />
      </g>
    ))}
  </svg>
);

export default function KanbanBoard({
  columns,
  defaultColumns,
  onChange,
  title,
  note,
  listHeight = 460,
  theme = 'dark',
  accent = '#93C79C',
  decoration = 'default',
  className = '',
}: KanbanBoardProps) {
  const uid = useId();
  const sample = columns === undefined && defaultColumns === undefined;
  const [inner, setInner] = useState<KanbanColumn[]>(() => defaultColumns ?? SAMPLE_COLUMNS);
  const base = columns ?? inner;
  const [draft, setDraft] = useState<KanbanColumn[] | null>(null);
  const [held, setHeld] = useState<Held | null>(null);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [ghost, setGhost] = useState<{ card: KanbanCard; w: number; h: number } | null>(null);
  const [msg, setMsg] = useState('');
  const view = draft ?? base;

  const rootRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const lists = useRef<(HTMLUListElement | null)[]>([]);
  const cards = useRef(new Map<string, HTMLButtonElement>());
  const latest = useRef({ base, draft, held, spot });
  const props = useRef({ controlled: columns !== undefined, onChange });
  const press = useRef<Press | null>(null);
  const pt = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const sayTimer = useRef(0);
  const blurTimer = useRef(0);
  const focusNext = useRef<{ id: string; scroll: boolean } | null>(null);
  const keyDown = useRef(false);
  const lastTouch = useRef(0);
  const suppress = useRef(false);

  useLayoutEffect(() => {
    latest.current = { base, draft, held, spot };
    props.current = { controlled: columns !== undefined, onChange };
    const f = focusNext.current;
    if (!f) return;
    focusNext.current = null;
    const el = cards.current.get(f.id);
    if (!el) return;
    if (document.activeElement !== el) el.focus({ preventScroll: true });
    if (f.scroll) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });

  const say = (text: string) => {
    window.clearTimeout(sayTimer.current);
    setMsg((prev) => (prev === text ? text + '\xA0' : text));
  };
  const commit = (next: KanbanColumn[]) => {
    if (!props.current.controlled) setInner(next);
    props.current.onChange?.(next);
  };
  const moved = (from: KanbanColumn[], to: KanbanColumn[], id: string) => {
    const a = locate(from, id);
    const b = locate(to, id);
    return !!a && !!b && (a.c !== b.c || a.i !== b.i);
  };

  /* ---------- Keyboard move mode ---------- */
  const pickUp = (id: string) => {
    setHeld({ id, mode: 'key' });
    setDraft(base);
    say("Picked up '" + titleOf(base, id) + "'. " + where(base, id));
  };
  const keyMove = (id: string, dc: number, di: number) => {
    const cur = latest.current.draft ?? latest.current.base;
    const at = locate(cur, id);
    if (!at) return;
    const c = at.c + dc;
    const col = cur[c];
    if (!col) {
      say("'" + titleOf(cur, id) + "' is already in the " + (dc < 0 ? 'first' : 'last') + ' column.');
      return;
    }
    const len = dc ? col.cards.length : col.cards.length - 1;
    const i = dc ? Math.min(at.i, len) : at.i + di;
    if (i < 0 || i > len) {
      say("'" + titleOf(cur, id) + "' is already at the " + (di < 0 ? 'top' : 'bottom') + ' of column ' + col.title + '.');
      return;
    }
    const next = moveCard(cur, id, c, i);
    setDraft(next);
    focusNext.current = { id, scroll: true };
    say("Moved '" + titleOf(next, id) + "'. " + where(next, id));
  };
  const drop = (id: string) => {
    const { base: from, draft: next } = latest.current;
    setHeld(null);
    setDraft(null);
    focusNext.current = { id, scroll: true };
    if (next && moved(from, next, id)) {
      commit(next);
      say("Dropped '" + titleOf(next, id) + "'. " + where(next, id));
    } else say("Dropped '" + titleOf(from, id) + "' where it was. " + where(from, id));
  };
  const cancel = (id: string, refocus: boolean) => {
    const from = latest.current.base;
    setHeld(null);
    setDraft(null);
    if (refocus) focusNext.current = { id, scroll: true };
    say("Move cancelled. '" + titleOf(from, id) + "' returned to " + where(from, id).replace(/^Column/, 'column'));
  };

  const focusAt = (c: number, i: number) => {
    const col = view[c];
    const card = col?.cards[clamp(i, 0, col.cards.length - 1)];
    const el = card && cards.current.get(card.id);
    if (!el) return false;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return true;
  };

  const onCardKeyDown = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const h = latest.current.held;
    if (h?.mode === 'pointer') return;
    const grab = e.key === ' ' || e.key === 'Enter';
    if (grab) keyDown.current = true;
    if (h && h.id === id) {
      const steps: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
      const step = steps[e.key];
      if (step) keyMove(id, step[0], step[1]);
      else if (grab) drop(id);
      else if (e.key === 'Escape') cancel(id, true);
      else return;
      e.preventDefault();
      return;
    }
    if (h) return;
    if (grab) {
      e.preventDefault();
      pickUp(id);
      return;
    }
    const at = locate(view, id);
    if (!at) return;
    let ok = false;
    if (e.key === 'ArrowDown') ok = focusAt(at.c, at.i + 1) || true;
    else if (e.key === 'ArrowUp') ok = (at.i > 0 && focusAt(at.c, at.i - 1)) || true;
    else if (e.key === 'Home') ok = focusAt(at.c, 0);
    else if (e.key === 'End') ok = focusAt(at.c, Infinity);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const d = e.key === 'ArrowLeft' ? -1 : 1;
      for (let c = at.c + d; c >= 0 && c < view.length; c += d) if (focusAt(c, at.i)) break;
      ok = true;
    }
    if (ok) e.preventDefault();
  };
  const onCardKeyUp = () => {
    window.setTimeout(() => {
      keyDown.current = false;
    }, 0);
  };
  const onCardClick = (e: ReactMouseEvent<HTMLButtonElement>, id: string) => {
    // Keys are handled on keydown; clicks after a drag or a touch tap do nothing.
    if (keyDown.current || suppress.current || e.timeStamp - lastTouch.current < 900) return;
    const h = latest.current.held;
    if (!h) pickUp(id);
    else if (h.mode === 'key' && h.id === id) drop(id);
  };
  const onCardBlur = () => {
    if (latest.current.held?.mode !== 'key') return;
    window.clearTimeout(blurTimer.current);
    blurTimer.current = window.setTimeout(() => {
      const h = latest.current.held;
      if (h?.mode === 'key' && document.activeElement !== cards.current.get(h.id)) cancel(h.id, false);
    }, 0);
  };

  /* ---------- Pointer drag (mouse, touch, pen) ---------- */
  const placeGhost = () => {
    const p = press.current;
    const g = ghostRef.current;
    const root = rootRef.current;
    if (!p || !g || !root) return;
    const r = root.getBoundingClientRect();
    const x = clamp(pt.current.x - p.offX - r.left, 0, Math.max(0, r.width - g.offsetWidth));
    const y = clamp(pt.current.y - p.offY - r.top, 0, Math.max(0, r.height - g.offsetHeight));
    g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(-2deg)';
  };

  const findSpot = () => {
    const p = press.current;
    const root = rootRef.current;
    if (!p || !root) return;
    const hit = document.elementFromPoint(pt.current.x, pt.current.y);
    const colEl = hit?.closest('[data-kb-col]');
    if (!colEl || !root.contains(colEl)) return;
    const c = Number(colEl.getAttribute('data-kb-col'));
    const list = lists.current[c];
    let i = 0;
    list?.querySelectorAll('[data-kb-item]').forEach((li) => {
      const r = li.getBoundingClientRect();
      if (pt.current.y > r.top + r.height / 2) i++;
    });
    const s = latest.current.spot;
    if (s && s.c === c && s.i === i) return;
    latest.current.spot = { c, i };
    setSpot({ c, i });
    const preview = moveCard(latest.current.base, p.id, c, i);
    window.clearTimeout(sayTimer.current);
    sayTimer.current = window.setTimeout(() => say("'" + titleOf(preview, p.id) + "'. " + where(preview, p.id)), 500);
  };

  const tick = () => {
    const p = press.current;
    if (!p?.started) return;
    const { x, y } = pt.current;
    let scrolled = false;
    const board = boardRef.current;
    if (board) {
      const r = board.getBoundingClientRect();
      const edge = Math.min(56, r.width / 4);
      const f = x < r.left + edge ? -clamp((r.left + edge - x) / edge, 0, 1) : x > r.right - edge ? clamp((x - r.right + edge) / edge, 0, 1) : 0;
      if (f) {
        const before = board.scrollLeft;
        board.scrollLeft += f * 16;
        scrolled = board.scrollLeft !== before;
      }
    }
    const s = latest.current.spot;
    const list = s ? lists.current[s.c] : null;
    if (list && list.scrollHeight > list.clientHeight) {
      const r = list.getBoundingClientRect();
      const edge = Math.min(48, r.height / 4);
      if (x >= r.left && x <= r.right) {
        const f = y < r.top + edge ? -clamp((r.top + edge - y) / edge, 0, 1) : y > r.bottom - edge ? clamp((y - r.bottom + edge) / edge, 0, 1) : 0;
        if (f) {
          const before = list.scrollTop;
          list.scrollTop += f * 14;
          scrolled = scrolled || list.scrollTop !== before;
        }
      }
    }
    if (scrolled) findSpot();
    raf.current = requestAnimationFrame(tick);
  };

  const begin = () => {
    const p = press.current;
    const root = rootRef.current;
    if (!p || p.started || !root) return;
    const { base: cols } = latest.current;
    const at = locate(cols, p.id);
    const card = at ? cols[at.c]?.cards[at.i] : undefined;
    if (!at || !card) return;
    p.started = true;
    window.clearTimeout(p.hold);
    const r = p.el.getBoundingClientRect();
    p.offX = clamp(pt.current.x - r.left, 0, r.width);
    p.offY = clamp(pt.current.y - r.top, 0, r.height);
    try {
      root.setPointerCapture(p.pid);
    } catch {
      /* the pointer is already gone */
    }
    latest.current.spot = at;
    setSpot(at);
    setHeld({ id: p.id, mode: 'pointer' });
    setGhost({ card, w: r.width, h: r.height });
    say("Picked up '" + card.title + "'. " + where(cols, p.id));
    raf.current = requestAnimationFrame(tick);
  };

  const finish = (dropIt: boolean) => {
    const p = press.current;
    if (!p) return;
    p.off();
    press.current = null;
    if (!p.started) return;
    suppress.current = true;
    window.setTimeout(() => {
      suppress.current = false;
    }, 0);
    const { base: from, spot: s } = latest.current;
    setGhost(null);
    setHeld(null);
    setSpot(null);
    latest.current.spot = null;
    window.clearTimeout(sayTimer.current);
    const next = dropIt && s ? moveCard(from, p.id, s.c, s.i) : from;
    if (p.type === 'mouse') focusNext.current = { id: p.id, scroll: false };
    if (dropIt && moved(from, next, p.id)) {
      commit(next);
      say("Dropped '" + titleOf(next, p.id) + "'. " + where(next, p.id));
    } else if (dropIt) say("Dropped '" + titleOf(from, p.id) + "' where it was. " + where(from, p.id));
    else say("Move cancelled. '" + titleOf(from, p.id) + "' returned to " + where(from, p.id).replace(/^Column/, 'column'));
  };

  const onCardPointerDown = (e: ReactPointerEvent<HTMLButtonElement>, id: string) => {
    if (press.current || latest.current.held || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    keyDown.current = false;
    if (e.pointerType === 'touch') lastTouch.current = e.timeStamp;
    const handle = e.target instanceof Element && !!e.target.closest('[data-kb-handle]');
    const root = rootRef.current;
    const move = (ev: PointerEvent) => {
      const p = press.current;
      if (!p || ev.pointerId !== p.pid) return;
      pt.current = { x: ev.clientX, y: ev.clientY };
      if (!p.started) {
        const dist = Math.hypot(ev.clientX - p.x0, ev.clientY - p.y0);
        if (p.hold) {
          if (dist > 8) finish(false);
        } else if (dist > 4) begin();
        return;
      }
      placeGhost();
      findSpot();
    };
    const up = (ev: PointerEvent) => {
      if (press.current && ev.pointerId === press.current.pid) finish(true);
    };
    const cancelled = (ev: PointerEvent) => {
      if (press.current && ev.pointerId === press.current.pid) finish(false);
    };
    const esc = (ev: globalThis.KeyboardEvent) => {
      if (ev.key === 'Escape' && press.current?.started) {
        ev.preventDefault();
        finish(false);
      }
    };
    const p: Press = {
      id,
      pid: e.pointerId,
      type: e.pointerType,
      x0: e.clientX,
      y0: e.clientY,
      started: false,
      hold: 0,
      offX: 0,
      offY: 0,
      el: e.currentTarget,
      off: () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', cancelled);
        window.removeEventListener('keydown', esc);
        window.clearTimeout(p.hold);
        cancelAnimationFrame(raf.current);
        if (root?.hasPointerCapture(p.pid)) root.releasePointerCapture(p.pid);
      },
    };
    // Touch: hold the card still for a moment (or use the grip) so a swipe still scrolls the page.
    if (e.pointerType === 'touch' && !handle) p.hold = window.setTimeout(begin, 280);
    press.current = p;
    pt.current = { x: e.clientX, y: e.clientY };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancelled);
    window.addEventListener('keydown', esc);
  };

  useLayoutEffect(() => {
    if (ghost) placeGhost();
  });

  // While a drag is on, a finger must not scroll the page.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stop = (e: TouchEvent) => {
      if (press.current?.started) e.preventDefault();
    };
    root.addEventListener('touchmove', stop, { passive: false });
    return () => {
      root.removeEventListener('touchmove', stop);
      press.current?.off();
      press.current = null;
      window.clearTimeout(sayTimer.current);
      window.clearTimeout(blurTimer.current);
    };
  }, []);

  const pointerHeld = held?.mode === 'pointer' ? held.id : '';
  const counted = pointerHeld && spot ? moveCard(base, pointerHeld, spot.c, spot.i) : view;
  const keyHeld = held?.mode === 'key' ? held.id : '';
  const boardTitle = title ?? (sample ? 'Sprint board' : 'Board');
  const noteText = note ?? (sample ? 'Sample cards' : '');
  const vars = { '--kb-accent-prop': accent, '--kb-list-h': Math.max(160, listHeight) + 'px' } as CSSProperties;
  const placeholder = <li key="__ph" className={C.ph} aria-hidden="true" style={{ height: ghost ? ghost.h : 64 }} />;

  return (
    <div ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-dragging={pointerHeld ? '' : undefined} style={vars}>
      <div className={C.head}>
        <p className={C.title} id={uid + '-title'}>
          {boardTitle}
        </p>
        {noteText && <span className={C.note}>{noteText}</span>}
        <p className={C.hint} aria-hidden="true" data-on={keyHeld ? '' : undefined}>
          {keyHeld
            ? "Moving '" + titleOf(view, keyHeld) + "' · arrows move · Enter drops · Esc cancels"
            : 'Drag a card, or focus it and press Space to move it with the arrow keys.'}
        </p>
      </div>
      <div ref={boardRef} className={C.board} role="group" aria-labelledby={uid + '-title'}>
        {view.map((col, c) => {
          const here = pointerHeld && spot?.c === c ? spot.i : -1;
          const items: ReactNode[] = [];
          let k = 0;
          for (const card of col.cards) {
            const dragged = card.id === pointerHeld;
            if (!dragged && k === here) items.push(placeholder);
            items.push(
              <li key={card.id} className={C.item} data-kb-item={dragged ? undefined : ''} data-gone={dragged ? '' : undefined}>
                <button
                  ref={(el) => {
                    if (el) cards.current.set(card.id, el);
                    else cards.current.delete(card.id);
                  }}
                  type="button"
                  className={C.card}
                  aria-roledescription="movable card"
                  aria-describedby={uid + '-help'}
                  data-held={keyHeld === card.id ? '' : undefined}
                  onKeyDown={(e) => onCardKeyDown(e, card.id)}
                  onKeyUp={onCardKeyUp}
                  onClick={(e) => onCardClick(e, card.id)}
                  onBlur={onCardBlur}
                  onPointerDown={(e) => onCardPointerDown(e, card.id)}
                  onContextMenu={(e) => {
                    if (press.current) e.preventDefault();
                  }}
                >
                  <span className={C.grip} data-kb-handle="">
                    <Grip />
                  </span>
                  <span className={C.body}>
                    <span className={C.cardTitle}>{card.title}</span>
                    {card.note && <span className={C.cardNote}>{card.note}</span>}
                    {card.tag && <span className={C.tag}>{card.tag}</span>}
                  </span>
                </button>
              </li>,
            );
            if (!dragged) k++;
          }
          if (here >= 0 && here >= k) items.push(placeholder);
          const count = counted[c]?.cards.length ?? 0;
          return (
            <section key={col.id} className={C.col} data-kb-col={c} aria-labelledby={uid + '-c' + c + ' ' + uid + '-n' + c}>
              <div className={C.colHead}>
                <span className={C.colTitle} id={uid + '-c' + c}>
                  {col.title}
                </span>
                <span className={C.count} id={uid + '-n' + c}>
                  {count}
                  <span className={C.sr}>{count === 1 ? ' card' : ' cards'}</span>
                </span>
              </div>
              <ul
                ref={(el) => {
                  lists.current[c] = el;
                }}
                className={C.list}
              >
                {items}
              </ul>
              {k === 0 && here < 0 && (
                <p className={C.empty} aria-hidden="true">
                  Drop cards here
                </p>
              )}
            </section>
          );
        })}
        {view.length === 0 && <p className={C.none}>No columns yet.</p>}
      </div>
      {ghost && (
        <div ref={ghostRef} className={C.ghost} aria-hidden="true" style={{ width: ghost.w }}>
          <span className={C.card} data-ghost="">
            <span className={C.grip}>
              <Grip />
            </span>
            <span className={C.body}>
              <span className={C.cardTitle}>{ghost.card.title}</span>
              {ghost.card.note && <span className={C.cardNote}>{ghost.card.note}</span>}
              {ghost.card.tag && <span className={C.tag}>{ghost.card.tag}</span>}
            </span>
          </span>
        </div>
      )}
      <p id={uid + '-help'} className={C.sr}>
        Press Space or Enter to pick up the card. Then use the arrow keys to move it, Space or Enter to drop it, or Escape to cancel.
      </p>
      <div className={C.sr} role="status" aria-live="polite" aria-atomic="true">
        {msg}
      </div>
    </div>
  );
}
`;export{e as default};