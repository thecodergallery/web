var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';\r
\r
const STYLES = \`[data-how-it-works]{--hw-bg:var(--cg-bg, #121210);--hw-fg:var(--cg-fg, #ece8df);--hw-muted:var(--cg-muted, rgba(236,232,223,0.62));--hw-line:var(--cg-border, rgba(236,232,223,0.14));--hw-card:var(--cg-card, #1b1b18)}\r
[data-how-it-works][data-theme='light']{--hw-bg:var(--cg-bg, #f4f1ea);--hw-fg:var(--cg-fg, #121210);--hw-muted:var(--cg-muted, rgba(18,18,16,0.62));--hw-line:var(--cg-border, rgba(18,18,16,0.12));--hw-card:var(--cg-card, #ffffff)}\r
[data-hw-list]{--hw-p:0}\r
[data-hw-step][data-on] [data-hw-node]{border-color:var(--hw-accent);background:var(--hw-accent);color:var(--cg-ink, #121210);transform:scale(1.06)}\r
[data-hw-step][data-on] [data-hw-num]{opacity:0;transform:scale(0.6)}\r
[data-hw-step][data-on] [data-hw-check]{stroke-dashoffset:0}\r
[data-hw-step][data-on] [data-hw-card]{opacity:1;transform:none}\r
[data-hw-step]:hover [data-hw-card]{border-color:var(--hw-accent)}\r
[data-hw-button]:hover{transform:translateY(-2px)}\r
[data-hw-button]:focus-visible{outline:2px solid var(--hw-fg);outline-offset:3px}\r
@container (min-width:760px){[data-hw-list]{grid-template-columns:repeat(var(--hw-n),minmax(0,1fr));gap:20px}[data-hw-track]{top:23px;bottom:auto;left:24px;right:calc(100% / var(--hw-n) - 24px);width:auto;height:2px}[data-hw-fill]{transform:scaleX(var(--hw-p));transform-origin:left}[data-hw-step]{grid-template-columns:minmax(0,1fr);gap:24px}[data-hw-card]{height:100%;transition-delay:calc(var(--hw-i) * 60ms)}}\r
@media (prefers-reduced-motion:reduce){[data-hw-node],[data-hw-card],[data-hw-num],[data-hw-check]{transition:none}}\`;\r
\r
export interface Step {\r
  title: string;\r
  text?: string;\r
  /** Small label on the step, such as Day 1 or 15 min. */\r
  detail?: string;\r
  /** One of: chat, pen, code, rocket, check, calendar, search, heart. */\r
  icon?: string;\r
}\r
\r
/**\r
 * HowItWorksSteps — a "how it works" section. Numbered steps sit in a row,\r
 * joined by a line that draws itself as you scroll, and each step lights up\r
 * as the line reaches it. On phones the steps stack and the line runs down\r
 * the side (it sizes itself to its own width). Dark or light theme, flat\r
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface HowItWorksStepsProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The steps, in order: { title, text?, detail?, icon? }. */\r
  steps?: Step[];\r
  /** Button under the steps. Empty hides it. */\r
  buttonLabel?: string;\r
  buttonHref?: string;\r
  /** Optional scrolling element; the window by default. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the line, numbers and button. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const ICONS: Record<string, string> = {\r
  chat: 'M4 5h16v11H9l-5 4z M8 10h8 M8 13h5',\r
  pen: 'M4 20l4-1 11-11-3-3L5 16z M14 7l3 3',\r
  code: 'M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 5l-3 14',\r
  rocket: 'M12 3c4 2 6 6 5 11l-2 3H9l-2-3C6 9 8 5 12 3z M12 9.5v.01 M9 17l-3 4 M15 17l3 4',\r
  check: 'M5 12.5l4.5 4.5L19 7',\r
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',\r
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M16 16l4 4',\r
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',\r
};\r
\r
export default function HowItWorksSteps({\r
  eyebrow = 'How it works',\r
  title = 'From first call to launch in four steps.',\r
  text = 'No long contracts and no surprises. You always know what happens next and when.',\r
  steps = [\r
    { title: 'Tell us your goals', text: 'A 20 minute call about your business, your customers and what is not working today.', detail: 'Day 1', icon: 'chat' },\r
    { title: 'See the plan', text: 'A clear page plan and fixed price, so you can say yes with no guesswork.', detail: 'Day 3', icon: 'pen' },\r
    { title: 'We build it', text: 'Weekly previews you can click through. Ask for changes as we go.', detail: 'Weeks 1 to 3', icon: 'code' },\r
    { title: 'Go live', text: 'We launch, check every page on every screen and show you how to edit it.', detail: 'Week 4', icon: 'rocket' },\r
  ],\r
  buttonLabel = 'Book your first call',\r
  buttonHref = '#',\r
  scrollContainer,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: HowItWorksStepsProps) {\r
  const listRef = useRef<HTMLOListElement>(null);\r
  const [lit, setLit] = useState(0); // steps the line has reached\r
\r
  useEffect(() => {\r
    const list = listRef.current;\r
    if (!list) return;\r
    const scroller: HTMLElement | Window = scrollContainer?.current || window;\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    let raf = 0;\r
    const update = () => {\r
      raf = 0;\r
      const box = !(scroller instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : scroller.getBoundingClientRect();\r
      const r = list.getBoundingClientRect();\r
      // the line starts when the list's top passes 85% of the view and is full when it reaches 35%\r
      const start = box.top + box.height * 0.85;\r
      const end = box.top + box.height * 0.35;\r
      const p = still ? 1 : Math.min(1, Math.max(0, (start - r.top) / (start - end)));\r
      list.style.setProperty('--hw-p', p.toFixed(4));\r
      const n = steps.length;\r
      // node i sits at i / (n - 1) along the line\r
      setLit(p < 0.02 ? 0 : n < 2 ? n : Math.min(n, Math.floor(p * (n - 1) + 1.0001)));\r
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
  }, [scrollContainer, steps.length]);\r
\r
  return (\r
    <section\r
      data-how-it-works=""\r
      className={\`[container-type:inline-size] bg-[var(--hw-bg)] text-[color:var(--hw-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--hw-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-col items-start gap-[16px] max-w-[720px] mb-[clamp(40px,6cqi,72px)]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--hw-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[32em] m-0 text-[color:var(--hw-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
\r
        <ol ref={listRef} data-hw-list="" className="relative grid gap-[28px] m-0 p-0 list-none" style={{ '--hw-n': steps.length } as CSSProperties}>\r
          <li\r
            data-hw-track=""\r
            className="absolute top-[24px] bottom-[24px] left-[23px] w-[2px] rounded-[2px] bg-[var(--hw-line)] overflow-hidden"\r
            aria-hidden="true"\r
          >\r
            <span data-hw-fill="" className="absolute inset-0 bg-[var(--hw-accent)] [transform:scaleY(var(--hw-p))] [transform-origin:top]" />\r
          </li>\r
          {steps.map((s, i) => (\r
            <li\r
              key={i}\r
              data-hw-step=""\r
              className="relative grid grid-cols-[48px_minmax(0,1fr)] gap-[20px] items-start"\r
              data-on={i < lit || undefined}\r
              style={{ '--hw-i': i } as CSSProperties}\r
            >\r
              <div\r
                data-hw-node=""\r
                className="relative z-[1] grid place-items-center w-[48px] h-[48px] [border:1px_solid_var(--hw-line)] rounded-full bg-[var(--hw-bg)] text-[color:var(--hw-muted)] [transition:background_0.4s,border-color_0.4s,color_0.4s,transform_0.4s_cubic-bezier(0.3,1.6,0.5,1)]"\r
              >\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-hw-num="" className="font-mono [font-size:13px] font-semibold [transition:opacity_0.3s,transform_0.3s]">\r
                  {String(i + 1).padStart(2, '0')}\r
                </span>\r
                <svg\r
                  data-hw-check=""\r
                  className="absolute w-[22px] h-[22px] fill-none stroke-current [stroke-width:2.4] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:20] [stroke-dashoffset:20] [transition:stroke-dashoffset_0.45s_0.15s]"\r
                  viewBox="0 0 24 24"\r
                  aria-hidden="true"\r
                >\r
                  <path d="M6 12.5l4 4 8-9" />\r
                </svg>\r
              </div>\r
              <div\r
                data-hw-card=""\r
                className="flex flex-col gap-[10px] p-[22px] [border:1px_solid_var(--hw-line)] rounded-[22px] bg-[var(--hw-card)] opacity-[0.55] [transform:translateY(10px)] [transition:opacity_0.5s,transform_0.5s_cubic-bezier(0.2,0.8,0.2,1),border-color_0.5s]"\r
              >\r
                <div className="flex items-center justify-between gap-[12px] min-h-[28px]">\r
                  {s.icon && ICONS[s.icon] && (\r
                    <svg\r
                      className="w-[26px] h-[26px] fill-none [stroke:var(--hw-accent)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"\r
                      viewBox="0 0 24 24"\r
                      aria-hidden="true"\r
                    >\r
                      <path d={ICONS[s.icon]} />\r
                    </svg>\r
                  )}\r
                  {s.detail && (\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="p-[5px_10px] [border:1px_solid_var(--hw-line)] rounded-full text-[color:var(--hw-muted)] font-mono [font-size:11px] tracking-[0.08em] uppercase whitespace-nowrap">\r
                      {s.detail}\r
                    </span>\r
                  )}\r
                </div>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[4px_0_0] [font-size:20px] font-semibold leading-[1.2] tracking-[-0.02em]">{s.title}</h3>\r
                {s.text && <p className="m-0 text-[color:var(--hw-muted)] [font-size:15px] leading-[1.55]">{s.text}</p>}\r
              </div>\r
            </li>\r
          ))}\r
        </ol>\r
\r
        {buttonLabel && (\r
          <div className="flex justify-center mt-[clamp(36px,5cqi,56px)]">\r
            <a\r
              data-hw-button=""\r
              className="inline-flex items-center gap-[10px] p-[14px_24px] rounded-full bg-[var(--hw-accent)] text-[var(--cg-ink,#121210)] [font-size:15px] font-semibold no-underline [transition:transform_0.2s]"\r
              href={buttonHref}\r
            >\r
              {buttonLabel}\r
              <span aria-hidden="true">→</span>\r
            </a>\r
          </div>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};