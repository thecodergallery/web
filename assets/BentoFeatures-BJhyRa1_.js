var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';\r
import './BentoFeatures.css';\r
\r
export type BentoDemo = 'search' | 'chart' | 'keys' | 'sync' | 'status';\r
export type BentoFeature = { title: string, text?: string, demo?: BentoDemo | import('react').ReactNode; span?: number };\r
\r
const BARS = [38, 62, 46, 80, 56, 92, 70];\r
\r
// the small live scenes; each one plays only while its card is "on"\r
function Demo({ kind }: { kind?: BentoDemo }): ReactNode {\r
  switch (kind) {\r
    case 'search':\r
      return (\r
        <div className="bento-features__search">\r
          <div className="bento-features__field">\r
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">\r
              <circle cx="11" cy="11" r="6" />\r
              <path d="M20 20l-4.5-4.5" />\r
            </svg>\r
            <span className="bento-features__typed">invoices from march</span>\r
          </div>\r
          {['Invoice 0142 · Mar 3', 'Invoice 0157 · Mar 18', 'Invoice 0163 · Mar 29'].map((r, i) => (\r
            <div key={r} className="bento-features__result" style={{ '--bf-i': i } as CSSProperties}>\r
              <i />\r
              {r}\r
            </div>\r
          ))}\r
        </div>\r
      );\r
    case 'chart':\r
      return (\r
        <div className="bento-features__chart">\r
          {BARS.map((h, i) => (\r
            <i key={i} style={{ '--bf-h': \`\${h}%\`, '--bf-i': i } as CSSProperties} data-top={i === 5 || undefined} />\r
          ))}\r
        </div>\r
      );\r
    case 'keys':\r
      return (\r
        <div className="bento-features__keys">\r
          <div className="bento-features__palette">\r
            <span>Go to settings</span>\r
            <span>New project</span>\r
            <span>Invite people</span>\r
          </div>\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="bento-features__caps">\r
            <kbd>⌘</kbd>\r
            <kbd>K</kbd>\r
          </div>\r
        </div>\r
      );\r
    case 'sync':\r
      return (\r
        <div className="bento-features__sync">\r
          <div className="bento-features__doc">\r
            <i style={{ width: '72%' }} />\r
            <i style={{ width: '90%' }} />\r
            <i style={{ width: '58%' }} />\r
            <i style={{ width: '80%' }} />\r
          </div>\r
          <span className="bento-features__cursor" data-who="a">\r
            <svg viewBox="0 0 16 16">\r
              <path d="M2 1l11 6-5 1.5L6 14z" />\r
            </svg>\r
            <b>Ana</b>\r
          </span>\r
          <span className="bento-features__cursor" data-who="b">\r
            <svg viewBox="0 0 16 16">\r
              <path d="M2 1l11 6-5 1.5L6 14z" />\r
            </svg>\r
            <b>Sam</b>\r
          </span>\r
        </div>\r
      );\r
    case 'status':\r
      return (\r
        <div className="bento-features__status">\r
          <div className="bento-features__ok">\r
            <i />\r
            All systems normal\r
          </div>\r
          <div className="bento-features__uptime">\r
            {Array.from({ length: 30 }, (_, i) => (\r
              <i key={i} data-slow={i === 19 || undefined} style={{ '--bf-i': i } as CSSProperties} />\r
            ))}\r
          </div>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="bento-features__pct">99.98% uptime · last 30 days</span>\r
        </div>\r
      );\r
    default:\r
      return null;\r
  }\r
}\r
\r
/**\r
 * BentoFeatures — a features section laid out as a bento grid. Every card\r
 * carries a small live demo (search that types, a chart that grows, a\r
 * command palette, two cursors editing, an uptime bar) that plays while\r
 * you point at the card, or while it is on screen on touch devices. Sizes\r
 * itself to its own width. Dark or light theme. Zero dependencies.\r
 */\r
export interface BentoFeaturesProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The cards, in order. The first is wide. demo: 'search' | 'chart' | 'keys' | 'sync' | 'status'. */\r
  columns?: number | 'auto';\r
  numbered?: boolean;\r
  features?: BentoFeature[];\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function BentoFeatures({\r
  eyebrow = 'Features',\r
  title = 'Everything your team needs, nothing it doesn’t.',\r
  text = 'Fast where it counts and quiet everywhere else. Point at a card to see it work.',\r
  columns = 'auto',\r
  numbered = false,\r
  features = [\r
    { title: 'Find anything in a keystroke', text: 'Search across every doc, invoice and message, typo-proof and instant.', demo: 'search' },\r
    { title: 'Numbers that explain themselves', text: 'Live charts on every page, no spreadsheet required.', demo: 'chart' },\r
    { title: 'Keyboard first', text: 'Press ⌘K and go anywhere.', demo: 'keys' },\r
    { title: 'Edit together', text: 'See who is where, in real time.', demo: 'sync' },\r
    { title: 'Always on', text: 'Status you can check at a glance.', demo: 'status' },\r
  ],\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#45DEF5',\r
  className = '',\r
}: BentoFeaturesProps) {\r
  const desktop = columns === 'auto'\r
    ? (features.length >= 6 ? 3 : undefined)\r
    : Math.max(1, Math.floor(columns) || 1);\r
  const rootRef = useRef<HTMLElement>(null);\r
  const [hovered, setHovered] = useState(-1);\r
  const [touchOn, setTouchOn] = useState(false); // no hover on this device: play while on screen\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !window.matchMedia('(hover: none)').matches) return;\r
    const io = new IntersectionObserver(([e]) => setTouchOn(e!.isIntersecting), { threshold: 0.2 });\r
    io.observe(root);\r
    return () => io.disconnect();\r
  }, []);\r
\r
  return (\r
    <section ref={rootRef} className={\`bento-features \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bf-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="bento-features__inner">\r
        <header className="bento-features__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="bento-features__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="bento-features__title">{title}</h2>\r
          {text && <p className="bento-features__text">{text}</p>}\r
        </header>\r
        <div data-bf-columns={desktop} style={{ '--bf-columns': desktop } as CSSProperties} className="bento-features__grid">\r
          {features.map((f, i) => (\r
            <article\r
              key={i}\r
              className="bento-features__card"\r
              data-wide={i === 0 || undefined}\r
              data-bf-span={f.span || undefined}\r
              style={f.span ? { '--bf-span': Math.max(1, Math.min(6, Math.floor(f.span))) } as CSSProperties : undefined}\r
              data-play={touchOn || hovered === i || undefined}\r
              onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(i)}\r
              onPointerLeave={() => setHovered((h) => (h === i ? -1 : h))}\r
            >\r
              {typeof f.demo === 'string' && ['search','chart','keys','sync','status'].includes(f.demo) ? (\r
                <div className="bento-features__screen" aria-hidden="true">\r
                  <Demo kind={f.demo as BentoDemo} />\r
                </div>\r
              ) : f.demo}\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="bento-features__card-title">{numbered && String(i+1).padStart(2,'0') + ' '}{f.title}</h3>\r
              {f.text && <p className="bento-features__card-text">{f.text}</p>}\r
            </article>\r
          ))}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};