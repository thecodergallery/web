var e=`import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';\r
import './ToastStack.css';\r
\r
/**\r
 * ToastStack — notifications that rest as a neat stack and fan out on hover or\r
 * focus. Timers pause while you read (hover, focus, hidden tab or the Pause\r
 * button), toasts can be swiped away or closed with Escape, and new ones are\r
 * announced politely. Controlled with toasts + onDismiss, or a self-running demo.\r
 */\r
\r
/** Sample toasts: replace them with your own. */\r
const SAMPLES = [\r
  { kind: 'success', title: 'Changes saved', description: 'Your sample profile is up to date.' },\r
  {\r
    kind: 'info',\r
    title: 'A new version is ready',\r
    description: 'Reload to get the latest sample features.',\r
    action: { label: 'Reload' },\r
  },\r
  {\r
    kind: 'error',\r
    title: 'Upload failed',\r
    description: 'The sample file is larger than 10 MB. Try a smaller one.',\r
    duration: 8000,\r
  },\r
  {\r
    kind: 'warning',\r
    title: 'Storage almost full — this sample toast has a long title that wraps onto several lines',\r
    description:\r
      'You have used 92% of your sample storage. Old exports are removed after 30 days unless you download them or move them somewhere else first.',\r
  },\r
];\r
const SEED = SAMPLES.slice(0, 2).map((s, i) => ({ ...s, id: 'sample-' + i }));\r
\r
const KIND_WORD = { success: 'Success', error: 'Error', info: 'Info', warning: 'Warning' };\r
const RING = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z';\r
const ICONS = {\r
  success: RING + 'm-4.5-8.6 3 3 6-6.2',\r
  error: RING + 'M12 7.6v5.6m0 3.2v.01',\r
  info: RING + 'M12 11v5.4m0-8.6v.01',\r
  warning: 'M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4.5m0 3v.01',\r
};\r
const svg = (d, size = 18) => (\r
  <svg\r
    viewBox="0 0 24 24"\r
    width={size}\r
    height={size}\r
    fill="none"\r
    stroke="currentColor"\r
    strokeWidth="1.8"\r
    strokeLinecap="round"\r
    strokeLinejoin="round"\r
    aria-hidden="true"\r
  >\r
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
/** @param {Record<string, any>} props */\r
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
}) {\r
  const controlled = toasts !== undefined;\r
  const [local, setLocal] = useState(defaultToasts);\r
  const [leaving, setLeaving] = useState({});\r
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
  const y = position.startsWith('top') ? 'top' : 'bottom';\r
  const x = position.endsWith('left') ? 'left' : position.endsWith('center') ? 'center' : 'right';\r
  const newestFirst = [...list].reverse();\r
  const active = newestFirst.filter((t) => !(t.id in leaving));\r
  const visible = active.slice(0, limit);\r
  const more = active.length - visible.length;\r
  const timed = (t) => {\r
    const ms = t.duration ?? duration;\r
    return ms > 0 && Number.isFinite(ms);\r
  };\r
  const anyTimed = visible.some(timed);\r
  const paused = userPaused || hovered || focused || docHidden || dragging;\r
  const expanded = ready && (hovered || focused);\r
  const mode = !ready ? 'list' : expanded ? 'fan' : 'stack';\r
  const timedKey = visible.map((t) => t.id + '\\u0000' + (timed(t) ? (t.duration ?? duration) : 0)).join('\\u0001');\r
\r
  const regionRef = useRef(null);\r
  const listRef = useRef(null);\r
  const triggerRef = useRef(null);\r
  const politeRef = useRef(null);\r
  const alertRef = useRef(null);\r
  const nodes = useRef(new Map());\r
  const remaining = useRef(new Map());\r
  const exits = useRef(new Set());\r
  const seen = useRef(null);\r
  const pendingFocus = useRef(null);\r
  const drag = useRef(null);\r
  const sampleCount = useRef(SEED.length);\r
  const ro = useRef(null);\r
  const live = useRef({ ids: [], visible: [], duration, limit, y, dismiss: (_id, _dir) => {} });\r
\r
  const finish = (id) => {\r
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
  const dismiss = (id, dir) => {\r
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
      const target = id ? nodes.current.get(id)?.querySelector('[data-close]') : null;\r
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
    const runs = [];\r
    for (const t of live.current.visible) {\r
      const total = t.duration ?? live.current.duration;\r
      if (!(total > 0) || !Number.isFinite(total)) continue;\r
      const left = remaining.current.get(t.id) ?? total;\r
      const bar = nodes.current.get(t.id)?.querySelector('[data-bar]') ?? null;\r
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
  const onItemKey = (e, id) => {\r
    if (e.key !== 'Escape') return;\r
    e.preventDefault();\r
    e.stopPropagation();\r
    dismiss(id, 0);\r
  };\r
\r
  const onDown = (e, id) => {\r
    if (!e.isPrimary || e.button !== 0 || (e.target instanceof Element && e.target.closest('button'))) return;\r
    drag.current = {\r
      id,\r
      el: e.currentTarget,\r
      pointer: e.pointerId,\r
      x: e.clientX,\r
      y: e.clientY,\r
      dx: 0,\r
      time: e.timeStamp,\r
      active: false,\r
    };\r
  };\r
  const onMove = (e) => {\r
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
  const onEnd = (e, commit) => {\r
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
  const vars = { '--tstk-accent-prop': accent };\r
  const showDemo = demo && !controlled;\r
\r
  return (\r
    <div\r
      className={'cg-tstack ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      data-inline={inline || undefined}\r
      data-y={y}\r
      style={vars}\r
    >\r
      {showDemo && (\r
        <div className="cg-tstack__demo">\r
          <button ref={triggerRef} type="button" className="cg-tstack__trigger" onClick={addSample}>\r
            {svg('M12 5v14M5 12h14', 16)}\r
            Show a toast\r
          </button>\r
          {inline && (\r
            <p className="cg-tstack__hint">\r
              Hover or focus the stack to fan it out. Swipe a toast sideways or press Escape to dismiss it.\r
            </p>\r
          )}\r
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
            const style = {\r
              zIndex: gone ? active.length + 1 : active.length - i,\r
              '--tstk-x': (leaving[t.id] ?? 0) * 110 + '%',\r
            };\r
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
                  <button\r
                    type="button"\r
                    className="cg-tstack__close"\r
                    data-close=""\r
                    aria-label={'Dismiss: ' + t.title}\r
                    onClick={() => dismiss(t.id, 0)}\r
                  >\r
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
              <button\r
                type="button"\r
                className="cg-tstack__pause"\r
                aria-pressed={userPaused}\r
                onClick={() => setUserPaused((p) => !p)}\r
              >\r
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