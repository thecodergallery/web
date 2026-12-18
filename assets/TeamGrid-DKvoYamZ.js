var e=`import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';\r
import './TeamGrid.css';\r
\r
export interface Person {\r
  name: string;\r
  role: string;\r
  /** Team name, used by the filter pills. */\r
  team?: string;\r
  /** Portrait. Without it the card shows initials on a flat colour. */\r
  photo?: string;\r
  /** Makes the card a link. */\r
  href?: string;\r
}\r
\r
/**\r
 * TeamGrid — a team section. People cards with portraits or bold initials\r
 * on flat colour tiles, filter pills by team, and cards that glide to their\r
 * new places when you switch teams (View Transitions, where the browser has\r
 * them). Ends with a "we're hiring" card. Sizes itself to its own width.\r
 * Dark or light theme, flat colours. Zero dependencies.\r
 */\r
export interface TeamGridProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The people: { name, role, team?, photo?, href? }. */\r
  people?: Person[];\r
  /** Show filter pills for each team. */\r
  filters?: boolean;\r
  /** Title of the last card. Empty hides it. */\r
  hiringLabel?: string;\r
  hiringText?: string;\r
  hiringHref?: string;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour. It also tints the first tile. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const TONES = ['#D98E6E', '#8FA3B8', '#D9C27A', '#A99BC4', '#C9B8A6', '#9BB8B0'];\r
const initials = (name: string) =>\r
  name\r
    .split(/\\s+/)\r
    .filter(Boolean)\r
    .slice(0, 2)\r
    .map((w) => w[0]!.toUpperCase())\r
    .join('');\r
\r
type ViewDoc = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };\r
\r
export default function TeamGrid({\r
  eyebrow = 'Team',\r
  title = 'The people behind the work.',\r
  text = 'A small team across three time zones. We design, build and answer your emails ourselves.',\r
  people = [\r
    { name: 'Maya Okafor', role: 'Founder, design', team: 'Design' },\r
    { name: 'Theo Lindqvist', role: 'Head of engineering', team: 'Engineering' },\r
    { name: 'Priya Raman', role: 'Product designer', team: 'Design' },\r
    { name: 'Daniel Ortiz', role: 'Frontend engineer', team: 'Engineering' },\r
    { name: 'Hana Sato', role: 'Customer success', team: 'Support' },\r
    { name: 'Sam Whitfield', role: 'Backend engineer', team: 'Engineering' },\r
    { name: 'Leila Haddad', role: 'Brand designer', team: 'Design' },\r
  ],\r
  filters = true,\r
  hiringLabel = "We're hiring",\r
  hiringText = 'Four open roles across design and engineering.',\r
  hiringHref = '#',\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#FF9C78',\r
  className = '',\r
}: TeamGridProps) {\r
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');\r
  const teams = Array.from(new Set(people.map((p) => p.team).filter((t): t is string => !!t)));\r
  const [team, setTeam] = useState('All');\r
  const done = useRef<(() => void) | null>(null);\r
\r
  useLayoutEffect(() => {\r
    done.current?.();\r
    done.current = null;\r
  }, [team]);\r
\r
  const pick = (t: string) => {\r
    if (t === team) return;\r
    const doc = document as ViewDoc;\r
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setTeam(t);\r
    doc.startViewTransition(\r
      () =>\r
        new Promise<void>((resolve) => {\r
          done.current = resolve;\r
          setTeam(t);\r
        }),\r
    );\r
  };\r
\r
  const shown = people.map((p, i) => ({ p, i })).filter(({ p }) => team === 'All' || p.team === team);\r
\r
  return (\r
    <section className={\`team-grid \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--tg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="team-grid__inner">\r
        <header className="team-grid__head">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="team-grid__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="team-grid__title">{title}</h2>\r
            {text && <p className="team-grid__text">{text}</p>}\r
          </div>\r
          {filters && teams.length > 1 && (\r
            <div className="team-grid__filters" role="group" aria-label="Filter by team">\r
              {['All', ...teams].map((t) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={t} type="button" className="team-grid__filter" aria-pressed={t === team} onClick={() => pick(t)}>\r
                  {t}\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </header>\r
        <ul className="team-grid__grid">\r
          {shown.map(({ p, i }) => {\r
            const body = (\r
              <>\r
                <span className="team-grid__tile" style={{ background: p.photo ? undefined : i === 0 ? accent : TONES[(i - 1) % TONES.length] }}>\r
                  {p.photo ? <img className="team-grid__photo" src={p.photo} alt="" /> : <span className="team-grid__initials">{initials(p.name)}</span>}\r
                  <span className="team-grid__badge" aria-hidden="true">\r
                    ↗\r
                  </span>\r
                </span>\r
                <span className="team-grid__name">{p.name}</span>\r
                <span className="team-grid__role">{p.role}</span>\r
              </>\r
            );\r
            return (\r
              <li key={i} className="team-grid__card" style={{ viewTransitionName: \`\${uid}-p\${i}\` } as CSSProperties}>\r
                {p.href ? (\r
                  <a className="team-grid__link" href={p.href}>\r
                    {body}\r
                  </a>\r
                ) : (\r
                  <div className="team-grid__link">{body}</div>\r
                )}\r
              </li>\r
            );\r
          })}\r
          {hiringLabel && (\r
            <li className="team-grid__card" style={{ viewTransitionName: \`\${uid}-hiring\` } as CSSProperties}>\r
              <a className="team-grid__hiring" href={hiringHref}>\r
                <span className="team-grid__plus" aria-hidden="true" />\r
                <span className="team-grid__name">{hiringLabel}</span>\r
                {hiringText && <span className="team-grid__role">{hiringText}</span>}\r
              </a>\r
            </li>\r
          )}\r
        </ul>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};