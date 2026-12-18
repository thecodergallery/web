var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';\r
import './KanbanBoard.css';\r
\r
export interface KanbanCard {\r
  /** Unique id, kept when the card moves. */\r
  id: string;\r
  title: string;\r
  /** Second line under the title. */\r
  note?: string;\r
  /** Small label, e.g. 'Design'. */\r
  tag?: string;\r
}\r
\r
export interface KanbanColumn {\r
  /** Unique id. */\r
  id: string;\r
  title: string;\r
  cards: KanbanCard[];\r
}\r
\r
/**\r
 * KanbanBoard — columns of paper cards you can move between and within columns:\r
 * drag with a mouse, pen or finger (touch: hold the card or drag its grip), or\r
 * focus a card, press Space to pick it up, move it with the arrow keys and press\r
 * Space again to drop it. Every step is announced to screen readers.\r
 */\r
export interface KanbanBoardProps {\r
  /** Controlled columns. Use with onChange. */\r
  columns?: KanbanColumn[];\r
  /** Starting columns when uncontrolled. Defaults to sample cards. */\r
  defaultColumns?: KanbanColumn[];\r
  /** Called with the new columns after a card is dropped somewhere new. */\r
  onChange?: (columns: KanbanColumn[]) => void;\r
  /** Name of the board. */\r
  title?: string;\r
  /** Small note next to the title, e.g. 'Sample cards'. */\r
  note?: string;\r
  /** Maximum height of a column's card list in px; more cards scroll inside it. */\r
  listHeight?: number;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample cards: replace them with your own. */\r
const SAMPLE_COLUMNS: KanbanColumn[] = [\r
  {\r
    id: 'todo',\r
    title: 'To do',\r
    cards: [\r
      { id: 's1', title: 'Write docs', note: 'Getting started guide', tag: 'Docs' },\r
      { id: 's2', title: 'Sketch the onboarding flow', tag: 'Design' },\r
      { id: 's3', title: 'Plan the roadmap review with the whole product team and collect notes from every squad first', tag: 'Planning' },\r
    ],\r
  },\r
  {\r
    id: 'doing',\r
    title: 'Doing',\r
    cards: [\r
      { id: 's4', title: 'Fix the login redirect', note: 'Sample bug', tag: 'Bug' },\r
      { id: 's5', title: 'Review pull request', tag: 'Code' },\r
    ],\r
  },\r
  { id: 'review', title: 'Review', cards: [] },\r
  { id: 'done', title: 'Done', cards: [{ id: 's6', title: 'Set up analytics', tag: 'Data' }] },\r
];\r
\r
type Spot = { c: number; i: number };\r
type Held = { id: string; mode: 'key' | 'pointer' };\r
type Press = { id: string; pid: number; type: string; x0: number; y0: number; started: boolean; hold: number; offX: number; offY: number; el: HTMLElement; off: () => void };\r
\r
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
\r
function locate(cols: KanbanColumn[], id: string): Spot | null {\r
  for (let c = 0; c < cols.length; c++) {\r
    const i = cols[c]?.cards.findIndex((card) => card.id === id) ?? -1;\r
    if (i >= 0) return { c, i };\r
  }\r
  return null;\r
}\r
\r
/** Returns new columns with the card at column c, index i (counted without the card itself). */\r
function moveCard(cols: KanbanColumn[], id: string, c: number, i: number): KanbanColumn[] {\r
  const at = locate(cols, id);\r
  const card = at ? cols[at.c]?.cards[at.i] : undefined;\r
  if (!at || !card || !cols[c]) return cols;\r
  return cols.map((col, k) => {\r
    const rest = col.cards.filter((x) => x.id !== id);\r
    if (k !== c) return k === at.c ? { ...col, cards: rest } : col;\r
    const idx = clamp(i, 0, rest.length);\r
    return { ...col, cards: [...rest.slice(0, idx), card, ...rest.slice(idx)] };\r
  });\r
}\r
\r
const titleOf = (cols: KanbanColumn[], id: string) => {\r
  const at = locate(cols, id);\r
  return (at && cols[at.c]?.cards[at.i]?.title) || 'card';\r
};\r
const where = (cols: KanbanColumn[], id: string) => {\r
  const at = locate(cols, id);\r
  const col = at ? cols[at.c] : undefined;\r
  return at && col ? 'Column ' + col.title + ', position ' + (at.i + 1) + ' of ' + col.cards.length + '.' : '';\r
};\r
\r
const Grip = () => (\r
  <svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true" focusable="false">\r
    {[3, 8, 13].map((y) => (\r
      <g key={y}>\r
        <circle cx="2.5" cy={y} r="1.4" />\r
        <circle cx="7.5" cy={y} r="1.4" />\r
      </g>\r
    ))}\r
  </svg>\r
);\r
\r
export default function KanbanBoard({\r
  columns,\r
  defaultColumns,\r
  onChange,\r
  title,\r
  note,\r
  listHeight = 460,\r
  theme = 'dark',\r
  accent = '#93C79C',\r
  decoration = 'default',\r
  className = '',\r
}: KanbanBoardProps) {\r
  const uid = useId();\r
  const sample = columns === undefined && defaultColumns === undefined;\r
  const [inner, setInner] = useState<KanbanColumn[]>(() => defaultColumns ?? SAMPLE_COLUMNS);\r
  const base = columns ?? inner;\r
  const [draft, setDraft] = useState<KanbanColumn[] | null>(null);\r
  const [held, setHeld] = useState<Held | null>(null);\r
  const [spot, setSpot] = useState<Spot | null>(null);\r
  const [ghost, setGhost] = useState<{ card: KanbanCard; w: number; h: number } | null>(null);\r
  const [msg, setMsg] = useState('');\r
  const view = draft ?? base;\r
\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const boardRef = useRef<HTMLDivElement>(null);\r
  const ghostRef = useRef<HTMLDivElement>(null);\r
  const lists = useRef<(HTMLUListElement | null)[]>([]);\r
  const cards = useRef(new Map<string, HTMLButtonElement>());\r
  const latest = useRef({ base, draft, held, spot });\r
  const props = useRef({ controlled: columns !== undefined, onChange });\r
  const press = useRef<Press | null>(null);\r
  const pt = useRef({ x: 0, y: 0 });\r
  const raf = useRef(0);\r
  const sayTimer = useRef(0);\r
  const blurTimer = useRef(0);\r
  const focusNext = useRef<{ id: string; scroll: boolean } | null>(null);\r
  const keyDown = useRef(false);\r
  const lastTouch = useRef(0);\r
  const suppress = useRef(false);\r
\r
  useLayoutEffect(() => {\r
    latest.current = { base, draft, held, spot };\r
    props.current = { controlled: columns !== undefined, onChange };\r
    const f = focusNext.current;\r
    if (!f) return;\r
    focusNext.current = null;\r
    const el = cards.current.get(f.id);\r
    if (!el) return;\r
    if (document.activeElement !== el) el.focus({ preventScroll: true });\r
    if (f.scroll) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });\r
  });\r
