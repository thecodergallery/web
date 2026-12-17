var e=`import { useEffect, useId, useRef, type CSSProperties, type RefObject } from 'react';\r
import './HorizontalShowcase.css';\r
\r
/**\r
 * HorizontalShowcase — a section where scrolling down the page slides a reel\r
 * of project cards sideways. The section pins while its reel travels, so the\r
 * page scroll itself drives it: no wheel hijacking, and keyboard scrolling\r
 * and Tab both work. On narrow containers (under 768px) and with reduced\r
 * motion it is a plain stacked list. Zero dependencies.\r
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
    <header className="cg-hs__head">\r
      <div className="cg-hs__intro">\r
        {eyebrow ? <p className="cg-hs__eyebrow">{eyebrow}</p> : null}\r
        <h2 id={titleId} className="cg-hs__title">\r
          {title}\r
        </h2>\r
      </div>\r
      <div className="cg-hs__aside">\r
        {text ? <p className="cg-hs__text">{text}</p> : null}\r
        {allLabel ? (\r
          <a className="cg-hs__all" href={allHref}>\r
            <span>{allLabel}</span>\r
            <svg className="cg-hs__arrow" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
              <path d="M4 10h12M11 5l5 5-5 5" />\r
            </svg>\r
          </a>\r
        ) : null}\r
        {n > 1 ? (\r
          <div className="cg-hs__progress" aria-hidden="true">\r
            <span ref={countRef} className="cg-hs__count">\r
              {'01 / ' + pad2(n)}\r
            </span>\r
            <span className="cg-hs__bar">\r
              <span className="cg-hs__fill" />\r
            </span>\r
            <span className="cg-hs__cue">{scrollHint}</span>\r
          </div>\r
        ) : null}\r
      </div>\r
    </header>\r
  );\r
\r
  return (\r
    <section ref={rootRef} className={'cg-hs ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      {n === 0 ? (\r
        <div className="cg-hs__static">\r
          {head}\r
          <p className="cg-hs__empty">{emptyText}</p>\r
        </div>\r
      ) : (\r
        <div ref={trackRef} className="cg-hs__track">\r
          <div ref={pinRef} className="cg-hs__pin">\r
            {head}\r
            <ul ref={reelRef} className="cg-hs__reel">\r
              {projects.map((p, i) => {\r
                const meta = [p.tag, p.year].filter((x) => x !== undefined && x !== '').join(' · ');\r
                const body = (\r
                  <>\r
                    <div className="cg-hs__media">\r
                      <div className="cg-hs__shift">\r
                        {p.image ? (\r
                          <img className="cg-hs__img" src={p.image} alt={p.imageAlt ?? ''} loading="lazy" decoding="async" />\r
                        ) : (\r
                          <span className="cg-hs__ph" aria-hidden="true">\r
                            <span className="cg-hs__num">{pad2(i + 1)}</span>\r
                          </span>\r
                        )}\r
                      </div>\r
                    </div>\r
                    <div className="cg-hs__cap">\r
                      {meta ? <span className="cg-hs__meta">{meta}</span> : null}\r
                      <h3 className="cg-hs__name">{p.title}</h3>\r
                      {p.href ? (\r
                        <svg className="cg-hs__go" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
                          <path d="M6 14 14 6M7 6h7v7" />\r
                        </svg>\r
                      ) : null}\r
                    </div>\r
                  </>\r
                );\r
                const itemVars = { '--i': i, '--hs-at': n > 1 ? i / (n - 1) : 0 } as CSSProperties;\r
                return (\r
                  <li key={i} className="cg-hs__item" style={itemVars}>\r
                    {p.href ? (\r
                      <a className="cg-hs__card" href={p.href}>\r
                        {body}\r
                      </a>\r
                    ) : (\r
                      <div className="cg-hs__card">{body}</div>\r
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