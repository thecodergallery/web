var e=`import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';\r
\r
/**\r
 * GlobeReach — a section with a headline and a dotted globe drawn on a 2D\r
 * canvas: land is a dense field of dots, the sea a sparse one, and glowing\r
 * arcs travel between cities. Drag it (mouse, pen or a sideways swipe on\r
 * touch) or turn it with the arrow keys. Every city and route is also a real\r
 * text list beside the globe. Reduced motion shows a still globe that can\r
 * still be turned. Tailwind CSS. Zero dependencies.\r
 */\r
export interface GlobeCity {\r
  /** Unique id, used by routes. */\r
  id: string;\r
  /** Name shown in the list and on the globe. */\r
  name: string;\r
  /** Latitude in degrees, north is positive. */\r
  lat: number;\r
  /** Longitude in degrees, east is positive. */\r
  lon: number;\r
  /** Optional short line under the name, e.g. "Office". */\r
  note?: string;\r
}\r
\r
export interface GlobeRoute {\r
  /** Id of the city the arc starts from. */\r
  from: string;\r
  /** Id of the city the arc goes to. */\r
  to: string;\r
  /** Optional text shown in the route list. */\r
  label?: string;\r
}\r
\r
export interface GlobeReachProps {\r
  /** Small line above the headline. */\r
  eyebrow?: string;\r
  /** The headline (h2). Also names the section. */\r
  title?: string;\r
  /** Paragraph under the headline. */\r
  text?: string;\r
  /** Cities. The built-in ones are sample data. */\r
  cities?: GlobeCity[];\r
  /** Arcs between cities, by city id. The built-in ones are sample data. */\r
  routes?: GlobeRoute[];\r
  /** Heading of the city list. */\r
  listTitle?: string;\r
  /** Heading of the route list. */\r
  routesTitle?: string;\r
  /** Small note under the lists. Empty hides it. */\r
  dataNote?: string;\r
  /** Shown when there are no cities. */\r
  emptyText?: string;\r
  /** Turn the globe slowly by itself. */\r
  autoRotate?: boolean;\r
  /** Degrees per second of the slow turn. */\r
  rotateSpeed?: number;\r
  /** Start with the motion paused. */\r
  defaultPaused?: boolean;\r
  /** Longitude facing the viewer at first. */\r
  initialLon?: number;\r
  /** Latitude facing the viewer at first (-60 to 60). */\r
  initialLat?: number;\r
  /** Accessible name of the globe. */\r
  globeLabel?: string;\r
  /** Visible instructions under the globe. */\r
  hint?: string;\r
  /** Accessible name of the pause button. */\r
  pauseLabel?: string;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
interface Opts {\r
  cities: GlobeCity[];\r
  routes: GlobeRoute[];\r
  autoRotate: boolean;\r
  rotateSpeed: number;\r
  paused: boolean;\r
  reduced: boolean;\r
  theme: 'dark' | 'light';\r
  decoration: 'default' | 'none';\r
  accent: string;\r
}\r
\r
interface Engine {\r
  sync: () => void;\r
  setActive: (id: string | null) => void;\r
  setHold: (on: boolean) => void;\r
  nudge: (dLon: number, dLat: number) => View;\r
  reset: () => View;\r
  view: () => View;\r
}\r
\r
interface View {\r
  lon: number;\r
  lat: number;\r
}\r
\r
const C = {\r
  root: "group/gr relative box-border grid content-center w-full max-w-full min-w-0 [padding:clamp(48px,8vw,112px)_clamp(20px,5vw,64px)] overflow-hidden isolate @container text-[color:var(--gr-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--gr-accent:var(--cg-accent,var(--gr-accent-prop,#e66bff))] [--gr-focus:var(--cg-focus,var(--gr-accent))] [background:radial-gradient(60%_55%_at_78%_45%,var(--gr-glow),transparent_70%),radial-gradient(50%_60%_at_0%_100%,var(--gr-glow-2),transparent_70%),var(--gr-bg)] data-[theme=dark]:[--gr-bg:var(--cg-bg,#0b0710)] data-[theme=dark]:[--gr-fg:var(--cg-fg,#f6eefa)] data-[theme=dark]:[--gr-muted:var(--cg-muted,#c4b4cd)] data-[theme=dark]:[--gr-line:var(--cg-border,rgb(246_238_250/0.14))] data-[theme=dark]:[--gr-strong:color-mix(in_oklab,var(--gr-accent)_78%,#fff)] data-[theme=dark]:[--gr-glow:color-mix(in_oklab,var(--gr-accent)_18%,transparent)] data-[theme=dark]:[--gr-glow-2:rgb(90_40_140/0.22)] data-[theme=dark]:[--gr-sphere:color-mix(in_oklab,var(--gr-accent)_14%,var(--gr-bg))] data-[theme=dark]:[--gr-hover:color-mix(in_oklab,var(--gr-accent)_14%,transparent)] data-[theme=light]:[--gr-bg:var(--cg-bg,#f8f4f9)] data-[theme=light]:[--gr-fg:var(--cg-fg,#1c0c22)] data-[theme=light]:[--gr-muted:var(--cg-muted,#54435c)] data-[theme=light]:[--gr-line:var(--cg-border,rgb(28_12_34/0.14))] data-[theme=light]:[--gr-strong:color-mix(in_oklab,var(--gr-accent)_42%,#1c0c22)] data-[theme=light]:[--gr-glow:color-mix(in_oklab,var(--gr-accent)_16%,transparent)] data-[theme=light]:[--gr-glow-2:rgb(200_120_220/0.12)] data-[theme=light]:[--gr-sphere:color-mix(in_oklab,var(--gr-accent)_10%,#fff)] data-[theme=light]:[--gr-hover:color-mix(in_oklab,var(--gr-accent)_12%,transparent)] data-[decoration=none]:[background:var(--gr-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",\r
  inner: "grid grid-cols-[minmax(0,1fr)] [grid-template-areas:'copy'_'globe'_'lists'] [gap:clamp(28px,4vw,48px)_clamp(32px,5vw,72px)] w-full max-w-[1200px] min-w-0 mx-auto my-0 @min-[860px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] @min-[860px]:[grid-template-areas:'copy_globe'_'lists_globe'] @min-[860px]:items-start",\r
  copy: "[grid-area:copy] min-w-0",\r
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--gr-strong)] text-[12px] font-[650] tracking-[0.2em] leading-[1.4] uppercase [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  title: "m-0 text-[color:var(--gr-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(32px,5vw,58px)] font-[640] tracking-[-0.025em] leading-[1.04] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  text: "max-w-[52ch] mt-[18px] mx-0 mb-0 text-[color:var(--gr-muted)] text-[length:clamp(15px,1.6vw,18px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  globe: "relative [grid-area:globe] min-w-0 @min-[860px]:self-center",\r
  stage: "relative box-border w-full max-w-[620px] aspect-square mx-auto my-0 rounded-full cursor-grab group-data-[dragging]/gr:cursor-grabbing [touch-action:pan-y] select-none [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--gr-focus)] before:content-[''] before:absolute before:inset-[8%] before:rounded-full before:pointer-events-none before:[background:radial-gradient(circle_at_34%_28%,var(--gr-sphere),var(--gr-bg)_72%)] before:[box-shadow:inset_0_0_0_1px_color-mix(in_oklab,var(--gr-accent)_28%,transparent),0_0_90px_color-mix(in_oklab,var(--gr-accent)_22%,transparent)] group-data-[decoration=none]/gr:before:[background:transparent] group-data-[decoration=none]/gr:before:[box-shadow:inset_0_0_0_1px_var(--gr-line)] after:content-[''] after:absolute after:inset-[8%] after:rounded-full after:pointer-events-none after:opacity-55 after:[background:radial-gradient(circle,color-mix(in_oklab,var(--gr-accent)_45%,transparent)_1px,transparent_1.6px)_0_0/10px_10px] after:[mask:radial-gradient(circle_at_50%_50%,#000_40%,transparent_72%)] group-data-[ready]/gr:after:hidden forced-colors:before:[background:Canvas] forced-colors:before:[box-shadow:none] forced-colors:before:border forced-colors:before:border-solid forced-colors:before:border-[CanvasText] forced-colors:after:hidden",\r
  canvas: "absolute inset-0 z-[1] block w-full h-full pointer-events-none",\r
  hint: "max-w-[44ch] mt-3 mx-auto mb-0 px-[52px] text-[color:var(--gr-muted)] text-[13px] leading-[1.5] text-center [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  pause: "absolute right-0 bottom-0 z-[2] grid place-items-center w-11 h-11 p-0 border border-solid border-[color:color-mix(in_oklab,var(--gr-fg)_50%,var(--gr-bg))] rounded-full bg-[color:color-mix(in_srgb,var(--gr-bg)_82%,transparent)] text-[color:var(--gr-fg)] cursor-pointer [transition:border-color_.2s_ease,color_.2s_ease] hover:border-[color:var(--gr-strong)] aria-pressed:border-[color:var(--gr-strong)] aria-pressed:text-[color:var(--gr-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--gr-focus)] motion-reduce:hidden motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]",\r
  lists: "grid gap-6 [grid-area:lists] min-w-0",\r
  block: "min-w-0",\r
  label: "flex items-baseline gap-2.5 mt-0 mx-0 mb-2.5 pb-2.5 border-b border-solid border-[color:var(--gr-line)] text-[color:var(--gr-fg)] text-[13px] font-[650] tracking-[0.12em] leading-[1.4] uppercase [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  count: "text-[color:var(--gr-muted)] [font-variant-numeric:tabular-nums] font-medium tracking-normal forced-colors:text-[CanvasText]",\r
  cities: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,190px),1fr))] gap-x-2 gap-y-0.5 max-h-[26rem] m-0 p-0.5 overflow-y-auto [contain:inline-size] list-none",\r
  city: "group/city box-border grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2.5 w-full min-h-11 py-[7px] px-2.5 border border-solid border-transparent rounded-xl bg-transparent text-[color:var(--gr-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] hover:border-[color:color-mix(in_oklab,var(--gr-accent)_45%,transparent)] hover:bg-[color:var(--gr-hover)] data-[on]:border-[color:color-mix(in_oklab,var(--gr-accent)_45%,transparent)] data-[on]:bg-[color:var(--gr-hover)] aria-pressed:border-[color:var(--gr-strong)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--gr-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:text-[ButtonText] forced-colors:hover:border-[Highlight] forced-colors:data-[on]:border-[Highlight] forced-colors:aria-pressed:border-[Highlight] forced-colors:hover:bg-[Canvas] forced-colors:data-[on]:bg-[Canvas]",\r
  dot: "row-span-2 w-[9px] h-[9px] box-content border-2 border-solid border-[color:var(--gr-strong)] rounded-full [transition:background-color_.2s_ease] group-data-[on]/city:bg-[color:var(--gr-strong)] group-aria-pressed/city:bg-[color:var(--gr-strong)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:group-data-[on]/city:bg-[Highlight] forced-colors:group-aria-pressed/city:bg-[Highlight]",\r
  name: "text-[15px] font-semibold leading-[1.3] [overflow-wrap:anywhere]",\r
  meta: "text-[color:var(--gr-muted)] text-[12.5px] [font-variant-numeric:tabular-nums] leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  routes: "flex flex-wrap gap-2 m-0 p-0 list-none",\r
  route: "inline-flex flex-wrap items-baseline gap-1.5 max-w-full py-1.5 px-3 border border-solid border-[color:var(--gr-line)] rounded-full text-[color:var(--gr-fg)] text-[13.5px] leading-[1.4] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  arrow: "text-[color:var(--gr-strong)] forced-colors:text-[CanvasText]",\r
  sr: "sr-only",\r
  empty: "m-0 text-[color:var(--gr-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  note: "m-0 text-[color:var(--gr-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
};\r
\r
type Rgb = [number, number, number];\r
type Vec = [number, number, number];\r
\r
const SAMPLE_CITIES: GlobeCity[] = [\r
  { id: 'lon', name: 'London', lat: 51.51, lon: -0.13, note: 'Sample hub' },\r
  { id: 'nyc', name: 'New York', lat: 40.71, lon: -74.01, note: 'Sample hub' },\r
  { id: 'sao', name: 'São Paulo', lat: -23.55, lon: -46.63 },\r
  { id: 'lag', name: 'Lagos', lat: 6.52, lon: 3.38 },\r
  { id: 'nbo', name: 'Nairobi', lat: -1.29, lon: 36.82 },\r
  { id: 'dxb', name: 'Dubai', lat: 25.2, lon: 55.27, note: 'Sample hub' },\r
  { id: 'bom', name: 'Mumbai', lat: 19.08, lon: 72.88 },\r
  { id: 'sin', name: 'Singapore', lat: 1.35, lon: 103.82, note: 'Sample hub' },\r
  { id: 'tyo', name: 'Tokyo', lat: 35.68, lon: 139.69 },\r
  { id: 'syd', name: 'Sydney', lat: -33.87, lon: 151.21 },\r
];\r
const SAMPLE_ROUTES: GlobeRoute[] = [\r
  { from: 'lon', to: 'nyc' },\r
  { from: 'nyc', to: 'sao' },\r
  { from: 'lon', to: 'lag' },\r
  { from: 'lon', to: 'dxb' },\r
  { from: 'dxb', to: 'nbo' },\r
  { from: 'dxb', to: 'bom' },\r
  { from: 'bom', to: 'sin' },\r
  { from: 'sin', to: 'tyo' },\r
  { from: 'sin', to: 'syd' },\r
];\r
\r
/** Land mask: 120 x 60 cells of 3 degrees, one bit each, row 0 at 90° N, column 0 at 180° W. Derived from Natural Earth (public domain). */\r
const LAND =\r
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwL//XwAAAAAAAAAAAAAA+v//PwAfAABYAAAAAADw5OP/PwACAAH4AwwAAAA83QH+HwAAQIj/fwgAwR/r0x/8DwB4QPz///9h5f///3n8AwD++///////4P///314YID3////////4P//HzwwAMD7//////9/wMH/H3wAAMTz/////w8CAAD///wBAIT7/////wMDAAD+//8BAP7//////w8BAAD8/78CAPz//////w8AAAD8//8AAPj//////wMAAAD8/x8AAP4/7v///wkAAAD8/w8AAA7+3///fwAAAAD4/wcAAE7o////XwQAAADw/wMAAPwQ////TwcAAADg/wEAAP7/////nwAAAADgDwEAAP//7///HwAAAABADwAAgP//3///DwAAAAAADgIAwP///vj/BwAAAAAAThQAwP//f/D5AQAAAAAA+AAAwP//PXD4EAAAAAAAwAAAwP//D2DgAQAAAAAAgPgAgP//H2CAAAAAAAAAAPwAAP//H0AgIAAAAAAAAPwHAM7/DwBwDAAAAAAAAPwHAID/BwBgHwAAAAAAAP4fAID/AwBgFwEAAAAAAP7/AAD/AQDAAA4AAAAAAP7/AQD/AQCAAhwAAAAAAPz/AAD/AwAAACAAAAAAAPx/AAD/EwAAgAsAAAAAAPh/AAD/GQAA4BsAAAAAAPB/AAD/CAAA8B8AAAAAAPA/AAD+DAAA/D8AAAAAAPAPAAB+AAAA/H8AAAAAAPAPAAB+AAAA/H8AAAAAAPAHAAA8AAAA/H8AAAAAAPADAAAMAAAAGDwAAAAAAPgBAAAAAAAAADhAAAAAAHgAAAAAAAAAAABAAAAAADgAAAAAAAAAAAAwAAAAADgAAAAAAAAAAAAQAAAAABgAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAACAAAAAA+If//x8AAAAAAHAAAOj///f///8PAAAg/P8AgP////////8fAP3//x8A/P////////8HQP///wc8//////////8HAP7///////////////8P////////////////////////////////////////';\r
\r
const DEG = Math.PI / 180;\r
const SCALE = 0.84;\r
const MAX_LAT = 60;\r
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;\r
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];\r
const rgba = (c: Rgb, a: number) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;\r
const toVec = (lat: number, lon: number): Vec => [Math.cos(lat * DEG) * Math.sin(lon * DEG), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon * DEG)];\r
const fmtLat = (v: number) => Math.abs(Math.round(v)) + '° ' + (v >= 0 ? 'N' : 'S');\r
const fmtLon = (v: number) => Math.abs(Math.round(v)) + '° ' + (v >= 0 ? 'E' : 'W');\r
const where = (v: View) => 'Centred on ' + fmtLon(v.lon) + ', ' + fmtLat(v.lat);\r
\r
let landBits: Uint8Array | null = null;\r
function isLand(lat: number, lon: number) {\r
  if (!landBits) {\r
    const s = atob(LAND);\r
    landBits = new Uint8Array(s.length);\r
    for (let i = 0; i < s.length; i++) landBits[i] = s.charCodeAt(i);\r
  }\r
  const r = clamp(Math.floor((90 - lat) / 3), 0, 59);\r
  const c = clamp(Math.floor((wrap(lon) + 180) / 3), 0, 119);\r
  const i = r * 120 + c;\r
  return ((landBits[i >> 3] ?? 0) & (1 << (i & 7))) !== 0;\r
}\r
\r
export default function GlobeReach({\r
  eyebrow = 'Sample network',\r
  title = 'Close to every customer, wherever they are.',\r
  text = 'Requests land at the nearest city and travel the shortest path home. Turn the globe to follow a route, or read the full list beside it.',\r
  cities = SAMPLE_CITIES,\r
  routes = SAMPLE_ROUTES,\r
  listTitle = 'Cities',\r
  routesTitle = 'Routes',\r
  dataNote = 'Sample cities and routes, for illustration only.',\r
  emptyText = 'No cities yet.',\r
  autoRotate = true,\r
  rotateSpeed = 6,\r
  defaultPaused = false,\r
  initialLon = 20,\r
  initialLat = 18,\r
  globeLabel = 'Globe',\r
  hint = 'Drag the globe or use the arrow keys to turn it. Home resets the view.',\r
  pauseLabel = 'Pause globe animation',\r
  height,\r
  theme = 'dark',\r
  accent = '#E66BFF',\r
  decoration = 'default',\r
  className = '',\r
}: GlobeReachProps) {\r
  const uid = useId();\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(defaultPaused);\r
  const [hovered, setHovered] = useState<string | null>(null);\r
  const [pinned, setPinned] = useState<string | null>(null);\r
  const [view, setView] = useState<View>({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });\r
  const rootRef = useRef<HTMLElement>(null);\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const engine = useRef<Engine | null>(null);\r
  const opts = useRef<Opts>({ cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent });\r
  const startRef = useRef<View>({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });\r
\r
  const byId = new Map(cities.map((c) => [c.id, c]));\r
  const validRoutes = routes.filter((r) => r.from !== r.to && byId.has(r.from) && byId.has(r.to));\r
  const moves = autoRotate || validRoutes.length > 0;\r
  const active = hovered ?? pinned;\r
\r
  // The engine: one canvas loop per instance.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const stage = stageRef.current;\r
    const canvas = canvasRef.current;\r
    const ctx = canvas?.getContext('2d');\r
    if (!root || !stage || !canvas || !ctx) return;\r
    const probe = document.createElement('canvas');\r
    probe.width = probe.height = 1;\r
    const pc = probe.getContext('2d', { willReadFrequently: true });\r
    const forced = window.matchMedia('(forced-colors: active)');\r
\r
    let w = 0;\r
    let h = 0;\r
    let dpr = 1;\r
    let R = 0;\r
    let raf = 0;\r
    let last = 0;\r
    let frames = 0;\r
    let clock = 0;\r
    let onScreen = false;\r
    let shown = document.visibilityState !== 'hidden';\r
    let dirty = true;\r
    let hold = false;\r
    let holdUntil = 0;\r
    let holdTimer = 0;\r
    let activeId: string | null = null;\r
    let lon = startRef.current.lon;\r
    let lat = startRef.current.lat;\r
    let tLon = lon;\r
    let tLat = lat;\r
    let vLon = 0;\r
    let drag: { id: number; x: number; y: number; touch: boolean; t: number } | null = null;\r
    // Dots: unit vectors plus a land flag; projected positions reuse these arrays.\r
    let px = new Float32Array(0);\r
    let py = new Float32Array(0);\r
    let pz = new Float32Array(0);\r
    let land = new Uint8Array(0);\r
    let sx = new Float32Array(0);\r
    let sy = new Float32Array(0);\r
    let sz = new Float32Array(0);\r
    let cityVec = new Map<string, Vec>();\r
    let arcs: { a: Vec; b: Vec; w: number; s: number; lift: number; phase: number; period: number }[] = [];\r
    let col = { land: [0, 0, 0] as Rgb, sea: [0, 0, 0] as Rgb, arc: [0, 0, 0] as Rgb, head: [0, 0, 0] as Rgb, city: [0, 0, 0] as Rgb, bg: [0, 0, 0] as Rgb, fg: [0, 0, 0] as Rgb, font: 'sans-serif' };\r
\r
    const toRgb = (c: string, fb: Rgb): Rgb => {\r
      if (!pc || !c) return fb;\r
      pc.fillStyle = '#010203';\r
      pc.fillStyle = c;\r
      if (pc.fillStyle === '#010203' && c !== '#010203') return fb;\r
      pc.clearRect(0, 0, 1, 1);\r
      pc.fillRect(0, 0, 1, 1);\r
      const d = pc.getImageData(0, 0, 1, 1).data;\r
      return [d[0] ?? fb[0], d[1] ?? fb[1], d[2] ?? fb[2]];\r
    };\r
    const readColors = () => {\r
      const cs = getComputedStyle(root);\r
      const light = opts.current.theme === 'light';\r
      const a = toRgb(cs.getPropertyValue('--gr-accent').trim(), [230, 107, 255]);\r
      const bg = toRgb(cs.getPropertyValue('--gr-bg').trim(), light ? [248, 244, 249] : [11, 7, 16]);\r
      const fg = toRgb(cs.getPropertyValue('--gr-fg').trim(), light ? [28, 12, 34] : [246, 238, 250]);\r
      col.font = cs.fontFamily || 'sans-serif';\r
      if (forced.matches) {\r
        const text = toRgb(cs.color, [255, 255, 255]);\r
        const back = toRgb(cs.backgroundColor, [0, 0, 0]);\r
        col = { ...col, land: text, sea: text, arc: text, head: text, city: text, bg: back, fg: text };\r
      } else if (light) {\r
        const ink: Rgb = [42, 15, 51];\r
        col = { ...col, land: mix(a, ink, 0.62), sea: mix(a, ink, 0.4), arc: mix(a, ink, 0.3), head: mix(a, ink, 0.55), city: ink, bg, fg };\r
      } else {\r
        const white: Rgb = [255, 255, 255];\r
        col = { ...col, land: mix(a, white, 0.5), sea: mix(a, bg, 0.35), arc: a, head: mix(a, white, 0.75), city: mix(a, white, 0.85), bg, fg };\r
      }\r
    };\r
\r
    const buildDots = () => {\r
      const n = Math.round(clamp((4 * Math.PI * R * R) / 34, 2400, 14000));\r
      const ga = Math.PI * (3 - Math.sqrt(5));\r
      const xs: number[] = [];\r
      const ys: number[] = [];\r
      const zs: number[] = [];\r
      const ls: number[] = [];\r
      for (let i = 0; i < n; i++) {\r
        const y = 1 - (2 * (i + 0.5)) / n;\r
        const r = Math.sqrt(1 - y * y);\r
        const th = i * ga;\r
        const x = Math.cos(th) * r;\r
        const z = Math.sin(th) * r;\r
        const isL = isLand(Math.asin(y) / DEG, Math.atan2(x, z) / DEG);\r
        // Land keeps every dot, the sea only one in five: land reads denser.\r
        if (!isL && i % 5 !== 0) continue;\r
        xs.push(x);\r
        ys.push(y);\r
        zs.push(z);\r
        ls.push(isL ? 1 : 0);\r
      }\r
      px = Float32Array.from(xs);\r
      py = Float32Array.from(ys);\r
      pz = Float32Array.from(zs);\r
      land = Uint8Array.from(ls);\r
      sx = new Float32Array(px.length);\r
      sy = new Float32Array(px.length);\r
      sz = new Float32Array(px.length);\r
      root.setAttribute('data-dots', String(px.length));\r
    };\r
\r
    const buildData = () => {\r
      const o = opts.current;\r
      cityVec = new Map(o.cities.map((c) => [c.id, toVec(c.lat, c.lon)]));\r
      arcs = [];\r
      o.routes.forEach((r, i) => {\r
        const a = cityVec.get(r.from);\r
        const b = cityVec.get(r.to);\r
        if (!a || !b || r.from === r.to) return;\r
        const dot = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1);\r
        const om = Math.acos(dot);\r
        if (om < 0.01) return;\r
        arcs.push({ a, b, w: om, s: Math.sin(om), lift: 0.06 + 0.3 * (om / Math.PI), phase: (i * 0.37) % 1, period: 3.4 + (i % 3) * 0.7 });\r
      });\r
    };\r
\r
    // Rotation: centre longitude around the vertical axis, then tilt by the centre latitude.\r
    let cl = 1;\r
    let sl = 0;\r
    let ct = 1;\r
    let st = 0;\r
    const setRot = () => {\r
      cl = Math.cos(lon * DEG);\r
      sl = Math.sin(lon * DEG);\r
      ct = Math.cos(lat * DEG);\r
      st = Math.sin(lat * DEG);\r
    };\r
    const out: Vec = [0, 0, 0];\r
    const rot = (x: number, y: number, z: number) => {\r
      const x1 = x * cl - z * sl;\r
      const z1 = x * sl + z * cl;\r
      out[0] = x1;\r
      out[1] = y * ct - z1 * st;\r
      out[2] = y * st + z1 * ct;\r
      return out;\r
    };\r
    const arcPoint = (arc: (typeof arcs)[number], t: number) => {\r
      const k1 = Math.sin((1 - t) * arc.w) / arc.s;\r
      const k2 = Math.sin(t * arc.w) / arc.s;\r
      const m = 1 + arc.lift * Math.sin(Math.PI * t);\r
      const p = rot((arc.a[0] * k1 + arc.b[0] * k2) * m, (arc.a[1] * k1 + arc.b[1] * k2) * m, (arc.a[2] * k1 + arc.b[2] * k2) * m);\r
      const vis = p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;\r
      return { x: w / 2 + p[0] * R, y: h / 2 - p[1] * R, vis };\r
    };\r
    const strokeArc = (arc: (typeof arcs)[number], t0: number, t1: number, steps: number) => {\r
      let prev = arcPoint(arc, t0);\r
      ctx.beginPath();\r
      for (let i = 1; i <= steps; i++) {\r
        const p = arcPoint(arc, t0 + ((t1 - t0) * i) / steps);\r
        if (prev.vis && p.vis) {\r
          ctx.moveTo(prev.x, prev.y);\r
          ctx.lineTo(p.x, p.y);\r
        }\r
        prev = p;\r
      }\r
      ctx.stroke();\r
    };\r
\r
    const draw = () => {\r
      const o = opts.current;\r
      const still = o.reduced;\r
      const glow = o.decoration !== 'none' && !forced.matches;\r
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
      ctx.clearRect(0, 0, w, h);\r
      if (!R) return;\r
      setRot();\r
      const cx = w / 2;\r
      const cy = h / 2;\r
      const n = px.length;\r
      for (let i = 0; i < n; i++) {\r
        const p = rot(px[i] ?? 0, py[i] ?? 0, pz[i] ?? 0);\r
        sx[i] = cx + p[0] * R;\r
        sy[i] = cy - p[1] * R;\r
        sz[i] = p[2];\r
      }\r
      // Dots in depth bands: the limb is fainter and smaller, so the sphere reads round.\r
      const ds = clamp(R / 240, 0.7, 1.4);\r
      for (let band = 0; band < 4; band++) {\r
        const lo = band / 4;\r
        const hi = (band + 1) / 4;\r
        const z = (lo + hi) / 2;\r
        for (let kind = 0; kind < 2; kind++) {\r
          const isL = kind === 1;\r
          const r = (isL ? 0.75 + 0.75 * z : 0.55 + 0.45 * z) * ds;\r
          ctx.fillStyle = rgba(isL ? col.land : col.sea, isL ? 0.28 + 0.7 * z : 0.12 + 0.3 * z);\r
          ctx.beginPath();\r
          for (let i = 0; i < n; i++) {\r
            const zz = sz[i] ?? 0;\r
            if (zz <= 0.02 || zz < lo || zz >= hi + (band === 3 ? 1 : 0) || (land[i] === 1) !== isL) continue;\r
            const x = sx[i] ?? 0;\r
            const y = sy[i] ?? 0;\r
            ctx.moveTo(x + r, y);\r
            ctx.arc(x, y, r, 0, Math.PI * 2);\r
          }\r
          ctx.fill();\r
        }\r
      }\r
\r
      // Routes: a faint full arc, and while moving a bright comet travelling along it.\r
      ctx.lineCap = 'round';\r
      for (const arc of arcs) {\r
        ctx.strokeStyle = rgba(col.arc, still ? 0.7 : 0.28);\r
        ctx.lineWidth = still ? 1.4 : 1;\r
        strokeArc(arc, 0, 1, 40);\r
        if (still) continue;\r
        const local = ((clock / arc.period + arc.phase) % 1) / 0.78;\r
        if (local > 1) continue;\r
        const head = local;\r
        const tail = Math.max(0, head - 0.3);\r
        const parts = 10;\r
        for (let j = 0; j < parts; j++) {\r
          const a0 = tail + ((head - tail) * j) / parts;\r
          const a1 = tail + ((head - tail) * (j + 1)) / parts;\r
          ctx.strokeStyle = rgba(col.arc, 0.15 + (0.85 * (j + 1)) / parts);\r
          ctx.lineWidth = 1 + (1.4 * (j + 1)) / parts;\r
          strokeArc(arc, a0, a1, 2);\r
        }\r
        const hp = arcPoint(arc, head);\r
        if (hp.vis) {\r
          if (glow) {\r
            const g = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, 10);\r
            g.addColorStop(0, rgba(col.arc, 0.55));\r
            g.addColorStop(1, rgba(col.arc, 0));\r
            ctx.fillStyle = g;\r
            ctx.beginPath();\r
            ctx.arc(hp.x, hp.y, 10, 0, Math.PI * 2);\r
            ctx.fill();\r
          }\r
          ctx.fillStyle = rgba(col.head, 1);\r
          ctx.beginPath();\r
          ctx.arc(hp.x, hp.y, 2.4, 0, Math.PI * 2);\r
          ctx.fill();\r
        }\r
      }\r
\r
      // Cities on the near side, and the highlighted one with a ring and its name.\r
      let label: { x: number; y: number; name: string } | null = null;\r
      for (const c of o.cities) {\r
        const v = cityVec.get(c.id);\r
        if (!v) continue;\r
        const p = rot(v[0], v[1], v[2]);\r
        if (p[2] <= 0.04) continue;\r
        const x = cx + p[0] * R;\r
        const y = cy - p[1] * R;\r
        const on = c.id === activeId;\r
        ctx.fillStyle = rgba(col.city, 1);\r
        ctx.beginPath();\r
        ctx.arc(x, y, on ? 4 : 2.8, 0, Math.PI * 2);\r
        ctx.fill();\r
        ctx.strokeStyle = rgba(on ? col.arc : col.city, on ? 1 : 0.45);\r
        ctx.lineWidth = on ? 2 : 1;\r
        ctx.beginPath();\r
        ctx.arc(x, y, on ? 11 : 6, 0, Math.PI * 2);\r
        ctx.stroke();\r
        if (on) label = { x, y, name: c.name };\r
      }\r
      if (label) {\r
        ctx.font = '600 13px ' + col.font;\r
        const name = label.name.length > 32 ? label.name.slice(0, 31) + '…' : label.name;\r
        const tw = ctx.measureText(name).width;\r
        const bw = tw + 18;\r
        const bx = clamp(label.x - bw / 2, 4, Math.max(4, w - bw - 4));\r
        const by = label.y - 44 < 4 ? label.y + 18 : label.y - 44;\r
        ctx.fillStyle = rgba(col.bg, 0.9);\r
        ctx.strokeStyle = rgba(col.arc, 0.9);\r
        ctx.lineWidth = 1;\r
        ctx.beginPath();\r
        ctx.roundRect(bx, by, bw, 26, 13);\r
        ctx.fill();\r
        ctx.stroke();\r
        ctx.fillStyle = rgba(col.fg, 1);\r
        ctx.textBaseline = 'middle';\r
        ctx.fillText(name, bx + 9, by + 13.5);\r
      }\r
    };\r
\r
    const spinning = () => {\r
      const o = opts.current;\r
      return o.autoRotate && !o.paused && !o.reduced && o.rotateSpeed !== 0 && !hold && !drag && !activeId && performance.now() >= holdUntil;\r
    };\r
    const travelling = () => {\r
      const o = opts.current;\r
      return arcs.length > 0 && !o.paused && !o.reduced;\r
    };\r
    const easing = () => Math.abs(wrap(tLon - lon)) > 0.05 || Math.abs(tLat - lat) > 0.05;\r
    const moving = () => spinning() || travelling() || easing() || Math.abs(vLon) > 0.002;\r
    const canRun = () => onScreen && shown && w > 0 && h > 0;\r
    const setState = () => {\r
      const o = opts.current;\r
      root.setAttribute('data-state', raf ? 'running' : o.reduced ? 'static' : o.paused ? 'paused' : 'idle');\r
      root.setAttribute('data-lon', String(Math.round(lon)));\r
      root.setAttribute('data-lat', String(Math.round(lat)));\r
    };\r
\r
    const frame = (now: number) => {\r
      raf = 0;\r
      if (!canRun()) {\r
        setState();\r
        return;\r
      }\r
      const dt = last ? Math.min(now - last, 50) : 16.67;\r
      last = now;\r
      const o = opts.current;\r
      if (spinning()) {\r
        const d = (o.rotateSpeed * dt) / 1000;\r
        lon = wrap(lon - d);\r
        tLon = wrap(tLon - d);\r
      }\r
      if (travelling()) clock += dt / 1000;\r
      if (Math.abs(vLon) > 0.002 && !drag) {\r
        lon = wrap(lon + vLon * dt);\r
        tLon = lon;\r
        vLon *= Math.pow(0.94, dt / 16.67);\r
      } else if (!drag) vLon = 0;\r
      if (easing() && !drag) {\r
        const k = 1 - Math.pow(0.88, dt / 16.67);\r
        lon = wrap(lon + wrap(tLon - lon) * k);\r
        lat += (tLat - lat) * k;\r
      }\r
      draw();\r
      dirty = false;\r
      frames++;\r
      if (frames % 6 === 0) {\r
        root.setAttribute('data-frames', String(frames));\r
        setState();\r
      }\r
      if (moving()) raf = requestAnimationFrame(frame);\r
      else {\r
        last = 0;\r
        setState();\r
      }\r
    };\r
    const kick = () => {\r
      if (!canRun()) {\r
        if (raf) cancelAnimationFrame(raf);\r
        raf = 0;\r
      } else if (!raf && (dirty || moving())) {\r
        last = 0;\r
        raf = requestAnimationFrame(frame);\r
      }\r
      setState();\r
    };\r
    // After an interaction the slow turn waits a moment, then picks up again.\r
    const holdFor = (ms: number) => {\r
      holdUntil = performance.now() + ms;\r
      window.clearTimeout(holdTimer);\r
      holdTimer = window.setTimeout(kick, ms + 20);\r
    };\r
    const redraw = () => {\r
      dirty = true;\r
      kick();\r
    };\r
\r
    const sync = () => {\r
      readColors();\r
      buildData();\r
      const o = opts.current;\r
      if (o.reduced) {\r
        lon = tLon;\r
        lat = tLat;\r
        vLon = 0;\r
      }\r
      redraw();\r
    };\r
\r
    const resize = () => {\r
      const nw = stage.clientWidth;\r
      const nh = stage.clientHeight;\r
      const nd = Math.min(window.devicePixelRatio || 1, 2);\r
      if (nw === w && nh === h && nd === dpr) return;\r
      const oldR = R;\r
      w = nw;\r
      h = nh;\r
      dpr = nd;\r
      R = (Math.min(w, h) / 2) * SCALE;\r
      canvas.width = Math.max(1, Math.round(w * dpr));\r
      canvas.height = Math.max(1, Math.round(h * dpr));\r
      if (!oldR || Math.abs(R - oldR) / oldR > 0.15) buildDots();\r
      redraw();\r
    };\r
\r
    const toCity = (id: string | null) => {\r
      const had = activeId;\r
      activeId = id;\r
      root.setAttribute('data-active', id ?? '');\r
      const c = id ? opts.current.cities.find((x) => x.id === id) : undefined;\r
      if (c) {\r
        tLon = wrap(c.lon);\r
        tLat = clamp(c.lat, -MAX_LAT, MAX_LAT);\r
        vLon = 0;\r
        if (opts.current.reduced) {\r
          lon = tLon;\r
          lat = tLat;\r
        }\r
      } else if (had) holdFor(2500);\r
      redraw();\r
    };\r
    const nudge = (dLon: number, dLat: number): View => {\r
      tLon = wrap(tLon + dLon);\r
      tLat = clamp(tLat + dLat, -MAX_LAT, MAX_LAT);\r
      vLon = 0;\r
      if (opts.current.reduced) {\r
        lon = tLon;\r
        lat = tLat;\r
      }\r
      holdFor(3000);\r
      redraw();\r
      return { lon: tLon, lat: tLat };\r
    };\r
\r
    // Drag: grab the surface. Touch turns it sideways only (the page keeps its vertical scroll).\r
    const onDown = (e: PointerEvent) => {\r
      if (e.pointerType === 'mouse' && e.button !== 0) return;\r
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch', t: e.timeStamp };\r
      vLon = 0;\r
      tLon = lon;\r
      tLat = lat;\r
      try {\r
        stage.setPointerCapture(e.pointerId);\r
      } catch {\r
        /* the pointer may already be gone */\r
      }\r
      root.setAttribute('data-dragging', '');\r
    };\r
    const onMove = (e: PointerEvent) => {\r
      if (!drag || e.pointerId !== drag.id || !R) return;\r
      const dx = e.clientX - drag.x;\r
      const dy = e.clientY - drag.y;\r
      const dt = Math.max(1, e.timeStamp - drag.t);\r
      const dLon = -(dx / R) / DEG;\r
      lon = wrap(lon + dLon);\r
      if (!drag.touch) lat = clamp(lat + dy / R / DEG, -MAX_LAT, MAX_LAT);\r
      tLon = lon;\r
      tLat = lat;\r
      vLon = vLon * 0.5 + (dLon / dt) * 0.5;\r
      drag.x = e.clientX;\r
      drag.y = e.clientY;\r
      drag.t = e.timeStamp;\r
      redraw();\r
    };\r
    const onUp = (e: PointerEvent) => {\r
      const d = drag;\r
      if (!d || e.pointerId !== d.id) return;\r
      drag = null;\r
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);\r
      // A pause before release means no fling.\r
      if (e.timeStamp - d.t > 80 || opts.current.reduced || e.type !== 'pointerup') vLon = 0;\r
      vLon = clamp(vLon, -0.6, 0.6);\r
      root.removeAttribute('data-dragging');\r
      holdFor(2500);\r
      setView({ lon: Math.round(lon), lat: Math.round(lat) });\r
      redraw();\r
    };\r
\r
    const ro = new ResizeObserver(resize);\r
    ro.observe(stage);\r
    const io = new IntersectionObserver((entries) => {\r
      const e = entries[entries.length - 1];\r
      onScreen = !!e && e.isIntersecting;\r
      if (onScreen) dirty = true;\r
      kick();\r
    });\r
    io.observe(stage);\r
    const onVis = () => {\r
      shown = document.visibilityState !== 'hidden';\r
      kick();\r
    };\r
    document.addEventListener('visibilitychange', onVis);\r
    forced.addEventListener('change', sync);\r
    stage.addEventListener('pointerdown', onDown);\r
    stage.addEventListener('pointermove', onMove);\r
    stage.addEventListener('pointerup', onUp);\r
    stage.addEventListener('pointercancel', onUp);\r
    stage.addEventListener('lostpointercapture', onUp);\r
\r
    resize();\r
    engine.current = {\r
      sync,\r
      setActive: toCity,\r
      setHold: (on) => {\r
        hold = on;\r
        if (!on) holdFor(1500);\r
        kick();\r
      },\r
      nudge,\r
      reset: () => nudge(wrap(startRef.current.lon - tLon), startRef.current.lat - tLat),\r
      view: () => ({ lon: Math.round(tLon), lat: Math.round(tLat) }),\r
    };\r
    sync();\r
    root.setAttribute('data-ready', '');\r
\r
    return () => {\r
      engine.current = null;\r
      if (raf) cancelAnimationFrame(raf);\r
      raf = 0;\r
      window.clearTimeout(holdTimer);\r
      ro.disconnect();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', onVis);\r
      forced.removeEventListener('change', sync);\r
      if (drag && stage.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);\r
      drag = null;\r
      stage.removeEventListener('pointerdown', onDown);\r
      stage.removeEventListener('pointermove', onMove);\r
      stage.removeEventListener('pointerup', onUp);\r
      stage.removeEventListener('pointercancel', onUp);\r
      stage.removeEventListener('lostpointercapture', onUp);\r
      root.removeAttribute('data-ready');\r
      root.removeAttribute('data-dragging');\r
    };\r
  }, []);\r
\r
  // Options, pause, reduced motion and theme: hand them to the running engine.\r
  useEffect(() => {\r
    opts.current = { cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent };\r
    engine.current?.sync();\r
  }, [cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent]);\r
\r
  useEffect(() => {\r
    engine.current?.setActive(active);\r
  }, [active]);\r
\r
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {\r
    const en = engine.current;\r
    if (!en) return;\r
    const step = e.shiftKey ? 30 : 10;\r
    let next: View | null = null;\r
    if (e.key === 'ArrowRight') next = en.nudge(step, 0);\r
    else if (e.key === 'ArrowLeft') next = en.nudge(-step, 0);\r
    else if (e.key === 'ArrowUp') next = en.nudge(0, step * 0.8);\r
    else if (e.key === 'ArrowDown') next = en.nudge(0, -step * 0.8);\r
    else if (e.key === 'PageUp') next = en.nudge(45, 0);\r
    else if (e.key === 'PageDown') next = en.nudge(-45, 0);\r
    else if (e.key === 'Home') next = en.reset();\r
    if (!next) return;\r
    e.preventDefault();\r
    setView({ lon: Math.round(next.lon), lat: Math.round(next.lat) });\r
  };\r
\r
  const titleId = uid + '-title';\r
  const hintId = uid + '-hint';\r
  const vars = { '--gr-accent-prop': accent, minHeight: height } as CSSProperties;\r
\r
  return (\r
    <section ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <div className={C.inner}>\r
        <div className={C.copy}>\r
          {eyebrow ? <p className={C.eyebrow}>{eyebrow}</p> : null}\r
          <h2 id={titleId} className={C.title}>\r
            {title}\r
          </h2>\r
          {text ? <p className={C.text}>{text}</p> : null}\r
        </div>\r
\r
        <div className={C.globe}>\r
          <div\r
            ref={stageRef}\r
            className={C.stage}\r
            role="slider"\r
            tabIndex={0}\r
            aria-label={globeLabel}\r
            aria-describedby={hintId}\r
            aria-valuemin={-180}\r
            aria-valuemax={180}\r
            aria-valuenow={Math.round(view.lon)}\r
            aria-valuetext={where(view)}\r
            aria-orientation="horizontal"\r
            onKeyDown={onKey}\r
            onFocus={(e) => {\r
              // Keyboard focus stops the slow turn while the arrow keys are in charge; a click does not.\r
              if (e.currentTarget.matches(':focus-visible')) engine.current?.setHold(true);\r
              const v = engine.current?.view();\r
              if (v) setView(v);\r
            }}\r
            onBlur={() => engine.current?.setHold(false)}\r
          >\r
            <canvas ref={canvasRef} className={C.canvas} aria-hidden="true" />\r
          </div>\r
          <p id={hintId} className={C.hint}>\r
            {hint}\r
          </p>\r
          {moves ? (\r
            <button type="button" className={C.pause} aria-pressed={paused} aria-label={pauseLabel} onClick={() => setPaused((p) => !p)}>\r
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">\r
                {paused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />}\r
              </svg>\r
            </button>\r
          ) : null}\r
        </div>\r
\r
        <div className={C.lists}>\r
          <div className={C.block}>\r
            <h3 id={uid + '-cities'} className={C.label}>\r
              {listTitle} <span className={C.count}>{cities.length}</span>\r
            </h3>\r
            {cities.length ? (\r
              <ul className={C.cities} aria-labelledby={uid + '-cities'}>\r
                {cities.map((c) => (\r
                  <li key={c.id}>\r
                    <button\r
                      type="button"\r
                      className={C.city}\r
                      aria-pressed={pinned === c.id}\r
                      data-on={active === c.id ? '' : undefined}\r
                      onMouseEnter={() => setHovered(c.id)}\r
                      onMouseLeave={() => setHovered(null)}\r
                      onFocus={() => setHovered(c.id)}\r
                      onBlur={() => setHovered(null)}\r
                      onClick={() => setPinned((p) => (p === c.id ? null : c.id))}\r
                    >\r
                      <span className={C.dot} aria-hidden="true" />\r
                      <span className={C.name}>{c.name}</span>\r
                      <span className={C.meta}>\r
                        {c.note ? c.note + ' · ' : ''}\r
                        {fmtLat(c.lat)}, {fmtLon(c.lon)}\r
                      </span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
            ) : (\r
              <p className={C.empty}>{emptyText}</p>\r
            )}\r
          </div>\r
          {validRoutes.length ? (\r
            <div className={C.block}>\r
              <h3 id={uid + '-routes'} className={C.label}>\r
                {routesTitle} <span className={C.count}>{validRoutes.length}</span>\r
              </h3>\r
              <ul className={C.routes} aria-labelledby={uid + '-routes'}>\r
                {validRoutes.map((r, i) => (\r
                  <li key={r.from + '-' + r.to + '-' + i} className={C.route}>\r
                    <span>{byId.get(r.from)?.name}</span>\r
                    <span className={C.arrow} aria-hidden="true">\r
                      →\r
                    </span>\r
                    <span className={C.sr}> to </span>\r
                    <span>{byId.get(r.to)?.name}</span>\r
                    {r.label ? <span className={C.meta}>{r.label}</span> : null}\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          ) : null}\r
          {dataNote ? <p className={C.note}>{dataNote}</p> : null}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update: () => void) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};