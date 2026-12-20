var e=`import { useEffect, useId, useState } from 'react';\r
import './FeatureTabs.css';\r
\r
/**\r
 * FeatureTabs — a features section with a list of tabs beside a product\r
 * screen. The tabs take turns on their own, a thin bar filling under the\r
 * active one; point at the section and it waits for you. Each tab shows its\r
 * own animated mock screen, or your screenshot. Real tabs, so arrow keys and\r
 * screen readers work. Sizes itself to its own width (stacks on phones).\r
 * Dark or light theme, flat colours. Zero dependencies.\r
 */\r
\r
const KEYS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };\r
const TASKS = [\r
  'Draft the launch post',\r
  'Review the pricing page',\r
  'Ship the onboarding emails',\r
  'Invite the design team',\r
];\r
const BARS = [42, 64, 50, 78, 58, 92, 74];\r
const CHAT = [\r
  ['Can we move the launch to Thursday?', false],\r
  ['Yes. I moved the review and told design.', true],\r
  ['Perfect, thank you!', false],\r
];\r
const CODE = [\r
  [0, 'when', 'a card moves to Done'],\r
  [1, 'then', 'post a note in #launch'],\r
  [1, 'and', 'tag the card owner'],\r
  [0, 'when', 'a task is late by a day'],\r
  [1, 'then', 'nudge the assignee'],\r
];\r
\r
function Visual({ kind }) {\r
  if (kind === 'chart')\r
    return (\r
      <div className="feature-tabs__chart">\r
        <div className="feature-tabs__kpi">\r
          <b>+38%</b>\r
          <span>sign-ups this week</span>\r
        </div>\r
        <div className="feature-tabs__bars">\r
          {BARS.map((h, i) => (\r
            <i key={i} style={{ '--h': \`\${h}%\`, '--d': i }} />\r
          ))}\r
        </div>\r
      </div>\r
    );\r
  if (kind === 'chat')\r
    return (\r
      <div className="feature-tabs__chat">\r
        {CHAT.map(([msg, me], i) => (\r
          <p key={i} data-me={me || undefined} style={{ '--d': i * 3 }}>\r
            {msg}\r
          </p>\r
        ))}\r
        <span className="feature-tabs__typing" style={{ '--d': 9 }}>\r
          <i />\r
          <i />\r
          <i />\r
        </span>\r
      </div>\r
    );\r
  if (kind === 'code')\r
    return (\r
      <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="feature-tabs__code">\r
        {CODE.map(([indent, kw, rest], i) => (\r
          <p key={i} data-indent={indent || undefined} style={{ '--d': i * 2 }}>\r
            <b>{kw}</b> {rest}\r
          </p>\r
        ))}\r
      </div>\r
    );\r
  return (\r
    <ul className="feature-tabs__tasks">\r
      {TASKS.map((t, i) => (\r
        <li key={i} style={{ '--d': i * 2 }}>\r
          <span className="feature-tabs__check" />\r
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
    {\r
      title: 'Plan in one place',\r
      text: 'Projects, docs and tasks live side by side, so nothing gets lost between tools.',\r
      visual: 'tasks',\r
    },\r
    {\r
      title: 'See what is working',\r
      text: 'Live charts for every launch. Spot the trend the day it starts, not at month end.',\r
      visual: 'chart',\r
    },\r
    {\r
      title: 'Talk where you work',\r
      text: 'Comment on any task or line of a doc. Threads stay with the work they are about.',\r
      visual: 'chat',\r
    },\r
    {\r
      title: 'Automate the boring parts',\r
      text: 'Write a rule once and let it run. Move cards, post updates, tag the right person.',\r
      visual: 'code',\r
    },\r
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
}) {\r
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
  const go = (i) => setActive(((i % count) + count) % count);\r
  const onKey = (e) => {\r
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
      className={\`feature-tabs \${className}\`}\r
      data-theme={theme}\r
      data-auto={auto || undefined}\r
      data-paused={paused || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ft-accent': \`var(--cg-accent, \${accent})\`, '--ft-interval': \`\${interval}s\` }}\r
      onPointerEnter={() => setPaused(pauseOnHover)}\r
      onPointerLeave={() => setPaused(false)}\r
      onFocus={() => setPaused(true)}\r
      onBlur={() => setPaused(false)}\r
    >\r
      <div className="feature-tabs__inner">\r
        <header className="feature-tabs__head">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="feature-tabs__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="feature-tabs__title">{title}</h2>\r
          {text && <p className="feature-tabs__text">{text}</p>}\r
        </header>\r
        <div className="feature-tabs__body">\r
          <div className="feature-tabs__list" role="tablist" aria-orientation="vertical" onKeyDown={onKey}>\r
            {features.map((f, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={i}\r
                type="button"\r
                role="tab"\r
                id={\`\${id}-tab\${i}\`}\r
                className="feature-tabs__tab"\r
                aria-selected={i === active}\r
                aria-controls={\`\${id}-panel\`}\r
                tabIndex={i === active ? 0 : -1}\r
                data-active={i === active || undefined}\r
                onClick={() => go(i)}\r
              >\r
                <span className="feature-tabs__tab-title">\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="feature-tabs__num">{showNumbers && String(i + 1).padStart(2, '0')}</span>\r
                  {f.title}\r
                </span>\r
                <span className="feature-tabs__tab-text">\r
                  <span>{showDetails ? f.text : null}</span>\r
                </span>\r
                <span className="feature-tabs__bar">\r
                  <span className="feature-tabs__fill" onAnimationEnd={() => go(i + 1)} />\r
                </span>\r
              </button>\r
            ))}\r
          </div>\r
          <div\r
            className="feature-tabs__screen"\r
            role="tabpanel"\r
            id={\`\${id}-panel\`}\r
            aria-labelledby={\`\${id}-tab\${active}\`}\r
          >\r
            <div style={{display:showChrome?undefined:"none"}} className="feature-tabs__chrome" aria-hidden="true">\r
              <i />\r
              <i />\r
              <i />\r
              <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{current.title}</span>\r
            </div>\r
            <div key={active} className="feature-tabs__view">\r
              {current.image ? (\r
                <img className="feature-tabs__img" src={current.image} alt="" />\r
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