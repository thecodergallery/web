var e=`import { useEffect, useState, type CSSProperties } from 'react';\r
import './IntegrationsGrid.css';\r
\r
export interface Integration {\r
  name: string;\r
  /** What kind of tool it is, such as Email or Payments. */\r
  category?: string;\r
  /** One line on what the connection does. */\r
  text?: string;\r
  /** Flat colour of its tile. */\r
  color?: string;\r
  /** Your own icon. Without it the tile shows the first letter. */\r
  icon?: string;\r
}\r
\r
/**\r
 * IntegrationsGrid — an integrations section. Up to twelve app tiles wired to\r
 * your logo in the middle, with pulses running along the wires into it. One\r
 * connection lights up at a time and its description shows underneath; point\r
 * at or focus a tile to pick it. Sizes itself to its own width. Dark or\r
 * light theme, flat colours. Zero dependencies.\r
 */\r
export interface IntegrationsGridProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Your product's name, in the middle tile. */\r
  name?: string;\r
  /** Your logo for the middle tile. Without it the tile shows the first letter of \`name\`. */\r
  logo?: string;\r
  /** The apps, up to twelve: { name, category?, text?, color?, icon? }. */\r
  apps?: Integration[];\r
  /** Seconds before the next connection lights up. 0 stops it moving on. */\r
  interval?: number;\r
  /** Link under the heading. Empty hides it. */\r
  linkLabel?: string;\r
  linkHref?: string;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the middle tile and the pulses. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
/* Grid spots on a 5 × 3 board, around the middle (2, 1). */\r
const SPOTS = [\r
  [0, 0], [1, 0], [3, 0], [4, 0],\r
  [0, 1], [1, 1], [3, 1], [4, 1],\r
  [0, 2], [1, 2], [3, 2], [4, 2],\r
] as const;\r
const TONES = ['#D98E6E', '#8FA3B8', '#D9C27A', '#A99BC4', '#9BB8B0', '#C9B8A6'];\r
const wire = (c: number, r: number) => {\r
  const x = c * 100 + 50;\r
  const y = r * 100 + 50;\r
  const mx = (x + 250) / 2;\r
  return \`M\${x} \${y}C\${mx} \${y} \${mx} 150 250 150\`;\r
};\r
\r
export default function IntegrationsGrid({\r
  eyebrow = 'Integrations',\r
  title = 'Plugs into the tools you already use.',\r
  text = 'Connect your stack in a few clicks. Data moves both ways, in real time, with nothing to maintain.',\r
  name = 'Northwind',\r
  logo,\r
  apps = [\r
    { name: 'Mailbox', category: 'Email', text: 'Turn emails into tasks and reply without leaving the board.' },\r
    { name: 'Ledger', category: 'Accounting', text: 'Send approved hours straight to invoices.' },\r
    { name: 'Paywell', category: 'Payments', text: 'See which clients have paid next to every project.' },\r
    { name: 'Slotted', category: 'Scheduling', text: 'Book calls from a task and keep the notes with it.' },\r
    { name: 'Pager', category: 'Alerts', text: 'Open an incident task the moment something breaks.' },\r
    { name: 'Sheetly', category: 'Spreadsheets', text: 'Sync any table both ways, row by row.' },\r
    { name: 'Drafty', category: 'Docs', text: 'Link docs to tasks and see edits as they happen.' },\r
    { name: 'Shipyard', category: 'Deploys', text: 'Close tasks automatically when the release goes out.' },\r
    { name: 'Signal', category: 'Chat', text: 'Get updates in the channels your team lives in.' },\r
    { name: 'Formly', category: 'Forms', text: 'Every form reply becomes a task with the answers attached.' },\r
    { name: 'Vault', category: 'Files', text: 'Attach files from your drive without copying them.' },\r
    { name: 'Relay', category: 'Automation', text: 'Chain your own steps when nothing else fits.' },\r
  ],\r
  interval = 2.6,\r
  linkLabel = 'See all integrations',\r
  linkHref = '#',\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#68CFFF',\r
  className = '',\r
}: IntegrationsGridProps) {\r
  const list = apps.slice(0, SPOTS.length);\r
  const [active, setActive] = useState(0);\r
  const [paused, setPaused] = useState(false);\r
\r
  useEffect(() => {\r
    if (!interval || paused || list.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const t = setInterval(() => setActive((a) => (a + 1) % list.length), interval * 1000);\r
    return () => clearInterval(t);\r
  }, [interval, paused, list.length]);\r
\r
  const current = list[Math.min(active, list.length - 1)];\r
\r
  return (\r
    <section className={\`integrations-grid \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ig-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="integrations-grid__inner">\r
        <header className="integrations-grid__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="integrations-grid__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="integrations-grid__title">{title}</h2>\r
          {text && <p className="integrations-grid__text">{text}</p>}\r
          {linkLabel && (\r
            <a className="integrations-grid__link" href={linkHref}>\r
              {linkLabel}\r
              <span aria-hidden="true">→</span>\r
            </a>\r
          )}\r
        </header>\r
\r
        <div className="integrations-grid__stage">\r
          <div className="integrations-grid__board" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>\r
            <svg className="integrations-grid__wires" viewBox="0 0 500 300" aria-hidden="true">\r
              {list.map((_, i) => {\r
                const [c, r] = SPOTS[i]!;\r
                return (\r
                  <g key={i} data-on={i === active || undefined}>\r
                    <path className="integrations-grid__wire" d={wire(c, r)} pathLength={100} />\r
                    <path className="integrations-grid__pulse" d={wire(c, r)} pathLength={100} style={{ animationDelay: \`\${(i * 0.37) % 2.4}s\` }} />\r
                  </g>\r
                );\r
              })}\r
            </svg>\r
\r
            <div className="integrations-grid__hub" style={{ left: '50%', top: '50%' }}>\r
              {logo ? <img className="integrations-grid__icon" src={logo} alt={name} /> : <span aria-label={name}>{name.charAt(0)}</span>}\r
            </div>\r
\r
            {list.map((a, i) => {\r
              const [c, r] = SPOTS[i]!;\r
              return (\r
                <button\r
                  key={a.name}\r
                  type="button"\r
                  className="integrations-grid__tile"\r
                  data-on={i === active || undefined}\r
                  aria-pressed={i === active}\r
                  aria-label={a.category ? \`\${a.name}, \${a.category}\` : a.name}\r
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)', left: \`\${c * 20 + 10}%\`, top: \`\${(r * 100 + 50) / 3}%\`, '--t': a.color ?? TONES[i % TONES.length] } as CSSProperties}\r
                  onPointerEnter={() => setActive(i)}\r
                  onFocus={() => setActive(i)}\r
                  onClick={() => setActive(i)}\r
                >\r
                  {a.icon ? <img className="integrations-grid__icon" src={a.icon} alt="" /> : <span aria-hidden="true">{a.name.charAt(0)}</span>}\r
                </button>\r
              );\r
            })}\r
          </div>\r
\r
          {current && (\r
            <div className="integrations-grid__caption" aria-live="polite" key={current.name}>\r
              <span className="integrations-grid__dot" style={{ background: current.color ?? TONES[active % TONES.length] }} />\r
              <div>\r
                <p className="integrations-grid__caption-name">\r
                  {current.name}\r
                  {current.category && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="integrations-grid__caption-cat">{current.category}</span>}\r
                </p>\r
                {current.text && <p className="integrations-grid__caption-text">{current.text}</p>}\r
              </div>\r
            </div>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};