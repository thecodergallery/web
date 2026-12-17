var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';\r
import './CareersBoard.css';\r
\r
export type Workplace = 'remote' | 'hybrid' | 'onsite';\r
\r
export interface CareersRole {\r
  id: string;\r
  title: string;\r
  /** Team name; roles are grouped by it. */\r
  team: string;\r
  /** City or region, e.g. 'Lisbon' or 'Anywhere in Europe'. */\r
  location: string;\r
  workplace?: Workplace;\r
  /** e.g. 'Full-time', 'Contract'. */\r
  type?: string;\r
  /** Shown as written, e.g. '€70k–€85k'. */\r
  salary?: string;\r
  summary?: string;\r
  /** Bullet points under "What you'll do". */\r
  responsibilities?: string[];\r
  /** Where Apply goes. Without it the role says applications open soon. */\r
  href?: string;\r
}\r
\r
export interface CareersTeam {\r
  name: string;\r
  /** One line about the team, shown next to its roles. */\r
  blurb?: string;\r
}\r
\r
/**\r
 * CareersBoard — an open-roles section: a search box, team and location\r
 * chips and a remote-only switch, roles grouped under a team spine, and\r
 * native disclosure rows with the details and an apply link. Search\r
 * matches are swiped with a highlighter; the result count is announced\r
 * politely after you stop typing. Jade accent, zero dependencies\r
 * besides React.\r
 */\r
