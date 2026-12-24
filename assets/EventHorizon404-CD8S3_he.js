var e=`import { useState, type CSSProperties } from 'react';
import './EventHorizon404.css';
export interface EventHorizon404Props {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  message?: string;
  button?: string;
  href?: string;
  tilt?: number;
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

export default function EventHorizon404({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Lost in orbit.',
  message = 'The page you’re looking for has drifted out of reach.',
  button = 'Back to home',
  href = '/',
  tilt = -12,
  height = 620,
  showCode = true,
  animate = true,
  speed = 12,
  id,
  className = '',
  showPause = true,
}: EventHorizon404Props) {
  const [held, setHeld] = useState(false);
  return (
    <section data-mech="event-horizon-404" id={id}
      className={'event-horizon-404 ' + className}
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
          {button && (
            <a data-m="main" className="home" href={href}>
              <span aria-hidden="true">←</span>
              {button}
            </a>
          )}
        </div>
        <svg className="void" viewBox="0 0 480 400" aria-hidden="true">
          <g transform={'rotate(' + tilt + ' 240 200)'} stroke="var(--a)" fill="none">
            {Array.from({ length: 70 }, (_, i) => (
              <ellipse
                key={i}
                cx="240"
                cy="200"
                rx={86 + i * 1.9}
                ry={8 + i * 0.53}
                opacity={0.7 - i * 0.009}
                strokeDasharray="68 8 2 25"
                className="orbit"
                style={{ animationDelay: -i * 0.41 + 's' }}
              />
            ))}
            {Array.from({ length: 60 }, (_, i) => (
              <circle
                key={i}
                cx="240"
                cy="200"
                r={73 + i * 1.4}
                opacity={+(0.5 * Math.exp(-i / 11)).toFixed(3)}
                strokeWidth="2"
              />
            ))}
            <circle cx="240" cy="200" r="74" fill="#050506" strokeWidth="2" />
            {Array.from({ length: 22 }, (_, i) => (
              <path key={i} d={'M35 201Q240 ' + (208 + i * 3) + ' 445 201'} opacity={0.8 - i * 0.033} />
            ))}
          </g>
        </svg>
      </div>
      {showPause && animate && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 20, zIndex: 2 }} />}
    </section>
  );
}
`;export{e as default};