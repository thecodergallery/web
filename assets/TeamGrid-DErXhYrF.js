var e=`import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import './TeamGrid.css';

export interface Person {
  name: string;
  role: string;
  /** Team name, used by the filter pills. */
  team?: string;
  /** Portrait. Without it the card shows initials on a flat colour. */
  photo?: string;
  /** Makes the card a link. */
  href?: string;
}

/**
 * TeamGrid — a team section. People cards with portraits or bold initials
 * on flat colour tiles, filter pills by team, and cards that glide to their
 * new places when you switch teams (View Transitions, where the browser has
 * them). Ends with a "we're hiring" card. Sizes itself to its own width.
 * Dark or light theme, flat colours. Zero dependencies.
 */
export interface TeamGridProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The people: { name, role, team?, photo?, href? }. */
  people?: Person[];
  /** Show filter pills for each team. */
  filters?: boolean;
  /** Title of the last card. Empty hides it. */
  hiringLabel?: string;
  hiringText?: string;
  hiringHref?: string;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour. It also tints the first tile. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const TONES = ['#c9c9cc', '#a9a9b0', '#e4e4e2', '#8f8f98', '#d6d6d3', '#b7b7bd'];
const initials = (name: string) =>
  name
    .split(/\\s+/)
    .filter((w) => /^[\\p{L}\\p{N}]/u.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');

type ViewDoc = Document & { startViewTransition?: (cb: () => Promise<void>) => unknown };

export default function TeamGrid({
  eyebrow = 'Team',
  title = 'The people behind the work.',
  text = 'A small team across three time zones. We design, build and answer your emails ourselves.',
  people = [
    { name: 'Maya Okafor', role: 'Founder, design', team: 'Design' },
    { name: 'Theo Lindqvist', role: 'Head of engineering', team: 'Engineering' },
    { name: 'Priya Raman', role: 'Product designer', team: 'Design' },
    { name: 'Daniel Ortiz', role: 'Frontend engineer', team: 'Engineering' },
    { name: 'Hana Sato', role: 'Customer success', team: 'Support' },
    { name: 'Sam Whitfield', role: 'Backend engineer', team: 'Engineering' },
    { name: 'Leila Haddad', role: 'Brand designer', team: 'Design' },
  ],
  filters = true,
  hiringLabel = "We're hiring",
  hiringText = 'Four open roles across design and engineering.',
  hiringHref = '#',
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
}: TeamGridProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const teams = Array.from(new Set(people.map((p) => p.team).filter((t): t is string => !!t)));
  const [team, setTeam] = useState('All');
  const done = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    done.current?.();
    done.current = null;
  }, [team]);

  const pick = (t: string) => {
    if (t === team) return;
    const doc = document as ViewDoc;
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setTeam(t);
    doc.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          done.current = resolve;
          setTeam(t);
        }),
    );
  };

  const shown = people.map((p, i) => ({ p, i })).filter(({ p }) => team === 'All' || p.team === team);

  return (
    <section id={id} data-mech="team-grid" className={\`team-grid \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--tg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="team-grid__inner">
        <header className="team-grid__head">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="team-grid__eyebrow">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="team-grid__title">{title}</h2>
            {text && <p className="team-grid__text">{text}</p>}
          </div>
          {filters && teams.length > 1 && (
            <div className="team-grid__filters" role="group" aria-label="Filter by team">
              {['All', ...teams].map((t) => (
                <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} key={t} type="button" className="team-grid__filter" aria-pressed={t === team} onClick={() => pick(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
        </header>
        <ul className="team-grid__grid">
          {shown.map(({ p, i }) => {
            const body = (
              <>
                <span data-m="seam flap" className="team-grid__tile" style={{ background: p.photo ? undefined : i === 0 ? accent : TONES[(i - 1) % TONES.length] }}>
                  {p.photo ? <img className="team-grid__photo" src={p.photo} alt="" /> : <span className="team-grid__initials">{initials(p.name)}</span>}
                  <span className="team-grid__badge" aria-hidden="true">
                    ↗
                  </span>
                </span>
                <span className="team-grid__name">{p.name}</span>
                <span className="team-grid__role">{p.role}</span>
              </>
            );
            return (
              <li data-m="pane" key={i} className="team-grid__card" style={{ viewTransitionName: \`\${uid}-p\${i}\` } as CSSProperties}>
                {p.href ? (
                  <a className="team-grid__link" href={p.href}>
                    {body}
                  </a>
                ) : (
                  <div className="team-grid__link">{body}</div>
                )}
              </li>
            );
          })}
          {hiringLabel && (
            <li data-m="pane" className="team-grid__card" style={{ viewTransitionName: \`\${uid}-hiring\` } as CSSProperties}>
              <a className="team-grid__hiring" href={hiringHref}>
                <span data-m="cap" className="team-grid__plus" aria-hidden="true" />
                <span className="team-grid__name">{hiringLabel}</span>
                {hiringText && <span className="team-grid__role">{hiringText}</span>}
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
`;export{e as default};