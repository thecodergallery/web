var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './BentoFeatures.css';

export type BentoDemo = 'search' | 'chart' | 'keys' | 'sync' | 'status';
export type BentoFeature = { title: string, text?: string, demo?: BentoDemo | import('react').ReactNode; span?: number };

const BARS = [38, 62, 46, 80, 56, 92, 70];

// the small live scenes; each one plays only while its card is "on"
function Demo({ kind }: { kind?: BentoDemo }): ReactNode {
  switch (kind) {
    case 'search':
      return (
        <div className="bento-features__search">
          <div data-m="well" className="bento-features__field">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="6" />
              <path d="M20 20l-4.5-4.5" />
            </svg>
            <span className="bento-features__typed">invoices from march</span>
          </div>
          {['Invoice 0142 · Mar 3', 'Invoice 0157 · Mar 18', 'Invoice 0163 · Mar 29'].map((r, i) => (
            <div key={r} className="bento-features__result" style={{ '--bf-i': i } as CSSProperties}>
              <i />
              {r}
            </div>
          ))}
        </div>
      );
    case 'chart':
      return (
        <div className="bento-features__chart">
          {BARS.map((h, i) => (
            <i key={i} style={{ '--bf-h': \`\${h}%\`, '--bf-i': i } as CSSProperties} data-top={i === 5 || undefined} />
          ))}
        </div>
      );
    case 'keys':
      return (
        <div className="bento-features__keys">
          <div className="bento-features__palette">
            <span>Go to settings</span>
            <span>New project</span>
            <span>Invite people</span>
          </div>
          <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="bento-features__caps">
            <kbd data-m="cap">⌘</kbd>
            <kbd data-m="cap">K</kbd>
          </div>
        </div>
      );
    case 'sync':
      return (
        <div className="bento-features__sync">
          <div className="bento-features__doc">
            <i style={{ width: '72%' }} />
            <i style={{ width: '90%' }} />
            <i style={{ width: '58%' }} />
            <i style={{ width: '80%' }} />
          </div>
          <span className="bento-features__cursor" data-who="a">
            <svg viewBox="0 0 16 16">
              <path d="M2 1l11 6-5 1.5L6 14z" />
            </svg>
            <b>Ana</b>
          </span>
          <span className="bento-features__cursor" data-who="b">
            <svg viewBox="0 0 16 16">
              <path d="M2 1l11 6-5 1.5L6 14z" />
            </svg>
            <b>Sam</b>
          </span>
        </div>
      );
    case 'status':
      return (
        <div className="bento-features__status">
          <div className="bento-features__ok">
            <i />
            All systems normal
          </div>
          <div className="bento-features__uptime">
            {Array.from({ length: 30 }, (_, i) => (
              <i key={i} data-slow={i === 19 || undefined} style={{ '--bf-i': i } as CSSProperties} />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="bento-features__pct">99.98% uptime · last 30 days</span>
        </div>
      );
    default:
      return null;
  }
}

/**
 * BentoFeatures — a features section laid out as a bento grid. Every card
 * carries a small live demo (search that types, a chart that grows, a
 * command palette, two cursors editing, an uptime bar) that plays while
 * you point at the card, or while it is on screen on touch devices. Sizes
 * itself to its own width. Dark or light theme. Zero dependencies.
 */
export interface BentoFeaturesProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The cards, in order. The first is wide. demo: 'search' | 'chart' | 'keys' | 'sync' | 'status'. */
  columns?: number | 'auto';
  numbered?: boolean;
  features?: BentoFeature[];
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function BentoFeatures({
  eyebrow = 'Features',
  title = 'Everything your team needs, nothing it doesn’t.',
  text = 'Fast where it counts and quiet everywhere else. Point at a card to see it work.',
  columns = 'auto',
  numbered = false,
  features = [
    { title: 'Find anything in a keystroke', text: 'Search across every doc, invoice and message, typo-proof and instant.', demo: 'search' },
    { title: 'Numbers that explain themselves', text: 'Live charts on every page, no spreadsheet required.', demo: 'chart' },
    { title: 'Keyboard first', text: 'Press ⌘K and go anywhere.', demo: 'keys' },
    { title: 'Edit together', text: 'See who is where, in real time.', demo: 'sync' },
    { title: 'Always on', text: 'Status you can check at a glance.', demo: 'status' },
  ],
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
}: BentoFeaturesProps) {
  const desktop = columns === 'auto'
    ? (features.length >= 6 ? 3 : undefined)
    : Math.max(1, Math.floor(columns) || 1);
  const rootRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(-1);
  const [touchOn, setTouchOn] = useState(false); // no hover on this device: play while on screen

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.matchMedia('(hover: none)').matches) return;
    const io = new IntersectionObserver(([e]) => setTouchOn(e!.isIntersecting), { threshold: 0.2 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} data-mech="bento-features" ref={rootRef} className={\`bento-features \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bf-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="bento-features__inner">
        <header className="bento-features__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="bento-features__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="bento-features__title">{title}</h2>
          {text && <p className="bento-features__text">{text}</p>}
        </header>
        <div data-bf-columns={desktop} style={{ '--bf-columns': desktop } as CSSProperties} className="bento-features__grid">
          {features.map((f, i) => (
            <article data-m="slab"
              key={i}
              className="bento-features__card"
              data-wide={i === 0 || undefined}
              data-bf-span={f.span || undefined}
              style={f.span ? { '--bf-span': Math.max(1, Math.min(6, Math.floor(f.span))) } as CSSProperties : undefined}
              data-play={touchOn || hovered === i || undefined}
              onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(i)}
              onPointerLeave={() => setHovered((h) => (h === i ? -1 : h))}
            >
              {typeof f.demo === 'string' && ['search','chart','keys','sync','status'].includes(f.demo) ? (
                <div className="bento-features__screen" aria-hidden="true">
                  <Demo kind={f.demo as BentoDemo} />
                </div>
              ) : f.demo}
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="bento-features__card-title">{numbered && String(i+1).padStart(2,'0') + ' '}{f.title}</h3>
              {f.text && <p className="bento-features__card-text">{f.text}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};