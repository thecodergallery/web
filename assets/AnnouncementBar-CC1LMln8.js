var e=`import { useEffect, useState, type CSSProperties, useRef } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// Keys, drums, latches and the other moving parts.
const mech = \`/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech='announcement-bar'] [data-cg-pause][data-cg-pause] {
    display: inline-grid;
  }
}
/* A closed bar keeps nothing in the tab order. */
[data-mech='announcement-bar'][data-closed] > div {
  visibility: hidden;
  transition: visibility 0s 0.45s;
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='announcement-bar'] {
  --m-a: var(--ab-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='announcement-bar'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-announcement-bar]{--ab-bg:var(--cg-bg, #0b0b0c);--ab-fg:var(--cg-fg, #f4f4f5);--ab-muted:var(--cg-muted, #a3a3ab);--ab-line:var(--cg-border, #2f2f35);--ab-ink:var(--cg-on-accent,oklch(from_var(--ab-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))}
[data-announcement-bar][data-theme='light']{--ab-bg:var(--cg-bg, #0b0b0c);--ab-fg:var(--cg-fg, #f4f4f5);--ab-muted:var(--cg-muted, #a3a3ab);--ab-line:var(--cg-border, #2f2f35)}
[data-announcement-bar][data-closed]{grid-template-rows:0fr}
[data-announcement-bar][data-closed] [data-ab-clip]{border-bottom-color:transparent}
[data-ab-message][data-state='in']{opacity:0;transform:translateY(100%);pointer-events:none}
[data-ab-message][data-state='out']{opacity:0;transform:translateY(-100%);pointer-events:none}
[data-ab-link]:hover [data-ab-arrow]{transform:translateX(4px)}
[data-ab-close]:hover{background:var(--ab-line);color:var(--ab-fg)}
@container (max-width:640px){[data-ab-inner]{flex-wrap:wrap;row-gap:0}[data-ab-count]{order:1;width:100%;padding-bottom:10px}[data-ab-text]{white-space:normal!important}[data-ab-message]{justify-content:flex-start;font-size:13px}}
@container (max-width:420px){[data-ab-tag]{display:none}}
@media (prefers-reduced-motion:reduce){[data-announcement-bar],[data-ab-message]{transition:none}}\`;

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
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface AnnouncementBarProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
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
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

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
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: AnnouncementBarProps) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [held, setHeld] = useState(false);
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
    if (messages.length < 2 || hold || held || closed) return;
    const t = setTimeout(() => setI((n) => (n + 1) % messages.length), interval);
    return () => clearTimeout(t);
  }, [i, hold, held, closed, interval, messages.length]);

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

  const root = useRef<HTMLDivElement>(null);
  const close = () => {
    // Keyboard: carry on with the next control on the page.
    if (document.activeElement?.matches(':focus-visible')) {
      const stops = Array.from(document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex="0"]'));
      const next = stops.find((el) => !root.current?.contains(el) && !!(root.current!.compareDocumentPosition(el) & 4) && el.offsetParent && !(el as HTMLButtonElement).disabled);
      next?.focus({ preventScroll: true });
    }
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
    <div data-m="pane" ref={root} id={id} data-mech="announcement-bar"
      data-announcement-bar=""
      className={\`grid grid-rows-[1fr] [container-type:inline-size] bg-[var(--ab-bg)] text-[color:var(--ab-fg)] [transition:grid-template-rows_0.45s_cubic-bezier(0.65,0,0.25,1)] \${className}\`}
      data-theme={theme}
      data-closed={closed || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--ab-bg': background || undefined, '--ab-fg': foreground || undefined, '--ab-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-ab-clip="" className="min-h-[0] overflow-hidden [border-bottom:1px_solid_var(--ab-line)] [transition:border-color_0.45s]">
        <div
          data-ab-inner="" className="relative flex items-center gap-[16px] max-w-[1320px] min-h-[44px] mx-auto p-[0_clamp(12px,3cqi,32px)]"
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={(e) => setHold(!(e.target as HTMLElement).closest('[data-cg-pause]'))}
          onBlur={() => setHold(false)}
        >
          <div className="grid flex-1 min-w-[0] overflow-hidden" aria-live="polite">
            {messages.map((m, n) => (
              <p
                key={n}
                data-ab-message=""
                className="[grid-area:1/1] flex items-center justify-center gap-[10px] min-w-[0] m-0 p-[10px_0] [font-size:14px] leading-[1.35] [transition:transform_0.6s_cubic-bezier(0.65,0,0.25,1),opacity_0.6s]"
                data-state={n === i ? 'on' : n === (i - 1 + messages.length) % messages.length ? 'out' : 'in'}
                aria-hidden={n !== i}
              >
                {m.tag && (
                  <span data-m="cap" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                    data-ab-tag=""
                    className="flex-none p-[3px_9px] rounded-[10px] bg-[var(--ab-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--ab-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [font-size:13px] font-semibold "
                  >
                    {m.tag}
                  </span>
                )}
                <span data-ab-text="" className="min-w-[0] overflow-hidden [text-overflow:ellipsis] whitespace-nowrap">{m.text}</span>
                {m.linkLabel && (
                  <a
                    data-ab-link=""
                    className="inline-flex items-center gap-[6px] flex-none text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--ab-fg)_68%,var(--ab-accent)))] font-semibold no-underline whitespace-nowrap"
                    href={m.href || '#'}
                    tabIndex={n === i ? 0 : -1}
                  >
                    {m.linkLabel}
                    <span data-ab-arrow="" className="[transition:transform_0.3s_cubic-bezier(0.3,1.5,0.5,1)]" aria-hidden="true">
                      →
                    </span>
                  </a>
                )}
              </p>
            ))}
          </div>

          {left !== null && (
            <div style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              data-ab-count=""
              className="flex items-center gap-[6px] flex-none [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:13px] tabular-nums"
              aria-label={\`\${endsLabel} \${clock.map((c) => \`\${c.v}\${c.u}\`).join(' ')}\`}
            >
              <span className="mr-[4px] text-[color:var(--ab-muted)] ">{endsLabel}</span>
              {clock.map((c) => (
                <span data-m="cap" key={c.u} className="p-[3px_6px] [border:1px_solid_var(--ab-line)] rounded-[6px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--ab-fg)_68%,var(--ab-accent)))]">
                  <MechDrum text={String(pad(c.v))} />
                  <span className="ml-[1px] text-[color:var(--ab-muted)]">{c.u}</span>
                </span>
              ))}
            </div>
          )}

          {showPause && messages.length > 1 && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ width: 30, height: 30, border: 0 }} />}
          {dismissible && (
            <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              type="button"
              data-ab-close=""
              className="grid place-items-center flex-none w-[30px] h-[30px] p-0 border-0 rounded-full bg-transparent text-[color:var(--ab-muted)] cursor-pointer [transition:background-color_0.2s,color_0.2s]"
              onClick={close}
              aria-label="Close announcement"
            >
              <svg className="w-[16px] h-[16px] fill-none stroke-current [stroke-width:2] [stroke-linecap:round]" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12 M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
      </div>
    <style>{mech}</style></div>
  );
}
`;export{e as default};