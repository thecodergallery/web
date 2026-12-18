var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';\r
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
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/mb @container relative box-border grid grid-cols-[minmax(0,1fr)] gap-3.5 w-full min-w-0 p-[clamp(14px,2.4vw,28px)] border border-solid border-[color:var(--mb-line)] rounded-[24px] bg-[color:var(--mb-bg)] text-[color:var(--mb-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--mb-accent:var(--cg-accent,var(--mb-accent-prop,#b7be6a))] [--mb-focus:var(--cg-focus,var(--mb-strong))] [--mb-h:min(var(--mb-h-prop,520px),80svh)] [--mb-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--mb-paper:#f1e7c9] [--mb-paper-ink:#2a2418] [--mb-paper-soft:#5a5040] data-[theme=dark]:[--mb-bg:var(--cg-bg,#10110f)] data-[theme=dark]:[--mb-fg:var(--cg-fg,#eef0e6)] data-[theme=dark]:[--mb-muted:var(--cg-muted,#a3a796)] data-[theme=dark]:[--mb-line:var(--cg-border,#2d3029)] data-[theme=dark]:[--mb-card:var(--cg-card,#1d1f1a)] data-[theme=dark]:[--mb-board:color-mix(in_srgb,var(--mb-card)_40%,var(--mb-bg))] data-[theme=dark]:[--mb-sheet:color-mix(in_srgb,var(--mb-card)_70%,var(--mb-bg))] data-[theme=dark]:[--mb-dot:color-mix(in_srgb,var(--mb-fg)_15%,transparent)] data-[theme=dark]:[--mb-strong:var(--mb-accent)] data-[theme=dark]:[--mb-ink:var(--cg-ink,#131316)] data-[theme=dark]:[--mb-shadow:0_2px_5px_rgb(0_0_0/0.5),0_24px_44px_-20px_rgb(0_0_0/0.85)] data-[theme=dark]:[--mb-shadow-lift:0_10px_14px_rgb(0_0_0/0.4),0_34px_54px_-18px_rgb(0_0_0/0.9)] data-[theme=dark]:[--mb-pin:#d6482f] data-[theme=dark]:[--mb-pin-shine:#ff9c84] data-[theme=light]:[--mb-bg:var(--cg-bg,#f4f3ec)] data-[theme=light]:[--mb-fg:var(--cg-fg,#1a1c16)] data-[theme=light]:[--mb-muted:var(--cg-muted,#5d6052)] data-[theme=light]:[--mb-line:var(--cg-border,#d9d6c8)] data-[theme=light]:[--mb-card:var(--cg-card,#ffffff)] data-[theme=light]:[--mb-board:color-mix(in_srgb,var(--mb-fg)_6%,var(--mb-bg))] data-[theme=light]:[--mb-sheet:color-mix(in_srgb,var(--mb-card)_55%,var(--mb-bg))] data-[theme=light]:[--mb-dot:color-mix(in_srgb,var(--mb-fg)_16%,transparent)] data-[theme=light]:[--mb-strong:color-mix(in_srgb,var(--mb-accent)_45%,var(--mb-fg))] data-[theme=light]:[--mb-ink:var(--cg-ink,#131316)] data-[theme=light]:[--mb-shadow:0_1px_3px_rgb(40_40_20/0.2),0_20px_36px_-20px_rgb(40_40_20/0.5)] data-[theme=light]:[--mb-shadow-lift:0_6px_10px_rgb(40_40_20/0.18),0_30px_46px_-18px_rgb(40_40_20/0.55)] data-[theme=light]:[--mb-pin:#c23f2a] data-[theme=light]:[--mb-pin-shine:#ff9c84]",\r
  head: "flex flex-wrap items-center justify-between gap-x-5 gap-y-3 min-w-0",\r
  heading: "flex flex-wrap items-center gap-x-3 gap-y-2 min-w-0",\r
  title: "m-0 min-w-0 [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(21px,3.4cqi,30px)] font-[560] tracking-[-0.02em] leading-[1.15] [overflow-wrap:anywhere]",\r
  pill: "py-[5px] px-2.5 border border-solid border-[color:var(--mb-line)] rounded-full text-[color:var(--mb-muted)] [font:600_11px/1.2_var(--mb-mono)] tracking-[0.12em] uppercase [overflow-wrap:anywhere]",\r
  tools: "flex flex-wrap items-center gap-2 @max-[480px]:w-full",\r
  btn: "box-border inline-flex items-center justify-center gap-2 min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:var(--mb-line)] rounded-xl bg-[color:var(--mb-card)] text-[color:var(--mb-fg)] [font:600_14px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease,color_.2s_ease] hover:border-[color:color-mix(in_srgb,var(--mb-strong)_60%,var(--mb-line))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mb-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText]",\r
  move: "aria-pressed:border-[color:var(--mb-strong)] aria-pressed:bg-[color:var(--mb-accent)] aria-pressed:text-[color:var(--mb-ink)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:border-[Highlight] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText]",\r
  zoom: "inline-flex items-center border border-solid border-[color:var(--mb-line)] rounded-xl bg-[color:var(--mb-card)] forced-colors:border-[CanvasText]",\r
  zoomBtn: "box-border inline-flex items-center justify-center w-11 min-h-11 p-0 border border-solid border-transparent rounded-xl bg-transparent text-[color:var(--mb-fg)] cursor-pointer [transition:color_.2s_ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mb-focus)] aria-disabled:text-[color:var(--mb-muted)] aria-disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:aria-disabled:text-[GrayText]",\r
  pct: "min-w-[4.4ch] text-[color:var(--mb-fg)] [font:600_13px/1_var(--mb-mono)] tabular-nums text-center",\r
  stage: "relative min-w-0",\r
  viewport: "group/vp relative box-border h-[var(--mb-h)] overflow-auto [contain:inline-size] border border-solid border-[color:var(--mb-line)] rounded-[18px] bg-[color:var(--mb-board)] cursor-grab [-webkit-tap-highlight-color:transparent] group-data-[decoration=default]/mb:[background:radial-gradient(60%_70%_at_0%_0%,color-mix(in_srgb,var(--mb-accent)_16%,transparent),transparent_70%),radial-gradient(50%_60%_at_100%_100%,color-mix(in_srgb,var(--mb-accent)_9%,transparent),transparent_70%),var(--mb-board)] data-[ready]:overflow-hidden data-[ready]:[touch-action:pan-y_pinch-zoom] data-[ready]:data-[move]:[touch-action:none] data-[dragging]:cursor-grabbing data-[dragging]:select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--mb-focus)] forced-colors:border-[CanvasText]",\r
  world: "absolute top-0 left-0 m-0 p-0 list-none origin-[0_0] rounded-[28px] bg-[color:var(--mb-sheet)] [background-image:radial-gradient(circle,var(--mb-dot)_1.3px,transparent_1.8px)] [background-size:26px_26px] [box-shadow:inset_0_0_0_1px_var(--mb-line)] group-data-[glide]/vp:[transition:transform_.3s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:group-data-[glide]/vp:[transition:none]",\r
  card: "absolute top-0 left-0 box-border flex flex-col w-[var(--w)] min-h-[var(--h)] p-2.5 border border-solid border-[color:var(--mb-line)] rounded-[10px] bg-[color:var(--mb-card)] text-[color:var(--mb-fg)] [box-shadow:var(--mb-shadow)] [transform:translate(var(--x),var(--y))_rotate(var(--r))] [transition:box-shadow_.25s_ease,transform_.25s_cubic-bezier(0.2,0.8,0.2,1)] [will-change:transform] hover:z-[1] hover:[box-shadow:var(--mb-shadow-lift)] hover:[transform:translate(var(--x),var(--y))_rotate(var(--r))_translateY(-5px)_scale(1.035)] group-data-[dragging]/vp:hover:[box-shadow:var(--mb-shadow)] group-data-[dragging]/vp:hover:[transform:translate(var(--x),var(--y))_rotate(var(--r))] motion-reduce:[transition:none] motion-reduce:hover:[transform:translate(var(--x),var(--y))_rotate(var(--r))] data-[kind=note]:p-0 data-[kind=note]:border-0 data-[kind=note]:bg-transparent data-[kind=note]:before:content-none before:content-[''] before:absolute before:-top-[7px] before:left-1/2 before:-ml-[6.5px] before:w-[13px] before:h-[13px] before:rounded-full before:[background:radial-gradient(circle_at_32%_30%,var(--mb-pin-shine),var(--mb-pin)_60%,color-mix(in_srgb,var(--mb-pin)_60%,#000)_100%)] before:[box-shadow:0_3px_4px_rgb(0_0_0/0.45)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:border-[CanvasText]",\r
  art: "[--mb-art-bg:color-mix(in_srgb,var(--tone)_16%,var(--mb-card))] block flex-none h-[132px] overflow-hidden rounded-[9px] bg-[color:var(--mb-art-bg)] text-[color:var(--tone)]",\r
  artSvg: "block w-full h-full",\r
  artCut: "[fill:var(--mb-art-bg)]",\r
  chip: "block flex-none h-[92px] rounded-[9px] bg-[color:var(--tone)] [box-shadow:inset_0_0_0_1px_color-mix(in_srgb,var(--mb-fg)_14%,transparent)]",\r
  specimen: "grid flex-none place-items-center content-center gap-1 h-[116px] rounded-[9px] bg-[color:color-mix(in_srgb,var(--mb-accent)_14%,var(--mb-card))] text-[color:var(--mb-fg)] [font-family:var(--cg-font-display,Georgia,serif)] text-[58px] font-medium tracking-[-0.03em] leading-none",\r
  glyphs: "text-[color:var(--mb-muted)] [font:500_12px/1_var(--mb-mono)] tracking-[0.18em]",\r
  cap: "grid gap-[3px] mt-2.5 mx-1 mb-0.5",\r
  name: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [line-clamp:2] overflow-hidden [overflow-wrap:anywhere] text-[14px] font-semibold leading-[1.3]",\r
  text: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] [line-clamp:3] overflow-hidden [overflow-wrap:anywhere] text-[color:var(--mb-muted)] text-[12.5px] leading-[1.4]",\r
  note: "relative box-border grid content-start gap-2 min-h-[var(--h)] pt-[26px] px-[18px] pb-[18px] rounded-[4px_4px_16px_4px] bg-[color:var(--mb-paper)] text-[color:var(--mb-paper-ink)] [box-shadow:var(--mb-shadow)] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",\r
  tape: "absolute -top-[9px] left-1/2 w-[72px] h-5 border border-solid border-[rgb(0_0_0/0.06)] bg-[rgb(255_255_255/0.42)] [transform:translateX(-50%)_rotate(-3deg)]",\r
  noteTitle: "[font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[16px] font-[650] leading-[1.25] [overflow-wrap:anywhere]",\r
  noteText: "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:7] [line-clamp:7] overflow-hidden [overflow-wrap:anywhere] text-[color:var(--mb-paper-soft)] text-[14px] leading-[1.45]",\r
  empty: "absolute inset-0 grid place-items-center m-0 p-6 text-[color:var(--mb-muted)] text-[15px] text-center [overflow-wrap:anywhere] pointer-events-none",\r
  mini: "absolute right-3 bottom-3 box-border w-[min(168px,34%)] h-auto max-h-[120px] p-1.5 border border-solid border-[color:var(--mb-line)] rounded-[10px] bg-[color:color-mix(in_srgb,var(--mb-card)_90%,transparent)] [box-shadow:var(--mb-shadow)] pointer-events-none @max-[480px]:w-[104px] @max-[480px]:max-h-[80px] forced-colors:border-[CanvasText]",\r
  miniBoard: "[fill:var(--mb-sheet)]",\r
  miniCard: "[fill:color-mix(in_srgb,var(--mb-fg)_32%,transparent)] data-[kind=note]:[fill:var(--mb-paper)] forced-colors:[fill:GrayText]",\r
  miniView: "[fill:color-mix(in_srgb,var(--mb-accent)_16%,transparent)] [stroke:var(--mb-strong)] [stroke-width:2] forced-colors:[fill:none] forced-colors:[stroke:Highlight]",\r
  help: "m-0 text-[color:var(--mb-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere]",\r
  sr: "sr-only",\r
};\r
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
  const common = { className: C.artSvg, viewBox: '0 0 200 140', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false } as const;\r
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
          <rect key={k} className={C.artCut} x="0" y={92 + k * 11} width="200" height={3 + k * 1.5} />\r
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
        <circle cx="100" cy="70" r="12" className={C.artCut} />\r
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
    <p className={C.cap}>\r
      <strong className={C.name}>{card.title}</strong>\r
      {card.text ? <span className={C.text}>{card.text}</span> : null}\r
    </p>\r
  );\r
  if (kind === 'note')\r
    return (\r
      <div className={C.note}>\r
        <span className={C.tape} aria-hidden="true" />\r
        <strong className={C.noteTitle}>{card.title}</strong>\r
        {card.text ? <span className={C.noteText}>{card.text}</span> : null}\r
      </div>\r
    );\r
  if (kind === 'swatch')\r
    return (\r
      <>\r
        <span className={C.chip} aria-hidden="true" />\r
        {caption}\r
      </>\r
    );\r
  if (kind === 'type')\r
    return (\r
      <>\r
        <span className={C.specimen} aria-hidden="true">\r
          Aa\r
          <span className={C.glyphs}>Rg Qx 0123</span>\r
        </span>\r
        {caption}\r
      </>\r
    );\r
  return (\r
    <>\r
      <span className={C.art}>\r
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
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className={C.head}>\r
        <div className={C.heading}>\r
          <h2 id={titleId} className={C.title}>\r
            {title}\r
          </h2>\r
          {note ? <span className={C.pill}>{note}</span> : null}\r
        </div>\r
        <div className={C.tools} role="group" aria-label="Board controls">\r
          <button type="button" className={C.btn + ' ' + C.move} aria-pressed={move} onClick={() => setMove((m) => !m)}>\r
            {icon('M12 3v18M3 12h18M12 3 9 6m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3')}\r
            <span>Move board</span>\r
          </button>\r
          <span className={C.zoom}>\r
            <button ref={outRef} type="button" className={C.zoomBtn} aria-label="Zoom out" onClick={zoomBy(0.8)}>\r
              {icon('M5 12h14')}\r
            </button>\r
            <span ref={zoomTextRef} className={C.pct}>\r
              100%\r
            </span>\r
            <button ref={inRef} type="button" className={C.zoomBtn} aria-label="Zoom in" onClick={zoomBy(1.25)}>\r
              {icon('M12 5v14M5 12h14')}\r
            </button>\r
          </span>\r
          <button type="button" className={C.btn} onClick={() => ctl.current?.reset()}>\r
            {icon('M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5')}\r
            <span>Reset view</span>\r
          </button>\r
        </div>\r
      </header>\r
      <div className={C.stage}>\r
        <div\r
          ref={viewportRef}\r
          className={C.viewport}\r
          role="group"\r
          aria-roledescription="board"\r
          aria-labelledby={titleId}\r
          aria-describedby={helpId}\r
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown + - 0"\r
          tabIndex={0}\r
          data-move={move || undefined}\r
          onKeyDown={onKeyDown}\r
        >\r
          <ul ref={worldRef} className={C.world} style={{ width: bw, height: bh }} aria-label={n + (n === 1 ? ' card' : ' cards')}>\r
            {layout.items.map((item) => (\r
              <li\r
                key={item.key}\r
                className={C.card}\r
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
          {n === 0 ? <p className={C.empty}>{emptyText}</p> : null}\r
        </div>\r
        <svg className={C.mini} viewBox={'0 0 ' + bw + ' ' + bh} aria-hidden="true" focusable="false">\r
          <rect className={C.miniBoard} width={bw} height={bh} />\r
          {layout.items.map((item) => (\r
            <rect key={item.key} className={C.miniCard} data-kind={item.kind} x={item.x} y={item.y} width={item.w} height={item.h} rx="8" />\r
          ))}\r
          <rect ref={miniRef} className={C.miniView} vectorEffect="non-scaling-stroke" />\r
        </svg>\r
      </div>\r
      <p id={helpId} className={help ? C.help : C.sr}>\r
        {help || 'Drag or use the arrow keys to move the board, + and − to zoom, 0 to reset.'}\r
      </p>\r
      <p ref={liveRef} className={C.sr} role="status" />\r
    </section>\r
  );\r
}\r
`;export{e as default};