var e=`import { useEffect, useRef, useId, useState, type CSSProperties, type FormEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`@container (max-width: 420px) {
  [data-nl-field] {
    flex-direction: column;
    align-items: stretch !important;
  }
  [data-nl-field] > input {
    flex: none !important;
  }
  [data-nl-field] > button {
    justify-content: center;
  }
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='newsletter-signup'] {
  --m-a: var(--nl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='newsletter-signup'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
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
[data-mech='newsletter-signup'] [data-m~='row']:active {
  translate: 0 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-newsletter-signup]{--nl-bg:var(--cg-bg, #0b0b0c);--nl-fg:var(--cg-fg, #f4f4f5);--nl-muted:var(--cg-muted, #a3a3ab);--nl-line:var(--cg-border, #2f2f35);--nl-card:var(--cg-card, #232328);--nl-field:var(--cg-ink, #101011);--nl-bad:#e0876a}
[data-newsletter-signup][data-theme='light']{--nl-bg:var(--cg-bg, #f0f0ef);--nl-fg:var(--cg-fg, #101011);--nl-muted:var(--cg-muted, #57575c);--nl-line:var(--cg-border, #d2d2d1);--nl-card:var(--cg-card, #ffffff);--nl-field:#f0f0ef;--nl-bad:#b5482a}
[data-nl-field]:focus-within{outline:2px solid var(--cg-focus,var(--nl-fg));outline-offset:2px;border-color:var(--cg-focus,var(--nl-fg))}
[data-nl-field][data-bad]{border-color:var(--nl-bad)}
[data-nl-field][data-shake='a']{animation:newsletter-signup-shake-a 0.4s}
[data-nl-field][data-shake='b']{animation:newsletter-signup-shake-b 0.4s}
@keyframes newsletter-signup-shake-a{20%, 60%{transform:translateX(-6px)}40%, 80%{transform:translateX(6px)}}
@keyframes newsletter-signup-shake-b{20%, 60%{transform:translateX(-6px)}40%, 80%{transform:translateX(6px)}}
[data-nl-input]{font:inherit;font-size:16px}
[data-nl-input]:focus,[data-nl-input]:focus-visible{outline:none}
[data-nl-input]::placeholder{color:var(--nl-muted)}
[data-nl-button]{font:inherit;font-size:15px;font-weight:600}
[data-nl-button]:hover{transform:translateY(-1px)}
[data-nl-button]:focus-visible{outline:2px solid var(--nl-fg);outline-offset:3px}
[data-nl-button]:hover [data-nl-plane]{transform:translate(2px,-2px) rotate(-8deg)}
[data-nl-button][data-sending]{cursor:progress}
[data-nl-button][data-sending] [data-nl-plane]{animation:newsletter-signup-fly 1s cubic-bezier(0.5,0,0.75,0) infinite}
@keyframes newsletter-signup-fly{0%{transform:none;opacity:1}60%{transform:translate(26px,-26px) rotate(-12deg);opacity:0}61%{transform:translate(-22px,22px);opacity:0}100%{transform:none;opacity:1}}
[data-nl-note][data-bad]{color:var(--nl-bad)}
@keyframes newsletter-signup-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
[data-nl-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:newsletter-signup-draw 0.6s 0.1s forwards}
[data-nl-done-icon] path{stroke-dasharray:36;stroke-dashoffset:36;animation:newsletter-signup-draw 0.35s 0.6s forwards}
@keyframes newsletter-signup-draw{to{stroke-dashoffset:0}}
[data-nl-proof] strong{color:var(--nl-fg);font-weight:600}
[data-nl-faces] i{display:grid;place-items:center;width:30px;height:30px;margin-left:-8px;border:2px solid var(--nl-card);border-radius:50%;color:var(--cg-ink, #101011);font-size:10px;font-style:normal;font-weight:700}
[data-nl-faces] i:first-child{margin-left:0}
[data-nl-issue]:last-child{border-bottom:1px solid var(--nl-line)}
[data-nl-issue-link]:hover [data-nl-issue-arrow],[data-nl-issue-link]:focus-visible [data-nl-issue-arrow]{opacity:1;transform:none}
@container (min-width:720px){[data-nl-card]{grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr);align-items:center}}
@media (prefers-reduced-motion:reduce){[data-nl-field][data-shake],[data-nl-done],[data-nl-button][data-sending] [data-nl-plane]{animation:none}[data-nl-done-icon] circle,[data-nl-done-icon] path{animation:none;stroke-dashoffset:0}}
[data-newsletter-signup][data-theme='light'] {--nl-card: var(--cg-card, #ffffff); --nl-field: #fff;}
[data-newsletter-signup] h2 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 600;}
[data-newsletter-signup][data-theme='light'] > div > div {border: 2px solid var(--nl-fg); border-radius: 10px; box-shadow: 7px 7px var(--nl-fg);}\`;

export interface Issue {
  /** Issue number or short label, such as No. 128. */
  number: string;
  title: string;
  date?: string;
  href?: string;
}

/**
 * NewsletterSignup — a newsletter section. Your pitch and an email field on
 * one side, your latest issues on the other. A wrong address gives a gentle
 * shake, and on sending the paper plane flies off and a drawn tick takes the
 * form's place. Sizes itself to its own width. Dark or light theme, flat
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface NewsletterSignupProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  placeholder?: string;
  buttonLabel?: string;
  /** Small line under the field. Empty hides it. */
  note?: string;
  /** Reader count beside the faces, such as 12,400 readers. Empty hides it. */
  readers?: string;
  /** Recent issues: { number, title, date?, href? }. Empty hides the list. */
  issues?: Issue[];
  /** Heading of the issues list. */
  issuesLabel?: string;
  successTitle?: string;
  successText?: string;
  /** Gets the email address. Throw to show an error. Without it the form only pretends. */
  onSubscribe?: (email: string) => void | Promise<void>;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the button and highlights. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const FACES = [
  ['AK', '#c9c9cc'],
  ['JM', '#a9a9b0'],
  ['SR', '#e4e4e2'],
  ['LT', '#8f8f98'],
] as const;
const valid = (s: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s.trim());

export default function NewsletterSignup({
  eyebrow = 'Newsletter',
  title = 'Good ideas, once a week.',
  text = 'One short email every Thursday with the best of what we learned building for the web. Five minutes to read, no fluff.',
  placeholder = 'you@company.com',
  buttonLabel = 'Subscribe',
  note = 'No spam. Leave with one click.',
  readers = '12,400 readers',
  issues = [
    { number: 'No. 128', title: 'Why your hero section is too long', date: 'Dec 11', href: '#' },
    { number: 'No. 127', title: 'Five checkout fixes that pay for themselves', date: 'Dec 4', href: '#' },
    { number: 'No. 126', title: 'Motion that helps instead of shows off', date: 'Nov 27', href: '#' },
  ],
  issuesLabel = 'Latest issues',
  successTitle = "You're in.",
  successText = 'Check your inbox and confirm your address to get Thursday’s issue.',
  onSubscribe,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: NewsletterSignupProps) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'invalid' | 'sending' | 'done' | 'error'>('idle');
  // The form is replaced by this message, so the keyboard position moves here instead of getting lost.
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === 'done' && (!document.activeElement || document.activeElement === document.body)) doneRef.current?.focus({ preventScroll: true });
  }, [status]);
  const [shake, setShake] = useState(0);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!valid(email)) {
      setStatus('invalid');
      setShake((s) => s + 1);
      return;
    }
    setStatus('sending');
    try {
      if (onSubscribe) await onSubscribe(email.trim());
      else await new Promise((r) => setTimeout(r, 1000));
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
      setShake((s) => s + 1);
    }
  };

  const message = status === 'invalid' ? 'That address doesn’t look right.' : status === 'error' ? 'Something went wrong. Please try again.' : note;

  return (
    <section id={anchor} data-mech="newsletter-signup"
      data-newsletter-signup=""
      className={\`[container-type:inline-size] bg-[var(--nl-bg)] text-[color:var(--nl-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--nl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <div data-m="pane"
          data-nl-card=""
          className="grid gap-[clamp(32px,5cqi,64px)] p-[clamp(24px,5cqi,64px)] [border:1px_solid_var(--nl-line)] rounded-[16px] bg-[var(--nl-card)]"
        >
          <div className="flex flex-col items-start gap-[18px] min-w-[0]">
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--nl-muted)]">{eyebrow}</span>}
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="max-w-[11em] m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
            {text && <p className="max-w-[28em] m-0 text-[color:var(--nl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}

            {status === 'done' ? (
              <div data-m="flap"
                data-nl-done=""
                className="flex items-center gap-[16px] w-full max-w-[480px] mt-[8px] p-[16px_18px] [border:1px_solid_var(--nl-line)] rounded-[16px] [animation:newsletter-signup-in_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"
                ref={doneRef} tabIndex={-1} style={{ outline: 'none' }} role="status"
              >
                <svg
                  data-nl-done-icon=""
                  className="flex-none w-[44px] h-[44px] fill-none [stroke:var(--nl-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 52 52"
                  aria-hidden="true"
                >
                  <circle cx="26" cy="26" r="24" />
                  <path d="M15 27l7 7 15-15" />
                </svg>
                <div>
                  <p className="m-0 [font-size:18px] font-semibold">{successTitle}</p>
                  <p className="m-[4px_0_0] text-[color:var(--nl-muted)] [font-size:14px] leading-[1.5]">{successText}</p>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-[10px] w-full max-w-[480px] mt-[8px]" onSubmit={submit} noValidate>
                <div data-m="well field"
                  data-nl-field=""
                  className="flex items-center gap-[6px] p-[6px] [border:1px_solid_var(--nl-line)] rounded-[10px] bg-[var(--nl-field)] [transition:border-color_0.2s]"
                  data-shake={shake ? (shake % 2 ? 'a' : 'b') : undefined}
                  data-bad={status === 'invalid' || status === 'error' || undefined}
                >
                  <label className="absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap" htmlFor={\`\${id}-email\`}>
                    Email address
                  </label>
                  <input style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                    id={\`\${id}-email\`}
                    data-nl-input=""
                    className="flex-1 min-w-[0] p-[10px_14px] border-0 bg-transparent text-inherit [outline:2px_solid_transparent]"
                    type="email"
                    autoComplete="email"
                    placeholder={placeholder}
                    value={email}
                    aria-invalid={status === 'invalid' || undefined}
                    aria-describedby={\`\${id}-note\`}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'invalid' || status === 'error') setStatus('idle');
                    }}
                  />
                  <button data-m="main" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                    data-nl-button=""
                    className="relative inline-flex flex-none items-center gap-[8px] p-[12px_18px_12px_20px] border-0 rounded-[10px] cursor-pointer overflow-hidden [transition:transform_0.2s] bg-[var(--nl-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--nl-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--nl-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--nl-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--nl-accent),#000_48%)] active:[translate:0_3px]"
                    type="submit"
                    data-sending={status === 'sending' || undefined}
                  >
                    <span>{status === 'sending' ? 'Sending' : buttonLabel}</span>
                    <svg
                      data-nl-plane=""
                      className="w-[18px] h-[18px] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_0.3s]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />
                      <path d="M10 13l4.5-4.5" />
                    </svg>
                  </button>
                </div>
                {message && (
                  <p
                    id={\`\${id}-note\`}
                    data-nl-note=""
                    className="m-[0_0_0_18px] text-[color:var(--nl-muted)] [font-size:13px]"
                    data-bad={status === 'invalid' || status === 'error' || undefined}
                    aria-live="polite"
                  >
                    {message}
                  </p>
                )}
              </form>
            )}

            {readers && (
              <div data-nl-proof="" className="flex items-center gap-[12px] mt-[6px] text-[color:var(--nl-muted)] [font-size:14px]">
                <span data-nl-faces="" className="flex" aria-hidden="true">
                  {FACES.map(([t, c]) => (
                    <i key={t} style={{ background: c }}>
                      {t}
                    </i>
                  ))}
                </span>
                <span>
                  Join <strong>{readers}</strong>
                </span>
              </div>
            )}
          </div>

          {issues.length > 0 && (
            <div className="flex flex-col gap-[14px] min-w-[0]">
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="m-0 [font-size:13px] text-[color:var(--nl-muted)]">{issuesLabel}</p>
              <ul className="flex flex-col m-0 p-0 list-none">
                {issues.map((it, i) => (
                  <li key={i} data-nl-issue="" className="[border-top:1px_solid_var(--nl-line)]">
                    <a data-m="row"
                      data-nl-issue-link=""
                      className="grid grid-cols-[minmax(0,1fr)_auto] gap-[6px_16px] p-[18px_4px] text-inherit no-underline"
                      href={it.href ?? '#'}
                    >
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex gap-[12px] [grid-column:1/-1] [font-size:13px] text-[color:var(--nl-muted)]">
                        <span>{it.number}</span>
                        {it.date && <span>{it.date}</span>}
                      </span>
                      <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="[font-size:17px] font-medium leading-[1.35] tracking-[-0.01em]">{it.title}</span>
                      <span
                        data-nl-issue-arrow=""
                        className="[align-self:center] text-[color:var(--nl-accent)] opacity-[0] [transform:translateX(-8px)] [transition:opacity_0.25s,transform_0.25s]"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};