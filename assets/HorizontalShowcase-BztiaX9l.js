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
  /** Image URL. Without it the card shows a layered illustration. */\r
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
  mode?: 'wide' | 'portrait';\r
  secondary?: string;\r
  split?: number;\r
  speed?: number;\r
  intensity?: number;\r
  response?: number;\r
  glow?: number;\r
  grain?: number;\r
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
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1)\r
      return node;\r
    node = node.parentElement;\r
  }\r
  return null;\r
}\r
\r
export default function HorizontalShowcase({\r
  eyebrow = 'Selected work (sample)',\r
  title = 'Selected work.',\r
  text = 'Scroll to explore the collection.',\r
  projects = SAMPLE_PROJECTS,\r
  allLabel = 'All projects',\r
  allHref = '#',\r
  scrollHint = 'Scroll',\r
  emptyText = 'No projects yet.',\r
  height,\r
  scrollContainer,\r
  theme = 'dark',\r
  accent = '#ff643c',\r
  decoration = 'default',\r
  mode = 'wide',\r
  secondary = '#23ccef',\r
  split = 9,\r
  speed = 1,\r
  intensity = 1,\r
  response = 1,\r
  glow = 0.6,\r
  grain = 0.25,\r
  className = '',\r
}: HorizontalShowcaseProps) {\r
  const uid = useId();\r
  const filterId = 'bend' + uid.replace(/[^a-z0-9]/gi, '');\r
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
    const map = root.querySelector('feImage');\r
    const bend = root.querySelector('feDisplacementMap');\r
    const offsets = root.querySelectorAll('feOffset');\r
    // A narrow red-channel parabola bends the middle more than the edges.\r
    const strip = document.createElement('canvas');\r
    strip.width = 1;\r
    strip.height = 128;\r
    const pen = strip.getContext('2d')!;\r
    for (let k = 0; k < 128; k++) {\r
      pen.fillStyle = 'rgb(' + Math.round(255 * (1 - (k / 64 - 1) ** 2)) + ',128,0)';\r
      pen.fillRect(0, k, 1, 1);\r
    }\r
    map?.setAttribute('href', strip.toDataURL());\r
    strip.width = 128;\r
    for (let j = 0; j < 16384; j++) {\r
      pen.fillStyle = Math.random() < 0.5 ? 'white' : 'black';\r
      pen.fillRect(j % 128, Math.floor(j / 128), 1, 1);\r
    }\r
    root.style.setProperty('--noise', 'url(' + strip.toDataURL() + ')');\r
    let last = performance.now(),\r
      prev = box?.scrollTop ?? window.scrollY,\r
      velocity = 0,\r
      impulse = 0,\r
      pointer = 0;\r
    const aim = (e: PointerEvent) => {\r
      pointer = (e.clientX / window.innerWidth - 0.5) * response * 0.52;\r
      queue();\r
    };\r
    const leave = () => {\r
      pointer = 0;\r
      queue();\r
    };\r
    root.addEventListener('pointermove', aim);\r
    root.addEventListener('pointerleave', leave);\r
    const viewTop = () => (box ? box.getBoundingClientRect().top : 0);\r
    const update = () => {\r
      raf = 0;\r
      let p = 0;\r
      if (reelMode && run > 0) {\r
        const top = track.getBoundingClientRect().top - viewTop();\r
        p = Math.min(1, Math.max(0, -top / run));\r
      }\r
\r
      const now = performance.now(),\r
        elapsed = Math.min(2, Math.max(0.25, (now - last) * 0.06));\r
      last = now;\r
      const scroll = box?.scrollTop ?? window.scrollY;\r
      const goal = motion.matches ? 0 : Math.tanh((scroll - prev) / (34 * elapsed) + pointer);\r
      const scrollChanged = prev !== scroll;\r
      prev = scroll;\r
      const step = Math.min(1.5, elapsed * speed);\r
      impulse = (impulse + (goal - velocity) * 0.14 * step) * Math.pow(0.55, step);\r
      velocity += impulse * step;\r
      if (motion.matches || Math.abs(goal - velocity) + Math.abs(impulse) < 0.001) {\r
        velocity = goal;\r
        impulse = 0;\r
      } else queue();\r
      if (scrollChanged && !motion.matches) queue();\r
      const strength = velocity * intensity;\r
      root.style.setProperty('--slant', -5 * strength + 'deg');\r
      root.style.setProperty('--zoom', String(1 + 0.08 * Math.abs(strength)));\r
      root.style.setProperty('--bend', Math.abs(strength) > 0.002 ? 'url(#' + filterId + ')' : 'none');\r
      bend?.setAttribute('scale', String(strength * 48));\r
      offsets.forEach((o, j) => o.setAttribute('dx', String((j ? 1 : -1) * strength * split)));\r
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
      queue();\r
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
      root.removeEventListener('pointermove', aim);\r
      root.removeEventListener('pointerleave', leave);\r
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
  }, [scrollContainer, n, intensity, speed, response, split, filterId, mode]);\r
