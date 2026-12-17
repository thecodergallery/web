var e=`import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-changelog]{--cl-bg:var(--cg-bg, #121210);--cl-fg:var(--cg-fg, #ece8df);--cl-muted:var(--cg-muted, rgba(236,232,223,0.62));--cl-line:var(--cg-border, rgba(236,232,223,0.14));--cl-improved:#8fa3b8;--cl-fixed:#d98e6e}\r
[data-changelog][data-theme='light']{--cl-bg:var(--cg-bg, #f4f1ea);--cl-fg:var(--cg-fg, #121210);--cl-muted:var(--cg-muted, rgba(18,18,16,0.62));--cl-line:var(--cg-border, rgba(18,18,16,0.12))}\r
[data-cl-pill]{font:inherit;font-size:14px}\r
[data-cl-pill][data-kind='new']::before,[data-cl-pill][data-kind='improved']::before,[data-cl-pill][data-kind='fixed']::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--cl-accent)}\r
[data-cl-pill][data-kind='improved']::before{background:var(--cl-improved)}\r
[data-cl-pill][data-kind='fixed']::before{background:var(--cl-fixed)}\r
[data-cl-pill][aria-pressed='true']{border-color:var(--cl-fg);background:var(--cl-fg);color:var(--cl-bg)}\r
[data-cl-pill]:focus-visible,[data-cl-nav-item]:focus-visible{outline:2px solid var(--cg-focus,var(--cl-fg));outline-offset:2px}\r
[data-cl-nav-item]::before{content:'';position:absolute;top:50%;left:-15px;width:2px;height:0;background:var(--cl-accent);transform:translateY(-50%);transition:height 0.3s cubic-bezier(0.2,0.8,0.2,1)}\r
[data-cl-nav-item]:hover{color:var(--cl-fg)}\r
[data-cl-nav-item][aria-current='true']{background:var(--cl-line);color:var(--cl-fg)}\r
[data-cl-nav-item][aria-current='true']::before{height:60%}\r
[data-cl-release][data-seen]{opacity:1;transform:none}\r
[data-cl-release]:first-child{padding-top:0;border-top:0}\r
[data-cl-version][data-latest]{border-color:var(--cl-accent);background:var(--cl-accent);color:var(--cg-ink, #121210)}\r
[data-cl-change]{animation:changelog-in 0.4s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(var(--k) * 50ms)}\r
@keyframes changelog-in{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}\r
[data-cl-badge][data-type='improved']{background:var(--cl-improved)}\r
[data-cl-badge][data-type='fixed']{background:var(--cl-fixed)}\r
@container (min-width:860px){[data-cl-layout][data-nav]{grid-template-columns:200px minmax(0,1fr);gap:56px}[data-cl-nav]{display:block;position:sticky;top:32px;align-self:start}}\r
@media (prefers-reduced-motion:reduce){[data-cl-release]{opacity:1;transform:none;transition:none}[data-cl-change]{animation:none}}\`;\r
\r
export type ChangeType = 'new' | 'improved' | 'fixed';\r
\r
export interface Change {\r
  type: ChangeType;\r
  text: string;\r
}\r
\r
export interface Release {\r
  version: string;\r
  date: string;\r
  title?: string;\r
  summary?: string;\r
  changes: Change[];\r
}\r
\r
/**\r
 * Changelog — a release notes section. Each version with its date, a short\r
 * summary and its changes marked New, Improved or Fixed. Pills filter by\r
 * kind, releases fade up as they scroll in, and on wide screens a sticky\r
 * list of versions follows along and jumps to any release. Sizes itself to\r
 * its own width. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface ChangelogProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Newest first: { version, date, title?, summary?, changes: { type, text }[] }. */\r
  releases?: Release[];\r
  /** Show the New / Improved / Fixed filter pills. */\r
  filters?: boolean;\r
  /** Show the sticky list of versions on wide screens. */\r
  nav?: boolean;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the current version and New badges. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const LABEL: Record<ChangeType, string> = { new: 'New', improved: 'Improved', fixed: 'Fixed' };\r
\r
function scrollToEl(el: HTMLElement) {\r
  let p = el.parentElement;\r
  while (p) {\r
    const oy = getComputedStyle(p).overflowY;\r
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) break;\r
    p = p.parentElement;\r
  }\r
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
  const behavior: ScrollBehavior = smooth ? 'smooth' : 'auto';\r
  if (p) p.scrollBy({ top: el.getBoundingClientRect().top - p.getBoundingClientRect().top - 24, behavior });\r
  else window.scrollBy({ top: el.getBoundingClientRect().top - 24, behavior });\r
}\r
\r
export default function Changelog({\r
  eyebrow = 'Changelog',\r
  title = 'What’s new.',\r
  text = 'Everything we shipped, newest first. We release small and often, usually every week.',\r
  releases = [\r
    {\r
      version: '2.4.0',\r
      date: 'Dec 10, 2026',\r
      title: 'Shared views and a faster board',\r
      summary: 'Share any filtered view with a link, and boards with thousands of cards now open in under a second.',\r
      changes: [\r
        { type: 'new', text: 'Share a view with a link, with or without editing rights.' },\r
        { type: 'new', text: 'Keyboard shortcut list on the ? key.' },\r
        { type: 'improved', text: 'Large boards load up to 4x faster.' },\r
        { type: 'fixed', text: 'Due dates no longer shift by a day across time zones.' },\r
      ],\r
    },\r
    {\r
      version: '2.3.2',\r
      date: 'Nov 28, 2026',\r
      title: 'Polish week',\r
      changes: [\r
        { type: 'improved', text: 'Cleaner empty states with a clear next step.' },\r
        { type: 'fixed', text: 'Dragging a card into a collapsed column now works.' },\r
        { type: 'fixed', text: 'Mentions in comments notify the right person again.' },\r
      ],\r
    },\r
    {\r
      version: '2.3.0',\r
      date: 'Nov 14, 2026',\r
      title: 'Automations',\r
      summary: 'Move, assign and label cards by themselves when something happens.',\r
      changes: [\r
        { type: 'new', text: 'Rules with a trigger, a condition and an action.' },\r
        { type: 'new', text: 'Ten ready-made rules to start from.' },\r
        { type: 'improved', text: 'Activity log shows which rule made each change.' },\r
      ],\r
    },\r
    {\r
      version: '2.2.0',\r
      date: 'Oct 31, 2026',\r
      title: 'Dark mode',\r
      changes: [\r
        { type: 'new', text: 'Dark mode that follows your system setting.' },\r
        { type: 'improved', text: 'Better contrast on labels and badges.' },\r
        { type: 'fixed', text: 'Long titles no longer overflow on phones.' },\r
      ],\r
    },\r
  ],\r
  filters = true,\r
  nav = true,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: ChangelogProps) {\r
  const uid = useId().replace(/:/g, '');\r
  const [kind, setKind] = useState<ChangeType | 'all'>('all');\r
  const [current, setCurrent] = useState(0);\r
  const refs = useRef<(HTMLElement | null)[]>([]);\r
\r
  useEffect(() => {\r
    const els = refs.current.filter((e): e is HTMLElement => Boolean(e));\r
    if (!els.length) return;\r
    const reveal = new IntersectionObserver(\r
      (entries) => {\r
        for (const e of entries) {\r
          if (e.isIntersecting) {\r
            e.target.setAttribute('data-seen', '');\r
            reveal.unobserve(e.target);\r
          }\r
        }\r
      },\r
      { threshold: 0.15 },\r
    );\r
    const spy = new IntersectionObserver(\r
      (entries) => {\r
        for (const e of entries) if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset['index']));\r
      },\r
      { rootMargin: '-30% 0px -60% 0px' },\r
    );\r
    els.forEach((el) => {\r
      reveal.observe(el);\r
      spy.observe(el);\r
    });\r
    return () => {\r
      reveal.disconnect();\r
      spy.disconnect();\r
    };\r
  }, [releases.length]);\r
\r
  return (\r
    <section\r
      data-changelog=""\r
      className={\`[container-type:inline-size] bg-[var(--cl-bg)] text-[color:var(--cl-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-col items-start gap-[18px] mb-[clamp(36px,5cqi,64px)]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--cl-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[28em] m-0 text-[color:var(--cl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
          {filters && (\r
            <div className="flex flex-wrap gap-[8px] mt-[6px]" role="group" aria-label="Show changes">\r
              {(['all', 'new', 'improved', 'fixed'] as const).map((k) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={k}\r
                  type="button"\r
                  data-cl-pill=""\r
                  className="inline-flex items-center gap-[8px] p-[8px_16px] [border:1px_solid_var(--cl-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"\r
                  data-kind={k}\r
                  aria-pressed={k === kind}\r
                  onClick={() => setKind(k)}\r
                >\r
                  {k === 'all' ? 'All' : LABEL[k]}\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </header>\r
\r
        <div data-cl-layout="" className="grid gap-[40px]" data-nav={nav || undefined}>\r
          {nav && (\r
            <nav data-cl-nav="" className="hidden" aria-label="Versions">\r
              <ol className="flex flex-col gap-[2px] m-0 p-[0_0_0_14px] [border-left:1px_solid_var(--cl-line)] list-none">\r
                {releases.map((r, i) => (\r
                  <li key={r.version}>\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      type="button"\r
                      data-cl-nav-item=""\r
                      className="relative flex flex-col gap-[2px] w-full p-[10px_12px] border-0 rounded-[12px] bg-transparent text-[color:var(--cl-muted)] [font:inherit] text-left cursor-pointer [transition:background-color_0.2s,color_0.2s]"\r
                      aria-current={i === current || undefined}\r
                      onClick={() => {\r
                        const el = refs.current[i];\r
                        if (el) scrollToEl(el);\r
                      }}\r
                    >\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:14px] font-semibold">v{r.version}</span>\r
                      <span className="[font-size:12px] opacity-[0.94]">{r.date}</span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ol>\r
            </nav>\r
          )}\r
\r
          <ol className="flex flex-col m-0 p-0 list-none">\r
            {releases.map((r, i) => {\r
              const list = r.changes.filter((c) => kind === 'all' || c.type === kind);\r
              return (\r
                <li\r
                  key={r.version}\r
                  id={\`\${uid}-v\${i}\`}\r
                  ref={(el) => {\r
                    refs.current[i] = el;\r
                  }}\r
                  data-index={i}\r
                  data-cl-release=""\r
                  className="flex flex-col gap-[14px] p-[32px_0] [border-top:1px_solid_var(--cl-line)] opacity-[0] [transform:translateY(18px)] [transition:opacity_0.6s,transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                >\r
                  <div className="flex items-center gap-[14px]">\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-cl-version=""\r
                      className="p-[5px_12px] [border:1px_solid_var(--cl-line)] rounded-full font-mono [font-size:13px] font-semibold"\r
                      data-latest={i === 0 || undefined}\r
                    >\r
                      v{r.version}\r
                    </span>\r
                    <time className="text-[color:var(--cl-muted)] [font-size:14px]">{r.date}</time>\r
                  </div>\r
                  {r.title && <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[4px_0_0] [font-size:clamp(1.4rem,2.8cqi,2rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{r.title}</h3>}\r
                  {r.summary && <p className="max-w-[36em] m-0 text-[color:var(--cl-muted)] [font-size:16px] leading-[1.55]">{r.summary}</p>}\r
                  {list.length > 0 ? (\r
                    <ul className="flex flex-col gap-[12px] m-[6px_0_0] p-0 list-none" key={kind}>\r
                      {list.map((c, k) => (\r
                        <li\r
                          key={k}\r
                          data-cl-change=""\r
                          className="flex items-start gap-[14px] [font-size:16px] leading-[1.5]"\r
                          style={{ '--k': k } as CSSProperties}\r
                        >\r
                          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                            data-cl-badge=""\r
                            className="flex-none w-[84px] mt-[1px] p-[3px_0] rounded-[6px] bg-[var(--cl-accent)] text-[var(--cg-ink,#121210)] font-mono [font-size:11px] font-semibold tracking-[0.08em] text-center uppercase"\r
                            data-type={c.type}\r
                          >\r
                            {LABEL[c.type]}\r
                          </span>\r
                          <span>{c.text}</span>\r
                        </li>\r
                      ))}\r
                    </ul>\r
                  ) : (\r
                    <p className="m-0 text-[color:var(--cl-muted)] [font-size:15px]">\r
                      Nothing {kind === 'all' ? '' : LABEL[kind].toLowerCase()} in this release.\r
                    </p>\r
                  )}\r
                </li>\r
              );\r
            })}\r
          </ol>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};