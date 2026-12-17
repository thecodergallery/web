var e=`import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';

/**
 * GlobeReach — a section with a headline and a lit, dotted 3D globe rendered
 * in WebGL2: land is a dense field of shaded dots, the sea a sparse one, a
 * day/night terminator sweeps as it turns, a fresnel atmosphere glows at the
 * rim, and arcs travel between cities with a bloom-lit pulse that flares on
 * arrival. Drag it (mouse, pen or a sideways swipe on touch) or turn it with
 * the arrow keys. Every city and route is also a real text list beside the
 * globe. Reduced motion shows a still globe that can still be turned; a
 * canvas-2D globe is drawn instead where WebGL2 is unavailable. Tailwind
 * CSS. Zero dependencies.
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

export type GlobeMode = 'network' | 'night' | 'orbit';
export type GlobePreset = '' | 'network' | 'night' | 'orbit' | 'minimal';
export type GlobeQuality = 'auto' | 'high' | 'low';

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
  /** Second colour: tints the atmosphere, terminator and night glow. */
  accent2?: string;
  /**
   * Arrangement of the render: 'network' highlights routes and cities as a
   * live map, 'night' plays up the day/night terminator with warm city
   * lights on the dark side, 'orbit' adds a slow cinematic breathing drift.
   */
  mode?: GlobeMode;
  /** Named bundle of the settings below. '' leaves them as given. */
  preset?: GlobePreset;
  /** Scales how many dots make up land and sea (0.5–1.6). */
  dotDensity?: number;
  /** Scales the size of each dot (0.6–1.6). */
  dotSize?: number;
  /** Scales how strongly lighting fades toward the limb (0.5–1.6). */
  depthContrast?: number;
  /** Strength of the fresnel atmosphere rim. 0 turns it off. */
  atmosphereIntensity?: number;
  /** Strength of the soft bloom pass. 0 turns it off. */
  bloomIntensity?: number;
  /** Amount of film grain over the render. 0 turns it off. */
  grainAmount?: number;
  /** Speed of the travelling arc pulse, independent of rotateSpeed. */
  arcSpeed?: number;
  /** Flare the arc's head when it reaches its destination. */
  arcPulse?: boolean;
  /** Fixed direction of the sun, in degrees. Moves the day/night line. */
  sunLon?: number;
  /** Scales drag momentum and its fling after release. */
  pointerInertia?: number;
  /** Render quality. 'auto' judges the device; 'low' drops bloom and grain. */
  quality?: GlobeQuality;
  decoration?: 'default' | 'none';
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
  accent2: string;
  mode: GlobeMode;
  dotDensity: number;
  dotSize: number;
  depthContrast: number;
  atmosphereIntensity: number;
  bloomIntensity: number;
  grainAmount: number;
  arcSpeed: number;
  arcPulse: boolean;
  sunLon: number;
  pointerInertia: number;
  quality: GlobeQuality;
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
  root: "group/gr relative box-border grid content-center w-full max-w-full min-w-0 [padding:clamp(48px,8vw,112px)_clamp(20px,5vw,64px)] overflow-hidden isolate @container text-[color:var(--gr-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--gr-accent:var(--cg-accent,var(--gr-accent-prop,#e66bff))] [--gr-focus:var(--cg-focus,var(--gr-accent))] [background:radial-gradient(60%_55%_at_78%_45%,var(--gr-glow),transparent_70%),radial-gradient(50%_60%_at_0%_100%,var(--gr-glow-2),transparent_70%),var(--gr-bg)] data-[theme=dark]:[--gr-bg:var(--cg-bg,#0b0710)] data-[theme=dark]:[--gr-fg:var(--cg-fg,#f6eefa)] data-[theme=dark]:[--gr-muted:var(--cg-muted,#c4b4cd)] data-[theme=dark]:[--gr-line:var(--cg-border,rgb(246_238_250/0.14))] data-[theme=dark]:[--gr-strong:color-mix(in_oklab,var(--gr-accent)_78%,#fff)] data-[theme=dark]:[--gr-glow:color-mix(in_oklab,var(--gr-accent)_12%,transparent)] data-[theme=dark]:[--gr-glow-2:rgb(90_40_140/0.16)] data-[theme=dark]:[--gr-hover:color-mix(in_oklab,var(--gr-accent)_14%,transparent)] data-[theme=light]:[--gr-bg:var(--cg-bg,#f8f4f9)] data-[theme=light]:[--gr-fg:var(--cg-fg,#1c0c22)] data-[theme=light]:[--gr-muted:var(--cg-muted,#54435c)] data-[theme=light]:[--gr-line:var(--cg-border,rgb(28_12_34/0.14))] data-[theme=light]:[--gr-strong:color-mix(in_oklab,var(--gr-accent)_42%,#1c0c22)] data-[theme=light]:[--gr-glow:color-mix(in_oklab,var(--gr-accent)_12%,transparent)] data-[theme=light]:[--gr-glow-2:rgb(200_120_220/0.1)] data-[theme=light]:[--gr-hover:color-mix(in_oklab,var(--gr-accent)_12%,transparent)] data-[decoration=none]:[background:var(--gr-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",
  inner: "grid grid-cols-[minmax(0,1fr)] [grid-template-areas:'copy'_'globe'_'lists'] [gap:clamp(28px,4vw,48px)_clamp(32px,5vw,72px)] w-full max-w-[1200px] min-w-0 mx-auto my-0 @min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @min-[860px]:[grid-template-areas:'copy_globe'_'lists_globe'] @min-[860px]:items-start",
  copy: "[grid-area:copy] min-w-0",
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--gr-strong)] text-[12px] font-[650] tracking-[0.2em] leading-[1.4] uppercase [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  title: "m-0 text-[color:var(--gr-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(32px,5vw,58px)] font-[640] tracking-[-0.025em] leading-[1.04] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  text: "max-w-[52ch] mt-[18px] mx-0 mb-0 text-[color:var(--gr-muted)] text-[length:clamp(15px,1.6vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  globe: "relative [grid-area:globe] min-w-0 @min-[860px]:self-center",
  stage: "relative box-border w-full max-w-[620px] aspect-square mx-auto my-0 rounded-full cursor-grab group-data-[dragging]/gr:cursor-grabbing [touch-action:pan-y] select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--gr-focus)] after:content-[''] after:absolute after:inset-[8%] after:rounded-full after:pointer-events-none after:opacity-55 after:[background:radial-gradient(circle,color-mix(in_oklab,var(--gr-accent)_45%,transparent)_1px,transparent_1.6px)_0_0/10px_10px] after:[mask:radial-gradient(circle_at_50%_50%,#000_40%,transparent_72%)] group-data-[ready]/gr:after:hidden forced-colors:after:hidden",
  canvas: "absolute inset-0 z-[1] block w-full h-full pointer-events-none",
  tip: "absolute left-0 top-0 z-[2] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full border border-solid border-[color:color-mix(in_oklab,var(--gr-accent)_55%,transparent)] bg-[color:color-mix(in_srgb,var(--gr-bg)_88%,transparent)] px-3 py-1.5 text-[13px] font-semibold leading-none text-[color:var(--gr-fg)] opacity-0 [transition:opacity_.15s_ease] data-[on]:opacity-100 forced-colors:border-[CanvasText] forced-colors:text-[CanvasText] forced-colors:bg-[Canvas]",
  hint: "max-w-[44ch] mt-3 mx-auto mb-0 px-[52px] text-[color:var(--gr-muted)] text-[13px] leading-[1.5] text-center [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  pause: "absolute right-0 bottom-0 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:color-mix(in_oklab,var(--gr-fg)_50%,var(--gr-bg))] rounded-full bg-[color:color-mix(in_srgb,var(--gr-bg)_82%,transparent)] text-[color:var(--gr-fg)] cursor-pointer [transition:border-color_.2s_ease,color_.2s_ease] hover:border-[color:var(--gr-strong)] aria-pressed:border-[color:var(--gr-strong)] aria-pressed:text-[color:var(--gr-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--gr-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",
  lists: "grid gap-6 [grid-area:lists] min-w-0",
  block: "min-w-0",
  label: "flex items-baseline gap-2.5 mt-0 mx-0 mb-2.5 pb-2.5 border-b border-solid border-[color:var(--gr-line)] text-[color:var(--gr-fg)] text-[13px] font-[650] tracking-[0.12em] leading-[1.4] uppercase [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  count: "text-[color:var(--gr-muted)] [font-variant-numeric:tabular-nums] font-medium tracking-normal forced-colors:text-[CanvasText]",
  cities: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,190px),1fr))] gap-x-2 gap-y-0.5 max-h-[26rem] m-0 p-0.5 overflow-y-auto [contain:inline-size] list-none",
  city: "group/city box-border grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2.5 w-full min-h-11 py-[7px] px-2.5 border border-solid border-transparent rounded-xl bg-transparent text-[color:var(--gr-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] hover:border-[color:color-mix(in_oklab,var(--gr-accent)_45%,transparent)] hover:bg-[color:var(--gr-hover)] data-[on]:border-[color:color-mix(in_oklab,var(--gr-accent)_45%,transparent)] data-[on]:bg-[color:var(--gr-hover)] aria-pressed:border-[color:var(--gr-strong)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--gr-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:text-[ButtonText] forced-colors:hover:border-[Highlight] forced-colors:data-[on]:border-[Highlight] forced-colors:aria-pressed:border-[Highlight] forced-colors:hover:bg-[Canvas] forced-colors:data-[on]:bg-[Canvas]",
  dot: "row-span-2 w-[9px] h-[9px] box-content border-2 border-solid border-[color:var(--gr-strong)] rounded-full [transition:background-color_.2s_ease] group-data-[on]/city:bg-[color:var(--gr-strong)] group-aria-pressed/city:bg-[color:var(--gr-strong)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:group-data-[on]/city:bg-[Highlight] forced-colors:group-aria-pressed/city:bg-[Highlight]",
  name: "text-[15px] font-semibold leading-[1.3] [overflow-wrap:anywhere]",
  meta: "text-[color:var(--gr-muted)] text-[12.5px] [font-variant-numeric:tabular-nums] leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
  routes: "flex flex-wrap gap-2 m-0 p-0 list-none",
  route: "inline-flex flex-wrap items-baseline gap-1.5 max-w-full py-1.5 px-3 border border-solid border-[color:var(--gr-line)] rounded-full text-[color:var(--gr-fg)] text-[13.5px] leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",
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

/** Named bundles for the Preset control. '' leaves individual props alone. */
const PRESETS: Record<Exclude<GlobePreset, ''>, Partial<GlobeReachProps>> = {
  network: { mode: 'network', theme: 'dark', accent: '#E66BFF', accent2: '#6BA8FF', dotDensity: 1, dotSize: 1, atmosphereIntensity: 1, bloomIntensity: 1, grainAmount: 1, arcSpeed: 1, sunLon: -35, rotateSpeed: 6 },
  night: { mode: 'night', theme: 'dark', accent: '#FFB454', accent2: '#2E4FA3', dotDensity: 1.1, dotSize: 0.9, atmosphereIntensity: 1.3, bloomIntensity: 1.4, grainAmount: 1.2, arcSpeed: 0.8, sunLon: -150, rotateSpeed: 3 },
  orbit: { mode: 'orbit', theme: 'dark', accent: '#8FE3C8', accent2: '#C9A6FF', dotDensity: 0.85, dotSize: 1.2, atmosphereIntensity: 1.6, bloomIntensity: 1.6, grainAmount: 0.8, arcSpeed: 1.4, sunLon: 20, rotateSpeed: 10 },
  minimal: { mode: 'network', theme: 'light', accent: '#2A2A2A', accent2: '#6B6B6B', dotDensity: 0.6, dotSize: 0.8, atmosphereIntensity: 0.3, bloomIntensity: 0, grainAmount: 0, arcSpeed: 0.6, sunLon: -35, rotateSpeed: 2.5 },
};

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
const fmtLat = (v: number) => Math.abs(Math.round(v)) + '° ' + (v >= 0 ? 'N' : 'S');
const fmtLon = (v: number) => Math.abs(Math.round(v)) + '° ' + (v >= 0 ? 'E' : 'W');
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

// ---------------------------------------------------------------------------
// WebGL2 shaders. Everything rotates by the same two-angle (lon/lat) formula
// the 2D fallback uses, computed per-vertex from the object-space point, so a
// point's screen position always matches its canvas-2D equivalent exactly.
// ---------------------------------------------------------------------------
const ROTATE_GLSL = \`
  vec3 rotate(vec3 p, float cl, float sl, float ct, float st) {
    float x1 = p.x * cl - p.z * sl;
    float z1 = p.x * sl + p.z * cl;
    float y2 = p.y * ct - z1 * st;
    float z2 = p.y * st + z1 * ct;
    return vec3(x1, y2, z2);
  }
  vec2 toNdc(vec2 screenPx, vec2 viewportPx) {
    return vec2(screenPx.x / viewportPx.x * 2.0 - 1.0, 1.0 - screenPx.y / viewportPx.y * 2.0);
  }
\`;

const VS_POINTS = \`#version 300 es
  precision highp float;
  in vec3 aPos;
  in float aLand;
  in float aActive;
  uniform float uCl, uSl, uCt, uSt, uBreathe;
  uniform vec2 uCenterPx, uViewportPx;
  uniform float uRpx, uDotSize, uDpr, uIsCity;
  uniform vec3 uSunDir;
  out float vLand, vZ, vLight, vActive;
  \${ROTATE_GLSL}
  void main() {
    vec3 world = rotate(aPos, uCl, uSl, uCt, uSt) * uBreathe;
    vLight = dot(normalize(world), uSunDir);
    vZ = world.z;
    vLand = aLand;
    vActive = aActive;
    gl_Position = vec4(toNdc(uCenterPx + vec2(world.x, -world.y) * uRpx, uViewportPx), 0.0, 1.0);
    float base = uIsCity > 0.5 ? (aActive > 0.5 ? 3.4 : 2.5) : mix(1.05, 1.55, aLand);
    gl_PointSize = (base + 1.1 * max(world.z, 0.0)) * uDotSize * uDpr;
  }
\`;

const FS_POINTS = \`#version 300 es
  precision highp float;
  in float vLand, vZ, vLight, vActive;
  uniform vec3 uLandColor, uSeaColor, uCityColor, uActiveColor, uNightGlow;
  uniform float uAmbient, uIsCity, uNightStrength;
  out vec4 fragColor;
  void main() {
    if (vZ <= 0.0) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float d = dot(uv, uv);
    if (uIsCity > 0.5) {
      float ring = smoothstep(1.0, 0.8, d) - smoothstep(0.55, 0.38, d);
      float core = 1.0 - smoothstep(0.0, 0.46, d);
      float a = clamp(ring * 1.5 + core, 0.0, 1.0);
      if (a < 0.02) discard;
      fragColor = vec4(mix(uCityColor, uActiveColor, vActive), a);
      return;
    }
    if (d > 1.0) discard;
    float edge = smoothstep(1.0, 0.7, d);
    float lit = clamp(vLight * 0.5 + 0.5, 0.0, 1.0);
    float shade = mix(uAmbient, 1.0, pow(lit, 0.85));
    vec3 col = mix(uSeaColor, uLandColor, vLand) * shade + uNightGlow * (1.0 - lit) * vLand * uNightStrength;
    float depthFade = 0.3 + 0.7 * clamp(vZ, 0.0, 1.0);
    fragColor = vec4(col, edge * depthFade * mix(0.5, 0.95, vLand));
  }
\`;

const VS_ARC = \`#version 300 es
  precision highp float;
  in vec3 aPos;
  in float aT;
  uniform float uCl, uSl, uCt, uSt, uBreathe;
  uniform vec2 uCenterPx, uViewportPx;
  uniform float uRpx;
  out float vT, vVisible;
  \${ROTATE_GLSL}
  void main() {
    vec3 world = rotate(aPos, uCl, uSl, uCt, uSt) * uBreathe;
    vT = aT;
    vVisible = (world.z > 0.0 || (world.x * world.x + world.y * world.y > 1.0)) ? 1.0 : 0.0;
    gl_Position = vec4(toNdc(uCenterPx + vec2(world.x, -world.y) * uRpx, uViewportPx), 0.0, 1.0);
  }
\`;

const FS_ARC = \`#version 300 es
  precision highp float;
  in float vT, vVisible;
  uniform vec3 uArcColor;
  uniform float uHeadT, uBaseAlpha, uPulseOn;
  out vec4 fragColor;
  void main() {
    if (vVisible < 0.5) discard;
    float d = uHeadT - vT;
    float glow = uPulseOn > 0.5 ? exp(-max(d, 0.0) * 9.0) * step(0.0, d) : 0.0;
    fragColor = vec4(uArcColor, clamp(uBaseAlpha + glow * 0.9, 0.0, 1.0));
  }
\`;

const VS_BILLBOARD = \`#version 300 es
  precision highp float;
  in vec2 aQuad;
  uniform vec2 uCenterPx, uHalfPx, uViewportPx;
  out vec2 vUv;
  \${ROTATE_GLSL}
  void main() {
    vUv = aQuad;
    gl_Position = vec4(toNdc(uCenterPx + aQuad * uHalfPx, uViewportPx), 0.0, 1.0);
  }
\`;

const FS_PLANET = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform float uOuter, uAmbient, uAtmoIntensity, uBrightOnly;
  uniform vec3 uSunDir, uBodyColor, uRimDay, uRimNight;
  out vec4 fragColor;
  void main() {
    float rho = length(vUv) * uOuter;
    if (rho > uOuter) discard;
    float rimShape = smoothstep(0.975, 1.0, min(rho, uOuter)) * (1.0 - smoothstep(1.0, uOuter, rho));
    vec3 color = vec3(0.0);
    float alpha = 0.0;
    if (rho <= 1.0) {
      float z = sqrt(max(1.0 - rho * rho, 0.0));
      vec3 n = normalize(vec3(vUv.x * uOuter, -vUv.y * uOuter, z));
      float lit = clamp(dot(n, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
      float shade = mix(uAmbient * 0.6, 1.0, pow(lit, 0.9));
      if (uBrightOnly < 0.5) { color = uBodyColor * shade; alpha = 1.0; }
      vec3 rimColor = mix(uRimNight, uRimDay, lit);
      float rimA = rimShape * clamp(uAtmoIntensity, 0.0, 2.0) * 0.5;
      color += rimColor * (uBrightOnly > 0.5 ? rimA * 1.1 : rimA);
      alpha = max(alpha, rimA);
    } else {
      vec3 rimColor = mix(uRimNight, uRimDay, 0.4);
      float rimA = rimShape * clamp(uAtmoIntensity, 0.0, 2.0) * 0.5;
      color = rimColor * (uBrightOnly > 0.5 ? rimA * 1.1 : rimA);
      alpha = rimA;
    }
    fragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
\`;

const FS_GLOW = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform vec3 uColor;
  uniform float uIntensity;
  out vec4 fragColor;
  void main() {
    float d = dot(vUv, vUv);
    float a = exp(-d * 3.0) * uIntensity;
    fragColor = vec4(uColor * a, a);
  }
\`;

const FS_BLUR = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uDir;
  out vec4 fragColor;
  void main() {
    vec2 uv = vUv * 0.5 + 0.5;
    float w0 = 0.227027, w1 = 0.1945946, w2 = 0.1216216, w3 = 0.054054, w4 = 0.016216;
    vec4 sum = texture(uTex, uv) * w0;
    sum += (texture(uTex, uv + uDir * 1.0) + texture(uTex, uv - uDir * 1.0)) * w1;
    sum += (texture(uTex, uv + uDir * 2.0) + texture(uTex, uv - uDir * 2.0)) * w2;
    sum += (texture(uTex, uv + uDir * 3.0) + texture(uTex, uv - uDir * 3.0)) * w3;
    sum += (texture(uTex, uv + uDir * 4.0) + texture(uTex, uv - uDir * 4.0)) * w4;
    fragColor = sum;
  }
\`;

const FS_COMPOSITE = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uBase, uBloom;
  uniform float uBloomStrength, uGrain, uTime;
  out vec4 fragColor;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  void main() {
    vec2 uv = vUv * 0.5 + 0.5;
    vec4 base = texture(uBase, uv);
    vec4 bloom = texture(uBloom, uv);
    vec3 hdr = base.rgb + bloom.rgb * uBloomStrength;
    float lum = max(dot(hdr, vec3(0.299, 0.587, 0.114)), 1e-4);
    float lumT = lum / (1.0 + lum * 0.5);
    vec3 col = hdr * (lumT / lum);
    float n = (hash(uv * vec2(1920.0, 1080.0) + uTime) - 0.5) * uGrain;
    fragColor = vec4(col + n, base.a);
  }
\`;

interface Prog {
  prog: WebGLProgram;
  u: Map<string, WebGLUniformLocation | null>;
  a: Map<string, number>;
}
const uLoc = (p: Prog, name: string) => p.u.get(name) ?? null;
const aLoc = (p: Prog, name: string) => p.a.get(name) ?? -1;

function makeProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): Prog {
  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type) as WebGLShader;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram() as WebGLProgram;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(prog));
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  const u = new Map<string, WebGLUniformLocation | null>();
  const nu = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < nu; i++) {
    const info = gl.getActiveUniform(prog, i);
    if (info) u.set(info.name, gl.getUniformLocation(prog, info.name));
  }
  const a = new Map<string, number>();
  const na = gl.getProgramParameter(prog, gl.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < na; i++) {
    const info = gl.getActiveAttrib(prog, i);
    if (info) a.set(info.name, gl.getAttribLocation(prog, info.name));
  }
  return { prog, u, a };
}

interface Fbo {
  fb: WebGLFramebuffer;
  tex: WebGLTexture;
  w: number;
  h: number;
}
function makeFbo(gl: WebGL2RenderingContext, w: number, h: number): Fbo {
  const tex = gl.createTexture() as WebGLTexture;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer() as WebGLFramebuffer;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fb, tex, w, h };
}
function freeFbo(gl: WebGL2RenderingContext, f: Fbo | null) {
  if (!f) return;
  gl.deleteFramebuffer(f.fb);
  gl.deleteTexture(f.tex);
}

export default function GlobeReach(rawProps: GlobeReachProps) {
  const preset = rawProps.preset || '';
  const p = preset ? { ...rawProps, ...PRESETS[preset as Exclude<GlobePreset, ''>] } : rawProps;
  const {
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
    accent = '#E66BFF',
    accent2 = '#6BA8FF',
    mode = 'network',
    dotDensity = 1,
    dotSize = 1,
    depthContrast = 1,
    atmosphereIntensity = 1,
    bloomIntensity = 1,
    grainAmount = 1,
    arcSpeed = 1,
    arcPulse = true,
    sunLon = -35,
    pointerInertia = 1,
    quality = 'auto',
    decoration = 'default',
    className = '',
  } = p;
  const uid = useId();
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [paused, setPaused] = useState(defaultPaused);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [view, setView] = useState<View>({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const engine = useRef<Engine | null>(null);
  const opts = useRef<Opts>({
    cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent, accent2,
    mode, dotDensity, dotSize, depthContrast, atmosphereIntensity, bloomIntensity, grainAmount,
    arcSpeed, arcPulse, sunLon, pointerInertia, quality,
  });
  const startRef = useRef<View>({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });

  const byId = new Map(cities.map((c) => [c.id, c]));
  const validRoutes = routes.filter((r) => r.from !== r.to && byId.has(r.from) && byId.has(r.to));
  const moves = autoRotate || validRoutes.length > 0;
  const active = hovered ?? pinned;

  // The engine: one canvas loop per instance. Tries WebGL2 first and falls
  // back to the canvas-2D renderer (further down) when it is unavailable.
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const tip = tipRef.current;
    if (!root || !stage || !canvas || !tip) return;
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const pc = probe.getContext('2d', { willReadFrequently: true });
    const forced = window.matchMedia('(forced-colors: active)');
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const lowPower = coarse || (navigator.hardwareConcurrency || 8) <= 4;

    const gl: WebGL2RenderingContext | null = forced.matches
      ? null
      : (canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false, powerPreference: 'high-performance' }) as WebGL2RenderingContext | null);
    const ctx2d = gl ? null : canvas.getContext('2d');
    if (!gl && !ctx2d) return;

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
    let arcs: { a: Vec; b: Vec; w: number; s: number; lift: number; phase: number; period: number; pts: Float32Array; len: number }[] = [];
    let col = {
      land: [0, 0, 0] as Rgb, sea: [0, 0, 0] as Rgb, arc: [0, 0, 0] as Rgb, head: [0, 0, 0] as Rgb, city: [0, 0, 0] as Rgb,
      bg: [0, 0, 0] as Rgb, fg: [0, 0, 0] as Rgb, body: [0, 0, 0] as Rgb, rimDay: [0, 0, 0] as Rgb, rimNight: [0, 0, 0] as Rgb,
      night: [0, 0, 0] as Rgb, font: 'sans-serif',
    };
    let sun: Vec = [0, 0, 1];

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
      const o = opts.current;
      const light = o.theme === 'light';
      const a = toRgb(cs.getPropertyValue('--gr-accent').trim(), [230, 107, 255]);
      const a2 = toRgb(o.accent2, [107, 168, 255]);
      const bg = toRgb(cs.getPropertyValue('--gr-bg').trim(), light ? [248, 244, 249] : [11, 7, 16]);
      const fg = toRgb(cs.getPropertyValue('--gr-fg').trim(), light ? [28, 12, 34] : [246, 238, 250]);
      col.font = cs.fontFamily || 'sans-serif';
      if (forced.matches) {
        const text = toRgb(cs.color, [255, 255, 255]);
        const back = toRgb(cs.backgroundColor, [0, 0, 0]);
        col = { ...col, land: text, sea: text, arc: text, head: text, city: text, bg: back, fg: text, body: back, rimDay: text, rimNight: text, night: text };
      } else if (light) {
        const ink: Rgb = [42, 15, 51];
        col = { ...col, land: mix(a, ink, 0.62), sea: mix(a, ink, 0.4), arc: mix(a, ink, 0.3), head: mix(a, ink, 0.55), city: ink, bg, fg, body: mix(bg, ink, 0.08), rimDay: a, rimNight: a2, night: a };
      } else {
        const white: Rgb = [255, 255, 255];
        col = { ...col, land: mix(a, white, 0.5), sea: mix(a, bg, 0.35), arc: a, head: mix(a, white, 0.75), city: mix(a, white, 0.85), bg, fg, body: mix(bg, [0, 0, 0], 0.3), rimDay: a, rimNight: a2, night: a };
      }
      const sl = o.sunLon * DEG;
      const se = 18 * DEG;
      sun = [Math.sin(sl) * Math.cos(se), Math.sin(se), Math.cos(sl) * Math.cos(se)];
    };

    const buildDots = () => {
      const o = opts.current;
      const n = Math.round(clamp(((4 * Math.PI * R * R) / 34) * o.dotDensity, 1200, 20000));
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
      glDots.dirty = true;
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
        const s = Math.sin(om);
        const lift = 0.06 + 0.3 * (om / Math.PI);
        const steps = 48;
        const pts = new Float32Array((steps + 1) * 4);
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const k1 = Math.sin((1 - t) * om) / s;
          const k2 = Math.sin(t * om) / s;
          const m = 1 + lift * Math.sin(Math.PI * t);
          pts[k * 4] = (a[0] * k1 + b[0] * k2) * m;
          pts[k * 4 + 1] = (a[1] * k1 + b[1] * k2) * m;
          pts[k * 4 + 2] = (a[2] * k1 + b[2] * k2) * m;
          pts[k * 4 + 3] = t;
        }
        arcs.push({ a, b, w: om, s, lift, phase: (i * 0.37) % 1, period: (3.4 + (i % 3) * 0.7) / Math.max(0.05, o.arcSpeed), pts, len: steps + 1 });
      });
      glArcs.dirty = true;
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
      const p2 = rot((arc.a[0] * k1 + arc.b[0] * k2) * m, (arc.a[1] * k1 + arc.b[1] * k2) * m, (arc.a[2] * k1 + arc.b[2] * k2) * m);
      const vis = p2[2] > 0 || p2[0] * p2[0] + p2[1] * p2[1] > 1;
      return { x: w / 2 + p2[0] * R, y: h / 2 - p2[1] * R, vis };
    };
    const strokeArc2d = (arc: (typeof arcs)[number], t0: number, t1: number, steps: number, ctx: CanvasRenderingContext2D) => {
      let prev = arcPoint(arc, t0);
      ctx.beginPath();
      for (let i = 1; i <= steps; i++) {
        const p2 = arcPoint(arc, t0 + ((t1 - t0) * i) / steps);
        if (prev.vis && p2.vis) {
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(p2.x, p2.y);
        }
        prev = p2;
      }
      ctx.stroke();
    };

    // ---- Canvas-2D fallback renderer (no WebGL2, or forced-colours) --------
    const draw2D = () => {
      if (!ctx2d) return;
      const o = opts.current;
      const still = o.reduced;
      const glow = o.decoration !== 'none' && !forced.matches;
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.clearRect(0, 0, w, h);
      if (!R) return;
      setRot();
      const cx = w / 2;
      const cy = h / 2;
      const n = px.length;
      ctx2d.fillStyle = rgba(col.body, 1);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, R, 0, Math.PI * 2);
      ctx2d.fill();
      for (let i = 0; i < n; i++) {
        const p2 = rot(px[i] ?? 0, py[i] ?? 0, pz[i] ?? 0);
        sx[i] = cx + p2[0] * R;
        sy[i] = cy - p2[1] * R;
        sz[i] = p2[2];
      }
      const ds = clamp(R / 240, 0.7, 1.4) * o.dotSize;
      for (let band = 0; band < 4; band++) {
        const lo = band / 4;
        const hi = (band + 1) / 4;
        const z = (lo + hi) / 2;
        for (let kind = 0; kind < 2; kind++) {
          const isL = kind === 1;
          const r = (isL ? 0.75 + 0.75 * z : 0.55 + 0.45 * z) * ds;
          ctx2d.fillStyle = rgba(isL ? col.land : col.sea, isL ? 0.28 + 0.7 * z : 0.12 + 0.3 * z);
          ctx2d.beginPath();
          for (let i = 0; i < n; i++) {
            const zz = sz[i] ?? 0;
            if (zz <= 0.02 || zz < lo || zz >= hi + (band === 3 ? 1 : 0) || (land[i] === 1) !== isL) continue;
            const x = sx[i] ?? 0;
            const y = sy[i] ?? 0;
            ctx2d.moveTo(x + r, y);
            ctx2d.arc(x, y, r, 0, Math.PI * 2);
          }
          ctx2d.fill();
        }
      }
      ctx2d.lineCap = 'round';
      for (const arc of arcs) {
        ctx2d.strokeStyle = rgba(col.arc, still ? 0.7 : 0.28);
        ctx2d.lineWidth = still ? 1.4 : 1;
        strokeArc2d(arc, 0, 1, 40, ctx2d);
        if (still) continue;
        const local = ((clock / arc.period + arc.phase) % 1) / 0.78;
        if (local > 1) continue;
        const head = local;
        const tail = Math.max(0, head - 0.3);
        const parts = 10;
        for (let j = 0; j < parts; j++) {
          const a0 = tail + ((head - tail) * j) / parts;
          const a1 = tail + ((head - tail) * (j + 1)) / parts;
          ctx2d.strokeStyle = rgba(col.arc, 0.15 + (0.85 * (j + 1)) / parts);
          ctx2d.lineWidth = 1 + (1.4 * (j + 1)) / parts;
          strokeArc2d(arc, a0, a1, 2, ctx2d);
        }
        const hp = arcPoint(arc, head);
        if (hp.vis) {
          if (glow) {
            const g = ctx2d.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, 10);
            g.addColorStop(0, rgba(col.arc, 0.55));
            g.addColorStop(1, rgba(col.arc, 0));
            ctx2d.fillStyle = g;
            ctx2d.beginPath();
            ctx2d.arc(hp.x, hp.y, 10, 0, Math.PI * 2);
            ctx2d.fill();
          }
          ctx2d.fillStyle = rgba(col.head, 1);
          ctx2d.beginPath();
          ctx2d.arc(hp.x, hp.y, 2.4, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      let labelAt: { x: number; y: number } | null = null;
      for (const c of o.cities) {
        const v = cityVec.get(c.id);
        if (!v) continue;
        const p2 = rot(v[0], v[1], v[2]);
        if (p2[2] <= 0.04) continue;
        const x = cx + p2[0] * R;
        const y = cy - p2[1] * R;
        const on = c.id === activeId;
        ctx2d.fillStyle = rgba(col.city, 1);
        ctx2d.beginPath();
        ctx2d.arc(x, y, on ? 4 : 2.8, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = rgba(on ? col.arc : col.city, on ? 1 : 0.45);
        ctx2d.lineWidth = on ? 2 : 1;
        ctx2d.beginPath();
        ctx2d.arc(x, y, on ? 11 : 6, 0, Math.PI * 2);
        ctx2d.stroke();
        if (on) labelAt = { x, y };
      }
      placeTip(labelAt);
    };

    // ---- WebGL2 renderer ----------------------------------------------------
    let progPoints: Prog | null = null;
    let progArc: Prog | null = null;
    let progPlanet: Prog | null = null;
    let progGlow: Prog | null = null;
    let progBlur: Prog | null = null;
    let progComposite: Prog | null = null;
    let quadBuf: WebGLBuffer | null = null;
    let dotBuf: WebGLBuffer | null = null;
    let landBuf: WebGLBuffer | null = null;
    let cityVecBuf: WebGLBuffer | null = null;
    let cityLandBuf: WebGLBuffer | null = null;
    let cityActiveBuf: WebGLBuffer | null = null;
    let arcBuf: WebGLBuffer | null = null;
    let fboBase: Fbo | null = null;
    let fboBright: Fbo | null = null;
    let fboBlurA: Fbo | null = null;
    let fboBlurB: Fbo | null = null;
    const glDots = { dirty: true };
    const glArcs = { dirty: true };
    let cityIds: string[] = [];

    if (gl) {
      progPoints = makeProgram(gl, VS_POINTS, FS_POINTS);
      progArc = makeProgram(gl, VS_ARC, FS_ARC);
      progPlanet = makeProgram(gl, VS_BILLBOARD, FS_PLANET);
      progGlow = makeProgram(gl, VS_BILLBOARD, FS_GLOW);
      progBlur = makeProgram(gl, VS_BILLBOARD, FS_BLUR);
      progComposite = makeProgram(gl, VS_BILLBOARD, FS_COMPOSITE);
      quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      dotBuf = gl.createBuffer();
      landBuf = gl.createBuffer();
      cityVecBuf = gl.createBuffer();
      cityLandBuf = gl.createBuffer();
      cityActiveBuf = gl.createBuffer();
      arcBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
    }

    const uploadDots = () => {
      if (!gl || !dotBuf || !landBuf) return;
      const n = px.length;
      const interleaved = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        interleaved[i * 3] = px[i] ?? 0;
        interleaved[i * 3 + 1] = py[i] ?? 0;
        interleaved[i * 3 + 2] = pz[i] ?? 0;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf);
      gl.bufferData(gl.ARRAY_BUFFER, interleaved, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, landBuf);
      gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from(land), gl.STATIC_DRAW);
      glDots.dirty = false;
    };

    const uploadCities = () => {
      if (!gl || !cityVecBuf || !cityLandBuf || !cityActiveBuf) return;
      const o = opts.current;
      cityIds = o.cities.map((c) => c.id);
      const vecs = new Float32Array(cityIds.length * 3);
      const ones = new Float32Array(cityIds.length).fill(1);
      cityIds.forEach((id, i) => {
        const v = cityVec.get(id) ?? [0, 0, 0];
        vecs[i * 3] = v[0];
        vecs[i * 3 + 1] = v[1];
        vecs[i * 3 + 2] = v[2];
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, cityVecBuf);
      gl.bufferData(gl.ARRAY_BUFFER, vecs, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, cityLandBuf);
      gl.bufferData(gl.ARRAY_BUFFER, ones, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, cityActiveBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cityIds.length), gl.DYNAMIC_DRAW);
    };

    const uploadCityActive = () => {
      if (!gl || !cityActiveBuf) return;
      const arr = new Float32Array(cityIds.length);
      const idx = cityIds.indexOf(activeId ?? '');
      if (idx >= 0) arr[idx] = 1;
      gl.bindBuffer(gl.ARRAY_BUFFER, cityActiveBuf);
      gl.bufferData(gl.ARRAY_BUFFER, arr, gl.DYNAMIC_DRAW);
    };

    const resizeFbos = () => {
      if (!gl) return;
      freeFbo(gl, fboBase);
      freeFbo(gl, fboBright);
      freeFbo(gl, fboBlurA);
      freeFbo(gl, fboBlurB);
      const fw = Math.max(1, canvas.width);
      const fh = Math.max(1, canvas.height);
      const bw = Math.max(1, Math.round(fw / 2));
      const bh = Math.max(1, Math.round(fh / 2));
      fboBase = makeFbo(gl, fw, fh);
      fboBright = makeFbo(gl, bw, bh);
      fboBlurA = makeFbo(gl, bw, bh);
      fboBlurB = makeFbo(gl, bw, bh);
    };

    const placeTip = (p2: { x: number; y: number } | null) => {
      if (!p2) {
        tip.removeAttribute('data-on');
        return;
      }
      const c = activeId ? opts.current.cities.find((x) => x.id === activeId) : undefined;
      if (!c) {
        tip.removeAttribute('data-on');
        return;
      }
      tip.textContent = c.name;
      tip.style.transform = \`translate(\${p2.x - 8}px, \${p2.y - 14}px) translate(-50%, -100%)\`;
      tip.setAttribute('data-on', '');
    };

    const drawBillboard = (prog: Prog, cx: number, cy: number, half: number, setUniforms: () => void, vp?: [number, number]) => {
      if (!gl) return;
      gl.useProgram(prog.prog);
      gl.uniform2f(uLoc(prog, 'uCenterPx'), cx, cy);
      gl.uniform2f(uLoc(prog, 'uHalfPx'), half, half);
      gl.uniform2f(uLoc(prog, 'uViewportPx'), vp ? vp[0] : canvas.width, vp ? vp[1] : canvas.height);
      setUniforms();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(aLoc(prog, 'aQuad'));
      gl.vertexAttribPointer(aLoc(prog, 'aQuad'), 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const drawGL = () => {
      if (!gl || !progPoints || !progArc || !progPlanet || !progGlow || !progBlur || !progComposite) return;
      const o = opts.current;
      if (glDots.dirty) uploadDots();
      if (glArcs.dirty) uploadCities();
      setRot();
      const cx = (w / 2) * dpr;
      const cy = (h / 2) * dpr;
      const Rpx = R * dpr;
      const breathe = o.mode === 'orbit' ? 1 + 0.025 * Math.sin(clock * 0.5) : 1;
      const q = o.quality === 'auto' ? (lowPower ? 'low' : 'high') : o.quality;
      const bloomOn = q !== 'low' && o.bloomIntensity > 0;
      const grainOn = q !== 'low' && o.grainAmount > 0;
      const ambient = 0.16 / Math.max(0.4, o.depthContrast);
      const nightStrength = o.mode === 'night' ? 1 : 0.15;

      gl.bindFramebuffer(gl.FRAMEBUFFER, fboBase ? fboBase.fb : null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.blendEquation(gl.FUNC_ADD);

      const outer = 1.0 + clamp(0.045 + 0.05 * o.atmosphereIntensity, 0.02, 0.16);
      drawBillboard(progPlanet, cx, cy, Rpx * outer, () => {
        gl.uniform1f(uLoc(progPlanet!, 'uOuter'), outer);
        gl.uniform1f(uLoc(progPlanet!, 'uAmbient'), ambient);
        gl.uniform1f(uLoc(progPlanet!, 'uAtmoIntensity'), o.atmosphereIntensity);
        gl.uniform1f(uLoc(progPlanet!, 'uBrightOnly'), 0);
        gl.uniform3f(uLoc(progPlanet!, 'uSunDir'), sun[0], sun[1], sun[2]);
        gl.uniform3f(uLoc(progPlanet!, 'uBodyColor'), col.body[0] / 255, col.body[1] / 255, col.body[2] / 255);
        gl.uniform3f(uLoc(progPlanet!, 'uRimDay'), col.rimDay[0] / 255, col.rimDay[1] / 255, col.rimDay[2] / 255);
        gl.uniform3f(uLoc(progPlanet!, 'uRimNight'), col.rimNight[0] / 255, col.rimNight[1] / 255, col.rimNight[2] / 255);
      });

      gl.useProgram(progPoints!.prog);
      gl.uniform1f(uLoc(progPoints!, 'uCl'), cl);
      gl.uniform1f(uLoc(progPoints!, 'uSl'), sl);
      gl.uniform1f(uLoc(progPoints!, 'uCt'), ct);
      gl.uniform1f(uLoc(progPoints!, 'uSt'), st);
      gl.uniform1f(uLoc(progPoints!, 'uBreathe'), breathe);
      gl.uniform2f(uLoc(progPoints!, 'uCenterPx'), cx, cy);
      gl.uniform2f(uLoc(progPoints!, 'uViewportPx'), canvas.width, canvas.height);
      gl.uniform1f(uLoc(progPoints!, 'uRpx'), Rpx);
      gl.uniform1f(uLoc(progPoints!, 'uDpr'), dpr);
      gl.uniform3f(uLoc(progPoints!, 'uSunDir'), sun[0], sun[1], sun[2]);
      gl.uniform3f(uLoc(progPoints!, 'uLandColor'), col.land[0] / 255, col.land[1] / 255, col.land[2] / 255);
      gl.uniform3f(uLoc(progPoints!, 'uSeaColor'), col.sea[0] / 255, col.sea[1] / 255, col.sea[2] / 255);
      gl.uniform3f(uLoc(progPoints!, 'uNightGlow'), col.night[0] / 255, col.night[1] / 255, col.night[2] / 255);
      gl.uniform1f(uLoc(progPoints!, 'uAmbient'), ambient);
      gl.uniform1f(uLoc(progPoints!, 'uNightStrength'), nightStrength);
      gl.uniform1f(uLoc(progPoints!, 'uDotSize'), o.dotSize);
      gl.uniform1f(uLoc(progPoints!, 'uIsCity'), 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf);
      gl.enableVertexAttribArray(aLoc(progPoints!, 'aPos'));
      gl.vertexAttribPointer(aLoc(progPoints!, 'aPos'), 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, landBuf);
      gl.enableVertexAttribArray(aLoc(progPoints!, 'aLand'));
      gl.vertexAttribPointer(aLoc(progPoints!, 'aLand'), 1, gl.FLOAT, false, 0, 0);
      gl.disableVertexAttribArray(aLoc(progPoints!, 'aActive'));
      gl.vertexAttrib1f(aLoc(progPoints!, 'aActive'), 0);
      gl.drawArrays(gl.POINTS, 0, px.length);

      // Arcs: a faint full path, plus a travelling, bloom-fed pulse.
      gl.useProgram(progArc!.prog);
      gl.uniform1f(uLoc(progArc!, 'uCl'), cl);
      gl.uniform1f(uLoc(progArc!, 'uSl'), sl);
      gl.uniform1f(uLoc(progArc!, 'uCt'), ct);
      gl.uniform1f(uLoc(progArc!, 'uSt'), st);
      gl.uniform1f(uLoc(progArc!, 'uBreathe'), breathe);
      gl.uniform2f(uLoc(progArc!, 'uCenterPx'), cx, cy);
      gl.uniform2f(uLoc(progArc!, 'uViewportPx'), canvas.width, canvas.height);
      gl.uniform1f(uLoc(progArc!, 'uRpx'), Rpx);
      gl.uniform3f(uLoc(progArc!, 'uArcColor'), col.arc[0] / 255, col.arc[1] / 255, col.arc[2] / 255);
      const heads: { x: number; y: number; vis: boolean }[] = [];
      for (const arc of arcs) {
        gl.bindBuffer(gl.ARRAY_BUFFER, arcBuf);
        gl.bufferData(gl.ARRAY_BUFFER, arc.pts, gl.STREAM_DRAW);
        gl.enableVertexAttribArray(aLoc(progArc!, 'aPos'));
        gl.vertexAttribPointer(aLoc(progArc!, 'aPos'), 3, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(aLoc(progArc!, 'aT'));
        gl.vertexAttribPointer(aLoc(progArc!, 'aT'), 1, gl.FLOAT, false, 16, 12);
        gl.uniform1f(uLoc(progArc!, 'uHeadT'), -1);
        gl.uniform1f(uLoc(progArc!, 'uBaseAlpha'), o.reduced ? 0.7 : 0.26);
        gl.uniform1f(uLoc(progArc!, 'uPulseOn'), 0);
        gl.drawArrays(gl.LINE_STRIP, 0, arc.len);
        if (o.reduced || o.paused) continue;
        const local = ((clock / arc.period + arc.phase) % 1) / 0.78;
        if (local > 1) continue;
        gl.uniform1f(uLoc(progArc!, 'uHeadT'), local);
        gl.uniform1f(uLoc(progArc!, 'uBaseAlpha'), 0.1);
        gl.uniform1f(uLoc(progArc!, 'uPulseOn'), o.arcPulse ? 1 : 0);
        gl.drawArrays(gl.LINE_STRIP, 0, arc.len);
        heads.push(arcPoint(arc, local));
      }

      // Cities.
      gl.useProgram(progPoints!.prog);
      gl.uniform1f(uLoc(progPoints!, 'uIsCity'), 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, cityVecBuf);
      gl.enableVertexAttribArray(aLoc(progPoints!, 'aPos'));
      gl.vertexAttribPointer(aLoc(progPoints!, 'aPos'), 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, cityLandBuf);
      gl.enableVertexAttribArray(aLoc(progPoints!, 'aLand'));
      gl.vertexAttribPointer(aLoc(progPoints!, 'aLand'), 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, cityActiveBuf);
      gl.enableVertexAttribArray(aLoc(progPoints!, 'aActive'));
      gl.vertexAttribPointer(aLoc(progPoints!, 'aActive'), 1, gl.FLOAT, false, 0, 0);
      gl.uniform3f(uLoc(progPoints!, 'uCityColor'), col.city[0] / 255, col.city[1] / 255, col.city[2] / 255);
      gl.uniform3f(uLoc(progPoints!, 'uActiveColor'), col.arc[0] / 255, col.arc[1] / 255, col.arc[2] / 255);
      gl.drawArrays(gl.POINTS, 0, cityIds.length);

      let tipPos: { x: number; y: number } | null = null;
      if (activeId) {
        const v = cityVec.get(activeId);
        if (v) {
          const wp = rot(v[0], v[1], v[2]);
          if (wp[2] > 0.02) tipPos = { x: w / 2 + wp[0] * R, y: h / 2 - wp[1] * R };
        }
      }
      placeTip(tipPos);

      if (bloomOn && fboBright && fboBlurA && fboBlurB) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, fboBright.fb);
        gl.viewport(0, 0, fboBright.w, fboBright.h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.blendFunc(gl.ONE, gl.ONE);
        const brightVp: [number, number] = [fboBright.w, fboBright.h];
        const half = { x: fboBright.w / 2, y: fboBright.h / 2 };
        drawBillboard(
          progPlanet,
          half.x,
          half.y,
          (Rpx * outer) / 2,
          () => {
            gl.uniform1f(uLoc(progPlanet!, 'uOuter'), outer);
            gl.uniform1f(uLoc(progPlanet!, 'uAmbient'), ambient);
            gl.uniform1f(uLoc(progPlanet!, 'uAtmoIntensity'), o.atmosphereIntensity);
            gl.uniform1f(uLoc(progPlanet!, 'uBrightOnly'), 1);
            gl.uniform3f(uLoc(progPlanet!, 'uSunDir'), sun[0], sun[1], sun[2]);
            gl.uniform3f(uLoc(progPlanet!, 'uBodyColor'), 0, 0, 0);
            gl.uniform3f(uLoc(progPlanet!, 'uRimDay'), col.rimDay[0] / 255, col.rimDay[1] / 255, col.rimDay[2] / 255);
            gl.uniform3f(uLoc(progPlanet!, 'uRimNight'), col.rimNight[0] / 255, col.rimNight[1] / 255, col.rimNight[2] / 255);
          },
          brightVp,
        );
        for (const head of heads) {
          if (!head.vis) continue;
          drawBillboard(
            progGlow,
            head.x / 2,
            head.y / 2,
            16,
            () => {
              gl.uniform3f(uLoc(progGlow!, 'uColor'), col.head[0] / 255, col.head[1] / 255, col.head[2] / 255);
              gl.uniform1f(uLoc(progGlow!, 'uIntensity'), 1.4);
            },
            brightVp,
          );
        }
        if (activeId && tipPos) {
          drawBillboard(
            progGlow,
            tipPos.x / 2,
            tipPos.y / 2,
            22,
            () => {
              gl.uniform3f(uLoc(progGlow!, 'uColor'), col.arc[0] / 255, col.arc[1] / 255, col.arc[2] / 255);
              gl.uniform1f(uLoc(progGlow!, 'uIntensity'), 1.1);
            },
            brightVp,
          );
        }
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurA.fb);
        gl.viewport(0, 0, fboBlurA.w, fboBlurA.h);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.disable(gl.BLEND);
        gl.useProgram(progBlur!.prog);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboBright.tex);
        gl.uniform1i(uLoc(progBlur!, 'uTex'), 0);
        gl.uniform2f(uLoc(progBlur!, 'uDir'), 1.2 / fboBright.w, 0);
        drawBillboard(progBlur, fboBlurA.w / 2, fboBlurA.h / 2, fboBlurA.w / 2, () => {}, [fboBlurA.w, fboBlurA.h]);

        gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurB.fb);
        gl.viewport(0, 0, fboBlurB.w, fboBlurB.h);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.bindTexture(gl.TEXTURE_2D, fboBlurA.tex);
        gl.uniform2f(uLoc(progBlur!, 'uDir'), 0, 1.2 / fboBright.h);
        drawBillboard(progBlur, fboBlurB.w / 2, fboBlurB.h / 2, fboBlurB.w / 2, () => {}, [fboBlurB.w, fboBlurB.h]);
        gl.enable(gl.BLEND);
      }

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.BLEND);
      gl.useProgram(progComposite!.prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboBase!.tex);
      gl.uniform1i(uLoc(progComposite!, 'uBase'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fboBlurB!.tex);
      gl.uniform1i(uLoc(progComposite!, 'uBloom'), 1);
      gl.uniform1f(uLoc(progComposite!, 'uBloomStrength'), bloomOn ? o.bloomIntensity * 0.4 : 0);
      gl.uniform1f(uLoc(progComposite!, 'uGrain'), grainOn ? o.grainAmount * 0.035 : 0);
      gl.uniform1f(uLoc(progComposite!, 'uTime'), clock);
      drawBillboard(progComposite, (w / 2) * dpr, (h / 2) * dpr, (w / 2) * dpr, () => {});
    };

    const draw = () => {
      if (gl) drawGL();
      else draw2D();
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
    const moving = () => spinning() || travelling() || easing() || Math.abs(vLon) > 0.002 || opts.current.mode === 'orbit';
    const canRun = () => onScreen && shown && w > 0 && h > 0;
    const setState = () => {
      const o = opts.current;
      root.setAttribute('data-state', raf ? 'running' : o.reduced ? 'static' : o.paused ? 'paused' : 'idle');
      root.setAttribute('data-lon', String(Math.round(lon)));
      root.setAttribute('data-lat', String(Math.round(lat)));
      root.setAttribute('data-renderer', gl ? 'webgl2' : '2d');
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
      else if (o.mode === 'orbit') clock += dt / 1000;
      const friction = clamp(0.94 / Math.max(0.3, o.pointerInertia), 0.8, 0.985);
      if (Math.abs(vLon) > 0.002 && !drag) {
        lon = wrap(lon + vLon * dt);
        tLon = lon;
        vLon *= Math.pow(friction, dt / 16.67);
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
      const nd = Math.min(window.devicePixelRatio || 1, gl ? (lowPower ? 1.5 : 2) : 2);
      if (nw === w && nh === h && nd === dpr) return;
      const oldR = R;
      w = nw;
      h = nh;
      dpr = nd;
      R = (Math.min(w, h) / 2) * SCALE;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (!oldR || Math.abs(R - oldR) / oldR > 0.15) buildDots();
      if (gl) resizeFbos();
      redraw();
    };

    const toCity = (id: string | null) => {
      const had = activeId;
      activeId = id;
      root.setAttribute('data-active', id ?? '');
      uploadCityActive();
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
      vLon = clamp(vLon * clamp(opts.current.pointerInertia, 0.3, 2), -0.9, 0.9);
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
      if (gl) {
        freeFbo(gl, fboBase);
        freeFbo(gl, fboBright);
        freeFbo(gl, fboBlurA);
        freeFbo(gl, fboBlurB);
        for (const b of [quadBuf, dotBuf, landBuf, cityVecBuf, cityLandBuf, cityActiveBuf, arcBuf]) if (b) gl.deleteBuffer(b);
        for (const pr of [progPoints, progArc, progPlanet, progGlow, progBlur, progComposite]) if (pr) gl.deleteProgram(pr.prog);
        const lose = gl.getExtension('WEBGL_lose_context');
        lose?.loseContext();
      }
    };
  }, []);

  // Options, pause, reduced motion and theme: hand them to the running engine.
  useEffect(() => {
    opts.current = {
      cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent, accent2,
      mode, dotDensity, dotSize, depthContrast, atmosphereIntensity, bloomIntensity, grainAmount,
      arcSpeed, arcPulse, sunLon, pointerInertia, quality,
    };
    engine.current?.sync();
  }, [cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent, accent2, mode, dotDensity, dotSize, depthContrast, atmosphereIntensity, bloomIntensity, grainAmount, arcSpeed, arcPulse, sunLon, pointerInertia, quality]);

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

  const titleId = uid + '-title';
  const hintId = uid + '-hint';
  const vars = { '--gr-accent-prop': accent, minHeight: height } as CSSProperties;

  return (
    <section ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-mode={mode} style={vars} aria-labelledby={titleId}>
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
            <span ref={tipRef} className={C.tip} aria-hidden="true" />
          </div>
          <p id={hintId} className={C.hint}>
            {hint}
          </p>
          {moves ? (
            <button type="button" className={C.pause} aria-pressed={paused} aria-label={pauseLabel} onClick={() => setPaused((p2) => !p2)}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                {paused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />}
              </svg>
            </button>
          ) : null}
        </div>

        <div className={C.lists}>
          <div className={C.block}>
            <h3 id={uid + '-cities'} className={C.label}>
              {listTitle} <span className={C.count}>{cities.length}</span>
            </h3>
            {cities.length ? (
              <ul className={C.cities} aria-labelledby={uid + '-cities'}>
                {cities.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={C.city}
                      aria-pressed={pinned === c.id}
                      data-on={active === c.id ? '' : undefined}
                      onMouseEnter={() => setHovered(c.id)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(c.id)}
                      onBlur={() => setHovered(null)}
                      onClick={() => setPinned((p2) => (p2 === c.id ? null : c.id))}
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
                {routesTitle} <span className={C.count}>{validRoutes.length}</span>
              </h3>
              <ul className={C.routes} aria-labelledby={uid + '-routes'}>
                {validRoutes.map((r, i) => (
                  <li key={r.from + '-' + r.to + '-' + i} className={C.route}>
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
    </section>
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