export interface CareersBoardProps {\r
  title?: string;\r
  /** Small label above the title. Defaults to the sample company, or 'Careers'. Empty hides it. */\r
  eyebrow?: string;\r
  description?: string;\r
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample roles. */\r
  note?: string;\r
  roles?: CareersRole[];\r
  /** Team order and blurbs. Teams used by roles but not listed are added after. */\r
  teams?: CareersTeam[];\r
  /** Link for people who don't see a fitting role. */\r
  openApplicationHref?: string;\r
  /** Text of each role's apply link. */\r
  applyLabel?: string;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
const WORKPLACE: Record<Workplace, string> = { remote: 'Remote', hybrid: 'Hybrid', onsite: 'On-site' };\r
const fold = (s: string) => s.toLocaleLowerCase('en');\r
\r
/** Splits text into plain parts and <mark> parts for every search term. */\r
function highlight(text: string, terms: string[], cls: string): ReactNode {\r
  if (!terms.length) return text;\r
  const low = fold(text);\r
  const hits: [number, number][] = [];\r
  for (const t of terms) {\r
    let i = low.indexOf(t);\r
    while (t && i !== -1) {\r
      hits.push([i, i + t.length]);\r
      i = low.indexOf(t, i + t.length);\r
    }\r
  }\r
  if (!hits.length) return text;\r
  hits.sort((a, b) => a[0] - b[0]);\r
  const merged: [number, number][] = [];\r
  for (const h of hits) {\r
    const last = merged[merged.length - 1];\r
    if (last && h[0] <= last[1]) last[1] = Math.max(last[1], h[1]);\r
    else merged.push([h[0], h[1]]);\r
  }\r
  const out: ReactNode[] = [];\r
  let at = 0;\r
  merged.forEach(([a, b], k) => {\r
    if (a > at) out.push(text.slice(at, a));\r
    out.push(\r
      <mark key={k} className={cls}>\r
        {text.slice(a, b)}\r
      </mark>,\r
    );\r
    at = b;\r
  });\r
  if (at < text.length) out.push(text.slice(at));\r
  return out;\r
}\r
\r
function Icon({ name }: { name: 'pin' | Workplace | 'clock' | 'coin' | 'search' | 'arrow' }) {\r
  const p = { viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;\r
  switch (name) {\r
    case 'pin':\r
      return (\r
        <svg {...p}>\r
          <path d="M8 14.5s4.8-4.3 4.8-8a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8 4.8 8z" />\r
          <circle cx="8" cy="6.4" r="1.7" />\r
        </svg>\r
      );\r
    case 'remote':\r
      return (\r
        <svg {...p}>\r
          <circle cx="8" cy="8" r="6.2" />\r
          <path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.6 3.8 2.6 6.2S9.8 12.5 8 14.2C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.8z" />\r
        </svg>\r
      );\r
    case 'hybrid':\r
      return (\r
        <svg {...p}>\r
          <path d="M1.8 7.4 6 3.8l4.2 3.6V13H1.8z" />\r
          <path d="M10.2 13h4V5.6h-4M12 8h.01M12 10.4h.01" />\r
        </svg>\r
      );\r
    case 'onsite':\r
      return (\r
        <svg {...p}>\r
          <path d="M3 14V2.5h7V14M10 6h3v8M1.5 14h13M5.5 5h2M5.5 8h2M5.5 11h2" />\r
        </svg>\r
      );\r
    case 'clock':\r
      return (\r
        <svg {...p}>\r
          <circle cx="8" cy="8" r="6.2" />\r
          <path d="M8 4.6V8l2.3 1.6" />\r
        </svg>\r
      );\r
    case 'coin':\r
      return (\r
        <svg {...p}>\r
          <ellipse cx="8" cy="5" rx="5.5" ry="2.4" />\r
          <path d="M2.5 5v6c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V5M2.5 8c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4" />\r
        </svg>\r
      );\r
    case 'search':\r
      return (\r
        <svg {...p} width={18} height={18}>\r
          <circle cx="7" cy="7" r="4.8" />\r
          <path d="m10.6 10.6 3.6 3.6" />\r
        </svg>\r
      );\r
    default:\r
      return (\r
        <svg {...p}>\r
          <path d="M3 8h10M9 4l4 4-4 4" />\r
        </svg>\r
      );\r
  }\r
}\r
\r
/* ---------- Sample data: an invented company and roles, not real openings ---------- */\r
const SAMPLE_TEAMS: CareersTeam[] = [\r
  { name: 'Engineering', blurb: 'Builds the product and the platform under it.' },\r
  { name: 'Design', blurb: 'Shapes how the product looks, reads and feels.' },\r
  { name: 'Customer', blurb: 'Helps customers succeed from day one.' },\r
  { name: 'Operations', blurb: 'Keeps the company running smoothly.' },\r
];\r
const SAMPLE_ROLES: CareersRole[] = [\r
  { id: 'fe', title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€70k–€85k', summary: 'Own the web app end to end, from component library to performance budgets.', responsibilities: ['Build features in React and TypeScript', 'Raise the bar on accessibility and speed', 'Review code and mentor two engineers'], href: '#apply-fe' },\r
  { id: 'be', title: 'Backend Engineer, Payments', team: 'Engineering', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', salary: '€65k–€80k', summary: 'Design the services that move money safely and on time.', responsibilities: ['Build and run payment services', 'Work with finance on reconciliation', 'Take part in a calm on-call rotation'], href: '#apply-be' },\r
  { id: 'sre', title: 'Site Reliability Engineer', team: 'Engineering', location: 'Berlin', workplace: 'onsite', type: 'Full-time', summary: 'Keep the platform fast and boring in the best way.', responsibilities: ['Improve monitoring and alerting', 'Automate deploys and recovery'], href: '#apply-sre' },\r
  { id: 'pd', title: 'Product Designer', team: 'Design', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€55k–€68k', summary: 'Turn rough problems into clear, tested flows.', responsibilities: ['Run quick research with customers', 'Design flows, prototypes and final screens', 'Grow the design system with engineering'], href: '#apply-pd' },\r
  { id: 'cd', title: 'Content Designer', team: 'Design', location: 'Anywhere in Europe', workplace: 'remote', type: 'Part-time', summary: 'Write the words in the product so people never feel lost.', href: '#apply-cd' },\r
  { id: 'cs', title: 'Customer Success Manager', team: 'Customer', location: 'Berlin', workplace: 'hybrid', type: 'Full-time', summary: 'Look after a group of customers and help them get more from the product.', responsibilities: ['Onboard new customers', 'Spot problems early and fix them with the team'], href: '#apply-cs' },\r
  { id: 'sup', title: 'Support Specialist (German speaking)', team: 'Customer', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', href: '#apply-sup' },\r
  { id: 'ops', title: 'People Operations Lead', team: 'Operations', location: 'Lisbon', workplace: 'onsite', type: 'Full-time', summary: 'Make hiring, onboarding and growth feel human.', href: '#apply-ops' },\r
];\r
\r
const NO_TEAMS: CareersTeam[] = [];\r
\r
export default function CareersBoard({\r
  title = 'Come build with us',\r
  eyebrow,\r
  description,\r
  note,\r
  roles = SAMPLE_ROLES,\r
  teams,\r
  openApplicationHref,\r
  applyLabel = 'Apply for this role',\r
  height,\r
  theme = 'dark',\r
  accent = '#22B07D',\r
  decoration = 'default',\r
  className = '',\r
}: CareersBoardProps) {\r
  const uid = useId();\r
  const sample = roles === SAMPLE_ROLES;\r
  const shownNote = note ?? (sample ? 'Sample data' : '');\r
  const kicker = eyebrow ?? (sample ? 'Careers at Fernbrook' : 'Careers');\r
  const desc = description ?? (sample ? 'Fernbrook is an invented company and these roles are sample data. Search by role or team, or narrow by place.' : '');\r
  const teamDefs = teams ?? (sample ? SAMPLE_TEAMS : NO_TEAMS);\r
  const openHref = openApplicationHref ?? (sample ? '#open-application' : undefined);\r
\r
  const [query, setQuery] = useState('');\r
  const [teamSel, setTeamSel] = useState<string[]>([]);\r
  const [placeSel, setPlaceSel] = useState<string[]>([]);\r
  const [remoteOnly, setRemoteOnly] = useState(false);\r
  const [announce, setAnnounce] = useState('');\r
  const [tick, setTick] = useState(0);\r
  const touched = useRef(false);\r
  const flip = useRef(false);\r
\r
  const teamList = useMemo(() => {\r
    const list: CareersTeam[] = teamDefs.filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i);\r
    for (const r of roles) if (!list.some((t) => t.name === r.team)) list.push({ name: r.team });\r
    return list.filter((t) => roles.some((r) => r.team === t.name));\r
  }, [teamDefs, roles]);\r
  const places = useMemo(() => [...new Set(roles.map((r) => r.location))], [roles]);\r
  const hasRemote = roles.some((r) => r.workplace === 'remote');\r
\r
  const terms = useMemo(\r
    () =>\r
      fold(query)\r
        .split(/\\s+/)\r
        .filter(Boolean)\r
        .filter((t, i, a) => a.indexOf(t) === i),\r
    [query],\r
  );\r
  const matches = useMemo(\r
    () =>\r
      roles.filter((r) => {\r
        if (teamSel.length && !teamSel.includes(r.team)) return false;\r
        if (placeSel.length && !placeSel.includes(r.location)) return false;\r
        if (remoteOnly && r.workplace !== 'remote') return false;\r
        const hay = fold(r.title + ' ' + r.team);\r
        return terms.every((t) => hay.includes(t));\r
      }),\r
    [roles, teamSel, placeSel, remoteOnly, terms],\r
  );\r
  const filtered = terms.length > 0 || teamSel.length > 0 || placeSel.length > 0 || remoteOnly;\r
  const countText = matches.length + (matches.length === 1 ? ' role' : ' roles') + (filtered ? ' match' + (matches.length === 1 ? 'es' : '') : '');\r
\r
  // Announce the count politely, once typing and clicking settle.\r
  useEffect(() => {\r
    if (!touched.current) return;\r
    const id = window.setTimeout(() => {\r
      flip.current = !flip.current;\r
      setAnnounce(countText + (filtered ? ', out of ' + roles.length + '.' : '.') + (flip.current ? '\\u00a0' : ''));\r
    }, 600);\r
    return () => window.clearTimeout(id);\r
  }, [countText, filtered, roles.length, tick]);\r
\r
  const change = (fn: () => void) => {\r
    touched.current = true;\r
    setTick((t) => t + 1);\r
    fn();\r
  };\r
  const clearAll = () =>\r
    change(() => {\r
      setQuery('');\r
      setTeamSel([]);\r
      setPlaceSel([]);\r
      setRemoteOnly(false);\r
    });\r
  const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);\r
\r
  const vars = { '--crb-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const titleId = uid + '-t';\r
  const searchId = uid + '-q';\r
  const groups = teamList.map((t) => ({ team: t, list: matches.filter((r) => r.team === t.name) })).filter((g) => g.list.length > 0);\r
\r
  return (\r
    <section className={'cg-crb ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className="cg-crb__head">\r
        <div className="cg-crb__intro">\r
          <div className="cg-crb__kicker">\r
            {kicker && <span className="cg-crb__eyebrow">{kicker}</span>}\r
            {shownNote && <span className="cg-crb__note">{shownNote}</span>}\r
          </div>\r
          <h2 id={titleId} className="cg-crb__title">\r
            {title}\r
          </h2>\r
          {desc && <p className="cg-crb__text">{desc}</p>}\r
        </div>\r
        <p className="cg-crb__total">\r
          <strong>{roles.length}</strong>\r
          <span>\r
            {(roles.length === 1 ? 'open role' : 'open roles') + (teamList.length ? ' in ' + teamList.length + (teamList.length === 1 ? ' team' : ' teams') : '')}\r
          </span>\r
        </p>\r
      </header>\r
\r
      {roles.length === 0 ? (\r
        <div className="cg-crb__none">\r
          <p className="cg-crb__none-title">No open roles right now.</p>\r
          <p className="cg-crb__none-text">New roles are posted here first. Check back soon.</p>\r
          {openHref && (\r
            <a className="cg-crb__apply" href={openHref}>\r
              Send an open application\r
              <Icon name="arrow" />\r
            </a>\r
          )}\r
        </div>\r
      ) : (\r
        <>\r
          <div className="cg-crb__panel">\r
            <div className="cg-crb__search">\r
              <label htmlFor={searchId} className="cg-crb__label">\r
                Search roles\r
              </label>\r
              <div className="cg-crb__field">\r
                <Icon name="search" />\r
                <input\r
                  id={searchId}\r
                  className="cg-crb__input"\r
                  type="search"\r
                  value={query}\r
                  placeholder="Try “design” or “engineer”"\r
                  autoComplete="off"\r
                  spellCheck={false}\r
                  onChange={(e) => {\r
                    const v = e.currentTarget.value;\r
                    change(() => setQuery(v));\r
                  }}\r
                />\r
              </div>\r
            </div>\r
            {teamList.length > 1 && (\r
              <div className="cg-crb__group" role="group" aria-labelledby={uid + '-gt'}>\r
                <span id={uid + '-gt'} className="cg-crb__label">\r
                  Team\r
                </span>\r
                <div className="cg-crb__chips">\r
                  {teamList.map((t) => (\r
                    <button key={t.name} type="button" className="cg-crb__chip" aria-pressed={teamSel.includes(t.name)} onClick={() => change(() => setTeamSel(toggleIn(teamSel, t.name)))}>\r
                      {t.name}\r
                      <span className="cg-crb__chip-n" aria-hidden="true">\r
                        {roles.filter((r) => r.team === t.name).length}\r
                      </span>\r
                    </button>\r
                  ))}\r
                </div>\r
              </div>\r
            )}\r
            {places.length > 1 && (\r
              <div className="cg-crb__group" role="group" aria-labelledby={uid + '-gl'}>\r
                <span id={uid + '-gl'} className="cg-crb__label">\r
                  Location\r
                </span>\r
                <div className="cg-crb__chips">\r
                  {places.map((p) => (\r
                    <button key={p} type="button" className="cg-crb__chip" aria-pressed={placeSel.includes(p)} onClick={() => change(() => setPlaceSel(toggleIn(placeSel, p)))}>\r
                      <Icon name="pin" />\r
                      {p}\r
                    </button>\r
                  ))}\r
                </div>\r
              </div>\r
            )}\r
            {hasRemote && (\r
              <label className="cg-crb__switch">\r
                <input\r
                  className="cg-crb__check"\r
                  type="checkbox"\r
                  checked={remoteOnly}\r
                  onChange={(e) => {\r
                    const v = e.currentTarget.checked;\r
                    change(() => setRemoteOnly(v));\r
                  }}\r
                />\r
                <span className="cg-crb__track" aria-hidden="true">\r
                  <span className="cg-crb__thumb" />\r
                </span>\r
                Remote only\r
              </label>\r
            )}\r
          </div>\r
\r
          <div className="cg-crb__status">\r
            <p className="cg-crb__count">{filtered ? 'Showing ' + matches.length + ' of ' + roles.length + (roles.length === 1 ? ' role' : ' roles') : 'Showing all ' + roles.length + (roles.length === 1 ? ' role' : ' roles')}</p>\r
            {filtered && (\r
              <button type="button" className="cg-crb__clear" onClick={clearAll}>\r
                Clear filters\r
              </button>\r
            )}\r
          </div>\r
\r
          {groups.length === 0 ? (\r
            <div className="cg-crb__none">\r
              <p className="cg-crb__none-title">{terms.length ? 'No roles match “' + query.trim() + '”' + (teamSel.length || placeSel.length || remoteOnly ? ' with these filters.' : '.') : 'No roles match these filters.'}</p>\r
              <p className="cg-crb__none-text">Try fewer words or clear the filters to see every role.</p>\r
              <div className="cg-crb__none-actions">\r
                <button type="button" className="cg-crb__clear" onClick={clearAll}>\r
                  Clear search and filters\r
                </button>\r
                {openHref && (\r
                  <a className="cg-crb__link" href={openHref}>\r
                    Send an open application\r
                  </a>\r
                )}\r
              </div>\r
            </div>\r
          ) : (\r
            <div className="cg-crb__groups">\r
              {groups.map(({ team, list }) => {\r
                return (\r
                  <div key={team.name} className="cg-crb__team">\r
                    <div className="cg-crb__spine">\r
                      <h3 className="cg-crb__team-name">\r
                        {highlight(team.name, terms, 'cg-crb__mark')}\r
                      </h3>\r
                      <p className="cg-crb__team-n">{list.length + (list.length === 1 ? ' role' : ' roles')}</p>\r
                      {team.blurb && <p className="cg-crb__team-blurb">{team.blurb}</p>}\r
                    </div>\r
                    <ul className="cg-crb__roles">\r
                      {list.map((r) => (\r
                        <li key={r.id} className="cg-crb__item">\r
                          <details className="cg-crb__role">\r
                            <summary className="cg-crb__sum">\r
                              <span className="cg-crb__sum-main">\r
                                <span className="cg-crb__role-title">{highlight(r.title, terms, 'cg-crb__mark')}</span>\r
                                <span className="cg-crb__facts">\r
                                  <span className="cg-crb__fact">\r
                                    <Icon name="pin" />\r
                                    {r.location}\r
                                  </span>\r
                                  {r.workplace && (\r
                                    <span className="cg-crb__fact" data-workplace={r.workplace}>\r
                                      <Icon name={r.workplace} />\r
                                      {WORKPLACE[r.workplace]}\r
                                    </span>\r
                                  )}\r
                                  {r.type && (\r
                                    <span className="cg-crb__fact">\r
                                      <Icon name="clock" />\r
                                      {r.type}\r
                                    </span>\r
                                  )}\r
                                  {r.salary && (\r
                                    <span className="cg-crb__fact">\r
                                      <Icon name="coin" />\r
                                      {r.salary}\r
                                    </span>\r
                                  )}\r
                                </span>\r
                              </span>\r
                              <span className="cg-crb__plus" aria-hidden="true" />\r
                            </summary>\r
                            <div className="cg-crb__detail">\r
                              {r.summary && <p className="cg-crb__summary">{r.summary}</p>}\r
                              {r.responsibilities && r.responsibilities.length > 0 && (\r
                                <>\r
                                  <p className="cg-crb__sub">What you’ll do</p>\r
                                  <ul className="cg-crb__duties">\r
                                    {r.responsibilities.map((d, k) => (\r
                                      <li key={k}>{d}</li>\r
                                    ))}\r
                                  </ul>\r
                                </>\r
                              )}\r
                              {r.href ? (\r
                                <a className="cg-crb__apply" href={r.href}>\r
                                  {applyLabel}\r
                                  <span className="cg-crb__sr">{': ' + r.title}</span>\r
                                  <Icon name="arrow" />\r
                                </a>\r
                              ) : (\r
                                <p className="cg-crb__soon">Applications open soon.</p>\r
                              )}\r
                            </div>\r
                          </details>\r
                        </li>\r
                      ))}\r
                    </ul>\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          )}\r
          {openHref && groups.length > 0 && (\r
            <p className="cg-crb__open">\r
              Don’t see your role?{' '}\r
              <a className="cg-crb__link" href={openHref}>\r
                Send an open application\r
              </a>\r
            </p>\r
          )}\r
        </>\r
      )}\r
      <p className="cg-crb__sr" role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};