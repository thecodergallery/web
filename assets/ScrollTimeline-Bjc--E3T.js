var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';\r
import './ScrollTimeline.css';\r
\r
export type TimelineEntry = { date: string, title: string, text?: string };\r
\r
/**\r
 * ScrollTimeline — a roadmap, changelog or "how it works" section. A line\r
 * draws itself down the page as you scroll and lights up each step as it\r
 * reaches it. Steps sit on both sides of the line on wide screens and on\r
 * one side on phones (it sizes itself to its own width). Dark or light\r
 * theme, flat colours. Zero dependencies.\r
 */\r
export interface ScrollTimelineProps {\r
  trigger?: number;\r
  showDates?: boolean;\r
  showDetails?: boolean;\r
  reverse?: boolean;\r
  showProgress?: boolean;\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The steps, top to bottom: { date, title, text }. */\r
  entries?: TimelineEntry[];\r
  /** Optional scrolling element; the window by default. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function ScrollTimeline({\r
  eyebrow = 'Roadmap',\r
  title = 'From first idea to a product people love.',\r
  text = 'Where we have been, and where we are going next.',\r
  entries = [\r
    { date: 'Jan 2026', title: 'The first sketch', text: 'Three of us, one spare room and a whiteboard full of arrows.' },\r
    { date: 'Apr 2026', title: 'Private beta', text: 'Forty teams tried it. They broke everything, and we fixed it.' },\r
    { date: 'Jul 2026', title: 'Public launch', text: 'Opened the doors. Ten thousand people signed up in the first week.' },\r
    { date: 'Oct 2026', title: 'Teams and roles', text: 'Shared workspaces, permissions and an audit log for bigger companies.' },\r
    { date: 'Next', title: 'Offline mode', text: 'Work on a plane, sync when you land. Coming early next year.' },\r
  ],\r
  scrollContainer,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#BFACFF',\r
  trigger = 60,\r
  showDates = true,\r
  showDetails = true,\r
  reverse = false,\r
  showProgress = true,\r
  className = '',\r
}: ScrollTimelineProps) {\r
  if (reverse) entries = [...entries].reverse();\r
  const listRef = useRef<HTMLOListElement>(null);\r
  const [lit, setLit] = useState(0); // steps the line has reached\r
\r
  useEffect(() => {\r
    const list = listRef.current;\r
    if (!list) return;\r
    const scroller: HTMLElement | Window = scrollContainer?.current || window;\r
    let raf = 0;\r
    const update = () => {\r
      raf = 0;\r
      const box = !(scroller instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : scroller.getBoundingClientRect();\r
      const r = list.getBoundingClientRect();\r
      // The trigger is a percentage of the scroll viewport.\r
      const tip = box.top + box.height * trigger / 100 - r.top;\r
      const p = Math.min(1, Math.max(0, tip / r.height));\r
      list.style.setProperty('--st-p', p.toFixed(4));\r
      const dots = list.querySelectorAll<HTMLElement>('[data-st-dot]');\r
      let n = 0;\r
      dots.forEach((d) => {\r
        const dr = d.getBoundingClientRect();\r
        if (dr.top + dr.height / 2 - r.top <= tip) n++;\r
      });\r
      setLit(n);\r
    };\r
    const onScroll = () => {\r
      if (!raf) raf = requestAnimationFrame(update);\r
    };\r
    update();\r
    scroller.addEventListener('scroll', onScroll, { passive: true });\r
    window.addEventListener('resize', onScroll);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      scroller.removeEventListener('scroll', onScroll);\r
      window.removeEventListener('resize', onScroll);\r
    };\r
  }, [scrollContainer, entries.length, trigger, reverse, showDates, showDetails, showProgress]);\r
\r
  return (\r
    <section className={\`scroll-timeline \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--st-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="scroll-timeline__inner">\r
        <header className="scroll-timeline__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="scroll-timeline__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="scroll-timeline__title">{title}</h2>\r
          {text && <p className="scroll-timeline__text">{text}</p>}\r
        </header>\r
        <ol ref={listRef} className="scroll-timeline__list">\r
          <li style={{visibility:showProgress?"visible":"hidden"}} className="scroll-timeline__rail" aria-hidden="true">\r
            <i />\r
          </li>\r
          {entries.map((e, i) => (\r
            <li key={i} className="scroll-timeline__entry" data-on={i < lit || undefined} data-side={i % 2 ? 'right' : 'left'}>\r
              <span className="scroll-timeline__dot" data-st-dot aria-hidden="true" />\r
              <div className="scroll-timeline__card">\r
                {showDates && (<time style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="scroll-timeline__date">{e.date}</time>)}\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="scroll-timeline__entry-title">{e.title}</h3>\r
                {showDetails && e.text && <p className="scroll-timeline__entry-text">{e.text}</p>}\r
              </div>\r
            </li>\r
          ))}\r
        </ol>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};