var e=`import { useId, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
const STYLES = \`[data-newsletter-signup]{--nl-bg:var(--cg-bg, #121210);--nl-fg:var(--cg-fg, #ece8df);--nl-muted:var(--cg-muted, rgba(236,232,223,0.62));--nl-line:var(--cg-border, rgba(236,232,223,0.14));--nl-card:var(--cg-card, #1b1b18);--nl-field:var(--cg-ink, #121210);--nl-bad:#e0876a}\r
[data-newsletter-signup][data-theme='light']{--nl-bg:var(--cg-bg, #ffe3b7);--nl-fg:var(--cg-fg, #4b301f);--nl-muted:var(--cg-muted, rgba(18,18,16,0.62));--nl-line:var(--cg-border, rgba(18,18,16,0.12));--nl-card:var(--cg-card, #ffffff);--nl-field:#f4f1ea;--nl-bad:#b5482a}\r
[data-nl-field]:focus-within{outline:2px solid var(--cg-focus,var(--nl-fg));outline-offset:2px;border-color:var(--cg-focus,var(--nl-fg))}\r
[data-nl-field][data-bad]{border-color:var(--nl-bad)}\r
[data-nl-field][data-shake='a']{animation:newsletter-signup-shake-a 0.4s}\r
[data-nl-field][data-shake='b']{animation:newsletter-signup-shake-b 0.4s}\r
@keyframes newsletter-signup-shake-a{20%, 60%{transform:translateX(-6px)}40%, 80%{transform:translateX(6px)}}\r
@keyframes newsletter-signup-shake-b{20%, 60%{transform:translateX(-6px)}40%, 80%{transform:translateX(6px)}}\r
[data-nl-input]{font:inherit;font-size:16px}\r
[data-nl-input]:focus,[data-nl-input]:focus-visible{outline:none}\r
[data-nl-input]::placeholder{color:var(--nl-muted)}\r
[data-nl-button]{font:inherit;font-size:15px;font-weight:600}\r
[data-nl-button]:hover{transform:translateY(-1px)}\r
[data-nl-button]:focus-visible{outline:2px solid var(--nl-fg);outline-offset:3px}\r
[data-nl-button]:hover [data-nl-plane]{transform:translate(2px,-2px) rotate(-8deg)}\r
[data-nl-button][data-sending]{cursor:progress}\r
[data-nl-button][data-sending] [data-nl-plane]{animation:newsletter-signup-fly 1s cubic-bezier(0.5,0,0.75,0) infinite}\r
@keyframes newsletter-signup-fly{0%{transform:none;opacity:1}60%{transform:translate(26px,-26px) rotate(-12deg);opacity:0}61%{transform:translate(-22px,22px);opacity:0}100%{transform:none;opacity:1}}\r
[data-nl-note][data-bad]{color:var(--nl-bad)}\r
@keyframes newsletter-signup-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\r
[data-nl-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:newsletter-signup-draw 0.6s 0.1s forwards}\r
[data-nl-done-icon] path{stroke-dasharray:36;stroke-dashoffset:36;animation:newsletter-signup-draw 0.35s 0.6s forwards}\r
@keyframes newsletter-signup-draw{to{stroke-dashoffset:0}}\r
[data-nl-proof] strong{color:var(--nl-fg);font-weight:600}\r
[data-nl-faces] i{display:grid;place-items:center;width:30px;height:30px;margin-left:-8px;border:2px solid var(--nl-card);border-radius:50%;color:var(--cg-ink, #121210);font-size:10px;font-style:normal;font-weight:700}\r
[data-nl-faces] i:first-child{margin-left:0}\r
[data-nl-issue]:last-child{border-bottom:1px solid var(--nl-line)}\r
[data-nl-issue-link]:hover [data-nl-issue-arrow],[data-nl-issue-link]:focus-visible [data-nl-issue-arrow]{opacity:1;transform:none}\r
@container (min-width:720px){[data-nl-card]{grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr);align-items:center}}\r
@media (prefers-reduced-motion:reduce){[data-nl-field][data-shake],[data-nl-done],[data-nl-button][data-sending] [data-nl-plane]{animation:none}[data-nl-done-icon] circle,[data-nl-done-icon] path{animation:none;stroke-dashoffset:0}}\r
[data-newsletter-signup][data-theme='light'] {--nl-card: var(--cg-card, #fffaf1); --nl-field: #fff;}\r
[data-newsletter-signup] h2 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\r
[data-newsletter-signup][data-theme='light'] > div > div {border: 2px solid var(--nl-fg); border-radius: 8px; box-shadow: 7px 7px var(--nl-fg);}\`;\r
\r
export interface Issue {\r
  /** Issue number or short label, such as No. 128. */\r
  number: string;\r
  title: string;\r
  date?: string;\r
  href?: string;\r
}\r
\r
/**\r
 * NewsletterSignup — a newsletter section. Your pitch and an email field on\r
 * one side, your latest issues on the other. A wrong address gives a gentle\r
 * shake, and on sending the paper plane flies off and a drawn tick takes the\r
 * form's place. Sizes itself to its own width. Dark or light theme, flat\r
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface NewsletterSignupProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  placeholder?: string;\r
  buttonLabel?: string;\r
  /** Small line under the field. Empty hides it. */\r
  note?: string;\r
  /** Reader count beside the faces, such as 12,400 readers. Empty hides it. */\r
  readers?: string;\r
  /** Recent issues: { number, title, date?, href? }. Empty hides the list. */\r
  issues?: Issue[];\r
  /** Heading of the issues list. */\r
  issuesLabel?: string;\r
  successTitle?: string;\r
  successText?: string;\r
  /** Gets the email address. Throw to show an error. Without it the form only pretends. */\r
  onSubscribe?: (email: string) => void | Promise<void>;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the button and highlights. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const FACES = [\r
  ['AK', '#D98E6E'],\r
  ['JM', '#8FA3B8'],\r
  ['SR', '#D9C27A'],\r
  ['LT', '#A99BC4'],\r
] as const;\r
const valid = (s: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s.trim());\r
\r
export default function NewsletterSignup({\r
  eyebrow = 'Newsletter',\r
  title = 'Good ideas, once a week.',\r
  text = 'One short email every Thursday with the best of what we learned building for the web. Five minutes to read, no fluff.',\r
  placeholder = 'you@company.com',\r
  buttonLabel = 'Subscribe',\r
  note = 'No spam. Leave with one click.',\r
  readers = '12,400 readers',\r
  issues = [\r
    { number: 'No. 128', title: 'Why your hero section is too long', date: 'Dec 11', href: '#' },\r
    { number: 'No. 127', title: 'Five checkout fixes that pay for themselves', date: 'Dec 4', href: '#' },\r
    { number: 'No. 126', title: 'Motion that helps instead of shows off', date: 'Nov 27', href: '#' },\r
  ],\r
  issuesLabel = 'Latest issues',\r
  successTitle = "You're in.",\r
  successText = 'Check your inbox and confirm your address to get Thursday’s issue.',\r
  onSubscribe,\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#FFAC57',\r
  className = '',\r
}: NewsletterSignupProps) {\r
  const id = useId();\r
  const [email, setEmail] = useState('');\r
  const [status, setStatus] = useState<'idle' | 'invalid' | 'sending' | 'done' | 'error'>('idle');\r
  const [shake, setShake] = useState(0);\r
\r
  const submit = async (e: FormEvent) => {\r
    e.preventDefault();\r
    if (status === 'sending') return;\r
    if (!valid(email)) {\r
      setStatus('invalid');\r
      setShake((s) => s + 1);\r
      return;\r
    }\r
    setStatus('sending');\r
    try {\r
      if (onSubscribe) await onSubscribe(email.trim());\r
      else await new Promise((r) => setTimeout(r, 1000));\r
      setStatus('done');\r
      setEmail('');\r
    } catch {\r
      setStatus('error');\r
      setShake((s) => s + 1);\r
    }\r
  };\r
\r
  const message = status === 'invalid' ? 'That address doesn’t look right.' : status === 'error' ? 'Something went wrong. Please try again.' : note;\r
\r
  return (\r
    <section\r
      data-newsletter-signup=""\r
      className={\`[container-type:inline-size] bg-[var(--nl-bg)] text-[color:var(--nl-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--nl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <div\r
          data-nl-card=""\r
          className="grid gap-[clamp(32px,5cqi,64px)] p-[clamp(24px,5cqi,64px)] [border:1px_solid_var(--nl-line)] rounded-[32px] bg-[var(--nl-card)]"\r
        >\r
          <div className="flex flex-col items-start gap-[18px] min-w-[0]">\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--nl-muted)]">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[11em] m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
            {text && <p className="max-w-[28em] m-0 text-[color:var(--nl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
\r
            {status === 'done' ? (\r
              <div\r
                data-nl-done=""\r
                className="flex items-center gap-[16px] w-full max-w-[480px] mt-[8px] p-[16px_18px] [border:1px_solid_var(--nl-line)] rounded-[22px] [animation:newsletter-signup-in_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                role="status"\r
              >\r
                <svg\r
                  data-nl-done-icon=""\r
                  className="flex-none w-[44px] h-[44px] fill-none [stroke:var(--nl-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"\r
                  viewBox="0 0 52 52"\r
                  aria-hidden="true"\r
                >\r
                  <circle cx="26" cy="26" r="24" />\r
                  <path d="M15 27l7 7 15-15" />\r
                </svg>\r
                <div>\r
                  <p className="m-0 [font-size:18px] font-semibold">{successTitle}</p>\r
                  <p className="m-[4px_0_0] text-[color:var(--nl-muted)] [font-size:14px] leading-[1.5]">{successText}</p>\r
                </div>\r
              </div>\r
            ) : (\r
              <form className="flex flex-col gap-[10px] w-full max-w-[480px] mt-[8px]" onSubmit={submit} noValidate>\r
                <div\r
                  data-nl-field=""\r
                  className="flex items-center gap-[6px] p-[6px] [border:1px_solid_var(--nl-line)] rounded-full bg-[var(--nl-field)] [transition:border-color_0.2s]"\r
                  data-shake={shake ? (shake % 2 ? 'a' : 'b') : undefined}\r
                  data-bad={status === 'invalid' || status === 'error' || undefined}\r
                >\r
                  <label className="absolute w-[1px] h-[1px] overflow-hidden [clip-path:inset(50%)] whitespace-nowrap" htmlFor={\`\${id}-email\`}>\r
                    Email address\r
                  </label>\r
                  <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    id={\`\${id}-email\`}\r
                    data-nl-input=""\r
                    className="flex-1 min-w-[0] p-[10px_14px] border-0 bg-transparent text-inherit [outline:2px_solid_transparent]"\r
                    type="email"\r
                    autoComplete="email"\r
                    placeholder={placeholder}\r
                    value={email}\r
                    aria-invalid={status === 'invalid' || undefined}\r
                    aria-describedby={\`\${id}-note\`}\r
                    onChange={(e) => {\r
                      setEmail(e.target.value);\r
                      if (status === 'invalid' || status === 'error') setStatus('idle');\r
                    }}\r
                  />\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-nl-button=""\r
                    className="relative inline-flex flex-none items-center gap-[8px] p-[12px_18px_12px_20px] border-0 rounded-full bg-[var(--nl-accent)] text-[var(--cg-ink,#121210)] cursor-pointer overflow-hidden [transition:transform_0.2s]"\r
                    type="submit"\r
                    data-sending={status === 'sending' || undefined}\r
                  >\r
                    <span>{status === 'sending' ? 'Sending' : buttonLabel}</span>\r
                    <svg\r
                      data-nl-plane=""\r
                      className="w-[18px] h-[18px] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_0.3s]"\r
                      viewBox="0 0 24 24"\r
                      aria-hidden="true"\r
                    >\r
                      <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />\r
                      <path d="M10 13l4.5-4.5" />\r
                    </svg>\r
                  </button>\r
                </div>\r
                {message && (\r
                  <p\r
                    id={\`\${id}-note\`}\r
                    data-nl-note=""\r
                    className="m-[0_0_0_18px] text-[color:var(--nl-muted)] [font-size:13px]"\r
                    data-bad={status === 'invalid' || status === 'error' || undefined}\r
                    aria-live="polite"\r
                  >\r
                    {message}\r
                  </p>\r
                )}\r
              </form>\r
            )}\r
\r
            {readers && (\r
              <div data-nl-proof="" className="flex items-center gap-[12px] mt-[6px] text-[color:var(--nl-muted)] [font-size:14px]">\r
                <span data-nl-faces="" className="flex" aria-hidden="true">\r
                  {FACES.map(([t, c]) => (\r
                    <i key={t} style={{ background: c }}>\r
                      {t}\r
                    </i>\r
                  ))}\r
                </span>\r
                <span>\r
                  Join <strong>{readers}</strong>\r
                </span>\r
              </div>\r
            )}\r
          </div>\r
\r
          {issues.length > 0 && (\r
            <div className="flex flex-col gap-[14px] min-w-[0]">\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="m-0 font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--nl-muted)]">{issuesLabel}</p>\r
              <ul className="flex flex-col m-0 p-0 list-none">\r
                {issues.map((it, i) => (\r
                  <li key={i} data-nl-issue="" className="[border-top:1px_solid_var(--nl-line)]">\r
                    <a\r
                      data-nl-issue-link=""\r
                      className="grid grid-cols-[minmax(0,1fr)_auto] gap-[6px_16px] p-[18px_4px] text-inherit no-underline"\r
                      href={it.href ?? '#'}\r
                    >\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex gap-[12px] [grid-column:1/-1] font-mono [font-size:11px] tracking-[0.1em] uppercase text-[color:var(--nl-muted)]">\r
                        <span>{it.number}</span>\r
                        {it.date && <span>{it.date}</span>}\r
                      </span>\r
                      <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[font-size:17px] font-medium leading-[1.35] tracking-[-0.01em]">{it.title}</span>\r
                      <span\r
                        data-nl-issue-arrow=""\r
                        className="[align-self:center] text-[color:var(--nl-accent)] opacity-[0] [transform:translateX(-8px)] [transition:opacity_0.25s,transform_0.25s]"\r
                        aria-hidden="true"\r
                      >\r
                        →\r
                      </span>\r
                    </a>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};