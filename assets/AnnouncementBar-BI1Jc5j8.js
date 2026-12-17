var e=`import { useEffect, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-announcement-bar]{--ab-bg:var(--cg-bg, #1b1b18);--ab-fg:var(--cg-fg, #ece8df);--ab-muted:var(--cg-muted, rgba(236,232,223,0.6));--ab-line:var(--cg-border, rgba(236,232,223,0.12));--ab-ink:var(--cg-ink, #121210)}\r
[data-announcement-bar][data-theme='light']{--ab-bg:var(--cg-bg, #121210);--ab-fg:var(--cg-fg, #f4f1ea);--ab-muted:var(--cg-muted, rgba(244,241,234,0.62));--ab-line:var(--cg-border, rgba(244,241,234,0.14))}\r
[data-announcement-bar][data-closed]{grid-template-rows:0fr}\r
[data-announcement-bar][data-closed] [data-ab-clip]{border-bottom-color:transparent}\r
[data-ab-message][data-state='in']{opacity:0;transform:translateY(100%);pointer-events:none}\r
[data-ab-message][data-state='out']{opacity:0;transform:translateY(-100%);pointer-events:none}\r
[data-ab-link]:hover [data-ab-arrow]{transform:translateX(4px)}\r
[data-ab-close]:hover{background:var(--ab-line);color:var(--ab-fg)}\r
@container (max-width:640px){[data-ab-count]{display:none}[data-ab-message]{justify-content:flex-start;font-size:13px}}\r
@container (max-width:420px){[data-ab-tag]{display:none}}\r
@media (prefers-reduced-motion:reduce){[data-announcement-bar],[data-ab-message]{transition:none}}\`;\r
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
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
    <div\r
      data-announcement-bar=""\r
      className={\`grid grid-rows-[1fr] [container-type:inline-size] bg-[var(--ab-bg)] text-[color:var(--ab-fg)] [transition:grid-template-rows_0.45s_cubic-bezier(0.65,0,0.25,1)] \${className}\`}\r
      data-theme={theme}\r
      data-closed={closed || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ab-bg': background || undefined, '--ab-fg': foreground || undefined, '--ab-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-ab-clip="" className="min-h-[0] overflow-hidden [border-bottom:1px_solid_var(--ab-line)] [transition:border-color_0.45s]">\r
        <div\r
          className="relative flex items-center gap-[16px] max-w-[1320px] min-h-[44px] mx-auto p-[0_clamp(12px,3cqi,32px)]"\r
          onPointerEnter={() => setHold(true)}\r
          onPointerLeave={() => setHold(false)}\r
          onFocus={() => setHold(true)}\r
          onBlur={() => setHold(false)}\r
        >\r
          <div className="grid flex-1 min-w-[0] overflow-hidden" aria-live="polite">\r
            {messages.map((m, n) => (\r
              <p\r
                key={n}\r
                data-ab-message=""\r
                className="[grid-area:1/1] flex items-center justify-center gap-[10px] min-w-[0] m-0 p-[10px_0] [font-size:14px] leading-[1.35] [transition:transform_0.6s_cubic-bezier(0.65,0,0.25,1),opacity_0.6s]"\r
                data-state={n === i ? 'on' : n === (i - 1 + messages.length) % messages.length ? 'out' : 'in'}\r
                aria-hidden={n !== i}\r
              >\r
                {m.tag && (\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-ab-tag=""\r
                    className="flex-none p-[3px_9px] rounded-full bg-[var(--ab-accent)] text-[color:var(--ab-ink)] font-mono [font-size:11px] font-semibold tracking-[0.08em] uppercase"\r
                  >\r
                    {m.tag}\r
                  </span>\r
                )}\r
                <span className="min-w-[0] overflow-hidden [text-overflow:ellipsis] whitespace-nowrap">{m.text}</span>\r
                {m.linkLabel && (\r
                  <a\r
                    data-ab-link=""\r
                    className="inline-flex items-center gap-[6px] flex-none text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--ab-fg)_68%,var(--ab-accent)))] font-semibold no-underline whitespace-nowrap"\r
                    href={m.href || '#'}\r
                    tabIndex={n === i ? 0 : -1}\r
                  >\r
                    {m.linkLabel}\r
                    <span data-ab-arrow="" className="[transition:transform_0.3s_cubic-bezier(0.3,1.6,0.5,1)]" aria-hidden="true">\r
                      →\r
                    </span>\r
                  </a>\r
                )}\r
              </p>\r
            ))}\r
          </div>\r
\r
          {left !== null && (\r
            <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-ab-count=""\r
              className="flex items-center gap-[6px] flex-none font-mono [font-size:12px] tabular-nums"\r
              aria-label={\`\${endsLabel} \${clock.map((c) => \`\${c.v}\${c.u}\`).join(' ')}\`}\r
            >\r
              <span className="mr-[4px] text-[color:var(--ab-muted)] tracking-[0.06em] uppercase">{endsLabel}</span>\r
              {clock.map((c) => (\r
                <span key={c.u} className="p-[3px_6px] [border:1px_solid_var(--ab-line)] rounded-[6px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--ab-fg)_68%,var(--ab-accent)))]">\r
                  {pad(c.v)}\r
                  <span className="ml-[1px] text-[color:var(--ab-muted)]">{c.u}</span>\r
                </span>\r
              ))}\r
            </div>\r
          )}\r
\r
          {dismissible && (\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              type="button"\r
              data-ab-close=""\r
              className="grid place-items-center flex-none w-[30px] h-[30px] p-0 border-0 rounded-full bg-transparent text-[color:var(--ab-muted)] cursor-pointer [transition:background-color_0.2s,color_0.2s]"\r
              onClick={close}\r
              aria-label="Close announcement"\r
            >\r
              <svg className="w-[16px] h-[16px] fill-none stroke-current [stroke-width:2] [stroke-linecap:round]" viewBox="0 0 24 24" aria-hidden="true">\r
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