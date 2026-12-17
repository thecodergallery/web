var e=`import { useEffect, useId, useRef, type CSSProperties, type RefObject } from 'react';\r
\r
/**\r
 * HorizontalShowcase — a section where scrolling down the page slides a reel\r
 * of project cards sideways. The section pins while its reel travels, so the\r
 * page scroll itself drives it: no wheel hijacking, and keyboard scrolling\r
 * and Tab both work. On narrow containers (under 768px) and with reduced\r
 * motion it is a plain stacked list. Tailwind CSS. Zero dependencies.\r
 */\r
export interface ShowcaseProject {\r
  /** Project name (h3). */\r
  title: string;\r
  /** Short category line, e.g. "Brand identity". */\r
  tag?: string;\r
  /** Year or date shown next to the tag. */\r
  year?: string | number;\r
  /** Image URL. Without it the card shows a numbered gradient. */\r
  image?: string;\r
  /** Alt text of the image. Leave empty when the title already says it all. */\r
  imageAlt?: string;\r
  /** Makes the whole card a link. */\r
  href?: string;\r
}\r
\r
export interface HorizontalShowcaseProps {\r
  /** Small line above the headline. */\r
  eyebrow?: string;\r
  /** The headline (h2). Also names the section. */\r
  title?: string;\r
  /** Paragraph next to the headline. */\r
  text?: string;\r
  /** The cards. The built-in ones are sample data. */\r
  projects?: ShowcaseProject[];\r
  /** Text of the link to all work. Empty hides it. */\r
  allLabel?: string;\r
  /** Where the link to all work goes. */\r
  allHref?: string;\r
  /** Small cue next to the progress bar while the reel is pinned. */\r
  scrollHint?: string;\r
  /** Shown when there are no projects. */\r
  emptyText?: string;\r
  /** Height of the pinned view, e.g. '100svh' (default) or '80vh'. */\r
  height?: string;\r
  /** Scrolling element, when the page scrolls inside a box instead of the window. Found by itself when left out. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
const SAMPLE_PROJECTS: ShowcaseProject[] = [\r
  { title: 'Northlight Ceramics', tag: 'Sample · Brand and shop', year: 2026, href: '#' },\r
  { title: 'Field Notes Journal', tag: 'Sample · Editorial site', year: 2026, href: '#' },\r
  { title: 'Harbour & Pine', tag: 'Sample · Restaurant', year: 2025, href: '#' },\r
  { title: 'Kinetic Type Studio', tag: 'Sample · Portfolio', year: 2025, href: '#' },\r
  { title: 'Atlas Running Club', tag: 'Sample · Community app', year: 2025, href: '#' },\r
  { title: 'Lumen Dental', tag: 'Sample · Clinic website', year: 2024, href: '#' },\r
];\r
\r
const C = {\r
  root: "group/hs @container/hs relative box-border block w-full max-w-full min-w-0 isolate text-[color:var(--hs-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--hs-accent:var(--cg-accent,var(--hs-accent-prop,#ead2a4))] [--hs-focus:var(--cg-focus,var(--hs-accent))] [--hs-vh:var(--hs-vh-prop,var(--hs-vh-js,100svh))] [--hs-pad:clamp(20px,5cqi,72px)] [--hs-gap:clamp(16px,2.2cqi,32px)] [--hs-card:clamp(260px,32cqi,420px)] [background:radial-gradient(70%_50%_at_100%_0%,var(--hs-glow),transparent_70%),linear-gradient(180deg,transparent_60%,var(--hs-glow-2)),var(--hs-bg)] data-[theme=dark]:[--hs-bg:var(--cg-bg,#0f0e0c)] data-[theme=dark]:[--hs-fg:var(--cg-fg,#f4efe6)] data-[theme=dark]:[--hs-muted:var(--cg-muted,#bdb4a6)] data-[theme=dark]:[--hs-card-bg:var(--cg-card,#1a1815)] data-[theme=dark]:[--hs-card-fg:var(--cg-card-fg,var(--hs-fg))] data-[theme=dark]:[--hs-line:var(--cg-border,rgb(244_239_230/0.14))] data-[theme=dark]:[--hs-strong:color-mix(in_oklab,var(--hs-accent)_88%,#fff)] data-[theme=dark]:[--hs-glow:color-mix(in_oklab,var(--hs-accent)_13%,transparent)] data-[theme=dark]:[--hs-glow-2:color-mix(in_oklab,var(--hs-accent)_6%,transparent)] data-[theme=dark]:[--hs-ph-a:color-mix(in_oklab,var(--hs-accent)_34%,var(--hs-card-bg))] data-[theme=dark]:[--hs-ph-b:color-mix(in_oklab,var(--hs-accent)_6%,var(--hs-card-bg))] data-[theme=light]:[--hs-bg:var(--cg-bg,#f4f0e8)] data-[theme=light]:[--hs-fg:var(--cg-fg,#1b1916)] data-[theme=light]:[--hs-muted:var(--cg-muted,#4f483f)] data-[theme=light]:[--hs-card-bg:var(--cg-card,#fffdf8)] data-[theme=light]:[--hs-card-fg:var(--cg-card-fg,var(--hs-fg))] data-[theme=light]:[--hs-line:var(--cg-border,rgb(27_25_22/0.14))] data-[theme=light]:[--hs-strong:color-mix(in_oklab,var(--hs-accent)_32%,#1b1916)] data-[theme=light]:[--hs-glow:color-mix(in_oklab,var(--hs-accent)_30%,transparent)] data-[theme=light]:[--hs-glow-2:color-mix(in_oklab,var(--hs-accent)_14%,transparent)] data-[theme=light]:[--hs-ph-a:color-mix(in_oklab,var(--hs-accent)_72%,#fff)] data-[theme=light]:[--hs-ph-b:color-mix(in_oklab,var(--hs-accent)_22%,#fff)] data-[decoration=none]:[background:var(--hs-bg)] forced-colors:[background:Canvas] forced-colors:text-[CanvasText]",\r
  static: "block",\r
  track: "motion-safe:@min-[768px]/hs:[--hs-run:max(0px,calc(var(--hs-pad)_*_2_+_var(--hs-n,0)_*_var(--hs-card)_+_(var(--hs-n,0)_-_1)_*_var(--hs-gap)_-_100cqi))] motion-safe:@min-[768px]/hs:h-[calc(var(--hs-vh)_+_var(--hs-run))]",\r
  pin: "motion-safe:@min-[768px]/hs:sticky motion-safe:@min-[768px]/hs:top-0 motion-safe:@min-[768px]/hs:grid motion-safe:@min-[768px]/hs:grid-rows-[auto_minmax(0,1fr)] motion-safe:@min-[768px]/hs:grid-cols-[minmax(0,1fr)] motion-safe:@min-[768px]/hs:h-[var(--hs-vh)] motion-safe:@min-[768px]/hs:overflow-hidden motion-safe:@min-[768px]/hs:supports-[overflow:clip]:overflow-clip motion-safe:@min-[768px]/hs:not-data-[ready]:overflow-x-auto",\r
  head: "box-border grid grid-cols-[minmax(0,1fr)] gap-y-[18px] gap-x-12 items-end [padding:clamp(48px,7cqi,96px)_var(--hs-pad)_clamp(24px,3cqi,40px)] @min-[768px]/hs:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] motion-safe:@min-[768px]/hs:pt-[clamp(32px,5cqi,72px)]",\r
  intro: "min-w-0",\r
  aside: "min-w-0",\r
  eyebrow: "mt-0 mx-0 mb-[14px] text-[color:var(--hs-strong)] text-[12px] font-semibold tracking-[0.22em] leading-[1.4] uppercase [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  title: "max-w-[18ch] m-0 text-[color:var(--hs-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(32px,5cqi,64px)] font-[560] tracking-[-0.03em] leading-[1.02] [text-wrap:balance] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  text: "max-w-[46ch] m-0 text-[color:var(--hs-muted)] text-[length:clamp(15px,1.5cqi,17px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  all: "group/all box-border inline-flex items-center gap-2.5 min-h-11 mt-[14px] py-0 px-0.5 border-b border-solid border-[color:var(--hs-strong)] text-[color:var(--hs-fg)] text-[15px] font-semibold no-underline [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--hs-focus)] forced-colors:border-[LinkText] forced-colors:text-[LinkText]",\r
  arrow: "flex-none text-[color:var(--hs-strong)] [transition:transform_.25s_ease] group-hover/all:[transform:translateX(3px)] motion-reduce:[transition:none] forced-colors:text-[LinkText]",\r
  progress: "hidden items-center gap-3.5 mt-[18px] text-[color:var(--hs-muted)] text-[12px] [font-variant-numeric:tabular-nums] tracking-[0.14em] uppercase motion-safe:@min-[768px]/hs:flex forced-colors:text-[CanvasText]",\r
  count: "flex-none text-[color:var(--hs-fg)] forced-colors:text-[CanvasText]",\r
  bar: "relative flex-[1_1_auto] min-w-12 max-w-[220px] h-0.5 overflow-hidden bg-[color:var(--hs-line)] forced-colors:bg-[GrayText]",\r
  fill: "absolute inset-0 bg-[color:var(--hs-strong)] [transform:scaleX(var(--hs-p,0))] origin-[0_50%] forced-colors:bg-[CanvasText]",\r
  cue: "flex-none",\r
  reel: "box-border grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-[var(--hs-gap)] m-0 [padding:0_var(--hs-pad)_clamp(48px,7cqi,96px)] list-none motion-safe:@min-[768px]/hs:flex motion-safe:@min-[768px]/hs:items-center motion-safe:@min-[768px]/hs:w-max motion-safe:@min-[768px]/hs:min-h-0 motion-safe:@min-[768px]/hs:pt-1 motion-safe:@min-[768px]/hs:pb-[clamp(24px,4cqi,56px)] motion-safe:@min-[768px]/hs:[transform:translate3d(calc(var(--hs-p,0)_*_var(--hs-run)_*_-1),0,0)] motion-safe:@min-[768px]/hs:will-change-transform",\r
  item: "relative min-w-0 motion-safe:@min-[768px]/hs:flex-none motion-safe:@min-[768px]/hs:w-[var(--hs-card)] motion-safe:@min-[768px]/hs:h-[min(100%,calc(var(--hs-card)_*_1.35))]",\r
  card: "box-border flex flex-col h-full overflow-hidden border border-solid border-[color:var(--hs-line)] rounded-md bg-[color:var(--hs-card-bg)] text-[color:var(--hs-card-fg)] no-underline forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]",\r
  link: "group/card focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--hs-focus)]",\r
  media: "relative flex-[1_1_auto] min-h-0 aspect-[4/3] overflow-hidden bg-[color:var(--hs-ph-b)] motion-safe:@min-[768px]/hs:aspect-auto motion-safe:@min-[768px]/hs:min-h-[40%]",\r
  shift: "absolute inset-0 motion-safe:@min-[768px]/hs:[inset:0_-8%] motion-safe:@min-[768px]/hs:[transform:translate3d(clamp(-6%,calc((var(--hs-p,0)_-_var(--hs-at,0))_*_-9%),6%),0,0)]",\r
  img: "block w-full h-full object-cover [transition:transform_.7s_cubic-bezier(0.2,0.7,0.2,1)] group-hover/card:[transform:scale(1.05)] group-focus-visible/card:[transform:scale(1.05)] motion-reduce:[transition:none]",\r
  ph: "relative block w-full h-full [transition:transform_.7s_cubic-bezier(0.2,0.7,0.2,1)] [background:radial-gradient(120%_90%_at_20%_0%,color-mix(in_oklab,var(--hs-accent)_24%,transparent),transparent_60%),linear-gradient(calc(150deg_+_var(--i,0)_*_41deg),var(--hs-ph-a),var(--hs-ph-b)_78%)] group-data-[decoration=none]/hs:[background:var(--hs-ph-b)] group-hover/card:[transform:scale(1.05)] group-focus-visible/card:[transform:scale(1.05)] motion-reduce:[transition:none] forced-colors:[background:Canvas]",\r
  num: "absolute bottom-3 left-[18px] text-[color:var(--hs-card-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(56px,7cqi,96px)] font-medium [font-variant-numeric:tabular-nums] tracking-[-0.05em] leading-none forced-colors:text-[CanvasText]",\r
  cap: "relative grid gap-1.5 pt-4 pr-[52px] pb-[18px] pl-[18px] border-t border-solid border-[color:var(--hs-line)] forced-colors:border-t-[CanvasText]",\r
  meta: "text-[color:var(--hs-muted)] text-[12px] [font-variant-numeric:tabular-nums] tracking-[0.12em] leading-[1.5] uppercase [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  name: "m-0 text-[color:var(--hs-card-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(19px,2cqi,24px)] font-[560] tracking-[-0.015em] leading-[1.2] [overflow-wrap:anywhere] forced-colors:text-[CanvasText]",\r
  go: "absolute top-4 right-4 text-[color:var(--hs-strong)] [transition:transform_.25s_ease] group-hover/card:[transform:translate(2px,-2px)] group-focus-visible/card:[transform:translate(2px,-2px)] motion-reduce:[transition:none] forced-colors:text-[LinkText]",\r
  empty: "m-0 [padding:0_var(--hs-pad)_clamp(48px,7cqi,96px)] text-[color:var(--hs-muted)] text-[15px] leading-[1.6] forced-colors:text-[CanvasText]",\r
};\r
\r
const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));\r
\r
function findScroller(el: HTMLElement): HTMLElement | null {\r
  let node = el.parentElement;\r
  while (node && node !== document.body && node !== document.documentElement) {\r
    const oy = getComputedStyle(node).overflowY;\r
    // overflow-x: hidden alone also computes overflow-y to auto: only count boxes that really scroll.\r
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) return node;\r
    node = node.parentElement;\r
  }\r
  return null;\r
}\r
\r
export default function HorizontalShowcase({\r
  eyebrow = 'Selected work (sample)',\r
  title = 'Projects we are proud to put our name on.',\r
  text = 'Keep scrolling: the reel slides sideways while the page scrolls down. Every card opens its case study.',\r
  projects = SAMPLE_PROJECTS,\r
  allLabel = 'All projects',\r
  allHref = '#',\r
  scrollHint = 'Scroll',\r
  emptyText = 'No projects yet.',\r
  height,\r
  scrollContainer,\r
  theme = 'dark',\r
  accent = '#EAD2A4',\r
  decoration = 'default',\r
  className = '',\r
}: HorizontalShowcaseProps) {\r
  const uid = useId();\r
  const rootRef = useRef<HTMLElement>(null);\r
  const trackRef = useRef<HTMLDivElement>(null);\r
  const pinRef = useRef<HTMLDivElement>(null);\r
  const reelRef = useRef<HTMLUListElement>(null);\r
  const countRef = useRef<HTMLSpanElement>(null);\r
  const n = projects.length;\r
\r
  // Scroll progress -> one CSS variable, written at most once per frame.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const track = trackRef.current;\r
    const pin = pinRef.current;\r
    const reel = reelRef.current;\r
    if (!root || !track || !pin || !reel) return;\r
    const box = scrollContainer?.current ?? findScroller(root);\r
    const target: HTMLElement | Window = box ?? window;\r
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    let reelMode = false;\r
    let run = 0;\r
    let raf = 0;\r
    let onScreen = true;\r
    let shownIndex = -1;\r
\r
    const viewTop = () => (box ? box.getBoundingClientRect().top : 0);\r
    const update = () => {\r
      raf = 0;\r
      let p = 0;\r
      if (reelMode && run > 0) {\r
        const top = track.getBoundingClientRect().top - viewTop();\r
        p = Math.min(1, Math.max(0, -top / run));\r
      }\r
      root.style.setProperty('--hs-p', p.toFixed(4));\r
      const i = n > 1 ? Math.round(p * (n - 1)) : 0;\r
      if (i !== shownIndex && countRef.current) {\r
        shownIndex = i;\r
        countRef.current.textContent = pad2(i + 1) + ' / ' + pad2(n);\r
      }\r
    };\r
    const queue = () => {\r
      if (!raf && onScreen) raf = requestAnimationFrame(update);\r
    };\r
    const measure = () => {\r
      if (box) root.style.setProperty('--hs-vh-js', box.clientHeight + 'px');\r
      // The layout is decided in CSS (container width, reduced motion); read it back.\r
      reelMode = getComputedStyle(pin).position === 'sticky';\r
      if (reelMode) {\r
        run = Math.max(0, Math.round(reel.scrollWidth - pin.clientWidth));\r
        track.style.setProperty('--hs-run', run + 'px');\r
      } else {\r
        run = 0;\r
        track.style.removeProperty('--hs-run');\r
      }\r
      root.setAttribute('data-mode', reelMode ? 'reel' : 'stack');\r
      update();\r
    };\r
\r
    // Tab onto a card that is off to the side: scroll the page to where the reel shows it.\r
    const onFocus = (e: FocusEvent) => {\r
      if (!reelMode || run <= 0 || !(e.target instanceof Element)) return;\r
      const li = e.target.closest('li');\r
      if (!li || li.parentElement !== reel) return;\r
      pin.scrollLeft = 0;\r
      // Already fully in view (inside the pinned view and the viewport): leave the page where it is.\r
      const r = li.getBoundingClientRect();\r
      const v = pin.getBoundingClientRect();\r
      const vt = viewTop();\r
      const vh = box ? box.clientHeight : window.innerHeight;\r
      if (r.left >= v.left - 1 && r.right <= v.right + 1 && r.top >= vt - 1 && r.bottom <= vt + vh + 1) return;\r
      const top = track.getBoundingClientRect().top - vt;\r
      const want = Math.min(1, Math.max(0, (li.offsetLeft + li.offsetWidth / 2 - pin.clientWidth / 2) / run));\r
      const current = box ? box.scrollTop : window.scrollY;\r
      const y = current + top + want * run;\r
      if (box) box.scrollTo({ top: y, behavior: 'instant' });\r
      else window.scrollTo({ top: y, behavior: 'instant' });\r
      update();\r
    };\r
\r
    const ro = new ResizeObserver(measure);\r
    ro.observe(root);\r
    ro.observe(reel);\r
    if (box) ro.observe(box);\r
    const io = new IntersectionObserver((entries) => {\r
      const e = entries[entries.length - 1];\r
      onScreen = !!e && e.isIntersecting;\r
      if (onScreen) queue();\r
    });\r
    io.observe(track);\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', measure);\r
    motion.addEventListener('change', measure);\r
    root.addEventListener('focusin', onFocus);\r
    // Until now the pinned view could be scrolled sideways by hand (works without JS); from here the page scroll drives it.\r
    pin.setAttribute('data-ready', '');\r
    pin.scrollLeft = 0;\r
    measure();\r
\r
    return () => {\r
      if (raf) cancelAnimationFrame(raf);\r
      raf = 0;\r
      ro.disconnect();\r
      io.disconnect();\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', measure);\r
      motion.removeEventListener('change', measure);\r
      root.removeEventListener('focusin', onFocus);\r
      root.removeAttribute('data-mode');\r
      pin.removeAttribute('data-ready');\r
      root.style.removeProperty('--hs-p');\r
      root.style.removeProperty('--hs-vh-js');\r
      track.style.removeProperty('--hs-run');\r
    };\r
  }, [scrollContainer, n]);\r
\r
  const titleId = uid + '-title';\r
  const vars = { '--hs-accent-prop': accent, '--hs-n': n, '--hs-vh-prop': height } as CSSProperties;\r
\r
  const head = (\r
    <header className={C.head}>\r
      <div className={C.intro}>\r
        {eyebrow ? <p className={C.eyebrow}>{eyebrow}</p> : null}\r
        <h2 id={titleId} className={C.title}>\r
          {title}\r
        </h2>\r
      </div>\r
      <div className={C.aside}>\r
        {text ? <p className={C.text}>{text}</p> : null}\r
        {allLabel ? (\r
          <a className={C.all} href={allHref}>\r
            <span>{allLabel}</span>\r
            <svg className={C.arrow} viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
              <path d="M4 10h12M11 5l5 5-5 5" />\r
            </svg>\r
          </a>\r
        ) : null}\r
        {n > 1 ? (\r
          <div className={C.progress} aria-hidden="true">\r
            <span ref={countRef} className={C.count}>\r
              {'01 / ' + pad2(n)}\r
            </span>\r
            <span className={C.bar}>\r
              <span className={C.fill} />\r
            </span>\r
            <span className={C.cue}>{scrollHint}</span>\r
          </div>\r
        ) : null}\r
      </div>\r
    </header>\r
  );\r
\r
  return (\r
    <section ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      {n === 0 ? (\r
        <div className={C.static}>\r
          {head}\r
          <p className={C.empty}>{emptyText}</p>\r
        </div>\r
      ) : (\r
        <div ref={trackRef} className={C.track}>\r
          <div ref={pinRef} className={C.pin}>\r
            {head}\r
            <ul ref={reelRef} className={C.reel}>\r
              {projects.map((p, i) => {\r
                const meta = [p.tag, p.year].filter((x) => x !== undefined && x !== '').join(' · ');\r
                const body = (\r
                  <>\r
                    <div className={C.media}>\r
                      <div className={C.shift}>\r
                        {p.image ? (\r
                          <img className={C.img} src={p.image} alt={p.imageAlt ?? ''} loading="lazy" decoding="async" />\r
                        ) : (\r
                          <span className={C.ph} aria-hidden="true">\r
                            <span className={C.num}>{pad2(i + 1)}</span>\r
                          </span>\r
                        )}\r
                      </div>\r
                    </div>\r
                    <div className={C.cap}>\r
                      {meta ? <span className={C.meta}>{meta}</span> : null}\r
                      <h3 className={C.name}>{p.title}</h3>\r
                      {p.href ? (\r
                        <svg className={C.go} viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
                          <path d="M6 14 14 6M7 6h7v7" />\r
                        </svg>\r
                      ) : null}\r
                    </div>\r
                  </>\r
                );\r
                const itemVars = { '--i': i, '--hs-at': n > 1 ? i / (n - 1) : 0 } as CSSProperties;\r
                return (\r
                  <li key={i} className={C.item} style={itemVars}>\r
                    {p.href ? (\r
                      <a className={C.card + ' ' + C.link} href={p.href}>\r
                        {body}\r
                      </a>\r
                    ) : (\r
                      <div className={C.card}>{body}</div>\r
                    )}\r
                  </li>\r
                );\r
              })}\r
            </ul>\r
          </div>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};