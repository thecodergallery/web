var e=`import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';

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
[data-mech='globe-reach'] {
  --m-a: var(--gr-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='globe-reach'][data-theme='light'] {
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
 * GlobeReach — a section with a headline and a dotted globe drawn on a 2D
 * canvas: land is a dense field of dots, the sea a sparse one, and accent
 * arcs travel between cities. Drag it (mouse, pen or a sideways swipe on
 * touch) or turn it with the arrow keys. Every city and route is also a real
 * text list beside the globe. Reduced motion shows a still globe that can
 * still be turned. Tailwind CSS. Zero dependencies.
 */
export interface GlobeCity {
  /** Unique id, used by routes. */
  id: string;
  /** Name shown in the list and on the globe. */
  name: string;
  /** Latitude in degrees, north is positive. */
  lat: number;
  /** Longitude in degrees, east is positive. */
  lon: number;
  /** Optional short line under the name, e.g. "Office". */
  note?: string;
}

export interface GlobeRoute {
  /** Id of the city the arc starts from. */
  from: string;
  /** Id of the city the arc goes to. */
  to: string;
  /** Optional text shown in the route list. */
  label?: string;
}

export interface GlobeReachProps {
  /** Small line above the headline. */
  eyebrow?: string;
  /** The headline (h2). Also names the section. */
  title?: string;
  /** Paragraph under the headline. */
  text?: string;
  /** Cities. The built-in ones are sample data. */
  cities?: GlobeCity[];
  /** Arcs between cities, by city id. The built-in ones are sample data. */
  routes?: GlobeRoute[];
  /** Heading of the city list. */
  listTitle?: string;
  /** Heading of the route list. */
  routesTitle?: string;
  /** Small note under the lists. Empty hides it. */
  dataNote?: string;
  /** Shown when there are no cities. */
  emptyText?: string;
  /** Turn the globe slowly by itself. */
  autoRotate?: boolean;
  /** Degrees per second of the slow turn. */
  rotateSpeed?: number;
  /** Start with the motion paused. */
  defaultPaused?: boolean;
  /** Longitude facing the viewer at first. */
  initialLon?: number;
  /** Latitude facing the viewer at first (-60 to 60). */
  initialLat?: number;
  /** Accessible name of the globe. */
  globeLabel?: string;
  /** Visible instructions under the globe. */
  hint?: string;
  /** Accessible name of the pause button. */
  pauseLabel?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Opts {
  cities: GlobeCity[];
  routes: GlobeRoute[];
  autoRotate: boolean;
  rotateSpeed: number;
  paused: boolean;
  reduced: boolean;
  theme: 'dark' | 'light';
  decoration: 'default' | 'none';
  accent: string;
}

interface Engine {
  sync: () => void;
  setActive: (id: string | null) => void;
  setHold: (on: boolean) => void;
  nudge: (dLon: number, dLat: number) => View;
  reset: () => View;
  view: () => View;
}

interface View {
  lon: number;
  lat: number;
}

const C = {
  root: "group/gr relative box-border grid content-center w-full max-w-full min-w-0 [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] overflow-hidden isolate @container text-[color:var(--gr-fg)] bg-[color:var(--gr-bg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--gr-accent:var(--cg-accent,var(--gr-accent-prop,#ff5a1f))] [--gr-focus:var(--cg-focus,var(--gr-fg))] [--gr-strong:var(--cg-accent-text,color-mix(in_oklab,var(--gr-accent)_78%,var(--gr-fg)))] data-[theme=dark]:[--gr-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--gr-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--gr-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--gr-line:var(--cg-border,#2f2f35)] data-[theme=dark]:[--gr-control:#5e5e5e] data-[theme=dark]:[--gr-hover:rgb(255_255_255/0.04)] data-[theme=light]:[--gr-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--gr-fg:var(--cg-fg,#101011)] data-[theme=light]:[--gr-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--gr-line:var(--cg-border,#d2d2d1)] data-[theme=light]:[--gr-control:#8f8f8f] data-[theme=light]:[--gr-hover:rgb(0_0_0/0.03)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",
  inner: "grid grid-cols-[minmax(0,1fr)] [grid-template-areas:'copy'_'globe'_'lists'] [gap:clamp(28px,4vw,48px)_clamp(32px,5vw,72px)] w-full max-w-none min-w-0 mx-auto my-0 @min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @min-[860px]:[grid-template-areas:'copy_globe'_'lists_globe'] @min-[860px]:items-start",
  copy: "[grid-area:copy] min-w-0",
  eyebrow: "flex items-center gap-2.5 mt-0 mx-0 mb-4 text-[color:var(--gr-muted)] text-[14px] font-medium leading-[1.4] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[color:var(--gr-accent)] forced-colors:text-[CanvasText] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  title: "m-0 text-[color:var(--gr-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold tracking-[-0.03em] leading-[1.04] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  text: "max-w-[52ch] mt-[18px] mx-0 mb-0 text-[color:var(--gr-muted)] text-[length:clamp(15px,1.6vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  globe: "relative [grid-area:globe] min-w-0 @min-[860px]:self-center",
  stage: "relative box-border w-full max-w-[620px] aspect-square mx-auto my-0 rounded-full cursor-grab group-data-[dragging]/gr:cursor-grabbing [touch-action:pan-y] select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--gr-focus)] before:content-[''] before:absolute before:inset-[8%] before:rounded-full before:pointer-events-none before:[background:transparent] before:[box-shadow:inset_0_0_0_1px_var(--gr-line)] after:content-[''] after:absolute after:inset-[8%] after:rounded-full after:pointer-events-none after:opacity-55 after:[background:radial-gradient(circle,color-mix(in_oklab,var(--gr-fg)_35%,transparent)_1px,transparent_1.6px)_0_0/10px_10px] after:[mask:radial-gradient(circle_at_50%_50%,#000_40%,transparent_72%)] group-data-[ready]/gr:after:hidden forced-colors:before:[background:Canvas] forced-colors:before:[box-shadow:none] forced-colors:before:border forced-colors:before:border-solid forced-colors:before:border-[CanvasText] forced-colors:after:hidden",
  canvas: "absolute inset-0 z-[1] block w-full h-full pointer-events-none",
  hint: "max-w-[44ch] mt-3 mx-auto mb-0 px-[52px] text-[color:var(--gr-muted)] text-[13px] leading-[1.5] text-center [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  pause: "absolute right-0 bottom-0 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:var(--gr-control)] rounded-[10px] bg-[color:var(--gr-bg)] text-[color:var(--gr-fg)] cursor-pointer [transition:border-color_.2s_ease,color_.2s_ease] hover:border-[color:var(--gr-fg)] aria-pressed:border-[color:var(--gr-fg)] aria-pressed:bg-[color:var(--gr-fg)] aria-pressed:text-[color:var(--gr-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--gr-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",
  lists: "grid gap-6 [grid-area:lists] min-w-0",
  block: "min-w-0",
  label: "flex items-baseline gap-2.5 mt-0 mx-0 mb-2.5 pb-2.5 border-b border-solid border-[color:var(--gr-line)] text-[color:var(--gr-fg)] text-[14px] font-semibold leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  count: "text-[color:var(--gr-muted)] [font-variant-numeric:tabular-nums] font-medium tracking-normal forced-colors:text-[CanvasText]",
  cities: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,190px),1fr))] gap-x-2 gap-y-0.5 max-h-[26rem] m-0 p-0.5 overflow-y-auto [contain:inline-size] list-none",
  city: "group/city box-border grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2.5 w-full min-h-11 py-[7px] px-2.5 border border-solid border-transparent rounded-[10px] bg-transparent text-[color:var(--gr-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] hover:border-[color:var(--gr-line)] hover:bg-[color:var(--gr-hover)] data-[on]:border-[color:var(--gr-line)] data-[on]:bg-[color:var(--gr-hover)] aria-pressed:border-[color:var(--gr-fg)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--gr-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:text-[ButtonText] forced-colors:hover:border-[Highlight] forced-colors:data-[on]:border-[Highlight] forced-colors:aria-pressed:border-[Highlight] forced-colors:hover:bg-[Canvas] forced-colors:data-[on]:bg-[Canvas]",
  dot: "row-span-2 w-[7px] h-[7px] box-content border-[1.5px] border-solid border-[color:var(--gr-control)] rounded-full [transition:background-color_.2s_ease,border-color_.2s_ease] group-data-[on]/city:border-[color:var(--gr-accent)] group-data-[on]/city:bg-[color:var(--gr-accent)] group-aria-pressed/city:border-[color:var(--gr-accent)] group-aria-pressed/city:bg-[color:var(--gr-accent)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:group-data-[on]/city:bg-[Highlight] forced-colors:group-aria-pressed/city:bg-[Highlight]",
  name: "text-[15px] font-semibold leading-[1.3] [overflow-wrap:anywhere]",
  meta: "text-[color:var(--gr-muted)] text-[13px] [font-variant-numeric:tabular-nums] leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  routes: "flex flex-wrap gap-2 m-0 p-0 list-none",
  route: "inline-flex flex-wrap items-baseline gap-1.5 max-w-full py-1.5 px-3 border border-solid border-[color:var(--gr-line)] rounded-[10px] text-[color:var(--gr-fg)] text-[13.5px] leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  arrow: "text-[color:var(--gr-strong)] forced-colors:text-[CanvasText]",
  sr: "sr-only",
  empty: "m-0 text-[color:var(--gr-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  note: "m-0 text-[color:var(--gr-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
};

type Rgb = [number, number, number];
type Vec = [number, number, number];

const SAMPLE_CITIES: GlobeCity[] = [
  { id: 'lon', name: 'London', lat: 51.51, lon: -0.13, note: 'Sample hub' },
  { id: 'nyc', name: 'New York', lat: 40.71, lon: -74.01, note: 'Sample hub' },
  { id: 'sao', name: 'São Paulo', lat: -23.55, lon: -46.63 },
  { id: 'lag', name: 'Lagos', lat: 6.52, lon: 3.38 },
  { id: 'nbo', name: 'Nairobi', lat: -1.29, lon: 36.82 },
  { id: 'dxb', name: 'Dubai', lat: 25.2, lon: 55.27, note: 'Sample hub' },
  { id: 'bom', name: 'Mumbai', lat: 19.08, lon: 72.88 },
  { id: 'sin', name: 'Singapore', lat: 1.35, lon: 103.82, note: 'Sample hub' },
  { id: 'tyo', name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { id: 'syd', name: 'Sydney', lat: -33.87, lon: 151.21 },
];
const SAMPLE_ROUTES: GlobeRoute[] = [
  { from: 'lon', to: 'nyc' },
  { from: 'nyc', to: 'sao' },
  { from: 'lon', to: 'lag' },
  { from: 'lon', to: 'dxb' },
  { from: 'dxb', to: 'nbo' },
  { from: 'dxb', to: 'bom' },
  { from: 'bom', to: 'sin' },
  { from: 'sin', to: 'tyo' },
  { from: 'sin', to: 'syd' },
];

/** Land mask: 120 x 60 cells of 3 degrees, one bit each, row 0 at 90° N, column 0 at 180° W. Derived from Natural Earth (public domain). */
const LAND =
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwL//XwAAAAAAAAAAAAAA+v//PwAfAABYAAAAAADw5OP/PwACAAH4AwwAAAA83QH+HwAAQIj/fwgAwR/r0x/8DwB4QPz///9h5f///3n8AwD++///////4P///314YID3////////4P//HzwwAMD7//////9/wMH/H3wAAMTz/////w8CAAD///wBAIT7/////wMDAAD+//8BAP7//////w8BAAD8/78CAPz//////w8AAAD8//8AAPj//////wMAAAD8/x8AAP4/7v///wkAAAD8/w8AAA7+3///fwAAAAD4/wcAAE7o////XwQAAADw/wMAAPwQ////TwcAAADg/wEAAP7/////nwAAAADgDwEAAP//7///HwAAAABADwAAgP//3///DwAAAAAADgIAwP///vj/BwAAAAAAThQAwP//f/D5AQAAAAAA+AAAwP//PXD4EAAAAAAAwAAAwP//D2DgAQAAAAAAgPgAgP//H2CAAAAAAAAAAPwAAP//H0AgIAAAAAAAAPwHAM7/DwBwDAAAAAAAAPwHAID/BwBgHwAAAAAAAP4fAID/AwBgFwEAAAAAAP7/AAD/AQDAAA4AAAAAAP7/AQD/AQCAAhwAAAAAAPz/AAD/AwAAACAAAAAAAPx/AAD/EwAAgAsAAAAAAPh/AAD/GQAA4BsAAAAAAPB/AAD/CAAA8B8AAAAAAPA/AAD+DAAA/D8AAAAAAPAPAAB+AAAA/H8AAAAAAPAPAAB+AAAA/H8AAAAAAPAHAAA8AAAA/H8AAAAAAPADAAAMAAAAGDwAAAAAAPgBAAAAAAAAADhAAAAAAHgAAAAAAAAAAABAAAAAADgAAAAAAAAAAAAwAAAAADgAAAAAAAAAAAAQAAAAABgAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAACAAAAAA+If//x8AAAAAAHAAAOj///f///8PAAAg/P8AgP////////8fAP3//x8A/P////////8HQP///wc8//////////8HAP7///////////////8P////////////////////////////////////////';

const DEG = Math.PI / 180;
const SCALE = 0.84;
const MAX_LAT = 60;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgba = (c: Rgb, a: number) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;
const toVec = (lat: number, lon: number): Vec => [Math.cos(lat * DEG) * Math.sin(lon * DEG), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon * DEG)];
const fmtLat = (v: number) => Math.abs(Math.round(v)) + '°\\u00a0' + (v >= 0 ? 'N' : 'S');
const fmtLon = (v: number) => Math.abs(Math.round(v)) + '°\\u00a0' + (v >= 0 ? 'E' : 'W');
const where = (v: View) => 'Centred on ' + fmtLon(v.lon) + ', ' + fmtLat(v.lat);

let landBits: Uint8Array | null = null;
function isLand(lat: number, lon: number) {
  if (!landBits) {
    const s = atob(LAND);
    landBits = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) landBits[i] = s.charCodeAt(i);
  }
  const r = clamp(Math.floor((90 - lat) / 3), 0, 59);
  const c = clamp(Math.floor((wrap(lon) + 180) / 3), 0, 119);
  const i = r * 120 + c;
  return ((landBits[i >> 3] ?? 0) & (1 << (i & 7))) !== 0;
}

export default function GlobeReach({
  eyebrow = 'Sample network',
  title = 'Close to every customer, wherever they are.',
  text = 'Requests land at the nearest city and travel the shortest path home. Turn the globe to follow a route, or read the full list beside it.',
  cities = SAMPLE_CITIES,
  routes = SAMPLE_ROUTES,
  listTitle = 'Cities',
  routesTitle = 'Routes',
  dataNote = 'Sample cities and routes, for illustration only.',
  emptyText = 'No cities yet.',
  autoRotate = true,
  rotateSpeed = 6,
  defaultPaused = false,
  initialLon = 20,
  initialLat = 18,
  globeLabel = 'Globe',
  hint = 'Drag the globe or use the arrow keys to turn it. Home resets the view.',
  pauseLabel = 'Pause globe animation',
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: GlobeReachProps) {
  const uid = useId();
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [paused, setPaused] = useState(defaultPaused);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [view, setView] = useState<View>({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const opts = useRef<Opts>({ cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent });
  const startRef = useRef<View>({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });

  const byId = new Map(cities.map((c) => [c.id, c]));
  const validRoutes = routes.filter((r) => r.from !== r.to && byId.has(r.from) && byId.has(r.to));
  const moves = autoRotate || validRoutes.length > 0;
  const active = hovered ?? pinned;

  // The engine: one canvas loop per instance.
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !stage || !canvas || !ctx) return;
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const pc = probe.getContext('2d', { willReadFrequently: true });
    const forced = window.matchMedia('(forced-colors: active)');

    let w = 0;
    let h = 0;
    let dpr = 1;
    let R = 0;
    let raf = 0;
    let last = 0;
    let frames = 0;
    let clock = 0;
    let onScreen = false;
    let shown = document.visibilityState !== 'hidden';
    let dirty = true;
    let hold = false;
    let holdUntil = 0;
    let holdTimer = 0;
    let activeId: string | null = null;
    let lon = startRef.current.lon;
    let lat = startRef.current.lat;
    let tLon = lon;
    let tLat = lat;
    let vLon = 0;
    let drag: { id: number; x: number; y: number; touch: boolean; t: number } | null = null;
    // Dots: unit vectors plus a land flag; projected positions reuse these arrays.
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let pz = new Float32Array(0);
    let land = new Uint8Array(0);
    let sx = new Float32Array(0);
    let sy = new Float32Array(0);
    let sz = new Float32Array(0);
    let cityVec = new Map<string, Vec>();
    let arcs: { a: Vec; b: Vec; w: number; s: number; lift: number; phase: number; period: number }[] = [];
    let col = { land: [0, 0, 0] as Rgb, sea: [0, 0, 0] as Rgb, arc: [0, 0, 0] as Rgb, head: [0, 0, 0] as Rgb, city: [0, 0, 0] as Rgb, bg: [0, 0, 0] as Rgb, fg: [0, 0, 0] as Rgb, font: 'sans-serif' };

    const toRgb = (c: string, fb: Rgb): Rgb => {
      if (!pc || !c) return fb;
      pc.fillStyle = '#010203';
      pc.fillStyle = c;
      if (pc.fillStyle === '#010203' && c !== '#010203') return fb;
      pc.clearRect(0, 0, 1, 1);
      pc.fillRect(0, 0, 1, 1);
      const d = pc.getImageData(0, 0, 1, 1).data;
      return [d[0] ?? fb[0], d[1] ?? fb[1], d[2] ?? fb[2]];
    };
    const readColors = () => {
      const cs = getComputedStyle(root);
      const light = opts.current.theme === 'light';
      const a = toRgb(cs.getPropertyValue('--gr-accent').trim(), [37, 99, 235]);
      const bg = toRgb(cs.getPropertyValue('--gr-bg').trim(), light ? [255, 255, 255] : [10, 10, 10]);
      const fg = toRgb(cs.getPropertyValue('--gr-fg').trim(), light ? [10, 10, 10] : [245, 245, 245]);
      col.font = cs.fontFamily || 'sans-serif';
      if (forced.matches) {
        const text = toRgb(cs.color, [255, 255, 255]);
        const back = toRgb(cs.backgroundColor, [0, 0, 0]);
        col = { ...col, land: text, sea: text, arc: text, head: text, city: text, bg: back, fg: text };
      } else {
        // Neutral dots from the text colour; only the routes and their travelling heads use the accent.
        col = { ...col, land: fg, sea: mix(fg, bg, light ? 0.55 : 0.5), arc: a, head: a, city: fg, bg, fg };
      }
    };

    const buildDots = () => {
      const n = Math.round(clamp((4 * Math.PI * R * R) / 34, 2400, 14000));
      const ga = Math.PI * (3 - Math.sqrt(5));
      const xs: number[] = [];
      const ys: number[] = [];
      const zs: number[] = [];
      const ls: number[] = [];
      for (let i = 0; i < n; i++) {
        const y = 1 - (2 * (i + 0.5)) / n;
        const r = Math.sqrt(1 - y * y);
        const th = i * ga;
        const x = Math.cos(th) * r;
        const z = Math.sin(th) * r;
        const isL = isLand(Math.asin(y) / DEG, Math.atan2(x, z) / DEG);
        // Land keeps every dot, the sea only one in five: land reads denser.
        if (!isL && i % 5 !== 0) continue;
        xs.push(x);
        ys.push(y);
        zs.push(z);
        ls.push(isL ? 1 : 0);
      }
      px = Float32Array.from(xs);
      py = Float32Array.from(ys);
      pz = Float32Array.from(zs);
      land = Uint8Array.from(ls);
      sx = new Float32Array(px.length);
      sy = new Float32Array(px.length);
      sz = new Float32Array(px.length);
      root.setAttribute('data-dots', String(px.length));
    };

    const buildData = () => {
      const o = opts.current;
      cityVec = new Map(o.cities.map((c) => [c.id, toVec(c.lat, c.lon)]));
      arcs = [];
      o.routes.forEach((r, i) => {
        const a = cityVec.get(r.from);
        const b = cityVec.get(r.to);
        if (!a || !b || r.from === r.to) return;
        const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);
        const om = Math.acos(dot);
        if (om < 0.01) return;
        arcs.push({ a, b, w: om, s: Math.sin(om), lift: 0.06 + 0.3 * (om / Math.PI), phase: (i * 0.37) % 1, period: 3.4 + (i % 3) * 0.7 });
      });
    };

    // Rotation: centre longitude around the vertical axis, then tilt by the centre latitude.
    let cl = 1;
    let sl = 0;
    let ct = 1;
    let st = 0;
    const setRot = () => {
      cl = Math.cos(lon * DEG);
      sl = Math.sin(lon * DEG);
      ct = Math.cos(lat * DEG);
      st = Math.sin(lat * DEG);
    };
    const out: Vec = [0, 0, 0];
    const rot = (x: number, y: number, z: number) => {
      const x1 = x * cl - z * sl;
      const z1 = x * sl + z * cl;
      out[0] = x1;
      out[1] = y * ct - z1 * st;
      out[2] = y * st + z1 * ct;
      return out;
    };
    const arcPoint = (arc: (typeof arcs)[number], t: number) => {
      const k1 = Math.sin((1 - t) * arc.w) / arc.s;
      const k2 = Math.sin(t * arc.w) / arc.s;
      const m = 1 + arc.lift * Math.sin(Math.PI * t);
      const p = rot((arc.a[0] * k1 + arc.b[0] * k2) * m, (arc.a[1] * k1 + arc.b[1] * k2) * m, (arc.a[2] * k1 + arc.b[2] * k2) * m);
      const vis = p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;
      return { x: w / 2 + p[0] * R, y: h / 2 - p[1] * R, vis };
    };
    const strokeArc = (arc: (typeof arcs)[number], t0: number, t1: number, steps: number) => {
      let prev = arcPoint(arc, t0);
      ctx.beginPath();
      for (let i = 1; i <= steps; i++) {
        const p = arcPoint(arc, t0 + ((t1 - t0) * i) / steps);
        if (prev.vis && p.vis) {
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(p.x, p.y);
        }
        prev = p;
      }
      ctx.stroke();
    };

    const draw = () => {
      const o = opts.current;
      const still = o.reduced;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (!R) return;
      setRot();
      const cx = w / 2;
      const cy = h / 2;
      const n = px.length;
      for (let i = 0; i < n; i++) {
        const p = rot(px[i] ?? 0, py[i] ?? 0, pz[i] ?? 0);
        sx[i] = cx + p[0] * R;
        sy[i] = cy - p[1] * R;
        sz[i] = p[2];
      }
      // Dots in depth bands: the limb is fainter and smaller, so the sphere reads round.
      const ds = clamp(R / 240, 0.7, 1.4);
      for (let band = 0; band < 4; band++) {
        const lo = band / 4;
        const hi = (band + 1) / 4;
        const z = (lo + hi) / 2;
        for (let kind = 0; kind < 2; kind++) {
          const isL = kind === 1;
          const r = (isL ? 0.75 + 0.75 * z : 0.55 + 0.45 * z) * ds;
          ctx.fillStyle = rgba(isL ? col.land : col.sea, isL ? 0.28 + 0.7 * z : 0.12 + 0.3 * z);
          ctx.beginPath();
          for (let i = 0; i < n; i++) {
            const zz = sz[i] ?? 0;
            if (zz <= 0.02 || zz < lo || zz >= hi + (band === 3 ? 1 : 0) || (land[i] === 1) !== isL) continue;
            const x = sx[i] ?? 0;
            const y = sy[i] ?? 0;
            ctx.moveTo(x + r, y);
            ctx.arc(x, y, r, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }

      // Routes: a faint full arc, and while moving a bright comet travelling along it.
      ctx.lineCap = 'round';
      for (const arc of arcs) {
        ctx.strokeStyle = rgba(col.arc, still ? 0.7 : 0.28);
        ctx.lineWidth = still ? 1.4 : 1;
        strokeArc(arc, 0, 1, 40);
        if (still) continue;
        const local = ((clock / arc.period + arc.phase) % 1) / 0.78;
        if (local > 1) continue;
        const head = local;
        const tail = Math.max(0, head - 0.3);
        const parts = 10;
        for (let j = 0; j < parts; j++) {
          const a0 = tail + ((head - tail) * j) / parts;
          const a1 = tail + ((head - tail) * (j + 1)) / parts;
          ctx.strokeStyle = rgba(col.arc, 0.15 + (0.85 * (j + 1)) / parts);
          ctx.lineWidth = 1 + (1.4 * (j + 1)) / parts;
          strokeArc(arc, a0, a1, 2);
        }
        const hp = arcPoint(arc, head);
        if (hp.vis) {
          ctx.fillStyle = rgba(col.head, 1);
          ctx.beginPath();
          ctx.arc(hp.x, hp.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cities on the near side, and the highlighted one with a ring and its name.
      let label: { x: number; y: number; name: string } | null = null;
      for (const c of o.cities) {
        const v = cityVec.get(c.id);
        if (!v) continue;
        const p = rot(v[0], v[1], v[2]);
        if (p[2] <= 0.04) continue;
        const x = cx + p[0] * R;
        const y = cy - p[1] * R;
        const on = c.id === activeId;
        ctx.fillStyle = rgba(col.city, 1);
        ctx.beginPath();
        ctx.arc(x, y, on ? 4 : 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = rgba(on ? col.arc : col.city, on ? 1 : 0.45);
        ctx.lineWidth = on ? 2 : 1;
        ctx.beginPath();
        ctx.arc(x, y, on ? 11 : 6, 0, Math.PI * 2);
        ctx.stroke();
        if (on) label = { x, y, name: c.name };
      }
      if (label) {
        ctx.font = '600 13px ' + col.font;
        const name = label.name.length > 32 ? label.name.slice(0, 31) + '…' : label.name;
        const tw = ctx.measureText(name).width;
        const bw = tw + 18;
        const bx = clamp(label.x - bw / 2, 4, Math.max(4, w - bw - 4));
        const by = label.y - 44 < 4 ? label.y + 18 : label.y - 44;
        ctx.fillStyle = rgba(col.bg, 0.9);
        ctx.strokeStyle = rgba(col.arc, 0.9);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, 26, 13);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = rgba(col.fg, 1);
        ctx.textBaseline = 'middle';
        ctx.fillText(name, bx + 9, by + 13.5);
      }
    };

    const spinning = () => {
      const o = opts.current;
      return o.autoRotate && !o.paused && !o.reduced && o.rotateSpeed !== 0 && !hold && !drag && !activeId && performance.now() >= holdUntil;
    };
    const travelling = () => {
      const o = opts.current;
      return arcs.length > 0 && !o.paused && !o.reduced;
    };
    const easing = () => Math.abs(wrap(tLon - lon)) > 0.05 || Math.abs(tLat - lat) > 0.05;
    const moving = () => spinning() || travelling() || easing() || Math.abs(vLon) > 0.002;
    const canRun = () => onScreen && shown && w > 0 && h > 0;
    const setState = () => {
      const o = opts.current;
      root.setAttribute('data-state', raf ? 'running' : o.reduced ? 'static' : o.paused ? 'paused' : 'idle');
      root.setAttribute('data-lon', String(Math.round(lon)));
      root.setAttribute('data-lat', String(Math.round(lat)));
    };

    const frame = (now: number) => {
      raf = 0;
      if (!canRun()) {
        setState();
        return;
      }
      const dt = last ? Math.min(now - last, 50) : 16.67;
      last = now;
      const o = opts.current;
      if (spinning()) {
        const d = (o.rotateSpeed * dt) / 1000;
        lon = wrap(lon - d);
        tLon = wrap(tLon - d);
      }
      if (travelling()) clock += dt / 1000;
      if (Math.abs(vLon) > 0.002 && !drag) {
        lon = wrap(lon + vLon * dt);
        tLon = lon;
        vLon *= Math.pow(0.94, dt / 16.67);
      } else if (!drag) vLon = 0;
      if (easing() && !drag) {
        const k = 1 - Math.pow(0.88, dt / 16.67);
        lon = wrap(lon + wrap(tLon - lon) * k);
        lat += (tLat - lat) * k;
      }
      draw();
      dirty = false;
      frames++;
      if (frames % 6 === 0) {
        root.setAttribute('data-frames', String(frames));
        setState();
      }
      if (moving()) raf = requestAnimationFrame(frame);
      else {
        last = 0;
        setState();
      }
    };
    const kick = () => {
      if (!canRun()) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf && (dirty || moving())) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
      setState();
    };
    // After an interaction the slow turn waits a moment, then picks up again.
    const holdFor = (ms: number) => {
      holdUntil = performance.now() + ms;
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(kick, ms + 20);
    };
    const redraw = () => {
      dirty = true;
      kick();
    };

    const sync = () => {
      readColors();
      buildData();
      const o = opts.current;
      if (o.reduced) {
        lon = tLon;
        lat = tLat;
        vLon = 0;
      }
      redraw();
    };

    const resize = () => {
      const nw = stage.clientWidth;
      const nh = stage.clientHeight;
      const nd = Math.min(window.devicePixelRatio || 1, 2);
      if (nw === w && nh === h && nd === dpr) return;
      const oldR = R;
      w = nw;
      h = nh;
      dpr = nd;
      R = (Math.min(w, h) / 2) * SCALE;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (!oldR || Math.abs(R - oldR) / oldR > 0.15) buildDots();
      redraw();
    };

    const toCity = (id: string | null) => {
      const had = activeId;
      activeId = id;
      root.setAttribute('data-active', id ?? '');
      const c = id ? opts.current.cities.find((x) => x.id === id) : undefined;
      if (c) {
        tLon = wrap(c.lon);
        tLat = clamp(c.lat, -MAX_LAT, MAX_LAT);
        vLon = 0;
        if (opts.current.reduced) {
          lon = tLon;
          lat = tLat;
        }
      } else if (had) holdFor(2500);
      redraw();
    };
    const nudge = (dLon: number, dLat: number): View => {
      tLon = wrap(tLon + dLon);
      tLat = clamp(tLat + dLat, -MAX_LAT, MAX_LAT);
      vLon = 0;
      if (opts.current.reduced) {
        lon = tLon;
        lat = tLat;
      }
      holdFor(3000);
      redraw();
      return { lon: tLon, lat: tLat };
    };

    // Drag: grab the surface. Touch turns it sideways only (the page keeps its vertical scroll).
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch', t: e.timeStamp };
      vLon = 0;
      tLon = lon;
      tLat = lat;
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        /* the pointer may already be gone */
      }
      root.setAttribute('data-dragging', '');
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id || !R) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      const dt = Math.max(1, e.timeStamp - drag.t);
      const dLon = -(dx / R) / DEG;
      lon = wrap(lon + dLon);
      if (!drag.touch) lat = clamp(lat + dy / R / DEG, -MAX_LAT, MAX_LAT);
      tLon = lon;
      tLat = lat;
      vLon = vLon * 0.5 + (dLon / dt) * 0.5;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.t = e.timeStamp;
      redraw();
    };
    const onUp = (e: PointerEvent) => {
      const d = drag;
      if (!d || e.pointerId !== d.id) return;
      drag = null;
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
      // A pause before release means no fling.
      if (e.timeStamp - d.t > 80 || opts.current.reduced || e.type !== 'pointerup') vLon = 0;
      vLon = clamp(vLon, -0.6, 0.6);
      root.removeAttribute('data-dragging');
      holdFor(2500);
      setView({ lon: Math.round(lon), lat: Math.round(lat) });
      redraw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      onScreen = !!e && e.isIntersecting;
      if (onScreen) dirty = true;
      kick();
    });
    io.observe(stage);
    const onVis = () => {
      shown = document.visibilityState !== 'hidden';
      kick();
    };
    document.addEventListener('visibilitychange', onVis);
    forced.addEventListener('change', sync);
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('lostpointercapture', onUp);

    resize();
    engine.current = {
      sync,
      setActive: toCity,
      setHold: (on) => {
        hold = on;
        if (!on) holdFor(1500);
        kick();
      },
      nudge,
      reset: () => nudge(wrap(startRef.current.lon - tLon), startRef.current.lat - tLat),
      view: () => ({ lon: Math.round(tLon), lat: Math.round(tLat) }),
    };
    sync();
    root.setAttribute('data-ready', '');

    return () => {
      engine.current = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      window.clearTimeout(holdTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      forced.removeEventListener('change', sync);
      if (drag && stage.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);
      drag = null;
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('lostpointercapture', onUp);
      root.removeAttribute('data-ready');
      root.removeAttribute('data-dragging');
    };
  }, []);

  // Options, pause, reduced motion and theme: hand them to the running engine.
  useEffect(() => {
    opts.current = { cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent };
    engine.current?.sync();
  }, [cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent]);

  useEffect(() => {
    engine.current?.setActive(active);
  }, [active]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const en = engine.current;
    if (!en) return;
    const step = e.shiftKey ? 30 : 10;
    let next: View | null = null;
    if (e.key === 'ArrowRight') next = en.nudge(step, 0);
    else if (e.key === 'ArrowLeft') next = en.nudge(-step, 0);
    else if (e.key === 'ArrowUp') next = en.nudge(0, step * 0.8);
    else if (e.key === 'ArrowDown') next = en.nudge(0, -step * 0.8);
    else if (e.key === 'PageUp') next = en.nudge(45, 0);
    else if (e.key === 'PageDown') next = en.nudge(-45, 0);
    else if (e.key === 'Home') next = en.reset();
    if (!next) return;
    e.preventDefault();
    setView({ lon: Math.round(next.lon), lat: Math.round(next.lat) });
  };

  // The globe turns by itself, so the slider reports where it is now and then.
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = engine.current?.view();
      if (now) setView((v) => (v.lon === now.lon && v.lat === now.lat ? v : now));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const titleId = uid + '-title';
  const hintId = uid + '-hint';
  const vars = { '--gr-accent-prop': accent, minHeight: height } as CSSProperties;

  return (
    <section id={id} data-mech="globe-reach" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <div className={C.inner}>
        <div className={C.copy}>
          {eyebrow ? <p className={C.eyebrow}>{eyebrow}</p> : null}
          <h2 id={titleId} className={C.title}>
            {title}
          </h2>
          {text ? <p className={C.text}>{text}</p> : null}
        </div>

        <div className={C.globe}>
          <div
            ref={stageRef}
            className={C.stage}
            role="slider"
            tabIndex={0}
            aria-label={globeLabel}
            aria-describedby={hintId}
            aria-valuemin={-180}
            aria-valuemax={180}
            aria-valuenow={Math.round(view.lon)}
            aria-valuetext={where(view)}
            aria-orientation="horizontal"
            onKeyDown={onKey}
            onFocus={(e) => {
              // Keyboard focus stops the slow turn while the arrow keys are in charge; a click does not.
              if (e.currentTarget.matches(':focus-visible')) engine.current?.setHold(true);
              const v = engine.current?.view();
              if (v) setView(v);
            }}
            onBlur={() => engine.current?.setHold(false)}
          >
            <canvas ref={canvasRef} className={C.canvas} aria-hidden="true" />
          </div>
          <p id={hintId} className={C.hint}>
            {hint}
          </p>
          {moves ? (
            <button data-m="key" type="button" className={C.pause} aria-pressed={paused} aria-label={pauseLabel} onClick={() => setPaused((p) => !p)}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                {paused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />}
              </svg>
            </button>
          ) : null}
        </div>

        <div data-m="pane" className={C.lists}>
          <div className={C.block}>
            <h3 id={uid + '-cities'} className={C.label}>
              {listTitle} <span className={C.count}><MechDrum text={String(cities.length)} /></span>
            </h3>
            {cities.length ? (
              <ul className={C.cities} aria-labelledby={uid + '-cities'}>
                {cities.map((c) => (
                  <li key={c.id}>
                    <button data-m="key"
                      type="button"
                      className={C.city}
                      aria-pressed={pinned === c.id}
                      data-on={active === c.id ? '' : undefined}
                      onMouseEnter={() => setHovered(c.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(c.id)}
                      onBlur={() => setHovered(null)}
                      onClick={() => setPinned((p) => (p === c.id ? null : c.id))}
                    >
                      <span className={C.dot} aria-hidden="true" />
                      <span className={C.name}>{c.name}</span>
                      <span className={C.meta}>
                        {c.note ? c.note + ' · ' : ''}
                        {fmtLat(c.lat)}, {fmtLon(c.lon)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={C.empty}>{emptyText}</p>
            )}
          </div>
          {validRoutes.length ? (
            <div className={C.block}>
              <h3 id={uid + '-routes'} className={C.label}>
                {routesTitle} <span className={C.count}><MechDrum text={String(validRoutes.length)} /></span>
              </h3>
              <ul className={C.routes} aria-labelledby={uid + '-routes'}>
                {validRoutes.map((r, i) => (
                  <li data-m="tag" key={r.from + '-' + r.to + '-' + i} className={C.route}>
                    <span>{byId.get(r.from)?.name}</span>
                    <span className={C.arrow} aria-hidden="true">
                      →
                    </span>
                    <span className={C.sr}> to </span>
                    <span>{byId.get(r.to)?.name}</span>
                    {r.label ? <span className={C.meta}>{r.label}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {dataNote ? <p className={C.note}>{dataNote}</p> : null}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};