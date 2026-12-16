var e=`import { useEffect, useState, type CSSProperties } from 'react';
import './AnnouncementBar.css';

export interface Announcement {
  /** Small pill before the message, such as New. */
  tag?: string;
  text: string;
  linkLabel?: string;
  href?: string;
}

/**
 * AnnouncementBar — a slim bar for the top of a page. Several messages
 * take turns, sliding up one after another, and pause while someone points
 * at the bar. Give it an end date and a live countdown ticks beside the
 * message. A close button hides it, and with a storage key it stays hidden
 * on the next visit. Sizes itself to its own width. Dark or light theme,
 * flat colours. Zero dependencies.
 */
export interface AnnouncementBarProps {
  /** The messages, in order: { tag?, text, linkLabel?, href? }. */
  messages?: Announcement[];
  /** Milliseconds each message stays. */
  interval?: number;
  /** End of an offer, as a date string. Shows a countdown. Empty hides it. */
  endsAt?: string;
  /** Words before the countdown. */
  endsLabel?: string;
  /** Show a close button. */
  dismissible?: boolean;
  /** Remembers a closed bar in the browser under this key. Empty forgets it. */
  storageKey?: string;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the tag, link and countdown. */
  background?: string;
  foreground?: string;
  accent?: string;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function AnnouncementBar({
  messages = [
    { tag: 'New', text: 'Evening appointments now on Wednesdays until 8pm.', linkLabel: 'Book a time', href: '#' },
    { tag: 'Offer', text: 'New patients get a check-up and clean for $59 this month.', linkLabel: 'Claim it', href: '#' },
    { text: 'Rated 4.9 out of 5 from 1,200 Google reviews.', linkLabel: 'Read them', href: '#' },
  ],
  interval = 4500,
  endsAt = '',
  endsLabel = 'Ends in',
  dismissible = true,
  storageKey = '',
  theme = 'dark', // 'dark' | 'light'
  background = undefined,
  foreground = undefined,
  accent = '#8CC7B5',
  className = '',
}: AnnouncementBarProps) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [closed, setClosed] = useState(false);
  const [left, setLeft] = useState<number | null>(null); // ms to the end date, after mount

  // stays closed on the next visit when a key is given
  useEffect(() => {
    if (!storageKey) return;
    try {
      if (localStorage.getItem(storageKey) === 'closed') {
        const frame = requestAnimationFrame(() => setClosed(true));
        return () => cancelAnimationFrame(frame);
      }
    } catch {
      /* storage blocked */
    }
    return undefined;
  }, [storageKey]);

  useEffect(() => {
    if (messages.length < 2 || hold || closed) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % messages.length), interval);
    return () => clearTimeout(t);
  }, [i, hold, closed, interval, messages.length]);

  useEffect(() => {
    const end = endsAt ? new Date(endsAt).getTime() : NaN;
    if (Number.isNaN(end)) {
      const frame = requestAnimationFrame(() => setLeft(null));
      return () => cancelAnimationFrame(frame);
    }
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    const first = requestAnimationFrame(tick);
    const t = setInterval(tick, 1000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(t);
    };
  }, [endsAt]);

  const close = () => {
    setClosed(true);
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, 'closed');
    } catch {
      /* storage blocked */
    }
  };

  const s = left === null ? 0 : Math.floor(left / 1000);
  const clock = [
    { v: Math.floor(s / 86400), u: 'd' },
    { v: Math.floor((s % 86400) / 3600), u: 'h' },
    { v: Math.floor((s % 3600) / 60), u: 'm' },
    { v: s % 60, u: 's' },
  ];

  return (
    <div className={\`announcement-bar \${className}\`} data-theme={theme} data-closed={closed || undefined} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--ab-bg': background || undefined, '--ab-fg': foreground || undefined, '--ab-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="announcement-bar__clip">
        <div
          className="announcement-bar__inner"
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div className="announcement-bar__track" aria-live="polite">
            {messages.map((m, n) => (
              <p key={n} className="announcement-bar__message" data-state={n === i ? 'on' : n === (i - 1 + messages.length) % messages.length ? 'out' : 'in'} aria-hidden={n !== i}>
                {m.tag && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="announcement-bar__tag">{m.tag}</span>}
                <span className="announcement-bar__text">{m.text}</span>
                {m.linkLabel && (
                  <a className="announcement-bar__link" href={m.href || '#'} tabIndex={n === i ? 0 : -1}>
                    {m.linkLabel}
                    <span className="announcement-bar__arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                )}
              </p>
            ))}
          </div>

          {left !== null && (
            <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="announcement-bar__count" aria-label={\`\${endsLabel} \${clock.map((c) => \`\${c.v}\${c.u}\`).join(' ')}\`}>
              <span className="announcement-bar__count-label">{endsLabel}</span>
              {clock.map((c) => (
                <span key={c.u} className="announcement-bar__unit">
                  {pad(c.v)}
                  <span className="announcement-bar__unit-name">{c.u}</span>
                </span>
              ))}
            </div>
          )}

          {dismissible && (
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="announcement-bar__close" onClick={close} aria-label="Close announcement">
              <svg className="announcement-bar__close-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12 M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
`;export{e as default};