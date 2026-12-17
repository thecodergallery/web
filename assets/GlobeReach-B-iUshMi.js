var e=`import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';\r
import './GlobeReach.css';\r
\r
/**\r
 * GlobeReach — a section with a headline and a dotted globe drawn on a 2D\r
 * canvas: land is a dense field of dots, the sea a sparse one, and glowing\r
 * arcs travel between cities. Drag it (mouse, pen or a sideways swipe on\r
 * touch) or turn it with the arrow keys. Every city and route is also a real\r
 * text list beside the globe. Reduced motion shows a still globe that can\r
 * still be turned. Zero dependencies.\r
 */\r
\r
const SAMPLE_CITIES = [\r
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
const SAMPLE_ROUTES = [\r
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
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));\r
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;\r
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];\r
const rgba = (c, a) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;\r
const toVec = (lat, lon) => [\r
  Math.cos(lat * DEG) * Math.sin(lon * DEG),\r
  Math.sin(lat * DEG),\r
  Math.cos(lat * DEG) * Math.cos(lon * DEG),\r
];\r
const fmtLat = (v) => Math.abs(Math.round(v)) + '° ' + (v >= 0 ? 'N' : 'S');\r
const fmtLon = (v) => Math.abs(Math.round(v)) + '° ' + (v >= 0 ? 'E' : 'W');\r
const where = (v) => 'Centred on ' + fmtLon(v.lon) + ', ' + fmtLat(v.lat);\r
\r
let landBits = null;\r
function isLand(lat, lon) {\r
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
/** @param {Record<string, any>} props */\r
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
}) {\r
  const uid = useId();\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [paused, setPaused] = useState(defaultPaused);\r
  const [hovered, setHovered] = useState(null);\r
  const [pinned, setPinned] = useState(null);\r
  const [view, setView] = useState({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });\r
  const rootRef = useRef(null);\r
  const stageRef = useRef(null);\r
  const canvasRef = useRef(null);\r
  const engine = useRef(null);\r
  const opts = useRef({ cities, routes, autoRotate, rotateSpeed, paused, reduced, theme, decoration, accent });\r
  const startRef = useRef({ lon: wrap(initialLon), lat: clamp(initialLat, -MAX_LAT, MAX_LAT) });\r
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
    let activeId = null;\r
    let lon = startRef.current.lon;\r
    let lat = startRef.current.lat;\r
    let tLon = lon;\r
    let tLat = lat;\r
    let vLon = 0;\r
    let drag = null;\r
    // Dots: unit vectors plus a land flag; projected positions reuse these arrays.\r
    let px = new Float32Array(0);\r
    let py = new Float32Array(0);\r
    let pz = new Float32Array(0);\r
    let land = new Uint8Array(0);\r
    let sx = new Float32Array(0);\r
    let sy = new Float32Array(0);\r
    let sz = new Float32Array(0);\r
    let cityVec = new Map();\r
    let arcs = [];\r
    let col = {\r
      land: [0, 0, 0],\r
      sea: [0, 0, 0],\r
      arc: [0, 0, 0],\r
      head: [0, 0, 0],\r
      city: [0, 0, 0],\r
      bg: [0, 0, 0],\r
      fg: [0, 0, 0],\r
      font: 'sans-serif',\r
    };\r
\r
    const toRgb = (c, fb) => {\r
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
        const ink = [42, 15, 51];\r
        col = {\r
          ...col,\r
          land: mix(a, ink, 0.62),\r
          sea: mix(a, ink, 0.4),\r
          arc: mix(a, ink, 0.3),\r
          head: mix(a, ink, 0.55),\r
          city: ink,\r
          bg,\r
          fg,\r
        };\r
      } else {\r
        const white = [255, 255, 255];\r
        col = {\r
          ...col,\r
          land: mix(a, white, 0.5),\r
          sea: mix(a, bg, 0.35),\r
          arc: a,\r
          head: mix(a, white, 0.75),\r
          city: mix(a, white, 0.85),\r
          bg,\r
          fg,\r
        };\r
      }\r
    };\r
\r
    const buildDots = () => {\r
      const n = Math.round(clamp((4 * Math.PI * R * R) / 34, 2400, 14000));\r
      const ga = Math.PI * (3 - Math.sqrt(5));\r
      const xs = [];\r
      const ys = [];\r
      const zs = [];\r
      const ls = [];\r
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
        arcs.push({\r
          a,\r
          b,\r
          w: om,\r
          s: Math.sin(om),\r
          lift: 0.06 + 0.3 * (om / Math.PI),\r
          phase: (i * 0.37) % 1,\r
          period: 3.4 + (i % 3) * 0.7,\r
        });\r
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
    const out = [0, 0, 0];\r
    const rot = (x, y, z) => {\r
      const x1 = x * cl - z * sl;\r
      const z1 = x * sl + z * cl;\r
      out[0] = x1;\r
      out[1] = y * ct - z1 * st;\r
      out[2] = y * st + z1 * ct;\r
      return out;\r
    };\r
    const arcPoint = (arc, t) => {\r
      const k1 = Math.sin((1 - t) * arc.w) / arc.s;\r
      const k2 = Math.sin(t * arc.w) / arc.s;\r
      const m = 1 + arc.lift * Math.sin(Math.PI * t);\r
      const p = rot(\r
        (arc.a[0] * k1 + arc.b[0] * k2) * m,\r
        (arc.a[1] * k1 + arc.b[1] * k2) * m,\r
        (arc.a[2] * k1 + arc.b[2] * k2) * m,\r
      );\r
      const vis = p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;\r
      return { x: w / 2 + p[0] * R, y: h / 2 - p[1] * R, vis };\r
    };\r
    const strokeArc = (arc, t0, t1, steps) => {\r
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
      let label = null;\r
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
      return (\r
        o.autoRotate &&\r
        !o.paused &&\r
        !o.reduced &&\r
        o.rotateSpeed !== 0 &&\r
        !hold &&\r
        !drag &&\r
        !activeId &&\r
        performance.now() >= holdUntil\r
      );\r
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
    const frame = (now) => {\r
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
    const holdFor = (ms) => {\r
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
    const toCity = (id) => {\r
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
    const nudge = (dLon, dLat) => {\r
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
    const onDown = (e) => {\r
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
    const onMove = (e) => {\r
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
    const onUp = (e) => {\r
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
  const onKey = (e) => {\r
    const en = engine.current;\r
    if (!en) return;\r
    const step = e.shiftKey ? 30 : 10;\r
    let next = null;\r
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
  const vars = { '--gr-accent-prop': accent, minHeight: height };\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      className={'cg-gr ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <div className="cg-gr__inner">\r
        <div className="cg-gr__copy">\r
          {eyebrow ? <p className="cg-gr__eyebrow">{eyebrow}</p> : null}\r
          <h2 id={titleId} className="cg-gr__title">\r
            {title}\r
          </h2>\r
          {text ? <p className="cg-gr__text">{text}</p> : null}\r
        </div>\r
\r
        <div className="cg-gr__globe">\r
          <div\r
            ref={stageRef}\r
            className="cg-gr__stage"\r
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
            <canvas ref={canvasRef} className="cg-gr__canvas" aria-hidden="true" />\r
          </div>\r
          <p id={hintId} className="cg-gr__hint">\r
            {hint}\r
          </p>\r
          {moves ? (\r
            <button\r
              type="button"\r
              className="cg-gr__pause"\r
              aria-pressed={paused}\r
              aria-label={pauseLabel}\r
              onClick={() => setPaused((p) => !p)}\r
            >\r
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">\r
                {paused ? (\r
                  <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />\r
                ) : (\r
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />\r
                )}\r
              </svg>\r
            </button>\r
          ) : null}\r
        </div>\r
\r
        <div className="cg-gr__lists">\r
          <div className="cg-gr__block">\r
            <h3 id={uid + '-cities'} className="cg-gr__label">\r
              {listTitle} <span className="cg-gr__count">{cities.length}</span>\r
            </h3>\r
            {cities.length ? (\r
              <ul className="cg-gr__cities" aria-labelledby={uid + '-cities'}>\r
                {cities.map((c) => (\r
                  <li key={c.id}>\r
                    <button\r
                      type="button"\r
                      className="cg-gr__city"\r
                      aria-pressed={pinned === c.id}\r
                      data-on={active === c.id ? '' : undefined}\r
                      onMouseEnter={() => setHovered(c.id)}\r
                      onMouseLeave={() => setHovered(null)}\r
                      onFocus={() => setHovered(c.id)}\r
                      onBlur={() => setHovered(null)}\r
                      onClick={() => setPinned((p) => (p === c.id ? null : c.id))}\r
                    >\r
                      <span className="cg-gr__dot" aria-hidden="true" />\r
                      <span className="cg-gr__name">{c.name}</span>\r
                      <span className="cg-gr__meta">\r
                        {c.note ? c.note + ' · ' : ''}\r
                        {fmtLat(c.lat)}, {fmtLon(c.lon)}\r
                      </span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
            ) : (\r
              <p className="cg-gr__empty">{emptyText}</p>\r
            )}\r
          </div>\r
          {validRoutes.length ? (\r
            <div className="cg-gr__block">\r
              <h3 id={uid + '-routes'} className="cg-gr__label">\r
                {routesTitle} <span className="cg-gr__count">{validRoutes.length}</span>\r
              </h3>\r
              <ul className="cg-gr__routes" aria-labelledby={uid + '-routes'}>\r
                {validRoutes.map((r, i) => (\r
                  <li key={r.from + '-' + r.to + '-' + i} className="cg-gr__route">\r
                    <span>{byId.get(r.from)?.name}</span>\r
                    <span className="cg-gr__arrow" aria-hidden="true">\r
                      →\r
                    </span>\r
                    <span className="cg-gr__sr"> to </span>\r
                    <span>{byId.get(r.to)?.name}</span>\r
                    {r.label ? <span className="cg-gr__meta">{r.label}</span> : null}\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          ) : null}\r
          {dataNote ? <p className="cg-gr__note">{dataNote}</p> : null}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
\r
const motionQuery = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(motionQuery).matches;\r
function watchMotion(update) {\r
  const media = window.matchMedia(motionQuery);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
}\r
`;export{e as default};