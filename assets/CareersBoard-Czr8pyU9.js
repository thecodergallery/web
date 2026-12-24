var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import './CareersBoard.css';

export type Workplace = 'remote' | 'hybrid' | 'onsite';

export interface CareersRole {
  id: string;
  title: string;
  /** Team name; roles are grouped by it. */
  team: string;
  /** City or region, e.g. 'Lisbon' or 'Anywhere in Europe'. */
  location: string;
  workplace?: Workplace;
  /** e.g. 'Full-time', 'Contract'. */
  type?: string;
  /** Shown as written, e.g. '€70k–€85k'. */
  salary?: string;
  summary?: string;
  /** Bullet points under "What you'll do". */
  responsibilities?: string[];
  /** Where Apply goes. Without it the role says applications open soon. */
  href?: string;
}

export interface CareersTeam {
  name: string;
  /** One line about the team, shown next to its roles. */
  blurb?: string;
}

/**
 * CareersBoard — an open-roles section: a search box, team and location
 * chips and a remote-only switch, roles grouped under a team spine, and
 * native disclosure rows with the details and an apply link. Search
 * matches are swiped with a highlighter; the result count is announced
 * politely after you stop typing. Flat black and white with one accent, zero dependencies
 * besides React.
 */
export interface CareersBoardProps {
  /** Hint inside the search field. */
  searchPlaceholder?: string;
  title?: string;
  /** Small label above the title. Defaults to the sample company, or 'Careers'. Empty hides it. */
  eyebrow?: string;
  description?: string;
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample roles. */
  note?: string;
  roles?: CareersRole[];
  /** Team order and blurbs. Teams used by roles but not listed are added after. */
  teams?: CareersTeam[];
  /** Link for people who don't see a fitting role. */
  openApplicationHref?: string;
  /** Text of each role's apply link. */
  applyLabel?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated Has no effect: the board no longer draws a decorative background. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const WORKPLACE: Record<Workplace, string> = { remote: 'Remote', hybrid: 'Hybrid', onsite: 'On-site' };
const fold = (s: string) => s.toLocaleLowerCase('en');

/** Splits text into plain parts and <mark> parts for every search term. */
function highlight(text: string, terms: string[], cls: string): ReactNode {
  if (!terms.length) return text;
  const low = fold(text);
  const hits: [number, number][] = [];
  for (const t of terms) {
    let i = low.indexOf(t);
    while (t && i !== -1) {
      hits.push([i, i + t.length]);
      i = low.indexOf(t, i + t.length);
    }
  }
  if (!hits.length) return text;
  hits.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const h of hits) {
    const last = merged[merged.length - 1];
    if (last && h[0] <= last[1]) last[1] = Math.max(last[1], h[1]);
    else merged.push([h[0], h[1]]);
  }
  const out: ReactNode[] = [];
  let at = 0;
  merged.forEach(([a, b], k) => {
    if (a > at) out.push(text.slice(at, a));
    out.push(
      <mark key={k} className={cls}>
        {text.slice(a, b)}
      </mark>,
    );
    at = b;
  });
  if (at < text.length) out.push(text.slice(at));
  return out;
}

function Icon({ name }: { name: 'pin' | Workplace | 'clock' | 'coin' | 'search' | 'arrow' }) {
  const p = { viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
  switch (name) {
    case 'pin':
      return (
        <svg {...p}>
          <path d="M8 14.5s4.8-4.3 4.8-8a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8 4.8 8z" />
          <circle cx="8" cy="6.4" r="1.7" />
        </svg>
      );
    case 'remote':
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.2" />
          <path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.6 3.8 2.6 6.2S9.8 12.5 8 14.2C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.8z" />
        </svg>
      );
    case 'hybrid':
      return (
        <svg {...p}>
          <path d="M1.8 7.4 6 3.8l4.2 3.6V13H1.8z" />
          <path d="M10.2 13h4V5.6h-4M12 8h.01M12 10.4h.01" />
        </svg>
      );
    case 'onsite':
      return (
        <svg {...p}>
          <path d="M3 14V2.5h7V14M10 6h3v8M1.5 14h13M5.5 5h2M5.5 8h2M5.5 11h2" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.2" />
          <path d="M8 4.6V8l2.3 1.6" />
        </svg>
      );
    case 'coin':
      return (
        <svg {...p}>
          <ellipse cx="8" cy="5" rx="5.5" ry="2.4" />
          <path d="M2.5 5v6c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V5M2.5 8c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4" />
        </svg>
      );
    case 'search':
      return (
        <svg {...p} width={18} height={18}>
          <circle cx="7" cy="7" r="4.8" />
          <path d="m10.6 10.6 3.6 3.6" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      );
  }
}