\r
  const titleId = uid + '-title';\r
  const vars = {\r
    '--texture': grain,\r
    '--strength': glow,\r
    '--second': secondary,\r
    '--hs-accent-prop': accent,\r
    '--hs-n': n,\r
    '--hs-vh-prop': height,\r
  } as CSSProperties;\r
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
            <svg\r
              className="cg-hs__arrow"\r
              viewBox="0 0 20 20"\r
              width="18"\r
              height="18"\r
              fill="none"\r
              stroke="currentColor"\r
              strokeWidth="1.8"\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
              aria-hidden="true"\r
              focusable="false"\r
            >\r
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
    <section data-format={mode}\r
      ref={rootRef}\r
      className={'cg-hs ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>\r
        <defs>\r
          <filter id={filterId} colorInterpolationFilters="sRGB">\r
            <feImage preserveAspectRatio="none" result="map" />\r
            <feDisplacementMap\r
              in="SourceGraphic"\r
              in2="map"\r
              xChannelSelector="R"\r
              yChannelSelector="G"\r
              scale="0"\r
              result="curved"\r
            />\r
            <feColorMatrix in="curved" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />\r
            <feOffset result="red" />\r
            <feColorMatrix in="curved" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />\r
            <feOffset result="cyan" />\r
            <feBlend in="red" in2="cyan" mode="screen" />\r
          </filter>\r
        </defs>\r
      </svg>\r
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
                          <img\r
                            className="cg-hs__img"\r
                            src={p.image}\r
                            alt={p.imageAlt ?? ''}\r
                            loading="lazy"\r
                            decoding="async"\r
                          />\r
                        ) : (\r
                          <svg\r
                            viewBox="0 0 800 520"\r
                            preserveAspectRatio="xMidYMid slice"\r
                            className="cg-hs__img"\r
                            aria-hidden="true"\r
                          >\r
                            <defs>\r
                              <linearGradient id={filterId + 'foil' + i} x2="100%" y2="35%">\r
                                <stop stopColor="#100f12" />\r
                                <stop offset=".24" stopColor={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />\r
                                <stop offset=".49" stopColor="#fff1df" />\r
                                <stop offset=".59" stopColor={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />\r
                                <stop offset="1" stopColor="#121014" />\r
                              </linearGradient>\r
                            </defs>\r
                            <rect width="800" height="520" fill={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />\r
                            <g transform={'translate(400 260) rotate(' + (-32 + i * 29) + ')'}>\r
                              {Array.from({ length: 74 }, (_, k) => {\r
                                const t = k / 73,\r
                                  rad = 92 + 65 * Math.sin(t * 6.28 + i) + 40 * Math.cos(t * 9 + i);\r
                                return (\r
                                  <ellipse\r
                                    key={k}\r
                                    cx={Math.sin(t * 6.28 + i) * 62}\r
                                    cy={210 - t * 420}\r
                                    rx={Math.max(42, rad + 44)}\r
                                    ry={45 + i * 6}\r
                                    transform={'rotate(' + i * 35 * t + ')'}\r
                                    stroke="#161316"\r
                                    strokeWidth="2"\r
                                    fill={'url(#' + filterId + 'foil' + i + ')'}\r
                                  />\r
                                );\r
                              })}\r
                            </g>\r
                          </svg>\r
                        )}\r
                      </div>\r
                    </div>\r
                    <div className="cg-hs__cap">\r
                      {meta ? <span className="cg-hs__meta">{meta}</span> : null}\r
                      <h3 className="cg-hs__name">{p.title}</h3>\r
                      {p.href ? (\r
                        <svg\r
                          className="cg-hs__go"\r
                          viewBox="0 0 20 20"\r
                          width="20"\r
                          height="20"\r
                          fill="none"\r
                          stroke="currentColor"\r
                          strokeWidth="1.8"\r
                          strokeLinecap="round"\r
                          strokeLinejoin="round"\r
                          aria-hidden="true"\r
                          focusable="false"\r
                        >\r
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
\r
`;export{e as default};