var e=`import { useEffect, useId, useState, type CSSProperties, type KeyboardEvent } from 'react';
import './FeatureTabs.css';

export interface Feature {
  title: string;
  text: string;
  /** Built-in mock screen: 'tasks' | 'chart' | 'chat' | 'code'. */
  visual?: 'tasks' | 'chart' | 'chat' | 'code';
  /** Your own screenshot. Replaces the built-in screen. */
  image?: string;
}

/**
 * FeatureTabs — a features section with a list of tabs beside a product
 * screen. The tabs take turns on their own, a thin bar filling under the
 * active one; point at the section and it waits for you. Each tab shows its
 * own animated mock screen, or your screenshot. Real tabs, so arrow keys and
 * screen readers work. Sizes itself to its own width (stacks on phones).
 * Dark or light theme, flat colours. Zero dependencies.
 */
export interface FeatureTabsProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  startTab?: number;
  pauseOnHover?: boolean;
  showNumbers?: boolean;
  showDetails?: boolean;
  showChrome?: boolean;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The tabs: { title, text, visual?, image? }. */
  features?: Feature[];
  /** Seconds each tab stays before the next one. */
  interval?: number;
  /** Move to the next tab on its own. */
  autoPlay?: boolean;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the progress bar and the screens. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const KEYS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
const TASKS = [
  'Draft the launch post',
  'Review the pricing page',
  'Ship the onboarding emails',
  'Invite the design team',
];
const BARS = [42, 64, 50, 78, 58, 92, 74];
const CHAT: [string, boolean][] = [
  ['Can we move the launch to Thursday?', false],
  ['Yes. I moved the review and told design.', true],
  ['Perfect, thank you!', false],
];
const CODE: [number, string, string][] = [
  [0, 'when', 'a card moves to Done'],
  [1, 'then', 'post a note in #launch'],
  [1, 'and', 'tag the card owner'],
  [0, 'when', 'a task is late by a day'],
  [1, 'then', 'nudge the assignee'],
];

function Visual({ kind }: { kind: NonNullable<Feature['visual']> }) {
  if (kind === 'chart')
    return (
      <div className="feature-tabs__chart">
        <div className="feature-tabs__kpi">
          <b>+38%</b>
          <span>sign-ups this week</span>
        </div>
        <div className="feature-tabs__bars">
          {BARS.map((h, i) => (
            <i key={i} style={{ '--h': \`\${h}%\`, '--d': i } as CSSProperties} />
          ))}
        </div>
      </div>
    );
  if (kind === 'chat')
    return (
      <div className="feature-tabs__chat">
        {CHAT.map(([msg, me], i) => (
          <p key={i} data-me={me || undefined} style={{ '--d': i * 3 } as CSSProperties}>
            {msg}
          </p>
        ))}
        <span className="feature-tabs__typing" style={{ '--d': 9 } as CSSProperties}>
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
          <p key={i} data-indent={indent || undefined} style={{ '--d': i * 2 } as CSSProperties}>
            <b>{kw}</b> {rest}
          </p>
        ))}
      </div>
    );
  return (
    <ul className="feature-tabs__tasks">
      {TASKS.map((t, i) => (
        <li key={i} style={{ '--d': i * 2 } as CSSProperties}>
          <span data-m="cap" className="feature-tabs__check" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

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
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  startTab = 1,
  pauseOnHover = true,
  showNumbers = true,
  showDetails = true,
  showChrome = true,
  id: anchor,
  className = '',
  showPause = true,
}: FeatureTabsProps) {
  const id = useId();
  const [active, setActive] = useState(Math.max(0, Math.min(features.length - 1, startTab - 1)));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [held, setHeld] = useState(false);
  const paused = hovered || focused || held;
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
  const go = (i: number) => setActive(((i % count) + count) % count);
  const onKey = (e: KeyboardEvent) => {
    const step = KEYS[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (((active + step) % count) + count) % count;
    go(next);
    document.getElementById(\`\${id}-tab\${next}\`)?.focus();
  };

  if (!current) return null;
  return (
    <section id={anchor} data-mech="feature-tabs" data-held={held || undefined}
      className={\`feature-tabs \${className}\`}
      data-theme={theme}
      data-auto={auto || undefined}
      data-paused={paused || undefined}
      style={
        {
          position: 'relative',
          fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--ft-accent': \`var(--cg-accent, \${accent})\`,
          '--ft-interval': \`\${interval}s\`,
        } as CSSProperties
      }
      onPointerEnter={() => setHovered(pauseOnHover)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(!(e.target as HTMLElement).closest('[data-cg-pause]'))}
      onBlur={() => setFocused(false)}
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
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
            className="feature-tabs__title"
          >
            {title}
          </h2>
          {text && <p className="feature-tabs__text">{text}</p>}
        </header>
        <div className="feature-tabs__body">
          <div className="feature-tabs__list" role="tablist" aria-orientation="horizontal" onKeyDown={onKey}>
            {features.map((f, i) => (
              <button data-m="key"
                style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                key={i}
                type="button"
                role="tab"
                id={\`\${id}-tab\${i}\`}
                className="feature-tabs__tab"
                aria-selected={i === active}
                aria-controls={\`\${id}-panel\`}
                tabIndex={i === active ? 0 : -1}
                data-active={i === active || undefined}
                onClick={() => go(i)}
              >
                <span className="feature-tabs__tab-title">
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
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
          <div data-m="pane"
            className="feature-tabs__screen"
            role="tabpanel"
            id={\`\${id}-panel\`}
            aria-labelledby={\`\${id}-tab\${active}\`}
          >
            <div
              style={{ display: showChrome ? undefined : 'none' }}
              className="feature-tabs__chrome"
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <span
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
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
      {showPause && auto && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 'calc(max(0px, (100% - var(--cg-section-max, 1240px)) / 2) + var(--cg-section-x, clamp(20px, 5cqi, 56px)))', bottom: 16 }} />}
    </section>
  );
}
`;export{e as default};