var e=`import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='toast-stack'] {
  --m-a: var(--tstk-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='toast-stack'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
[data-mech='toast-stack'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='toast-stack'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='toast-stack'] [data-m~='slab']:hover {
  box-shadow: 0 7px 0 var(--m-edge);
  translate: none;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/tstk text-[color:var(--tstk-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--tstk-accent:var(--cg-accent,var(--tstk-accent-prop,#ff5a1f))] [--tstk-focus:var(--cg-focus,var(--tstk-strong))] data-[theme=dark]:[--tstk-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--tstk-card:var(--cg-card,#232328)] data-[theme=dark]:[--tstk-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--tstk-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--tstk-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--tstk-strong:color-mix(in_oklab,var(--tstk-accent)_75%,#fff)] data-[theme=dark]:[--tstk-on:var(--cg-ink,#101011)] data-[theme=dark]:[--tstk-success:#5ee39a] data-[theme=dark]:[--tstk-error:#ff8a94] data-[theme=dark]:[--tstk-warning:#f7c04a] data-[theme=dark]:[--tstk-shadow:0_0_transparent] data-[theme=light]:[--tstk-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--tstk-card:var(--cg-card,#ffffff)] data-[theme=light]:[--tstk-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--tstk-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--tstk-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--tstk-strong:color-mix(in_oklab,var(--tstk-accent)_60%,#000)] data-[theme=light]:[--tstk-on:var(--cg-paper,#f4f4f5)] data-[theme=light]:[--tstk-success:#16803c] data-[theme=light]:[--tstk-error:#c42a3c] data-[theme=light]:[--tstk-warning:#9a5800] data-[theme=light]:[--tstk-shadow:0_0_transparent] data-[inline]:relative data-[inline]:box-border data-[inline]:grid data-[inline]:content-start data-[inline]:justify-items-center data-[inline]:w-full data-[inline]:min-h-[480px] data-[inline]:py-7 data-[inline]:px-4     data-[inline]:isolate data-[inline]:data-[y=top]:content-end data-[inline]:before:content-[''] data-[inline]:before:absolute data-[inline]:before:inset-0 data-[inline]:before:-z-10 data-[inline]:before:rounded-[inherit] data-[inline]:before:pointer-events-none  data-[decoration=none]:before:hidden forced-colors:before:hidden",
  demo: "grid justify-items-center gap-2.5 max-w-[34ch] text-center",
  trigger: "inline-flex items-center gap-2 min-h-11 px-[18px] py-0 border-0 rounded-[10px] bg-[color:var(--tstk-strong)] text-[color:var(--tstk-on)] [font:600_14px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:transform_.2s_cubic-bezier(0.2,0.8,0.2,1)] hover:[transform:translateY(-1px)] active:[transform:translateY(1px)] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--tstk-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",
  hint: "m-0 text-[color:var(--tstk-muted)] text-[13px] leading-normal",
  region: "group/region fixed z-[1000] box-border flex flex-col gap-1 w-[min(380px,calc(100vw-32px))] pointer-events-none focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--tstk-focus)] group-data-[inline]/tstk:absolute group-data-[inline]/tstk:z-[2] group-data-[inline]/tstk:w-[min(380px,calc(100%-32px))] data-[y=bottom]:bottom-4 data-[y=top]:top-4 data-[x=left]:left-4 data-[x=right]:right-4 data-[x=center]:left-1/2 data-[x=center]:[translate:-50%_0]",
  list: "relative flex flex-col gap-2.5 m-0 p-0 list-none pointer-events-auto data-[mode=stack]:block data-[mode=stack]:h-[var(--tstk-hc,0px)] data-[mode=fan]:block data-[mode=fan]:h-[var(--tstk-he,0px)]",
  item: "group/item relative [touch-action:pan-y] [-webkit-tap-highlight-color:transparent] not-data-[mode=list]:absolute not-data-[mode=list]:left-0 not-data-[mode=list]:right-0 data-[mode=stack]:[transform:translateY(var(--tstk-c,0px))_scale(var(--tstk-s,1))] data-[mode=fan]:[transform:translateY(var(--tstk-e,0px))] not-data-[leaving]:[translate:var(--tstk-sx,0px)_0] not-data-[mode=list]:not-data-[clip]:[clip-path:inset(-48px)] data-[mode=stack]:not-data-[dragging]:[transition:transform_.45s_cubic-bezier(0.2,0.8,0.2,1),translate_.3s_cubic-bezier(0.2,0.8,0.2,1),scale_.3s_ease,opacity_.3s_ease,clip-path_0s_linear_.45s] data-[mode=fan]:not-data-[dragging]:[transition:transform_.45s_cubic-bezier(0.2,0.8,0.2,1),translate_.3s_cubic-bezier(0.2,0.8,0.2,1),scale_.3s_ease,opacity_.3s_ease,clip-path_0s_linear_0s] data-[dragging]:[transition:transform_.45s_cubic-bezier(0.2,0.8,0.2,1),opacity_.3s_ease] data-[dragging]:select-none data-[dragging]:cursor-grabbing data-[y=bottom]:bottom-0 data-[y=bottom]:origin-[50%_0] data-[y=top]:top-0 data-[y=top]:origin-[50%_100%] data-[clip=bottom]:[clip-path:inset(-48px_-48px_max(0px,calc(100%-var(--tstk-fh,100%)))_-48px)] data-[clip=top]:[clip-path:inset(max(0px,calc(100%-var(--tstk-fh,100%)))_-48px_-48px_-48px)] data-[hidden]:opacity-0 data-[hidden]:pointer-events-none data-[leaving]:opacity-0 data-[leaving]:[scale:.96] data-[leaving]:[translate:calc(var(--tstk-sx,0px)+var(--tstk-x,0px))_0] data-[leaving]:pointer-events-none starting:not-data-[mode=list]:opacity-0 starting:not-data-[mode=list]:data-[y=bottom]:[translate:0_24px] starting:not-data-[mode=list]:data-[y=top]:[translate:0_-24px] motion-reduce:[transition:none]!",
  card: "[--tstk-kind:var(--tstk-strong)] data-[kind=success]:[--tstk-kind:var(--tstk-success)] data-[kind=error]:[--tstk-kind:var(--tstk-error)] data-[kind=warning]:[--tstk-kind:var(--tstk-warning)] relative box-border grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 pt-3 pr-1 pb-3 pl-3.5 overflow-hidden border border-[color:var(--tstk-border)] rounded-[var(--tstk-radius)] bg-[color:var(--tstk-card)] text-[color:var(--tstk-fg)] [box-shadow:var(--tstk-shadow)] opacity-[var(--tstk-so,1)] before:content-[''] before:absolute before:inset-0 before:pointer-events-none  group-data-[decoration=none]/tstk:before:hidden forced-colors:before:hidden forced-colors:border-[CanvasText] *:[transition:opacity_.25s_ease] motion-reduce:*:[transition:none] group-data-[clip]/item:*:opacity-0",
  icon: "relative grid place-items-center size-[34px] mt-[5px] rounded-[10px] bg-[color-mix(in_oklab,var(--tstk-kind)_15%,var(--tstk-card))] text-[color:var(--tstk-kind)] forced-colors:border forced-colors:border-[CanvasText]",
  body: "relative min-w-0 pt-1.5 px-0 pb-0.5",
  title: "m-0 [font:600_14.5px/1.4_var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] tracking-[-0.005em] [overflow-wrap:anywhere]",
  desc: "mt-[3px] mx-0 mb-0 text-[color:var(--tstk-muted)] text-[13.5px] leading-[1.45] [overflow-wrap:anywhere]",
  action: "group/btn inline-flex items-center min-h-11 mt-0.5 mx-0 -mb-1.5 p-0 border-0 bg-transparent text-inherit [font:inherit] cursor-pointer focus-visible:outline-none",
  actionPill: "inline-flex items-center gap-1.5 py-[7px] px-3.5 rounded-[10px] bg-[color:var(--tstk-strong)] text-[color:var(--tstk-on)] [font:600_13px/1.2_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [transition:transform_.2s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] group-hover/btn:[transform:translateY(-1px)] group-focus-visible/btn:outline-2 group-focus-visible/btn:outline-offset-2 group-focus-visible/btn:outline-[color:var(--tstk-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",
  close: "relative grid place-items-center size-11 p-0 border-0 rounded-[10px] bg-transparent text-[color:var(--tstk-muted)] cursor-pointer hover:text-[color:var(--tstk-fg)] hover:bg-[color-mix(in_oklab,var(--tstk-fg)_7%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--tstk-focus)]",
  bar: "absolute left-3.5 right-3.5 bottom-0 h-0.5 rounded-[2px] bg-[color:var(--tstk-kind)] opacity-75 origin-left pointer-events-none motion-reduce:hidden forced-colors:bg-[CanvasText]",
  controls: "flex flex-wrap items-center justify-end gap-x-3 gap-y-0.5 pointer-events-auto data-[x=left]:justify-start data-[x=center]:justify-center group-data-[y=top]/region:order-first",
  pause: "group/btn inline-flex items-center min-h-11 m-0 p-0 border-0 bg-transparent text-inherit [font:inherit] cursor-pointer focus-visible:outline-none",
  pausePill: "inline-flex items-center gap-1.5 py-1.5 px-3 rounded-[10px] border border-[color:var(--tstk-border)] bg-[color:var(--tstk-card)] text-[color:var(--tstk-fg)] [font:600_13px/1.2_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [transition:transform_.2s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] group-hover/btn:[transform:translateY(-1px)] group-focus-visible/btn:outline-2 group-focus-visible/btn:outline-offset-2 group-focus-visible/btn:outline-[color:var(--tstk-focus)] group-aria-pressed/btn:border-[color:var(--tstk-strong)] group-aria-pressed/btn:bg-[color:var(--tstk-strong)] group-aria-pressed/btn:text-[color:var(--tstk-on)] forced-colors:border-[ButtonText] forced-colors:group-aria-pressed/btn:[forced-color-adjust:none] forced-colors:group-aria-pressed/btn:bg-[Highlight] forced-colors:group-aria-pressed/btn:text-[HighlightText]",
  note: "py-1 px-2 rounded-[10px] bg-[color:var(--tstk-card)] text-[color:var(--tstk-muted)] text-[13px] tabular-nums forced-colors:border forced-colors:border-[ButtonText]",
  sr: "sr-only",
};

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
    <div id={anchor} data-mech="toast-stack" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-inline={inline || undefined} data-y={y} style={vars}>
      {showDemo && (
        <div className={C.demo}>
          <button data-m="key" data-main="" ref={triggerRef} type="button" className={C.trigger} onClick={addSample}>
            {svg('M12 5v14M5 12h14', 16)}
            {triggerLabel}
          </button>
          {inline && <p className={C.hint}>Hover or focus the stack to fan it out. Swipe a toast sideways or press Escape to dismiss it.</p>}
        </div>
      )}
      <section
        ref={regionRef}
        className={C.region}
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
        <ol ref={listRef} className={C.list} data-mode={mode}>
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
                className={C.item}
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
                <div data-m="slab" className={C.card} data-kind={kind}>
                  <span className={C.icon} aria-hidden="true">
                    {svg(ICONS[kind])}
                  </span>
                  <div className={C.body}>
                    <p className={C.title}>
                      <span className={C.sr}>{KIND_WORD[kind] + ': '}</span>
                      {t.title}
                    </p>
                    {showDescription && t.description && <p className={C.desc}>{t.description}</p>}
                    {t.action && (
                      <button
                        type="button"
                        className={C.action}
                        onClick={() => {
                          t.action?.onClick?.();
                          onAction?.(t);
                          dismiss(t.id, 0);
                        }}
                      >
                        <span data-m="cap" className={C.actionPill}>{t.action.label}</span>
                      </button>
                    )}
                  </div>
                  <button data-m="key" type="button" className={C.close} data-close="" aria-label={'Dismiss: ' + t.title} onClick={() => dismiss(t.id, 0)}>
                    {svg('M6 6l12 12M18 6 6 18', 16)}
                  </button>
                  {showProgress && timed(t) && <span data-m="gauge" className={C.bar} data-bar="" aria-hidden="true" />}
                </div>
              </li>
            );
          })}
        </ol>
        {active.length > 0 && (
          <div className={C.controls} data-x={x}>
            {(anyTimed || userPaused) && (
              <button data-m="key" type="button" className={C.pause} aria-pressed={userPaused} onClick={() => setUserPaused((p) => !p)}>
                <span data-m="cap" className={C.pausePill}>
                  {svg(userPaused ? 'M8 5.5v13l11-6.5z' : 'M9 5v14M15 5v14', 14)}
                  Pause
                </span>
              </button>
            )}
            {userPaused && <span data-m="note" className={C.note}>Timers paused</span>}
            {more > 0 && <span data-m="note" className={C.note}>{'+' + more + ' more'}</span>}
          </div>
        )}
      </section>
      <div ref={politeRef} className={C.sr} role="status" aria-live="polite" />
      <div ref={alertRef} className={C.sr} role="alert" />
    <style>{mech}</style></div>
  );
}
`;export{e as default};