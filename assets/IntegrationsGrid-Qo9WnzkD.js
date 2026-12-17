var e=`import { useEffect, useState } from 'react';\r
import './IntegrationsGrid.css';\r
\r
/**\r
 * IntegrationsGrid — an integrations section. Up to twelve app tiles wired to\r
 * your logo in the middle, with pulses running along the wires into it. One\r
 * connection lights up at a time and its description shows underneath; point\r
 * at or focus a tile to pick it. Sizes itself to its own width. Dark or\r
 * light theme, flat colours. Zero dependencies.\r
 */\r
\r
/* Grid spots on a 5 × 3 board, around the middle (2, 1). */\r
const SPOTS = [\r
  [0, 0],\r
  [1, 0],\r
  [3, 0],\r
  [4, 0],\r
  [0, 1],\r
  [1, 1],\r
  [3, 1],\r
  [4, 1],\r
  [0, 2],\r
  [1, 2],\r
  [3, 2],\r
  [4, 2],\r
];\r
const TONES = ['#D98E6E', '#8FA3B8', '#D9C27A', '#A99BC4', '#9BB8B0', '#C9B8A6'];\r
const wire = (c, r) => {\r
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
}) {\r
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
    <section className={\`integrations-grid \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ig-accent': \`var(--cg-accent, \${accent})\` }}>\r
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
          <div\r
            className="integrations-grid__board"\r
            onPointerEnter={() => setPaused(true)}\r
            onPointerLeave={() => setPaused(false)}\r
          >\r
            <svg className="integrations-grid__wires" viewBox="0 0 500 300" aria-hidden="true">\r
              {list.map((_, i) => {\r
                const [c, r] = SPOTS[i];\r
                return (\r
                  <g key={i} data-on={i === active || undefined}>\r
                    <path className="integrations-grid__wire" d={wire(c, r)} pathLength={100} />\r
                    <path\r
                      className="integrations-grid__pulse"\r
                      d={wire(c, r)}\r
                      pathLength={100}\r
                      style={{ animationDelay: \`\${(i * 0.37) % 2.4}s\` }}\r
                    />\r
                  </g>\r
                );\r
              })}\r
            </svg>\r
\r
            <div className="integrations-grid__hub" style={{ left: '50%', top: '50%' }}>\r
              {logo ? (\r
                <img className="integrations-grid__icon" src={logo} alt={name} />\r
              ) : (\r
                <span aria-label={name}>{name.charAt(0)}</span>\r
              )}\r
            </div>\r
\r
            {list.map((a, i) => {\r
              const [c, r] = SPOTS[i];\r
              return (\r
                <button\r
                  key={a.name}\r
                  type="button"\r
                  className="integrations-grid__tile"\r
                  data-on={i === active || undefined}\r
                  aria-pressed={i === active}\r
                  aria-label={a.category ? \`\${a.name}, \${a.category}\` : a.name}\r
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
                    left: \`\${c * 20 + 10}%\`,\r
                    top: \`\${(r * 100 + 50) / 3}%\`,\r
                    '--t': a.color ?? TONES[i % TONES.length],\r
                  }}\r
                  onPointerEnter={() => setActive(i)}\r
                  onFocus={() => setActive(i)}\r
                  onClick={() => setActive(i)}\r
                >\r
                  {a.icon ? (\r
                    <img className="integrations-grid__icon" src={a.icon} alt="" />\r
                  ) : (\r
                    <span aria-hidden="true">{a.name.charAt(0)}</span>\r
                  )}\r
                </button>\r
              );\r
            })}\r
          </div>\r
\r
          {current && (\r
            <div className="integrations-grid__caption" aria-live="polite" key={current.name}>\r
              <span\r
                className="integrations-grid__dot"\r
                style={{ background: current.color ?? TONES[active % TONES.length] }}\r
              />\r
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