/* ---------- Sample data: an invented company and roles, not real openings ---------- */
const SAMPLE_TEAMS: CareersTeam[] = [
  { name: 'Engineering', blurb: 'Builds the product and the platform under it.' },
  { name: 'Design', blurb: 'Shapes how the product looks, reads and feels.' },
  { name: 'Customer', blurb: 'Helps customers succeed from day one.' },
  { name: 'Operations', blurb: 'Keeps the company running smoothly.' },
];
const SAMPLE_ROLES: CareersRole[] = [
  { id: 'fe', title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€70k–€85k', summary: 'Own the web app end to end, from component library to performance budgets.', responsibilities: ['Build features in React and TypeScript', 'Raise the bar on accessibility and speed', 'Review code and mentor two engineers'], href: '#apply-fe' },
  { id: 'be', title: 'Backend Engineer, Payments', team: 'Engineering', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', salary: '€65k–€80k', summary: 'Design the services that move money safely and on time.', responsibilities: ['Build and run payment services', 'Work with finance on reconciliation', 'Take part in a calm on-call rotation'], href: '#apply-be' },
  { id: 'sre', title: 'Site Reliability Engineer', team: 'Engineering', location: 'Berlin', workplace: 'onsite', type: 'Full-time', summary: 'Keep the platform fast and boring in the best way.', responsibilities: ['Improve monitoring and alerting', 'Automate deploys and recovery'], href: '#apply-sre' },
  { id: 'pd', title: 'Product Designer', team: 'Design', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€55k–€68k', summary: 'Turn rough problems into clear, tested flows.', responsibilities: ['Run quick research with customers', 'Design flows, prototypes and final screens', 'Grow the design system with engineering'], href: '#apply-pd' },
  { id: 'cd', title: 'Content Designer', team: 'Design', location: 'Anywhere in Europe', workplace: 'remote', type: 'Part-time', summary: 'Write the words in the product so people never feel lost.', href: '#apply-cd' },
  { id: 'cs', title: 'Customer Success Manager', team: 'Customer', location: 'Berlin', workplace: 'hybrid', type: 'Full-time', summary: 'Look after a group of customers and help them get more from the product.', responsibilities: ['Onboard new customers', 'Spot problems early and fix them with the team'], href: '#apply-cs' },
  { id: 'sup', title: 'Support Specialist (German speaking)', team: 'Customer', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', href: '#apply-sup' },
  { id: 'ops', title: 'People Operations Lead', team: 'Operations', location: 'Lisbon', workplace: 'onsite', type: 'Full-time', summary: 'Make hiring, onboarding and growth feel human.', href: '#apply-ops' },
];

const NO_TEAMS: CareersTeam[] = [];

export default function CareersBoard({
  searchPlaceholder = 'Search roles',
  title = 'Come build with us',
  eyebrow,
  description,
  note,
  roles = SAMPLE_ROLES,
  teams,
  openApplicationHref,
  applyLabel = 'Apply for this role',
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: CareersBoardProps) {
  const uid = useId();
  const sample = roles === SAMPLE_ROLES;
  const shownNote = note ?? (sample ? 'Sample data' : '');
  const kicker = eyebrow ?? (sample ? 'Careers at Fernbrook' : 'Careers');
  const desc = description ?? (sample ? 'Fernbrook is an invented company and these roles are sample data. Search by role or team, or narrow by place.' : '');
  const teamDefs = teams ?? (sample ? SAMPLE_TEAMS : NO_TEAMS);
  const openHref = openApplicationHref ?? (sample ? '#open-application' : undefined);

  const [query, setQuery] = useState('');
  const [teamSel, setTeamSel] = useState<string[]>([]);
  const [placeSel, setPlaceSel] = useState<string[]>([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [announce, setAnnounce] = useState('');
  const [tick, setTick] = useState(0);
  const touched = useRef(false);
  const flip = useRef(false);

  const teamList = useMemo(() => {
    const list: CareersTeam[] = teamDefs.filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i);
    for (const r of roles) if (!list.some((t) => t.name === r.team)) list.push({ name: r.team });
    return list.filter((t) => roles.some((r) => r.team === t.name));
  }, [teamDefs, roles]);
  const places = useMemo(() => [...new Set(roles.map((r) => r.location))], [roles]);
  const hasRemote = roles.some((r) => r.workplace === 'remote');

  const terms = useMemo(
    () =>
      fold(query)
        .split(/\\s+/)
        .filter(Boolean)
        .filter((t, i, a) => a.indexOf(t) === i),
    [query],
  );
  const matches = useMemo(
    () =>
      roles.filter((r) => {
        if (teamSel.length && !teamSel.includes(r.team)) return false;
        if (placeSel.length && !placeSel.includes(r.location)) return false;
        if (remoteOnly && r.workplace !== 'remote') return false;
        const hay = fold(r.title + ' ' + r.team);
        return terms.every((t) => hay.includes(t));
      }),
    [roles, teamSel, placeSel, remoteOnly, terms],
  );
  const filtered = terms.length > 0 || teamSel.length > 0 || placeSel.length > 0 || remoteOnly;
  const countText = matches.length + (matches.length === 1 ? ' role' : ' roles') + (filtered ? ' match' + (matches.length === 1 ? 'es' : '') : '');

  // Announce the count politely, once typing and clicking settle.
  useEffect(() => {
    if (!touched.current) return;
    const id = window.setTimeout(() => {
      flip.current = !flip.current;
      setAnnounce(countText + (filtered ? ', out of ' + roles.length + '.' : '.') + (flip.current ? '\\u00a0' : ''));
    }, 600);
    return () => window.clearTimeout(id);
  }, [countText, filtered, roles.length, tick]);

  const change = (fn: () => void) => {
    touched.current = true;
    setTick((t) => t + 1);
    fn();
  };
  const clearAll = () => {
    // The clear button disappears, so carry on from the search field.
    document.getElementById(searchId)?.focus();
    change(() => {
      setQuery('');
      setTeamSel([]);
      setPlaceSel([]);
      setRemoteOnly(false);
    });
  };
  const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const vars = { '--crb-accent-prop': accent, minHeight: height } as CSSProperties;
  const titleId = uid + '-t';
  const searchId = uid + '-q';
  const groups = teamList.map((t) => ({ team: t, list: matches.filter((r) => r.team === t.name) })).filter((g) => g.list.length > 0);

  return (
    <section id={anchor} data-mech="careers-board" className={'cg-crb ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <header className="cg-crb__head">
        <div className="cg-crb__intro">
          <div className="cg-crb__kicker">
            {kicker && <span className="cg-crb__eyebrow">{kicker}</span>}
            {shownNote && <span data-m="tag" className="cg-crb__note">{shownNote}</span>}
          </div>
          <h2 id={titleId} className="cg-crb__title">
            {title}
          </h2>
          {desc && <p className="cg-crb__text">{desc}</p>}
        </div>
        <p className="cg-crb__total">
          <strong>{roles.length}</strong>
          <span>
            {(roles.length === 1 ? 'open role' : 'open roles') + (teamList.length ? ' in ' + teamList.length + (teamList.length === 1 ? ' team' : ' teams') : '')}
          </span>
        </p>
      </header>

      {roles.length === 0 ? (
        <div className="cg-crb__none">
          <p className="cg-crb__none-title">No open roles right now.</p>
          <p className="cg-crb__none-text">New roles are posted here first. Check back soon.</p>
          {openHref && (
            <a data-m="main" className="cg-crb__apply" href={openHref}>
              Send an open application
              <Icon name="arrow" />
            </a>
          )}
        </div>
      ) : (
        <>
          <div data-m="pane" className="cg-crb__panel">
            <div className="cg-crb__search">
              <label htmlFor={searchId} className="cg-crb__label">
                Search roles
              </label>
              <div className="cg-crb__field">
                <Icon name="search" />
                <input data-m="well"
                  id={searchId}
                  className="cg-crb__input"
                  type="search"
                  value={query}
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => {
                    const v = e.currentTarget.value;
                    change(() => setQuery(v));
                  }}
                />
              </div>
            </div>
            {teamList.length > 1 && (
              <div className="cg-crb__group" role="group" aria-labelledby={uid + '-gt'}>
                <span id={uid + '-gt'} className="cg-crb__label">
                  Team
                </span>
                <div className="cg-crb__chips">
                  {teamList.map((t) => (
                    <button data-m="key" key={t.name} type="button" className="cg-crb__chip" aria-pressed={teamSel.includes(t.name)} onClick={() => change(() => setTeamSel(toggleIn(teamSel, t.name)))}>
                      {t.name}
                      <span className="cg-crb__chip-n" aria-hidden="true">
                        {roles.filter((r) => r.team === t.name).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {places.length > 1 && (
              <div className="cg-crb__group" role="group" aria-labelledby={uid + '-gl'}>
                <span id={uid + '-gl'} className="cg-crb__label">
                  Location
                </span>
                <div className="cg-crb__chips">
                  {places.map((p) => (
                    <button data-m="key" key={p} type="button" className="cg-crb__chip" aria-pressed={placeSel.includes(p)} onClick={() => change(() => setPlaceSel(toggleIn(placeSel, p)))}>
                      <Icon name="pin" />
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {hasRemote && (
              <label className="cg-crb__switch">
                <input
                  className="cg-crb__check"
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => {
                    const v = e.currentTarget.checked;
                    change(() => setRemoteOnly(v));
                  }}
                />
                <span data-m="lever" className="cg-crb__track" aria-hidden="true">
                  <span data-m="knob" className="cg-crb__thumb" />
                </span>
                Remote only
              </label>
            )}
          </div>

          <div className="cg-crb__status">
            <p className="cg-crb__count">{filtered ? 'Showing ' + matches.length + ' of ' + roles.length + (roles.length === 1 ? ' role' : ' roles') : 'Showing all ' + roles.length + (roles.length === 1 ? ' role' : ' roles')}</p>
            {filtered && (
              <button data-m="key" type="button" className="cg-crb__clear" onClick={clearAll}>
                Clear filters
              </button>
            )}
          </div>

          {groups.length === 0 ? (
            <div className="cg-crb__none">
              <p className="cg-crb__none-title">{terms.length ? 'No roles match “' + query.trim() + '”' + (teamSel.length || placeSel.length || remoteOnly ? ' with these filters.' : '.') : 'No roles match these filters.'}</p>
              <p className="cg-crb__none-text">Try fewer words or clear the filters to see every role.</p>
              <div className="cg-crb__none-actions">
                <button data-m="key" type="button" className="cg-crb__clear" onClick={clearAll}>
                  Clear search and filters
                </button>
                {openHref && (
                  <a className="cg-crb__link" href={openHref}>
                    Send an open application
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div data-m="pane" className="cg-crb__groups">
              {groups.map(({ team, list }) => {
                return (
                  <div key={team.name} className="cg-crb__team">
                    <div className="cg-crb__spine">
                      <h3 className="cg-crb__team-name">
                        {highlight(team.name, terms, 'cg-crb__mark')}
                      </h3>
                      <p className="cg-crb__team-n">{list.length + (list.length === 1 ? ' role' : ' roles')}</p>
                      {team.blurb && <p className="cg-crb__team-blurb">{team.blurb}</p>}
                    </div>
                    <ul className="cg-crb__roles">
                      {list.map((r) => (
                        <li key={r.id} className="cg-crb__item">
                          <details className="cg-crb__role">
                            <summary className="cg-crb__sum">
                              <span className="cg-crb__sum-main">
                                <span className="cg-crb__role-title">{highlight(r.title, terms, 'cg-crb__mark')}</span>
                                <span className="cg-crb__facts">
                                  <span className="cg-crb__fact">
                                    <Icon name="pin" />
                                    {r.location}
                                  </span>
                                  {r.workplace && (
                                    <span className="cg-crb__fact" data-workplace={r.workplace}>
                                      <Icon name={r.workplace} />
                                      {WORKPLACE[r.workplace]}
                                    </span>
                                  )}
                                  {r.type && (
                                    <span className="cg-crb__fact">
                                      <Icon name="clock" />
                                      {r.type}
                                    </span>
                                  )}
                                  {r.salary && (
                                    <span className="cg-crb__fact">
                                      <Icon name="coin" />
                                      {r.salary}
                                    </span>
                                  )}
                                </span>
                              </span>
                              <span data-m="cap" className="cg-crb__plus" aria-hidden="true" />
                            </summary>
                            <div data-m="hatch" className="cg-crb__detail">
                              {r.summary && <p className="cg-crb__summary">{r.summary}</p>}
                              {r.responsibilities && r.responsibilities.length > 0 && (
                                <>
                                  <p className="cg-crb__sub">What you’ll do</p>
                                  <ul className="cg-crb__duties">
                                    {r.responsibilities.map((d, k) => (
                                      <li key={k}>{d}</li>
                                    ))}
                                  </ul>
                                </>
                              )}
                              {r.href ? (
                                <a data-m="main" className="cg-crb__apply" href={r.href}>
                                  {applyLabel}
                                  <span className="cg-crb__sr">{': ' + r.title}</span>
                                  <Icon name="arrow" />
                                </a>
                              ) : (
                                <p className="cg-crb__soon">Applications open soon.</p>
                              )}
                            </div>
                          </details>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
          {openHref && groups.length > 0 && (
            <p data-m="pill" className="cg-crb__open">
              Don’t see your role?{' '}
              <a className="cg-crb__link" href={openHref}>
                Send an open application
              </a>
            </p>
          )}
        </>
      )}
      <p className="cg-crb__sr" role="status" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
`;export{e as default};