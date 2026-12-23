var e=`import { useState } from 'react';
import './LogoMarquee.css';

/**
 * LogoMarquee — a "trusted by" section. Company wordmarks glide past in one
 * or two rows that run opposite ways. Point at a row and it stops; point at
 * a logo and it lights up while the others step back. No image files needed:
 * each name gets its own lettering and a small mark. Sizes itself to its own
 * width. Dark or light theme, flat colours. Zero dependencies.
 */

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }) {
  return (
    <button
      type="button"
      data-cg-pause=""
      aria-label={held ? 'Play animation' : 'Pause animation'}
      style={style}
      onClick={onToggle}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

/** @param {Record<string, any>} props */
export default function LogoMarquee({
  eyebrow = 'Trusted by',
  title = 'Over 4,000 teams build with us every day.',
  logos = [
    'Northwind',
    'Lumen',
    'Halcyon',
    'Kestrel',
    'Orbital',
    'Fieldnote',
    'Quarry',
    'Mosaic',
    'Tidewater',
    'Pinecone',
    'Atlas & Co',
    'Vela',
  ],
  fontFamily = undefined,
  showMarks = true,
  rows = 2,
  speed = 36,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}) {
  const [held, setHeld] = useState(false);
  const half = Math.ceil(logos.length / 2);
  const lines = rows === 2 && logos.length > 3 ? [logos.slice(0, half), logos.slice(half)] : [logos];

  return (
    <section
      id={id}
      data-mech="logo-marquee"
      data-held={held || undefined}
      className={\`logo-marquee \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        position: 'relative',
        '--lm-accent': \`var(--cg-accent, \${accent})\`,
        '--lm-speed': \`\${speed}s\`,
      }}
    >
      <div className="logo-marquee__inner">
        {(eyebrow || title) && (
          <header className="logo-marquee__head">
            {eyebrow && (
              <span
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                className="logo-marquee__eyebrow"
              >
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                style={{
                  fontFamily:
                    'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                }}
                className="logo-marquee__title"
              >
                {title}
              </h2>
            )}
          </header>
        )}
        <div className="logo-marquee__rows">
          {lines.map((line, r) => (
            <div data-m="belt" key={r} className="logo-marquee__row" data-reverse={r % 2 === 1 || undefined}>
              <ul className="logo-marquee__track">
                {[0, 1].map((copy) =>
                  line.map((name, i) => (
                    <li
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      key={\`\${copy}-\${i}\`}
                      className="logo-marquee__logo"
                      data-look={(i + r * 3) % 6}
                      aria-hidden={copy === 1 || undefined}
                    >
                      {showMarks && <span className="logo-marquee__mark" />}
                      <span
                        className="logo-marquee__name"
                        style={{
                          fontFamily:
                            fontFamily ||
                            'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                        }}
                      >
                        {name}
                      </span>
                    </li>
                  )),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {showPause && (
        <PauseButton
          held={held}
          onToggle={() => setHeld((h) => !h)}
          style={{ position: 'absolute', right: 20, bottom: 14 }}
        />
      )}
    </section>
  );
}
`;export{e as default};