\r
  const say = (text: string) => {\r
    window.clearTimeout(sayTimer.current);\r
    setMsg((prev) => (prev === text ? text + '\xA0' : text));\r
  };\r
  const commit = (next: KanbanColumn[]) => {\r
    if (!props.current.controlled) setInner(next);\r
    props.current.onChange?.(next);\r
  };\r
  const moved = (from: KanbanColumn[], to: KanbanColumn[], id: string) => {\r
    const a = locate(from, id);\r
    const b = locate(to, id);\r
    return !!a && !!b && (a.c !== b.c || a.i !== b.i);\r
  };\r
\r
  /* ---------- Keyboard move mode ---------- */\r
  const pickUp = (id: string) => {\r
    setHeld({ id, mode: 'key' });\r
    setDraft(base);\r
    say("Picked up '" + titleOf(base, id) + "'. " + where(base, id));\r
  };\r
  const keyMove = (id: string, dc: number, di: number) => {\r
    const cur = latest.current.draft ?? latest.current.base;\r
    const at = locate(cur, id);\r
    if (!at) return;\r
    const c = at.c + dc;\r
    const col = cur[c];\r
    if (!col) {\r
      say("'" + titleOf(cur, id) + "' is already in the " + (dc < 0 ? 'first' : 'last') + ' column.');\r
      return;\r
    }\r
    const len = dc ? col.cards.length : col.cards.length - 1;\r
    const i = dc ? Math.min(at.i, len) : at.i + di;\r
    if (i < 0 || i > len) {\r
      say("'" + titleOf(cur, id) + "' is already at the " + (di < 0 ? 'top' : 'bottom') + ' of column ' + col.title + '.');\r
      return;\r
    }\r
    const next = moveCard(cur, id, c, i);\r
    setDraft(next);\r
    focusNext.current = { id, scroll: true };\r
    say("Moved '" + titleOf(next, id) + "'. " + where(next, id));\r
  };\r
  const drop = (id: string) => {\r
    const { base: from, draft: next } = latest.current;\r
    setHeld(null);\r
    setDraft(null);\r
    focusNext.current = { id, scroll: true };\r
    if (next && moved(from, next, id)) {\r
      commit(next);\r
      say("Dropped '" + titleOf(next, id) + "'. " + where(next, id));\r
    } else say("Dropped '" + titleOf(from, id) + "' where it was. " + where(from, id));\r
  };\r
  const cancel = (id: string, refocus: boolean) => {\r
    const from = latest.current.base;\r
    setHeld(null);\r
    setDraft(null);\r
    if (refocus) focusNext.current = { id, scroll: true };\r
    say("Move cancelled. '" + titleOf(from, id) + "' returned to " + where(from, id).replace(/^Column/, 'column'));\r
  };\r
