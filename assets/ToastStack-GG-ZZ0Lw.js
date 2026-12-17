var e=`import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';\r
import './ToastStack.css';\r
\r
export type ToastKind = 'success' | 'error' | 'info' | 'warning';\r
export type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';\r
\r
export interface ToastAction {\r
  label: string;\r
  /** Runs before the toast is dismissed. */\r
  onClick?: () => void;\r
}\r
\r
export interface ToastItem {\r
  /** Unique within the list. */\r
  id: string;\r
  title: string;\r
  description?: string;\r
  /** Sets the icon, colour and how it is announced. Errors use an alert. */\r
  kind?: ToastKind;\r
  /** Milliseconds before it dismisses itself. 0 keeps it until closed. Defaults to the duration prop. */\r
  duration?: number;\r
  /** Optional button, e.g. Undo or Reload. Pressing it dismisses the toast. */\r
  action?: ToastAction;\r
}\r
\r
/**\r
 * ToastStack — notifications that rest as a neat stack and fan out on hover or\r
 * focus. Timers pause while you read (hover, focus, hidden tab or the Pause\r
 * button), toasts can be swiped away or closed with Escape, and new ones are\r
 * announced politely. Controlled with toasts + onDismiss, or a self-running demo.\r
 */\r
export interface ToastStackProps {\r
  /** Controlled list, oldest first. Omit it for the built-in demo. */\r
  toasts?: ToastItem[];\r
  /** Starting list when uncontrolled. Defaults to two sample toasts. */\r
  defaultToasts?: ToastItem[];\r
  /** Called with the id of a toast that closes (close button, Escape, swipe, timer or action). */\r
  onDismiss?: (id: string) => void;\r
  /** Called when a toast's action button is pressed. */\r
  onAction?: (toast: ToastItem) => void;\r
  /** Default time on screen in ms. 0 keeps toasts until closed. */\r
  duration?: number;\r
  /** How many toasts are shown at once. */\r
  max?: number;\r
  position?: ToastPosition;\r
  /** Place the stack inside the component (a demo frame) instead of fixed to the window. */\r
  inline?: boolean;\r
  /** Show the "Show a toast" demo button when uncontrolled. */\r
  demo?: boolean;\r
  /** Accessible name of the notification region. */\r
  label?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
type Sample = Omit<ToastItem, 'id'>;\r
\r
/** Sample toasts: replace them with your own. */\r
const SAMPLES: Sample[] = [\r
  { kind: 'success', title: 'Changes saved', description: 'Your sample profile is up to date.' },\r
  { kind: 'info', title: 'A new version is ready', description: 'Reload to get the latest sample features.', action: { label: 'Reload' } },\r
  { kind: 'error', title: 'Upload failed', description: 'The sample file is larger than 10 MB. Try a smaller one.', duration: 8000 },\r
  {\r
    kind: 'warning',\r
    title: 'Storage almost full — this sample toast has a long title that wraps onto several lines',\r
    description: 'You have used 92% of your sample storage. Old exports are removed after 30 days unless you download them or move them somewhere else first.',\r
  },\r
];\r
const SEED: ToastItem[] = SAMPLES.slice(0, 2).map((s, i) => ({ ...s, id: 'sample-' + i }));\r
\r
const KIND_WORD: Record<ToastKind, string> = { success: 'Success', error: 'Error', info: 'Info', warning: 'Warning' };\r
const RING = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z';\r
const ICONS: Record<ToastKind, string> = {\r
  success: RING + 'm-4.5-8.6 3 3 6-6.2',\r
  error: RING + 'M12 7.6v5.6m0 3.2v.01',\r
  info: RING + 'M12 11v5.4m0-8.6v.01',\r
  warning: 'M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4.5m0 3v.01',\r
};\r
const svg = (d: string, size = 18) => (\r
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
\r
const noop = () => () => {};\r
const yes = () => true;\r
const no = () => false;\r
\r
const GAP = 10;\r
const PEEK = 10;\r
const LEAVE_MS = 260;\r
\r
interface Drag {\r
  id: string;\r
  el: HTMLLIElement;\r
  pointer: number;\r
  x: number;\r
  y: number;\r
  dx: number;\r
  time: number;\r
  active: boolean;\r
}\r
\r
export default function ToastStack({\r
  toasts,\r
  defaultToasts = SEED,\r
  onDismiss,\r
  onAction,\r
  duration = 5000,\r
  max = 3,\r
  position = 'bottom-right',\r
  inline = false,\r
  demo = true,\r
  label = 'Notifications',\r
  theme = 'dark',\r
  accent = '#A78BFA',\r
  decoration = 'default',\r
  className = '',\r
}: ToastStackProps) {\r
  const controlled = toasts !== undefined;\r
  const [local, setLocal] = useState<ToastItem[]>(defaultToasts);\r
  const [leaving, setLeaving] = useState<Record<string, number>>({});\r
  const [hovered, setHovered] = useState(false);\r
  const [focused, setFocused] = useState(false);\r
  const [docHidden, setDocHidden] = useState(false);\r
  const [userPaused, setUserPaused] = useState(false);\r
  const [dragging, setDragging] = useState(false);\r
  // False on the server and while hydrating, so the first client render matches; then the stack takes over.\r
  const ready = useSyncExternalStore(noop, yes, no);\r
\r
  const list = toasts ?? local;\r
  const limit = Math.max(1, Math.floor(max));\r
  const y: 'top' | 'bottom' = position.startsWith('top') ? 'top' : 'bottom';\r
  const x = position.endsWith('left') ? 'left' : position.endsWith('center') ? 'center' : 'right';\r
  const newestFirst = [...list].reverse();\r
  const active = newestFirst.filter((t) => !(t.id in leaving));\r
  const visible = active.slice(0, limit);\r
  const more = active.length - visible.length;\r
  const timed = (t: ToastItem) => {\r
    const ms = t.duration ?? duration;\r
    return ms > 0 && Number.isFinite(ms);\r
  };\r
  const anyTimed = visible.some(timed);\r
  const paused = userPaused || hovered || focused || docHidden || dragging;\r
  const expanded = ready && (hovered || focused);\r
  const mode = !ready ? 'list' : expanded ? 'fan' : 'stack';\r
  const timedKey = visible.map((t) => t.id + '\\u0000' + (timed(t) ? t.duration ?? duration : 0)).join('\\u0001');\r
\r
  const regionRef = useRef<HTMLElement>(null);\r
  const listRef = useRef<HTMLOListElement>(null);\r
  const triggerRef = useRef<HTMLButtonElement>(null);\r
  const politeRef = useRef<HTMLDivElement>(null);\r
  const alertRef = useRef<HTMLDivElement>(null);\r
  const nodes = useRef(new Map<string, HTMLLIElement>());\r
  const remaining = useRef(new Map<string, number>());\r
  const exits = useRef(new Set<number>());\r
  const seen = useRef<Set<string> | null>(null);\r
  const pendingFocus = useRef<string | null>(null);\r
  const drag = useRef<Drag | null>(null);\r
  const sampleCount = useRef(SEED.length);\r
  const ro = useRef<ResizeObserver | null>(null);\r
  const live = useRef({ ids: [] as string[], visible: [] as ToastItem[], duration, limit, y, dismiss: (_id: string, _dir: number) => {} });\r
\r
  const finish = (id: string) => {\r
    setLeaving((l) => {\r
      if (!(id in l)) return l;\r
      const next = { ...l };\r
      delete next[id];\r
      return next;\r
    });\r
    remaining.current.delete(id);\r
    if (!controlled) setLocal((l) => l.filter((t) => t.id !== id));\r
    onDismiss?.(id);\r
  };\r
\r
  const dismiss = (id: string, dir: number) => {\r
    if (id in leaving) return;\r
    const node = nodes.current.get(id);\r
    if (node && node.contains(document.activeElement)) {\r
      const ids = active.map((t) => t.id);\r
      const at = ids.indexOf(id);\r
      pendingFocus.current = ids[at + 1] ?? ids[at - 1] ?? '';\r
    }\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\r
      finish(id);\r
      return;\r
    }\r
    setLeaving((l) => ({ ...l, [id]: dir }));\r
    const h = window.setTimeout(() => {\r
      exits.current.delete(h);\r
      finish(id);\r
    }, LEAVE_MS);\r
    exits.current.add(h);\r
  };\r
\r
  // Write the stack geometry into CSS variables. Measured, never set per frame.\r
  const layout = () => {\r
    const ol = listRef.current;\r
    if (!ol) return;\r
    const { ids, limit: lim, y: edge } = live.current;\r
    const front = ids[0] ? nodes.current.get(ids[0]) : undefined;\r
    const fh = front ? front.offsetHeight : 0;\r
    let offset = 0;\r
    let shown = 0;\r
    ids.forEach((id, i) => {\r
      const el = nodes.current.get(id);\r
      if (!el) return;\r
      const h = el.offsetHeight;\r
      const k = Math.min(i, lim - 1, 2);\r
      const peek = k * PEEK;\r
      el.style.setProperty('--tstk-c', (edge === 'top' ? fh - h + peek : h - fh - peek) + 'px');\r
      el.style.setProperty('--tstk-e', (edge === 'top' ? offset : -offset) + 'px');\r
      el.style.setProperty('--tstk-s', String(1 - k * 0.05));\r
      el.style.setProperty('--tstk-fh', fh + 'px');\r
      if (i < lim) {\r
        offset += h + GAP;\r
        shown++;\r
      }\r
    });\r
    ol.style.setProperty('--tstk-hc', fh + Math.max(0, Math.min(shown - 1, 2)) * PEEK + 'px');\r
    ol.style.setProperty('--tstk-he', Math.max(0, offset - GAP) + 'px');\r
  };\r
  const layoutRef = useRef(layout);\r
\r
  useLayoutEffect(() => {\r
    live.current = { ids: active.map((t) => t.id), visible, duration, limit, y, dismiss };\r
    layoutRef.current = layout;\r
    layout();\r
    // Drop timers of toasts that are gone.\r
    for (const id of remaining.current.keys()) if (!list.some((t) => t.id === id)) remaining.current.delete(id);\r
    // Focus moves to the neighbour of a toast that was closed from the keyboard.\r
    if (pendingFocus.current !== null) {\r
      const id = pendingFocus.current;\r
      const target = id ? nodes.current.get(id)?.querySelector<HTMLElement>('[data-close]') : null;\r
      if (target && !target.closest('[inert]')) {\r
        target.focus();\r
        pendingFocus.current = null;\r
      } else if (!id) {\r
        (triggerRef.current ?? regionRef.current)?.focus();\r
        pendingFocus.current = null;\r
      }\r
    }\r
  });\r
\r
  useEffect(() => {\r
    const observer = new ResizeObserver(() => layoutRef.current());\r
    ro.current = observer;\r
    nodes.current.forEach((el) => observer.observe(el));\r
    const onVisibility = () => setDocHidden(document.visibilityState === 'hidden');\r
    onVisibility();\r
    document.addEventListener('visibilitychange', onVisibility);\r
    const pending = exits.current;\r
    return () => {\r
      observer.disconnect();\r
      ro.current = null;\r
      document.removeEventListener('visibilitychange', onVisibility);\r
      pending.forEach((h) => window.clearTimeout(h));\r
      pending.clear();\r
    };\r
  }, []);\r
\r
  // Auto-dismiss: only visible toasts count down, and only while nothing pauses them.\r
  useEffect(() => {\r
    if (paused || !timedKey) return;\r
    const store = remaining.current;\r
    const start = performance.now();\r
    const runs: { id: string; left: number; total: number; bar: HTMLElement | null; handle: number }[] = [];\r
    for (const t of live.current.visible) {\r
      const total = t.duration ?? live.current.duration;\r
      if (!(total > 0) || !Number.isFinite(total)) continue;\r
      const left = remaining.current.get(t.id) ?? total;\r
      const bar = nodes.current.get(t.id)?.querySelector<HTMLElement>('[data-bar]') ?? null;\r
      if (bar) {\r
        bar.style.transition = 'none';\r
        bar.style.transform = 'scaleX(' + left / total + ')';\r
        void bar.offsetWidth;\r
        bar.style.transition = 'transform ' + left + 'ms linear';\r
        bar.style.transform = 'scaleX(0)';\r
      }\r
      const handle = window.setTimeout(() => live.current.dismiss(t.id, 0), left);\r
      runs.push({ id: t.id, left, total, bar, handle });\r
    }\r
    return () => {\r
      const spent = performance.now() - start;\r
      for (const r of runs) {\r
        window.clearTimeout(r.handle);\r
        const rest = Math.max(0, r.left - spent);\r
        store.set(r.id, rest);\r
        if (r.bar) {\r
          r.bar.style.transition = 'none';\r
          r.bar.style.transform = 'scaleX(' + rest / r.total + ')';\r
        }\r
      }\r
    };\r
  }, [paused, timedKey]);\r
\r
  // Announce toasts added after the first render.\r
  useEffect(() => {\r
    if (!seen.current) {\r
      seen.current = new Set(list.map((t) => t.id));\r
      return;\r
    }\r
    const known = seen.current;\r
    const fresh = list.filter((t) => !known.has(t.id));\r
    seen.current = new Set(list.map((t) => t.id));\r
    const last = fresh[fresh.length - 1];\r
    if (!last) return;\r
    const kind = last.kind ?? 'info';\r
    const text = KIND_WORD[kind] + ': ' + last.title + (last.description ? '. ' + last.description : '');\r
    const region = kind === 'error' ? alertRef.current : politeRef.current;\r
    if (region) region.textContent = region.textContent === text ? text + '\\u00a0' : text;\r
  }, [list]);\r
\r
  const addSample = () => {\r
    const n = sampleCount.current++;\r
    const sample = SAMPLES[n % SAMPLES.length] ?? SAMPLES[0];\r
    if (sample) setLocal((l) => [...l, { ...sample, id: 'sample-' + n }]);\r
  };\r
\r
  const onItemKey = (e: KeyboardEvent<HTMLLIElement>, id: string) => {\r
    if (e.key !== 'Escape') return;\r
    e.preventDefault();\r
    e.stopPropagation();\r
    dismiss(id, 0);\r
  };\r
\r
  const onDown = (e: ReactPointerEvent<HTMLLIElement>, id: string) => {\r
    if (!e.isPrimary || e.button !== 0 || (e.target instanceof Element && e.target.closest('button'))) return;\r
    drag.current = { id, el: e.currentTarget, pointer: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, time: e.timeStamp, active: false };\r
  };\r
  const onMove = (e: ReactPointerEvent<HTMLLIElement>) => {\r
    const d = drag.current;\r
    if (!d || d.pointer !== e.pointerId) return;\r
    const dx = e.clientX - d.x;\r
    const dy = e.clientY - d.y;\r
    if (!d.active) {\r
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {\r
        drag.current = null;\r
        return;\r
      }\r
      if (Math.abs(dx) < 6) return;\r
      d.active = true;\r
      d.el.setPointerCapture(d.pointer);\r
      d.el.setAttribute('data-dragging', '');\r
      window.getSelection()?.removeAllRanges();\r
      setDragging(true);\r
    }\r
    d.dx = dx;\r
    d.el.style.setProperty('--tstk-sx', dx + 'px');\r
    d.el.style.setProperty('--tstk-so', String(Math.max(0.25, 1 - Math.abs(dx) / 260)));\r
  };\r
  const onEnd = (e: ReactPointerEvent<HTMLLIElement>, commit: boolean) => {\r
    const d = drag.current;\r
    if (!d || d.pointer !== e.pointerId) return;\r
    drag.current = null;\r
    if (!d.active) return;\r
    if (d.el.hasPointerCapture(d.pointer)) d.el.releasePointerCapture(d.pointer);\r
    d.el.removeAttribute('data-dragging');\r
    setDragging(false);\r
    const speed = Math.abs(d.dx) / Math.max(1, e.timeStamp - d.time);\r
    if (commit && (Math.abs(d.dx) > 90 || (Math.abs(d.dx) > 30 && speed > 0.6))) {\r
      dismiss(d.id, d.dx > 0 ? 1 : -1);\r
    } else {\r
      d.el.style.setProperty('--tstk-sx', '0px');\r
      d.el.style.setProperty('--tstk-so', '1');\r
    }\r
  };\r
\r
  const vars = { '--tstk-accent-prop': accent } as CSSProperties;\r
  const showDemo = demo && !controlled;\r
\r
  return (\r
    <div className={'cg-tstack ' + className} data-theme={theme} data-decoration={decoration} data-inline={inline || undefined} data-y={y} style={vars}>\r
      {showDemo && (\r
        <div className="cg-tstack__demo">\r
          <button ref={triggerRef} type="button" className="cg-tstack__trigger" onClick={addSample}>\r
            {svg('M12 5v14M5 12h14', 16)}\r
            Show a toast\r
          </button>\r
          {inline && <p className="cg-tstack__hint">Hover or focus the stack to fan it out. Swipe a toast sideways or press Escape to dismiss it.</p>}\r
        </div>\r
      )}\r
      <section\r
        ref={regionRef}\r
        className="cg-tstack__region"\r
        aria-label={label}\r
        tabIndex={-1}\r
        data-y={y}\r
        data-x={x}\r
        onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(true)}\r
        onPointerLeave={(e) => e.pointerType !== 'touch' && setHovered(false)}\r
        onFocus={() => setFocused(true)}\r
        onBlur={(e) => {\r
          if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) setFocused(false);\r
        }}\r
      >\r
        <ol ref={listRef} className="cg-tstack__list" data-mode={mode}>\r
          {newestFirst.map((t) => {\r
            const kind = t.kind ?? 'info';\r
            const i = active.indexOf(t);\r
            const gone = t.id in leaving;\r
            const hidden = !gone && i >= limit;\r
            const front = i === 0;\r
            const style = { zIndex: gone ? active.length + 1 : active.length - i, '--tstk-x': (leaving[t.id] ?? 0) * 110 + '%' } as CSSProperties;\r
            return (\r
              <li\r
                key={t.id}\r
                ref={(el) => {\r
                  if (!el) return;\r
                  nodes.current.set(t.id, el);\r
                  ro.current?.observe(el);\r
                  return () => {\r
                    const d = drag.current;\r
                    if (d?.el === el) {\r
                      if (el.hasPointerCapture(d.pointer)) el.releasePointerCapture(d.pointer);\r
                      drag.current = null;\r
                    }\r
                    // A focused toast removed from outside: send focus somewhere sensible.\r
                    if (el.contains(document.activeElement) && pendingFocus.current === null) pendingFocus.current = '';\r
                    if (nodes.current.get(t.id) === el) nodes.current.delete(t.id);\r
                    ro.current?.unobserve(el);\r
                  };\r
                }}\r
                className="cg-tstack__item"\r
                data-mode={mode}\r
                data-y={y}\r
                data-front={front || undefined}\r
                data-hidden={hidden || undefined}\r
                data-leaving={gone || undefined}\r
                data-clip={mode === 'stack' && !front && !gone ? y : undefined}\r
                inert={hidden || gone}\r
                style={style}\r
                onKeyDown={(e) => onItemKey(e, t.id)}\r
                onPointerDown={(e) => onDown(e, t.id)}\r
                onPointerMove={onMove}\r
                onPointerUp={(e) => onEnd(e, true)}\r
                onPointerCancel={(e) => onEnd(e, false)}\r
                onLostPointerCapture={(e) => onEnd(e, false)}\r
              >\r
                <div className="cg-tstack__card" data-kind={kind}>\r
                  <span className="cg-tstack__icon" aria-hidden="true">\r
                    {svg(ICONS[kind])}\r
                  </span>\r
                  <div className="cg-tstack__body">\r
                    <p className="cg-tstack__title">\r
                      <span className="cg-tstack__sr">{KIND_WORD[kind] + ': '}</span>\r
                      {t.title}\r
                    </p>\r
                    {t.description && <p className="cg-tstack__desc">{t.description}</p>}\r
                    {t.action && (\r
                      <button\r
                        type="button"\r
                        className="cg-tstack__action"\r
                        onClick={() => {\r
                          t.action?.onClick?.();\r
                          onAction?.(t);\r
                          dismiss(t.id, 0);\r
                        }}\r
                      >\r
                        <span className="cg-tstack__pill">{t.action.label}</span>\r
                      </button>\r
                    )}\r
                  </div>\r
                  <button type="button" className="cg-tstack__close" data-close="" aria-label={'Dismiss: ' + t.title} onClick={() => dismiss(t.id, 0)}>\r
                    {svg('M6 6l12 12M18 6 6 18', 16)}\r
                  </button>\r
                  {timed(t) && <span className="cg-tstack__bar" data-bar="" aria-hidden="true" />}\r
                </div>\r
              </li>\r
            );\r
          })}\r
        </ol>\r
        {active.length > 0 && (\r
          <div className="cg-tstack__controls" data-x={x}>\r
            {(anyTimed || userPaused) && (\r
              <button type="button" className="cg-tstack__pause" aria-pressed={userPaused} onClick={() => setUserPaused((p) => !p)}>\r
                <span className="cg-tstack__pill">\r
                  {svg(userPaused ? 'M8 5.5v13l11-6.5z' : 'M9 5v14M15 5v14', 14)}\r
                  Pause\r
                </span>\r
              </button>\r
            )}\r
            {userPaused && <span className="cg-tstack__note">Timers paused</span>}\r
            {more > 0 && <span className="cg-tstack__note">{'+' + more + ' more'}</span>}\r
          </div>\r
        )}\r
      </section>\r
      <div ref={politeRef} className="cg-tstack__sr" role="status" aria-live="polite" />\r
      <div ref={alertRef} className="cg-tstack__sr" role="alert" />\r
    </div>\r
  );\r
}\r
`;export{e as default};