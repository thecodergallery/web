var e=`import { useState, type CSSProperties } from 'react';
const styles = \`/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
.ocean-404[data-held] * {
  animation-play-state: paused !important;
}
.ocean-404 {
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
.ocean-404[data-theme='dark'] {
  --bg: var(--cg-bg, #0b0b0c);
  --fg: var(--cg-fg, #f4f4f5);
  --sub: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.ocean-404 * {
  box-sizing: border-box;
}
.ocean-404 .layout {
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
.ocean-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.ocean-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.ocean-404 small {
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.14em;
}
.ocean-404 .home {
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
.ocean-404 .home span {
  transition: transform 0.22s;
}
.ocean-404 .home:hover span {
  transform: translateX(-4px);
}
.ocean-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--fg));
  outline-offset: 4px;
}
.ocean-404 .layout > div {
  width: 100%;
}
.ocean-404 .sea {
  width: 90%;
  border-radius: 12cqw;
  margin: 26px auto;
  display: block;
  overflow: hidden;
}
.ocean-404 .swim {
  animation: sea-drift var(--cycle) ease-in-out infinite alternate;
}
@keyframes sea-drift {
  from {
    transform: translateX(-130px);
  }
  to {
    transform: translateX(150px);
  }
}
@container (max-width:600px) {
  .ocean-404 .sea {
    width: 100%;
    margin-inline: auto;
  }
}
.ocean-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .ocean-404 * {
    animation: none !important;
    transition: none !important;
  }
}

/* Key: a solid edge that presses down. */
.ocean-404 .home,
.ocean-404 .home:hover {
  border-color: transparent;
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--a), #000 48%);
}
.ocean-404 .home:hover {
  background: color-mix(in oklab, var(--a), #fff 10%);
}
.ocean-404 .home:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--a), #000 48%);
  translate: 0 3px;
}\`;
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
      <style>{styles}</style>
      <div className="layout relative isolate overflow-hidden">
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