\r
  const focusAt = (c: number, i: number) => {\r
    const col = view[c];\r
    const card = col?.cards[clamp(i, 0, col.cards.length - 1)];\r
    const el = card && cards.current.get(card.id);\r
    if (!el) return false;\r
    el.focus({ preventScroll: true });\r
    el.scrollIntoView({ block: 'nearest', inline: 'nearest' });\r
    return true;\r
  };\r
\r
  const onCardKeyDown = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {\r
    const h = latest.current.held;\r
    if (h?.mode === 'pointer') return;\r
    const grab = e.key === ' ' || e.key === 'Enter';\r
    if (grab) keyDown.current = true;\r
    if (h && h.id === id) {\r
      const steps: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };\r
      const step = steps[e.key];\r
      if (step) keyMove(id, step[0], step[1]);\r
      else if (grab) drop(id);\r
      else if (e.key === 'Escape') cancel(id, true);\r
      else return;\r
      e.preventDefault();\r
      return;\r
    }\r
    if (h) return;\r
    if (grab) {\r
      e.preventDefault();\r
      pickUp(id);\r
      return;\r
    }\r
    const at = locate(view, id);\r
    if (!at) return;\r
    let ok = false;\r
    if (e.key === 'ArrowDown') ok = focusAt(at.c, at.i + 1) || true;\r
    else if (e.key === 'ArrowUp') ok = (at.i > 0 && focusAt(at.c, at.i - 1)) || true;\r
    else if (e.key === 'Home') ok = focusAt(at.c, 0);\r
    else if (e.key === 'End') ok = focusAt(at.c, Infinity);\r
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {\r
      const d = e.key === 'ArrowLeft' ? -1 : 1;\r
      for (let c = at.c + d; c >= 0 && c < view.length; c += d) if (focusAt(c, at.i)) break;\r
      ok = true;\r
    }\r
    if (ok) e.preventDefault();\r
  };\r
  const onCardKeyUp = () => {\r
    window.setTimeout(() => {\r
      keyDown.current = false;\r
    }, 0);\r
  };\r
  const onCardClick = (e: ReactMouseEvent<HTMLButtonElement>, id: string) => {\r
    // Keys are handled on keydown; clicks after a drag or a touch tap do nothing.\r
    if (keyDown.current || suppress.current || e.timeStamp - lastTouch.current < 900) return;\r
    const h = latest.current.held;\r
    if (!h) pickUp(id);\r
    else if (h.mode === 'key' && h.id === id) drop(id);\r
  };\r
  const onCardBlur = () => {\r
    if (latest.current.held?.mode !== 'key') return;\r
    window.clearTimeout(blurTimer.current);\r
    blurTimer.current = window.setTimeout(() => {\r
      const h = latest.current.held;\r
      if (h?.mode === 'key' && document.activeElement !== cards.current.get(h.id)) cancel(h.id, false);\r
    }, 0);\r
  };\r
