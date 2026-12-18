var e=`import { useEffect, useState, type CSSProperties } from 'react';\r
import './AnnouncementBar.css';\r
\r
export interface Announcement {\r
  /** Small pill before the message, such as New. */\r
  tag?: string;\r
  text: string;\r
  linkLabel?: string;\r
  href?: string;\r
}\r
\r
/**\r
 * AnnouncementBar — a slim bar for the top of a page. Several messages\r
 * take turns, sliding up one after another, and pause while someone points\r
 * at the bar. Give it an end date and a live countdown ticks beside the\r
 * message. A close button hides it, and with a storage key it stays hidden\r
 * on the next visit. Sizes itself to its own width. Dark or light theme,\r
 * flat colours. Zero dependencies.\r
 */\r
export interface AnnouncementBarProps {\r
  /** The messages, in order: { tag?, text, linkLabel?, href? }. */\r
  messages?: Announcement[];\r
  /** Milliseconds each message stays. */\r
  interval?: number;\r
  /** End of an offer, as a date string. Shows a countdown. Empty hides it. */\r
  endsAt?: string;\r
  /** Words before the countdown. */\r
  endsLabel?: string;\r
  /** Show a close button. */\r
  dismissible?: boolean;\r
  /** Remembers a closed bar in the browser under this key. Empty forgets it. */\r
  storageKey?: string;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the tag, link and countdown. */\r
  background?: string;\r
  foreground?: string;\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const pad = (n: number) => String(n).padStart(2, '0');\r
\r
export default function AnnouncementBar({\r
  messages = [\r
    { tag: 'New', text: 'Evening appointments now on Wednesdays until 8pm.', linkLabel: 'Book a time', href: '#' },\r
    { tag: 'Offer', text: 'New patients get a check-up and clean for $59 this month.', linkLabel: 'Claim it', href: '#' },\r
    { text: 'Rated 4.9 out of 5 from 1,200 Google reviews.', linkLabel: 'Read them', href: '#' },\r
  ],\r
  interval = 4500,\r
  endsAt = '',\r
  endsLabel = 'Ends in',\r
  dismissible = true,\r
  storageKey = '',\r
  theme = 'dark', // 'dark' | 'light'\r
  background = undefined,\r
  foreground = undefined,\r
  accent = '#8CC7B5',\r
  className = '',\r
}: AnnouncementBarProps) {\r
  const [i, setI] = useState(0);\r
  const [hold, setHold] = useState(false);\r
  const [closed, setClosed] = useState(false);\r
  const [left, setLeft] = useState<number | null>(null); // ms to the end date, after mount\r
\r
  // stays closed on the next visit when a key is given\r
  useEffect(() => {\r
    if (!storageKey) return;\r
    try {\r
      if (localStorage.getItem(storageKey) === 'closed') {\r
        const frame = requestAnimationFrame(() => setClosed(true));\r
        return () => cancelAnimationFrame(frame);\r
      }\r
    } catch {\r
      /* storage blocked */\r
    }\r
    return undefined;\r
  }, [storageKey]);\r
\r
  useEffect(() => {\r
    if (messages.length < 2 || hold || closed) return;\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const t = setTimeout(() => setI((n) => (n + 1) % messages.length), interval);\r
    return () => clearTimeout(t);\r
  }, [i, hold, closed, interval, messages.length]);\r
\r
  useEffect(() => {\r
    const end = endsAt ? new Date(endsAt).getTime() : NaN;\r
    if (Number.isNaN(end)) {\r
      const frame = requestAnimationFrame(() => setLeft(null));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    const tick = () => setLeft(Math.max(0, end - Date.now()));\r
    const first = requestAnimationFrame(tick);\r
    const t = setInterval(tick, 1000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      clearInterval(t);\r
    };\r
  }, [endsAt]);\r
\r
  const close = () => {\r
    setClosed(true);\r
    if (!storageKey) return;\r
    try {\r
      localStorage.setItem(storageKey, 'closed');\r
    } catch {\r
      /* storage blocked */\r
    }\r
  };\r
\r
  const s = left === null ? 0 : Math.floor(left / 1000);\r
  const clock = [\r
    { v: Math.floor(s / 86400), u: 'd' },\r
    { v: Math.floor((s % 86400) / 3600), u: 'h' },\r
    { v: Math.floor((s % 3600) / 60), u: 'm' },\r
    { v: s % 60, u: 's' },\r
  ];\r
\r
  return (\r
    <div className={\`announcement-bar \${className}\`} data-theme={theme} data-closed={closed || undefined} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ab-bg': background || undefined, '--ab-fg': foreground || undefined, '--ab-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="announcement-bar__clip">\r
        <div\r
          className="announcement-bar__inner"\r
          onPointerEnter={() => setHold(true)}\r
          onPointerLeave={() => setHold(false)}\r
          onFocus={() => setHold(true)}\r
          onBlur={() => setHold(false)}\r
        >\r
          <div className="announcement-bar__track" aria-live="polite">\r
            {messages.map((m, n) => (\r
              <p key={n} className="announcement-bar__message" data-state={n === i ? 'on' : n === (i - 1 + messages.length) % messages.length ? 'out' : 'in'} aria-hidden={n !== i}>\r
                {m.tag && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="announcement-bar__tag">{m.tag}</span>}\r
                <span className="announcement-bar__text">{m.text}</span>\r
                {m.linkLabel && (\r
                  <a className="announcement-bar__link" href={m.href || '#'} tabIndex={n === i ? 0 : -1}>\r
                    {m.linkLabel}\r
                    <span className="announcement-bar__arrow" aria-hidden="true">\r
                      →\r
                    </span>\r
                  </a>\r
                )}\r
              </p>\r
            ))}\r
          </div>\r
\r
          {left !== null && (\r
            <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="announcement-bar__count" aria-label={\`\${endsLabel} \${clock.map((c) => \`\${c.v}\${c.u}\`).join(' ')}\`}>\r
              <span className="announcement-bar__count-label">{endsLabel}</span>\r
              {clock.map((c) => (\r
                <span key={c.u} className="announcement-bar__unit">\r
                  {pad(c.v)}\r
                  <span className="announcement-bar__unit-name">{c.u}</span>\r
                </span>\r
              ))}\r
            </div>\r
          )}\r
\r
          {dismissible && (\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="announcement-bar__close" onClick={close} aria-label="Close announcement">\r
              <svg className="announcement-bar__close-icon" viewBox="0 0 24 24" aria-hidden="true">\r
                <path d="M6 6l12 12 M18 6L6 18" />\r
              </svg>\r
            </button>\r
          )}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};