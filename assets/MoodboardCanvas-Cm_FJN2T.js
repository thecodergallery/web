var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';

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
[data-mech='moodboard-canvas'] {
  --m-a: var(--mb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='moodboard-canvas'][data-theme='light'] {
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
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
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

export type MoodboardArt = 'arches' | 'waves' | 'sun' | 'dots' | 'bloom' | 'stripes';

export interface MoodboardCard {
  /** Unique within the board. */
  id?: string;
  /** art: drawn pattern; note: paper note; swatch: colour chip; type: type specimen. */
  kind?: 'art' | 'note' | 'swatch' | 'type';
  title: string;
  /** Caption, note text or colour code. */
  text?: string;
  /** Picture for art cards, shown instead of the pattern. */
  image?: string;
  /** Pattern for art cards. */
  art?: MoodboardArt;
  /** Main colour of the art or swatch, e.g. '#C8643B'. */
  tone?: string;
  /** Position and size on the board in px. Cards without x and y are laid out for you. */
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  /** Tilt in degrees. */
  rotate?: number;
}

/**
 * MoodboardCanvas — a large board of pinned art, notes, swatches and type
 * specimens that you pan by dragging, with zoom buttons and a mini-map. It never
 * takes the mouse wheel: the page always scrolls over it. Arrow keys pan and
 * + / − zoom when the board is focused. On touch, one finger moves the board
 * only after "Move board" is pressed, so the page still scrolls. Zero dependencies.
 */
export interface MoodboardCanvasProps {
  /** Board name (h2). Also names the section. */
  title?: string;
  /** Small pill next to the title. Empty hides it. */
  note?: string;
  /** The cards. The built-in ones are a sample board. */
  cards?: MoodboardCard[];
  /** Height of the board view in px. */
  height?: number;
  minZoom?: number;
  maxZoom?: number;
  /** Shown when there are no cards. */
  emptyText?: string;
  /** Line under the board explaining the controls. Empty hides it (it still describes the board to screen readers). */
  help?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Placed {
  card: MoodboardCard;
  kind: 'art' | 'note' | 'swatch' | 'type';
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
}

interface Controls {
  zoom: (factor: number) => void;
  pan: (dx: number, dy: number) => void;
  reset: () => void;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/mb @container relative box-border grid grid-cols-[minmax(0,1fr)] gap-3.5 w-full min-w-0 p-[clamp(14px,2.4vw,28px)] border border-solid border-[color:var(--mb-line)] rounded-[16px] bg-[color:var(--mb-bg)] text-[color:var(--mb-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--mb-accent:var(--cg-accent,var(--mb-accent-prop,#ff5a1f))] [--mb-focus:var(--cg-focus,var(--mb-strong))] [--mb-h:min(var(--mb-h-prop,520px),80svh)] [--mb-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--mb-paper:#f1e7c9] [--mb-paper-ink:#2a2418] [--mb-paper-soft:#5a5040] data-[theme=dark]:[--mb-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--mb-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--mb-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--mb-line:var(--cg-border,#2f2f35)] data-[theme=dark]:[--mb-card:var(--cg-card,#232328)] data-[theme=dark]:[--mb-board:color-mix(in_srgb,var(--mb-card)_40%,var(--mb-bg))] data-[theme=dark]:[--mb-sheet:color-mix(in_srgb,var(--mb-card)_70%,var(--mb-bg))] data-[theme=dark]:[--mb-dot:color-mix(in_srgb,var(--mb-fg)_15%,transparent)] data-[theme=dark]:[--mb-strong:var(--mb-accent)] data-[theme=dark]:[--mb-ink:var(--cg-on-accent,oklch(from_var(--mb-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] data-[theme=dark]:[--mb-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=dark]:[--mb-shadow-lift:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=dark]:[--mb-pin:#d6482f] data-[theme=dark]:[--mb-pin-shine:#ff9c84] data-[theme=light]:[--mb-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--mb-fg:var(--cg-fg,#101011)] data-[theme=light]:[--mb-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--mb-line:var(--cg-border,#d2d2d1)] data-[theme=light]:[--mb-card:var(--cg-card,#ffffff)] data-[theme=light]:[--mb-board:color-mix(in_srgb,var(--mb-fg)_6%,var(--mb-bg))] data-[theme=light]:[--mb-sheet:color-mix(in_srgb,var(--mb-card)_55%,var(--mb-bg))] data-[theme=light]:[--mb-dot:color-mix(in_srgb,var(--mb-fg)_16%,transparent)] data-[theme=light]:[--mb-strong:color-mix(in_srgb,var(--mb-accent)_45%,var(--mb-fg))] data-[theme=light]:[--mb-ink:var(--cg-on-accent,oklch(from_var(--mb-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] data-[theme=light]:[--mb-shadow:0_6px_0_rgb(0_0_0_/_0.32),0_1px_3px_rgb(40_40_20/0.2)] data-[theme=light]:[--mb-shadow-lift:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--mb-pin:#c23f2a] data-[theme=light]:[--mb-pin-shine:#ff9c84]",
  head: "flex flex-wrap items-center justify-between gap-x-5 gap-y-3 min-w-0",
  heading: "flex flex-wrap items-center gap-x-3 gap-y-2 min-w-0",
  title: "m-0 min-w-0 [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(21px,3.4cqi,30px)] font-[560] tracking-[-0.02em] leading-[1.15] [overflow-wrap:anywhere]",
  pill: "py-[5px] px-2.5 border border-solid border-[color:var(--mb-line)] rounded-[10px] text-[color:var(--mb-muted)] [font:600_13px/1.2_var(--mb-mono)] [overflow-wrap:anywhere]",
  tools: "flex flex-wrap items-center gap-2 @max-[480px]:w-full",
  btn: "box-border inline-flex items-center justify-center gap-2 min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:var(--mb-line)] rounded-[10px] bg-[color:var(--mb-card)] text-[color:var(--mb-fg)] [font:600_14px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease] hover:border-[color:color-mix(in_srgb,var(--mb-strong)_60%,var(--mb-line))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mb-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText]",
  move: "aria-pressed:border-[color:var(--mb-strong)] aria-pressed:bg-[color:var(--mb-accent)] aria-pressed:text-[color:var(--cg-on-accent,oklch(from_var(--mb-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:border-[Highlight] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText]",
  zoom: "inline-flex items-center border border-solid border-[color:var(--mb-line)] rounded-[10px] bg-[color:var(--mb-card)] forced-colors:border-[CanvasText]",
  zoomBtn: "box-border inline-flex items-center justify-center w-11 min-h-11 p-0 border border-solid border-transparent rounded-[10px] bg-transparent text-[color:var(--mb-fg)] cursor-pointer [transition:color_.2s_ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mb-focus)] aria-disabled:text-[color:var(--mb-muted)] aria-disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:aria-disabled:text-[GrayText]",
  pct: "min-w-[4.4ch] text-[color:var(--mb-fg)] [font:600_13px/1_var(--mb-mono)] tabular-nums text-center",
  stage: "relative min-w-0",
  viewport: "group/vp relative box-border h-[var(--mb-h)] overflow-auto [contain:inline-size] border border-solid border-[color:var(--mb-line)] rounded-[16px] bg-[color:var(--mb-board)] cursor-grab [-webkit-tap-highlight-color:transparent] group-data-[decoration=default]/mb:[background:radial-gradient(60%_70%_at_0%_0%,color-mix(in_srgb,var(--mb-accent)_16%,transparent),transparent_70%),radial-gradient(50%_60%_at_100%_100%,color-mix(in_srgb,var(--mb-accent)_9%,transparent),transparent_70%),var(--mb-board)] data-[ready]:overflow-hidden data-[ready]:[touch-action:pan-y_pinch-zoom] data-[ready]:data-[move]:[touch-action:none] data-[dragging]:cursor-grabbing data-[dragging]:select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mb-focus)] forced-colors:border-[CanvasText]",
  world: "absolute top-0 left-0 m-0 p-0 list-none origin-[0_0] rounded-[16px] bg-[color:var(--mb-sheet)] [background-image:radial-gradient(circle,var(--mb-dot)_1.3px,transparent_1.8px)] [background-size:26px_26px] [box-shadow:inset_0_0_0_1px_var(--mb-line)] group-data-[glide]/vp:[transition:transform_.3s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:group-data-[glide]/vp:[transition:none]",
  card: "absolute top-0 left-0 box-border flex flex-col w-[var(--w)] min-h-[var(--h)] p-2.5 border border-solid border-[color:var(--mb-line)] rounded-[10px] bg-[color:var(--mb-card)] text-[color:var(--mb-fg)] [box-shadow:var(--mb-shadow)] [transform:translate(var(--x),var(--y))_rotate(var(--r))] [transition:box-shadow_.25s_ease,transform_.25s_cubic-bezier(0.2,0.8,0.2,1)] [will-change:transform] hover:z-[1] hover:[box-shadow:var(--mb-shadow-lift)] hover:[transform:translate(var(--x),var(--y))_rotate(var(--r))_translateY(-5px)_scale(1.035)] group-data-[dragging]/vp:hover:[box-shadow:var(--mb-shadow)] group-data-[dragging]/vp:hover:[transform:translate(var(--x),var(--y))_rotate(var(--r))] motion-reduce:[transition:none] motion-reduce:hover:[transform:translate(var(--x),var(--y))_rotate(var(--r))] data-[kind=note]:p-0 data-[kind=note]:border-0 data-[kind=note]:bg-transparent data-[kind=note]:before:content-none before:content-[''] before:absolute before:-top-[7px] before:left-1/2 before:-ml-[6.5px] before:w-[13px] before:h-[13px] before:rounded-[10px] before:[background:radial-gradient(circle_at_32%_30%,var(--mb-pin-shine),var(--mb-pin)_60%,color-mix(in_srgb,var(--mb-pin)_60%,#000)_100%)] before:[box-shadow:0_3px_0_rgb(0_0_0_/_0.32)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:border-[CanvasText]",
  art: "[--mb-art-bg:color-mix(in_srgb,var(--tone)_16%,var(--mb-card))] block flex-none h-[132px] overflow-hidden rounded-[10px] bg-[color:var(--mb-art-bg)] text-[color:var(--tone)]",
  artSvg: "block w-full h-full",
  artCut: "[fill:var(--mb-art-bg)]",
  chip: "block flex-none h-[92px] rounded-[10px] bg-[color:var(--tone)] [box-shadow:inset_0_0_0_1px_color-mix(in_srgb,var(--mb-fg)_14%,transparent)]",
  specimen: "grid flex-none place-items-center content-center gap-1 h-[116px] rounded-[10px] bg-[color:color-mix(in_srgb,var(--mb-accent)_14%,var(--mb-card))] text-[color:var(--mb-fg)] [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[58px] font-medium tracking-[-0.03em] leading-none",
  glyphs: "text-[color:var(--mb-muted)] [font:500_13px/1_var(--mb-mono)] tracking-[0.18em]",
  cap: "grid gap-[3px] mt-2.5 mx-1 mb-0.5",
  name: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [line-clamp:2] overflow-hidden [overflow-wrap:anywhere] text-[14px] font-semibold leading-[1.3]",
  text: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] [line-clamp:3] overflow-hidden [overflow-wrap:anywhere] text-[color:var(--mb-muted)] text-[13px] leading-[1.4]",
  note: "relative box-border grid content-start gap-2 min-h-[var(--h)] pt-[26px] px-[18px] pb-[18px] rounded-[6px_4px_16px_4px] bg-[color:var(--mb-paper)] text-[color:var(--mb-paper-ink)] [box-shadow:var(--mb-shadow)] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
  tape: "absolute -top-[9px] left-1/2 w-[72px] h-5 border border-solid border-[rgb(0_0_0/0.06)] bg-[rgb(255_255_255/0.42)] [transform:translateX(-50%)_rotate(-3deg)]",
  noteTitle: "[font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[16px] font-[650] leading-[1.25] [overflow-wrap:anywhere]",
  noteText: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:7] [line-clamp:7] overflow-hidden [overflow-wrap:anywhere] text-[color:var(--mb-paper-soft)] text-[14px] leading-[1.45]",
  empty: "absolute inset-0 grid place-items-center m-0 p-6 text-[color:var(--mb-muted)] text-[15px] text-center [overflow-wrap:anywhere] pointer-events-none",
  mini: "absolute right-3 bottom-3 box-border w-[min(168px,34%)] h-auto max-h-[120px] p-1.5 border border-solid border-[color:var(--mb-line)] rounded-[10px] bg-[color:color-mix(in_srgb,var(--mb-card)_90%,transparent)] [box-shadow:var(--mb-shadow)] pointer-events-none @max-[480px]:w-[104px] @max-[480px]:max-h-[80px] forced-colors:border-[CanvasText]",
  miniBoard: "[fill:var(--mb-sheet)]",
  miniCard: "[fill:color-mix(in_srgb,var(--mb-fg)_32%,transparent)] data-[kind=note]:[fill:var(--mb-paper)] forced-colors:[fill:GrayText]",
  miniView: "[fill:color-mix(in_srgb,var(--mb-accent)_16%,transparent)] [stroke:var(--mb-strong)] [stroke-width:2] forced-colors:[fill:none] forced-colors:[stroke:Highlight]",
  help: "m-0 text-[color:var(--mb-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere]",
  sr: "sr-only",
};

const SAMPLE_CARDS: MoodboardCard[] = [
  { kind: 'art', art: 'arches', title: 'Terracotta arches', text: 'Sample: warm, rounded shapes', tone: '#C8643B' },
  { kind: 'note', title: 'Brief (sample)', text: 'Calm, tactile, a little sunlit. Paper textures over gloss. Room to breathe around every photo.' },
  { kind: 'swatch', title: 'Clay', text: '#C8643B', tone: '#C8643B' },
  { kind: 'art', art: 'waves', title: 'Tidal lines', text: 'Sample: slow, repeating rhythm', tone: '#4F8A9A' },
  { kind: 'type', title: 'Display type', text: 'Sample specimen: soft, high-contrast serif' },
  { kind: 'swatch', title: 'Moss', text: '#7D8A4E', tone: '#7D8A4E' },
  { kind: 'art', art: 'sun', title: 'Late sun', text: 'Sample: golden hour light', tone: '#D9A441' },
  { kind: 'note', title: 'Avoid (sample)', text: 'Neon gradients, stock handshakes, glossy 3D blobs.' },
  { kind: 'art', art: 'dots', title: 'Dot rhythm', text: 'Sample: a quiet grid for backgrounds', tone: '#7B6CC0' },
  { kind: 'swatch', title: 'Chalk', text: '#E9E2D0', tone: '#E9E2D0' },
  { kind: 'art', art: 'bloom', title: 'Bloom', text: 'Sample: overlapping petals', tone: '#C46A8F' },
  { kind: 'note', title: 'Next step (sample)', text: 'Pick three cards to keep for the first draft and share the board with the team.' },
  { kind: 'art', art: 'stripes', title: 'Awning stripes', text: 'Sample: market-stall energy', tone: '#3F7F63' },
  { kind: 'swatch', title: 'Ink', text: '#22252B', tone: '#22252B' },
];

const SIZE = { art: [220, 214], note: [210, 176], swatch: [170, 172], type: [220, 196] } as const;
const PAD = 56;

/** Places cards without x and y in a loose masonry; returns the board size. */
function layoutCards(cards: MoodboardCard[]): { items: Placed[]; width: number; height: number } {
  const free = cards.filter((c) => c.x === undefined || c.y === undefined).length;
  const cols = Math.max(1, Math.round(Math.sqrt(free * 1.5)));
  const bottoms = Array.from({ length: cols }, (_, c) => PAD + (c % 2) * 30);
  let width = 720;
  let height = 480;
  const used = new Set<string>();
  const items = cards.map((card, i): Placed => {
    const kind = card.kind ?? 'art';
    const [dw, dh] = SIZE[kind];
    const w = card.w ?? dw;
    const h = card.h ?? dh;
    let x = card.x;
    let y = card.y;
    if (x === undefined || y === undefined) {
      let col = 0;
      for (let c = 1; c < cols; c++) if ((bottoms[c] ?? 0) < (bottoms[col] ?? 0)) col = c;
      x = PAD + col * 250 + (((i * 7) % 5) - 2) * 6;
      y = bottoms[col] ?? PAD;
      bottoms[col] = y + h + 36;
    }
    width = Math.max(width, x + w + PAD);
    height = Math.max(height, y + h + PAD);
    let key = card.id ?? 'c' + i;
    while (used.has(key)) key += '-' + i;
    used.add(key);
    return { card, kind, key, x, y, w, h, r: card.rotate ?? (((i * 5) % 7) - 3) * 1.7 };
  });
  return { items, width: Math.ceil(width), height: Math.ceil(height) };
}

function Art({ art }: { art: MoodboardArt }) {
  const common = { className: C.artSvg, viewBox: '0 0 200 140', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false } as const;
  if (art === 'arches')
    return (
      <svg {...common}>
        {[112, 88, 64, 40].map((r, k) => (
          <path key={r} d={'M' + (100 - r) + ' 150A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 150'} fill="none" stroke="currentColor" strokeWidth="12" opacity={1 - k * 0.2} />
        ))}
      </svg>
    );
  if (art === 'waves')
    return (
      <svg {...common}>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <path key={k} d={'M-10 ' + (18 + k * 18) + 'q27.5-14 55 0t55 0 55 0 55 0'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity={0.45 + (k % 3) * 0.25} />
        ))}
      </svg>
    );
  if (art === 'sun')
    return (
      <svg {...common}>
        <circle cx="100" cy="86" r="46" fill="currentColor" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} className={C.artCut} x="0" y={92 + k * 11} width="200" height={3 + k * 1.5} />
        ))}
        <rect x="0" y="134" width="200" height="6" fill="currentColor" opacity="0.5" />
      </svg>
    );
  if (art === 'dots')
    return (
      <svg {...common}>
        {Array.from({ length: 60 }, (_, k) => {
          const cx = 14 + (k % 10) * 19;
          const cy = 16 + Math.floor(k / 10) * 22;
          return <circle key={k} cx={cx} cy={cy} r={3 + ((k * 7) % 4)} fill="currentColor" opacity={0.35 + ((k * 3) % 5) * 0.15} />;
        })}
      </svg>
    );
  if (art === 'bloom')
    return (
      <svg {...common}>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={100 + Math.cos((a * Math.PI) / 180) * 26} cy={70 + Math.sin((a * Math.PI) / 180) * 26} r="34" fill="currentColor" opacity="0.5" />
        ))}
        <circle cx="100" cy="70" r="12" className={C.artCut} />
      </svg>
    );
  return (
    <svg {...common}>
      <g transform="rotate(-24 100 70)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <rect key={k} x={-40 + k * 34} y="-60" width="17" height="260" fill="currentColor" opacity={k % 2 ? 0.55 : 1} />
        ))}
      </g>
    </svg>
  );
}

