var e=`import { useEffect, useId, useRef, useState } from 'react';
import './Changelog.css';

/**
 * Changelog — a release notes section. Each version with its date, a short
 * summary and its changes marked New, Improved or Fixed. Pills filter by
 * kind, releases fade up as they scroll in, and on wide screens a sticky
 * list of versions follows along and jumps to any release. Sizes itself to
 * its own width. Dark or light theme, flat colours. Zero dependencies.
 */

const LABEL = { new: 'New', improved: 'Improved', fixed: 'Fixed' };

function scrollToEl(el) {
  let p = el.parentElement;
  while (p) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) break;
    p = p.parentElement;
  }
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = smooth ? 'smooth' : 'auto';
  // A page with a sticky header sets scroll-padding-top; leave the same room here.
  const room = Math.max(24, parseFloat(getComputedStyle(p ?? document.documentElement).scrollPaddingTop) || 0);
  if (p) p.scrollBy({ top: el.getBoundingClientRect().top - p.getBoundingClientRect().top - room, behavior });
  else window.scrollBy({ top: el.getBoundingClientRect().top - room, behavior });
}

/** @param {Record<string, any>} props */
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
  accent = '#FF5A1F',
  id,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const [kind, setKind] = useState('all');
  const [current, setCurrent] = useState(0);
  const refs = useRef([]);
  const jump = useRef(0);

  useEffect(() => {
    const els = refs.current.filter((e) => Boolean(e));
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
        for (const e of entries)
          if (e.isIntersecting && performance.now() > jump.current) setCurrent(Number(e.target.dataset['index']));
      },
      { rootMargin: '-14% 0px -80% 0px' },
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
      id={id}
      data-mech="changelog"
      className={\`changelog \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cl-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="changelog__inner">
        <header className="changelog__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="changelog__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="changelog__title"
          >
            {title}
          </h2>
          {text && <p className="changelog__text">{text}</p>}
          {filters && (
            <div className="changelog__filters" role="group" aria-label="Show changes">
              {['all', 'new', 'improved', 'fixed'].map((k) => (
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  key={k}
                  type="button"
                  className="changelog__pill"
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

        <div className="changelog__layout" data-nav={nav || undefined}>
          {nav && (
            <nav data-m="pane" className="changelog__nav" aria-label="Versions">
              <ol className="changelog__nav-list">
                {releases.map((r, i) => (
                  <li key={r.version}>
                    <button
                      data-m="key"
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      type="button"
                      className="changelog__nav-item"
                      aria-current={i === current || undefined}
                      onClick={() => {
                        const el = refs.current[i];
                        if (!el) return;
                        // The chosen version stays marked, also when the page ends before it can reach the top.
                        jump.current = performance.now() + 1200;
                        setCurrent(i);
                        scrollToEl(el);
                      }}
                    >
                      <span
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="changelog__nav-version"
                      >
                        v{r.version}
                      </span>
                      <span className="changelog__nav-date">{r.date}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <ol data-m="pane" className="changelog__releases">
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
                  className="changelog__release"
                >
                  <div className="changelog__release-head">
                    <span
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      className="changelog__version"
                      data-latest={i === 0 || undefined}
                    >
                      v{r.version}
                    </span>
                    <time className="changelog__date">{r.date}</time>
                  </div>
                  {r.title && (
                    <h3
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      className="changelog__release-title"
                    >
                      {r.title}
                    </h3>
                  )}
                  {r.summary && <p className="changelog__summary">{r.summary}</p>}
                  {list.length > 0 ? (
                    <ul className="changelog__changes" key={kind}>
                      {list.map((c, k) => (
                        <li data-m="flap" key={k} className="changelog__change" style={{ '--k': k }}>
                          <span
                            style={{
                              fontFamily:
                                'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                            }}
                            className="changelog__badge"
                            data-type={c.type}
                          >
                            {LABEL[c.type]}
                          </span>
                          <span>{c.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="changelog__empty">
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