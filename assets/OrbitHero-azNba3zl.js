var e=`import { useState, type CSSProperties, type ReactNode } from 'react';
import './OrbitHero.css';

// 24px line icons, drawn with the current text colour
const ICONS: Record<string, ReactNode> = {
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  chat: <path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" />,
  calendar: <path d="M4 6h16v14H4zM4 10h16M9 3v5M15 3v5" />,
  card: <path d="M3 6h18v12H3zM3 10h18M7 15h4" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,
  database: <path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />,
  rocket: <path d="M12 3c3 2 5 5.5 5 9l-2 4H9l-2-4c0-3.5 2-7 5-9zM12 9.5v.01M9 16l-2 4M15 16l2 4" />,
  lock: <path d="M6 10h12v10H6zM8.5 10V7a3.5 3.5 0 0 1 7 0v3M12 14v2" />,
  globe: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9S9.5 5.6 12 3z" />,
  code: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13 5l-2 14" />,
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4" />,
};

export type OrbitItem = string | { label: string, icon?: string };

/**
 * OrbitHero — a centred hero whose headline sits inside three slow rings of
 * app icons, like moons around a planet. Each ring turns at its own pace;
 * point at an icon and every ring stops while its name shows. Great for
 * "works with everything you use" pages. Pure CSS motion, sizes itself to
 * its own width. Dark or light theme. Zero dependencies.
 */
export interface OrbitHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Small pill above the headline. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** The orbiting icons, inner ring first: 3 on the inner ring, 4 on the middle, the rest outside. A string, or { label, icon }. Icons: doc, mail, chat, calendar, card, chart, database, rocket, lock, globe, code, bell. Without an icon the first letter shows. */
  items?: OrbitItem[];
  /** Seconds for the inner ring to go round once. The outer rings are slower. */
  duration?: number;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Minimum height of the section. */
  height?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const RINGS = [3, 4, Infinity]; // icons per ring, inner first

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

export default function OrbitHero({
  eyebrow = '120+ integrations',
  title = 'Plays nicely with everything you use.',
  text = 'Connect your docs, mail, payments and data in a couple of clicks. Your tools keep working, now they work together.',
  primaryLabel = 'Connect your stack',
  primaryHref = '#',
  secondaryLabel = 'Browse integrations',
  secondaryHref = '#',
  items = [
    { label: 'Docs', icon: 'doc' },
    { label: 'Mail', icon: 'mail' },
    { label: 'Payments', icon: 'card' },
    { label: 'Chat', icon: 'chat' },
    { label: 'Calendar', icon: 'calendar' },
    { label: 'Analytics', icon: 'chart' },
    { label: 'Database', icon: 'database' },
    { label: 'Deploys', icon: 'rocket' },
    { label: 'Auth', icon: 'lock' },
    { label: 'Domains', icon: 'globe' },
    { label: 'API', icon: 'code' },
    { label: 'Alerts', icon: 'bell' },
  ],
  duration = 48, // seconds for one turn of the inner ring
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id,
  className = '',
  showPause = true,
}: OrbitHeroProps) {
  const [held, setHeld] = useState(false);
  // split the icons over the three rings
  const rings: { label: string; icon?: string }[][] = [[], [], []];
  let r = 0;
  for (const it of items) {
    while (r < 2 && rings[r]!.length >= RINGS[r]!) r++;
    rings[r]!.push(typeof it === 'string' ? { label: it } : it);
  }

  return (
    <section id={id} data-mech="orbit-hero" data-held={held || undefined}
      className={\`orbit-hero \${className}\`}
      data-theme={theme}
      style={{ position: 'relative', fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--oh-accent': \`var(--cg-accent, \${accent})\`, '--oh-h': height, '--oh-turn': \`\${Math.max(4, duration)}s\` } as CSSProperties}
    >
      <div className="orbit-hero__stage" aria-hidden="true">
        {rings.map((ring, ri) => (
          <div key={ri} className="orbit-hero__ring" data-ring={ri} style={{ '--oh-n': ring.length } as CSSProperties}>
            {ring.map((it, i) => (
              <div key={i} className="orbit-hero__slot" style={{ '--oh-a': \`\${(360 / ring.length) * i + ri * 40}deg\` } as CSSProperties}>
                <span data-m="cap" className="orbit-hero__item">
                    {it.icon && ICONS[it.icon] ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        {ICONS[it.icon]}
                      </svg>
                    ) : (
                      <b>{it.label.charAt(0)}</b>
                    )}
                  <span className="orbit-hero__label">{it.label}</span>
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="orbit-hero__inner">
        {eyebrow && (
          <span data-m="tag" className="orbit-hero__eyebrow">
            <i data-m="lamp" className="orbit-hero__dot" />
            {eyebrow}
          </span>
        )}
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="orbit-hero__title">{title}</h1>
        {text && <p className="orbit-hero__text">{text}</p>}
        {(primaryLabel || secondaryLabel) && (
          <div className="orbit-hero__actions">
            {primaryLabel && (
              <a data-m="main" className="orbit-hero__btn orbit-hero__btn--primary" href={primaryHref}>
                {primaryLabel}
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="orbit-hero__btn orbit-hero__btn--ghost" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        )}
      </div>
      {items.length > 0 && <p style={{ position: 'absolute', width: 1, height: 1, margin: 0, overflow: 'hidden', clipPath: 'inset(50%)' }}>{items.map((it) => (typeof it === 'string' ? it : it.label)).join(', ')}</p>}
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16, zIndex: 2 }} />}
    </section>
  );
}
`;export{e as default};