\r
  /* ---------- Pointer drag (mouse, touch, pen) ---------- */\r
  const placeGhost = () => {\r
    const p = press.current;\r
    const g = ghostRef.current;\r
    const root = rootRef.current;\r
    if (!p || !g || !root) return;\r
    const r = root.getBoundingClientRect();\r
    const x = clamp(pt.current.x - p.offX - r.left, 0, Math.max(0, r.width - g.offsetWidth));\r
    const y = clamp(pt.current.y - p.offY - r.top, 0, Math.max(0, r.height - g.offsetHeight));\r
    g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(-2deg)';\r
  };\r
\r
  const findSpot = () => {\r
    const p = press.current;\r
    const root = rootRef.current;\r
    if (!p || !root) return;\r
    const hit = document.elementFromPoint(pt.current.x, pt.current.y);\r
    const colEl = hit?.closest('[data-kb-col]');\r
    if (!colEl || !root.contains(colEl)) return;\r
    const c = Number(colEl.getAttribute('data-kb-col'));\r
    const list = lists.current[c];\r
    let i = 0;\r
    list?.querySelectorAll('[data-kb-item]').forEach((li) => {\r
      const r = li.getBoundingClientRect();\r
      if (pt.current.y > r.top + r.height / 2) i++;\r
    });\r
    const s = latest.current.spot;\r
    if (s && s.c === c && s.i === i) return;\r
    latest.current.spot = { c, i };\r
    setSpot({ c, i });\r
    const preview = moveCard(latest.current.base, p.id, c, i);\r
    window.clearTimeout(sayTimer.current);\r
    sayTimer.current = window.setTimeout(() => say("'" + titleOf(preview, p.id) + "'. " + where(preview, p.id)), 500);\r
  };\r
\r
  const tick = () => {\r
    const p = press.current;\r
    if (!p?.started) return;\r
    const { x, y } = pt.current;\r
    let scrolled = false;\r
    const board = boardRef.current;\r
    if (board) {\r
      const r = board.getBoundingClientRect();\r
      const edge = Math.min(56, r.width / 4);\r
      const f = x < r.left + edge ? -clamp((r.left + edge - x) / edge, 0, 1) : x > r.right - edge ? clamp((x - r.right + edge) / edge, 0, 1) : 0;\r
      if (f) {\r
        const before = board.scrollLeft;\r
        board.scrollLeft += f * 16;\r
        scrolled = board.scrollLeft !== before;\r
      }\r
    }\r
    const s = latest.current.spot;\r
    const list = s ? lists.current[s.c] : null;\r
    if (list && list.scrollHeight > list.clientHeight) {\r
      const r = list.getBoundingClientRect();\r
      const edge = Math.min(48, r.height / 4);\r
      if (x >= r.left && x <= r.right) {\r
        const f = y < r.top + edge ? -clamp((r.top + edge - y) / edge, 0, 1) : y > r.bottom - edge ? clamp((y - r.bottom + edge) / edge, 0, 1) : 0;\r
        if (f) {\r
          const before = list.scrollTop;\r
          list.scrollTop += f * 14;\r
          scrolled = scrolled || list.scrollTop !== before;\r
        }\r
      }\r
    }\r
    if (scrolled) findSpot();\r
    raf.current = requestAnimationFrame(tick);\r
  };\r
