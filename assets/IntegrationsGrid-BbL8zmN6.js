var e=`import { useEffect, useState, type CSSProperties } from 'react';

const STYLES = \`[data-integrations-grid]{--ig-bg:var(--cg-bg, #081829);--ig-fg:var(--cg-fg, #f1f9ff);--ig-muted:var(--cg-muted, rgba(236,232,223,0.62));--ig-line:var(--cg-border, rgba(236,232,223,0.14));--ig-tile:var(--cg-card, #1b1b18)}
[data-integrations-grid][data-theme='light']{--ig-bg:var(--cg-bg, #f4f1ea);--ig-fg:var(--cg-fg, #121210);--ig-muted:var(--cg-muted, rgba(18,18,16,0.62));--ig-line:var(--cg-border, rgba(18,18,16,0.14));--ig-tile:var(--cg-card, #ffffff)}
[data-ig-link] span{transition:transform 0.25s}
[data-ig-link]:hover span{transform:translateX(5px)}
[data-ig-wires] g[data-on] [data-ig-wire]{stroke:var(--ig-accent);stroke-width:1.6}
[data-ig-wires] g[data-on] [data-ig-pulse]{opacity:1}
@keyframes integrations-grid-pulse{from{stroke-dashoffset:8}to{stroke-dashoffset:-100}}
[data-ig-hub],[data-ig-tile]{position:absolute;display:grid;place-items:center;transform:translate(-50%,-50%)}
[data-ig-hub]::before,[data-ig-hub]::after{content:'';position:absolute;inset:0;border:1px solid var(--ig-accent);border-radius:inherit;animation:integrations-grid-ring 2.4s ease-out infinite}
[data-ig-hub]::after{animation-delay:1.2s}
@keyframes integrations-grid-ring{from{opacity:0.7;transform:scale(1)}to{opacity:0;transform:scale(1.6)}}
[data-ig-tile]{font:inherit;font-size:clamp(14px,2.8cqi,26px);font-weight:700}
[data-ig-tile][data-on]{border-color:var(--t);background:var(--t);color:var(--cg-ink, #121210);transform:translate(-50%,-50%) scale(1.14)}
[data-ig-tile]:focus-visible{outline:2px solid var(--ig-fg);outline-offset:3px}
@keyframes integrations-grid-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@container (min-width:900px){[data-ig-inner]{grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);align-items:center}}
@media (prefers-reduced-motion:reduce){[data-ig-pulse],[data-ig-hub]::before,[data-ig-hub]::after,[data-ig-caption]{animation:none}[data-ig-pulse]{opacity:0}}\`;

export interface Integration {
  name: string;
  /** What kind of tool it is, such as Email or Payments. */
  category?: string;
  /** One line on what the connection does. */
  text?: string;
  /** Flat colour of its tile. */
  color?: string;
  /** Your own icon. Without it the tile shows the first letter. */
  icon?: string;
}

/**
 * IntegrationsGrid — an integrations section. Up to twelve app tiles wired to
 * your logo in the middle, with pulses running along the wires into it. One
 * connection lights up at a time and its description shows underneath; point
 * at or focus a tile to pick it. Sizes itself to its own width. Dark or
 * light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface IntegrationsGridProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Your product's name, in the middle tile. */
  name?: string;
  /** Your logo for the middle tile. Without it the tile shows the first letter of \`name\`. */
  logo?: string;
  /** The apps, up to twelve: { name, category?, text?, color?, icon? }. */
  apps?: Integration[];
  /** Seconds before the next connection lights up. 0 stops it moving on. */
  interval?: number;
  /** Link under the heading. Empty hides it. */
  linkLabel?: string;
  linkHref?: string;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the middle tile and the pulses. */
  accent?: string;
  className?: string;
}

/* Grid spots on a 5 × 3 board, around the middle (2, 1). */
const SPOTS = [
  [0, 0],
  [1, 0],
  [3, 0],
  [4, 0],
  [0, 1],
  [1, 1],
  [3, 1],
  [4, 1],
  [0, 2],
  [1, 2],
  [3, 2],
  [4, 2],
] as const;
const TONES = ['#D98E6E', '#8FA3B8', '#D9C27A', '#A99BC4', '#9BB8B0', '#C9B8A6'];
const wire = (c: number, r: number) => {
  const x = c * 100 + 50;
  const y = r * 100 + 50;
  const mx = (x + 250) / 2;
  return \`M\${x} \${y}C\${mx} \${y} \${mx} 150 250 150\`;
};

export default function IntegrationsGrid({
  eyebrow = 'Integrations',
  title = 'Plugs into the tools you already use.',
  text = 'Connect your stack in a few clicks. Data moves both ways, in real time, with nothing to maintain.',
  name = 'Northwind',
  logo,
  apps = [
    { name: 'Mailbox', category: 'Email', text: 'Turn emails into tasks and reply without leaving the board.' },
    { name: 'Ledger', category: 'Accounting', text: 'Send approved hours straight to invoices.' },
    { name: 'Paywell', category: 'Payments', text: 'See which clients have paid next to every project.' },
    { name: 'Slotted', category: 'Scheduling', text: 'Book calls from a task and keep the notes with it.' },
    { name: 'Pager', category: 'Alerts', text: 'Open an incident task the moment something breaks.' },
    { name: 'Sheetly', category: 'Spreadsheets', text: 'Sync any table both ways, row by row.' },
    { name: 'Drafty', category: 'Docs', text: 'Link docs to tasks and see edits as they happen.' },
    { name: 'Shipyard', category: 'Deploys', text: 'Close tasks automatically when the release goes out.' },
    { name: 'Signal', category: 'Chat', text: 'Get updates in the channels your team lives in.' },
    { name: 'Formly', category: 'Forms', text: 'Every form reply becomes a task with the answers attached.' },
    { name: 'Vault', category: 'Files', text: 'Attach files from your drive without copying them.' },
    { name: 'Relay', category: 'Automation', text: 'Chain your own steps when nothing else fits.' },
  ],
  interval = 2.6,
  linkLabel = 'See all integrations',
  linkHref = '#',
  theme = 'dark', // 'dark' | 'light'
  accent = '#68CFFF',
  className = '',
}: IntegrationsGridProps) {
  const list = apps.slice(0, SPOTS.length);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!interval || paused || list.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % list.length), interval * 1000);
    return () => clearInterval(t);
  }, [interval, paused, list.length]);

  const current = list[Math.min(active, list.length - 1)];

  return (
    <section
      data-integrations-grid=""
      className={\`[container-type:inline-size] bg-[var(--ig-bg)] text-[color:var(--ig-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ig-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-ig-inner="" className="grid gap-[clamp(36px,5cqi,64px)] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header className="flex flex-col items-start gap-[18px]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--ig-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[12em] m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[26em] m-0 text-[color:var(--ig-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
          {linkLabel && (
            <a
              data-ig-link=""
              className="inline-flex items-center gap-[10px] mt-[6px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--ig-fg)_68%,var(--ig-accent)))] [font-size:15px] font-semibold no-underline"
              href={linkHref}
            >
              {linkLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        <div className="flex flex-col gap-[24px] min-w-[0]">
          <div className="relative aspect-[5/3]" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
            <svg data-ig-wires="" className="absolute inset-0 w-full h-full [overflow:visible]" viewBox="0 0 500 300" aria-hidden="true">
              {list.map((_, i) => {
                const [c, r] = SPOTS[i]!;
                return (
                  <g key={i} data-on={i === active || undefined}>
                    <path
                      data-ig-wire=""
                      className="fill-none [stroke:var(--ig-line)] [stroke-width:1] [transition:stroke_0.3s,stroke-width_0.3s]"
                      d={wire(c, r)}
                      pathLength={100}
                    />
                    <path
                      data-ig-pulse=""
                      className="fill-none [stroke:var(--ig-accent)] [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:8_200] [stroke-dashoffset:8] opacity-[0.55] [animation:integrations-grid-pulse_2.4s_cubic-bezier(0.45,0,0.55,1)_infinite]"
                      d={wire(c, r)}
                      pathLength={100}
                      style={{ animationDelay: \`\${(i * 0.37) % 2.4}s\` }}
                    />
                  </g>
                );
              })}
            </svg>

            <div
              data-ig-hub=""
              className="w-[18%] aspect-[1] rounded-[24%] bg-[var(--ig-accent)] text-[var(--cg-ink,#121210)] [font-size:clamp(22px,5cqi,48px)] font-bold tracking-[-0.04em]"
              style={{ left: '50%', top: '50%' }}
            >
              {logo ? <img className="w-[56%] h-[56%] [object-fit:contain]" src={logo} alt={name} /> : <span aria-label={name}>{name.charAt(0)}</span>}
            </div>

            {list.map((a, i) => {
              const [c, r] = SPOTS[i]!;
              return (
                <button
                  key={a.name}
                  type="button"
                  data-ig-tile=""
                  className="w-[11%] aspect-[1] p-0 [border:1px_solid_var(--ig-line)] rounded-[26%] bg-[var(--ig-tile)] text-[color:var(--t)] cursor-pointer [transition:background-color_0.3s,color_0.3s,border-color_0.3s,transform_0.3s_cubic-bezier(0.2,0.8,0.2,1)]"
                  data-on={i === active || undefined}
                  aria-pressed={i === active}
                  aria-label={a.category ? \`\${a.name}, \${a.category}\` : a.name}
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)', left: \`\${c * 20 + 10}%\`, top: \`\${(r * 100 + 50) / 3}%\`, '--t': a.color ?? TONES[i % TONES.length] } as CSSProperties}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  {a.icon ? <img className="w-[56%] h-[56%] [object-fit:contain]" src={a.icon} alt="" /> : <span aria-hidden="true">{a.name.charAt(0)}</span>}
                </button>
              );
            })}
          </div>

          {current && (
            <div
              data-ig-caption=""
              className="flex items-start gap-[14px] min-h-[72px] p-[18px_20px] [border:1px_solid_var(--ig-line)] rounded-[18px] [animation:integrations-grid-in_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
              aria-live="polite"
              key={current.name}
            >
              <span className="flex-none w-[10px] h-[10px] mt-[7px] rounded-full" style={{ background: current.color ?? TONES[active % TONES.length] }} />
              <div>
                <p className="flex flex-wrap items-baseline gap-[10px] m-0 [font-size:17px] font-semibold">
                  {current.name}
                  {current.category && (
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:11px] font-normal tracking-[0.12em] uppercase text-[color:var(--ig-muted)]">{current.category}</span>
                  )}
                </p>
                {current.text && <p className="m-[6px_0_0] text-[color:var(--ig-muted)] [font-size:15px] leading-[1.5]">{current.text}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};