function CardBody({ item }: { item: Placed }) {
  const { card, kind } = item;
  const caption = (
    <p className={C.cap}>
      <strong className={C.name}>{card.title}</strong>
      {card.text ? <span className={C.text}>{card.text}</span> : null}
    </p>
  );
  if (kind === 'note')
    return (
      <div className={C.note}>
        <span className={C.tape} aria-hidden="true" />
        <strong className={C.noteTitle}>{card.title}</strong>
        {card.text ? <span className={C.noteText}>{card.text}</span> : null}
      </div>
    );
  if (kind === 'swatch')
    return (
      <>
        <span className={C.chip} aria-hidden="true" />
        {caption}
      </>
    );
  if (kind === 'type')
    return (
      <>
        <span className={C.specimen} aria-hidden="true">
          Aa
          <span className={C.glyphs}>Rg Qx 0123</span>
        </span>
        {caption}
      </>
    );
  return (
    <>
      <span className={C.art}>
        {card.image ? <img src={card.image} alt="" loading="lazy" draggable={false} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} /> : <Art art={card.art ?? 'arches'} />}
      </span>
      {caption}
    </>
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
);

export default function MoodboardCanvas({
  title = 'Spring campaign moodboard',
  note = 'Sample board',
  cards = SAMPLE_CARDS,
  height = 520,
  minZoom = 0.25,
  maxZoom = 2.5,
  emptyText = 'This board is empty. Pin some cards to get started.',
  help = 'Drag to move the board. When it is focused, arrow keys move it, + and − zoom and 0 resets. On touch screens, turn on Move board first.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: MoodboardCanvasProps) {
  const uid = useId();
  const base = 'mb' + uid.replace(/[^A-Za-z0-9_-]/g, '');
  const layout = useMemo(() => layoutCards(cards), [cards]);
  const bw = layout.width;
  const bh = layout.height;
  const n = layout.items.length;
  const [move, setMove] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLUListElement>(null);
  const miniRef = useRef<SVGRectElement>(null);
  const zoomTextRef = useRef<HTMLSpanElement>(null);
  const outRef = useRef<HTMLButtonElement>(null);
  const inRef = useRef<HTMLButtonElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const moveRef = useRef(false);
  const touchedRef = useRef(false);
  const view = useRef({ x: 0, y: 0, z: 1 });
  const ctl = useRef<Controls | null>(null);

  useEffect(() => {
    moveRef.current = move;
  }, [move]);

  // The pan/zoom engine. The view lives in a ref and is written as one transform; React never re-renders while panning.
  useLayoutEffect(() => {
    const vp = viewportRef.current;
    const world = worldRef.current;
    if (!vp || !world) return;
    const v = view.current;
    const lo = Math.max(0.05, Math.min(minZoom, maxZoom));
    const hi = Math.max(minZoom, maxZoom, lo);
    // From here the board pans instead of scrolling natively; measure without scrollbars.
    vp.setAttribute('data-ready', '');
    vp.scrollTo(0, 0);
    let vw = vp.clientWidth || 1;
    let vh = vp.clientHeight || 1;
    let raf = 0;
    let glideTimer = 0;
    let drag: { id: number; sx: number; sy: number; vx: number; vy: number } | null = null;

    const clampZ = (z: number) => Math.min(hi, Math.max(lo, z));
    // Some part of the board always stays under the middle of the view.
    const clampXY = () => {
      v.x = Math.min(vw / 2, Math.max(vw / 2 - bw * v.z, v.x));
      v.y = Math.min(vh / 2, Math.max(vh / 2 - bh * v.z, v.y));
    };
    const apply = () => {
      raf = 0;
      world.style.transform = 'translate3d(' + v.x.toFixed(2) + 'px,' + v.y.toFixed(2) + 'px,0) scale(' + v.z.toFixed(4) + ')';
      const mini = miniRef.current;
      if (mini) {
        mini.setAttribute('x', (-v.x / v.z).toFixed(1));
        mini.setAttribute('y', (-v.y / v.z).toFixed(1));
        mini.setAttribute('width', (vw / v.z).toFixed(1));
        mini.setAttribute('height', (vh / v.z).toFixed(1));
      }
      if (zoomTextRef.current) zoomTextRef.current.textContent = Math.round(v.z * 100) + '%';
      outRef.current?.setAttribute('aria-disabled', String(v.z <= lo + 0.001));
      inRef.current?.setAttribute('aria-disabled', String(v.z >= hi - 0.001));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const fit = () => {
      // Never open so small that the cards cannot be read: a big board starts at its first cards.
      v.z = clampZ(Math.max(0.8, Math.min(1, (vw - 32) / bw, (vh - 32) / bh)));
      v.x = bw * v.z > vw ? 16 : (vw - bw * v.z) / 2;
      v.y = bh * v.z > vh ? 16 : (vh - bh * v.z) / 2;
      clampXY();
    };
    const glide = () => {
      if (glideTimer) clearTimeout(glideTimer);
      vp.setAttribute('data-glide', '');
      glideTimer = window.setTimeout(() => {
        glideTimer = 0;
        vp.removeAttribute('data-glide');
      }, 320);
    };
    const say = (text: string) => {
      if (liveRef.current) liveRef.current.textContent = text;
    };
    ctl.current = {
      zoom(factor) {
        const z = clampZ(v.z * factor);
        if (Math.abs(z - v.z) < 0.0001) return;
        // Zoom around the middle of the view.
        const wx = (vw / 2 - v.x) / v.z;
        const wy = (vh / 2 - v.y) / v.z;
        v.z = z;
        v.x = vw / 2 - wx * z;
        v.y = vh / 2 - wy * z;
        clampXY();
        touchedRef.current = true;
        glide();
        apply();
        say('Zoom ' + Math.round(z * 100) + '%');
      },
      pan(dx, dy) {
        v.x -= dx;
        v.y -= dy;
        clampXY();
        touchedRef.current = true;
        glide();
        apply();
      },
      reset() {
        fit();
        touchedRef.current = false;
        glide();
        apply();
        say('View reset, zoom ' + Math.round(v.z * 100) + '%');
      },
    };

    const down = (e: PointerEvent) => {
      if (drag || !e.isPrimary) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // Touch pans only in Move board mode; otherwise the page scrolls (touch-action: pan-y).
      if (e.pointerType === 'touch' && !moveRef.current) return;
      if (e.pointerType !== 'touch') {
        e.preventDefault();
        vp.focus({ preventScroll: true });
      }
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, vx: v.x, vy: v.y };
      try {
        vp.setPointerCapture(e.pointerId);
      } catch {
        // The pointer is already gone.
      }
      vp.removeAttribute('data-glide');
      vp.setAttribute('data-dragging', '');
    };
    const moveTo = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      v.x = drag.vx + e.clientX - drag.sx;
      v.y = drag.vy + e.clientY - drag.sy;
      clampXY();
      touchedRef.current = true;
      queue();
    };
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (vp.hasPointerCapture(e.pointerId)) vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.removeAttribute('data-dragging');
    };
    vp.addEventListener('pointerdown', down);
    vp.addEventListener('pointermove', moveTo);
    vp.addEventListener('pointerup', end);
    vp.addEventListener('pointercancel', end);
    vp.addEventListener('lostpointercapture', end);

    const ro = new ResizeObserver(() => {
      const w = vp.clientWidth;
      const h = vp.clientHeight;
      if (!w || !h || (w === vw && h === vh)) return;
      vw = w;
      vh = h;
      if (touchedRef.current) clampXY();
      else fit();
      apply();
    });
    ro.observe(vp);
    if (touchedRef.current) clampXY();
    else fit();
    apply();

    return () => {
      if (drag && vp.hasPointerCapture(drag.id)) vp.releasePointerCapture(drag.id);
      drag = null;
      if (raf) cancelAnimationFrame(raf);
      if (glideTimer) clearTimeout(glideTimer);
      raf = 0;
      glideTimer = 0;
      ro.disconnect();
      vp.removeEventListener('pointerdown', down);
      vp.removeEventListener('pointermove', moveTo);
      vp.removeEventListener('pointerup', end);
      vp.removeEventListener('pointercancel', end);
      vp.removeEventListener('lostpointercapture', end);
      vp.removeAttribute('data-ready');
      vp.removeAttribute('data-dragging');
      vp.removeAttribute('data-glide');
      world.style.removeProperty('transform');
      ctl.current = null;
    };
  }, [bw, bh, minZoom, maxZoom]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target !== e.currentTarget) return;
    const c = ctl.current;
    if (!c) return;
    const step = e.shiftKey ? 240 : 80;
    if (e.key === 'ArrowLeft') c.pan(-step, 0);
    else if (e.key === 'ArrowRight') c.pan(step, 0);
    else if (e.key === 'ArrowUp') c.pan(0, -step);
    else if (e.key === 'ArrowDown') c.pan(0, step);
    else if (e.key === '+' || e.key === '=') c.zoom(1.25);
    else if (e.key === '-' || e.key === '_') c.zoom(0.8);
    else if (e.key === '0') c.reset();
    else return;
    e.preventDefault();
  };

  const zoomBy = (factor: number) => (e: MouseEvent<HTMLButtonElement>) => {
    if (e.currentTarget.getAttribute('aria-disabled') === 'true') return;
    ctl.current?.zoom(factor);
  };

  const titleId = base + '-title';
  const helpId = base + '-help';
  const vars = { '--mb-accent-prop': accent, '--mb-h-prop': height + 'px' } as CSSProperties;

  return (
    <section id={id} data-mech="moodboard-canvas" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
      <header className={C.head}>
        <div className={C.heading}>
          <h2 id={titleId} className={C.title}>
            {title}
          </h2>
          {note ? <span data-m="tag" className={C.pill}>{note}</span> : null}
        </div>
        <div className={C.tools} role="group" aria-label="Board controls">
          <button data-m="key" type="button" className={C.btn + ' ' + C.move} aria-pressed={move} onClick={() => setMove((m) => !m)}>
            {icon('M12 3v18M3 12h18M12 3 9 6m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3')}
            <span>Move board</span>
          </button>
          <span className={C.zoom}>
            <button data-m="key" ref={outRef} type="button" className={C.zoomBtn} aria-label="Zoom out" onClick={zoomBy(0.8)}>
              {icon('M5 12h14')}
            </button>
            <span ref={zoomTextRef} className={C.pct}><MechDrum text={String("100%")} /></span>
            <button data-m="key" ref={inRef} type="button" className={C.zoomBtn} aria-label="Zoom in" onClick={zoomBy(1.25)}>
              {icon('M12 5v14M5 12h14')}
            </button>
          </span>
          <button data-m="key" type="button" className={C.btn} onClick={() => ctl.current?.reset()}>
            {icon('M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5')}
            <span>Reset view</span>
          </button>
        </div>
      </header>
      <div data-m="well" className={C.stage}>
        <div
          ref={viewportRef}
          className={C.viewport}
          role="group"
          aria-roledescription="board"
          aria-labelledby={titleId}
          aria-describedby={helpId}
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown + - 0"
          tabIndex={0}
          data-move={move || undefined}
          onKeyDown={onKeyDown}
        >
          <ul ref={worldRef} className={C.world} style={{ width: bw, height: bh }} aria-label={n + (n === 1 ? ' card' : ' cards')}>
            {layout.items.map((item) => (
              <li data-m="flap"
                key={item.key}
                className={C.card}
                data-kind={item.kind}
                style={
                  {
                    '--x': item.x + 'px',
                    '--y': item.y + 'px',
                    '--w': item.w + 'px',
                    '--h': item.h + 'px',
                    '--r': item.r + 'deg',
                    '--tone': item.card.tone ?? 'var(--mb-strong)',
                  } as CSSProperties
                }
              >
                <CardBody item={item} />
              </li>
            ))}
          </ul>
          {n === 0 ? <p className={C.empty}>{emptyText}</p> : null}
        </div>
        <svg className={C.mini} viewBox={'0 0 ' + bw + ' ' + bh} aria-hidden="true" focusable="false">
          <rect className={C.miniBoard} width={bw} height={bh} />
          {layout.items.map((item) => (
            <rect key={item.key} className={C.miniCard} data-kind={item.kind} x={item.x} y={item.y} width={item.w} height={item.h} rx="8" />
          ))}
          <rect ref={miniRef} className={C.miniView} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <p data-m={help ? 'pill' : undefined} id={helpId} className={help ? C.help : C.sr}>
        {help || 'Drag or use the arrow keys to move the board, + and − to zoom, 0 to reset.'}
      </p>
      <p ref={liveRef} className={C.sr} role="status" />
    <style>{mech}</style></section>
  );
}
`;export{e as default};