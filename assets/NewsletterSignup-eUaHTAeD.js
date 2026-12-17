var e=`import { useId, useState, type CSSProperties, type FormEvent } from 'react';\r
import './NewsletterSignup.css';\r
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
 * colours. Zero dependencies.\r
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
  const message =\r
    status === 'invalid' ? 'That address doesn’t look right.' : status === 'error' ? 'Something went wrong. Please try again.' : note;\r
\r
  return (\r
    <section className={\`newsletter-signup \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--nl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="newsletter-signup__inner">\r
        <div className="newsletter-signup__card">\r
          <div className="newsletter-signup__main">\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="newsletter-signup__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="newsletter-signup__title">{title}</h2>\r
            {text && <p className="newsletter-signup__text">{text}</p>}\r
\r
            {status === 'done' ? (\r
              <div className="newsletter-signup__done" role="status">\r
                <svg className="newsletter-signup__done-icon" viewBox="0 0 52 52" aria-hidden="true">\r
                  <circle cx="26" cy="26" r="24" />\r
                  <path d="M15 27l7 7 15-15" />\r
                </svg>\r
                <div>\r
                  <p className="newsletter-signup__done-title">{successTitle}</p>\r
                  <p className="newsletter-signup__done-text">{successText}</p>\r
                </div>\r
              </div>\r
            ) : (\r
              <form className="newsletter-signup__form" onSubmit={submit} noValidate>\r
                <div className="newsletter-signup__field" data-shake={shake ? (shake % 2 ? 'a' : 'b') : undefined} data-bad={status === 'invalid' || status === 'error' || undefined}>\r
                  <label className="newsletter-signup__sr" htmlFor={\`\${id}-email\`}>\r
                    Email address\r
                  </label>\r
                  <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    id={\`\${id}-email\`}\r
                    className="newsletter-signup__input"\r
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
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="newsletter-signup__button" type="submit" data-sending={status === 'sending' || undefined}>\r
                    <span className="newsletter-signup__button-label">{status === 'sending' ? 'Sending' : buttonLabel}</span>\r
                    <svg className="newsletter-signup__plane" viewBox="0 0 24 24" aria-hidden="true">\r
                      <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />\r
                      <path d="M10 13l4.5-4.5" />\r
                    </svg>\r
                  </button>\r
                </div>\r
                {message && (\r
                  <p id={\`\${id}-note\`} className="newsletter-signup__note" data-bad={status === 'invalid' || status === 'error' || undefined} aria-live="polite">\r
                    {message}\r
                  </p>\r
                )}\r
              </form>\r
            )}\r
\r
            {readers && (\r
              <div className="newsletter-signup__proof">\r
                <span className="newsletter-signup__faces" aria-hidden="true">\r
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
            <div className="newsletter-signup__issues">\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="newsletter-signup__issues-label">{issuesLabel}</p>\r
              <ul className="newsletter-signup__list">\r
                {issues.map((it, i) => (\r
                  <li key={i} className="newsletter-signup__issue">\r
                    <a className="newsletter-signup__issue-link" href={it.href ?? '#'}>\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="newsletter-signup__issue-meta">\r
                        <span>{it.number}</span>\r
                        {it.date && <span>{it.date}</span>}\r
                      </span>\r
                      <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="newsletter-signup__issue-title">{it.title}</span>\r
                      <span className="newsletter-signup__issue-arrow" aria-hidden="true">\r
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