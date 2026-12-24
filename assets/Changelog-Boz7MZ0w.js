var e=`import { useEffect, useId, useRef, useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='changelog'] {
  --m-a: var(--cl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='changelog'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-changelog]{--cl-bg:var(--cg-bg, #0b0b0c);--cl-fg:var(--cg-fg, #f4f4f5);--cl-muted:var(--cg-muted, #a3a3ab);--cl-line:var(--cg-border, #2f2f35);--cl-improved:#a9a9b0;--cl-fixed:#c9c9cc}
[data-changelog][data-theme='light']{--cl-bg:var(--cg-bg, #f0f0ef);--cl-fg:var(--cg-fg, #101011);--cl-muted:var(--cg-muted, #57575c);--cl-line:var(--cg-border, #d2d2d1)}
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
[data-cl-version][data-latest]{border-color:var(--cl-accent);background:var(--cl-accent);color: var(--cg-on-accent, oklch(from var(--cl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-cl-change]{animation:changelog-in 0.4s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(var(--k) * 50ms)}
@keyframes changelog-in{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
[data-cl-badge][data-type='improved']{background:var(--cl-improved);color:#101011 !important}
[data-cl-badge][data-type='fixed']{background:var(--cl-fixed);color:#101011 !important}
@container (min-width:860px){[data-cl-layout][data-nav]{grid-template-columns:200px minmax(0,1fr);gap:56px}[data-cl-nav]{display:block;position:sticky;top:32px;align-self:start}}
@media (prefers-reduced-motion:reduce){[data-cl-release]{opacity:1;transform:none;transition:none}[data-cl-change]{animation:none}}\`;

/**
 * Changelog — a release notes section. Each version with its date, a short
 * summary and its changes marked New, Improved or Fixed. Pills filter by
 * kind, releases fade up as they scroll in, and on wide screens a sticky
 * list of versions follows along and jumps to any release. Sizes itself to
 * its own width. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
      data-changelog=""
      className={\`[container-type:inline-size] bg-[var(--cl-bg)] text-[color:var(--cl-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cl-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header className="flex flex-col items-start gap-[18px] mb-[clamp(36px,5cqi,64px)]">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="[font-size:13px] text-[color:var(--cl-muted)]"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]"
          >
            {title}
          </h2>
          {text && (
            <p className="max-w-[28em] m-0 text-[color:var(--cl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">
              {text}
            </p>
          )}
          {filters && (
            <div className="flex flex-wrap gap-[8px] mt-[6px]" role="group" aria-label="Show changes">
              {['all', 'new', 'improved', 'fixed'].map((k) => (
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  key={k}
                  type="button"
                  data-cl-pill=""
                  className="inline-flex items-center gap-[8px] p-[8px_16px] [border:1px_solid_var(--cl-line)] rounded-[10px] bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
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
            <nav data-m="pane" data-cl-nav="" className="hidden" aria-label="Versions">
              <ol className="flex flex-col gap-[2px] m-0 p-[0_0_0_14px] [border-left:1px_solid_var(--cl-line)] list-none">
                {releases.map((r, i) => (
                  <li key={r.version}>
                    <button
                      data-m="key"
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      type="button"
                      data-cl-nav-item=""
                      className="relative flex flex-col gap-[2px] w-full p-[10px_12px] border-0 rounded-[10px] bg-transparent text-[color:var(--cl-muted)] [font:inherit] text-left cursor-pointer [transition:background-color_0.2s,color_0.2s]"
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
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="[font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:14px] font-semibold"
                      >
                        v{r.version}
                      </span>
                      <span className="[font-size:13px] opacity-[0.94]">{r.date}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <ol data-m="pane" className="flex flex-col m-0 p-0 list-none">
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
                    <span
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      data-cl-version=""
                      className="p-[5px_12px] [border:1px_solid_var(--cl-line)] rounded-[10px] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:13px] font-semibold"
                      data-latest={i === 0 || undefined}
                    >
                      v{r.version}
                    </span>
                    <time className="text-[color:var(--cl-muted)] [font-size:14px]">{r.date}</time>
                  </div>
                  {r.title && (
                    <h3
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      className="m-[4px_0_0] [font-size:clamp(1.4rem,2.8cqi,2rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
                    >
                      {r.title}
                    </h3>
                  )}
                  {r.summary && (
                    <p className="max-w-[36em] m-0 text-[color:var(--cl-muted)] [font-size:16px] leading-[1.55]">
                      {r.summary}
                    </p>
                  )}
                  {list.length > 0 ? (
                    <ul className="flex flex-col gap-[12px] m-[6px_0_0] p-0 list-none" key={kind}>
                      {list.map((c, k) => (
                        <li
                          data-m="flap"
                          key={k}
                          data-cl-change=""
                          className="flex items-start gap-[14px] [font-size:16px] leading-[1.5]"
                          style={{ '--k': k }}
                        >
                          <span
                            style={{
                              fontFamily:
                                'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                            }}
                            data-cl-badge=""
                            className="flex-none w-[84px] mt-[1px] p-[3px_0] rounded-[6px] bg-[var(--cl-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--cl-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [font-size:13px] font-semibold text-center "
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
      <style>{mech}</style>
    </section>
  );
}
`;export{e as default};