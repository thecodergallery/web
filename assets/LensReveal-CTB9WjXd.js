var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';\r
\r
/** One picture of the pair. */\r
export interface LensLayer {\r
  /** Image URL. */\r
  src: string;\r
  /** What the picture shows, for screen readers. */\r
  alt: string;\r
  /** Short name shown in the legend, e.g. 'Day'. */\r
  label?: string;\r
}\r
\r
/**\r
 * LensReveal — a round lens that follows the pointer over one picture and\r
 * shows a second picture underneath it: day and night, sketch and final,\r
 * skin and x-ray. Drag the lens with a finger, or focus the picture and\r
 * move it with the arrow keys. Optional magnification and a size control.\r
 * The lens position lives in CSS variables, so moving it never re-renders.\r
 */\r
export interface LensRevealProps {\r
  /** The picture on top, seen everywhere outside the lens. */\r
  base?: LensLayer;\r
  /** The picture underneath, seen through the lens. Same framing as base. */\r
  reveal?: LensLayer;\r
  /** Lens diameter in px. Capped at 60% of the picture width. */\r
  size?: number;\r
  /** Smallest size the size control allows. */\r
  minSize?: number;\r
  /** Largest size the size control allows. */\r
  maxSize?: number;\r
  /** Show the − / + size buttons. The + and − keys work either way. */\r
  sizeControl?: boolean;\r
  /** Zoom inside the lens. 1 is none. */\r
  magnify?: number;\r
  /** Where the lens starts, 0–100 across. */\r
  startX?: number;\r
  /** Where the lens starts, 0–100 down. */\r
  startY?: number;\r
  /** Aspect ratio of the picture box, e.g. '3 / 2'. */\r
  ratio?: string;\r
  /** Accessible name of the picture. Defaults to the two labels. */\r
  label?: string;\r
  /** How-to line under the picture. Also read to screen readers. */\r
  hint?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/* ---- Sample pictures: drawn here as SVG, so nothing loads from elsewhere. ---- */\r
const stars = (() => {\r
  let s = 7;\r
  const rnd = () => {\r
    s = (s * 16807) % 2147483647;\r
    return s / 2147483647;\r
  };\r
  let out = '';\r
  for (let i = 0; i < 70; i++) out += \`<circle cx="\${Math.round(rnd() * 1200)}" cy="\${Math.round(rnd() * 380)}" r="\${(0.8 + rnd() * 1.8).toFixed(1)}" opacity="\${(0.45 + rnd() * 0.55).toFixed(2)}"/>\`;\r
  return out;\r
})();\r
const scene = (night: boolean) => {\r
  const c = night\r
    ? { s1: '#0a1130', s2: '#2a2a62', far: '#262f63', near: '#161d45', l1: '#151d48', l2: '#080d26', tree: '#0a1022', wall: '#2c2440', roof: '#1b1530', win: '#ffd36e', orb: '#f3f0ff' }\r
    : { s1: '#7fb8f2', s2: '#e9f4ff', far: '#9bb5d6', near: '#5b82a6', l1: '#74acd9', l2: '#3c73a3', tree: '#2c5a4c', wall: '#c98d5c', roof: '#7a3f2b', win: '#4b3c33', orb: '#fff1bd' };\r
  const glow = night\r
    ? \`<circle cx="880" cy="180" r="150" fill="url(#g)"/><g fill="#fff">\${stars}</g><rect x="852" y="600" width="56" height="190" fill="#f3f0ff" opacity=".16"/><circle cx="315" cy="532" r="60" fill="#ffd36e" opacity=".14"/>\`\r
    : \`<circle cx="880" cy="180" r="130" fill="url(#g)"/><rect x="840" y="600" width="80" height="190" fill="#fff" opacity=".18"/>\`;\r
  return (\r
    'data:image/svg+xml,' +\r
    encodeURIComponent(\r
      \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${c.s1}"/><stop offset="1" stop-color="\${c.s2}"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="\${c.l1}"/><stop offset="1" stop-color="\${c.l2}"/></linearGradient><radialGradient id="g"><stop offset="0" stop-color="\${c.orb}" stop-opacity=".55"/><stop offset="1" stop-color="\${c.orb}" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="800" fill="url(#s)"/>\${glow}<circle cx="880" cy="180" r="58" fill="\${c.orb}"/><path d="M0 470 L170 300 L300 400 L470 230 L640 420 L780 330 L960 470 L1100 360 L1200 430 V600 H0Z" fill="\${c.far}"/><path d="M0 540 L220 400 L380 500 L560 380 L760 560 L930 450 L1200 560 V600 H0Z" fill="\${c.near}"/><rect y="590" width="1200" height="210" fill="url(#l)"/><g fill="\${c.tree}"><path d="M40 600 L80 470 L120 600Z"/><path d="M100 600 L150 430 L200 600Z"/><path d="M170 600 L205 500 L240 600Z"/><path d="M1020 600 L1060 480 L1100 600Z"/><path d="M1080 600 L1125 450 L1170 600Z"/></g><path d="M260 600 V520 L315 480 L370 520 V600Z" fill="\${c.wall}"/><path d="M250 524 L315 470 L380 524Z" fill="\${c.roof}"/><rect x="285" y="540" width="22" height="22" fill="\${c.win}"/><rect x="325" y="540" width="22" height="22" fill="\${c.win}"/><g stroke="\${night ? '#ffd36e' : '#fff'}" stroke-opacity="\${night ? '.35' : '.4'}" stroke-width="3"><path d="M270 640 H360"/><path d="M285 668 H345"/><path d="M860 690 H900"/><path d="M820 730 H950"/></g></svg>\`,\r
    )\r
  );\r
};\r
const SAMPLE_BASE: LensLayer = { src: scene(false), alt: 'Sample illustration: a mountain lake with a small cabin at midday.', label: 'Day' };\r
const SAMPLE_REVEAL: LensLayer = { src: scene(true), alt: 'Sample illustration: the same lake at night, with stars, a full moon and lit cabin windows.', label: 'Night' };\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));\r
\r
const C = {\r
  root: "group/lens relative box-border grid gap-3 w-full max-w-full min-w-0 p-[clamp(10px,2.4vw,18px)] border border-solid border-[color:var(--lr-line)] rounded-[26px] bg-[color:var(--lr-bg)] text-[color:var(--lr-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--lr-accent:var(--cg-accent,var(--lr-accent-prop,#b9a7ff))] [--lr-focus:var(--cg-focus,var(--lr-ui))] [--lr-glow:0_22px_48px_-12px_rgba(6,4,18,0.7),0_0_46px_6px_color-mix(in_oklab,var(--lr-accent)_42%,transparent)] data-[decoration=none]:[--lr-glow:0_0_#0000] data-[theme=dark]:[--lr-bg:var(--cg-bg,#100e1c)] data-[theme=dark]:[--lr-fg:var(--cg-fg,#ece9ff)] data-[theme=dark]:[--lr-muted:var(--cg-muted,#aaa4cc)] data-[theme=dark]:[--lr-line:var(--cg-border,rgba(236,233,255,0.14))] data-[theme=dark]:[--lr-control:#7d76a3] data-[theme=dark]:[--lr-ui:var(--lr-accent)] data-[theme=light]:[--lr-bg:var(--cg-bg,#f6f4fd)] data-[theme=light]:[--lr-fg:var(--cg-fg,#18142c)] data-[theme=light]:[--lr-muted:var(--cg-muted,#575170)] data-[theme=light]:[--lr-line:var(--cg-border,rgba(24,20,44,0.12))] data-[theme=light]:[--lr-control:#827c9c] data-[theme=light]:[--lr-ui:color-mix(in_oklab,var(--lr-accent)_45%,#140c2c)]",\r
  stage: "group/stage relative [container-type:inline-size] aspect-[var(--lr-ratio,3/2)] w-full overflow-hidden supports-[overflow:clip]:overflow-clip rounded-[18px] bg-[#1c1830] cursor-crosshair select-none [-webkit-tap-highlight-color:transparent] [touch-action:pan-y_pinch-zoom] outline-none focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-[color:var(--lr-focus)] [--lr-r:min(calc(var(--lr-d)/2),30cqi)] [--lr-ring:0_0_0_2px_rgba(255,255,255,0.92),0_0_0_3.5px_rgba(12,8,28,0.6)] focus-visible:[--lr-ring:0_0_0_2px_rgba(255,255,255,0.95),0_0_0_5px_var(--lr-accent)] data-[dragging]:[--lr-ring:0_0_0_2px_rgba(255,255,255,0.95),0_0_0_5px_var(--lr-accent)] forced-colors:focus-visible:outline-[color:Highlight] forced-colors:focus-visible:[--lr-fc:Highlight]",\r
  layer: "absolute inset-0 pointer-events-none",\r
  reveal: "[clip-path:circle(var(--lr-r)_at_var(--lr-x,50%)_var(--lr-y,50%))]",\r
  img: "block w-full h-full object-cover [-webkit-user-drag:none]",\r
  zoom: "absolute inset-0 [transform:scale(var(--lr-m,1))] [transform-origin:var(--lr-x,50%)_var(--lr-y,50%)]",\r
  track: "absolute inset-0 pointer-events-none [transform:translate(var(--lr-x,50%),var(--lr-y,50%))]",\r
  rim: "absolute top-0 left-0 w-[calc(var(--lr-r)*2)] h-[calc(var(--lr-r)*2)] rounded-full [transform:translate(-50%,-50%)] pointer-events-auto [touch-action:none] cursor-[inherit] [box-shadow:var(--lr-ring),var(--lr-glow)] before:content-[''] before:absolute before:inset-0 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(60%_45%_at_32%_22%,rgba(255,255,255,0.3),transparent_70%)] after:content-[''] after:absolute after:inset-0 after:rounded-[inherit] after:pointer-events-none after:[box-shadow:inset_0_0_0_1px_color-mix(in_oklab,var(--lr-accent)_70%,transparent),inset_0_0_26px_rgba(8,6,22,0.45)] group-data-[decoration=none]/lens:before:hidden group-data-[decoration=none]/lens:after:hidden forced-colors:border-3 forced-colors:border-solid forced-colors:border-[color:var(--lr-fc,CanvasText)] forced-colors:before:hidden forced-colors:after:hidden",\r
  badge: "absolute top-3 left-3 py-[5px] px-2.5 rounded-full bg-[rgba(14,11,28,0.78)] text-[#f1eeff] [font:600_11px/1.2_ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] tracking-[0.1em] uppercase pointer-events-none",\r
  bar: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 min-w-0 px-1",\r
  legend: "flex flex-wrap gap-x-4 gap-y-1.5 min-w-0 text-[14px] font-medium",\r
  key: "inline-flex items-center gap-2 min-w-0 [overflow-wrap:anywhere]",\r
  dot: "flex-none w-3 h-3 border-2 border-solid border-[color:var(--lr-control)] rounded-full data-[reveal]:border-[color:var(--lr-ui)] data-[reveal]:bg-[color:var(--lr-ui)] data-[reveal]:[box-shadow:0_0_0_3px_color-mix(in_oklab,var(--lr-ui)_25%,transparent)] forced-colors:data-[reveal]:border-[color:CanvasText] forced-colors:border-[color:CanvasText] forced-colors:data-[reveal]:[box-shadow:none]",\r
  size: "inline-flex items-center gap-1 ml-auto",\r
  value: "min-w-[5ch] text-[color:var(--lr-muted)] [font:500_13px/1_ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] text-center tabular-nums",\r
  btn: "grid place-items-center w-11 h-11 p-0 border border-solid border-[color:var(--lr-control)] rounded-full bg-transparent text-[color:var(--lr-fg)] cursor-pointer [transition:border-color_.2s_ease,background-color_.2s_ease] hover:border-[color:var(--lr-ui)] hover:bg-[color:color-mix(in_oklab,var(--lr-ui)_14%,transparent)] aria-disabled:text-[color:var(--lr-muted)] aria-disabled:border-dashed aria-disabled:bg-transparent aria-disabled:cursor-not-allowed focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lr-focus)] motion-reduce:[transition:none] forced-colors:border-[color:ButtonText] forced-colors:text-[color:ButtonText] forced-colors:aria-disabled:border-[color:GrayText] forced-colors:aria-disabled:text-[color:GrayText] [&_svg]:w-[18px] [&_svg]:h-[18px] [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:2] [&_svg]:[stroke-linecap:round]",\r
  hint: "m-0 px-1 pb-0.5 text-[color:var(--lr-muted)] text-[13px] leading-[1.5] [overflow-wrap:anywhere]",\r
  sr: "sr-only",\r
};\r
\r
export default function LensReveal({\r
  base = SAMPLE_BASE,\r
  reveal = SAMPLE_REVEAL,\r
  size = 200,\r
  minSize = 96,\r
  maxSize = 360,\r
  sizeControl = true,\r
  magnify = 1.2,\r
  startX = 62,\r
  startY = 40,\r
  ratio = '3 / 2',\r
  label,\r
  hint = 'Point, or drag the lens, to look underneath. When the picture is focused, the arrow keys move the lens (Shift for bigger steps), Home centres it, and + or − resize it.',\r
  theme = 'dark',\r
  accent = '#B9A7FF',\r
  decoration = 'default',\r
  className = '',\r
}: LensRevealProps) {\r
  const lo = Math.max(48, Math.min(minSize, maxSize));\r
  const hi = Math.max(lo, maxSize);\r
  const [d, setD] = useState(clamp(size, lo, hi));\r
  const [prevSize, setPrevSize] = useState(size);\r
  if (prevSize !== size) {\r
    setPrevSize(size);\r
    setD(clamp(size, lo, hi));\r
  }\r
\r
  const hintId = useId();\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const liveRef = useRef<HTMLSpanElement>(null);\r
  const sx = clamp(startX, 0, 100);\r
  const sy = clamp(startY, 0, 100);\r
  // Lens centre in % of the picture: current (drawn) and target.\r
  const pos = useRef({ x: sx, y: sy, tx: sx, ty: sy });\r
  const raf = useRef(0);\r
  const reduced = useRef(false);\r
  const timer = useRef(0);\r
  const drag = useRef<{ id: number; ox: number; oy: number } | null>(null);\r
  const tap = useRef<{ id: number; x: number; y: number } | null>(null);\r
\r
  const write = () => {\r
    const el = stageRef.current;\r
    if (!el) return;\r
    el.style.setProperty('--lr-x', pos.current.x.toFixed(2) + '%');\r
    el.style.setProperty('--lr-y', pos.current.y.toFixed(2) + '%');\r
  };\r
  const tick = () => {\r
    raf.current = 0;\r
    const p = pos.current;\r
    p.x += (p.tx - p.x) * 0.22;\r
    p.y += (p.ty - p.y) * 0.22;\r
    const done = Math.abs(p.tx - p.x) < 0.05 && Math.abs(p.ty - p.y) < 0.05;\r
    if (done) {\r
      p.x = p.tx;\r
      p.y = p.ty;\r
    }\r
    write();\r
    if (!done) raf.current = requestAnimationFrame(tick);\r
  };\r
  const moveTo = (x: number, y: number, instant = false) => {\r
    const p = pos.current;\r
    p.tx = clamp(x, 0, 100);\r
    p.ty = clamp(y, 0, 100);\r
    if (instant || reduced.current || document.hidden) {\r
      cancelAnimationFrame(raf.current);\r
      raf.current = 0;\r
      p.x = p.tx;\r
      p.y = p.ty;\r
      write();\r
    } else if (!raf.current) raf.current = requestAnimationFrame(tick);\r
  };\r
  const say = (text: string) => {\r
    window.clearTimeout(timer.current);\r
    timer.current = window.setTimeout(() => {\r
      if (liveRef.current) liveRef.current.textContent = text;\r
    }, 450);\r
  };\r
\r
  // New start position from props: jump there.\r
  useEffect(() => {\r
    const p = pos.current;\r
    p.x = p.tx = sx;\r
    p.y = p.ty = sy;\r
    write();\r
  }, [sx, sy]);\r
\r
  useEffect(() => {\r
    const media = window.matchMedia(MOTION);\r
    const sync = () => {\r
      reduced.current = media.matches;\r
    };\r
    sync();\r
    media.addEventListener('change', sync);\r
    return () => {\r
      media.removeEventListener('change', sync);\r
      cancelAnimationFrame(raf.current);\r
      raf.current = 0;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  const local = (e: PointerEvent<HTMLDivElement>) => {\r
    const r = e.currentTarget.getBoundingClientRect();\r
    return { x: ((e.clientX - r.left) / (r.width || 1)) * 100, y: ((e.clientY - r.top) / (r.height || 1)) * 100, w: r.width, h: r.height };\r
  };\r
\r
  const onDown = (e: PointerEvent<HTMLDivElement>) => {\r
    if (e.pointerType === 'mouse') return;\r
    const pt = local(e);\r
    const p = pos.current;\r
    const radius = Math.min(d / 2, pt.w * 0.3);\r
    const dist = Math.hypot(((pt.x - p.x) / 100) * pt.w, ((pt.y - p.y) / 100) * pt.h);\r
    if (dist <= radius) {\r
      // Started on the lens (which has touch-action: none): drag it, keeping the grab offset.\r
      drag.current = { id: e.pointerId, ox: p.x - pt.x, oy: p.y - pt.y };\r
      e.currentTarget.setPointerCapture(e.pointerId);\r
      e.currentTarget.dataset['dragging'] = '';\r
    } else if (e.pointerType === 'touch') {\r
      // Started outside the lens: the page may scroll. A plain tap moves the lens there.\r
      tap.current = { id: e.pointerId, x: e.clientX, y: e.clientY };\r
    }\r
  };\r
  const onMove = (e: PointerEvent<HTMLDivElement>) => {\r
    const g = drag.current;\r
    if (g && g.id === e.pointerId) {\r
      const pt = local(e);\r
      moveTo(pt.x + g.ox, pt.y + g.oy, true);\r
      return;\r
    }\r
    if (e.pointerType === 'touch') return;\r
    const pt = local(e);\r
    moveTo(pt.x, pt.y);\r
  };\r
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {\r
    if (drag.current?.id === e.pointerId) {\r
      drag.current = null;\r
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);\r
      delete e.currentTarget.dataset['dragging'];\r
    }\r
  };\r
  const onUp = (e: PointerEvent<HTMLDivElement>) => {\r
    const t = tap.current;\r
    if (t && t.id === e.pointerId && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 10) {\r
      const pt = local(e);\r
      moveTo(pt.x, pt.y);\r
    }\r
    tap.current = null;\r
    endDrag(e);\r
  };\r
  const onCancel = (e: PointerEvent<HTMLDivElement>) => {\r
    tap.current = null;\r
    endDrag(e);\r
  };\r
\r
  const resize = (dir: 1 | -1) => {\r
    const next = clamp(d + dir * 40, lo, hi);\r
    if (next === d) return;\r
    setD(next);\r
    say(\`Lens \${next} pixels wide\`);\r
  };\r
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {\r
    if (e.altKey || e.ctrlKey || e.metaKey) return;\r
    const step = e.shiftKey ? 15 : 4;\r
    const p = pos.current;\r
    let x = p.tx;\r
    let y = p.ty;\r
    switch (e.key) {\r
      case 'ArrowLeft':\r
        x -= step;\r
        break;\r
      case 'ArrowRight':\r
        x += step;\r
        break;\r
      case 'ArrowUp':\r
        y -= step;\r
        break;\r
      case 'ArrowDown':\r
        y += step;\r
        break;\r
      case 'Home':\r
        x = 50;\r
        y = 50;\r
        break;\r
      case '+':\r
      case '=':\r
        e.preventDefault();\r
        resize(1);\r
        return;\r
      case '-':\r
      case '_':\r
        e.preventDefault();\r
        resize(-1);\r
        return;\r
      default:\r
        return;\r
    }\r
    e.preventDefault();\r
    moveTo(x, y);\r
    say(\`Lens \${Math.round(clamp(x, 0, 100))}% across, \${Math.round(clamp(y, 0, 100))}% down\`);\r
  };\r
\r
  const baseLabel = base.label || 'Top picture';\r
  const revealLabel = reveal.label || 'Hidden picture';\r
  const sample = base === SAMPLE_BASE && reveal === SAMPLE_REVEAL;\r
  const mag = clamp(magnify, 1, 4);\r
\r
  return (\r
    <div className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={{ '--lr-accent-prop': accent } as CSSProperties}>\r
      <div\r
        ref={stageRef}\r
        className={C.stage}\r
        role="group"\r
        tabIndex={0}\r
        aria-label={label || \`\${baseLabel} and \${revealLabel}, compared with a lens\`}\r
        aria-describedby={hint ? hintId : undefined}\r
        style={{ '--lr-x': \`\${sx}%\`, '--lr-y': \`\${sy}%\`, '--lr-d': \`\${d}px\`, '--lr-m': String(mag), '--lr-ratio': ratio } as CSSProperties}\r
        onPointerDown={onDown}\r
        onPointerMove={onMove}\r
        onPointerUp={onUp}\r
        onPointerCancel={onCancel}\r
        onLostPointerCapture={endDrag}\r
        onKeyDown={onKey}\r
      >\r
        <div className={C.layer}>\r
          <img className={C.img} src={base.src} alt={base.alt} draggable={false} />\r
        </div>\r
        <div className={C.layer + ' ' + C.reveal}>\r
          <div className={C.zoom}>\r
            <img className={C.img} src={reveal.src} alt={reveal.alt} draggable={false} />\r
          </div>\r
        </div>\r
        <div className={C.track} aria-hidden="true">\r
          <span className={C.rim} />\r
        </div>\r
        {sample && (\r
          <span className={C.badge} aria-hidden="true">\r
            Sample image\r
          </span>\r
        )}\r
      </div>\r
\r
      <div className={C.bar}>\r
        <span className={C.legend} aria-hidden="true">\r
          <span className={C.key}>\r
            <i className={C.dot} />\r
            {baseLabel}\r
          </span>\r
          <span className={C.key}>\r
            <i className={C.dot} data-reveal="" />\r
            {revealLabel} in the lens\r
          </span>\r
        </span>\r
        {sizeControl && (\r
          <span className={C.size} role="group" aria-label="Lens size">\r
            <button type="button" className={C.btn} aria-label="Smaller lens" aria-disabled={d <= lo} onClick={() => resize(-1)}>\r
              <svg viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M6 12h12" />\r
              </svg>\r
            </button>\r
            <span className={C.value}>{d}px</span>\r
            <button type="button" className={C.btn} aria-label="Larger lens" aria-disabled={d >= hi} onClick={() => resize(1)}>\r
              <svg viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M6 12h12M12 6v12" />\r
              </svg>\r
            </button>\r
          </span>\r
        )}\r
      </div>\r
      {hint && (\r
        <p id={hintId} className={C.hint}>\r
          {hint}\r
        </p>\r
      )}\r
      <span ref={liveRef} className={C.sr} role="status" aria-live="polite" />\r
    </div>\r
  );\r
}\r
`;export{e as default};