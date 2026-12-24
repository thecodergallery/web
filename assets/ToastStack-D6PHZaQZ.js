var e=`import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import './ToastStack.css';

export type ToastKind = 'success' | 'error' | 'info' | 'warning';
export type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface ToastAction {
  label: string;
  /** Runs before the toast is dismissed. */
  onClick?: () => void;
}

export interface ToastItem {
  /** Unique within the list. */
  id: string;
  title: string;
  description?: string;
  /** Sets the icon, colour and how it is announced. Errors use an alert. */
  kind?: ToastKind;
  /** Milliseconds before it dismisses itself. 0 keeps it until closed. Defaults to the duration prop. */
  duration?: number;
  /** Optional button, e.g. Undo or Reload. Pressing it dismisses the toast. */
  action?: ToastAction;
}

/**
 * ToastStack — notifications that rest as a neat stack and fan out on hover or
 * focus. Timers pause while you read (hover, focus, hidden tab or the Pause
 * button), toasts can be swiped away or closed with Escape, and new ones are
 * announced politely. Controlled with toasts + onDismiss, or a self-running demo.
 */
export interface ToastStackProps {
  radius?: number;
  showProgress?: boolean;
  showDescription?: boolean;
  triggerLabel?: string;
  /** Controlled list, oldest first. Omit it for the built-in demo. */
  toasts?: ToastItem[];
  /** Starting list when uncontrolled. Defaults to two sample toasts. */
  defaultToasts?: ToastItem[];
  /** Called with the id of a toast that closes (close button, Escape, swipe, timer or action). */
  onDismiss?: (id: string) => void;
  /** Called when a toast's action button is pressed. */
  onAction?: (toast: ToastItem) => void;
  /** Default time on screen in ms. 0 keeps toasts until closed. */
  duration?: number;
  /** How many toasts are shown at once. */
  max?: number;
  position?: ToastPosition;
  /** Place the stack inside the component (a demo frame) instead of fixed to the window. */
  inline?: boolean;
  /** Show the "Show a toast" demo button when uncontrolled. */
  demo?: boolean;
  /** Accessible name of the notification region. */
  label?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

type Sample = Omit<ToastItem, 'id'>;

/** Sample toasts: replace them with your own. */
const SAMPLES: Sample[] = [
  { kind: 'success', title: 'Changes saved', description: 'Your sample profile is up to date.' },
  { kind: 'info', title: 'A new version is ready', description: 'Reload to get the latest sample features.', action: { label: 'Reload' } },
  { kind: 'error', title: 'Upload failed', description: 'The sample file is larger than 10 MB. Try a smaller one.', duration: 8000 },
  {
    kind: 'warning',
    title: 'Storage almost full — this sample toast has a long title that wraps onto several lines',
    description: 'You have used 92% of your sample storage. Old exports are removed after 30 days unless you download them or move them somewhere else first.',
  },
];
const SEED: ToastItem[] = SAMPLES.slice(0, 2).map((s, i) => ({ ...s, id: 'sample-' + i }));

const KIND_WORD: Record<ToastKind, string> = { success: 'Success', error: 'Error', info: 'Info', warning: 'Warning' };
const RING = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z';
const ICONS: Record<ToastKind, string> = {
  success: RING + 'm-4.5-8.6 3 3 6-6.2',
  error: RING + 'M12 7.6v5.6m0 3.2v.01',
  info: RING + 'M12 11v5.4m0-8.6v.01',
  warning: 'M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4.5m0 3v.01',
};
const svg = (d: string, size = 18) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const noop = () => () => {};
const yes = () => true;
const no = () => false;

const GAP = 10;
const PEEK = 10;
const LEAVE_MS = 260;

interface Drag {
  id: string;
  el: HTMLLIElement;
  pointer: number;
  x: number;
  y: number;
  dx: number;
  time: number;
  active: boolean;
}

export default function ToastStack({
  radius = 16,
  showProgress = true,
  showDescription = true,
  triggerLabel = "Show a toast",
  toasts,
  defaultToasts = SEED,
  onDismiss,
  onAction,
  duration = 5000,
  max = 3,
  position = 'bottom-right',
  inline = false,
  demo = true,
  label = 'Notifications',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id: anchor,
  className = '',
}: ToastStackProps) {
  const controlled = toasts !== undefined;
  const [local, setLocal] = useState<ToastItem[]>(defaultToasts);
  const [leaving, setLeaving] = useState<Record<string, number>>({});
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [docHidden, setDocHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  // False on the server and while hydrating, so the first client render matches; then the stack takes over.
  const ready = useSyncExternalStore(noop, yes, no);

  const list = toasts ?? local;
  const limit = Math.max(1, Math.floor(max));
  const y: 'top' | 'bottom' = position.startsWith('top') ? 'top' : 'bottom';
  const x = position.endsWith('left') ? 'left' : position.endsWith('center') ? 'center' : 'right';
  const newestFirst = [...list].reverse();
  const active = newestFirst.filter((t) => !(t.id in leaving));
  const visible = active.slice(0, limit);
  const more = active.length - visible.length;
  const timed = (t: ToastItem) => {
    const ms = t.duration ?? duration;
    return ms > 0 && Number.isFinite(ms);
  };
  const anyTimed = visible.some(timed);
  const paused = userPaused || hovered || focused || docHidden || dragging;
  const expanded = ready && (hovered || focused);
  const mode = !ready ? 'list' : expanded ? 'fan' : 'stack';
  const timedKey = visible.map((t) => t.id + '\\u0000' + (timed(t) ? t.duration ?? duration : 0)).join('\\u0001');

  const regionRef = useRef<HTMLElement>(null);
  const cameFrom = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const politeRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<string, HTMLLIElement>());
  const remaining = useRef(new Map<string, number>());
  const exits = useRef(new Set<number>());
  const seen = useRef<Set<string> | null>(null);
  const pendingFocus = useRef<string | null>(null);
  const drag = useRef<Drag | null>(null);
  const sampleCount = useRef(SEED.length);
  const ro = useRef<ResizeObserver | null>(null);
  const live = useRef({ ids: [] as string[], visible: [] as ToastItem[], duration, limit, y, dismiss: (_id: string, _dir: number) => {} });

  const finish = (id: string) => {
    setLeaving((l) => {
      if (!(id in l)) return l;
      const next = { ...l };
      delete next[id];
      return next;
    });
    remaining.current.delete(id);
    if (!controlled) setLocal((l) => l.filter((t) => t.id !== id));
    onDismiss?.(id);
  };

  const dismiss = (id: string, dir: number) => {
    if (id in leaving) return;
    const node = nodes.current.get(id);
    if (node && node.contains(document.activeElement)) {
      const ids = active.map((t) => t.id);
      const at = ids.indexOf(id);
      pendingFocus.current = ids[at + 1] ?? ids[at - 1] ?? '';
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish(id);
      return;
    }
    setLeaving((l) => ({ ...l, [id]: dir }));
    const h = window.setTimeout(() => {
      exits.current.delete(h);
      finish(id);
    }, LEAVE_MS);
    exits.current.add(h);
  };

  // Write the stack geometry into CSS variables. Measured, never set per frame.
  const layout = () => {
    const ol = listRef.current;
    if (!ol) return;
    const { ids, limit: lim, y: edge } = live.current;
    const front = ids[0] ? nodes.current.get(ids[0]) : undefined;
    const fh = front ? front.offsetHeight : 0;
    let offset = 0;
    let shown = 0;
    ids.forEach((id, i) => {
      const el = nodes.current.get(id);
      if (!el) return;
      const h = el.offsetHeight;
      const k = Math.min(i, lim - 1, 2);
      const peek = k * PEEK;
      el.style.setProperty('--tstk-c', (edge === 'top' ? fh - h + peek : h - fh - peek) + 'px');
      el.style.setProperty('--tstk-e', (edge === 'top' ? offset : -offset) + 'px');
      el.style.setProperty('--tstk-s', String(1 - k * 0.05));
      el.style.setProperty('--tstk-fh', fh + 'px');
      if (i < lim) {
        offset += h + GAP;
        shown++;
      }
    });
    ol.style.setProperty('--tstk-hc', fh + Math.max(0, Math.min(shown - 1, 2)) * PEEK + 'px');
    ol.style.setProperty('--tstk-he', Math.max(0, offset - GAP) + 'px');
  };
  const layoutRef = useRef(layout);

  useLayoutEffect(() => {
    live.current = { ids: active.map((t) => t.id), visible, duration, limit, y, dismiss };
    layoutRef.current = layout;
    layout();
    // Drop timers of toasts that are gone.
    for (const id of remaining.current.keys()) if (!list.some((t) => t.id === id)) remaining.current.delete(id);
    // Focus moves to the neighbour of a toast that was closed from the keyboard.
    if (pendingFocus.current !== null) {
      const id = pendingFocus.current;
      const target = id ? nodes.current.get(id)?.querySelector<HTMLElement>('[data-close]') : null;
      if (target && !target.closest('[inert]')) {
        target.focus();
        pendingFocus.current = null;
      } else if (!id) {
        (triggerRef.current ?? (cameFrom.current?.isConnected ? cameFrom.current : regionRef.current))?.focus();
        pendingFocus.current = null;
      }
    }
  });

  useEffect(() => {
    const observer = new ResizeObserver(() => layoutRef.current());
    ro.current = observer;
    nodes.current.forEach((el) => observer.observe(el));
    const onVisibility = () => setDocHidden(document.visibilityState === 'hidden');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    const pending = exits.current;
    return () => {
      observer.disconnect();
      ro.current = null;
      document.removeEventListener('visibilitychange', onVisibility);
      pending.forEach((h) => window.clearTimeout(h));
      pending.clear();
    };
  }, []);

  // Auto-dismiss: only visible toasts count down, and only while nothing pauses them.
  useEffect(() => {
    if (paused || !timedKey) return;
    const store = remaining.current;
    const start = performance.now();
    const runs: { id: string; left: number; total: number; bar: HTMLElement | null; handle: number }[] = [];
    for (const t of live.current.visible) {
      const total = t.duration ?? live.current.duration;
      if (!(total > 0) || !Number.isFinite(total)) continue;
      const left = remaining.current.get(t.id) ?? total;
      const bar = nodes.current.get(t.id)?.querySelector<HTMLElement>('[data-bar]') ?? null;
      if (bar) {
        bar.style.transition = 'none';
        bar.style.transform = 'scaleX(' + left / total + ')';
        void bar.offsetWidth;
        bar.style.transition = 'transform ' + left + 'ms linear';
        bar.style.transform = 'scaleX(0)';
      }
      const handle = window.setTimeout(() => live.current.dismiss(t.id, 0), left);
      runs.push({ id: t.id, left, total, bar, handle });
    }
    return () => {
      const spent = performance.now() - start;
      for (const r of runs) {
        window.clearTimeout(r.handle);
        const rest = Math.max(0, r.left - spent);
        store.set(r.id, rest);
        if (r.bar) {
          r.bar.style.transition = 'none';
          r.bar.style.transform = 'scaleX(' + rest / r.total + ')';
        }
      }
    };
  }, [paused, timedKey]);

  // Announce toasts added after the first render.
  useEffect(() => {
    if (!seen.current) {
      seen.current = new Set(list.map((t) => t.id));
      return;
    }
    const known = seen.current;
    const fresh = list.filter((t) => !known.has(t.id));
    seen.current = new Set(list.map((t) => t.id));
    const last = fresh[fresh.length - 1];
    if (!last) return;
    const kind = last.kind ?? 'info';
    const text = KIND_WORD[kind] + ': ' + last.title + (last.description ? '. ' + last.description : '');
    const region = kind === 'error' ? alertRef.current : politeRef.current;
    if (region) region.textContent = region.textContent === text ? text + '\\u00a0' : text;
  }, [list]);

  const addSample = () => {
    const n = sampleCount.current++;
    const sample = SAMPLES[n % SAMPLES.length] ?? SAMPLES[0];
    if (sample) setLocal((l) => [...l, { ...sample, id: 'sample-' + n }]);
  };

  const onItemKey = (e: KeyboardEvent<HTMLLIElement>, id: string) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    dismiss(id, 0);
  };

  const onDown = (e: ReactPointerEvent<HTMLLIElement>, id: string) => {
    if (!e.isPrimary || e.button !== 0 || (e.target instanceof Element && e.target.closest('button'))) return;
    drag.current = { id, el: e.currentTarget, pointer: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, time: e.timeStamp, active: false };
  };
  const onMove = (e: ReactPointerEvent<HTMLLIElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      if (Math.abs(dx) < 6) return;
      d.active = true;
      d.el.setPointerCapture(d.pointer);
      d.el.setAttribute('data-dragging', '');
      window.getSelection()?.removeAllRanges();
      setDragging(true);
    }
    d.dx = dx;
    d.el.style.setProperty('--tstk-sx', dx + 'px');
    d.el.style.setProperty('--tstk-so', String(Math.max(0.25, 1 - Math.abs(dx) / 260)));
  };
  const onEnd = (e: ReactPointerEvent<HTMLLIElement>, commit: boolean) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    drag.current = null;
    if (!d.active) return;
    if (d.el.hasPointerCapture(d.pointer)) d.el.releasePointerCapture(d.pointer);
    d.el.removeAttribute('data-dragging');
    setDragging(false);
    const speed = Math.abs(d.dx) / Math.max(1, e.timeStamp - d.time);
    if (commit && (Math.abs(d.dx) > 90 || (Math.abs(d.dx) > 30 && speed > 0.6))) {
      dismiss(d.id, d.dx > 0 ? 1 : -1);
    } else {
      d.el.style.setProperty('--tstk-sx', '0px');
      d.el.style.setProperty('--tstk-so', '1');
    }
  };

  const vars = { '--tstk-radius': Math.max(0, radius) + 'px', '--tstk-accent-prop': accent } as CSSProperties;
  const showDemo = demo && !controlled;

  return (
    <div id={anchor} data-mech="toast-stack" className={'cg-tstack ' + className} data-theme={theme} data-decoration={decoration} data-inline={inline || undefined} data-y={y} style={vars}>
      {showDemo && (
        <div className="cg-tstack__demo">
          <button data-m="key" data-main="" ref={triggerRef} type="button" className="cg-tstack__trigger" onClick={addSample}>
            {svg('M12 5v14M5 12h14', 16)}
            {triggerLabel}
          </button>
          {inline && <p className="cg-tstack__hint">Hover or focus the stack to fan it out. Swipe a toast sideways or press Escape to dismiss it.</p>}
        </div>
      )}
      <section
        ref={regionRef}
        className="cg-tstack__region"
        aria-label={label}
        tabIndex={-1}
        onKeyDown={(e) => {
          const first = visible[0];
          if (e.key === 'Escape' && first) {
            e.preventDefault();
            dismiss(first.id, 0);
          }
        }}
        data-y={y}
        data-x={x}
        onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(true)}
        onPointerLeave={(e) => e.pointerType !== 'touch' && setHovered(false)}
        onFocus={(e) => {
          if (e.relatedTarget instanceof HTMLElement && !e.currentTarget.contains(e.relatedTarget)) cameFrom.current = e.relatedTarget;
          setFocused(true);
        }}
        onBlur={(e) => {
          if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) setFocused(false);
        }}
      >
        <ol ref={listRef} className="cg-tstack__list" data-mode={mode}>
          {newestFirst.map((t) => {
            const kind = t.kind ?? 'info';
            const i = active.indexOf(t);
            const gone = t.id in leaving;
            const hidden = !gone && i >= limit;
            const front = i === 0;
            const style = { zIndex: gone ? active.length + 1 : active.length - i, '--tstk-x': (leaving[t.id] ?? 0) * 110 + '%' } as CSSProperties;
            return (
              <li
                key={t.id}
                ref={(el) => {
                  if (!el) return;
                  nodes.current.set(t.id, el);
                  ro.current?.observe(el);
                  return () => {
                    const d = drag.current;
                    if (d?.el === el) {
                      if (el.hasPointerCapture(d.pointer)) el.releasePointerCapture(d.pointer);
                      drag.current = null;
                    }
                    // A focused toast removed from outside: send focus somewhere sensible.
                    if (el.contains(document.activeElement) && pendingFocus.current === null) pendingFocus.current = '';
                    if (nodes.current.get(t.id) === el) nodes.current.delete(t.id);
                    ro.current?.unobserve(el);
                  };
                }}
                className="cg-tstack__item"
                data-mode={mode}
                data-y={y}
                data-front={front || undefined}
                data-hidden={hidden || undefined}
                data-leaving={gone || undefined}
                data-clip={mode === 'stack' && !front && !gone ? y : undefined}
                inert={hidden || gone}
                style={style}
                onKeyDown={(e) => onItemKey(e, t.id)}
                onPointerDown={(e) => onDown(e, t.id)}
                onPointerMove={onMove}
                onPointerUp={(e) => onEnd(e, true)}
                onPointerCancel={(e) => onEnd(e, false)}
                onLostPointerCapture={(e) => onEnd(e, false)}
              >
                <div data-m="slab" className="cg-tstack__card" data-kind={kind}>
                  <span className="cg-tstack__icon" aria-hidden="true">
                    {svg(ICONS[kind])}
                  </span>
                  <div className="cg-tstack__body">
                    <p className="cg-tstack__title">
                      <span className="cg-tstack__sr">{KIND_WORD[kind] + ': '}</span>
                      {t.title}
                    </p>
                    {showDescription && t.description && <p className="cg-tstack__desc">{t.description}</p>}
                    {t.action && (
                      <button
                        type="button"
                        className="cg-tstack__action"
                        onClick={() => {
                          t.action?.onClick?.();
                          onAction?.(t);
                          dismiss(t.id, 0);
                        }}
                      >
                        <span data-m="cap" className="cg-tstack__pill">{t.action.label}</span>
                      </button>
                    )}
                  </div>
                  <button data-m="key" type="button" className="cg-tstack__close" data-close="" aria-label={'Dismiss: ' + t.title} onClick={() => dismiss(t.id, 0)}>
                    {svg('M6 6l12 12M18 6 6 18', 16)}
                  </button>
                  {showProgress && timed(t) && <span data-m="gauge" className="cg-tstack__bar" data-bar="" aria-hidden="true" />}
                </div>
              </li>
            );
          })}
        </ol>
        {active.length > 0 && (
          <div className="cg-tstack__controls" data-x={x}>
            {(anyTimed || userPaused) && (
              <button data-m="key" type="button" className="cg-tstack__pause" aria-pressed={userPaused} onClick={() => setUserPaused((p) => !p)}>
                <span data-m="cap" className="cg-tstack__pill">
                  {svg(userPaused ? 'M8 5.5v13l11-6.5z' : 'M9 5v14M15 5v14', 14)}
                  Pause
                </span>
              </button>
            )}
            {userPaused && <span data-m="note" className="cg-tstack__note">Timers paused</span>}
            {more > 0 && <span data-m="note" className="cg-tstack__note">{'+' + more + ' more'}</span>}
          </div>
        )}
      </section>
      <div ref={politeRef} className="cg-tstack__sr" role="status" aria-live="polite" />
      <div ref={alertRef} className="cg-tstack__sr" role="alert" />
    </div>
  );
}
`;export{e as default};