var e=`import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-team-grid]{--tg-bg:var(--cg-bg, #121210);--tg-fg:var(--cg-fg, #ece8df);--tg-muted:var(--cg-muted, rgba(236,232,223,0.62));--tg-line:var(--cg-border, rgba(236,232,223,0.16))}\r
[data-team-grid][data-theme='light']{--tg-bg:var(--cg-bg, #fff5eb);--tg-fg:var(--cg-fg, #3a251e);--tg-muted:var(--cg-muted, rgba(18,18,16,0.62));--tg-line:var(--cg-border, rgba(18,18,16,0.14))}\r
[data-tg-filter]{font:inherit;font-size:14px}\r
[data-tg-filter]:hover{border-color:var(--tg-fg)}\r
[data-tg-filter][aria-pressed='true']{border-color:var(--tg-fg);background:var(--tg-fg);color:var(--tg-bg)}\r
[data-tg-filter]:focus-visible{outline:2px solid var(--cg-focus,var(--tg-fg));outline-offset:3px}\r
[data-tg-link],[data-tg-hiring]{display:flex;flex-direction:column;height:100%;color:inherit;text-decoration:none}\r
[data-tg-link]:focus-visible,[data-tg-hiring]:focus-visible{outline:2px solid var(--cg-focus,var(--tg-fg));outline-offset:4px;border-radius:18px}\r
[data-tg-card]:hover [data-tg-tile]{transform:translateY(-6px)}\r
[data-tg-card]:hover [data-tg-initials]{transform:translateY(-6px) scale(1.06);transform-origin:left bottom}\r
[data-tg-card]:hover [data-tg-photo]{filter:none}\r
a[data-tg-link]:hover [data-tg-badge]{opacity:1;transform:none}\r
[data-tg-hiring]:hover{border-color:var(--tg-accent)}\r
[data-tg-plus]::before,[data-tg-plus]::after{content:'';position:absolute;left:50%;top:50%;width:16px;height:2px;margin:-1px 0 0 -8px;background:var(--cg-ink, #121210)}\r
[data-tg-plus]::after{transform:rotate(90deg)}\r
[data-tg-hiring]:hover [data-tg-plus]{transform:rotate(90deg)}\r
[data-tg-hiring] [data-tg-name]{margin-top:0}\r
@container (min-width:640px){[data-tg-grid]{grid-template-columns:repeat(3,minmax(0,1fr))}}\r
@container (min-width:760px){[data-tg-head]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}\r
@container (min-width:960px){[data-tg-grid]{grid-template-columns:repeat(4,minmax(0,1fr))}}\r
@media (prefers-reduced-motion:reduce){[data-tg-tile],[data-tg-initials],[data-tg-badge],[data-tg-plus]{transition:none}}\`;\r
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
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
    <section\r
      data-team-grid=""\r
      className={\`[container-type:inline-size] bg-[var(--tg-bg)] text-[color:var(--tg-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--tg-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header data-tg-head="" className="grid gap-[28px] mb-[clamp(36px,5cqi,64px)]">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--tg-muted)]">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[12em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
            {text && <p className="max-w-[28em] m-[18px_0_0] text-[color:var(--tg-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
          </div>\r
          {filters && teams.length > 1 && (\r
            <div className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter by team">\r
              {['All', ...teams].map((t) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={t}\r
                  type="button"\r
                  data-tg-filter=""\r
                  className="h-[38px] p-[0_16px] [border:1px_solid_var(--tg-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"\r
                  aria-pressed={t === team}\r
                  onClick={() => pick(t)}\r
                >\r
                  {t}\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </header>\r
        <ul data-tg-grid="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[clamp(24px,3cqi,36px)_clamp(14px,2cqi,24px)] m-0 p-0 list-none">\r
          {shown.map(({ p, i }) => {\r
            const body = (\r
              <>\r
                <span\r
                  data-tg-tile=""\r
                  className="relative flex items-end aspect-[4/5] overflow-hidden rounded-[18px] text-[var(--cg-ink,#121210)] [transition:transform_0.45s_cubic-bezier(0.3,0.7,0.2,1)]"\r
                  style={{ background: p.photo ? undefined : i === 0 ? accent : TONES[(i - 1) % TONES.length] }}\r
                >\r
                  {p.photo ? (\r
                    <img\r
                      data-tg-photo=""\r
                      className="absolute inset-0 w-full h-full object-cover [filter:grayscale(1)] [transition:filter_0.45s]"\r
                      src={p.photo}\r
                      alt=""\r
                    />\r
                  ) : (\r
                    <span\r
                      data-tg-initials=""\r
                      className="p-[0_0_6%_9%] [font-size:clamp(3rem,9cqi,6rem)] font-bold leading-[0.8] tracking-[-0.06em] [transition:transform_0.45s_cubic-bezier(0.3,0.7,0.2,1)]"\r
                    >\r
                      {initials(p.name)}\r
                    </span>\r
                  )}\r
                  <span\r
                    data-tg-badge=""\r
                    className="absolute right-[12px] top-[12px] grid place-items-center w-[34px] h-[34px] rounded-full bg-[var(--cg-ink,#121210)] text-[var(--cg-paper,#ece8df)] [font-size:15px] opacity-[0] [transform:translateY(6px)_scale(0.8)] [transition:opacity_0.3s,transform_0.35s_cubic-bezier(0.3,0.7,0.2,1)]"\r
                    aria-hidden="true"\r
                  >\r
                    ↗\r
                  </span>\r
                </span>\r
                <span data-tg-name="" className="mt-[16px] [font-size:17px] font-medium tracking-[-0.01em]">\r
                  {p.name}\r
                </span>\r
                <span className="mt-[4px] text-[color:var(--tg-muted)] [font-size:15px] leading-[1.4]">{p.role}</span>\r
              </>\r
            );\r
            return (\r
              <li key={i} data-tg-card="" className="min-w-[0]" style={{ viewTransitionName: \`\${uid}-p\${i}\` } as CSSProperties}>\r
                {p.href ? (\r
                  <a data-tg-link="" href={p.href}>\r
                    {body}\r
                  </a>\r
                ) : (\r
                  <div data-tg-link="">{body}</div>\r
                )}\r
              </li>\r
            );\r
          })}\r
          {hiringLabel && (\r
            <li data-tg-card="" className="min-w-[0]" style={{ viewTransitionName: \`\${uid}-hiring\` } as CSSProperties}>\r
              <a\r
                data-tg-hiring=""\r
                className="box-border w-full justify-end aspect-[4/5] p-[9%] [border:1.5px_dashed_var(--tg-line)] rounded-[18px] [transition:border-color_0.3s,background-color_0.3s]"\r
                href={hiringHref}\r
              >\r
                <span\r
                  data-tg-plus=""\r
                  className="relative w-[44px] h-[44px] mb-[auto] rounded-full bg-[var(--tg-accent)] [transition:transform_0.45s_cubic-bezier(0.3,0.7,0.2,1)]"\r
                  aria-hidden="true"\r
                />\r
                <span data-tg-name="" className="mt-[16px] [font-size:17px] font-medium tracking-[-0.01em]">\r
                  {hiringLabel}\r
                </span>\r
                {hiringText && <span className="mt-[4px] text-[color:var(--tg-muted)] [font-size:15px] leading-[1.4]">{hiringText}</span>}\r
              </a>\r
            </li>\r
          )}\r
        </ul>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};