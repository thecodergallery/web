var e=`import { useEffect, useId, useState, type CSSProperties, type KeyboardEvent } from 'react';

const STYLES = \`[data-feature-tabs]{--ft-bg:var(--cg-bg, #0a0a0a);--ft-fg:var(--cg-fg, #f5f5f5);--ft-muted:var(--cg-muted, #a3a3a3);--ft-line:var(--cg-border, #262626);--ft-panel:var(--cg-card, #0a0a0a);--ft-soft:rgba(255,255,255,0.06)}
[data-feature-tabs][data-theme='light']{--ft-bg:var(--cg-bg, #ffffff);--ft-fg:var(--cg-fg, #0a0a0a);--ft-muted:var(--cg-muted, #525252);--ft-line:var(--cg-border, #e5e5e5);--ft-panel:var(--cg-card, #ffffff);--ft-soft:rgba(0,0,0,0.05)}
[data-ft-tab]{border:0;border-top:1px solid var(--ft-line)}
[data-ft-tab]:hover,[data-ft-tab][data-active]{color:var(--ft-fg)}
[data-ft-tab]:focus-visible{outline:2px solid var(--cg-focus,var(--ft-fg));outline-offset:4px;border-radius:4px}
[data-ft-tab-text] span{min-height:0;overflow:hidden;padding-left:calc(clamp(1.125rem,2cqi,1.375rem) * 0.62 * 2.4 + 14px);color:var(--ft-muted);font-size:15px;line-height:1.55;opacity:0;transition:opacity 0.3s}
[data-ft-tab][data-active] [data-ft-tab-text]{grid-template-rows:1fr}
[data-ft-tab][data-active] [data-ft-tab-text] span{padding-top:10px;opacity:1;transition-delay:0.1s}
[data-ft-tab][data-active] [data-ft-fill]{transform:scaleX(1)}
[data-feature-tabs][data-auto] [data-ft-tab][data-active] [data-ft-fill]{animation:ft-fill var(--ft-interval) linear forwards}
[data-feature-tabs][data-paused] [data-ft-tab][data-active] [data-ft-fill]{animation-play-state:paused}
[data-ft-chrome] i{width:10px;height:10px;border-radius:50%;background:var(--ft-line)}
[data-ft-chrome] span{margin-left:10px}
[data-ft-tasks] li{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:12px;background:var(--ft-soft);font-size:15px;animation:ft-rise 0.45s calc(var(--d) * 90ms) both}
[data-ft-check]::after{content:'';position:absolute;left:6px;top:2px;width:5px;height:10px;border:solid #ffffff;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);animation:ft-pop 0.3s calc(var(--d) * 90ms + 600ms) both}
[data-ft-kpi] b{color:var(--ft-fg);font-size:clamp(2rem,4cqi,2.75rem);font-weight:600;letter-spacing:-0.04em}
[data-ft-bars] i{flex:1;height:var(--h);border-radius:6px 6px 0 0;background:var(--ft-soft);transform-origin:bottom;animation:ft-grow 0.7s calc(var(--d) * 70ms) cubic-bezier(0.3,0.7,0.2,1) both}
[data-ft-bars] i:nth-child(6){background:var(--ft-accent)}
[data-ft-chat] p{align-self:flex-start;max-width:78%;margin:0;padding:12px 16px;border-radius:12px 12px 12px 4px;background:var(--ft-soft);font-size:15px;line-height:1.45;animation:ft-rise 0.45s calc(var(--d) * 110ms) both}
[data-ft-chat] p[data-me]{align-self:flex-end;border-radius:12px 12px 4px 12px;background:var(--ft-fg);color:var(--ft-bg)}
[data-ft-typing] i{width:6px;height:6px;border-radius:50%;background:var(--ft-muted);animation:ft-dot 1.2s infinite}
[data-ft-typing] i:nth-child(2){animation-delay:0.15s}
[data-ft-typing] i:nth-child(3){animation-delay:0.3s}
[data-ft-code] p{margin:0;padding:8px 12px;border-left:2px solid transparent;border-radius:6px;animation:ft-rise 0.4s calc(var(--d) * 90ms) both}
[data-ft-code] p[data-indent]{margin-left:28px;border-left-color:var(--ft-line);border-radius:0 6px 6px 0}
[data-ft-code] b{color:var(--ft-accent);font-weight:600}
@container (min-width:820px){[data-ft-body]{grid-template-columns:minmax(0,0.85fr) minmax(0,1.15fr);align-items:stretch}[data-ft-screen]{min-height:440px}}
@keyframes ft-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes ft-in{from{opacity:0;transform:translateY(10px)}}
@keyframes ft-rise{from{opacity:0;transform:translateY(8px)}}
@keyframes ft-grow{from{transform:scaleY(0)}}
@keyframes ft-tick{to{border-color:var(--ft-accent);background:var(--ft-accent)}}
@keyframes ft-pop{to{transform:rotate(45deg) scale(1)}}
@keyframes ft-dot{0%, 60%, 100%{opacity:0.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}
@media (prefers-reduced-motion:reduce){[data-ft-view],[data-ft-tasks] li,[data-ft-chat] p,[data-ft-typing],[data-ft-code] p,[data-ft-bars] i,[data-ft-typing] i{animation:none}[data-ft-check],[data-ft-check]::after{animation-duration:0s;animation-delay:0s}[data-ft-tab-text],[data-ft-tab-text] span{transition:none}}\`;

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
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface FeatureTabsProps {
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
  className?: string;
}

const KEYS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
const TASKS = ['Draft the launch post', 'Review the pricing page', 'Ship the onboarding emails', 'Invite the design team'];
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
      <div className="flex flex-1 flex-col gap-[24px]">
        <div data-ft-kpi="" className="flex items-baseline gap-[12px] text-[color:var(--ft-muted)] [font-size:14px]">
          <b>+38%</b>
          <span>sign-ups this week</span>
        </div>
        <div data-ft-bars="" className="flex flex-1 items-end gap-[10px] min-h-[160px] [border-bottom:1px_solid_var(--ft-line)]">
          {BARS.map((h, i) => (
            <i key={i} style={{ '--h': \`\${h}%\`, '--d': i } as CSSProperties} />
          ))}
        </div>
      </div>
    );
  if (kind === 'chat')
    return (
      <div data-ft-chat="" className="flex flex-col gap-[12px]">
        {CHAT.map(([msg, me], i) => (
          <p key={i} data-me={me || undefined} style={{ '--d': i * 3 } as CSSProperties}>
            {msg}
          </p>
        ))}
        <span
          data-ft-typing=""
          className="flex self-start gap-[4px] p-[14px_16px] rounded-[12px] bg-[var(--ft-soft)] [animation:ft-rise_0.45s_calc(var(--d)_*_110ms)_both]"
          style={{ '--d': 9 } as CSSProperties}
        >
          <i />
          <i />
          <i />
        </span>
      </div>
    );
  if (kind === 'code')
    return (
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ft-code="" className="grid gap-[4px] font-mono [font-size:clamp(13px,1.6cqi,15px)]">
        {CODE.map(([indent, kw, rest], i) => (
          <p key={i} data-indent={indent || undefined} style={{ '--d': i * 2 } as CSSProperties}>
            <b>{kw}</b> {rest}
          </p>
        ))}
      </div>
    );
  return (
    <ul data-ft-tasks="" className="grid gap-[10px] m-0 p-0 list-none">
      {TASKS.map((t, i) => (
        <li key={i} style={{ '--d': i * 2 } as CSSProperties}>
          <span
            data-ft-check=""
            className="relative flex-none w-[20px] h-[20px] [border:1.5px_solid_var(--ft-line)] rounded-[6px] [animation:ft-tick_0.3s_calc(var(--d)_*_90ms_+_500ms)_both]"
          />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function FeatureTabs({
  eyebrow = 'Features',
  title = 'One workspace. Every part of the launch.',
  text = 'Plan it, track it, talk about it and automate the rest, without switching tabs.',
  features = [
    { title: 'Plan in one place', text: 'Projects, docs and tasks live side by side, so nothing gets lost between tools.', visual: 'tasks' },
    { title: 'See what is working', text: 'Live charts for every launch. Spot the trend the day it starts, not at month end.', visual: 'chart' },
    { title: 'Talk where you work', text: 'Comment on any task or line of a doc. Threads stay with the work they are about.', visual: 'chat' },
    { title: 'Automate the boring parts', text: 'Write a rule once and let it run. Move cards, post updates, tag the right person.', visual: 'code' },
  ],
  interval = 6,
  autoPlay = true,
  theme = 'light', // 'dark' | 'light'
  accent = '#2563EB',
  startTab = 1,
  pauseOnHover = true,
  showNumbers = true,
  showDetails = true,
  showChrome = true,
  className = '',
}: FeatureTabsProps) {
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
    <section
      data-feature-tabs=""
      className={\`[container-type:inline-size] bg-[var(--ft-bg)] text-[color:var(--ft-fg)] \${className}\`}
      data-theme={theme}
      data-auto={auto || undefined}
      data-paused={paused || undefined}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ft-accent': \`var(--cg-accent, \${accent})\`, '--ft-interval': \`\${interval}s\` } as CSSProperties}
      onPointerEnter={() => setPaused(pauseOnHover)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <header className="max-w-[720px] mb-[clamp(36px,5cqi,64px)]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="inline-flex items-center gap-2.5 [font-size:14px] font-medium text-[color:var(--ft-muted)] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[var(--ft-accent)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[30em] m-[18px_0_0] text-[color:var(--ft-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>
        <div data-ft-body="" className="grid gap-[clamp(28px,4cqi,56px)]">
          <div className="flex flex-col" role="tablist" aria-orientation="vertical" onKeyDown={onKey}>
            {features.map((f, i) => (
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={i}
                type="button"
                role="tab"
                id={\`\${id}-tab\${i}\`}
                data-ft-tab=""
                className="grid gap-[0] p-[22px_0_0] bg-transparent text-[color:var(--ft-muted)] [font:inherit] text-left cursor-pointer [transition:color_0.3s]"
                aria-selected={i === active}
                aria-controls={\`\${id}-panel\`}
                tabIndex={i === active ? 0 : -1}
                data-active={i === active || undefined}
                onClick={() => go(i)}
              >
                <span className="flex items-baseline gap-[14px] [font-size:clamp(1.125rem,2cqi,1.375rem)] font-medium tracking-[-0.015em]">
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:0.62em] tracking-[0.06em] text-[color:var(--ft-muted)]">{showNumbers && String(i + 1).padStart(2, '0')}</span>
                  {f.title}
                </span>
                <span data-ft-tab-text="" className="grid grid-rows-[0fr] [transition:grid-template-rows_0.45s_cubic-bezier(0.3,0.7,0.2,1)]">
                  <span>{showDetails ? f.text : null}</span>
                </span>
                <span className="block h-[2px] mt-[22px] overflow-hidden">
                  <span data-ft-fill="" className="block h-full bg-[var(--ft-accent)] [transform:scaleX(0)] origin-left" onAnimationEnd={() => go(i + 1)} />
                </span>
              </button>
            ))}
          </div>
          <div
            data-ft-screen=""
            className="relative flex flex-col min-h-[340px] overflow-hidden [border:1px_solid_var(--ft-line)] rounded-[12px] bg-[var(--ft-panel)]"
            role="tabpanel"
            id={\`\${id}-panel\`}
            aria-labelledby={\`\${id}-tab\${active}\`}
          >
            <div
              style={{display:showChrome?undefined:"none"}} data-ft-chrome=""
              className="flex items-center gap-[7px] h-[46px] p-[0_18px] [border-bottom:1px_solid_var(--ft-line)] text-[color:var(--ft-muted)] [font-size:13px]"
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{current.title}</span>
            </div>
            <div
              key={active}
              data-ft-view=""
              className="flex flex-1 flex-col justify-center p-[clamp(22px,4cqi,40px)] [animation:ft-in_0.5s_cubic-bezier(0.3,0.7,0.2,1)]"
            >
              {current.image ? (
                <img className="w-full h-full rounded-[12px] object-cover" src={current.image} alt="" />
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