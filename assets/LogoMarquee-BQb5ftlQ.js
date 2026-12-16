var e=`const STYLES = \`[data-logo-marquee]{--lm-bg:var(--cg-bg, #121210);--lm-fg:var(--cg-fg, #ece8df);--lm-muted:var(--cg-muted, rgba(236,232,223,0.62));--lm-line:var(--cg-border, rgba(236,232,223,0.14))}
[data-logo-marquee][data-theme='light']{--lm-bg:var(--cg-bg, #f4f1ea);--lm-fg:var(--cg-fg, #121210);--lm-muted:var(--cg-muted, rgba(18,18,16,0.62));--lm-line:var(--cg-border, rgba(18,18,16,0.12))}
[data-lm-row][data-reverse] [data-lm-track]{animation-direction:reverse}
[data-lm-row]:hover [data-lm-track]{animation-play-state:paused}
[data-lm-track]:hover [data-lm-logo]{opacity:0.32}
[data-lm-track] [data-lm-logo]:hover{opacity:1;color:var(--lm-accent)}
[data-lm-logo]:hover [data-lm-mark]{transform:rotate(90deg) scale(1.1)}
[data-lm-logo][data-look='0'] [data-lm-name]{font-weight:700;letter-spacing:-0.045em}
[data-lm-logo][data-look='0'] [data-lm-mark]{border-radius:50%}
[data-lm-logo][data-look='1'] [data-lm-name]{font-family:Georgia,serif;font-style:italic;letter-spacing:-0.02em}
[data-lm-logo][data-look='1'] [data-lm-mark]{width:0.6em;height:0.6em;transform:rotate(45deg)}
[data-lm-logo][data-look='2'] [data-lm-name]{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:0.78em;letter-spacing:0.12em;text-transform:uppercase}
[data-lm-logo][data-look='2'] [data-lm-mark]{border:0.16em solid currentColor;border-radius:50%;background:transparent}
[data-lm-logo][data-look='3'] [data-lm-name]{font-weight:300;letter-spacing:0.01em}
[data-lm-logo][data-look='3'] [data-lm-mark]{clip-path:polygon(50% 0,100% 100%,0 100%)}
[data-lm-logo][data-look='4'] [data-lm-name]{font-weight:800;font-size:0.86em;letter-spacing:-0.01em;text-transform:uppercase}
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
  accent = '#B3C7A6',
  className = '',
}) {
  const half = Math.ceil(logos.length / 2);
  const lines = rows === 2 && logos.length > 3 ? [logos.slice(0, half), logos.slice(half)] : [logos];

  return (
    <section
      data-logo-marquee=""
      className={\`[container-type:inline-size] overflow-hidden bg-[var(--lm-bg)] text-[color:var(--lm-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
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
                className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--lm-muted)]"
              >
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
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
                          className="flex-none w-[0.78em] h-[0.78em] bg-current [transition:transform_0.4s_cubic-bezier(0.3,0.7,0.2,1)]"
                        />
                      )}
                      <span
                        data-lm-name=""
                        style={{
                          fontFamily: fontFamily || 'var(--cg-font-display, var(--cg-font-body, revert-layer))',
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
    </section>
  );
}
`;export{e as default};