var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';\r
import './MoodboardCanvas.css';\r
\r
export type MoodboardArt = 'arches' | 'waves' | 'sun' | 'dots' | 'bloom' | 'stripes';\r
\r
export interface MoodboardCard {\r
  /** Unique within the board. */\r
  id?: string;\r
  /** art: drawn pattern; note: paper note; swatch: colour chip; type: type specimen. */\r
  kind?: 'art' | 'note' | 'swatch' | 'type';\r
  title: string;\r
  /** Caption, note text or colour code. */\r
  text?: string;\r
  /** Pattern for art cards. */\r
  art?: MoodboardArt;\r
  /** Main colour of the art or swatch, e.g. '#C8643B'. */\r
  tone?: string;\r
  /** Position and size on the board in px. Cards without x and y are laid out for you. */\r
  x?: number;\r
  y?: number;\r
  w?: number;\r
  h?: number;\r
  /** Tilt in degrees. */\r
  rotate?: number;\r
}\r
\r
/**\r
 * MoodboardCanvas — a large board of pinned art, notes, swatches and type\r
 * specimens that you pan by dragging, with zoom buttons and a mini-map. It never\r
 * takes the mouse wheel: the page always scrolls over it. Arrow keys pan and\r
 * + / − zoom when the board is focused. On touch, one finger moves the board\r
 * only after "Move board" is pressed, so the page still scrolls. Zero dependencies.\r
 */\r
