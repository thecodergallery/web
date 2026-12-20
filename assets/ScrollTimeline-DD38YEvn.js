var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';\r
\r
const STYLES = \`[data-scroll-timeline]{--st-bg:var(--cg-bg, #14151f);--st-fg:var(--cg-fg, #f9f8ff);--st-muted:var(--cg-muted, rgba(236,232,223,.62));--st-line:var(--cg-border, rgba(236,232,223,.14));--st-card:var(--cg-card, #1a1a17)}\r
[data-scroll-timeline][data-theme=light]{--st-bg:var(--cg-bg, #f4f1ea);--st-fg:var(--cg-fg, #121210);--st-muted:var(--cg-muted, rgba(18,18,16,.62));--st-line:var(--cg-border, rgba(18,18,16,.12));--st-card:var(--cg-card, #fbfaf6)}\r
[data-st-list]{--st-x:11px;--st-p:0}\r
[data-st-fill]{transform:scaleY(var(--st-p));transform-origin:top}\r
[data-st-entry]{padding-left:calc(var(--st-x) + 28px)}\r
[data-st-dot]{transition:background-color .35s,border-color .35s,transform .35s cubic-bezier(.3,.7,.4,1.5)}\r
[data-st-entry][data-on] [data-st-dot]{border-color:var(--st-accent);background:var(--st-accent);transform:scale(1.2)}\r
[data-st-card]{opacity:1;transform:translateY(10px);transition:opacity .5s,transform .6s cubic-bezier(.3,.7,.2,1),border-color .4s}\r
[data-st-entry][data-on] [data-st-card]{opacity:1;transform:none}\r
[data-st-entry]:last-child[data-on] [data-st-card]{border-color:var(--st-accent)}\r
[data-st-entry][data-on] [data-st-date]{color:var(--cg-accent-text,color-mix(in srgb,var(--st-fg) 68%,var(--st-accent)))}\r
@container (min-width:760px){[data-st-list]{--st-x:50%}[data-st-entry]{width:50%;padding:0 44px 0 0}[data-st-entry][data-side=right]{margin-left:50%;padding:0 0 0 44px}[data-st-dot]{left:100%}[data-st-entry][data-side=right] [data-st-dot]{left:0}[data-st-entry][data-side=left] [data-st-card]{text-align:right}}\r
@media (prefers-reduced-motion:reduce){[data-st-card],[data-st-dot]{transition:none}}\`;\r
\r
export type TimelineEntry = { date: string; title: string; text?: string };\r
\r
/**\r
 * ScrollTimeline — a roadmap, changelog or "how it works" section. A line\r
 * draws itself down the page as you scroll and lights up each step as it\r
 * reaches it. Steps sit on both sides of the line on wide screens and on\r
 * one side on phones (it sizes itself to its own width). Dark or light\r
 * theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
    <section\r
      data-scroll-timeline=""\r
      className={\`bg-[var(--st-bg)] text-[color:var(--st-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--st-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="mx-auto max-w-[1080px] px-[clamp(20px,5cqi,56px)] py-[clamp(64px,9cqi,120px)]">\r
        <header className="mx-auto flex max-w-[680px] flex-col items-center text-center">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--st-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-[18px] text-[clamp(2rem,5cqi,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">{title}</h2>\r
          {text && <p className="mt-4 text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--st-muted)]">{text}</p>}\r
        </header>\r
        <ol ref={listRef} data-st-list className="relative m-0 mt-[clamp(48px,7cqi,88px)] grid list-none gap-[clamp(28px,4cqi,44px)] p-0">\r
          <li style={{visibility:showProgress?"visible":"hidden"}} className="absolute bottom-0 left-[var(--st-x)] top-0 -ml-px w-0.5 rounded-sm bg-[var(--st-line)]" aria-hidden="true">\r
            <i data-st-fill className="absolute inset-0 rounded-sm bg-[var(--st-accent)]" />\r
          </li>\r
          {entries.map((e, i) => (\r
            <li key={i} data-st-entry className="relative" data-on={i < lit || undefined} data-side={i % 2 ? 'right' : 'left'}>\r
              <span\r
                data-st-dot\r
                className="absolute left-[var(--st-x)] top-[26px] -ml-[7px] -mt-[7px] h-3.5 w-3.5 rounded-full border-2 border-[color:var(--st-line)] bg-[var(--st-bg)]"\r
                aria-hidden="true"\r
              />\r
              <div data-st-card className="rounded-[20px] border border-[color:var(--st-line)] bg-[var(--st-card)] px-6 pb-[22px] pt-5">\r
                {showDates && (<time style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-st-date className="font-mono text-xs uppercase tracking-[0.08em] text-[color:var(--st-muted)]">\r
                  {e.date}\r
                </time>)}\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-2 text-xl font-semibold tracking-[-0.015em]">{e.title}</h3>\r
                {showDetails && e.text && <p className="mt-2 text-[15px] leading-[1.55] text-[color:var(--st-muted)]">{e.text}</p>}\r
              </div>\r
            </li>\r
          ))}\r
        </ol>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};