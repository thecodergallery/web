var e=`import { useEffect, useRef, useId, useState } from 'react';
import './NewsletterSignup.css';

/**
 * NewsletterSignup — a newsletter section. Your pitch and an email field on
 * one side, your latest issues on the other. A wrong address gives a gentle
 * shake, and on sending the paper plane flies off and a drawn tick takes the
 * form's place. Sizes itself to its own width. Dark or light theme, flat
 * colours. Zero dependencies.
 */

const FACES = [
  ['AK', '#c9c9cc'],
  ['JM', '#a9a9b0'],
  ['SR', '#e4e4e2'],
  ['LT', '#8f8f98'],
];
const valid = (s) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s.trim());

/** @param {Record<string, any>} props */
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
}) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  // The form is replaced by this message, so the keyboard position moves here instead of getting lost.
  const doneRef = useRef(null);
  useEffect(() => {
    if (status === 'done' && (!document.activeElement || document.activeElement === document.body))
      doneRef.current?.focus({ preventScroll: true });
  }, [status]);
  const [shake, setShake] = useState(0);

  const submit = async (e) => {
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

  const message =
    status === 'invalid'
      ? 'That address doesn’t look right.'
      : status === 'error'
        ? 'Something went wrong. Please try again.'
        : note;

  return (
    <section
      id={anchor}
      data-mech="newsletter-signup"
      className={\`newsletter-signup \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--nl-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="newsletter-signup__inner">
        <div data-m="pane" className="newsletter-signup__card">
          <div className="newsletter-signup__main">
            {eyebrow && (
              <span
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                className="newsletter-signup__eyebrow"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              className="newsletter-signup__title"
            >
              {title}
            </h2>
            {text && <p className="newsletter-signup__text">{text}</p>}

            {status === 'done' ? (
              <div
                data-m="flap"
                className="newsletter-signup__done"
                ref={doneRef}
                tabIndex={-1}
                style={{ outline: 'none' }}
                role="status"
              >
                <svg className="newsletter-signup__done-icon" viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="26" cy="26" r="24" />
                  <path d="M15 27l7 7 15-15" />
                </svg>
                <div>
                  <p className="newsletter-signup__done-title">{successTitle}</p>
                  <p className="newsletter-signup__done-text">{successText}</p>
                </div>
              </div>
            ) : (
              <form className="newsletter-signup__form" onSubmit={submit} noValidate>
                <div
                  data-m="well field"
                  className="newsletter-signup__field"
                  data-shake={shake ? (shake % 2 ? 'a' : 'b') : undefined}
                  data-bad={status === 'invalid' || status === 'error' || undefined}
                >
                  <label className="newsletter-signup__sr" htmlFor={\`\${id}-email\`}>
                    Email address
                  </label>
                  <input
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    id={\`\${id}-email\`}
                    className="newsletter-signup__input"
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
                  <button
                    data-m="main"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    className="newsletter-signup__button"
                    type="submit"
                    data-sending={status === 'sending' || undefined}
                  >
                    <span className="newsletter-signup__button-label">
                      {status === 'sending' ? 'Sending' : buttonLabel}
                    </span>
                    <svg className="newsletter-signup__plane" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />
                      <path d="M10 13l4.5-4.5" />
                    </svg>
                  </button>
                </div>
                {message && (
                  <p
                    id={\`\${id}-note\`}
                    className="newsletter-signup__note"
                    data-bad={status === 'invalid' || status === 'error' || undefined}
                    aria-live="polite"
                  >
                    {message}
                  </p>
                )}
              </form>
            )}

            {readers && (
              <div className="newsletter-signup__proof">
                <span className="newsletter-signup__faces" aria-hidden="true">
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
            <div className="newsletter-signup__issues">
              <p
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                className="newsletter-signup__issues-label"
              >
                {issuesLabel}
              </p>
              <ul className="newsletter-signup__list">
                {issues.map((it, i) => (
                  <li key={i} className="newsletter-signup__issue">
                    <a data-m="row" className="newsletter-signup__issue-link" href={it.href ?? '#'}>
                      <span
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="newsletter-signup__issue-meta"
                      >
                        <span>{it.number}</span>
                        {it.date && <span>{it.date}</span>}
                      </span>
                      <span
                        style={{
                          fontFamily:
                            'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                        }}
                        className="newsletter-signup__issue-title"
                      >
                        {it.title}
                      </span>
                      <span className="newsletter-signup__issue-arrow" aria-hidden="true">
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
    </section>
  );
}
`;export{e as default};