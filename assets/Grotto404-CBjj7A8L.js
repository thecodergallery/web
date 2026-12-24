var e=`import { useState, type CSSProperties } from 'react';
import './Grotto404.css';
export interface Grotto404Props {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  message?: string;
  button?: string;
  href?: string;
  lights?: number;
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

export default function Grotto404({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Off the trail.',
  message = 'We couldn’t find this page. Follow the lights back to familiar ground.',
  button = 'Back to home',
  href = '/',
  lights = 170,
  height = 620,
  showCode = true,
  animate = true,
  speed = 12,
  id,
  className = '',
  showPause = true,
}: Grotto404Props) {
  const [held, setHeld] = useState(false);
  return (
    <section data-mech="grotto-404" id={id}
      className={'grotto-404 ' + className}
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
        <svg className="cave" viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 38 }, (_, i) => (
            <path
              key={i}
              d={
                'M' +
                (i * 29 - 50) +
                ' 0l' +
                (24 + (i % 5) * 6) +
                ' ' +
                (30 + Math.abs(i - 18) * 6 + ((i * 59) % 90)) +
                ' 36 -240Z'
              }
              fill="var(--a)"
              opacity=".045"
            />
          ))}
          {Array.from({ length: lights }, (_, i) => {
            const x = (i * 439) % 1010,
              y = ((i * i * 31) % 134) + Math.abs(500 - x) * 0.12;
            return (
              <g
                key={i}
                transform={'translate(' + x + ' ' + y + ')'}
                className="blink"
                style={{ animationDelay: -i * 0.32 + 's' }}
                fill="var(--a)"
              >
                <circle r={(i % 6) + 3} opacity=".08" />
                <circle r={(i % 4) * 0.47 + 0.5} />
                <path d={'M0 0v' + (i % 27)} stroke="var(--a)" opacity=".28" />
              </g>
            );
          })}
          {Array.from({ length: 180 }, (_, i) => (
            <path
              key={i}
              d={'M' + ((i * 311) % 1000) + ' ' + (510 + ((i * 79) % 140)) + 'h' + (4 + (i % 40))}
              stroke="var(--a)"
              opacity={0.25 - (i % 14) * 0.015}
            />
          ))}
        </svg>
        <div>
          {showCode && <small>404</small>}
          <h1>{title}</h1>
          {message && <p>{message}</p>}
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