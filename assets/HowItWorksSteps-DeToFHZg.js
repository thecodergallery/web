var e=`import { useEffect, useRef, useState } from 'react';\r
import './HowItWorksSteps.css';\r
\r
/**\r
 * HowItWorksSteps — a "how it works" section. Numbered steps sit in a row,\r
 * joined by a line that draws itself as you scroll, and each step lights up\r
 * as the line reaches it. On phones the steps stack and the line runs down\r
 * the side (it sizes itself to its own width). Dark or light theme, flat\r
 * colours. Zero dependencies.\r
 */\r
\r
const ICONS = {\r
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
    {\r
      title: 'Tell us your goals',\r
      text: 'A 20 minute call about your business, your customers and what is not working today.',\r
      detail: 'Day 1',\r
      icon: 'chat',\r
    },\r
    {\r
      title: 'See the plan',\r
      text: 'A clear page plan and fixed price, so you can say yes with no guesswork.',\r
      detail: 'Day 3',\r
      icon: 'pen',\r
    },\r
    {\r
      title: 'We build it',\r
      text: 'Weekly previews you can click through. Ask for changes as we go.',\r
      detail: 'Weeks 1 to 3',\r
      icon: 'code',\r
    },\r
    {\r
      title: 'Go live',\r
      text: 'We launch, check every page on every screen and show you how to edit it.',\r
      detail: 'Week 4',\r
      icon: 'rocket',\r
    },\r
  ],\r
  buttonLabel = 'Book your first call',\r
  buttonHref = '#',\r
  scrollContainer,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}) {\r
  const listRef = useRef(null);\r
  const [lit, setLit] = useState(0); // steps the line has reached\r
\r
  useEffect(() => {\r
    const list = listRef.current;\r
    if (!list) return;\r
    const scroller = scrollContainer?.current || window;\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
    let raf = 0;\r
    const update = () => {\r
      raf = 0;\r
      const box =\r
        !(scroller instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : scroller.getBoundingClientRect();\r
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
    <section className={\`how-it-works \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--hw-accent': \`var(--cg-accent, \${accent})\` }}>\r
      <div className="how-it-works__inner">\r
        <header className="how-it-works__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="how-it-works__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="how-it-works__title">{title}</h2>\r
          {text && <p className="how-it-works__text">{text}</p>}\r
        </header>\r
\r
        <ol ref={listRef} className="how-it-works__list" style={{ '--hw-n': steps.length }}>\r
          <li className="how-it-works__track" aria-hidden="true">\r
            <span className="how-it-works__fill" />\r
          </li>\r
          {steps.map((s, i) => (\r
            <li key={i} className="how-it-works__step" data-on={i < lit || undefined} style={{ '--hw-i': i }}>\r
              <div className="how-it-works__node">\r
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="how-it-works__num">{String(i + 1).padStart(2, '0')}</span>\r
                <svg className="how-it-works__check" viewBox="0 0 24 24" aria-hidden="true">\r
                  <path d="M6 12.5l4 4 8-9" />\r
                </svg>\r
              </div>\r
              <div className="how-it-works__card">\r
                <div className="how-it-works__card-top">\r
                  {s.icon && ICONS[s.icon] && (\r
                    <svg className="how-it-works__icon" viewBox="0 0 24 24" aria-hidden="true">\r
                      <path d={ICONS[s.icon]} />\r
                    </svg>\r
                  )}\r
                  {s.detail && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="how-it-works__detail">{s.detail}</span>}\r
                </div>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="how-it-works__step-title">{s.title}</h3>\r
                {s.text && <p className="how-it-works__step-text">{s.text}</p>}\r
              </div>\r
            </li>\r
          ))}\r
        </ol>\r
\r
        {buttonLabel && (\r
          <div className="how-it-works__foot">\r
            <a className="how-it-works__button" href={buttonHref}>\r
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