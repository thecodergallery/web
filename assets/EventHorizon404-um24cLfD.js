var e=`import type { CSSProperties } from 'react';
import './EventHorizon404.css';
export interface EventHorizon404Props {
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
}: EventHorizon404Props) {
  return (
    <section id={id}
      className={'event-horizon-404 ' + className}
      data-theme={theme}
      data-still={!animate || undefined}
      style={
        {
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
            <a className="home" href={href}>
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
                opacity={0.5 * Math.exp(-i / 11)}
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
    </section>
  );
}
`;export{e as default};