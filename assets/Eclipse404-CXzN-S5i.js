var e=`import type { CSSProperties } from 'react';
const styles = \`.eclipse-404 {
  container-type: inline-size;
  --bg: var(--cg-bg, #fff);
  --fg: var(--cg-fg, #101011);
  --sub: var(--cg-muted, #54545a);
  --line: var(--cg-border, #ddd);
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  width: 100%;
}
.eclipse-404[data-theme='dark'] {
  --bg: var(--cg-bg, #101010);
  --fg: var(--cg-fg, #fafafa);
  --sub: var(--cg-muted, #bdbdc4);
  --line: var(--cg-border, #353535);
}
.eclipse-404 * {
  box-sizing: border-box;
}
.eclipse-404 .layout {
  min-height: var(--height);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 6%;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.eclipse-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, system-ui);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.eclipse-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.eclipse-404 small {
  font: 12px monospace;
  letter-spacing: 0.14em;
}
.eclipse-404 .home {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  background: var(--fg);
  color: var(--bg);
  text-decoration: none;
  border-radius: 999px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 550;
  margin-top: 14px;
}
.eclipse-404 .home span {
  transition: transform 0.22s;
}
.eclipse-404 .home:hover span {
  transform: translateX(-4px);
}
.eclipse-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--a));
  outline-offset: 4px;
}
.eclipse-404 .orb {
  max-width: 60%;
  margin-bottom: 16px;
}
.eclipse-404 .spin {
  transform-origin: 100px 100px;
  animation: eclipse-turn var(--cycle) linear infinite;
}
@keyframes eclipse-turn {
  to {
    transform: rotate(360deg);
  }
}
.eclipse-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .eclipse-404 * {
    animation: none !important;
    transition: none !important;
  }
}
\`;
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
  className?: string;
}
export default function Eclipse404({
  theme = 'light',
  accent = '#ff8450',
  title = 'Beyond the map.',
  message = '',
  button = 'Back to home',
  href = '/',
  scale = 100,
  height = 620,
  showCode = true,
  animate = true,
  speed = 12,
  className = '',
}: Eclipse404Props) {
  return (
    <section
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
      <style>{styles}</style>
      <div className="layout relative isolate overflow-hidden">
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