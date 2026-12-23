var e=`import { useEffect, useId, useRef, type CSSProperties, type RefObject, useState } from 'react';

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
    <span ref={ref} data-drum="">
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
[data-mech='horizontal-showcase'] {
  --m-a: var(--hs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='horizontal-showcase'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/**
 * HorizontalShowcase — a section where scrolling down the page slides a reel
 * of project cards sideways. The section pins while its reel travels, so the
 * page scroll itself drives it: no wheel hijacking, and keyboard scrolling
 * and Tab both work. On narrow containers (under 768px) and with reduced
 * motion it is a plain stacked list. Tailwind CSS. Zero dependencies.
 */
export interface ShowcaseProject {
  /** Project name (h3). */
  title: string;
  /** Short category line, e.g. "Brand identity". */
  tag?: string;
  /** Year or date shown next to the tag. */
  year?: string | number;
  /** Image URL. Without it the card shows a numbered gradient. */
  image?: string;
  /** Alt text of the image. Leave empty when the title already says it all. */
  imageAlt?: string;
  /** Makes the whole card a link. */
  href?: string;
}

export interface HorizontalShowcaseProps {
  /** Small line above the headline. */
  eyebrow?: string;
  /** The headline (h2). Also names the section. */
  title?: string;
  /** Paragraph next to the headline. */
  text?: string;
  /** The cards. The built-in ones are sample data. */
  projects?: ShowcaseProject[];
  /** Text of the link to all work. Empty hides it. */
  allLabel?: string;
  /** Where the link to all work goes. */
  allHref?: string;
  /** Small cue next to the progress bar while the reel is pinned. */
  scrollHint?: string;
  /** Shown when there are no projects. */
  emptyText?: string;
  /** Height of the pinned view, e.g. '100svh' (default) or '80vh'. */
  height?: string;
  /** Scrolling element, when the page scrolls inside a box instead of the window. Found by itself when left out. */
  scrollContainer?: RefObject<HTMLElement | null>;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  className?: string;
}

const SAMPLE_PROJECTS: ShowcaseProject[] = [
  { title: 'Northlight Ceramics', tag: 'Sample · Brand and shop', year: 2026, href: '#' },
  { title: 'Field Notes Journal', tag: 'Sample · Editorial site', year: 2026, href: '#' },
  { title: 'Harbour & Pine', tag: 'Sample · Restaurant', year: 2025, href: '#' },
  { title: 'Kinetic Type Studio', tag: 'Sample · Portfolio', year: 2025, href: '#' },
  { title: 'Atlas Running Club', tag: 'Sample · Community app', year: 2025, href: '#' },
  { title: 'Lumen Dental', tag: 'Sample · Clinic website', year: 2024, href: '#' },
];

const C = {
  root: "group/hs @container/hs relative box-border block w-full max-w-full min-w-0 isolate text-[color:var(--hs-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--hs-accent:var(--cg-accent,var(--hs-accent-prop,#ff5a1f))] [--hs-focus:var(--cg-focus,var(--hs-accent))] [--hs-vh:var(--hs-vh-prop,var(--hs-vh-js,100svh))] [--hs-pad:clamp(20px,5cqi,72px)] [--hs-gap:clamp(16px,2.2cqi,32px)] [--hs-card:clamp(260px,32cqi,420px)] [background:radial-gradient(70%_50%_at_100%_0%,var(--hs-glow),transparent_70%),linear-gradient(180deg,transparent_60%,var(--hs-glow-2)),var(--hs-bg)] data-[theme=dark]:[--hs-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--hs-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--hs-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--hs-card-bg:var(--cg-card,#232328)] data-[theme=dark]:[--hs-card-fg:var(--cg-card-fg,var(--hs-fg))] data-[theme=dark]:[--hs-line:var(--cg-border,#2f2f35)] data-[theme=dark]:[--hs-strong:color-mix(in_oklab,var(--hs-accent)_88%,#fff)] data-[theme=dark]:[--hs-glow:color-mix(in_oklab,var(--hs-accent)_13%,transparent)] data-[theme=dark]:[--hs-glow-2:color-mix(in_oklab,var(--hs-accent)_6%,transparent)] data-[theme=dark]:[--hs-ph-a:color-mix(in_oklab,var(--hs-accent)_34%,var(--hs-card-bg))] data-[theme=dark]:[--hs-ph-b:color-mix(in_oklab,var(--hs-accent)_6%,var(--hs-card-bg))] data-[theme=light]:[--hs-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--hs-fg:var(--cg-fg,#101011)] data-[theme=light]:[--hs-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--hs-card-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--hs-card-fg:var(--cg-card-fg,var(--hs-fg))] data-[theme=light]:[--hs-line:var(--cg-border,#d2d2d1)] data-[theme=light]:[--hs-strong:color-mix(in_oklab,var(--hs-accent)_32%,#1b1916)] data-[theme=light]:[--hs-glow:color-mix(in_oklab,var(--hs-accent)_30%,transparent)] data-[theme=light]:[--hs-glow-2:color-mix(in_oklab,var(--hs-accent)_14%,transparent)] data-[theme=light]:[--hs-ph-a:color-mix(in_oklab,var(--hs-accent)_72%,#fff)] data-[theme=light]:[--hs-ph-b:color-mix(in_oklab,var(--hs-accent)_22%,#fff)] data-[decoration=none]:[background:var(--hs-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",
  static: "block",
  track: "motion-safe:@min-[768px]/hs:[--hs-run:max(0px,calc(var(--hs-pad)_*_2_+_var(--hs-n,0)_*_var(--hs-card)_+_(var(--hs-n,0)_-_1)_*_var(--hs-gap)_-_100cqi))] motion-safe:@min-[768px]/hs:h-[calc(var(--hs-vh)_+_var(--hs-run))]",
  pin: "motion-safe:@min-[768px]/hs:sticky motion-safe:@min-[768px]/hs:top-0 motion-safe:@min-[768px]/hs:grid motion-safe:@min-[768px]/hs:grid-rows-[auto_minmax(0,1fr)] motion-safe:@min-[768px]/hs:grid-cols-[minmax(0,1fr)] motion-safe:@min-[768px]/hs:h-[var(--hs-vh)] motion-safe:@min-[768px]/hs:overflow-hidden motion-safe:@min-[768px]/hs:supports-[overflow:clip]:overflow-clip motion-safe:@min-[768px]/hs:not-data-[ready]:overflow-x-auto",
  head: "box-border grid grid-cols-[minmax(0,1fr)] gap-y-[18px] gap-x-12 items-end [padding:clamp(48px,7cqi,96px)_var(--hs-pad)_clamp(24px,3cqi,40px)] @min-[768px]/hs:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] motion-safe:@min-[768px]/hs:pt-[clamp(32px,5cqi,72px)]",
  intro: "min-w-0",
  aside: "min-w-0",
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--hs-strong)] text-[13px] font-semibold leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  title: "max-w-[18ch] m-0 text-[color:var(--hs-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(32px,5cqi,64px)] font-[560] tracking-[-0.03em] leading-[1.02] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  text: "max-w-[46ch] m-0 text-[color:var(--hs-muted)] text-[length:clamp(15px,1.5cqi,17px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  all: "group/all box-border inline-flex items-center gap-2.5 min-h-11 mt-[14px] py-0 px-0.5 border-b border-solid border-[color:var(--hs-strong)] text-[color:var(--hs-fg)] text-[15px] font-semibold no-underline [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--hs-focus)] forced-colors:border-[LinkText] forced-colors:text-[LinkText]",
  arrow: "flex-none text-[color:var(--hs-strong)] [transition:transform_.25s_ease] group-hover/all:[transform:translateX(3px)] motion-reduce:[transition:none] forced-colors:text-[LinkText]",
  progress: "hidden items-center gap-3.5 mt-[18px] text-[color:var(--hs-muted)] text-[13px] [font-variant-numeric:tabular-nums] motion-safe:@min-[768px]/hs:flex forced-colors:text-[CanvasText]",
  count: "flex-none text-[color:var(--hs-fg)] forced-colors:text-[CanvasText]",
  bar: "relative flex-[1_1_auto] min-w-12 max-w-[220px] h-0.5 overflow-hidden bg-[color:var(--hs-line)] forced-colors:bg-[GrayText]",
  fill: "absolute inset-0 bg-[color:var(--hs-strong)] [transform:scaleX(var(--hs-p,0))] origin-[0_50%] forced-colors:bg-[CanvasText]",
  cue: "flex-none",
  reel: "box-border grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-[var(--hs-gap)] m-0 [padding:0_var(--hs-pad)_clamp(48px,7cqi,96px)] list-none motion-safe:@min-[768px]/hs:flex motion-safe:@min-[768px]/hs:items-center motion-safe:@min-[768px]/hs:w-max motion-safe:@min-[768px]/hs:min-h-0 motion-safe:@min-[768px]/hs:pt-1 motion-safe:@min-[768px]/hs:pb-[clamp(24px,4cqi,56px)] motion-safe:@min-[768px]/hs:[transform:translate3d(calc(var(--hs-p,0)_*_var(--hs-run)_*_-1),0,0)] motion-safe:@min-[768px]/hs:will-change-transform",
  item: "relative min-w-0 motion-safe:@min-[768px]/hs:flex-none motion-safe:@min-[768px]/hs:w-[var(--hs-card)] motion-safe:@min-[768px]/hs:h-[min(100%,calc(var(--hs-card)_*_1.35))]",
  card: "box-border flex flex-col h-full overflow-hidden border border-solid border-[color:var(--hs-line)] rounded-[6px] bg-[color:var(--hs-card-bg)] text-[color:var(--hs-card-fg)] no-underline forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]",
  link: "group/card focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--hs-focus)]",
  media: "relative flex-[1_1_auto] min-h-0 aspect-[4/3] overflow-hidden bg-[color:var(--hs-ph-b)] motion-safe:@min-[768px]/hs:aspect-auto motion-safe:@min-[768px]/hs:min-h-[40%]",
  shift: "absolute inset-0 motion-safe:@min-[768px]/hs:[inset:0_-8%] motion-safe:@min-[768px]/hs:[transform:translate3d(clamp(-6%,calc((var(--hs-p,0)_-_var(--hs-at,0))_*_-9%),6%),0,0)]",
  img: "block w-full h-full object-cover [transition:transform_.7s_cubic-bezier(0.2,0.8,0.2,1)] group-hover/card:[transform:scale(1.05)] group-focus-visible/card:[transform:scale(1.05)] motion-reduce:[transition:none]",
  ph: "relative block w-full h-full [transition:transform_.7s_cubic-bezier(0.2,0.8,0.2,1)] [background:radial-gradient(120%_90%_at_20%_0%,color-mix(in_oklab,var(--hs-accent)_24%,transparent),transparent_60%),linear-gradient(calc(150deg_+_var(--i,0)_*_41deg),var(--hs-ph-a),var(--hs-ph-b)_78%)] group-data-[decoration=none]/hs:[background:var(--hs-ph-b)] group-hover/card:[transform:scale(1.05)] group-focus-visible/card:[transform:scale(1.05)] motion-reduce:[transition:none] forced-colors:[background:Canvas]",
  num: "absolute bottom-3 left-[18px] text-[color:var(--hs-card-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(56px,7cqi,96px)] font-medium [font-variant-numeric:tabular-nums] tracking-[-0.05em] leading-none forced-colors:text-[CanvasText]",
  cap: "relative grid gap-1.5 pt-4 pr-[52px] pb-[18px] pl-[18px] border-t border-solid border-[color:var(--hs-line)] forced-colors:border-t-[CanvasText]",
  meta: "text-[color:var(--hs-muted)] text-[13px] [font-variant-numeric:tabular-nums] leading-[1.5] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  name: "m-0 text-[color:var(--hs-card-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(19px,2cqi,24px)] font-[560] tracking-[-0.015em] leading-[1.2] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  go: "absolute top-4 right-4 text-[color:var(--hs-strong)] [transition:transform_.25s_ease] group-hover/card:[transform:translate(2px,-2px)] group-focus-visible/card:[transform:translate(2px,-2px)] motion-reduce:[transition:none] forced-colors:text-[LinkText]",
  empty: "m-0 [padding:0_var(--hs-pad)_clamp(48px,7cqi,96px)] text-[color:var(--hs-muted)] text-[15px] leading-[1.6] forced-colors:text-[CanvasText]",
};

const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));

function findScroller(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const oy = getComputedStyle(node).overflowY;
    // overflow-x: hidden alone also computes overflow-y to auto: only count boxes that really scroll.
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) return node;
    node = node.parentElement;
  }
  return null;
}

export default function HorizontalShowcase({
  eyebrow = 'Selected work (sample)',
  title = 'Projects we are proud to put our name on.',
  text = 'Keep scrolling: the reel slides sideways while the page scrolls down. Every card opens its case study.',
  projects = SAMPLE_PROJECTS,
  allLabel = 'All projects',
  allHref = '#',
  scrollHint = 'Scroll',
  emptyText = 'No projects yet.',
  height,
  scrollContainer,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  className = '',
}: HorizontalShowcaseProps) {
  const uid = useId();
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLUListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const n = projects.length;

  // Scroll progress -> one CSS variable, written at most once per frame.
  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const pin = pinRef.current;
    const reel = reelRef.current;
    if (!root || !track || !pin || !reel) return;
    const box = scrollContainer?.current ?? findScroller(root);
    const target: HTMLElement | Window = box ?? window;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reelMode = false;
    let run = 0;
    let raf = 0;
    let onScreen = true;
    let shownIndex = -1;

    const viewTop = () => (box ? box.getBoundingClientRect().top : 0);
    const update = () => {
      raf = 0;
      let p = 0;
      if (reelMode && run > 0) {
        const top = track.getBoundingClientRect().top - viewTop();
        p = Math.min(1, Math.max(0, -top / run));
      }
      root.style.setProperty('--hs-p', p.toFixed(4));
      const i = n > 1 ? Math.round(p * (n - 1)) : 0;
      if (i !== shownIndex && countRef.current) {
        shownIndex = i;
        countRef.current.textContent = pad2(i + 1) + ' / ' + pad2(n);
      }
    };
    const queue = () => {
      if (!raf && onScreen) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      if (box) root.style.setProperty('--hs-vh-js', box.clientHeight + 'px');
      // The layout is decided in CSS (container width, reduced motion); read it back.
      reelMode = getComputedStyle(pin).position === 'sticky';
      if (reelMode) {
        run = Math.max(0, Math.round(reel.scrollWidth - pin.clientWidth));
        track.style.setProperty('--hs-run', run + 'px');
      } else {
        run = 0;
        track.style.removeProperty('--hs-run');
      }
      root.setAttribute('data-mode', reelMode ? 'reel' : 'stack');
      update();
    };

    // Tab onto a card that is off to the side: scroll the page to where the reel shows it.
    const onFocus = (e: FocusEvent) => {
      if (!reelMode || run <= 0 || !(e.target instanceof Element)) return;
      const li = e.target.closest('li');
      if (!li || li.parentElement !== reel) return;
      pin.scrollLeft = 0;
      // Already fully in view (inside the pinned view and the viewport): leave the page where it is.
      const r = li.getBoundingClientRect();
      const v = pin.getBoundingClientRect();
      const vt = viewTop();
      const vh = box ? box.clientHeight : window.innerHeight;
      if (r.left >= v.left - 1 && r.right <= v.right + 1 && r.top >= vt - 1 && r.bottom <= vt + vh + 1) return;
      const top = track.getBoundingClientRect().top - vt;
      const want = Math.min(1, Math.max(0, (li.offsetLeft + li.offsetWidth / 2 - pin.clientWidth / 2) / run));
      const current = box ? box.scrollTop : window.scrollY;
      const y = current + top + want * run;
      if (box) box.scrollTo({ top: y, behavior: 'instant' });
      else window.scrollTo({ top: y, behavior: 'instant' });
      update();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(reel);
    if (box) ro.observe(box);
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      onScreen = !!e && e.isIntersecting;
      if (onScreen) queue();
    });
    io.observe(track);
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    root.addEventListener('focusin', onFocus);
    // Until now the pinned view could be scrolled sideways by hand (works without JS); from here the page scroll drives it.
    pin.setAttribute('data-ready', '');
    pin.scrollLeft = 0;
    measure();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
      root.removeEventListener('focusin', onFocus);
      root.removeAttribute('data-mode');
      pin.removeAttribute('data-ready');
      root.style.removeProperty('--hs-p');
      root.style.removeProperty('--hs-vh-js');
      track.style.removeProperty('--hs-run');
    };
  }, [scrollContainer, n]);

  const titleId = uid + '-title';
  const vars = { '--hs-accent-prop': accent, '--hs-n': n, '--hs-vh-prop': height } as CSSProperties;

  const head = (
    <header className={C.head}>
      <div className={C.intro}>
        {eyebrow ? <p className={C.eyebrow}>{eyebrow}</p> : null}
        <h2 id={titleId} className={C.title}>
          {title}
        </h2>
      </div>
      <div className={C.aside}>
        {text ? <p className={C.text}>{text}</p> : null}
        {allLabel ? (
          <a data-m="key" className={C.all} href={allHref}>
            <span>{allLabel}</span>
            <svg className={C.arrow} viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
        ) : null}
        {n > 1 ? (
          <div className={C.progress} aria-hidden="true">
            <span ref={countRef} className={C.count}><MechDrum text={String('01 / ' + pad2(n))} /></span>
            <span data-m="gauge" className={C.bar}>
              <span className={C.fill} />
            </span>
            <span className={C.cue}>{scrollHint}</span>
          </div>
        ) : null}
      </div>
    </header>
  );

  return (
    <section data-mech="horizontal-showcase" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
      {n === 0 ? (
        <div className={C.static}>
          {head}
          <p className={C.empty}>{emptyText}</p>
        </div>
      ) : (
        <div ref={trackRef} className={C.track}>
          <div ref={pinRef} className={C.pin}>
            {head}
            <ul ref={reelRef} className={C.reel}>
              {projects.map((p, i) => {
                const meta = [p.tag, p.year].filter((x) => x !== undefined && x !== '').join(' · ');
                const body = (
                  <>
                    <div className={C.media}>
                      <div className={C.shift}>
                        {p.image ? (
                          <img className={C.img} src={p.image} alt={p.imageAlt ?? ''} loading="lazy" decoding="async" />
                        ) : (
                          <span className={C.ph} aria-hidden="true">
                            <span className={C.num}>{pad2(i + 1)}</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className={C.cap}>
                      {meta ? <span className={C.meta}>{meta}</span> : null}
                      <h3 className={C.name}>{p.title}</h3>
                      {p.href ? (
                        <svg className={C.go} viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                          <path d="M6 14 14 6M7 6h7v7" />
                        </svg>
                      ) : null}
                    </div>
                  </>
                );
                const itemVars = { '--i': i, '--hs-at': n > 1 ? i / (n - 1) : 0 } as CSSProperties;
                return (
                  <li key={i} className={C.item} style={itemVars}>
                    {p.href ? (
                      <a data-m="slab" className={C.card + ' ' + C.link} href={p.href}>
                        {body}
                      </a>
                    ) : (
                      <div data-m="slab" className={C.card}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    <style>{mech}</style></section>
  );
}
`;export{e as default};