\r
  const begin = () => {\r
    const p = press.current;\r
    const root = rootRef.current;\r
    if (!p || p.started || !root) return;\r
    const { base: cols } = latest.current;\r
    const at = locate(cols, p.id);\r
    const card = at ? cols[at.c]?.cards[at.i] : undefined;\r
    if (!at || !card) return;\r
    p.started = true;\r
    window.clearTimeout(p.hold);\r
    const r = p.el.getBoundingClientRect();\r
    p.offX = clamp(pt.current.x - r.left, 0, r.width);\r
    p.offY = clamp(pt.current.y - r.top, 0, r.height);\r
    try {\r
      root.setPointerCapture(p.pid);\r
    } catch {\r
      /* the pointer is already gone */\r
    }\r
    latest.current.spot = at;\r
    setSpot(at);\r
    setHeld({ id: p.id, mode: 'pointer' });\r
    setGhost({ card, w: r.width, h: r.height });\r
    say("Picked up '" + card.title + "'. " + where(cols, p.id));\r
    raf.current = requestAnimationFrame(tick);\r
  };\r
\r
  const finish = (dropIt: boolean) => {\r
    const p = press.current;\r
    if (!p) return;\r
    p.off();\r
    press.current = null;\r
    if (!p.started) return;\r
    suppress.current = true;\r
    window.setTimeout(() => {\r
      suppress.current = false;\r
    }, 0);\r
    const { base: from, spot: s } = latest.current;\r
    setGhost(null);\r
    setHeld(null);\r
    setSpot(null);\r
    latest.current.spot = null;\r
    window.clearTimeout(sayTimer.current);\r
    const next = dropIt && s ? moveCard(from, p.id, s.c, s.i) : from;\r
    if (p.type === 'mouse') focusNext.current = { id: p.id, scroll: false };\r
    if (dropIt && moved(from, next, p.id)) {\r
      commit(next);\r
      say("Dropped '" + titleOf(next, p.id) + "'. " + where(next, p.id));\r
    } else if (dropIt) say("Dropped '" + titleOf(from, p.id) + "' where it was. " + where(from, p.id));\r
    else say("Move cancelled. '" + titleOf(from, p.id) + "' returned to " + where(from, p.id).replace(/^Column/, 'column'));\r
  };\r
