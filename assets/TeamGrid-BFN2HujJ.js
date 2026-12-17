var e=`import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-team-grid]{--tg-bg:var(--cg-bg, #121210);--tg-fg:var(--cg-fg, #ece8df);--tg-muted:var(--cg-muted, rgba(236,232,223,0.62));--tg-line:var(--cg-border, rgba(236,232,223,0.16))}
[data-team-grid][data-theme='light']{--tg-bg:var(--cg-bg, #fff5eb);--tg-fg:var(--cg-fg, #3a251e);--tg-muted:var(--cg-muted, rgba(18,18,16,0.62));--tg-line:var(--cg-border, rgba(18,18,16,0.14))}
[data-tg-filter]{font:inherit;font-size:14px}
[data-tg-filter]:hover{border-color:var(--tg-fg)}
[data-tg-filter][aria-pressed='true']{border-color:var(--tg-fg);background:var(--tg-fg);color:var(--tg-bg)}
[data-tg-filter]:focus-visible{outline:2px solid var(--cg-focus,var(--tg-fg));outline-offset:3px}
[data-tg-link],[data-tg-hiring]{display:flex;flex-direction:column;height:100%;color:inherit;text-decoration:none}
[data-tg-link]:focus-visible,[data-tg-hiring]:focus-visible{outline:2px solid var(--cg-focus,var(--tg-fg));outline-offset:4px;border-radius:18px}
[data-tg-card]:hover [data-tg-tile]{transform:translateY(-6px)}
[data-tg-card]:hover [data-tg-initials]{transform:translateY(-6px) scale(1.06);transform-origin:left bottom}
[data-tg-card]:hover [data-tg-photo]{filter:none}
a[data-tg-link]:hover [data-tg-badge]{opacity:1;transform:none}
[data-tg-hiring]:hover{border-color:var(--tg-accent)}
[data-tg-plus]::before,[data-tg-plus]::after{content:'';position:absolute;left:50%;top:50%;width:16px;height:2px;margin:-1px 0 0 -8px;background:var(--cg-ink, #121210)}
[data-tg-plus]::after{transform:rotate(90deg)}
[data-tg-hiring]:hover [data-tg-plus]{transform:rotate(90deg)}
[data-tg-hiring] [data-tg-name]{margin-top:0}
@container (min-width:640px){[data-tg-grid]{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (min-width:760px){[data-tg-head]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}
@container (min-width:960px){[data-tg-grid]{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){[data-tg-tile],[data-tg-initials],[data-tg-badge],[data-tg-plus]{transition:none}}\`;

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
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
  className?: string;
}

const TONES = ['#D98E6E', '#8FA3B8', '#D9C27A', '#A99BC4', '#C9B8A6', '#9BB8B0'];
const initials = (name: string) =>
  name
    .split(/\\s+/)
    .filter(Boolean)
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
  theme = 'light', // 'dark' | 'light'
  accent = '#FF9C78',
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
    <section
      data-team-grid=""
      className={\`[container-type:inline-size] bg-[var(--tg-bg)] text-[color:var(--tg-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--tg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header data-tg-head="" className="grid gap-[28px] mb-[clamp(36px,5cqi,64px)]">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--tg-muted)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[12em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
            {text && <p className="max-w-[28em] m-[18px_0_0] text-[color:var(--tg-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
          </div>
          {filters && teams.length > 1 && (
            <div className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter by team">
              {['All', ...teams].map((t) => (
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={t}
                  type="button"
                  data-tg-filter=""
                  className="h-[38px] p-[0_16px] [border:1px_solid_var(--tg-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                  aria-pressed={t === team}
                  onClick={() => pick(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </header>
        <ul data-tg-grid="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[clamp(24px,3cqi,36px)_clamp(14px,2cqi,24px)] m-0 p-0 list-none">
          {shown.map(({ p, i }) => {
            const body = (
              <>
                <span
                  data-tg-tile=""
                  className="relative flex items-end aspect-[4/5] overflow-hidden rounded-[18px] text-[var(--cg-ink,#121210)] [transition:transform_0.45s_cubic-bezier(0.3,0.7,0.2,1)]"
                  style={{ background: p.photo ? undefined : i === 0 ? accent : TONES[(i - 1) % TONES.length] }}
                >
                  {p.photo ? (
                    <img
                      data-tg-photo=""
                      className="absolute inset-0 w-full h-full object-cover [filter:grayscale(1)] [transition:filter_0.45s]"
                      src={p.photo}
                      alt=""
                    />
                  ) : (
                    <span
                      data-tg-initials=""
                      className="p-[0_0_6%_9%] [font-size:clamp(3rem,9cqi,6rem)] font-bold leading-[0.8] tracking-[-0.06em] [transition:transform_0.45s_cubic-bezier(0.3,0.7,0.2,1)]"
                    >
                      {initials(p.name)}
                    </span>
                  )}
                  <span
                    data-tg-badge=""
                    className="absolute right-[12px] top-[12px] grid place-items-center w-[34px] h-[34px] rounded-full bg-[var(--cg-ink,#121210)] text-[var(--cg-paper,#ece8df)] [font-size:15px] opacity-[0] [transform:translateY(6px)_scale(0.8)] [transition:opacity_0.3s,transform_0.35s_cubic-bezier(0.3,0.7,0.2,1)]"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
                <span data-tg-name="" className="mt-[16px] [font-size:17px] font-medium tracking-[-0.01em]">
                  {p.name}
                </span>
                <span className="mt-[4px] text-[color:var(--tg-muted)] [font-size:15px] leading-[1.4]">{p.role}</span>
              </>
            );
            return (
              <li key={i} data-tg-card="" className="min-w-[0]" style={{ viewTransitionName: \`\${uid}-p\${i}\` } as CSSProperties}>
                {p.href ? (
                  <a data-tg-link="" href={p.href}>
                    {body}
                  </a>
                ) : (
                  <div data-tg-link="">{body}</div>
                )}
              </li>
            );
          })}
          {hiringLabel && (
            <li data-tg-card="" className="min-w-[0]" style={{ viewTransitionName: \`\${uid}-hiring\` } as CSSProperties}>
              <a
                data-tg-hiring=""
                className="box-border w-full justify-end aspect-[4/5] p-[9%] [border:1.5px_dashed_var(--tg-line)] rounded-[18px] [transition:border-color_0.3s,background-color_0.3s]"
                href={hiringHref}
              >
                <span
                  data-tg-plus=""
                  className="relative w-[44px] h-[44px] mb-[auto] rounded-full bg-[var(--tg-accent)] [transition:transform_0.45s_cubic-bezier(0.3,0.7,0.2,1)]"
                  aria-hidden="true"
                />
                <span data-tg-name="" className="mt-[16px] [font-size:17px] font-medium tracking-[-0.01em]">
                  {hiringLabel}
                </span>
                {hiringText && <span className="mt-[4px] text-[color:var(--tg-muted)] [font-size:15px] leading-[1.4]">{hiringText}</span>}
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
`;export{e as default};