var e=`import { useState, type CSSProperties } from 'react';
import './Ocean404.css';
export interface Ocean404Props {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  message?: string;
  button?: string;
  href?: string;
  fish?: number;
  height?: number;
  showCode?: boolean;
  animate?: boolean;
  speed?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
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

export default function Ocean404({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Lost at sea.',
  message = '',
  button = 'Back to home',
  href = '/',
  fish = 17,
  height = 620,
  showCode = true,
  animate = true,
  speed = 12,
  id,
  className = '',
  showPause = true,
}: Ocean404Props) {
  const [held, setHeld] = useState(false);
  return (
    <section data-mech="ocean-404" id={id}
      className={'ocean-404 ' + className}
      data-theme={theme}
      data-still={!animate || undefined}
      data-held={held || undefined}
      style={
        {
          position: 'relative',
          '--a': 'var(--cg-accent,' + accent + ')',
          '--height': height + 'px',
          '--cycle': speed + 's',
        } as CSSProperties
      }
    >
      <div className="layout">
        <div>
          {showCode && <small>404</small>}
          <h1>{title}</h1>
          {message && <p>{message}</p>}
          <svg className="sea" viewBox="0 0 900 220" aria-hidden="true">
            <rect width="900" height="220" fill="#06142b" />
            {Array.from({ length: 44 }, (_, i) => (
              <path
                key={i}
                d={
                  'M0 ' +
                  i * 5 +
                  ' Q230 ' +
                  (i * 5 + 10) +
                  ' 465 ' +
                  i * 5 +
                  ' T900 ' +
                  i * 5 +
                  ' V' +
                  (i * 5 + 8) +
                  ' H0Z'
                }
                fill="var(--a)"
                opacity={+(0.55 * Math.exp(-i / 10)).toFixed(3)}
              />
            ))}
            {Array.from({ length: 120 }, (_, i) => (
              <circle
                key={i}
                cx={(i * 133) % 900}
                cy={(i * i * 7) % 220}
                r={(i % 4) * 0.42}
                fill="#fff"
                opacity=".34"
              />
            ))}
            {Array.from({ length: fish }, (_, i) => (
              <g key={i} className="swim" style={{ animationDelay: -((i * 7.13) % speed) + 's' }}>
                <g
                  transform={
                    'translate(' +
                    (((i * 137) % 880) + 10) +
                    ' ' +
                    (38 + ((i * 103) % 150)) +
                    ') scale(' +
                    (0.4 + (i % 5) * 0.14) +
                    ')'
                  }
                >
                  <path
                    fill={i % 3 ? '#ffc073' : '#ddfbff'}
                    d="M-12 0Q1-12 17 0Q2 12-12 0L-21 7L-19 0L-21-7Z"
                  />
                  <circle cx="10" cy="-1" r="1.4" />
                </g>
              </g>
            ))}
            <path stroke="var(--bg)" strokeWidth="6" d="M300 0V220M600 0V220" />
          </svg>
          {button && (
            <a data-m="main" className="home" href={href}>
              <span aria-hidden="true">←</span>
              {button}
            </a>
          )}
        </div>
      </div>
      {showPause && animate && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 20, zIndex: 2 }} />}
    </section>
  );
}
`;export{e as default};