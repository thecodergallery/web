var e=`import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';\r
import './ProductRevealHero.css';\r
\r
const BARS = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 83, 96];\r
\r
/** A flat stand-in for your product screenshot. Pass children to use your own. */\r
function MockApp() {\r
  return (\r
    <div className="reveal-hero__app">\r
      <aside className="reveal-hero__side">\r
        <i className="reveal-hero__logo" />\r
        {['Overview', 'Projects', 'Customers', 'Reports', 'Settings'].map((x, i) => (\r
          <span key={x} className="reveal-hero__nav" data-on={i === 0 || undefined}>\r
            {x}\r
          </span>\r
        ))}\r
      </aside>\r
      <div className="reveal-hero__main">\r
        <div className="reveal-hero__top">\r
          <strong>Overview</strong>\r
          <span className="reveal-hero__search">Search</span>\r
          <i className="reveal-hero__avatar" />\r
        </div>\r
        <div className="reveal-hero__stats">\r
          {[\r
            ['Revenue', '$48,210', '+12%'],\r
            ['Active users', '3,904', '+8%'],\r
            ['Churn', '1.2%', '−0.4%'],\r
          ].map(([k, v, d]) => (\r
            <div key={k} className="reveal-hero__stat">\r
              <span>{k}</span>\r
              <strong>{v}</strong>\r
              <em>{d} this month</em>\r
            </div>\r
          ))}\r
        </div>\r
        <div className="reveal-hero__chart">\r
          {BARS.map((b, i) => (\r
            <i key={i} style={{ height: \`\${b}%\` }} data-on={i === BARS.length - 1 || undefined} />\r
          ))}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
/**\r
 * ProductRevealHero — a scroll scene for a product launch. The headline\r
 * sits above a small, framed screenshot of your product; as you scroll,\r
 * the headline steps back and the screenshot grows until it fills the\r
 * screen. Works with the page or any scrolling box. Dark or light theme,\r
 * flat colours. Zero dependencies.\r
 */\r
export interface ProductRevealHeroProps {\r
  /** Your screenshot or product UI. An img fills the frame. A sample dashboard by default. */\r
  children?: ReactNode;\r
  /** Small pill above the headline. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Screens of scrolling the reveal takes. */\r
  length?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
export default function ProductRevealHero({\r
  children = null, // your screenshot or product UI; a sample dashboard by default\r
  eyebrow = 'New: Reports 2.0',\r
  title = 'Every number, finally in one place.',\r
  text = 'Connect your tools once and watch your business update itself, live.',\r
  primaryLabel = 'Try it free',\r
  primaryHref = '#',\r
  secondaryLabel = 'Book a demo',\r
  secondaryHref = '#',\r
  length = 2, // screens of scrolling the reveal takes\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#B6BCFF',\r
  scrollContainer, // optional ref to a scrolling element\r
  className = '',\r
}: ProductRevealHeroProps) {\r
  const outerRef = useRef<HTMLElement>(null);\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const copyRef = useRef<HTMLDivElement>(null);\r
  const lenRef = useRef(length);\r
  const refresh = useRef<(() => void) | null>(null);\r
  useEffect(() => {\r
    lenRef.current = length;\r
  });\r
\r
  useEffect(() => {\r
    const outer = outerRef.current;\r
    const stage = stageRef.current;\r
    const copy = copyRef.current;\r
    if (!outer || !stage || !copy) return undefined;\r
    const box = scrollContainer?.current ?? null;\r
    const target = box ?? window;\r
    let raf = 0;\r
\r
    const update = () => {\r
      raf = 0;\r
      const vh = box ? box.clientHeight : window.innerHeight;\r
      const H = Math.max(vh, vh * (1 + lenRef.current));\r
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;\r
      stage.style.height = \`\${vh}px\`;\r
      const W = stage.clientWidth;\r
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);\r
      const raw = Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));\r
      const p = raw * raw * (3 - 2 * raw);\r
      // where the frame starts: just under the headline, inset from the sides\r
      const start = Math.min(copy.offsetTop + copy.offsetHeight + Math.min(56, vh * 0.06), vh * 0.8);\r
      const x0 = Math.max(16, (W - Math.min(W * 0.86, 1080)) / 2);\r
      const x = x0 * (1 - p);\r
      const s = (W - 2 * x) / Math.max(1, W);\r
      stage.style.setProperty('--rh-x', \`\${x}px\`);\r
      stage.style.setProperty('--rh-y', \`\${start * (1 - p)}px\`);\r
      stage.style.setProperty('--rh-s', s.toFixed(4));\r
      stage.style.setProperty('--rh-r', \`\${(18 * (1 - p)) / s}px\`);\r
      stage.style.setProperty('--rh-fade', Math.max(0, 1 - p * 1.8).toFixed(3));\r
      stage.style.setProperty('--rh-lift', \`\${-p * 64}px\`);\r
    };\r
    const queue = () => {\r
      if (!raf) raf = requestAnimationFrame(update);\r
    };\r
    update();\r
    refresh.current = queue;\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', queue);\r
    const ro = new ResizeObserver(queue);\r
    ro.observe(stage);\r
    ro.observe(copy);\r
    return () => {\r
      cancelAnimationFrame(raf);\r
      refresh.current = null;\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', queue);\r
      ro.disconnect();\r
    };\r
  }, [scrollContainer]);\r
\r
  useEffect(() => {\r
    refresh.current?.();\r
  }, [length]);\r
\r
  return (\r
    <section ref={outerRef} className={\`reveal-hero \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div ref={stageRef} className="reveal-hero__stage">\r
        <div ref={copyRef} className="reveal-hero__copy">\r
          {eyebrow && (\r
            <span className="reveal-hero__eyebrow">\r
              <i className="reveal-hero__dot" aria-hidden="true" />\r
              {eyebrow}\r
            </span>\r
          )}\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="reveal-hero__title">{title}</h1>\r
          {text && <p className="reveal-hero__text">{text}</p>}\r
          <div className="reveal-hero__actions">\r
            {primaryLabel && (\r
              <a className="reveal-hero__btn reveal-hero__btn--primary" href={primaryHref}>\r
                {primaryLabel}\r
                <span className="reveal-hero__arrow" aria-hidden="true">\r
                  →\r
                </span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="reveal-hero__btn reveal-hero__btn--ghost" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
          </div>\r
        </div>\r
        <div className="reveal-hero__frame">{children ?? <MockApp />}</div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};