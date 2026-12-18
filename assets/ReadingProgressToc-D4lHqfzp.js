var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';\r
import './ReadingProgressToc.css';\r
\r
export interface TocSection {\r
  /** Stable key for the section's anchor (#…-key). Made from the heading when left out. */\r
  key?: string;\r
  /** Section heading (h3). */\r
  heading: string;\r
  /** Shorter label for the table of contents. Defaults to the heading. */\r
  label?: string;\r
  /** Body text, one string per paragraph. */\r
  paragraphs?: string[];\r
  /** Any extra content after the paragraphs. */\r
  content?: ReactNode;\r
}\r
\r
/**\r
 * ReadingProgressToc — an article layout with a sticky table of contents.\r
 * The section in view is highlighted (IntersectionObserver scrollspy), sections\r
 * already passed are ticked off, and an ochre ring or bar shows how far you\r
 * have read. Links are real anchors. On narrow containers the contents fold\r
 * into a disclosure button that stays at the top. Zero dependencies.\r
 */\r
export interface ReadingProgressTocProps {\r
  /** Small line above the title. */\r
  eyebrow?: string;\r
  /** Article title (h2). Also names the article and the contents. */\r
  title?: string;\r
  /** Lead paragraph under the title. */\r
  intro?: string;\r
  /** The sections. The built-in ones are sample text. */\r
  sections?: TocSection[];\r
  /** Heading of the table of contents. */\r
  tocTitle?: string;\r
  /** How reading progress is shown next to the contents on wide layouts. */\r
  progress?: 'ring' | 'bar';\r
  /** Gap in px between the top of the screen (or scrolling box) and the sticky contents. */\r
  stickyTop?: number;\r
  /** Shown when there are no sections. */\r
  emptyText?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
const SAMPLE_SECTIONS: TocSection[] = [\r
  {\r
    heading: 'Why long pages still matter',\r
    label: 'Why long pages matter',\r
    paragraphs: [\r
      'Sample text. Some ideas need room. A pricing change, a research summary or a guide to a tricky setup rarely fits on a card, and squeezing it into one usually hides the part people came for.',\r
      'A long page is not a problem in itself. The problem is getting lost in it: not knowing how much is left, where the part you need starts, or how to get back to it later.',\r
    ],\r
  },\r
  {\r
    heading: 'Give readers a map before the journey',\r
    label: 'A map before the journey',\r
    paragraphs: [\r
      'Sample text. A table of contents works like the map at a trailhead. Before anyone commits, it shows the shape of the route, how many stops there are and which ones can be skipped.',\r
      'Keep the labels short and concrete. A reader scanning the list should be able to guess what each section answers without opening it.',\r
      'Number the stops. Numbers make it easy to say "see part four" in a message and they quietly tell people how far along they are.',\r
    ],\r
  },\r
  {\r
    heading: 'Show where they are, not just where they could go',\r
    label: 'Show where they are',\r
    paragraphs: [\r
      'Sample text. A map with a "you are here" marker is far more useful than one without. Highlighting the section in view turns the contents from a list of links into a sense of place.',\r
      'The marker should move calmly. Jumping back and forth between two headings while someone reads the last lines of a section feels nervous, so the active section changes only once a heading reaches the upper part of the view.',\r
    ],\r
  },\r
  {\r
    heading: 'Progress is a promise about effort',\r
    label: 'Progress and effort',\r
    paragraphs: [\r
      'Sample text. A small ring that fills as you read answers the question every reader asks at some point: is it worth finishing? Seeing that most of the way is behind you is a gentle push to keep going.',\r
      'Measure progress through the article only, not the whole page. Footers, comments and related links are not part of the reading.',\r
    ],\r
  },\r
  {\r
    heading: 'Small screens need a folded map',\r
    label: 'Folded maps on small screens',\r
    paragraphs: [\r
      'Sample text. On a phone there is no room for a column beside the text. The contents fold into a single bar that stays at the top, showing the current section and a thin progress line.',\r
      'Opening it shows the full list. Choosing a section closes it again, so the text is never hidden for longer than it takes to pick a destination.',\r
    ],\r
  },\r
  {\r
    heading: 'Links that behave like links',\r
    label: 'Links that behave like links',\r
    paragraphs: [\r
      'Sample text. Every entry is an ordinary link to an anchor on the page. It can be opened, copied and shared, the browser remembers it in its history, and it works before any script has loaded.',\r
      'That is the quiet test for any reading aid: take the clever parts away and the page should still make sense.',\r
    ],\r
  },\r
];\r
\r
const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));\r
\r
function slug(s: string): string {\r
  return s\r
    .toLowerCase()\r
    .normalize('NFKD')\r
    .replace(/[\\u0300-\\u036f]/g, '')\r
    .replace(/[^a-z0-9]+/g, '-')\r
    .replace(/^-+|-+$/g, '')\r
    .slice(0, 48)\r
    .replace(/-+$/, '');\r
}\r
\r
/** Unique, URL-friendly keys for the sections, in order. */\r
function sectionKeys(sections: TocSection[]): string[] {\r
  const used = new Set<string>();\r
  return sections.map((s, i) => {\r
    const base = slug(s.key ?? s.heading) || 'section-' + (i + 1);\r
    let key = base;\r
    for (let n = 2; used.has(key); n++) key = base + '-' + n;\r
    used.add(key);\r
    return key;\r
  });\r
}\r
\r
function findScroller(el: HTMLElement): HTMLElement | null {\r
  let node = el.parentElement;\r
  while (node && node !== document.body && node !== document.documentElement) {\r
    const oy = getComputedStyle(node).overflowY;\r
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) return node;\r
    node = node.parentElement;\r
  }\r
  return null;\r
}\r
\r
export default function ReadingProgressToc({\r
  eyebrow = 'Sample text',\r
  title = 'Designing pages people finish reading',\r
  intro = 'A short sample article to show the contents, the scrollspy and the progress ring. Replace it with your own sections.',\r
  sections = SAMPLE_SECTIONS,\r
  tocTitle = 'On this page',\r
  progress = 'ring',\r
  stickyTop = 16,\r
  emptyText = 'Nothing to read here yet.',\r
  theme = 'dark',\r
  accent = '#D6A33A',\r
  decoration = 'default',\r
  className = '',\r
}: ReadingProgressTocProps) {\r
  const uid = useId();\r
  const base = 'rpt' + uid.replace(/[^A-Za-z0-9_-]/g, '');\r
  const keys = useMemo(() => sectionKeys(sections), [sections]);\r
  const ids = keys.map((k) => base + '-' + k);\r
  const sig = ids.join('|');\r
  const n = sections.length;\r
  const [active, setActive] = useState(0);\r
  const [open, setOpen] = useState(false);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const articleRef = useRef<HTMLElement>(null);\r
  const listRef = useRef<HTMLOListElement>(null);\r
  const pctRef = useRef<HTMLSpanElement>(null);\r
  const toggleRef = useRef<HTMLButtonElement>(null);\r
  const activeRef = useRef(0);\r
  const current = Math.min(active, Math.max(0, n - 1));\r
\r
  // Scrollspy and reading progress. Nothing here runs per frame unless the page scrolls while\r
  // the article is on screen, and then it only reads the scroll offset and writes one CSS variable.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const article = articleRef.current;\r
    if (!root || !article) return;\r
    const box = findScroller(root);\r
    const target: HTMLElement | Window = box ?? window;\r
    const parts = Array.from(article.querySelectorAll<HTMLElement>('[data-rpt-section]'));\r
    let top = 0;\r
    let height = 1;\r
    let viewH = 1;\r
    let raf = 0;\r
    let listening = false;\r
    let lastP = -1;\r
\r
    const pos = () => (box ? box.scrollTop : window.scrollY);\r
    const pick = (i: number) => {\r
      if (i === activeRef.current) return;\r
      activeRef.current = i;\r
      setActive(i);\r
    };\r
    // Layout is read only here: on resize, when the article comes into view and when a section crosses the spy line.\r
    const measure = () => {\r
      const r = article.getBoundingClientRect();\r
      const offset = box ? box.getBoundingClientRect().top : 0;\r
      top = r.top - offset + pos();\r
      height = r.height;\r
      viewH = box ? box.clientHeight : window.innerHeight;\r
    };\r
    const write = () => {\r
      raf = 0;\r
      // 0 when the article top crosses 40% of the view, 1 when its end reaches the bottom of the view.\r
      const span = Math.max(1, height - viewH * 0.6);\r
      const p = Math.min(1, Math.max(0, (pos() + viewH * 0.4 - top) / span));\r
      if (Math.abs(p - lastP) < 0.0005) return;\r
      lastP = p;\r
      root.style.setProperty('--rpt-p', p.toFixed(4));\r
      if (pctRef.current) pctRef.current.textContent = Math.round(p * 100) + '%';\r
      if (p >= 0.999 && parts.length) pick(parts.length - 1);\r
    };\r
    const queue = () => {\r
      if (!raf) raf = requestAnimationFrame(write);\r
    };\r
    const listen = (on: boolean) => {\r
      if (on === listening) return;\r
      listening = on;\r
      if (on) target.addEventListener('scroll', queue, { passive: true });\r
      else target.removeEventListener('scroll', queue);\r
    };\r
    const refresh = () => {\r
      measure();\r
      lastP = -1;\r
      queue();\r
    };\r
\r
    const seen = new Map<Element, boolean>();\r
    const spy = new IntersectionObserver(\r
      (entries) => {\r
        for (const e of entries) seen.set(e.target, e.isIntersecting);\r
        measure();\r
        if (lastP >= 0.999 && parts.length) return pick(parts.length - 1);\r
        const i = parts.findIndex((s) => seen.get(s));\r
        if (i >= 0) pick(i);\r
      },\r
      { root: box, rootMargin: '-12% 0px -55% 0px', threshold: 0 },\r
    );\r
    const vis = new IntersectionObserver(\r
      (entries) => {\r
        const e = entries[entries.length - 1];\r
        const on = !!e && e.isIntersecting;\r
        listen(on);\r
        if (on) refresh();\r
      },\r
      { root: box },\r
    );\r
    for (const s of parts) spy.observe(s);\r
    vis.observe(article);\r
    const ro = new ResizeObserver(refresh);\r
    ro.observe(article);\r
    ro.observe(box ?? document.documentElement);\r
    window.addEventListener('resize', refresh);\r
    refresh();\r
\r
    return () => {\r
      if (raf) cancelAnimationFrame(raf);\r
      raf = 0;\r
      spy.disconnect();\r
      vis.disconnect();\r
      ro.disconnect();\r
      listen(false);\r
      window.removeEventListener('resize', refresh);\r
      root.style.removeProperty('--rpt-p');\r
    };\r
  }, [sig]);\r
