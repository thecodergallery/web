var e=`import type { CSSProperties } from 'react';
const styles = \`.event-horizon-404 {
  container-type: inline-size;
  --bg: var(--cg-bg, #f0f0ef);
  --fg: var(--cg-fg, #101011);
  --sub: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  width: 100%;
}
.event-horizon-404[data-theme='dark'] {
  --bg: var(--cg-bg, #0b0b0c);
  --fg: var(--cg-fg, #f4f4f5);
  --sub: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.event-horizon-404 * {
  box-sizing: border-box;
}
.event-horizon-404 .layout {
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
.event-horizon-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.event-horizon-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.event-horizon-404 small {
  font: 13px Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.14em;
}
.event-horizon-404 .home {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  background: var(--fg);
  color: var(--bg);
  text-decoration: none;
  border-radius: 10px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 550;
  margin-top: 14px;
}
.event-horizon-404 .home span {
  transition: transform 0.22s;
}
.event-horizon-404 .home:hover span {
  transform: translateX(-4px);
}
.event-horizon-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--a));
  outline-offset: 4px;
}
.event-horizon-404 h1 {
  font:
    400 clamp(48px, 7.8cqw, 105px)/0.96 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif
    serif;
  letter-spacing: -0.06em;
}
.event-horizon-404 .void {
  width: 100%;
}
.event-horizon-404 .orbit {
  animation: horizon-flow var(--cycle) linear infinite;
}
@keyframes horizon-flow {
  to {
    stroke-dashoffset: -824;
  }
}
.event-horizon-404 .layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5%;
  text-align: left;
}
.event-horizon-404 p {
  margin-left: 0;
}
@container (max-width:680px) {
  .event-horizon-404 .layout {
    display: flex;
    gap: 34px;
    text-align: center;
  }
  .event-horizon-404 p {
    margin-inline: auto;
  }
  .event-horizon-404 .void {
    order: -1;
    max-width: 270px;
  }
}
.event-horizon-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .event-horizon-404 * {
    animation: none !important;
    transition: none !important;
  }
}

/* Key: a solid edge that presses down. */
.event-horizon-404 .home,
.event-horizon-404 .home:hover {
  border-color: transparent;
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--a), #000 48%);
}
.event-horizon-404 .home:hover {
  background: color-mix(in oklab, var(--a), #fff 10%);
}
.event-horizon-404 .home:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--a), #000 48%);
  translate: 0 3px;
}\`;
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
      <style>{styles}</style>
      <div className="layout relative isolate overflow-hidden">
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