var e=`import { useEffect, useId, useState } from 'react';
import './FeatureTabs.css';
const KEYS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
const TASKS = [
  'Draft the launch post',
  'Review the pricing page',
  'Ship the onboarding emails',
  'Invite the design team',
];
const BARS = [42, 64, 50, 78, 58, 92, 74];
const CHAT = [
  ['Can we move the launch to Thursday?', false],
  ['Yes. I moved the review and told design.', true],
  ['Perfect, thank you!', false],
];
const CODE = [
  [0, 'when', 'a card moves to Done'],
  [1, 'then', 'post a note in #launch'],
  [1, 'and', 'tag the card owner'],
  [0, 'when', 'a task is late by a day'],
  [1, 'then', 'nudge the assignee'],
];
function Visual({ kind }) {
  if (kind === 'chart')
    return (
      <div className="feature-tabs__chart">
        <div className="feature-tabs__kpi">
          <b>+38%</b>
          <span>sign-ups this week</span>
        </div>
        <div className="feature-tabs__bars">
          {BARS.map((h, i) => (
            <i key={i} style={{ '--h': \`\${h}%\`, '--d': i }} />
          ))}
        </div>
      </div>
    );
  if (kind === 'chat')
    return (
      <div className="feature-tabs__chat">
        {CHAT.map(([msg, me], i) => (
          <p key={i} data-me={me || void 0} style={{ '--d': i * 3 }}>
            {msg}
          </p>
        ))}
        <span className="feature-tabs__typing" style={{ '--d': 9 }}>
          <i />
          <i />
          <i />
        </span>
      </div>
    );
  if (kind === 'code')
    return (
      <div
        style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
        className="feature-tabs__code"
      >
        {CODE.map(([indent, kw, rest], i) => (
          <p key={i} data-indent={indent || void 0} style={{ '--d': i * 2 }}>
            <b>{kw}</b> {rest}
          </p>
        ))}
      </div>
    );
  return (
    <ul className="feature-tabs__tasks">
      {TASKS.map((t, i) => (
        <li key={i} style={{ '--d': i * 2 }}>
          <span data-m="cap" className="feature-tabs__check" />
          {t}
        </li>
      ))}
    </ul>
  );
}
/** @param {Record<string, any>} props */
export default function FeatureTabs({
  eyebrow = 'Features',
  title = 'One workspace. Every part of the launch.',
  text = 'Plan it, track it, talk about it and automate the rest, without switching tabs.',
  features = [
    {
      title: 'Plan in one place',
      text: 'Projects, docs and tasks live side by side, so nothing gets lost between tools.',
      visual: 'tasks',
    },
    {
      title: 'See what is working',
      text: 'Live charts for every launch. Spot the trend the day it starts, not at month end.',
      visual: 'chart',
    },
    {
      title: 'Talk where you work',
      text: 'Comment on any task or line of a doc. Threads stay with the work they are about.',
      visual: 'chat',
    },
    {
      title: 'Automate the boring parts',
      text: 'Write a rule once and let it run. Move cards, post updates, tag the right person.',
      visual: 'code',
    },
  ],
  interval = 6,
  autoPlay = true,
  theme = 'dark',
  // 'dark' | 'light'
  accent = '#FF5A1F',
  startTab = 1,
  pauseOnHover = true,
  showNumbers = true,
  showDetails = true,
  showChrome = true,
  id: anchor,
  className = '',
}) {
  const id = useId();
  const [active, setActive] = useState(Math.max(0, Math.min(features.length - 1, startTab - 1)));
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setStill(media.matches);
    const frame = requestAnimationFrame(syncMotion);
    media.addEventListener('change', syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener('change', syncMotion);
    };
  }, []);
  const count = features.length;
  const current = features[Math.min(active, count - 1)];
  const auto = autoPlay && !still && count > 1;
  const go = (i) => setActive(((i % count) + count) % count);
  const onKey = (e) => {
    const step = KEYS[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (((active + step) % count) + count) % count;
    go(next);
    document.getElementById(\`\${id}-tab\${next}\`)?.focus();
  };
  if (!current) return null;
  return (
    <section id={anchor}
      data-mech="feature-tabs"
      className={\`feature-tabs \${className}\`}
      data-theme={theme}
      data-auto={auto || void 0}
      data-paused={paused || void 0}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--ft-accent': \`var(--cg-accent, \${accent})\`,
        '--ft-interval': \`\${interval}s\`,
      }}
      onPointerEnter={() => setPaused(pauseOnHover)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="feature-tabs__inner">
        <header className="feature-tabs__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="feature-tabs__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="feature-tabs__title"
          >
            {title}
          </h2>
          {text && <p className="feature-tabs__text">{text}</p>}
        </header>
        <div className="feature-tabs__body">
          <div className="feature-tabs__list" role="tablist" aria-orientation="horizontal" onKeyDown={onKey}>
            {features.map((f, i) => (
              <button
                data-m="key"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                key={i}
                type="button"
                role="tab"
                id={\`\${id}-tab\${i}\`}
                className="feature-tabs__tab"
                aria-selected={i === active}
                aria-controls={\`\${id}-panel\`}
                tabIndex={i === active ? 0 : -1}
                data-active={i === active || void 0}
                onClick={() => go(i)}
              >
                <span className="feature-tabs__tab-title">
                  <span
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    className="feature-tabs__num"
                  >
                    {showNumbers && String(i + 1).padStart(2, '0')}
                  </span>
                  {f.title}
                </span>

                <span data-m="gauge" className="feature-tabs__bar">
                  <span className="feature-tabs__fill" onAnimationEnd={() => go(i + 1)} />
                </span>
              </button>
            ))}
          </div>
          <div
            className="feature-tabs__screen"
            role="tabpanel"
            id={\`\${id}-panel\`}
            aria-labelledby={\`\${id}-tab\${active}\`}
          >
            <div style={{ display: showChrome ? void 0 : 'none' }} className="feature-tabs__chrome" aria-hidden="true">
              <i />
              <i />
              <i />
              <span
                style={{
                  fontFamily:
                    'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                }}
              >
                {current.title}
              </span>
            </div>
            {showDetails && <p className="feature-tabs__detail">{current.text}</p>}
            <div data-m="flap" key={active} className="feature-tabs__view">
              {current.image ? (
                <img className="feature-tabs__img" src={current.image} alt="" />
              ) : (
                <Visual kind={current.visual ?? 'tasks'} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};