export interface MoodboardCanvasProps {\r
  /** Board name (h2). Also names the section. */\r
  title?: string;\r
  /** Small pill next to the title. Empty hides it. */\r
  note?: string;\r
  /** The cards. The built-in ones are a sample board. */\r
  cards?: MoodboardCard[];\r
  /** Height of the board view in px. */\r
  height?: number;\r
  minZoom?: number;\r
  maxZoom?: number;\r
  /** Shown when there are no cards. */\r
  emptyText?: string;\r
  /** Line under the board explaining the controls. Empty hides it (it still describes the board to screen readers). */\r
  help?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
interface Placed {\r
  card: MoodboardCard;\r
  kind: 'art' | 'note' | 'swatch' | 'type';\r
  key: string;\r
  x: number;\r
  y: number;\r
  w: number;\r
  h: number;\r
  r: number;\r
}\r
\r
interface Controls {\r
  zoom: (factor: number) => void;\r
  pan: (dx: number, dy: number) => void;\r
  reset: () => void;\r
}\r
\r
const SAMPLE_CARDS: MoodboardCard[] = [\r
  { kind: 'art', art: 'arches', title: 'Terracotta arches', text: 'Sample: warm, rounded shapes', tone: '#C8643B' },\r
  { kind: 'note', title: 'Brief (sample)', text: 'Calm, tactile, a little sunlit. Paper textures over gloss. Room to breathe around every photo.' },\r
  { kind: 'swatch', title: 'Clay', text: '#C8643B', tone: '#C8643B' },\r
  { kind: 'art', art: 'waves', title: 'Tidal lines', text: 'Sample: slow, repeating rhythm', tone: '#4F8A9A' },\r
  { kind: 'type', title: 'Display type', text: 'Sample specimen: soft, high-contrast serif' },\r
  { kind: 'swatch', title: 'Moss', text: '#7D8A4E', tone: '#7D8A4E' },\r
  { kind: 'art', art: 'sun', title: 'Late sun', text: 'Sample: golden hour light', tone: '#D9A441' },\r
  { kind: 'note', title: 'Avoid (sample)', text: 'Neon gradients, stock handshakes, glossy 3D blobs.' },\r
  { kind: 'art', art: 'dots', title: 'Dot rhythm', text: 'Sample: a quiet grid for backgrounds', tone: '#7B6CC0' },\r
  { kind: 'swatch', title: 'Chalk', text: '#E9E2D0', tone: '#E9E2D0' },\r
  { kind: 'art', art: 'bloom', title: 'Bloom', text: 'Sample: overlapping petals', tone: '#C46A8F' },\r
  { kind: 'note', title: 'Next step (sample)', text: 'Pick three cards to keep for the first draft and share the board with the team.' },\r
  { kind: 'art', art: 'stripes', title: 'Awning stripes', text: 'Sample: market-stall energy', tone: '#3F7F63' },\r
  { kind: 'swatch', title: 'Ink', text: '#22252B', tone: '#22252B' },\r
];\r
\r
const SIZE = { art: [220, 214], note: [210, 176], swatch: [170, 172], type: [220, 196] } as const;\r
const PAD = 56;\r
\r
/** Places cards without x and y in a loose masonry; returns the board size. */\r
function layoutCards(cards: MoodboardCard[]): { items: Placed[]; width: number; height: number } {\r
  const free = cards.filter((c) => c.x === undefined || c.y === undefined).length;\r
  const cols = Math.max(1, Math.round(Math.sqrt(free * 1.5)));\r
  const bottoms = Array.from({ length: cols }, (_, c) => PAD + (c % 2) * 30);\r
  let width = 720;\r
  let height = 480;\r
  const used = new Set<string>();\r
  const items = cards.map((card, i): Placed => {\r
    const kind = card.kind ?? 'art';\r
    const [dw, dh] = SIZE[kind];\r
    const w = card.w ?? dw;\r
    const h = card.h ?? dh;\r
    let x = card.x;\r
    let y = card.y;\r
    if (x === undefined || y === undefined) {\r
      let col = 0;\r
      for (let c = 1; c < cols; c++) if ((bottoms[c] ?? 0) < (bottoms[col] ?? 0)) col = c;\r
      x = PAD + col * 250 + (((i * 7) % 5) - 2) * 6;\r
      y = bottoms[col] ?? PAD;\r
      bottoms[col] = y + h + 36;\r
    }\r
    width = Math.max(width, x + w + PAD);\r
    height = Math.max(height, y + h + PAD);\r
    let key = card.id ?? 'c' + i;\r
    while (used.has(key)) key += '-' + i;\r
    used.add(key);\r
    return { card, kind, key, x, y, w, h, r: card.rotate ?? (((i * 5) % 7) - 3) * 1.7 };\r
  });\r
  return { items, width: Math.ceil(width), height: Math.ceil(height) };\r
}\r
\r
function Art({ art }: { art: MoodboardArt }) {\r
  const common = { className: 'cg-mb__art-svg', viewBox: '0 0 200 140', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false } as const;\r
  if (art === 'arches')\r
    return (\r
      <svg {...common}>\r
        {[112, 88, 64, 40].map((r, k) => (\r
          <path key={r} d={'M' + (100 - r) + ' 150A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 150'} fill="none" stroke="currentColor" strokeWidth="12" opacity={1 - k * 0.2} />\r
        ))}\r
      </svg>\r
    );\r
  if (art === 'waves')\r
    return (\r
      <svg {...common}>\r
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (\r
          <path key={k} d={'M-10 ' + (18 + k * 18) + 'q27.5-14 55 0t55 0 55 0 55 0'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity={0.45 + (k % 3) * 0.25} />\r
        ))}\r
      </svg>\r
    );\r
  if (art === 'sun')\r
    return (\r
      <svg {...common}>\r
        <circle cx="100" cy="86" r="46" fill="currentColor" />\r
        {[0, 1, 2, 3].map((k) => (\r
          <rect key={k} className="cg-mb__art-cut" x="0" y={92 + k * 11} width="200" height={3 + k * 1.5} />\r
        ))}\r
        <rect x="0" y="134" width="200" height="6" fill="currentColor" opacity="0.5" />\r
      </svg>\r
    );\r
  if (art === 'dots')\r
    return (\r
      <svg {...common}>\r
        {Array.from({ length: 60 }, (_, k) => {\r
          const cx = 14 + (k % 10) * 19;\r
          const cy = 16 + Math.floor(k / 10) * 22;\r
          return <circle key={k} cx={cx} cy={cy} r={3 + ((k * 7) % 4)} fill="currentColor" opacity={0.35 + ((k * 3) % 5) * 0.15} />;\r
        })}\r
      </svg>\r
    );\r
  if (art === 'bloom')\r
    return (\r
      <svg {...common}>\r
        {[0, 72, 144, 216, 288].map((a) => (\r
          <circle key={a} cx={100 + Math.cos((a * Math.PI) / 180) * 26} cy={70 + Math.sin((a * Math.PI) / 180) * 26} r="34" fill="currentColor" opacity="0.5" />\r
        ))}\r
        <circle cx="100" cy="70" r="12" className="cg-mb__art-cut" />\r
      </svg>\r
    );\r
  return (\r
    <svg {...common}>\r
      <g transform="rotate(-24 100 70)">\r
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (\r
          <rect key={k} x={-40 + k * 34} y="-60" width="17" height="260" fill="currentColor" opacity={k % 2 ? 0.55 : 1} />\r
        ))}\r
      </g>\r
    </svg>\r
  );\r
}\r
\r
function CardBody({ item }: { item: Placed }) {\r
  const { card, kind } = item;\r
  const caption = (\r
    <p className="cg-mb__cap">\r
      <strong className="cg-mb__name">{card.title}</strong>\r
      {card.text ? <span className="cg-mb__text">{card.text}</span> : null}\r
    </p>\r
  );\r
  if (kind === 'note')\r
    return (\r
      <div className="cg-mb__note">\r
        <span className="cg-mb__tape" aria-hidden="true" />\r
        <strong className="cg-mb__note-title">{card.title}</strong>\r
        {card.text ? <span className="cg-mb__note-text">{card.text}</span> : null}\r
      </div>\r
    );\r
  if (kind === 'swatch')\r
    return (\r
      <>\r
        <span className="cg-mb__chip" aria-hidden="true" />\r
        {caption}\r
      </>\r
    );\r
  if (kind === 'type')\r
    return (\r
      <>\r
        <span className="cg-mb__specimen" aria-hidden="true">\r
          Aa\r
          <span className="cg-mb__glyphs">Rg Qx 0123</span>\r
        </span>\r
        {caption}\r
      </>\r
    );\r
  return (\r
    <>\r
      <span className="cg-mb__art">\r
        <Art art={card.art ?? 'arches'} />\r
      </span>\r
      {caption}\r
    </>\r
  );\r
}\r
\r
const icon = (d: string) => (\r
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
    <path d={d} />\r
  </svg>\r
);\r
\r
export default function MoodboardCanvas({\r
  title = 'Spring campaign moodboard',\r
  note = 'Sample board',\r
  cards = SAMPLE_CARDS,\r
  height = 520,\r
  minZoom = 0.25,\r
  maxZoom = 2.5,\r
  emptyText = 'This board is empty. Pin some cards to get started.',\r
  help = 'Drag to move the board. When it is focused, arrow keys move it, + and − zoom and 0 resets. On touch screens, turn on Move board first.',\r
  theme = 'dark',\r
  accent = '#B7BE6A',\r
  decoration = 'default',\r
  className = '',\r
}: MoodboardCanvasProps) {\r
  const uid = useId();\r
  const base = 'mb' + uid.replace(/[^A-Za-z0-9_-]/g, '');\r
  const layout = useMemo(() => layoutCards(cards), [cards]);\r
  const bw = layout.width;\r
  const bh = layout.height;\r
  const n = layout.items.length;\r
  const [move, setMove] = useState(false);\r
  const viewportRef = useRef<HTMLDivElement>(null);\r
  const worldRef = useRef<HTMLUListElement>(null);\r
  const miniRef = useRef<SVGRectElement>(null);\r
  const zoomTextRef = useRef<HTMLSpanElement>(null);\r
  const outRef = useRef<HTMLButtonElement>(null);\r
  const inRef = useRef<HTMLButtonElement>(null);\r
  const liveRef = useRef<HTMLParagraphElement>(null);\r
  const moveRef = useRef(false);\r
  const touchedRef = useRef(false);\r
  const view = useRef({ x: 0, y: 0, z: 1 });\r
  const ctl = useRef<Controls | null>(null);\r
\r
  useEffect(() => {\r
    moveRef.current = move;\r
  }, [move]);\r
\r
  // The pan/zoom engine. The view lives in a ref and is written as one transform; React never re-renders while panning.\r
  useLayoutEffect(() => {\r
    const vp = viewportRef.current;\r
    const world = worldRef.current;\r
    if (!vp || !world) return;\r
    const v = view.current;\r
    const lo = Math.max(0.05, Math.min(minZoom, maxZoom));\r
    const hi = Math.max(minZoom, maxZoom, lo);\r
    // From here the board pans instead of scrolling natively; measure without scrollbars.\r
    vp.setAttribute('data-ready', '');\r
    vp.scrollTo(0, 0);\r
    let vw = vp.clientWidth || 1;\r
    let vh = vp.clientHeight || 1;\r
    let raf = 0;\r
    let glideTimer = 0;\r
    let drag: { id: number; sx: number; sy: number; vx: number; vy: number } | null = null;\r
\r
    const clampZ = (z: number) => Math.min(hi, Math.max(lo, z));\r
    // Some part of the board always stays under the middle of the view.\r
    const clampXY = () => {\r
      v.x = Math.min(vw / 2, Math.max(vw / 2 - bw * v.z, v.x));\r
      v.y = Math.min(vh / 2, Math.max(vh / 2 - bh * v.z, v.y));\r
    };\r
    const apply = () => {\r
      raf = 0;\r
      world.style.transform = 'translate3d(' + v.x.toFixed(2) + 'px,' + v.y.toFixed(2) + 'px,0) scale(' + v.z.toFixed(4) + ')';\r
      const mini = miniRef.current;\r
      if (mini) {\r
        mini.setAttribute('x', (-v.x / v.z).toFixed(1));\r
        mini.setAttribute('y', (-v.y / v.z).toFixed(1));\r
        mini.setAttribute('width', (vw / v.z).toFixed(1));\r
        mini.setAttribute('height', (vh / v.z).toFixed(1));\r
      }\r
      if (zoomTextRef.current) zoomTextRef.current.textContent = Math.round(v.z * 100) + '%';\r
      outRef.current?.setAttribute('aria-disabled', String(v.z <= lo + 0.001));\r
      inRef.current?.setAttribute('aria-disabled', String(v.z >= hi - 0.001));\r
    };\r
    const queue = () => {\r
      if (!raf) raf = requestAnimationFrame(apply);\r
    };\r
    const fit = () => {\r
      v.z = clampZ(Math.min(1, (vw - 32) / bw, (vh - 32) / bh));\r
      v.x = (vw - bw * v.z) / 2;\r
      v.y = (vh - bh * v.z) / 2;\r
      clampXY();\r
    };\r
    const glide = () => {\r
      if (glideTimer) clearTimeout(glideTimer);\r
      vp.setAttribute('data-glide', '');\r
      glideTimer = window.setTimeout(() => {\r
        glideTimer = 0;\r
        vp.removeAttribute('data-glide');\r
      }, 320);\r
    };\r
    const say = (text: string) => {\r
      if (liveRef.current) liveRef.current.textContent = text;\r
    };\r
    ctl.current = {\r
      zoom(factor) {\r
        const z = clampZ(v.z * factor);\r
        if (Math.abs(z - v.z) < 0.0001) return;\r
        // Zoom around the middle of the view.\r
        const wx = (vw / 2 - v.x) / v.z;\r
        const wy = (vh / 2 - v.y) / v.z;\r
        v.z = z;\r
        v.x = vw / 2 - wx * z;\r
        v.y = vh / 2 - wy * z;\r
        clampXY();\r
        touchedRef.current = true;\r
        glide();\r
        apply();\r
        say('Zoom ' + Math.round(z * 100) + '%');\r
      },\r
      pan(dx, dy) {\r
        v.x -= dx;\r
        v.y -= dy;\r
        clampXY();\r
        touchedRef.current = true;\r
        glide();\r
        apply();\r
      },\r
      reset() {\r
        fit();\r
        touchedRef.current = false;\r
        glide();\r
        apply();\r
        say('View reset, zoom ' + Math.round(v.z * 100) + '%');\r
      },\r
    };\r
\r
    const down = (e: PointerEvent) => {\r
      if (drag || !e.isPrimary) return;\r
      if (e.pointerType === 'mouse' && e.button !== 0) return;\r
      // Touch pans only in Move board mode; otherwise the page scrolls (touch-action: pan-y).\r
      if (e.pointerType === 'touch' && !moveRef.current) return;\r
      if (e.pointerType !== 'touch') {\r
        e.preventDefault();\r
        vp.focus({ preventScroll: true });\r
      }\r
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, vx: v.x, vy: v.y };\r
      try {\r
        vp.setPointerCapture(e.pointerId);\r
      } catch {\r
        // The pointer is already gone.\r
      }\r
      vp.removeAttribute('data-glide');\r
      vp.setAttribute('data-dragging', '');\r
    };\r
    const moveTo = (e: PointerEvent) => {\r
      if (!drag || e.pointerId !== drag.id) return;\r
      v.x = drag.vx + e.clientX - drag.sx;\r
      v.y = drag.vy + e.clientY - drag.sy;\r
      clampXY();\r
      touchedRef.current = true;\r
      queue();\r
    };\r
    const end = (e: PointerEvent) => {\r
      if (!drag || e.pointerId !== drag.id) return;\r
      if (vp.hasPointerCapture(e.pointerId)) vp.releasePointerCapture(e.pointerId);\r
      drag = null;\r
      vp.removeAttribute('data-dragging');\r
    };\r
    vp.addEventListener('pointerdown', down);\r
    vp.addEventListener('pointermove', moveTo);\r
    vp.addEventListener('pointerup', end);\r
    vp.addEventListener('pointercancel', end);\r
    vp.addEventListener('lostpointercapture', end);\r
\r
    const ro = new ResizeObserver(() => {\r
      const w = vp.clientWidth;\r
      const h = vp.clientHeight;\r
      if (!w || !h || (w === vw && h === vh)) return;\r
      vw = w;\r
      vh = h;\r
      if (touchedRef.current) clampXY();\r
      else fit();\r
      apply();\r
    });\r
    ro.observe(vp);\r
    if (touchedRef.current) clampXY();\r
    else fit();\r
    apply();\r
\r
    return () => {\r
      if (drag && vp.hasPointerCapture(drag.id)) vp.releasePointerCapture(drag.id);\r
      drag = null;\r
      if (raf) cancelAnimationFrame(raf);\r
      if (glideTimer) clearTimeout(glideTimer);\r
      raf = 0;\r
      glideTimer = 0;\r
      ro.disconnect();\r
      vp.removeEventListener('pointerdown', down);\r
      vp.removeEventListener('pointermove', moveTo);\r
      vp.removeEventListener('pointerup', end);\r
      vp.removeEventListener('pointercancel', end);\r
      vp.removeEventListener('lostpointercapture', end);\r
      vp.removeAttribute('data-ready');\r
      vp.removeAttribute('data-dragging');\r
      vp.removeAttribute('data-glide');\r
      world.style.removeProperty('transform');\r
      ctl.current = null;\r
    };\r
  }, [bw, bh, minZoom, maxZoom]);\r
