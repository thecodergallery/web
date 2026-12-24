var e=`import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='team-grid'] {
  --m-a: var(--tg-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='team-grid'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Seam: the split across a flap tile. */
[data-mech] [data-m~='seam'] {
  position: relative;
}
[data-mech] [data-m~='seam']::after {
  content: '';
  position: absolute;
  z-index: 1;
  inset: calc(50% - 1px) 0 auto;
  height: 2px;
  background: var(--m-ground);
  opacity: 0.55;
  pointer-events: none;
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-team-grid]{--tg-bg:var(--cg-bg, #0b0b0c);--tg-fg:var(--cg-fg, #f4f4f5);--tg-muted:var(--cg-muted, #a3a3ab);--tg-line:var(--cg-border, #2f2f35)}
[data-team-grid][data-theme='light']{--tg-bg:var(--cg-bg, #f0f0ef);--tg-fg:var(--cg-fg, #101011);--tg-muted:var(--cg-muted, #57575c);--tg-line:var(--cg-border, #d2d2d1)}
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
[data-tg-plus]::before,[data-tg-plus]::after{content:'';position:absolute;left:50%;top:50%;width:16px;height:2px;margin:-1px 0 0 -8px;background:var(--cg-ink, #101011)}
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
    <section id={id} data-mech="team-grid"
      data-team-grid=""
      className={\`[container-type:inline-size] bg-[var(--tg-bg)] text-[color:var(--tg-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--tg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header data-tg-head="" className="grid gap-[28px] mb-[clamp(36px,5cqi,64px)]">
          <div>
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--tg-muted)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="max-w-[12em] m-[18px_0_0] [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
            {text && <p className="max-w-[28em] m-[18px_0_0] text-[color:var(--tg-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
          </div>
          {filters && teams.length > 1 && (
            <div className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter by team">
              {['All', ...teams].map((t) => (
                <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  key={t}
                  type="button"
                  data-tg-filter=""
                  className="h-[38px] p-[0_16px] [border:1px_solid_var(--tg-line)] rounded-[10px] bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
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
                <span data-m="seam flap"
                  data-tg-tile=""
                  className="relative flex items-end aspect-[4/5] overflow-hidden rounded-[16px] text-[var(--cg-ink,#101011)] [transition:transform_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"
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
                      className="p-[0_0_6%_9%] [font-size:clamp(3rem,9cqi,6rem)] font-bold leading-[0.8] tracking-[-0.06em] [transition:transform_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"
                    >
                      {initials(p.name)}
                    </span>
                  )}
                  <span
                    data-tg-badge=""
                    className="absolute right-[12px] top-[12px] grid place-items-center w-[34px] h-[34px] rounded-full bg-[var(--cg-ink,#101011)] text-[var(--cg-paper,#f4f4f5)] [font-size:15px] opacity-[0] [transform:translateY(6px)_scale(0.8)] [transition:opacity_0.3s,transform_0.35s_cubic-bezier(0.2,0.8,0.2,1)]"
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
              <li data-m="pane" key={i} data-tg-card="" className="min-w-[0]" style={{ viewTransitionName: \`\${uid}-p\${i}\` } as CSSProperties}>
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
            <li data-m="pane" data-tg-card="" className="min-w-[0]" style={{ viewTransitionName: \`\${uid}-hiring\` } as CSSProperties}>
              <a
                data-tg-hiring=""
                className="box-border w-full justify-end aspect-[4/5] p-[9%] [border:1.5px_dashed_var(--tg-line)] rounded-[16px] [transition:border-color_0.3s,background-color_0.3s]"
                href={hiringHref}
              >
                <span data-m="cap"
                  data-tg-plus=""
                  className="relative w-[44px] h-[44px] mb-[auto] rounded-full bg-[var(--tg-accent)] [transition:transform_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};