\r
  // Keep the active entry visible when the contents list scrolls (many sections).\r
  useEffect(() => {\r
    const list = listRef.current;\r
    if (!list || list.scrollHeight <= list.clientHeight + 1) return;\r
    const item = list.children[current];\r
    if (!(item instanceof HTMLElement)) return;\r
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    let y = list.scrollTop;\r
    if (item.offsetTop < list.scrollTop + 8) y = item.offsetTop - 8;\r
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight - 8) y = item.offsetTop + item.offsetHeight - list.clientHeight + 8;\r
    if (y !== list.scrollTop) list.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });\r
  }, [current, open]);\r
\r
  const onNavKey = (e: KeyboardEvent<HTMLElement>) => {\r
    if (e.key === 'Escape' && open) {\r
      e.preventDefault();\r
      setOpen(false);\r
      toggleRef.current?.focus();\r
    }\r
  };\r
\r
  const titleId = base + '-title';\r
  const tocHeadId = base + '-toc';\r
  const listId = base + '-list';\r
  const vars = {\r
    '--rpt-accent-prop': accent,\r
    '--rpt-top-prop': stickyTop + 'px',\r
  } as CSSProperties;\r
  const now = sections[current];\r
\r
  return (\r
    <div ref={rootRef} className={'cg-rpt ' + className} data-theme={theme} data-decoration={decoration} data-progress={progress} style={vars}>\r
      {decoration !== 'none' && <div className="cg-rpt__deco" aria-hidden="true" />}\r
      <div className="cg-rpt__layout" data-empty={n === 0 || undefined}>\r
        {n > 0 && (\r
          <nav className="cg-rpt__toc" aria-labelledby={tocHeadId + ' ' + titleId} data-open={open || undefined} onKeyDown={onNavKey}>\r
            <button ref={toggleRef} type="button" className="cg-rpt__toggle" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((o) => !o)}>\r
              <span className="cg-rpt__toggle-text">\r
                <span className="cg-rpt__toggle-label">{tocTitle}</span>\r
                <span className="cg-rpt__toggle-now">{now ? now.label ?? now.heading : ''}</span>\r
              </span>\r
              <span className="cg-rpt__toggle-pos" aria-hidden="true">\r
                {current + 1}/{n}\r
              </span>\r
              <svg className="cg-rpt__chev" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
                <path d="m5 8 5 5 5-5" />\r
              </svg>\r
              <span className="cg-rpt__bar" aria-hidden="true">\r
                <span className="cg-rpt__fill" />\r
              </span>\r
            </button>\r
            <div id={listId} className="cg-rpt__panel">\r
              <div className="cg-rpt__head">\r
                <p id={tocHeadId} className="cg-rpt__toc-title">\r
                  {tocTitle}\r
                </p>\r
                <span className="cg-rpt__meter" aria-hidden="true">\r
                  {progress === 'ring' && (\r
                    <svg className="cg-rpt__ring" viewBox="0 0 44 44" width="44" height="44" focusable="false">\r
                      <circle className="cg-rpt__ring-track" cx="22" cy="22" r="18" />\r
                      <circle className="cg-rpt__ring-arc" cx="22" cy="22" r="18" pathLength={100} />\r
                    </svg>\r
                  )}\r
                  <span ref={pctRef} className="cg-rpt__pct">\r
                    0%\r
                  </span>\r
                </span>\r
              </div>\r
              {progress === 'bar' && (\r
                <span className="cg-rpt__bar cg-rpt__bar--wide" aria-hidden="true">\r
                  <span className="cg-rpt__fill" />\r
                </span>\r
              )}\r
              <ol ref={listRef} className="cg-rpt__list">\r
                {sections.map((s, i) => (\r
                  <li key={ids[i]} className="cg-rpt__item" data-state={i < current ? 'read' : i === current ? 'active' : undefined}>\r
                    <a\r
                      className="cg-rpt__link"\r
                      href={'#' + ids[i]}\r
                      aria-current={i === current ? 'location' : undefined}\r
                      onClick={() => {\r
                        setOpen(false);\r
                        activeRef.current = i;\r
                        setActive(i);\r
                      }}\r
                    >\r
                      <span className="cg-rpt__num" aria-hidden="true">\r
                        {pad2(i + 1)}\r
                      </span>\r
                      <span className="cg-rpt__label">{s.label ?? s.heading}</span>\r
                    </a>\r
                  </li>\r
                ))}\r
              </ol>\r
            </div>\r
          </nav>\r
        )}\r
        <article ref={articleRef} className="cg-rpt__article" aria-labelledby={titleId}>\r
          <header className="cg-rpt__header">\r
            {eyebrow ? <p className="cg-rpt__eyebrow">{eyebrow}</p> : null}\r
            <h2 id={titleId} className="cg-rpt__title">\r
              {title}\r
            </h2>\r
            {intro ? <p className="cg-rpt__intro">{intro}</p> : null}\r
          </header>\r
          {n === 0 ? (\r
            <p className="cg-rpt__empty">{emptyText}</p>\r
          ) : (\r
            sections.map((s, i) => (\r
              <section key={ids[i]} id={ids[i]} className="cg-rpt__section" data-rpt-section="">\r
                <h3 className="cg-rpt__h">\r
                  <span className="cg-rpt__h-num" aria-hidden="true">\r
                    {pad2(i + 1)}\r
                  </span>\r
                  <span className="cg-rpt__h-text">{s.heading}</span>\r
                </h3>\r
                {s.paragraphs?.map((p, j) => (\r
                  <p key={j} className="cg-rpt__p">\r
                    {p}\r
                  </p>\r
                ))}\r
                {s.content}\r
              </section>\r
            ))\r
          )}\r
        </article>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};