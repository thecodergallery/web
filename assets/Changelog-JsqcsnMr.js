var e=`import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-changelog]{--cl-bg:var(--cg-bg, #121210);--cl-fg:var(--cg-fg, #ece8df);--cl-muted:var(--cg-muted, rgba(236,232,223,0.62));--cl-line:var(--cg-border, rgba(236,232,223,0.14));--cl-improved:#8fa3b8;--cl-fixed:#d98e6e}
[data-changelog][data-theme='light']{--cl-bg:var(--cg-bg, #f4f1ea);--cl-fg:var(--cg-fg, #121210);--cl-muted:var(--cg-muted, rgba(18,18,16,0.62));--cl-line:var(--cg-border, rgba(18,18,16,0.12))}
[data-cl-pill]{font:inherit;font-size:14px}
[data-cl-pill][data-kind='new']::before,[data-cl-pill][data-kind='improved']::before,[data-cl-pill][data-kind='fixed']::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--cl-accent)}
[data-cl-pill][data-kind='improved']::before{background:var(--cl-improved)}
[data-cl-pill][data-kind='fixed']::before{background:var(--cl-fixed)}
[data-cl-pill][aria-pressed='true']{border-color:var(--cl-fg);background:var(--cl-fg);color:var(--cl-bg)}
[data-cl-pill]:focus-visible,[data-cl-nav-item]:focus-visible{outline:2px solid var(--cg-focus,var(--cl-fg));outline-offset:2px}
[data-cl-nav-item]::before{content:'';position:absolute;top:50%;left:-15px;width:2px;height:0;background:var(--cl-accent);transform:translateY(-50%);transition:height 0.3s cubic-bezier(0.2,0.8,0.2,1)}
[data-cl-nav-item]:hover{color:var(--cl-fg)}
[data-cl-nav-item][aria-current='true']{background:var(--cl-line);color:var(--cl-fg)}
[data-cl-nav-item][aria-current='true']::before{height:60%}
[data-cl-release][data-seen]{opacity:1;transform:none}
[data-cl-release]:first-child{padding-top:0;border-top:0}
[data-cl-version][data-latest]{border-color:var(--cl-accent);background:var(--cl-accent);color:var(--cg-ink, #121210)}
[data-cl-change]{animation:changelog-in 0.4s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(var(--k) * 50ms)}
@keyframes changelog-in{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
[data-cl-badge][data-type='improved']{background:var(--cl-improved)}
[data-cl-badge][data-type='fixed']{background:var(--cl-fixed)}
@container (min-width:860px){[data-cl-layout][data-nav]{grid-template-columns:200px minmax(0,1fr);gap:56px}[data-cl-nav]{display:block;position:sticky;top:32px;align-self:start}}
@media (prefers-reduced-motion:reduce){[data-cl-release]{opacity:1;transform:none;transition:none}[data-cl-change]{animation:none}}\`;

export type ChangeType = 'new' | 'improved' | 'fixed';

export interface Change {
  type: ChangeType;
  text: string;
}

export interface Release {
  version: string;
  date: string;
  title?: string;
  summary?: string;
  changes: Change[];
}

/**
 * Changelog — a release notes section. Each version with its date, a short
 * summary and its changes marked New, Improved or Fixed. Pills filter by
 * kind, releases fade up as they scroll in, and on wide screens a sticky
 * list of versions follows along and jumps to any release. Sizes itself to
 * its own width. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface ChangelogProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Newest first: { version, date, title?, summary?, changes: { type, text }[] }. */
  releases?: Release[];
  /** Show the New / Improved / Fixed filter pills. */
  filters?: boolean;
  /** Show the sticky list of versions on wide screens. */
  nav?: boolean;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the current version and New badges. */
  accent?: string;
  className?: string;
}

const LABEL: Record<ChangeType, string> = { new: 'New', improved: 'Improved', fixed: 'Fixed' };

function scrollToEl(el: HTMLElement) {
  let p = el.parentElement;
  while (p) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) break;
    p = p.parentElement;
  }
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = smooth ? 'smooth' : 'auto';
  if (p) p.scrollBy({ top: el.getBoundingClientRect().top - p.getBoundingClientRect().top - 24, behavior });
  else window.scrollBy({ top: el.getBoundingClientRect().top - 24, behavior });
}

export default function Changelog({
  eyebrow = 'Changelog',
  title = 'What’s new.',
  text = 'Everything we shipped, newest first. We release small and often, usually every week.',
  releases = [
    {
      version: '2.4.0',
      date: 'Dec 10, 2026',
      title: 'Shared views and a faster board',
      summary: 'Share any filtered view with a link, and boards with thousands of cards now open in under a second.',
      changes: [
        { type: 'new', text: 'Share a view with a link, with or without editing rights.' },
        { type: 'new', text: 'Keyboard shortcut list on the ? key.' },
        { type: 'improved', text: 'Large boards load up to 4x faster.' },
        { type: 'fixed', text: 'Due dates no longer shift by a day across time zones.' },
      ],
    },
    {
      version: '2.3.2',
      date: 'Nov 28, 2026',
      title: 'Polish week',
      changes: [
        { type: 'improved', text: 'Cleaner empty states with a clear next step.' },
        { type: 'fixed', text: 'Dragging a card into a collapsed column now works.' },
        { type: 'fixed', text: 'Mentions in comments notify the right person again.' },
      ],
    },
    {
      version: '2.3.0',
      date: 'Nov 14, 2026',
      title: 'Automations',
      summary: 'Move, assign and label cards by themselves when something happens.',
      changes: [
        { type: 'new', text: 'Rules with a trigger, a condition and an action.' },
        { type: 'new', text: 'Ten ready-made rules to start from.' },
        { type: 'improved', text: 'Activity log shows which rule made each change.' },
      ],
    },
    {
      version: '2.2.0',
      date: 'Oct 31, 2026',
      title: 'Dark mode',
      changes: [
        { type: 'new', text: 'Dark mode that follows your system setting.' },
        { type: 'improved', text: 'Better contrast on labels and badges.' },
        { type: 'fixed', text: 'Long titles no longer overflow on phones.' },
      ],
    },
  ],
  filters = true,
  nav = true,
  theme = 'dark', // 'dark' | 'light'
  accent = '#B3C7A6',
  className = '',
}: ChangelogProps) {
  const uid = useId().replace(/:/g, '');
  const [kind, setKind] = useState<ChangeType | 'all'>('all');
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const els = refs.current.filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-seen', '');
            reveal.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset['index']));
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => {
      reveal.observe(el);
      spy.observe(el);
    });
    return () => {
      reveal.disconnect();
      spy.disconnect();
    };
  }, [releases.length]);

  return (
    <section
      data-changelog=""
      className={\`[container-type:inline-size] bg-[var(--cl-bg)] text-[color:var(--cl-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header className="flex flex-col items-start gap-[18px] mb-[clamp(36px,5cqi,64px)]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--cl-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[28em] m-0 text-[color:var(--cl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
          {filters && (
            <div className="flex flex-wrap gap-[8px] mt-[6px]" role="group" aria-label="Show changes">
              {(['all', 'new', 'improved', 'fixed'] as const).map((k) => (
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={k}
                  type="button"
                  data-cl-pill=""
                  className="inline-flex items-center gap-[8px] p-[8px_16px] [border:1px_solid_var(--cl-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                  data-kind={k}
                  aria-pressed={k === kind}
                  onClick={() => setKind(k)}
                >
                  {k === 'all' ? 'All' : LABEL[k]}
                </button>
              ))}
            </div>
          )}
        </header>

        <div data-cl-layout="" className="grid gap-[40px]" data-nav={nav || undefined}>
          {nav && (
            <nav data-cl-nav="" className="hidden" aria-label="Versions">
              <ol className="flex flex-col gap-[2px] m-0 p-[0_0_0_14px] [border-left:1px_solid_var(--cl-line)] list-none">
                {releases.map((r, i) => (
                  <li key={r.version}>
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="button"
                      data-cl-nav-item=""
                      className="relative flex flex-col gap-[2px] w-full p-[10px_12px] border-0 rounded-[12px] bg-transparent text-[color:var(--cl-muted)] [font:inherit] text-left cursor-pointer [transition:background-color_0.2s,color_0.2s]"
                      aria-current={i === current || undefined}
                      onClick={() => {
                        const el = refs.current[i];
                        if (el) scrollToEl(el);
                      }}
                    >
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:14px] font-semibold">v{r.version}</span>
                      <span className="[font-size:12px] opacity-[0.94]">{r.date}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <ol className="flex flex-col m-0 p-0 list-none">
            {releases.map((r, i) => {
              const list = r.changes.filter((c) => kind === 'all' || c.type === kind);
              return (
                <li
                  key={r.version}
                  id={\`\${uid}-v\${i}\`}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  data-index={i}
                  data-cl-release=""
                  className="flex flex-col gap-[14px] p-[32px_0] [border-top:1px_solid_var(--cl-line)] opacity-[0] [transform:translateY(18px)] [transition:opacity_0.6s,transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
                >
                  <div className="flex items-center gap-[14px]">
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-cl-version=""
                      className="p-[5px_12px] [border:1px_solid_var(--cl-line)] rounded-full font-mono [font-size:13px] font-semibold"
                      data-latest={i === 0 || undefined}
                    >
                      v{r.version}
                    </span>
                    <time className="text-[color:var(--cl-muted)] [font-size:14px]">{r.date}</time>
                  </div>
                  {r.title && <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[4px_0_0] [font-size:clamp(1.4rem,2.8cqi,2rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{r.title}</h3>}
                  {r.summary && <p className="max-w-[36em] m-0 text-[color:var(--cl-muted)] [font-size:16px] leading-[1.55]">{r.summary}</p>}
                  {list.length > 0 ? (
                    <ul className="flex flex-col gap-[12px] m-[6px_0_0] p-0 list-none" key={kind}>
                      {list.map((c, k) => (
                        <li
                          key={k}
                          data-cl-change=""
                          className="flex items-start gap-[14px] [font-size:16px] leading-[1.5]"
                          style={{ '--k': k } as CSSProperties}
                        >
                          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                            data-cl-badge=""
                            className="flex-none w-[84px] mt-[1px] p-[3px_0] rounded-[6px] bg-[var(--cl-accent)] text-[var(--cg-ink,#121210)] font-mono [font-size:11px] font-semibold tracking-[0.08em] text-center uppercase"
                            data-type={c.type}
                          >
                            {LABEL[c.type]}
                          </span>
                          <span>{c.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="m-0 text-[color:var(--cl-muted)] [font-size:15px]">
                      Nothing {kind === 'all' ? '' : LABEL[kind].toLowerCase()} in this release.
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};