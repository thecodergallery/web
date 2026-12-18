var e=`import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react';\r
\r
export interface HoverPreviewItem {\r
  /** Big row text. Long titles wrap. */\r
  title: string;\r
  /** Link target. Without it the row is a button (use onSelect). */\r
  href?: string;\r
  /** Small text at the end of the row, e.g. 'Branding · 2026'. */\r
  meta?: string;\r
  /** Preview image URL. Shown floating on hover or focus, inline on touch screens. */\r
  image?: string;\r
}\r
\r
/**\r
 * HoverPreviewList — a big typographic list of projects or articles. Pointing\r
 * at a row floats its preview image beside the cursor, following with a soft\r
 * lag and a little tilt; keyboard focus shows it beside the focused row. The\r
 * preview always stays inside the viewport and flips side near the edges. On\r
 * touch screens the images sit inline in each row instead.\r
 */\r
export interface HoverPreviewListProps {\r
  /** The rows. Defaults to sample projects with drawn sample artwork. */\r
  items?: HoverPreviewItem[];\r
  /** Small line above the heading. Empty hides it. */\r
  eyebrow?: string;\r
  /** Heading above the list. Empty hides it. */\r
  heading?: string;\r
  /** Width of the floating preview in px (4:3). Never more than 62% of the screen. */\r
  previewWidth?: number;\r
  /** How far the preview trails the cursor, 0 (none) to 1 (heavy). */\r
  lag?: number;\r
  /** Shown when items is empty. */\r
  emptyText?: string;\r
  /** Called when a row is chosen (links still navigate). */\r
  onSelect?: (item: HoverPreviewItem, index: number) => void;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/* ---- Sample artwork: abstract posters drawn here as SVG. ---- */\r
const poster = (kind: number, bg: string, a: string, b: string) => {\r
  let art = '';\r
  if (kind === 0) for (let i = 6; i > 0; i--) art += \`<circle cx="300" cy="250" r="\${i * 34}" fill="\${i % 2 ? a : b}"/>\`;\r
  if (kind === 1) for (let i = -6; i < 12; i++) art += \`<path d="M\${i * 60} 450 L\${i * 60 + 300} 0 L\${i * 60 + 330} 0 L\${i * 60 + 30} 450Z" fill="\${i % 3 ? a : b}"/>\`;\r
  if (kind === 2)\r
    for (let i = 0; i < 7; i++) art += \`<path d="M-20 \${90 + i * 48} C 120 \${40 + i * 48}, 220 \${150 + i * 48}, 330 \${90 + i * 48} S 520 \${40 + i * 48}, 640 \${100 + i * 48}" stroke="\${i % 2 ? a : b}" stroke-width="16" fill="none" stroke-linecap="round"/>\`;\r
  if (kind === 3)\r
    for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) art += \`<circle cx="\${50 + x * 63}" cy="\${50 + y * 70}" r="\${6 + ((x + y * 2) % 5) * 5}" fill="\${(x + y) % 4 ? a : b}"/>\`;\r
  if (kind === 4) for (let i = 0; i < 4; i++) art += \`<path d="M\${40 + i * 135} 450 V\${250 - (i % 2) * 70} a60 60 0 0 1 120 0 V450Z" fill="\${i % 2 ? a : b}"/>\`;\r
  if (kind === 5) art = \`<circle cx="210" cy="260" r="170" fill="\${a}"/><rect x="330" y="80" width="200" height="200" fill="\${b}"/><circle cx="430" cy="360" r="40" fill="\${bg}" stroke="\${a}" stroke-width="12"/>\`;\r
  return 'data:image/svg+xml,' + encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="\${bg}"/>\${art}</svg>\`);\r
};\r
/** Sample data: replace with your own work. */\r
const SAMPLE_ITEMS: HoverPreviewItem[] = [\r
  { title: 'Harbour lights after dark', meta: 'Photography · 2026', href: '#sample-project-1', image: poster(0, '#1d2416', '#cdf24b', '#f4f1e4') },\r
  { title: 'A calmer way to check out', meta: 'Product design · 2025', href: '#sample-project-2', image: poster(1, '#f4f1e4', '#2d3a1c', '#e86a4f') },\r
  { title: 'Field notes on colour', meta: 'Editorial · 2025', href: '#sample-project-3', image: poster(2, '#16233a', '#7fd1c7', '#f2c14e') },\r
  { title: 'Type that moves with you', meta: 'Motion · 2024', href: '#sample-project-4', image: poster(3, '#ece6da', '#1b1b1b', '#e2483d') },\r
  { title: 'Small rooms, a lot of light', meta: 'Interiors · 2024', href: '#sample-project-5', image: poster(4, '#2a1f3d', '#f0c6a8', '#9f8cff') },\r
  { title: 'The long way round', meta: 'Short film · 2023', href: '#sample-project-6', image: poster(5, '#0f2b26', '#ffb74a', '#e9efe0') },\r
];\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const TOUCH = '(hover: none), (pointer: coarse)';\r
const GAP = 22;\r
const EDGE = 8;\r
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(lo, hi), Math.max(lo, v));\r
const pad = (n: number, total: number) => String(n).padStart(String(total).length < 2 ? 2 : String(total).length, '0');\r
\r
interface Control {\r
  pointer: (type: string, x: number, y: number, target: EventTarget) => void;\r
  leave: () => void;\r
  focus: (target: EventTarget) => void;\r
  hide: () => boolean;\r
}\r
\r
const C = {\r
  root: "relative box-border w-full max-w-full min-w-0 py-[clamp(20px,4vw,48px)] px-[clamp(14px,3.5vw,44px)] rounded-[24px] data-[previewing]:z-10 bg-[color:var(--hpl-bg)] text-[color:var(--hpl-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] isolate [--hpl-accent:var(--cg-accent,var(--hpl-accent-prop,#cdf24b))] [--hpl-ink:var(--cg-accent-text,#12150a)] [--hpl-focus:var(--cg-focus,var(--hpl-ui))] [--hpl-nudge:14px] motion-reduce:[--hpl-nudge:0px] [--hpl-glow:0_0_60px_-8px_color-mix(in_oklab,var(--hpl-accent)_45%,transparent)] data-[decoration=none]:[--hpl-glow:0_0_#0000] data-[theme=dark]:[--hpl-bg:var(--cg-bg,#0d0f0a)] data-[theme=dark]:[--hpl-fg:var(--cg-fg,#eff3e2)] data-[theme=dark]:[--hpl-muted:var(--cg-muted,#a2a891)] data-[theme=dark]:[--hpl-line:var(--cg-border,rgba(239,243,226,0.16))] data-[theme=dark]:[--hpl-ui:var(--hpl-accent)] data-[theme=dark]:[--hpl-drop:0_30px_60px_-20px_rgba(0,0,0,0.55)] data-[theme=dark]:[--hpl-edge:rgba(255,255,255,0.1)] data-[theme=light]:[--hpl-bg:var(--cg-bg,#f3f5ec)] data-[theme=light]:[--hpl-fg:var(--cg-fg,#151a0b)] data-[theme=light]:[--hpl-muted:var(--cg-muted,#565c48)] data-[theme=light]:[--hpl-line:var(--cg-border,rgba(21,26,11,0.16))] data-[theme=light]:[--hpl-ui:color-mix(in_oklab,var(--hpl-accent)_30%,#1a2200)] data-[theme=light]:[--hpl-drop:0_30px_60px_-22px_rgba(30,36,10,0.4)] data-[theme=light]:[--hpl-edge:rgba(21,26,11,0.12)] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(70%_55%_at_100%_0%,color-mix(in_oklab,var(--hpl-accent)_11%,transparent),transparent_70%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  head: "grid gap-2.5 mb-[clamp(20px,3vw,36px)]",\r
  eyebrow: "flex items-center gap-2.5 m-0 text-[color:var(--hpl-muted)] font-medium text-[12px] leading-[1.3] [font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] tracking-[0.14em] uppercase before:content-[''] before:flex-none before:w-2 before:h-2 before:rounded-full before:bg-[color:var(--hpl-ui)] forced-colors:before:hidden",\r
  heading: "m-0 [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(1.25rem,2.4vw,1.6rem)] font-semibold leading-[1.2] tracking-[-0.01em]",\r
  list: "@container m-0 p-0 list-none border-t border-solid border-[color:var(--hpl-line)]",\r
  item: "m-0 border-b border-solid border-[color:var(--hpl-line)]",\r
  row: "group/row relative isolate box-border grid grid-cols-[auto_minmax(0,1fr)_auto_auto] [grid-template-areas:'num_title_meta_end'] items-center gap-y-1.5 gap-x-[clamp(12px,2.4cqi,28px)] w-full min-h-11 m-0 py-[clamp(14px,2.4cqi,26px)] px-[clamp(8px,1.6cqi,18px)] overflow-hidden border-0 rounded-none [background:none] text-[color:var(--hpl-fg)] [font:inherit] text-left no-underline cursor-pointer [transition:color_.3s_ease] hover:text-[color:var(--hpl-ink)] hover:[--hpl-shift:var(--hpl-nudge)] focus-visible:text-[color:var(--hpl-ink)] focus-visible:[--hpl-shift:var(--hpl-nudge)] focus-visible:outline-3 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-[color:var(--hpl-focus)] forced-colors:focus-visible:outline-[color:Highlight] motion-reduce:[transition:none] @max-[560px]:grid-cols-[auto_minmax(0,1fr)_auto] @max-[560px]:[grid-template-areas:'num_title_end'_'num_meta_end'] before:content-[''] before:absolute before:inset-0 before:z-[-1] before:bg-[color:var(--hpl-accent)] before:[transform:scaleY(0)] before:origin-bottom before:[transition:transform_.42s_cubic-bezier(.7,0,.2,1)] hover:before:[transform:scaleY(1)] focus-visible:before:[transform:scaleY(1)] motion-reduce:before:[transition:none] forced-colors:before:hidden",\r
  num: "[grid-area:num] self-start pt-[0.6em] text-[color:var(--hpl-muted)] font-medium text-[12px] leading-none [font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] tabular-nums [transition:color_.3s_ease] group-hover/row:text-[color:var(--hpl-ink)] group-focus-visible/row:text-[color:var(--hpl-ink)] motion-reduce:[transition:none]",\r
  title: "[grid-area:title] justify-self-start min-w-0 [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(1.6rem,6.6cqi,4.5rem)] font-semibold leading-none tracking-[-0.035em] [overflow-wrap:anywhere] [transform:translateX(var(--hpl-shift,0px))] [transition:transform_.45s_cubic-bezier(.2,.8,.2,1)] motion-reduce:[transition:none] forced-colors:group-hover/row:underline forced-colors:group-focus-visible/row:underline",\r
  meta: "[grid-area:meta] min-w-0 max-w-[22ch] text-[color:var(--hpl-muted)] font-medium text-[12px] leading-[1.4] [font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] tracking-[0.08em] text-right uppercase [overflow-wrap:anywhere] [transition:color_.3s_ease] group-hover/row:text-[color:var(--hpl-ink)] group-focus-visible/row:text-[color:var(--hpl-ink)] motion-reduce:[transition:none] @max-[560px]:max-w-none @max-[560px]:text-left",\r
  thumb: "[grid-area:end] hidden w-[84px] aspect-[4/3] overflow-hidden rounded-[10px] bg-[color:color-mix(in_oklab,var(--hpl-accent)_22%,var(--hpl-bg))] pointer-coarse:block [@media(hover:none)]:block",\r
  thumbimg: "block w-full h-full object-cover",\r
  mono: "grid place-items-center w-full h-full text-[color:var(--hpl-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[1.6rem] font-bold uppercase",\r
  arrow: "[grid-area:end] w-[26px] h-[26px] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transform:rotate(-45deg)] [transition:transform_.4s_cubic-bezier(.2,.8,.2,1)] group-hover/row:[transform:rotate(0deg)] group-focus-visible/row:[transform:rotate(0deg)] motion-reduce:[transition:none] pointer-coarse:hidden [@media(hover:none)]:hidden",\r
  empty: "m-0 py-7 px-1 border-y border-solid border-[color:var(--hpl-line)] text-[color:var(--hpl-muted)]",\r
  preview: "group/preview absolute top-0 left-0 z-30 w-[min(var(--hpl-w,300px),62vw)] aspect-[4/3] pointer-events-none opacity-0 invisible [transform:translate3d(var(--hpl-x,0px),var(--hpl-y,0px),0)_rotate(var(--hpl-tilt,0deg))] [transition:opacity_.2s_ease,visibility_0s_linear_.2s] data-[show]:opacity-100 data-[show]:visible data-[show]:[transition:opacity_.2s_ease] pointer-coarse:hidden [@media(hover:none)]:hidden",\r
  card: "relative w-full h-full overflow-hidden rounded-2xl bg-[color:color-mix(in_oklab,var(--hpl-accent)_24%,var(--hpl-bg))] [box-shadow:var(--hpl-drop),0_0_0_1px_var(--hpl-edge),var(--hpl-glow)] [transform:scale(.92)] [transition:transform_.35s_cubic-bezier(.2,.8,.2,1)] group-data-[show]/preview:[transform:none] motion-reduce:[transform:none] motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[color:CanvasText]",\r
  pimg: "block w-full h-full object-cover [transition:opacity_.25s_ease] starting:opacity-0 motion-reduce:[transition:none]",\r
  pmono: "grid place-items-center w-full h-full text-[color:var(--hpl-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[5rem] font-bold uppercase [transition:opacity_.25s_ease] starting:opacity-0 motion-reduce:[transition:none]",\r
  chip: "absolute left-2.5 bottom-2.5 max-w-[calc(100%-20px)] py-[5px] px-[9px] rounded-full overflow-hidden bg-[color:var(--hpl-accent)] text-[color:var(--hpl-ink)] font-semibold text-[11px] leading-[1.2] [font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] tracking-[0.06em] text-ellipsis uppercase whitespace-nowrap",\r
};\r
\r
export default function HoverPreviewList({\r
  items = SAMPLE_ITEMS,\r
  eyebrow = 'Selected work · sample data',\r
  heading = 'Recent projects',\r
  previewWidth = 300,\r
  lag = 0.5,\r
  emptyText = 'No projects to show yet.',\r
  onSelect,\r
  theme = 'dark',\r
  accent = '#CDF24B',\r
  decoration = 'default',\r
  className = '',\r
}: HoverPreviewListProps) {\r
  const [active, setActive] = useState(-1);\r
  const rootRef = useRef<HTMLElement>(null);\r
  const listRef = useRef<HTMLUListElement>(null);\r
  const previewRef = useRef<HTMLDivElement>(null);\r
  const ctl = useRef<Control | null>(null);\r
  const follow = lag <= 0 ? 1 : 0.4 - 0.32 * clamp(lag, 0, 1);\r
  const followRef = useRef(follow);\r
\r
  useEffect(() => {\r
    followRef.current = follow;\r
  }, [follow]);\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const preview = previewRef.current;\r
    if (!root || !preview) return undefined;\r
    const motion = window.matchMedia(MOTION);\r
    const touch = window.matchMedia(TOUCH);\r
    // Preview state in viewport px: target (t) and drawn (c).\r
    const s = { show: false, focusMode: false, row: null as HTMLElement | null, mx: 0, my: 0, tx: 0, ty: 0, cx: 0, cy: 0, tilt: 0 };\r
    let raf = 0;\r
\r
    const rowOf = (target: EventTarget | null) => {\r
      const el = target instanceof Element ? target.closest<HTMLElement>('[data-i]') : null;\r
      return el && listRef.current?.contains(el) ? el : null;\r
    };\r
    const place = () => {\r
      const w = preview.offsetWidth;\r
      const h = preview.offsetHeight;\r
      const vw = document.documentElement.clientWidth;\r
      const vh = document.documentElement.clientHeight;\r
      let x: number;\r
      let y: number;\r
      if (s.focusMode && s.row) {\r
        // Beside the end of the focused title; under (or over) the row when there is no room.\r
        const r = s.row.getBoundingClientRect();\r
        const t = s.row.querySelector('[data-title]')?.getBoundingClientRect() ?? r;\r
        x = t.right + GAP;\r
        y = r.top + r.height / 2 - h / 2;\r
        if (x + w > vw - EDGE) {\r
          x = r.right - w;\r
          y = r.bottom + GAP / 2;\r
          if (y + h > vh - EDGE) y = r.top - h - GAP / 2;\r
        }\r
      } else {\r
        // Below right of the cursor; flips left or up near the right or bottom edge.\r
        x = s.mx + GAP;\r
        y = s.my + GAP;\r
        if (x + w > vw - EDGE) x = s.mx - GAP - w;\r
        if (y + h > vh - EDGE) y = s.my - GAP - h;\r
      }\r
      s.tx = clamp(x, EDGE, vw - w - EDGE);\r
      s.ty = clamp(y, EDGE, vh - h - EDGE);\r
    };\r
    const write = () => {\r
      const r = root.getBoundingClientRect();\r
      preview.style.setProperty('--hpl-x', (s.cx - r.left - root.clientLeft).toFixed(1) + 'px');\r
      preview.style.setProperty('--hpl-y', (s.cy - r.top - root.clientTop).toFixed(1) + 'px');\r
      preview.style.setProperty('--hpl-tilt', s.tilt.toFixed(2) + 'deg');\r
    };\r
    const tick = () => {\r
      raf = 0;\r
      if (!s.show) return;\r
      const still = motion.matches;\r
      const k = still ? 1 : followRef.current;\r
      const dx = s.tx - s.cx;\r
      s.cx += dx * k;\r
      s.cy += (s.ty - s.cy) * k;\r
      const lean = still ? 0 : clamp(dx * 0.05, -7, 7);\r
      s.tilt += (lean - s.tilt) * 0.25;\r
      const done = Math.abs(s.tx - s.cx) < 0.3 && Math.abs(s.ty - s.cy) < 0.3 && Math.abs(s.tilt) < 0.05;\r
      if (done) {\r
        s.cx = s.tx;\r
        s.cy = s.ty;\r
        s.tilt = 0;\r
      }\r
      write();\r
      if (!done) raf = requestAnimationFrame(tick);\r
    };\r
    const kick = () => {\r
      if (!raf) raf = requestAnimationFrame(tick);\r
    };\r
    const show = (i: number) => {\r
      setActive(i);\r
      place();\r
      if (!s.show) {\r
        // Appear in place: never fly in from an old position.\r
        s.cx = s.tx;\r
        s.cy = s.ty;\r
        s.tilt = 0;\r
        s.show = true;\r
        write();\r
        preview.dataset['show'] = '';\r
        root.dataset['previewing'] = '';\r
      } else kick();\r
    };\r
    const hide = () => {\r
      const was = s.show;\r
      s.show = false;\r
      s.row = null;\r
      cancelAnimationFrame(raf);\r
      raf = 0;\r
      delete preview.dataset['show'];\r
      delete root.dataset['previewing'];\r
      return was;\r
    };\r
\r
    ctl.current = {\r
      pointer(type, x, y, target) {\r
        if (type === 'touch' || touch.matches) return;\r
        const row = rowOf(target);\r
        if (!row) return;\r
        s.focusMode = false;\r
        s.row = row;\r
        s.mx = x;\r
        s.my = y;\r
        show(Number(row.dataset['i']));\r
      },\r
      leave() {\r
        if (!s.focusMode) hide();\r
      },\r
      focus(target) {\r
        const row = rowOf(target);\r
        if (!row || touch.matches || !row.matches(':focus-visible')) return;\r
        s.focusMode = true;\r
        s.row = row;\r
        show(Number(row.dataset['i']));\r
      },\r
      hide,\r
    };\r
\r
    const onScroll = () => {\r
      if (!s.show) return;\r
      if (!s.focusMode) {\r
        // The list moved under a still cursor: preview whichever row is there now.\r
        const row = rowOf(document.elementFromPoint(s.mx, s.my));\r
        if (!row) {\r
          hide();\r
          return;\r
        }\r
        s.row = row;\r
        setActive(Number(row.dataset['i']));\r
      }\r
      place();\r
      s.cx = s.tx;\r
      s.cy = s.ty;\r
      write();\r
    };\r
    const onResize = () => {\r
      if (s.show) onScroll();\r
      else for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);\r
    };\r
    const onTouchMode = () => {\r
      if (touch.matches) hide();\r
    };\r
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });\r
    window.addEventListener('resize', onResize, { passive: true });\r
    window.addEventListener('blur', hide);\r
    touch.addEventListener('change', onTouchMode);\r
\r
    return () => {\r
      hide();\r
      ctl.current = null;\r
      window.removeEventListener('scroll', onScroll, { capture: true });\r
      window.removeEventListener('resize', onResize);\r
      window.removeEventListener('blur', hide);\r
      touch.removeEventListener('change', onTouchMode);\r
      for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);\r
    };\r
  }, []);\r
\r
  const onMove = (e: PointerEvent<HTMLUListElement>) => ctl.current?.pointer(e.pointerType, e.clientX, e.clientY, e.target);\r
  const onLeave = (e: PointerEvent<HTMLUListElement>) => {\r
    if (e.pointerType !== 'touch') ctl.current?.leave();\r
  };\r
  const onFocus = (e: FocusEvent<HTMLUListElement>) => ctl.current?.focus(e.target);\r
  const onBlur = (e: FocusEvent<HTMLUListElement>) => {\r
    if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) ctl.current?.hide();\r
  };\r
  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {\r
    // Escape dismisses the preview (it comes back on the next move or focus).\r
    if (e.key === 'Escape' && ctl.current?.hide()) e.stopPropagation();\r
  };\r
\r
  const current = active >= 0 ? items[active] : undefined;\r
  const total = items.length;\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      className={C.root + ' ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={{ '--hpl-accent-prop': accent, '--hpl-w': \`\${Math.max(120, previewWidth)}px\` } as CSSProperties}\r
    >\r
      {(eyebrow || heading) && (\r
        <header className={C.head}>\r
          {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}\r
          {heading && <h2 className={C.heading}>{heading}</h2>}\r
        </header>\r
      )}\r
      {total > 0 ? (\r
        <ul ref={listRef} className={C.list} onPointerMove={onMove} onPointerLeave={onLeave} onFocus={onFocus} onBlur={onBlur} onKeyDown={onKey}>\r
          {items.map((item, i) => {\r
            const inner = (\r
              <>\r
                <span className={C.num} aria-hidden="true">\r
                  {pad(i + 1, total)}\r
                </span>\r
                <span className={C.title} data-title="">\r
                  {item.title}\r
                </span>\r
                {item.meta && <span className={C.meta}>{item.meta}</span>}\r
                <span className={C.thumb} aria-hidden="true">\r
                  {item.image ? <img className={C.thumbimg} src={item.image} alt="" loading="lazy" decoding="async" /> : <span className={C.mono}>{item.title.trim().charAt(0)}</span>}\r
                </span>\r
                <svg className={C.arrow} viewBox="0 0 24 24" aria-hidden="true">\r
                  <path d="M5 12h13M13 6l6 6-6 6" />\r
                </svg>\r
              </>\r
            );\r
            return (\r
              <li key={i} className={C.item}>\r
                {item.href ? (\r
                  <a className={C.row} href={item.href} data-i={i} onClick={() => onSelect?.(item, i)}>\r
                    {inner}\r
                  </a>\r
                ) : (\r
                  <button type="button" className={C.row} data-i={i} onClick={() => onSelect?.(item, i)}>\r
                    {inner}\r
                  </button>\r
                )}\r
              </li>\r
            );\r
          })}\r
        </ul>\r
      ) : (\r
        <p className={C.empty}>{emptyText}</p>\r
      )}\r
      <div ref={previewRef} className={C.preview} aria-hidden="true">\r
        <div className={C.card}>\r
          {current &&\r
            (current.image ? (\r
              <img key={active} className={C.pimg} src={current.image} alt="" decoding="async" />\r
            ) : (\r
              <span key={active} className={C.pmono}>\r
                {current.title.trim().charAt(0)}\r
              </span>\r
            ))}\r
          {current && (\r
            <span className={C.chip}>\r
              {pad(active + 1, total)}\r
              {current.meta ? ' · ' + current.meta : ''}\r
            </span>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};