var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';\r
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
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/rpt @container relative box-border block w-full min-w-0 isolate rounded-[22px] bg-[color:var(--rpt-bg)] text-[color:var(--rpt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--rpt-accent:var(--cg-accent,var(--rpt-accent-prop,#d6a33a))] [--rpt-focus:var(--cg-focus,var(--rpt-strong))] [--rpt-top:var(--rpt-top-prop,16px)] [--rpt-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--rpt-bg:var(--cg-bg,#11100e)] data-[theme=dark]:[--rpt-fg:var(--cg-fg,#f3efe6)] data-[theme=dark]:[--rpt-body:color-mix(in_srgb,var(--rpt-fg)_84%,var(--rpt-bg))] data-[theme=dark]:[--rpt-muted:var(--cg-muted,#a39d90)] data-[theme=dark]:[--rpt-border:var(--cg-border,#2b2925)] data-[theme=dark]:[--rpt-card:var(--cg-card,#1a1916)] data-[theme=dark]:[--rpt-strong:var(--rpt-accent)] data-[theme=dark]:[--rpt-on-strong:var(--cg-ink,#14110a)] data-[theme=dark]:[--rpt-track:color-mix(in_srgb,var(--rpt-fg)_14%,var(--rpt-bg))] data-[theme=dark]:[--rpt-glow:color-mix(in_srgb,var(--rpt-accent)_22%,transparent)] data-[theme=dark]:[--rpt-shadow:0_24px_60px_-24px_rgb(0_0_0/0.7)] data-[theme=light]:[--rpt-bg:var(--cg-bg,#fbf8f1)] data-[theme=light]:[--rpt-fg:var(--cg-fg,#1d1a15)] data-[theme=light]:[--rpt-body:color-mix(in_srgb,var(--rpt-fg)_88%,var(--rpt-bg))] data-[theme=light]:[--rpt-muted:var(--cg-muted,#625b4f)] data-[theme=light]:[--rpt-border:var(--cg-border,#e4ddcf)] data-[theme=light]:[--rpt-card:var(--cg-card,#ffffff)] data-[theme=light]:[--rpt-strong:color-mix(in_srgb,var(--rpt-accent)_55%,var(--rpt-fg))] data-[theme=light]:[--rpt-on-strong:var(--cg-paper,#fffaf0)] data-[theme=light]:[--rpt-track:color-mix(in_srgb,var(--rpt-fg)_12%,var(--rpt-bg))] data-[theme=light]:[--rpt-glow:color-mix(in_srgb,var(--rpt-accent)_26%,transparent)] data-[theme=light]:[--rpt-shadow:0_24px_60px_-30px_rgb(60_40_10/0.35)]",\r
  deco: "absolute inset-0 -z-1 rounded-[inherit] overflow-hidden pointer-events-none forced-colors:hidden before:content-[''] before:absolute before:-top-[160px] before:-left-[120px] before:w-[520px] before:h-[420px] before:max-w-[120%] before:[background:radial-gradient(closest-side,var(--rpt-glow),transparent)] after:content-[''] after:absolute after:-right-[140px] after:-bottom-[160px] after:w-[420px] after:h-[360px] after:max-w-full after:[background:radial-gradient(closest-side,color-mix(in_srgb,var(--rpt-accent)_10%,transparent),transparent)]",\r
  layout: "box-border block p-[clamp(16px,4cqi,56px)] @min-[760px]:grid @min-[760px]:grid-cols-[minmax(190px,260px)_minmax(0,1fr)] @min-[760px]:gap-[clamp(32px,5cqi,72px)] @min-[760px]:data-[empty]:grid-cols-[minmax(0,1fr)]",\r
  toc: "group/toc sticky top-[var(--rpt-top)] z-[2] mt-0 mx-0 mb-7 @min-[760px]:self-start @min-[760px]:m-0",\r
  toggle: "relative box-border grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 w-full min-h-[60px] pt-2.5 pr-3.5 pb-[13px] pl-4 overflow-hidden border border-solid border-[color:color-mix(in_srgb,var(--rpt-fg)_22%,var(--rpt-card))] rounded-[14px] bg-[color:var(--rpt-card)] text-[color:var(--rpt-fg)] [box-shadow:var(--rpt-shadow)] [font:inherit] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--rpt-focus)] @min-[760px]:hidden forced-colors:border-[ButtonText]",\r
  toggleText: "grid gap-0.5 min-w-0",\r
  toggleLabel: "text-[color:var(--rpt-muted)] [font:600_11px/1.3_var(--rpt-mono)] tracking-[0.14em] uppercase",\r
  toggleNow: "overflow-hidden text-[15px] font-semibold leading-[1.3] text-ellipsis whitespace-nowrap",\r
  togglePos: "text-[color:var(--rpt-strong)] [font:600_13px/1_var(--rpt-mono)] tabular-nums",\r
  chev: "text-[color:var(--rpt-muted)] [transition:transform_.25s_ease] group-data-[open]/toc:[transform:rotate(180deg)] motion-reduce:[transition:none]",\r
  barToggle: "absolute left-0 right-0 bottom-0 block h-[3px] overflow-hidden bg-[color:var(--rpt-track)] forced-colors:bg-[GrayText]",\r
  barWide: "relative hidden h-[3px] mt-0 mx-0 mb-[18px] overflow-hidden rounded-[3px] bg-[color:var(--rpt-track)] @min-[760px]:block forced-colors:bg-[GrayText]",\r
  fill: "absolute inset-0 bg-[color:var(--rpt-strong)] [transform:scaleX(var(--rpt-p,0))] origin-[0_50%] forced-colors:bg-[Highlight]",\r
  panel: "[--rpt-panel:var(--rpt-card)] absolute top-full left-0 right-0 box-border hidden mt-2 pt-2 pr-2.5 pb-2 pl-1.5 border border-solid border-[color:var(--rpt-border)] rounded-[14px] bg-[color:var(--rpt-panel)] [box-shadow:var(--rpt-shadow)] group-data-[open]/toc:block forced-colors:border-[ButtonText] @min-[760px]:[--rpt-panel:var(--rpt-bg)] @min-[760px]:static @min-[760px]:block @min-[760px]:m-0 @min-[760px]:p-0 @min-[760px]:border-0 @min-[760px]:bg-transparent @min-[760px]:[box-shadow:none]",\r
  head: "hidden items-center justify-between gap-3 mt-0 mx-0 mb-3.5 @min-[760px]:flex",\r
  tocTitle: "m-0 text-[color:var(--rpt-muted)] [font:600_12px/1.3_var(--rpt-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere]",\r
  meter: "relative inline-grid flex-none place-items-center min-w-11 min-h-11",\r
  ring: "[grid-area:1/1] [transform:rotate(-90deg)]",\r
  ringTrack: "fill-none [stroke-width:3] stroke-[color:var(--rpt-track)] forced-colors:stroke-[GrayText]",\r
  ringArc: "fill-none [stroke-width:3] stroke-[color:var(--rpt-strong)] [stroke-linecap:round] [stroke-dasharray:100] [stroke-dashoffset:calc(100_-_var(--rpt-p,0)_*_100)] forced-colors:stroke-[Highlight]",\r
  pct: "[grid-area:1/1] text-[color:var(--rpt-fg)] [font:600_11px/1_var(--rpt-mono)] tabular-nums",\r
  list: "relative box-border grid max-h-[min(60svh,440px)] m-0 p-0 overflow-y-auto [contain:inline-size] list-none [scrollbar-width:thin] @min-[760px]:max-h-[max(180px,calc(100svh_-_var(--rpt-top)_*_2_-_96px))]",\r
  item: "group/item relative min-w-0 before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-[15px] before:w-0.5 before:bg-[color:var(--rpt-track)] before:[transition:background-color_.3s_ease] first:before:top-[18px] last:before:bottom-[calc(100%_-_26px)] data-[state=read]:before:bg-[color:var(--rpt-strong)] data-[state=active]:before:[background:linear-gradient(var(--rpt-strong)_50%,var(--rpt-track)_50%)] motion-reduce:before:[transition:none] forced-colors:before:bg-[GrayText] forced-colors:data-[state=read]:before:bg-[Highlight] forced-colors:data-[state=active]:before:[background:Highlight]",\r
  link: "group/link relative box-border grid grid-cols-[32px_minmax(0,1fr)] items-start gap-2.5 min-h-11 pt-[11px] pr-2.5 pb-[11px] pl-0 rounded-[10px] text-[color:var(--rpt-muted)] text-[14.5px] leading-[1.4] no-underline [transition:color_.2s_ease] hover:text-[color:var(--rpt-fg)] aria-[current=location]:text-[color:var(--rpt-fg)] aria-[current=location]:font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--rpt-focus)] motion-reduce:[transition:none] forced-colors:aria-[current=location]:[forced-color-adjust:none] forced-colors:aria-[current=location]:bg-[Highlight] forced-colors:aria-[current=location]:text-[HighlightText]",\r
  num: "justify-self-center min-w-[26px] py-[3px] px-0 rounded-md bg-[color:var(--rpt-panel)] text-[color:var(--rpt-muted)] [font:600_11px/1.2_var(--rpt-mono)] tabular-nums text-center [transition:background-color_.25s_ease,color_.25s_ease] group-data-[state=read]/item:text-[color:var(--rpt-strong)] group-aria-[current=location]/link:bg-[color:var(--rpt-strong)] group-aria-[current=location]/link:text-[color:var(--rpt-on-strong)] motion-reduce:[transition:none] forced-colors:group-aria-[current=location]/link:[forced-color-adjust:none] forced-colors:group-aria-[current=location]/link:bg-[HighlightText] forced-colors:group-aria-[current=location]/link:text-[Highlight]",\r
  label: "min-w-0 [overflow-wrap:anywhere]",\r
  article: "min-w-0 max-w-[70ch]",\r
  header: "pb-[clamp(8px,2cqi,16px)]",\r
  eyebrow: "mt-0 mx-0 mb-3.5 text-[color:var(--rpt-strong)] [font:600_12px/1.4_var(--rpt-mono)] tracking-[0.18em] uppercase [overflow-wrap:anywhere]",\r
  title: "m-0 text-[color:var(--rpt-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,5.4cqi,54px)] font-[560] tracking-[-0.03em] leading-[1.05] [text-wrap:balance] [overflow-wrap:anywhere]",\r
  intro: "mt-[18px] mx-0 mb-0 text-[color:var(--rpt-muted)] text-[length:clamp(16px,1.9cqi,19px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere]",\r
  section: "mt-[clamp(28px,4cqi,44px)] pt-[clamp(24px,3.4cqi,36px)] border-t border-solid border-[color:var(--rpt-border)] scroll-mt-[calc(var(--rpt-top)_+_84px)] @min-[760px]:scroll-mt-[calc(var(--rpt-top)_+_8px)]",\r
  h: "grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-3.5 mt-0 mx-0 mb-3.5 text-[color:var(--rpt-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(21px,2.8cqi,28px)] font-[560] tracking-[-0.015em] leading-[1.2]",\r
  hNum: "text-[color:var(--rpt-strong)] [font:600_13px/1_var(--rpt-mono)] tracking-[0.04em]",\r
  hText: "min-w-0 [overflow-wrap:anywhere] [text-wrap:balance]",\r
  p: "mt-0 mx-0 mb-[1em] text-[color:var(--rpt-body)] text-[17px] leading-[1.75] [text-wrap:pretty] [overflow-wrap:anywhere]",\r
  empty: "mt-7 mx-0 mb-0 p-5 border border-dashed border-[color:var(--rpt-border)] rounded-[14px] text-[color:var(--rpt-muted)] text-[15px] [overflow-wrap:anywhere]",\r
};\r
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
    <div ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-progress={progress} style={vars}>\r
      {decoration !== 'none' && <div className={C.deco} aria-hidden="true" />}\r
      <div className={C.layout} data-empty={n === 0 || undefined}>\r
        {n > 0 && (\r
          <nav className={C.toc} aria-labelledby={tocHeadId + ' ' + titleId} data-open={open || undefined} onKeyDown={onNavKey}>\r
            <button ref={toggleRef} type="button" className={C.toggle} aria-expanded={open} aria-controls={listId} onClick={() => setOpen((o) => !o)}>\r
              <span className={C.toggleText}>\r
                <span className={C.toggleLabel}>{tocTitle}</span>\r
                <span className={C.toggleNow}>{now ? now.label ?? now.heading : ''}</span>\r
              </span>\r
              <span className={C.togglePos} aria-hidden="true">\r
                {current + 1}/{n}\r
              </span>\r
              <svg className={C.chev} viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">\r
                <path d="m5 8 5 5 5-5" />\r
              </svg>\r
              <span className={C.barToggle} aria-hidden="true">\r
                <span className={C.fill} />\r
              </span>\r
            </button>\r
            <div id={listId} className={C.panel}>\r
              <div className={C.head}>\r
                <p id={tocHeadId} className={C.tocTitle}>\r
                  {tocTitle}\r
                </p>\r
                <span className={C.meter} aria-hidden="true">\r
                  {progress === 'ring' && (\r
                    <svg className={C.ring} viewBox="0 0 44 44" width="44" height="44" focusable="false">\r
                      <circle className={C.ringTrack} cx="22" cy="22" r="18" />\r
                      <circle className={C.ringArc} cx="22" cy="22" r="18" pathLength={100} />\r
                    </svg>\r
                  )}\r
                  <span ref={pctRef} className={C.pct}>\r
                    0%\r
                  </span>\r
                </span>\r
              </div>\r
              {progress === 'bar' && (\r
                <span className={C.barWide} aria-hidden="true">\r
                  <span className={C.fill} />\r
                </span>\r
              )}\r
              <ol ref={listRef} className={C.list}>\r
                {sections.map((s, i) => (\r
                  <li key={ids[i]} className={C.item} data-state={i < current ? 'read' : i === current ? 'active' : undefined}>\r
                    <a\r
                      className={C.link}\r
                      href={'#' + ids[i]}\r
                      aria-current={i === current ? 'location' : undefined}\r
                      onClick={() => {\r
                        setOpen(false);\r
                        activeRef.current = i;\r
                        setActive(i);\r
                      }}\r
                    >\r
                      <span className={C.num} aria-hidden="true">\r
                        {pad2(i + 1)}\r
                      </span>\r
                      <span className={C.label}>{s.label ?? s.heading}</span>\r
                    </a>\r
                  </li>\r
                ))}\r
              </ol>\r
            </div>\r
          </nav>\r
        )}\r
        <article ref={articleRef} className={C.article} aria-labelledby={titleId}>\r
          <header className={C.header}>\r
            {eyebrow ? <p className={C.eyebrow}>{eyebrow}</p> : null}\r
            <h2 id={titleId} className={C.title}>\r
              {title}\r
            </h2>\r
            {intro ? <p className={C.intro}>{intro}</p> : null}\r
          </header>\r
          {n === 0 ? (\r
            <p className={C.empty}>{emptyText}</p>\r
          ) : (\r
            sections.map((s, i) => (\r
              <section key={ids[i]} id={ids[i]} className={C.section} data-rpt-section="">\r
                <h3 className={C.h}>\r
                  <span className={C.hNum} aria-hidden="true">\r
                    {pad2(i + 1)}\r
                  </span>\r
                  <span className={C.hText}>{s.heading}</span>\r
                </h3>\r
                {s.paragraphs?.map((p, j) => (\r
                  <p key={j} className={C.p}>\r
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