\r
  const onCardPointerDown = (e: ReactPointerEvent<HTMLButtonElement>, id: string) => {\r
    if (press.current || latest.current.held || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;\r
    keyDown.current = false;\r
    if (e.pointerType === 'touch') lastTouch.current = e.timeStamp;\r
    const handle = e.target instanceof Element && !!e.target.closest('[data-kb-handle]');\r
    const root = rootRef.current;\r
    const move = (ev: PointerEvent) => {\r
      const p = press.current;\r
      if (!p || ev.pointerId !== p.pid) return;\r
      pt.current = { x: ev.clientX, y: ev.clientY };\r
      if (!p.started) {\r
        const dist = Math.hypot(ev.clientX - p.x0, ev.clientY - p.y0);\r
        if (p.hold) {\r
          if (dist > 8) finish(false);\r
        } else if (dist > 4) begin();\r
        return;\r
      }\r
      placeGhost();\r
      findSpot();\r
    };\r
    const up = (ev: PointerEvent) => {\r
      if (press.current && ev.pointerId === press.current.pid) finish(true);\r
    };\r
    const cancelled = (ev: PointerEvent) => {\r
      if (press.current && ev.pointerId === press.current.pid) finish(false);\r
    };\r
    const esc = (ev: globalThis.KeyboardEvent) => {\r
      if (ev.key === 'Escape' && press.current?.started) {\r
        ev.preventDefault();\r
        finish(false);\r
      }\r
    };\r
    const p: Press = {\r
      id,\r
      pid: e.pointerId,\r
      type: e.pointerType,\r
      x0: e.clientX,\r
      y0: e.clientY,\r
      started: false,\r
      hold: 0,\r
      offX: 0,\r
      offY: 0,\r
      el: e.currentTarget,\r
      off: () => {\r
        window.removeEventListener('pointermove', move);\r
        window.removeEventListener('pointerup', up);\r
        window.removeEventListener('pointercancel', cancelled);\r
        window.removeEventListener('keydown', esc);\r
        window.clearTimeout(p.hold);\r
        cancelAnimationFrame(raf.current);\r
        if (root?.hasPointerCapture(p.pid)) root.releasePointerCapture(p.pid);\r
      },\r
    };\r
    // Touch: hold the card still for a moment (or use the grip) so a swipe still scrolls the page.\r
    if (e.pointerType === 'touch' && !handle) p.hold = window.setTimeout(begin, 280);\r
    press.current = p;\r
    pt.current = { x: e.clientX, y: e.clientY };\r
    window.addEventListener('pointermove', move);\r
    window.addEventListener('pointerup', up);\r
    window.addEventListener('pointercancel', cancelled);\r
    window.addEventListener('keydown', esc);\r
  };\r
\r
  useLayoutEffect(() => {\r
    if (ghost) placeGhost();\r
  });\r
\r
  // While a drag is on, a finger must not scroll the page.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    if (!root) return;\r
    const stop = (e: TouchEvent) => {\r
      if (press.current?.started) e.preventDefault();\r
    };\r
    root.addEventListener('touchmove', stop, { passive: false });\r
    return () => {\r
      root.removeEventListener('touchmove', stop);\r
      press.current?.off();\r
      press.current = null;\r
      window.clearTimeout(sayTimer.current);\r
      window.clearTimeout(blurTimer.current);\r
    };\r
  }, []);\r
\r
  const pointerHeld = held?.mode === 'pointer' ? held.id : '';\r
  const counted = pointerHeld && spot ? moveCard(base, pointerHeld, spot.c, spot.i) : view;\r
  const keyHeld = held?.mode === 'key' ? held.id : '';\r
  const boardTitle = title ?? (sample ? 'Sprint board' : 'Board');\r
  const noteText = note ?? (sample ? 'Sample cards' : '');\r
  const vars = { '--kb-accent-prop': accent, '--kb-list-h': Math.max(160, listHeight) + 'px' } as CSSProperties;\r
  const placeholder = <li key="__ph" className="cg-kanban__ph" aria-hidden="true" style={{ height: ghost ? ghost.h : 64 }} />;\r
