var e=`import type { CSSProperties } from 'react';
import './Eclipse404.css';
export interface Eclipse404Props {
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  message?: string;
  button?: string;
  href?: string;
  scale?: number;
  height?: number;
  showCode?: boolean;
  animate?: boolean;
  speed?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
export default function Eclipse404({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Beyond the map.',
  message = '',
  button = 'Back to home',
  href = '/',
  scale = 100,
  height = 620,
  showCode = true,
  animate = true,
  speed = 12,
  id,
  className = '',
}: Eclipse404Props) {
  return (
    <section id={id}
      className={'eclipse-404 ' + className}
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
        <svg className="orb" aria-hidden="true" viewBox="0 0 200 200" style={{ width: scale * 1.6 }}>
          <circle cx="100" cy="100" r="86" fill="#15151b" />
          {Array.from({ length: 70 }, (_, i) => (
            <circle
              key={i}
              cx={100 + Math.cos(i * 32) * (i + 6)}
              cy={100 + Math.sin(i * 32) * (i + 6)}
              fill="white"
              r={(i % 4) * 0.28}
            />
          ))}
          <g className="spin">
            <circle cx="100" cy="70" r="31" fill="var(--a)" />
            <circle cx="104" cy="67" r="30" fill="#101013" />
          </g>
          {Array.from({ length: 24 }, (_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy={126 + i * 2.35}
              rx={Math.sqrt(Math.max(0, 7396 - (26 + i * 2.35) ** 2))}
              ry={7 + i * 0.04}
              fill="#19181d"
              stroke="var(--a)"
              strokeOpacity={0.78 - i * 0.03}
              strokeWidth=".85"
            />
          ))}
        </svg>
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
      </div>
    </section>
  );
}
`;export{e as default};