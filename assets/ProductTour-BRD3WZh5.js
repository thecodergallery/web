var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='product-tour'] {
  --m-a: var(--pt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='product-tour'][data-theme='light'] {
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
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
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
[data-mech='product-tour'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='product-tour'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface TourStep {
  /** Matches a data-tour="…" attribute inside the tour's screen. */
  target: string;
  title: string;
  body: string;
  /** Where the popover prefers to sit on wide containers. Narrow containers always use below (or above). */
  placement?: 'auto' | 'top' | 'bottom' | 'left' | 'right';
}

/**
 * ProductTour — a guided tour over an app screen. A rose-gold spotlight
 * cut-out glides from step to step while a non-modal popover explains each
 * stop, with Next, Back and Skip, a step counter and Esc to leave. Ships with
 * a sample dashboard; pass your own screen as children with data-tour keys.
 */
export interface ProductTourProps {
  /** The stops. Each names a data-tour key inside the screen. Defaults to a sample tour. */
  steps?: TourStep[];
  /** Your own screen. Mark spots with data-tour="key". Defaults to a sample dashboard. */
  children?: ReactNode;
  /** Start the tour after mount. It does not move focus away from where the visitor is. */
  autoStart?: boolean;
  /** Called with the index and step each time a step opens. */
  onStepChange?: (index: number, step: TourStep) => void;
  /** Called when the tour ends: true after the last step, false when skipped or closed with Esc. */
  onFinish?: (completed: boolean) => void;
  eyebrow?: string;
  /** Heading; also names the region. */
  title?: string;
  text?: string;
  /** Pill next to the eyebrow. Empty hides it. */
  note?: string;
  startLabel?: string;
  /** Shown instead of the Start button when there are no steps. */
  emptyText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Sample tour: replace it with your own steps. */
const SAMPLE_STEPS: TourStep[] = [
  { target: 'search', title: 'Find anything', body: 'Search reports, customers and settings from one field. Press / anywhere to jump here.' },
  { target: 'create', title: 'Start a report', body: 'Build a new report from a blank page or a template. Drafts save as you type.' },
  { target: 'stats', title: 'Your numbers at a glance', body: 'The three figures that matter most, compared with the period before.' },
  { target: 'chart', title: 'Spot the trend', body: 'Weekly sign-ups for the range you picked. Change the range with the chips above.' },
  { target: 'activity', title: 'See what changed', body: 'The latest edits, comments and invites from your team, newest first.' },
];

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/tour relative box-border grid gap-4 w-full min-w-0 p-[clamp(12px,3vw,24px)] border border-[color:var(--pt-border)] rounded-[16px] bg-[color:var(--pt-bg)] text-[color:var(--pt-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left overflow-hidden isolate [--pt-accent:var(--cg-accent,var(--pt-accent-prop,#ff5a1f))] [--pt-focus:var(--cg-focus,var(--pt-strong))] [--pt-ink:var(--cg-on-accent,oklch(from_var(--pt-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] data-[theme=dark]:[--pt-bg:var(--cg-card,#232328)] data-[theme=dark]:[--pt-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--pt-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--pt-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--pt-app:color-mix(in_oklab,var(--pt-fg)_3%,var(--pt-bg))] data-[theme=dark]:[--pt-panel:color-mix(in_oklab,var(--pt-fg)_6%,var(--pt-bg))] data-[theme=dark]:[--pt-pop:color-mix(in_oklab,var(--pt-fg)_5%,var(--pt-bg))] data-[theme=dark]:[--pt-strong:var(--pt-accent)] data-[theme=dark]:[--pt-on-strong:var(--pt-ink)] data-[theme=dark]:[--pt-dim:rgb(5_4_6/0.66)] data-[theme=light]:[--pt-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--pt-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--pt-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--pt-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--pt-app:color-mix(in_oklab,var(--pt-fg)_3%,var(--pt-bg))] data-[theme=light]:[--pt-panel:var(--pt-bg)] data-[theme=light]:[--pt-pop:var(--pt-bg)] data-[theme=light]:[--pt-strong:color-mix(in_oklab,var(--pt-accent)_48%,#1f0d12)] data-[theme=light]:[--pt-on-strong:#ffffff] data-[theme=light]:[--pt-dim:rgb(27_20_24/0.5)]",
  bar: "flex flex-wrap items-end justify-between gap-x-6 gap-y-3.5",
  intro: "flex-[1_1_260px] min-w-0",
  eyebrow: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-0 mx-0 mb-2 text-[color:var(--pt-strong)] [font:600_13px/1.3_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] ",
  note: "py-[3px] px-2 border border-[color:var(--pt-border)] rounded-[10px] text-[color:var(--pt-muted)] text-[13px] tracking-[0.06em]",
  title: "m-0 [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[clamp(22px,3.2vw,30px)] font-[650] leading-[1.15] tracking-[-0.02em] [overflow-wrap:anywhere]",
  text: "mt-2 mx-0 mb-0 text-[color:var(--pt-muted)] text-[15px] leading-normal [overflow-wrap:anywhere]",
  start: "inline-flex items-center justify-center gap-2 min-h-11 max-w-full py-0 px-[18px] border-0 rounded-[10px] [font:inherit] text-[15px] font-semibold cursor-pointer [transition:transform_.2s_ease] [overflow-wrap:anywhere] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] bg-[var(--pt-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--pt-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--pt-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--pt-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--pt-accent),#000_48%)] active:[translate:0_3px]",
  empty: "m-0 py-2.5 px-3.5 border border-dashed border-[color:var(--pt-border)] rounded-[10px] text-[color:var(--pt-muted)] text-sm",
  stage: "relative min-w-0 rounded-[16px]",
  clip: "absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none",
  spot: "absolute top-0 left-0 w-0 h-0 box-border border-2 border-solid border-[color:var(--pt-strong)] rounded-[10px] [box-shadow:0_0_0_9999px_var(--pt-dim)] group-data-[decoration=none]/tour:border-transparent origin-top-left opacity-0 group-data-[active]/tour:opacity-100 [transition:opacity_.3s_ease,transform_.55s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] forced-colors:border-[3px]",
  probe: "absolute left-0 w-full top-0 h-0 invisible pointer-events-none scroll-m-4",
  pop: "absolute top-0 left-0 box-border flex flex-col gap-2 w-[min(320px,calc(100%-24px))] p-4 border border-[color:var(--pt-border)] border-t-[3px] border-t-[color:var(--pt-strong)] rounded-[16px] bg-[color:var(--pt-pop)] text-[color:var(--pt-fg)] overflow-y-auto [contain:inline-size] [transition:opacity_.25s_ease,transform_.5s_cubic-bezier(0.2,0.8,0.2,1)] starting:opacity-0 [&[hidden]]:hidden focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pt-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText]",
  meta: "flex items-center gap-3",
  count: "flex-none text-[color:var(--pt-strong)] [font:600_13px/1.2_var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.06em] tabular-nums",
  track: "relative flex-1 h-[3px] rounded-[3px] bg-[color:var(--pt-border)] overflow-hidden",
  fill: "absolute inset-0 rounded-[inherit] bg-[color:var(--pt-strong)] origin-left [transition:transform_.45s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  ptitle: "mt-0.5 mx-0 mb-0 [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-lg font-[650] leading-[1.25] tracking-[-0.01em] [overflow-wrap:anywhere]",
  pbody: "m-0 text-[color:var(--pt-muted)] text-sm leading-[1.55] [overflow-wrap:anywhere]",
  actions: "flex flex-wrap items-center gap-2 mt-1.5",
  skip: "min-w-11 min-h-11 mr-auto py-0 px-2.5 border-0 rounded-[10px] bg-transparent text-[color:var(--pt-muted)] [font:inherit] text-sm font-semibold cursor-pointer hover:text-[color:var(--pt-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)]",
  back: "min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:var(--pt-border)] rounded-[10px] bg-transparent text-[color:var(--pt-fg)] [font:inherit] text-sm font-semibold cursor-pointer aria-disabled:text-[color:var(--pt-muted)] aria-disabled:cursor-not-allowed aria-disabled:border-dashed forced-colors:aria-disabled:text-[GrayText] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)]",
  next: "min-w-11 min-h-11 py-0 px-[18px] border-0 rounded-[10px] bg-[color:var(--pt-strong)] text-[color:var(--pt-on-strong)] [font:inherit] text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pt-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",
  app: "@container grid border border-[color:var(--pt-border)] rounded-[16px] bg-[color:var(--pt-app)] text-[color:var(--pt-fg)] text-[13px] leading-[1.35] overflow-hidden",
  top: "flex flex-wrap items-center gap-2.5 py-3 px-3.5 border-b border-[color:var(--pt-border)]",
  brand: "inline-flex items-center gap-2 min-w-0 font-[650]",
  mark: "flex-none w-5 h-5 rounded-[6px] bg-[color:var(--pt-strong)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  search: "inline-flex items-center gap-2 flex-[1_1_160px] min-w-0 min-h-[34px] py-0 pr-2 pl-2.5 border border-[color:var(--pt-border)] rounded-[10px] bg-[color:var(--pt-panel)] text-[color:var(--pt-muted)] @max-[440px]:order-5 @max-[440px]:basis-full",
  grow: "flex-1 min-w-0 overflow-hidden text-ellipsis whitespace-nowrap",
  kbd: "flex-none min-w-[18px] py-px px-[5px] border border-[color:var(--pt-border)] rounded-[6px] text-[color:var(--pt-muted)] [font:500_13px/1.3_var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] text-center @max-[440px]:hidden",
  newBtn: "inline-flex items-center gap-1.5 min-h-[34px] py-0 px-3 rounded-[10px] bg-[color:var(--pt-strong)] text-[color:var(--pt-on-strong)] font-semibold whitespace-nowrap @max-[440px]:ml-auto",
  avatar: "grid place-items-center flex-none w-[34px] h-[34px] border border-[color:var(--pt-border)] rounded-full bg-[color:var(--pt-panel)] text-[13px] font-[650] tracking-[0.04em]",
  body: "grid grid-cols-[168px_minmax(0,1fr)] @max-[640px]:grid-cols-[minmax(0,1fr)]",
  side: "flex flex-col gap-1 py-3 px-2.5 border-r border-[color:var(--pt-border)] @max-[640px]:flex-row @max-[640px]:flex-wrap @max-[640px]:py-2 @max-[640px]:border-r-0 @max-[640px]:border-b",
  nav: "flex items-center gap-2 min-h-8 py-0 px-2.5 rounded-[10px] text-[color:var(--pt-muted)] data-[current]:bg-[color:var(--pt-panel)] data-[current]:text-[color:var(--pt-fg)] data-[current]:font-semibold data-[current]:[box-shadow:inset_2px_0_0_var(--pt-strong)]",
  main: "grid gap-3 min-w-0 p-3.5",
  head: "flex flex-wrap items-center gap-x-3 gap-y-2",
  h: "mr-auto [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[17px] font-[650]",
  chips: "inline-flex gap-1 p-[3px] border border-[color:var(--pt-border)] rounded-[10px]",
  chip: "py-1 px-[9px] rounded-[6px] text-[color:var(--pt-muted)] text-[13px] whitespace-nowrap data-[on]:bg-[color:var(--pt-panel)] data-[on]:text-[color:var(--pt-fg)] data-[on]:font-semibold",
  exportBtn: "inline-flex items-center gap-1.5 min-h-[30px] py-0 px-2.5 border border-[color:var(--pt-border)] rounded-[10px] text-[color:var(--pt-fg)]",
  stats: "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2.5 @max-[440px]:grid-cols-[minmax(0,1fr)]",
  stat: "flex flex-col gap-1 min-w-0 p-3 border border-[color:var(--pt-border)] rounded-[10px] bg-[color:var(--pt-panel)]",
  panel: "flex flex-col gap-1 min-w-0 p-3 border border-[color:var(--pt-border)] rounded-[10px] bg-[color:var(--pt-panel)]",
  label: "text-[color:var(--pt-muted)] text-[13px]",
  value: "[font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[22px] font-[650] tracking-[-0.02em] tabular-nums",
  delta: "text-[color:var(--pt-muted)] text-[13px] [overflow-wrap:anywhere]",
  split: "grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-2.5 @max-[640px]:grid-cols-[minmax(0,1fr)]",
  bars: "flex items-end gap-[8%] h-[92px] mt-2 py-0 px-1 border-b border-[color:var(--pt-border)]",
  col: "flex-1 rounded-t-[6px] bg-[color-mix(in_oklab,var(--pt-strong)_38%,var(--pt-panel))] data-[peak]:bg-[color:var(--pt-strong)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText] forced-colors:data-[peak]:bg-[Highlight]",
  days: "flex gap-[8%] pt-1 px-1 pb-0 text-[color:var(--pt-muted)] text-[13px] *:flex-1 *:text-center",
  item: "flex items-baseline gap-2 py-1.5 px-0 border-t border-[color:var(--pt-border)] [overflow-wrap:anywhere]",
  dot: "flex-none w-[7px] h-[7px] rounded-full bg-[color:var(--pt-strong)] [transform:translateY(-1px)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  foot: "flex items-center justify-between gap-2.5 text-[color:var(--pt-muted)] text-[13px]",
  help: "inline-flex items-center gap-1.5 min-h-[30px] py-0 px-2.5 border border-[color:var(--pt-border)] rounded-[10px] text-[color:var(--pt-fg)]",
  sr: "absolute w-px h-px -m-px p-0 overflow-hidden [clip-path:inset(50%)] whitespace-nowrap border-0",
};

const PAD = 12;
const GAP = 14;
const SPOT_PAD = 6;
const POP_W = 320;
const NARROW = 560;

const icon = (d: string, size = 16) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const BARS = [42, 58, 50, 71, 64, 86, 78];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function SampleScreen() {
  return (
    <div className={C.app} role="group" aria-label="Sample app screen">
      <div className={C.top}>
        <span className={C.brand}>
          <span className={C.mark} aria-hidden="true" />
          Sample workspace
        </span>
        <span className={C.search} data-tour="search">
          {icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4', 15)}
          <span className={C.grow}>Search reports…</span>
          <kbd data-m="cap" className={C.kbd}>/</kbd>
        </span>
        <span data-m="main" className={C.newBtn} data-tour="create">
          {icon('M12 5v14M5 12h14', 15)}
          New report
        </span>
        <span className={C.avatar} data-tour="profile">
          AK
        </span>
      </div>
      <div className={C.body}>
        <div className={C.side} data-tour="nav">
          <span className={C.nav} data-current="">
            {icon('M4 11 12 4l8 7M6 10v10h12V10', 15)}
            Overview
          </span>
          <span className={C.nav}>
            {icon('M6 4h12v16H6zM9 8h6M9 12h6M9 16h3', 15)}
            Reports
          </span>
          <span className={C.nav}>
            {icon('M16 19a4 4 0 0 0-8 0M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 15)}
            Customers
          </span>
          <span className={C.nav}>
            {icon('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 12h2M18 12h2M12 4v2M12 18v2', 15)}
            Settings
          </span>
        </div>
        <div className={C.main}>
          <div className={C.head}>
            <span className={C.h}>Overview</span>
            <span className={C.chips} data-tour="filters">
              <span data-m="cap" className={C.chip} data-on="">7 days</span>
              <span data-m="cap" className={C.chip}>30 days</span>
              <span data-m="cap" className={C.chip}>Year</span>
            </span>
            <span className={C.exportBtn} data-tour="export">
              {icon('M12 4v11m0 0 4-4m-4 4-4-4M5 20h14', 15)}
              Export
            </span>
          </div>
          <div className={C.stats} data-tour="stats">
            <span data-m="slab" className={C.stat}>
              <span className={C.label}>Visitors</span>
              <span className={C.value}>12.4k</span>
              <span className={C.delta}>+8% vs last week</span>
            </span>
            <span data-m="slab" className={C.stat}>
              <span className={C.label}>Sign-ups</span>
              <span className={C.value}>864</span>
              <span className={C.delta}>+12% vs last week</span>
            </span>
            <span data-m="slab" className={C.stat}>
              <span className={C.label}>Churn</span>
              <span className={C.value}>1.9%</span>
              <span className={C.delta}>−0.3 pts vs last week</span>
            </span>
          </div>
          <div className={C.split}>
            <div className={C.panel} data-tour="chart">
              <span className={C.label}>Weekly sign-ups</span>
              <span className={C.bars} aria-hidden="true">
                {BARS.map((h, i) => (
                  <span key={i} className={C.col} style={{ height: h + '%' }} data-peak={i === 5 ? '' : undefined} />
                ))}
              </span>
              <span className={C.days} aria-hidden="true">
                {DAYS.map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </span>
            </div>
            <div className={C.panel} data-tour="activity">
              <span className={C.label}>Recent activity</span>
              <span className={C.item}>
                <span className={C.dot} aria-hidden="true" />
                Mira edited “Q3 summary”
              </span>
              <span className={C.item}>
                <span className={C.dot} aria-hidden="true" />
                Leo commented on “Pricing test”
              </span>
              <span className={C.item}>
                <span className={C.dot} aria-hidden="true" />
                Sam invited two teammates
              </span>
            </div>
          </div>
          <div className={C.foot}>
            <span>Sample data</span>
            <span className={C.help} data-tour="help">
              {icon('M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01', 15)}
              Help
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const fit = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const round = (n: number) => Math.round(n * 10) / 10;

export default function ProductTour({
  steps = SAMPLE_STEPS,
  children,
  autoStart = false,
  onStepChange,
  onFinish,
  eyebrow = 'Product tour',
  title = 'Take the two-minute tour',
  text = 'A few quick stops around the screen below.',
  note = 'Sample app',
  startLabel = 'Start tour',
  emptyText = 'No tour steps yet.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: ProductTourProps) {
  const uid = useId();
  const [step, setStep] = useState(-1);
  const [announce, setAnnounce] = useState('');
  const count = steps.length;
  const index = step < 0 || !count ? -1 : Math.min(step, count - 1);
  const active = index >= 0;
  const current = active ? steps[index] : undefined;

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const prevRect = useRef<Rect | null>(null);
  const lastIndex = useRef(-1);
  const focusOnOpen = useRef(false);
  const scrollOnStep = useRef(false);
  const lastSize = useRef('');

  const titleId = uid + '-t';
  const popTitleId = uid + '-pt';
  const popBodyId = uid + '-pb';

  /** Measures the target inside the stage and moves the spotlight and popover. */
  const place = (animate: boolean) => {
    const stage = stageRef.current;
    const spot = spotRef.current;
    const pop = popRef.current;
    const probe = probeRef.current;
    const s = index >= 0 ? steps[index] : undefined;
    if (!stage || !spot || !pop || !probe || !s) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    lastSize.current = sw + 'x' + sh;
    const box = stage.getBoundingClientRect();
    let el: Element | null = null;
    try {
      const where = '[data-tour="' + CSS.escape(s.target) + '"]';
      el = stage.querySelector(where);
    } catch {
      el = null;
    }
    let r: Rect;
    if (el) {
      const t = el.getBoundingClientRect();
      const x = fit(t.left - box.left - SPOT_PAD, 2, sw - 2);
      const y = fit(t.top - box.top - SPOT_PAD, 2, sh - 2);
      r = { x, y, w: Math.max(8, fit(t.right - box.left + SPOT_PAD, 2, sw - 2) - x), h: Math.max(8, fit(t.bottom - box.top + SPOT_PAD, 2, sh - 2) - y) };
    } else {
      r = { x: PAD, y: PAD, w: Math.max(8, sw - PAD * 2), h: Math.max(8, sh - PAD * 2) };
    }
    r = { x: round(r.x), y: round(r.y), w: round(r.w), h: round(r.h) };

    // Spotlight: size set at once, the move glides as a transform (FLIP). Reduced motion turns the transition off in CSS.
    const prev = prevRect.current;
    const to = 'translate(' + r.x + 'px,' + r.y + 'px)';
    spot.style.width = r.w + 'px';
    spot.style.height = r.h + 'px';
    const sx = prev ? prev.w / r.w : 1;
    const sy = prev ? prev.h / r.h : 1;
    if (animate && prev && sx > 0.2 && sx < 5 && sy > 0.2 && sy < 5) {
      spot.style.transitionProperty = 'opacity';
      spot.style.transform = 'translate(' + prev.x + 'px,' + prev.y + 'px) scale(' + sx + ',' + sy + ')';
      void spot.offsetWidth;
      spot.style.transitionProperty = '';
      spot.style.transform = to;
    } else {
      spot.style.transitionProperty = 'opacity';
      spot.style.transform = to;
      void spot.offsetWidth;
      spot.style.transitionProperty = '';
    }
    prevRect.current = r;

    // Popover: below or above on narrow containers, otherwise the step's side or the first that fits. Always clamped inside.
    const pw = Math.max(120, Math.min(POP_W, sw - PAD * 2));
    pop.style.width = pw + 'px';
    pop.style.maxHeight = Math.max(140, sh - PAD * 2) + 'px';
    const ph = pop.offsetHeight;
    const room = {
      bottom: r.y + r.h + GAP + ph <= sh - PAD,
      top: r.y - GAP - ph >= PAD,
      right: r.x + r.w + GAP + pw <= sw - PAD,
      left: r.x - GAP - pw >= PAD,
    };
    const wanted = s.placement && s.placement !== 'auto' ? s.placement : null;
    const order: (keyof typeof room)[] = sw < NARROW ? ['bottom', 'top'] : wanted ? [wanted, 'bottom', 'right', 'left', 'top'] : ['bottom', 'right', 'left', 'top'];
    const side = el ? order.find((k) => room[k]) ?? 'bottom' : 'center';
    let px = r.x + r.w / 2 - pw / 2;
    let py = r.y + r.h + GAP;
    if (side === 'top') py = r.y - GAP - ph;
    else if (side === 'right' || side === 'left') {
      px = side === 'right' ? r.x + r.w + GAP : r.x - GAP - pw;
      py = r.y + r.h / 2 - ph / 2;
    } else if (side === 'center') py = sh / 2 - ph / 2;
    px = round(fit(px, PAD, Math.max(PAD, sw - pw - PAD)));
    py = round(fit(py, PAD, Math.max(PAD, sh - ph - PAD)));
    pop.dataset['side'] = side;
    const pto = 'translate(' + px + 'px,' + py + 'px)';
    if (animate) pop.style.transform = pto;
    else {
      pop.style.transitionProperty = 'opacity';
      pop.style.transform = pto;
      void pop.offsetWidth;
      pop.style.transitionProperty = '';
    }

    // An unmoved box covering target and popover, so scrolling can bring both into view mid-glide.
    const top = Math.min(r.y, py);
    const bottom = Math.max(r.y + r.h, py + ph);
    // When both do not fit on the screen, the buttons in the popover matter most.
    const both = bottom - top <= window.innerHeight - 24;
    probe.style.top = (both ? top : py) + 'px';
    probe.style.height = (both ? bottom - top : ph) + 'px';
  };

  const placeRef = useRef(place);
  useLayoutEffect(() => {
    placeRef.current = place;
  });

  useLayoutEffect(() => {
    const changed = lastIndex.current !== index;
    lastIndex.current = index;
    if (index < 0) {
      prevRect.current = null;
      return;
    }
    placeRef.current(changed && prevRect.current !== null);
    if (!changed) return;
    const pop = popRef.current;
    if (focusOnOpen.current && pop) {
      focusOnOpen.current = false;
      pop.focus({ preventScroll: true });
    }
    if (scrollOnStep.current) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      probeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }
    // The latest place() is read from its ref; index and steps are what matter here.
  }, [index, steps]);

  // Re-measure when the stage or the screen inside it changes size.
  useEffect(() => {
    const stage = stageRef.current;
    if (!active || !stage) return;
    const ro = new ResizeObserver(() => {
      if (stage.clientWidth + 'x' + stage.clientHeight !== lastSize.current) placeRef.current(false);
    });
    ro.observe(stage);
    const screen = stage.firstElementChild;
    if (screen) ro.observe(screen);
    return () => ro.disconnect();
  }, [active]);

  const go = (i: number) => {
    const s = steps[i];
    if (!s) return;
    scrollOnStep.current = true;
    setStep(i);
    setAnnounce('Step ' + (i + 1) + ' of ' + count + ': ' + s.title);
    onStepChange?.(i, s);
  };

  const start = () => {
    const s = steps[0];
    if (!s) return;
    if (index === 0) {
      popRef.current?.focus();
      return;
    }
    focusOnOpen.current = true;
    scrollOnStep.current = true;
    setStep(0);
    setAnnounce('');
    onStepChange?.(0, s);
  };

  const end = (completed: boolean) => {
    const root = rootRef.current;
    const a = document.activeElement;
    if (!a || a === document.body || (root && root.contains(a))) startRef.current?.focus({ preventScroll: true });
    setStep(-1);
    setAnnounce(completed ? 'Tour finished.' : 'Tour closed.');
    onFinish?.(completed);
  };

  const endRef = useRef(end);
  useLayoutEffect(() => {
    endRef.current = end;
  });

  // Esc ends the tour while focus is in the component or nowhere in particular.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;
      const a = document.activeElement;
      const root = rootRef.current;
      if (a && a !== document.body && !(root && root.contains(a))) return;
      e.preventDefault();
      endRef.current(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  // Optional start after mount (once, after the first paint); focus stays where the visitor is.
  const autoDone = useRef(false);
  useEffect(() => {
    const first = steps[0];
    if (!autoStart || autoDone.current || !first) return;
    const raf = requestAnimationFrame(() => {
      autoDone.current = true;
      focusOnOpen.current = false;
      scrollOnStep.current = false;
      setStep(0);
      onStepChange?.(0, first);
    });
    return () => cancelAnimationFrame(raf);
  }, [autoStart, steps, onStepChange]);

  const next = () => (index >= count - 1 ? end(true) : go(index + 1));
  const back = () => {
    if (index > 0) go(index - 1);
  };

  const onPopKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      back();
    }
  };

  const vars = { '--pt-accent-prop': accent } as CSSProperties;
  const last = index === count - 1;
  const progress = { transform: 'scaleX(' + (active ? (index + 1) / count : 0) + ')' } as CSSProperties;

  return (
    <section data-m="pane" id={id} data-mech="product-tour"
      ref={rootRef}
      className={C.root + ' ' + className}
      data-theme={theme}
      data-decoration={decoration}
      data-active={active || undefined}
      style={vars}
      aria-labelledby={titleId}
    >
      <div className={C.bar}>
        <div className={C.intro}>
          <p className={C.eyebrow}>
            <span>{eyebrow}</span>
            {note && <span data-m="tag" className={C.note}>{note}</span>}
          </p>
          <h2 id={titleId} className={C.title}>
            {title}
          </h2>
          {text && <p className={C.text}>{text}</p>}
        </div>
        {count > 0 ? (
          <button data-m="main" ref={startRef} type="button" className={C.start} onClick={start}>
            {icon('M8 5.5v13l10.5-6.5z')}
            <span>{startLabel}</span>
          </button>
        ) : (
          <p className={C.empty}>{emptyText}</p>
        )}
      </div>

      <div ref={stageRef} className={C.stage}>
        {children ?? <SampleScreen />}
        <div className={C.clip} aria-hidden="true">
          <div ref={spotRef} className={C.spot} />
        </div>
        <div ref={probeRef} className={C.probe} aria-hidden="true" />
        <div data-m="drop"
          ref={popRef}
          className={C.pop}
          role="dialog"
          aria-labelledby={popTitleId}
          aria-describedby={popBodyId}
          tabIndex={-1}
          hidden={!active}
          onKeyDown={onPopKey}
        >
          <div className={C.meta}>
            <span className={C.count}><MechDrum text={String(active ? index + 1 + ' of ' + count : '')} /></span>
            <span className={C.track} aria-hidden="true">
              <span data-m="gauge" className={C.fill} style={progress} />
            </span>
          </div>
          <h3 id={popTitleId} className={C.ptitle}>
            {current?.title}
          </h3>
          <p id={popBodyId} className={C.pbody}>
            {current?.body}
          </p>
          <div className={C.actions}>
            <button data-m="key" type="button" className={C.skip} onClick={() => end(false)}>
              Skip
            </button>
            {count > 1 && (
              <button data-m="key" type="button" className={C.back} aria-disabled={index <= 0 || undefined} onClick={back}>
                Back
              </button>
            )}
            <button data-m="key" data-main="" type="button" className={C.next} onClick={next}>
              {last ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      </div>
      <div className={C.sr} role="status" aria-live="polite">
        {announce}
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};