\r
  return (\r
    <div ref={rootRef} className={'cg-kanban ' + className} data-theme={theme} data-decoration={decoration} data-dragging={pointerHeld ? '' : undefined} style={vars}>\r
      <div className="cg-kanban__head">\r
        <p className="cg-kanban__title" id={uid + '-title'}>\r
          {boardTitle}\r
        </p>\r
        {noteText && <span className="cg-kanban__note">{noteText}</span>}\r
        <p className="cg-kanban__hint" aria-hidden="true" data-on={keyHeld ? '' : undefined}>\r
          {keyHeld\r
            ? "Moving '" + titleOf(view, keyHeld) + "' · arrows move · Enter drops · Esc cancels"\r
            : 'Drag a card, or focus it and press Space to move it with the arrow keys.'}\r
        </p>\r
      </div>\r
      <div ref={boardRef} className="cg-kanban__board" role="group" aria-labelledby={uid + '-title'}>\r
        {view.map((col, c) => {\r
          const here = pointerHeld && spot?.c === c ? spot.i : -1;\r
          const items: ReactNode[] = [];\r
          let k = 0;\r
          for (const card of col.cards) {\r
            const dragged = card.id === pointerHeld;\r
            if (!dragged && k === here) items.push(placeholder);\r
            items.push(\r
              <li key={card.id} className="cg-kanban__item" data-kb-item={dragged ? undefined : ''} data-gone={dragged ? '' : undefined}>\r
                <button\r
                  ref={(el) => {\r
                    if (el) cards.current.set(card.id, el);\r
                    else cards.current.delete(card.id);\r
                  }}\r
                  type="button"\r
                  className="cg-kanban__card"\r
                  aria-roledescription="movable card"\r
                  aria-describedby={uid + '-help'}\r
                  data-held={keyHeld === card.id ? '' : undefined}\r
                  onKeyDown={(e) => onCardKeyDown(e, card.id)}\r
                  onKeyUp={onCardKeyUp}\r
                  onClick={(e) => onCardClick(e, card.id)}\r
                  onBlur={onCardBlur}\r
                  onPointerDown={(e) => onCardPointerDown(e, card.id)}\r
                  onContextMenu={(e) => {\r
                    if (press.current) e.preventDefault();\r
                  }}\r
                >\r
                  <span className="cg-kanban__grip" data-kb-handle="">\r
                    <Grip />\r
                  </span>\r
                  <span className="cg-kanban__body">\r
                    <span className="cg-kanban__card-title">{card.title}</span>\r
                    {card.note && <span className="cg-kanban__card-note">{card.note}</span>}\r
                    {card.tag && <span className="cg-kanban__tag">{card.tag}</span>}\r
                  </span>\r
                </button>\r
              </li>,\r
            );\r
            if (!dragged) k++;\r
          }\r
          if (here >= 0 && here >= k) items.push(placeholder);\r
          const count = counted[c]?.cards.length ?? 0;\r
          return (\r
            <section key={col.id} className="cg-kanban__col" data-kb-col={c} aria-labelledby={uid + '-c' + c + ' ' + uid + '-n' + c}>\r
              <div className="cg-kanban__col-head">\r
                <span className="cg-kanban__col-title" id={uid + '-c' + c}>\r
                  {col.title}\r
                </span>\r
                <span className="cg-kanban__count" id={uid + '-n' + c}>\r
                  {count}\r
                  <span className="cg-kanban__sr">{count === 1 ? ' card' : ' cards'}</span>\r
                </span>\r
              </div>\r
              <ul\r
                ref={(el) => {\r
                  lists.current[c] = el;\r
                }}\r
                className="cg-kanban__list"\r
              >\r
                {items}\r
              </ul>\r
              {k === 0 && here < 0 && (\r
                <p className="cg-kanban__empty" aria-hidden="true">\r
                  Drop cards here\r
                </p>\r
              )}\r
            </section>\r
          );\r
        })}\r
        {view.length === 0 && <p className="cg-kanban__none">No columns yet.</p>}\r
      </div>\r
      {ghost && (\r
        <div ref={ghostRef} className="cg-kanban__ghost" aria-hidden="true" style={{ width: ghost.w }}>\r
          <span className="cg-kanban__card" data-ghost="">\r
            <span className="cg-kanban__grip">\r
              <Grip />\r
            </span>\r
            <span className="cg-kanban__body">\r
              <span className="cg-kanban__card-title">{ghost.card.title}</span>\r
              {ghost.card.note && <span className="cg-kanban__card-note">{ghost.card.note}</span>}\r
              {ghost.card.tag && <span className="cg-kanban__tag">{ghost.card.tag}</span>}\r
            </span>\r
          </span>\r
        </div>\r
      )}\r
      <p id={uid + '-help'} className="cg-kanban__sr">\r
        Press Space or Enter to pick up the card. Then use the arrow keys to move it, Space or Enter to drop it, or Escape to cancel.\r
      </p>\r
      <div className="cg-kanban__sr" role="status" aria-live="polite" aria-atomic="true">\r
        {msg}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};