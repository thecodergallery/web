var e=`import { type CSSProperties, type ReactNode } from 'react';\r
import './OrbitHero.css';\r
\r
// 24px line icons, drawn with the current text colour\r
const ICONS: Record<string, ReactNode> = {\r
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,\r
  mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,\r
  chat: <path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" />,\r
  calendar: <path d="M4 6h16v14H4zM4 10h16M9 3v5M15 3v5" />,\r
  card: <path d="M3 6h18v12H3zM3 10h18M7 15h4" />,\r
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,\r
  database: <path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />,\r
  rocket: <path d="M12 3c3 2 5 5.5 5 9l-2 4H9l-2-4c0-3.5 2-7 5-9zM12 9.5v.01M9 16l-2 4M15 16l2 4" />,\r
  lock: <path d="M6 10h12v10H6zM8.5 10V7a3.5 3.5 0 0 1 7 0v3M12 14v2" />,\r
  globe: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9S9.5 5.6 12 3z" />,\r
  code: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13 5l-2 14" />,\r
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4" />,\r
};\r
\r
export type OrbitItem = string | { label: string, icon?: string };\r
\r
/**\r
 * OrbitHero — a centred hero whose headline sits inside three slow rings of\r
 * app icons, like moons around a planet. Each ring turns at its own pace;\r
 * point at an icon and every ring stops while its name shows. Great for\r
 * "works with everything you use" pages. Pure CSS motion, sizes itself to\r
 * its own width. Dark or light theme. Zero dependencies.\r
 */\r
export interface OrbitHeroProps {\r
  /** Small pill above the headline. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** The orbiting icons, inner ring first: 3 on the inner ring, 4 on the middle, the rest outside. A string, or { label, icon }. Icons: doc, mail, chat, calendar, card, chart, database, rocket, lock, globe, code, bell. Without an icon the first letter shows. */\r
  items?: OrbitItem[];\r
  /** Seconds for the inner ring to go round once. The outer rings are slower. */\r
  duration?: number;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Minimum height of the section. */\r
  height?: string;\r
  className?: string;\r
}\r
\r
const RINGS = [3, 4, Infinity]; // icons per ring, inner first\r
\r
export default function OrbitHero({\r
  eyebrow = '120+ integrations',\r
  title = 'Plays nicely with everything you use.',\r
  text = 'Connect your docs, mail, payments and data in a couple of clicks. Your tools keep working, now they work together.',\r
  primaryLabel = 'Connect your stack',\r
  primaryHref = '#',\r
  secondaryLabel = 'Browse integrations',\r
  secondaryHref = '#',\r
  items = [\r
    { label: 'Docs', icon: 'doc' },\r
    { label: 'Mail', icon: 'mail' },\r
    { label: 'Payments', icon: 'card' },\r
    { label: 'Chat', icon: 'chat' },\r
    { label: 'Calendar', icon: 'calendar' },\r
    { label: 'Analytics', icon: 'chart' },\r
    { label: 'Database', icon: 'database' },\r
    { label: 'Deploys', icon: 'rocket' },\r
    { label: 'Auth', icon: 'lock' },\r
    { label: 'Domains', icon: 'globe' },\r
    { label: 'API', icon: 'code' },\r
    { label: 'Alerts', icon: 'bell' },\r
  ],\r
  duration = 48, // seconds for one turn of the inner ring\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#B398FF',\r
  height = '100svh', // min height of the section\r
  className = '',\r
}: OrbitHeroProps) {\r
  // split the icons over the three rings\r
  const rings: { label: string; icon?: string }[][] = [[], [], []];\r
  let r = 0;\r
  for (const it of items) {\r
    while (r < 2 && rings[r]!.length >= RINGS[r]!) r++;\r
    rings[r]!.push(typeof it === 'string' ? { label: it } : it);\r
  }\r
\r
  return (\r
    <section\r
      className={\`orbit-hero \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--oh-accent': \`var(--cg-accent, \${accent})\`, '--oh-h': height, '--oh-turn': \`\${Math.max(4, duration)}s\` } as CSSProperties}\r
    >\r
      <div className="orbit-hero__stage" aria-hidden="true">\r
        {rings.map((ring, ri) => (\r
          <div key={ri} className="orbit-hero__ring" data-ring={ri} style={{ '--oh-n': ring.length } as CSSProperties}>\r
            {ring.map((it, i) => (\r
              <div key={i} className="orbit-hero__slot" style={{ '--oh-a': \`\${(360 / ring.length) * i + ri * 40}deg\` } as CSSProperties}>\r
                <span className="orbit-hero__item">\r
                    {it.icon && ICONS[it.icon] ? (\r
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">\r
                        {ICONS[it.icon]}\r
                      </svg>\r
                    ) : (\r
                      <b>{it.label.charAt(0)}</b>\r
                    )}\r
                  <span className="orbit-hero__label">{it.label}</span>\r
                </span>\r
              </div>\r
            ))}\r
          </div>\r
        ))}\r
      </div>\r
\r
      <div className="orbit-hero__inner">\r
        {eyebrow && (\r
          <span className="orbit-hero__eyebrow">\r
            <i className="orbit-hero__dot" />\r
            {eyebrow}\r
          </span>\r
        )}\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="orbit-hero__title">{title}</h1>\r
        {text && <p className="orbit-hero__text">{text}</p>}\r
        {(primaryLabel || secondaryLabel) && (\r
          <div className="orbit-hero__actions">\r
            {primaryLabel && (\r
              <a className="orbit-hero__btn orbit-hero__btn--primary" href={primaryHref}>\r
                {primaryLabel}\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="orbit-hero__btn orbit-hero__btn--ghost" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
          </div>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};