var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import './KanbanBoard.css';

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
  radius?: number;
  showNotes?: boolean;
  showTags?: boolean;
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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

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
  radius = 16,
  showNotes = true,
  showTags = true,
  columns,
  defaultColumns,
  onChange,
  title,
  note,
  listHeight = 460,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id: anchor,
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
  const vars = { '--kb-radius': Math.max(0, radius) + 'px', '--kb-accent-prop': accent, '--kb-list-h': Math.max(160, listHeight) + 'px' } as CSSProperties;
  const placeholder = <li key="__ph" className="cg-kanban__ph" aria-hidden="true" style={{ height: ghost ? ghost.h : 64 }} />;

  return (
    <div data-m="pane" id={anchor} data-mech="kanban-board" ref={rootRef} className={'cg-kanban ' + className} data-theme={theme} data-decoration={decoration} data-dragging={pointerHeld ? '' : undefined} style={vars}>
      <div className="cg-kanban__head">
        <p className="cg-kanban__title" id={uid + '-title'}>
          {boardTitle}
        </p>
        {noteText && <span data-m="tag" className="cg-kanban__note">{noteText}</span>}
        <p className="cg-kanban__hint" aria-hidden="true" data-on={keyHeld ? '' : undefined}>
          {keyHeld
            ? "Moving '" + titleOf(view, keyHeld) + "' · arrows move · Enter drops · Esc cancels"
            : 'Drag a card, or focus it and press Space to move it with the arrow keys.'}
        </p>
      </div>
      <div ref={boardRef} className="cg-kanban__board" role="group" aria-labelledby={uid + '-title'}>
        {view.map((col, c) => {
          const here = pointerHeld && spot?.c === c ? spot.i : -1;
          const items: ReactNode[] = [];
          let k = 0;
          for (const card of col.cards) {
            const dragged = card.id === pointerHeld;
            if (!dragged && k === here) items.push(placeholder);
            items.push(
              <li key={card.id} className="cg-kanban__item" data-kb-item={dragged ? undefined : ''} data-gone={dragged ? '' : undefined}>
                <button data-m="slab"
                  ref={(el) => {
                    if (el) cards.current.set(card.id, el);
                    else cards.current.delete(card.id);
                  }}
                  type="button"
                  className="cg-kanban__card"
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
                  <span className="cg-kanban__grip" data-kb-handle="">
                    <Grip />
                  </span>
                  <span className="cg-kanban__body">
                    <span className="cg-kanban__card-title">{card.title}</span>
                    {showNotes && card.note && <span className="cg-kanban__card-note">{card.note}</span>}
                    {showTags && card.tag && <span data-m="cap" className="cg-kanban__tag">{card.tag}</span>}
                  </span>
                </button>
              </li>,
            );
            if (!dragged) k++;
          }
          if (here >= 0 && here >= k) items.push(placeholder);
          const count = counted[c]?.cards.length ?? 0;
          return (
            <section data-m="well" key={col.id} className="cg-kanban__col" data-kb-col={c} aria-labelledby={uid + '-c' + c + ' ' + uid + '-n' + c}>
              <div className="cg-kanban__col-head">
                <span className="cg-kanban__col-title" id={uid + '-c' + c}>
                  {col.title}
                </span>
                <span className="cg-kanban__count" id={uid + '-n' + c}>
                  {count}
                  <span className="cg-kanban__sr">{count === 1 ? ' card' : ' cards'}</span>
                </span>
              </div>
              <ul
                ref={(el) => {
                  lists.current[c] = el;
                }}
                className="cg-kanban__list"
              >
                {items}
              </ul>
              {k === 0 && here < 0 && (
                <p className="cg-kanban__empty" aria-hidden="true">
                  Drop cards here
                </p>
              )}
            </section>
          );
        })}
        {view.length === 0 && <p className="cg-kanban__none">No columns yet.</p>}
      </div>
      {ghost && (
        <div ref={ghostRef} className="cg-kanban__ghost" aria-hidden="true" style={{ width: ghost.w }}>
          <span data-m="slab" className="cg-kanban__card" data-ghost="">
            <span className="cg-kanban__grip">
              <Grip />
            </span>
            <span className="cg-kanban__body">
              <span className="cg-kanban__card-title">{ghost.card.title}</span>
              {showNotes && ghost.card.note && <span className="cg-kanban__card-note">{ghost.card.note}</span>}
              {showTags && ghost.card.tag && <span data-m="cap" className="cg-kanban__tag">{ghost.card.tag}</span>}
            </span>
          </span>
        </div>
      )}
      <p id={uid + '-help'} className="cg-kanban__sr">
        Press Space or Enter to pick up the card. Then use the arrow keys to move it, Space or Enter to drop it, or Escape to cancel.
      </p>
      <div className="cg-kanban__sr" role="status" aria-live="polite" aria-atomic="true">
        {msg}
      </div>
    </div>
  );
}
`;export{e as default};