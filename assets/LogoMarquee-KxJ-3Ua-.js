var e=`import type { CSSProperties } from 'react';\r
import './LogoMarquee.css';\r
\r
/**\r
 * LogoMarquee — a "trusted by" section. Company wordmarks glide past in one\r
 * or two rows that run opposite ways. Point at a row and it stops; point at\r
 * a logo and it lights up while the others step back. No image files needed:\r
 * each name gets its own lettering and a small mark. Sizes itself to its own\r
 * width. Dark or light theme, flat colours. Zero dependencies.\r
 */\r
export interface LogoMarqueeProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  /** The heading. Empty hides it. */\r
  title?: string;\r
  /** Company names, drawn as wordmarks. */\r
  logos?: string[];\r
  /** Number of rows. The second row runs the other way. */\r
  fontFamily?: string;\r
  showMarks?: boolean;\r
  rows?: 1 | 2;\r
  /** Seconds for one full loop. Higher is slower. */\r
  speed?: number;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the logo you point at. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function LogoMarquee({\r
  eyebrow = 'Trusted by',\r
  title = 'Over 4,000 teams build with us every day.',\r
  logos = ['Northwind', 'Lumen', 'Halcyon', 'Kestrel', 'Orbital', 'Fieldnote', 'Quarry', 'Mosaic', 'Tidewater', 'Pinecone', 'Atlas & Co', 'Vela'],\r
  fontFamily = undefined,\r
  showMarks = true,\r
  rows = 2,\r
  speed = 36,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: LogoMarqueeProps) {\r
  const half = Math.ceil(logos.length / 2);\r
  const lines = rows === 2 && logos.length > 3 ? [logos.slice(0, half), logos.slice(half)] : [logos];\r
\r
  return (\r
    <section className={\`logo-marquee \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--lm-accent': \`var(--cg-accent, \${accent})\`, '--lm-speed': \`\${speed}s\` } as CSSProperties}>\r
      <div className="logo-marquee__inner">\r
        {(eyebrow || title) && (\r
          <header className="logo-marquee__head">\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="logo-marquee__eyebrow">{eyebrow}</span>}\r
            {title && <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="logo-marquee__title">{title}</h2>}\r
          </header>\r
        )}\r
        <div className="logo-marquee__rows">\r
          {lines.map((line, r) => (\r
            <div key={r} className="logo-marquee__row" data-reverse={r % 2 === 1 || undefined}>\r
              <ul className="logo-marquee__track">\r
                {[0, 1].map((copy) =>\r
                  line.map((name, i) => (\r
                    <li style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={\`\${copy}-\${i}\`} className="logo-marquee__logo" data-look={(i + r * 3) % 6} aria-hidden={copy === 1 || undefined}>\r
                      {showMarks && <span className="logo-marquee__mark" />}\r
                      <span className="logo-marquee__name" style={{fontFamily: fontFamily || 'var(--cg-font-display, var(--cg-font-body, revert-layer))'}}>{name}</span>\r
                    </li>\r
                  )),\r
                )}\r
              </ul>\r
            </div>\r
          ))}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};