\r
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {\r
    if (e.ctrlKey || e.metaKey || e.altKey || e.target !== e.currentTarget) return;\r
    const c = ctl.current;\r
    if (!c) return;\r
    const step = e.shiftKey ? 240 : 80;\r
    if (e.key === 'ArrowLeft') c.pan(-step, 0);\r
    else if (e.key === 'ArrowRight') c.pan(step, 0);\r
    else if (e.key === 'ArrowUp') c.pan(0, -step);\r
    else if (e.key === 'ArrowDown') c.pan(0, step);\r
    else if (e.key === '+' || e.key === '=') c.zoom(1.25);\r
    else if (e.key === '-' || e.key === '_') c.zoom(0.8);\r
    else if (e.key === '0') c.reset();\r
    else return;\r
    e.preventDefault();\r
  };\r
\r
  const zoomBy = (factor: number) => (e: MouseEvent<HTMLButtonElement>) => {\r
    if (e.currentTarget.getAttribute('aria-disabled') === 'true') return;\r
    ctl.current?.zoom(factor);\r
  };\r
\r
  const titleId = base + '-title';\r
  const helpId = base + '-help';\r
  const vars = { '--mb-accent-prop': accent, '--mb-h-prop': height + 'px' } as CSSProperties;\r
\r
  return (\r
    <section className={'cg-mb ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className="cg-mb__head">\r
        <div className="cg-mb__heading">\r
          <h2 id={titleId} className="cg-mb__title">\r
            {title}\r
          </h2>\r
          {note ? <span className="cg-mb__pill">{note}</span> : null}\r
        </div>\r
        <div className="cg-mb__tools" role="group" aria-label="Board controls">\r
          <button type="button" className="cg-mb__btn cg-mb__move" aria-pressed={move} onClick={() => setMove((m) => !m)}>\r
            {icon('M12 3v18M3 12h18M12 3 9 6m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3')}\r
            <span>Move board</span>\r
          </button>\r
          <span className="cg-mb__zoom">\r
            <button ref={outRef} type="button" className="cg-mb__btn cg-mb__icon-btn" aria-label="Zoom out" onClick={zoomBy(0.8)}>\r
              {icon('M5 12h14')}\r
            </button>\r
            <span ref={zoomTextRef} className="cg-mb__pct">\r
              100%\r
            </span>\r
            <button ref={inRef} type="button" className="cg-mb__btn cg-mb__icon-btn" aria-label="Zoom in" onClick={zoomBy(1.25)}>\r
              {icon('M12 5v14M5 12h14')}\r
            </button>\r
          </span>\r
          <button type="button" className="cg-mb__btn" onClick={() => ctl.current?.reset()}>\r
            {icon('M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5')}\r
            <span>Reset view</span>\r
          </button>\r
        </div>\r
      </header>\r
      <div className="cg-mb__stage">\r
        <div\r
          ref={viewportRef}\r
          className="cg-mb__viewport"\r
          role="group"\r
          aria-roledescription="board"\r
          aria-labelledby={titleId}\r
          aria-describedby={helpId}\r
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown + - 0"\r
          tabIndex={0}\r
          data-move={move || undefined}\r
          onKeyDown={onKeyDown}\r
        >\r
          <ul ref={worldRef} className="cg-mb__world" style={{ width: bw, height: bh }} aria-label={n + (n === 1 ? ' card' : ' cards')}>\r
            {layout.items.map((item) => (\r
              <li\r
                key={item.key}\r
                className="cg-mb__card"\r
                data-kind={item.kind}\r
                style={\r
                  {\r
                    '--x': item.x + 'px',\r
                    '--y': item.y + 'px',\r
                    '--w': item.w + 'px',\r
                    '--h': item.h + 'px',\r
                    '--r': item.r + 'deg',\r
                    '--tone': item.card.tone ?? 'var(--mb-strong)',\r
                  } as CSSProperties\r
                }\r
              >\r
                <CardBody item={item} />\r
              </li>\r
            ))}\r
          </ul>\r
          {n === 0 ? <p className="cg-mb__empty">{emptyText}</p> : null}\r
        </div>\r
        <svg className="cg-mb__mini" viewBox={'0 0 ' + bw + ' ' + bh} aria-hidden="true" focusable="false">\r
          <rect className="cg-mb__mini-board" width={bw} height={bh} />\r
          {layout.items.map((item) => (\r
            <rect key={item.key} className="cg-mb__mini-card" data-kind={item.kind} x={item.x} y={item.y} width={item.w} height={item.h} rx="8" />\r
          ))}\r
          <rect ref={miniRef} className="cg-mb__mini-view" vectorEffect="non-scaling-stroke" />\r
        </svg>\r
      </div>\r
      <p id={helpId} className={help ? 'cg-mb__help' : 'cg-mb__sr'}>\r
        {help || 'Drag or use the arrow keys to move the board, + and − to zoom, 0 to reset.'}\r
      </p>\r
      <p ref={liveRef} className="cg-mb__sr" role="status" />\r
    </section>\r
  );\r
}\r
`;export{e as default};