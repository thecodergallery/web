var e=`import { useEffect, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-integrations-grid]{--ig-bg:var(--cg-bg, #081829);--ig-fg:var(--cg-fg, #f1f9ff);--ig-muted:var(--cg-muted, rgba(236,232,223,0.62));--ig-line:var(--cg-border, rgba(236,232,223,0.14));--ig-tile:var(--cg-card, #1b1b18)}\r
[data-integrations-grid][data-theme='light']{--ig-bg:var(--cg-bg, #f4f1ea);--ig-fg:var(--cg-fg, #121210);--ig-muted:var(--cg-muted, rgba(18,18,16,0.62));--ig-line:var(--cg-border, rgba(18,18,16,0.14));--ig-tile:var(--cg-card, #ffffff)}\r
[data-ig-link] span{transition:transform 0.25s}\r
[data-ig-link]:hover span{transform:translateX(5px)}\r
[data-ig-wires] g[data-on] [data-ig-wire]{stroke:var(--ig-accent);stroke-width:1.6}\r
[data-ig-wires] g[data-on] [data-ig-pulse]{opacity:1}\r
@keyframes integrations-grid-pulse{from{stroke-dashoffset:8}to{stroke-dashoffset:-100}}\r
[data-ig-hub],[data-ig-tile]{position:absolute;display:grid;place-items:center;transform:translate(-50%,-50%)}\r
[data-ig-hub]::before,[data-ig-hub]::after{content:'';position:absolute;inset:0;border:1px solid var(--ig-accent);border-radius:inherit;animation:integrations-grid-ring 2.4s ease-out infinite}\r
[data-ig-hub]::after{animation-delay:1.2s}\r
@keyframes integrations-grid-ring{from{opacity:0.7;transform:scale(1)}to{opacity:0;transform:scale(1.6)}}\r
[data-ig-tile]{font:inherit;font-size:clamp(14px,2.8cqi,26px);font-weight:700}\r
[data-ig-tile][data-on]{border-color:var(--t);background:var(--t);color:var(--cg-ink, #121210);transform:translate(-50%,-50%) scale(1.14)}\r
[data-ig-tile]:focus-visible{outline:2px solid var(--ig-fg);outline-offset:3px}\r
@keyframes integrations-grid-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\r
@container (min-width:900px){[data-ig-inner]{grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);align-items:center}}\r
@media (prefers-reduced-motion:reduce){[data-ig-pulse],[data-ig-hub]::before,[data-ig-hub]::after,[data-ig-caption]{animation:none}[data-ig-pulse]{opacity:0}}\`;\r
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
 * light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
    <section\r
      data-integrations-grid=""\r
      className={\`[container-type:inline-size] bg-[var(--ig-bg)] text-[color:var(--ig-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ig-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-ig-inner="" className="grid gap-[clamp(36px,5cqi,64px)] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-col items-start gap-[18px]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--ig-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[12em] m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[26em] m-0 text-[color:var(--ig-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
          {linkLabel && (\r
            <a\r
              data-ig-link=""\r
              className="inline-flex items-center gap-[10px] mt-[6px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--ig-fg)_68%,var(--ig-accent)))] [font-size:15px] font-semibold no-underline"\r
              href={linkHref}\r
            >\r
              {linkLabel}\r
              <span aria-hidden="true">→</span>\r
            </a>\r
          )}\r
        </header>\r
\r
        <div className="flex flex-col gap-[24px] min-w-[0]">\r
          <div className="relative aspect-[5/3]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>\r
            <svg data-ig-wires="" className="absolute inset-0 w-full h-full [overflow:visible]" viewBox="0 0 500 300" aria-hidden="true">\r
              {list.map((_, i) => {\r
                const [c, r] = SPOTS[i]!;\r
                return (\r
                  <g key={i} data-on={i === active || undefined}>\r
                    <path\r
                      data-ig-wire=""\r
                      className="fill-none [stroke:var(--ig-line)] [stroke-width:1] [transition:stroke_0.3s,stroke-width_0.3s]"\r
                      d={wire(c, r)}\r
                      pathLength={100}\r
                    />\r
                    <path\r
                      data-ig-pulse=""\r
                      className="fill-none [stroke:var(--ig-accent)] [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:8_200] [stroke-dashoffset:8] opacity-[0.55] [animation:integrations-grid-pulse_2.4s_cubic-bezier(0.45,0,0.55,1)_infinite]"\r
                      d={wire(c, r)}\r
                      pathLength={100}\r
                      style={{ animationDelay: \`\${(i * 0.37) % 2.4}s\` }}\r
                    />\r
                  </g>\r
                );\r
              })}\r
            </svg>\r
\r
            <div\r
              data-ig-hub=""\r
              className="w-[18%] aspect-[1] rounded-[24%] bg-[var(--ig-accent)] text-[var(--cg-ink,#121210)] [font-size:clamp(22px,5cqi,48px)] font-bold tracking-[-0.04em]"\r
              style={{ left: '50%', top: '50%' }}\r
            >\r
              {logo ? <img className="w-[56%] h-[56%] [object-fit:contain]" src={logo} alt={name} /> : <span aria-label={name}>{name.charAt(0)}</span>}\r
            </div>\r
\r
            {list.map((a, i) => {\r
              const [c, r] = SPOTS[i]!;\r
              return (\r
                <button\r
                  key={a.name}\r
                  type="button"\r
                  data-ig-tile=""\r
                  className="w-[11%] aspect-[1] p-0 [border:1px_solid_var(--ig-line)] rounded-[26%] bg-[var(--ig-tile)] text-[color:var(--t)] cursor-pointer [transition:background-color_0.3s,color_0.3s,border-color_0.3s,transform_0.3s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                  data-on={i === active || undefined}\r
                  aria-pressed={i === active}\r
                  aria-label={a.category ? \`\${a.name}, \${a.category}\` : a.name}\r
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)', left: \`\${c * 20 + 10}%\`, top: \`\${(r * 100 + 50) / 3}%\`, '--t': a.color ?? TONES[i % TONES.length] } as CSSProperties}\r
                  onPointerEnter={() => setActive(i)}\r
                  onFocus={() => setActive(i)}\r
                  onClick={() => setActive(i)}\r
                >\r
                  {a.icon ? <img className="w-[56%] h-[56%] [object-fit:contain]" src={a.icon} alt="" /> : <span aria-hidden="true">{a.name.charAt(0)}</span>}\r
                </button>\r
              );\r
            })}\r
          </div>\r
\r
          {current && (\r
            <div\r
              data-ig-caption=""\r
              className="flex items-start gap-[14px] min-h-[72px] p-[18px_20px] [border:1px_solid_var(--ig-line)] rounded-[18px] [animation:integrations-grid-in_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"\r
              aria-live="polite"\r
              key={current.name}\r
            >\r
              <span className="flex-none w-[10px] h-[10px] mt-[7px] rounded-full" style={{ background: current.color ?? TONES[active % TONES.length] }} />\r
              <div>\r
                <p className="flex flex-wrap items-baseline gap-[10px] m-0 [font-size:17px] font-semibold">\r
                  {current.name}\r
                  {current.category && (\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:11px] font-normal tracking-[0.12em] uppercase text-[color:var(--ig-muted)]">{current.category}</span>\r
                  )}\r
                </p>\r
                {current.text && <p className="m-[6px_0_0] text-[color:var(--ig-muted)] [font-size:15px] leading-[1.5]">{current.text}</p>}\r
              </div>\r
            </div>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};