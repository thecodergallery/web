var e=`import { useEffect, useState, type CSSProperties } from 'react';
import './IntegrationsGrid.css';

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
 * light theme, flat colours. Zero dependencies.
 */
export interface IntegrationsGridProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/* Grid spots on a 5 × 3 board, around the middle (2, 1). */
const SPOTS = [
  [0, 0], [1, 0], [3, 0], [4, 0],
  [0, 1], [1, 1], [3, 1], [4, 1],
  [0, 2], [1, 2], [3, 2], [4, 2],
] as const;
const TONES = ['#c9c9cc', '#a9a9b0', '#e4e4e2', '#8f8f98', '#b7b7bd', '#d6d6d3'];
const wire = (c: number, r: number) => {
  const x = c * 100 + 50;
  const y = r * 100 + 50;
  const mx = (x + 250) / 2;
  return \`M\${x} \${y}C\${mx} \${y} \${mx} 150 250 150\`;
};

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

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
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: IntegrationsGridProps) {
  const list = apps.slice(0, SPOTS.length);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [held, setHeld] = useState(false);
  const paused = hovered || focused || held;

  useEffect(() => {
    if (!interval || paused || list.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % list.length), interval * 1000);
    return () => clearInterval(t);
  }, [interval, paused, list.length]);

  const current = list[Math.min(active, list.length - 1)];

  return (
    <section id={id} data-mech="integrations-grid" data-held={held || undefined} className={\`integrations-grid \${className}\`} data-theme={theme} style={{ position: 'relative', fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ig-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="integrations-grid__inner">
        <header className="integrations-grid__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="integrations-grid__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="integrations-grid__title">{title}</h2>
          {text && <p className="integrations-grid__text">{text}</p>}
          {linkLabel && (
            <a className="integrations-grid__link" href={linkHref}>
              {linkLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        <div className="integrations-grid__stage">
          <div className="integrations-grid__board" onPointerEnter={() => setHovered(true)} onPointerLeave={(e) => setHovered(e.pointerType === 'touch')} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
            <svg className="integrations-grid__wires" viewBox="0 0 500 300" aria-hidden="true">
              {list.map((_, i) => {
                const [c, r] = SPOTS[i]!;
                return (
                  <g key={i} data-on={i === active || undefined}>
                    <path className="integrations-grid__wire" d={wire(c, r)} pathLength={100} />
                    <path className="integrations-grid__pulse" d={wire(c, r)} pathLength={100} style={{ animationDelay: \`\${(i * 0.37) % 2.4}s\` }} />
                  </g>
                );
              })}
            </svg>

            <div data-m="hub" className="integrations-grid__hub" style={{ left: '50%', top: '50%' }}>
              {logo ? <img className="integrations-grid__icon" src={logo} alt={name} /> : <span aria-label={name}>{name.charAt(0)}</span>}
            </div>

            {list.map((a, i) => {
              const [c, r] = SPOTS[i]!;
              return (
                <button data-m="key"
                  key={a.name}
                  type="button"
                  className="integrations-grid__tile"
                  data-on={i === active || undefined}
                  aria-pressed={i === active}
                  aria-label={a.category ? \`\${a.name}, \${a.category}\` : a.name}
                  style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', left: \`\${c * 20 + 10}%\`, top: \`\${(r * 100 + 50) / 3}%\`, '--t': a.color ?? TONES[i % TONES.length] } as CSSProperties}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  {a.icon ? <img className="integrations-grid__icon" src={a.icon} alt="" /> : <span aria-hidden="true">{a.name.charAt(0)}</span>}
                </button>
              );
            })}
          </div>

          {current && (
            <div data-m="pane" className="integrations-grid__caption" aria-live={paused ? 'polite' : 'off'} key={current.name}>
              <span data-m="lamp" className="integrations-grid__dot" style={{ background: current.color ?? TONES[active % TONES.length] }} />
              <div>
                <p className="integrations-grid__caption-name">
                  {current.name}
                  {current.category && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="integrations-grid__caption-cat">{current.category}</span>}
                </p>
                {current.text && <p className="integrations-grid__caption-text">{current.text}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
      {showPause && interval > 0 && list.length > 1 && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16 }} />}
    </section>
  );
}
`;export{e as default};