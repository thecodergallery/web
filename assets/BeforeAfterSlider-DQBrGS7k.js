var e=`import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';\r
import './BeforeAfterSlider.css';\r
\r
/**\r
 * BeforeAfterSlider — a redesign section. Drag the handle across one frame\r
 * to wipe between the old site and the new one. It sweeps once by itself\r
 * when it comes into view, and works with arrow keys too. Without your own\r
 * screenshots it draws a dated page and its redesign. A short list of what\r
 * changed sits underneath. Sizes itself to its own width. Dark or light\r
 * theme, flat colours. Zero dependencies.\r
 */\r
export interface BeforeAfterSliderProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Screenshot of the old site. Without it a dated page is drawn. */\r
  before?: string;\r
  /** Screenshot of the new site. Without it the redesign is drawn. */\r
  after?: string;\r
  beforeLabel?: string;\r
  afterLabel?: string;\r
  /** Where the handle starts, 0 to 100. */\r
  start?: number;\r
  /** Sweep the handle once when the section comes into view. */\r
  intro?: boolean;\r
  /** What changed, shown under the frame. Empty hides the list. */\r
  changes?: string[];\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the handle and the redesign. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const clamp = (n: number) => Math.min(100, Math.max(0, n));\r
\r
function OldPage() {\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="before-after__old">\r
      <div className="before-after__old-banner">WELCOME TO HARBOUR DENTAL!!</div>\r
      <div className="before-after__old-links">\r
        <u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Our Staff</u> | <u>Links</u> | <u>Contact</u>\r
      </div>\r
      <div className="before-after__old-body">\r
        <div className="before-after__old-photo">[ photo ]</div>\r
        <div className="before-after__old-copy">\r
          <p>\r
            Harbour Dental has been serving the community since 1998. We offer a wide range of services for the whole family. Please\r
            browse our website to learn more about our office.\r
          </p>\r
          <p className="before-after__old-call">Call now: (604) 555-0142 !!</p>\r
          <p>\r
            Office hours: Mon - Fri 9am - 5pm. Closed weekends and holidays. New patients welcome. Please bring your insurance card.\r
          </p>\r
        </div>\r
      </div>\r
      <div className="before-after__old-foot">Best viewed in Internet Explorer · Last updated 03/14/2011 · Visitors: 004213</div>\r
    </div>\r
  );\r
}\r
\r
function NewPage() {\r
  return (\r
    <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="before-after__new">\r
      <div className="before-after__new-nav">\r
        <b>Harbour</b>\r
        <span>Care</span>\r
        <span>Team</span>\r
        <span>Prices</span>\r
        <em>Book a visit</em>\r
      </div>\r
      <div className="before-after__new-hero">\r
        <div className="before-after__new-copy">\r
          <span className="before-after__new-chip">4.9 ★ from 320 reviews</span>\r
          <strong>Dentistry that feels calm.</strong>\r
          <p>Book online in under a minute. Evening and Saturday visits.</p>\r
          <em>Book a visit</em>\r
        </div>\r
        <div className="before-after__new-art">\r
          <i />\r
          <i />\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
\r
export default function BeforeAfterSlider({\r
  eyebrow = 'Before and after',\r
  title = 'Same business. A new first impression.',\r
  text = 'Drag the handle to see how a dated clinic site became one that books patients by itself.',\r
  before,\r
  after,\r
  beforeLabel = 'Before',\r
  afterLabel = 'After',\r
  start = 50,\r
  intro = true,\r
  changes = ['Online booking in two taps', 'Loads in 1.4s instead of 6.8s', 'Reviews and prices up front'],\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: BeforeAfterSliderProps) {\r
  const frame = useRef<HTMLDivElement>(null);\r
  const touched = useRef(false);\r
  const [pos, setPos] = useState(clamp(start));\r
  const [dragging, setDragging] = useState(false);\r
\r
  const [previous, remember] = useState(start);\r
  if (previous !== start) {\r
    remember(start);\r
    setPos(clamp(start));\r
  }\r
\r
  useEffect(() => {\r
    const el = frame.current;\r
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    if (!el || !intro || motion.matches) return;\r
    let raf = 0;\r
    const from = clamp(start);\r
    const keys = [from, 78, 22, from];\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        const t0 = performance.now();\r
        const dur = 2600;\r
        const step = (now: number) => {\r
          if (touched.current || motion.matches) return;\r
          const t = Math.min(1, Math.max(0, (now - t0) / dur));\r
          const seg = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1)));\r
          const local = t * (keys.length - 1) - seg;\r
          const k = local < 0.5 ? 4 * local ** 3 : 1 - (-2 * local + 2) ** 3 / 2;\r
          setPos(keys[seg]! + (keys[seg + 1]! - keys[seg]!) * k);\r
          if (t < 1) raf = requestAnimationFrame(step);\r
        };\r
        raf = requestAnimationFrame(step);\r
      },\r
      { threshold: 0.5 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [intro, start]);\r
\r
  const moveTo = (x: number) => {\r
    const r = frame.current?.getBoundingClientRect();\r
    if (r && r.width) setPos(clamp(((x - r.left) / r.width) * 100));\r
  };\r
  const down = (e: PointerEvent<HTMLDivElement>) => {\r
    touched.current = true;\r
    setDragging(true);\r
    e.currentTarget.setPointerCapture(e.pointerId);\r
    moveTo(e.clientX);\r
  };\r
  const move = (e: PointerEvent<HTMLDivElement>) => {\r
    if (dragging) moveTo(e.clientX);\r
  };\r
  const up = () => setDragging(false);\r
  const key = (e: KeyboardEvent<HTMLButtonElement>) => {\r
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };\r
    let next: number | null = null;\r
    if (e.key in steps) next = pos + steps[e.key]!;\r
    if (e.key === 'Home') next = 0;\r
    if (e.key === 'End') next = 100;\r
    if (next === null) return;\r
    e.preventDefault();\r
    touched.current = true;\r
    setPos(clamp(next));\r
  };\r
\r
  return (\r
    <section className={\`before-after \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ba-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="before-after__inner">\r
        <header className="before-after__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="before-after__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="before-after__title">{title}</h2>\r
          {text && <p className="before-after__text">{text}</p>}\r
        </header>\r
\r
        <div\r
          ref={frame}\r
          className="before-after__frame"\r
          data-dragging={dragging || undefined}\r
          style={{ '--pos': \`\${pos}%\` } as CSSProperties}\r
          onPointerDown={down}\r
          onPointerMove={move}\r
          onPointerUp={up}\r
          onPointerCancel={up}\r
        >\r
          <div className="before-after__layer">{after ? <img className="before-after__img" src={after} alt={afterLabel} draggable={false} /> : <NewPage />}</div>\r
          <div className="before-after__layer" data-before="">\r
            {before ? <img className="before-after__img" src={before} alt={beforeLabel} draggable={false} /> : <OldPage />}\r
          </div>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="before-after__label" data-side="before" data-hide={pos < 14 || undefined}>\r
            {beforeLabel}\r
          </span>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="before-after__label" data-side="after" data-hide={pos > 86 || undefined}>\r
            {afterLabel}\r
          </span>\r
          <div className="before-after__divider">\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              type="button"\r
              className="before-after__handle"\r
              role="slider"\r
              onFocus={() => { touched.current = true; }}\r
              aria-label={\`\${beforeLabel} and \${afterLabel}\`}\r
              aria-valuemin={0}\r
              aria-valuemax={100}\r
              aria-valuenow={Math.round(pos)}\r
              aria-valuetext={\`\${Math.round(pos)}% \${beforeLabel.toLowerCase()}\`}\r
              onKeyDown={key}\r
            >\r
              <svg viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />\r
              </svg>\r
            </button>\r
          </div>\r
        </div>\r
\r
        {changes.length > 0 && (\r
          <ul className="before-after__changes">\r
            {changes.map((c) => (\r
              <li key={c} className="before-after__change">\r
                <svg className="before-after__tick" viewBox="0 0 24 24" aria-hidden="true">\r
                  <path d="M5 12.5l4.5 4.5L19 7.5" />\r
                </svg>\r
                {c}\r
              </li>\r
            ))}\r
          </ul>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};