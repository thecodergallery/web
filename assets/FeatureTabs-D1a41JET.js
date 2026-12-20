var e=`import { useEffect, useId, useState, type CSSProperties, type KeyboardEvent } from 'react';\r
\r
const STYLES = \`[data-feature-tabs]{--ft-bg:var(--cg-bg, #121210);--ft-fg:var(--cg-fg, #ece8df);--ft-muted:var(--cg-muted, rgba(236,232,223,0.62));--ft-line:var(--cg-border, rgba(236,232,223,0.14));--ft-panel:var(--cg-card, #1c1c19);--ft-soft:rgba(236,232,223,0.08)}\r
[data-feature-tabs][data-theme='light']{--ft-bg:var(--cg-bg, #f0f7ff);--ft-fg:var(--cg-fg, #182347);--ft-muted:var(--cg-muted, rgba(18,18,16,0.62));--ft-line:var(--cg-border, rgba(18,18,16,0.12));--ft-panel:var(--cg-card, #ffffff);--ft-soft:rgba(18,18,16,0.06)}\r
[data-ft-tab]{border:0;border-top:1px solid var(--ft-line)}\r
[data-ft-tab]:hover,[data-ft-tab][data-active]{color:var(--ft-fg)}\r
[data-ft-tab]:focus-visible{outline:2px solid var(--cg-focus,var(--ft-fg));outline-offset:4px;border-radius:4px}\r
[data-ft-tab-text] span{min-height:0;overflow:hidden;padding-left:calc(clamp(1.125rem,2cqi,1.375rem) * 0.62 * 2.4 + 14px);color:var(--ft-muted);font-size:15px;line-height:1.55;opacity:0;transition:opacity 0.3s}\r
[data-ft-tab][data-active] [data-ft-tab-text]{grid-template-rows:1fr}\r
[data-ft-tab][data-active] [data-ft-tab-text] span{padding-top:10px;opacity:1;transition-delay:0.1s}\r
[data-ft-tab][data-active] [data-ft-fill]{transform:scaleX(1)}\r
[data-feature-tabs][data-auto] [data-ft-tab][data-active] [data-ft-fill]{animation:ft-fill var(--ft-interval) linear forwards}\r
[data-feature-tabs][data-paused] [data-ft-tab][data-active] [data-ft-fill]{animation-play-state:paused}\r
[data-ft-chrome] i{width:10px;height:10px;border-radius:50%;background:var(--ft-line)}\r
[data-ft-chrome] span{margin-left:10px}\r
[data-ft-tasks] li{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:12px;background:var(--ft-soft);font-size:15px;animation:ft-rise 0.45s calc(var(--d) * 90ms) both}\r
[data-ft-check]::after{content:'';position:absolute;left:6px;top:2px;width:5px;height:10px;border:solid #121210;border-width:0 2px 2px 0;transform:rotate(45deg) scale(0);animation:ft-pop 0.3s calc(var(--d) * 90ms + 600ms) both}\r
[data-ft-kpi] b{color:var(--ft-fg);font-size:clamp(2rem,4cqi,2.75rem);font-weight:600;letter-spacing:-0.04em}\r
[data-ft-bars] i{flex:1;height:var(--h);border-radius:6px 6px 0 0;background:var(--ft-soft);transform-origin:bottom;animation:ft-grow 0.7s calc(var(--d) * 70ms) cubic-bezier(0.3,0.7,0.2,1) both}\r
[data-ft-bars] i:nth-child(6){background:var(--ft-accent)}\r
[data-ft-chat] p{align-self:flex-start;max-width:78%;margin:0;padding:12px 16px;border-radius:18px 18px 18px 6px;background:var(--ft-soft);font-size:15px;line-height:1.45;animation:ft-rise 0.45s calc(var(--d) * 110ms) both}\r
[data-ft-chat] p[data-me]{align-self:flex-end;border-radius:18px 18px 6px 18px;background:var(--ft-accent);color:var(--cg-ink, #121210)}\r
[data-ft-typing] i{width:6px;height:6px;border-radius:50%;background:var(--ft-muted);animation:ft-dot 1.2s infinite}\r
[data-ft-typing] i:nth-child(2){animation-delay:0.15s}\r
[data-ft-typing] i:nth-child(3){animation-delay:0.3s}\r
[data-ft-code] p{margin:0;padding:8px 12px;border-left:2px solid transparent;border-radius:6px;animation:ft-rise 0.4s calc(var(--d) * 90ms) both}\r
[data-ft-code] p[data-indent]{margin-left:28px;border-left-color:var(--ft-line);border-radius:0 6px 6px 0}\r
[data-ft-code] b{color:var(--ft-accent);font-weight:600}\r
@container (min-width:820px){[data-ft-body]{grid-template-columns:minmax(0,0.85fr) minmax(0,1.15fr);align-items:stretch}[data-ft-screen]{min-height:440px}}\r
@keyframes ft-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}\r
@keyframes ft-in{from{opacity:0;transform:translateY(10px)}}\r
@keyframes ft-rise{from{opacity:0;transform:translateY(8px)}}\r
@keyframes ft-grow{from{transform:scaleY(0)}}\r
@keyframes ft-tick{to{border-color:var(--ft-accent);background:var(--ft-accent)}}\r
@keyframes ft-pop{to{transform:rotate(45deg) scale(1)}}\r
@keyframes ft-dot{0%, 60%, 100%{opacity:0.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}\r
@media (prefers-reduced-motion:reduce){[data-ft-view],[data-ft-tasks] li,[data-ft-chat] p,[data-ft-typing],[data-ft-code] p,[data-ft-bars] i,[data-ft-typing] i{animation:none}[data-ft-check],[data-ft-check]::after{animation-duration:0s;animation-delay:0s}[data-ft-tab-text],[data-ft-tab-text] span{transition:none}}\`;\r
\r
export interface Feature {\r
  title: string;\r
  text: string;\r
  /** Built-in mock screen: 'tasks' | 'chart' | 'chat' | 'code'. */\r
  visual?: 'tasks' | 'chart' | 'chat' | 'code';\r
  /** Your own screenshot. Replaces the built-in screen. */\r
  image?: string;\r
}\r
\r
/**\r
 * FeatureTabs — a features section with a list of tabs beside a product\r
 * screen. The tabs take turns on their own, a thin bar filling under the\r
 * active one; point at the section and it waits for you. Each tab shows its\r
 * own animated mock screen, or your screenshot. Real tabs, so arrow keys and\r
 * screen readers work. Sizes itself to its own width (stacks on phones).\r
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface FeatureTabsProps {\r
  startTab?: number;\r
  pauseOnHover?: boolean;\r
  showNumbers?: boolean;\r
  showDetails?: boolean;\r
  showChrome?: boolean;\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The tabs: { title, text, visual?, image? }. */\r
  features?: Feature[];\r
  /** Seconds each tab stays before the next one. */\r
  interval?: number;\r
  /** Move to the next tab on its own. */\r
  autoPlay?: boolean;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the progress bar and the screens. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const KEYS: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };\r
const TASKS = ['Draft the launch post', 'Review the pricing page', 'Ship the onboarding emails', 'Invite the design team'];\r
const BARS = [42, 64, 50, 78, 58, 92, 74];\r
const CHAT: [string, boolean][] = [\r
  ['Can we move the launch to Thursday?', false],\r
  ['Yes. I moved the review and told design.', true],\r
  ['Perfect, thank you!', false],\r
];\r
const CODE: [number, string, string][] = [\r
  [0, 'when', 'a card moves to Done'],\r
  [1, 'then', 'post a note in #launch'],\r
  [1, 'and', 'tag the card owner'],\r
  [0, 'when', 'a task is late by a day'],\r
  [1, 'then', 'nudge the assignee'],\r
];\r
\r
function Visual({ kind }: { kind: NonNullable<Feature['visual']> }) {\r
  if (kind === 'chart')\r
    return (\r
      <div className="flex flex-1 flex-col gap-[24px]">\r
        <div data-ft-kpi="" className="flex items-baseline gap-[12px] text-[color:var(--ft-muted)] [font-size:14px]">\r
          <b>+38%</b>\r
          <span>sign-ups this week</span>\r
        </div>\r
        <div data-ft-bars="" className="flex flex-1 items-end gap-[10px] min-h-[160px] [border-bottom:1px_solid_var(--ft-line)]">\r
          {BARS.map((h, i) => (\r
            <i key={i} style={{ '--h': \`\${h}%\`, '--d': i } as CSSProperties} />\r
          ))}\r
        </div>\r
      </div>\r
    );\r
  if (kind === 'chat')\r
    return (\r
      <div data-ft-chat="" className="flex flex-col gap-[12px]">\r
        {CHAT.map(([msg, me], i) => (\r
          <p key={i} data-me={me || undefined} style={{ '--d': i * 3 } as CSSProperties}>\r
            {msg}\r
          </p>\r
        ))}\r
        <span\r
          data-ft-typing=""\r
          className="flex self-start gap-[4px] p-[14px_16px] rounded-[18px] bg-[var(--ft-soft)] [animation:ft-rise_0.45s_calc(var(--d)_*_110ms)_both]"\r
          style={{ '--d': 9 } as CSSProperties}\r
        >\r
          <i />\r
          <i />\r
          <i />\r
        </span>\r
      </div>\r
    );\r
  if (kind === 'code')\r
    return (\r
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ft-code="" className="grid gap-[4px] font-mono [font-size:clamp(13px,1.6cqi,15px)]">\r
        {CODE.map(([indent, kw, rest], i) => (\r
          <p key={i} data-indent={indent || undefined} style={{ '--d': i * 2 } as CSSProperties}>\r
            <b>{kw}</b> {rest}\r
          </p>\r
        ))}\r
      </div>\r
    );\r
  return (\r
    <ul data-ft-tasks="" className="grid gap-[10px] m-0 p-0 list-none">\r
      {TASKS.map((t, i) => (\r
        <li key={i} style={{ '--d': i * 2 } as CSSProperties}>\r
          <span\r
            data-ft-check=""\r
            className="relative flex-none w-[20px] h-[20px] [border:1.5px_solid_var(--ft-line)] rounded-[6px] [animation:ft-tick_0.3s_calc(var(--d)_*_90ms_+_500ms)_both]"\r
          />\r
          {t}\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
\r
export default function FeatureTabs({\r
  eyebrow = 'Features',\r
  title = 'One workspace. Every part of the launch.',\r
  text = 'Plan it, track it, talk about it and automate the rest, without switching tabs.',\r
  features = [\r
    { title: 'Plan in one place', text: 'Projects, docs and tasks live side by side, so nothing gets lost between tools.', visual: 'tasks' },\r
    { title: 'See what is working', text: 'Live charts for every launch. Spot the trend the day it starts, not at month end.', visual: 'chart' },\r
    { title: 'Talk where you work', text: 'Comment on any task or line of a doc. Threads stay with the work they are about.', visual: 'chat' },\r
    { title: 'Automate the boring parts', text: 'Write a rule once and let it run. Move cards, post updates, tag the right person.', visual: 'code' },\r
  ],\r
  interval = 6,\r
  autoPlay = true,\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#82B1FF',\r
  startTab = 1,\r
  pauseOnHover = true,\r
  showNumbers = true,\r
  showDetails = true,\r
  showChrome = true,\r
  className = '',\r
}: FeatureTabsProps) {\r
  const id = useId();\r
  const [active, setActive] = useState(Math.max(0, Math.min(features.length - 1, startTab - 1)));\r
  const [paused, setPaused] = useState(false);\r
  const [still, setStill] = useState(false);\r
  useEffect(() => {\r
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    const syncMotion = () => setStill(media.matches);\r
    const frame = requestAnimationFrame(syncMotion);\r
    media.addEventListener('change', syncMotion);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      media.removeEventListener('change', syncMotion);\r
    };\r
  }, []);\r
\r
  const count = features.length;\r
  const current = features[Math.min(active, count - 1)];\r
  const auto = autoPlay && !still && count > 1;\r
  const go = (i: number) => setActive(((i % count) + count) % count);\r
  const onKey = (e: KeyboardEvent) => {\r
    const step = KEYS[e.key];\r
    if (!step) return;\r
    e.preventDefault();\r
    const next = (((active + step) % count) + count) % count;\r
    go(next);\r
    document.getElementById(\`\${id}-tab\${next}\`)?.focus();\r
  };\r
\r
  if (!current) return null;\r
  return (\r
    <section\r
      data-feature-tabs=""\r
      className={\`[container-type:inline-size] bg-[var(--ft-bg)] text-[color:var(--ft-fg)] \${className}\`}\r
      data-theme={theme}\r
      data-auto={auto || undefined}\r
      data-paused={paused || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ft-accent': \`var(--cg-accent, \${accent})\`, '--ft-interval': \`\${interval}s\` } as CSSProperties}\r
      onPointerEnter={() => setPaused(pauseOnHover)}\r
      onPointerLeave={() => setPaused(false)}\r
      onFocus={() => setPaused(true)}\r
      onBlur={() => setPaused(false)}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="max-w-[720px] mb-[clamp(36px,5cqi,64px)]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--ft-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[30em] m-[18px_0_0] text-[color:var(--ft-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
        <div data-ft-body="" className="grid gap-[clamp(28px,4cqi,56px)]">\r
          <div className="flex flex-col" role="tablist" aria-orientation="vertical" onKeyDown={onKey}>\r
            {features.map((f, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={i}\r
                type="button"\r
                role="tab"\r
                id={\`\${id}-tab\${i}\`}\r
                data-ft-tab=""\r
                className="grid gap-[0] p-[22px_0_0] bg-transparent text-[color:var(--ft-muted)] [font:inherit] text-left cursor-pointer [transition:color_0.3s]"\r
                aria-selected={i === active}\r
                aria-controls={\`\${id}-panel\`}\r
                tabIndex={i === active ? 0 : -1}\r
                data-active={i === active || undefined}\r
                onClick={() => go(i)}\r
              >\r
                <span className="flex items-baseline gap-[14px] [font-size:clamp(1.125rem,2cqi,1.375rem)] font-medium tracking-[-0.015em]">\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:0.62em] tracking-[0.06em] text-[color:var(--ft-muted)]">{showNumbers && String(i + 1).padStart(2, '0')}</span>\r
                  {f.title}\r
                </span>\r
                <span data-ft-tab-text="" className="grid grid-rows-[0fr] [transition:grid-template-rows_0.45s_cubic-bezier(0.3,0.7,0.2,1)]">\r
                  <span>{showDetails ? f.text : null}</span>\r
                </span>\r
                <span className="block h-[2px] mt-[22px] overflow-hidden">\r
                  <span data-ft-fill="" className="block h-full bg-[var(--ft-accent)] [transform:scaleX(0)] origin-left" onAnimationEnd={() => go(i + 1)} />\r
                </span>\r
              </button>\r
            ))}\r
          </div>\r
          <div\r
            data-ft-screen=""\r
            className="relative flex flex-col min-h-[340px] overflow-hidden [border:1px_solid_var(--ft-line)] rounded-[22px] bg-[var(--ft-panel)]"\r
            role="tabpanel"\r
            id={\`\${id}-panel\`}\r
            aria-labelledby={\`\${id}-tab\${active}\`}\r
          >\r
            <div\r
              style={{display:showChrome?undefined:"none"}} data-ft-chrome=""\r
              className="flex items-center gap-[7px] h-[46px] p-[0_18px] [border-bottom:1px_solid_var(--ft-line)] text-[color:var(--ft-muted)] [font-size:13px]"\r
              aria-hidden="true"\r
            >\r
              <i />\r
              <i />\r
              <i />\r
              <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{current.title}</span>\r
            </div>\r
            <div\r
              key={active}\r
              data-ft-view=""\r
              className="flex flex-1 flex-col justify-center p-[clamp(22px,4cqi,40px)] [animation:ft-in_0.5s_cubic-bezier(0.3,0.7,0.2,1)]"\r
            >\r
              {current.image ? (\r
                <img className="w-full h-full rounded-[12px] object-cover" src={current.image} alt="" />\r
              ) : (\r
                <Visual kind={current.visual ?? 'tasks'} />\r
              )}\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};