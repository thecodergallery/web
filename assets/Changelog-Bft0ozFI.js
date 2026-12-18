var e=`import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';\r
import './Changelog.css';\r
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
 * its own width. Dark or light theme, flat colours. Zero dependencies.\r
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
    <section className={\`changelog \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="changelog__inner">\r
        <header className="changelog__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="changelog__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="changelog__title">{title}</h2>\r
          {text && <p className="changelog__text">{text}</p>}\r
          {filters && (\r
            <div className="changelog__filters" role="group" aria-label="Show changes">\r
              {(['all', 'new', 'improved', 'fixed'] as const).map((k) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={k} type="button" className="changelog__pill" data-kind={k} aria-pressed={k === kind} onClick={() => setKind(k)}>\r
                  {k === 'all' ? 'All' : LABEL[k]}\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </header>\r
\r
        <div className="changelog__layout" data-nav={nav || undefined}>\r
          {nav && (\r
            <nav className="changelog__nav" aria-label="Versions">\r
              <ol className="changelog__nav-list">\r
                {releases.map((r, i) => (\r
                  <li key={r.version}>\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      type="button"\r
                      className="changelog__nav-item"\r
                      aria-current={i === current || undefined}\r
                      onClick={() => {\r
                        const el = refs.current[i];\r
                        if (el) scrollToEl(el);\r
                      }}\r
                    >\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="changelog__nav-version">v{r.version}</span>\r
                      <span className="changelog__nav-date">{r.date}</span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ol>\r
            </nav>\r
          )}\r
\r
          <ol className="changelog__releases">\r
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
                  className="changelog__release"\r
                >\r
                  <div className="changelog__release-head">\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="changelog__version" data-latest={i === 0 || undefined}>\r
                      v{r.version}\r
                    </span>\r
                    <time className="changelog__date">{r.date}</time>\r
                  </div>\r
                  {r.title && <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="changelog__release-title">{r.title}</h3>}\r
                  {r.summary && <p className="changelog__summary">{r.summary}</p>}\r
                  {list.length > 0 ? (\r
                    <ul className="changelog__changes" key={kind}>\r
                      {list.map((c, k) => (\r
                        <li key={k} className="changelog__change" style={{ '--k': k } as CSSProperties}>\r
                          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="changelog__badge" data-type={c.type}>\r
                            {LABEL[c.type]}\r
                          </span>\r
                          <span>{c.text}</span>\r
                        </li>\r
                      ))}\r
                    </ul>\r
                  ) : (\r
                    <p className="changelog__empty">Nothing {kind === 'all' ? '' : LABEL[kind].toLowerCase()} in this release.</p>\r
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