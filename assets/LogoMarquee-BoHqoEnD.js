var e=`import { useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Pause button for content that moves by itself. */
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
[data-mech='logo-marquee'][data-held] [data-m~='belt'] > ul {
  animation-play-state: paused;
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='logo-marquee'] {
  --m-a: var(--lm-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='logo-marquee'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='logo-marquee'] [data-m~='belt'] {
  background:
    repeating-linear-gradient(90deg, var(--m-rim) 0 4px, transparent 4px 12px) left top / 100% 5px no-repeat,
    repeating-linear-gradient(90deg, var(--m-rim) 0 4px, transparent 4px 12px) left bottom / 100% 5px no-repeat;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-logo-marquee]{--lm-bg:var(--cg-bg, #0b0b0c);--lm-fg:var(--cg-fg, #f4f4f5);--lm-muted:var(--cg-muted, #a3a3ab);--lm-line:var(--cg-border, #2f2f35)}
[data-logo-marquee][data-theme='light']{--lm-bg:var(--cg-bg, #f0f0ef);--lm-fg:var(--cg-fg, #101011);--lm-muted:var(--cg-muted, #57575c);--lm-line:var(--cg-border, #d2d2d1)}
[data-lm-row][data-reverse] [data-lm-track]{animation-direction:reverse}
[data-lm-row]:hover [data-lm-track]{animation-play-state:paused}
[data-lm-track]:hover [data-lm-logo]{opacity:0.32}
[data-lm-track] [data-lm-logo]:hover{opacity:1;color:var(--lm-accent)}
[data-lm-logo]:hover [data-lm-mark]{transform:rotate(90deg) scale(1.1)}
[data-lm-logo][data-look='0'] [data-lm-name]{font-weight:700;letter-spacing:-0.045em}
[data-lm-logo][data-look='0'] [data-lm-mark]{border-radius:50%}
[data-lm-logo][data-look='1'] [data-lm-name]{font-family:Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;font-style:italic;letter-spacing:-0.02em}
[data-lm-logo][data-look='1'] [data-lm-mark]{width:0.6em;height:0.6em;transform:rotate(45deg)}
[data-lm-logo][data-look='2'] [data-lm-name]{font-family:Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;font-size:0.78em}
[data-lm-logo][data-look='2'] [data-lm-mark]{border:0.16em solid currentColor;border-radius:50%;background:transparent}
[data-lm-logo][data-look='3'] [data-lm-name]{font-weight:300;letter-spacing:0.01em}
[data-lm-logo][data-look='3'] [data-lm-mark]{clip-path:polygon(50% 0,100% 100%,0 100%)}
[data-lm-logo][data-look='4'] [data-lm-name]{font-weight:800;font-size:0.86em;letter-spacing:-0.01em}
[data-lm-logo][data-look='4'] [data-lm-mark]{border-radius:0.2em}
[data-lm-logo][data-look='5'] [data-lm-name]{font-weight:500;letter-spacing:-0.03em;text-transform:lowercase}
[data-lm-logo][data-look='5'] [data-lm-mark]{height:0.4em;border-radius:1em 1em 0 0}
@keyframes lm-scroll{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){[data-lm-logo],[data-lm-mark]{transition:none}[data-lm-logo]:hover [data-lm-mark]{transform:none}[data-lm-track]{flex-wrap:wrap;justify-content:center;width:auto;animation:none}[data-lm-logo][aria-hidden]{display:none}}\`;

/**
 * LogoMarquee — a "trusted by" section. Company wordmarks glide past in one
 * or two rows that run opposite ways. Point at a row and it stops; point at
 * a logo and it lights up while the others step back. No image files needed:
 * each name gets its own lettering and a small mark. Sizes itself to its own
 * width. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
      data-logo-marquee=""
      className={\`[container-type:inline-size] overflow-hidden bg-[var(--lm-bg)] text-[color:var(--lm-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        position: 'relative',
        '--lm-accent': \`var(--cg-accent, \${accent})\`,
        '--lm-speed': \`\${speed}s\`,
      }}
    >
      <style>{STYLES}</style>
      <div className="p-[clamp(56px,8cqi,104px)_0]">
        {(eyebrow || title) && (
          <header className="flex flex-col items-center gap-[14px] max-w-[760px] m-[0_auto_clamp(36px,5cqi,56px)] p-[0_24px] text-center">
            {eyebrow && (
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="[font-size:13px] text-[color:var(--lm-muted)]"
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
                className="m-0 [font-size:clamp(1.5rem,3.4cqi,2.375rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
              >
                {title}
              </h2>
            )}
          </header>
        )}
        <div className="[border-top:1px_solid_var(--lm-line)]">
          {lines.map((line, r) => (
            <div
              data-m="belt"
              key={r}
              data-lm-row=""
              className="overflow-hidden [border-bottom:1px_solid_var(--lm-line)]"
              data-reverse={r % 2 === 1 || undefined}
            >
              <ul
                data-lm-track=""
                className="flex w-[max-content] m-0 p-0 list-none [animation:lm-scroll_var(--lm-speed)_linear_infinite]"
              >
                {[0, 1].map((copy) =>
                  line.map((name, i) => (
                    <li
                      key={\`\${copy}-\${i}\`}
                      data-lm-logo=""
                      className="flex flex-none items-center gap-[0.45em] p-[clamp(22px,3.2cqi,34px)_clamp(28px,5cqi,60px)] [font-size:clamp(1.25rem,2.6cqi,1.75rem)] leading-none whitespace-nowrap cursor-default [transition:opacity_0.3s,color_0.3s]"
                      data-look={(i + r * 3) % 6}
                      aria-hidden={copy === 1 || undefined}
                    >
                      {showMarks && (
                        <span
                          data-lm-mark=""
                          className="flex-none w-[0.78em] h-[0.78em] bg-current [transition:transform_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
                        />
                      )}
                      <span
                        data-lm-name=""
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
      <style>{mech}</style>
    </section>
  );
}
`;export{e as default};