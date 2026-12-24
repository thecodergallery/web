var e=`import { useRef, useEffect, useId, useState } from 'react';
import './SignInPanel.css';

/**
 * SignInPanel — a split-screen sign-in section. A flat colour panel with
 * your brand and rotating customer quotes beside a form that switches
 * between signing in and creating an account (the name field slides in).
 * Social buttons, a show-password toggle, inline errors, a spinner while it
 * works and a drawn tick when it's done. Sizes itself to its own width.
 * Dark or light theme. Zero dependencies.
 */

const emailOk = (s) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s.trim());

function ProviderIcon({ name }) {
  const n = name.toLowerCase();
  if (n.includes('git'))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
      </svg>
    );
  if (n.includes('apple'))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 7c0-2 1.5-4 3.5-4M8 8c-3 0-4.5 2.5-4.5 5.5S6 21 8.5 21c1.5 0 2-1 3.5-1s2 1 3.5 1c2.5 0 5-4.5 5-7.5S19 8 16 8c-1.6 0-2.6 1-4 1s-2.4-1-4-1z" />
      </svg>
    );
  return <span className="sign-in-panel__provider-letter">{name.charAt(0)}</span>;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }) {
  return (
    <button
      type="button"
      data-cg-pause=""
      aria-label={held ? 'Play animation' : 'Pause animation'}
      style={style}
      onClick={onToggle}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

/** @param {Record<string, any>} props */
export default function SignInPanel({
  brand = 'Northwind',
  quotes = [
    {
      text: 'We moved our whole studio over in an afternoon. Nobody has asked to go back.',
      name: 'Maya Okafor',
      role: 'Founder, Okafor Studio',
    },
    {
      text: 'The first project tool our clients actually open without being reminded.',
      name: 'Theo Lindqvist',
      role: 'Head of delivery, Fieldnote',
    },
    {
      text: 'It feels fast in a way that makes you want to keep things tidy.',
      name: 'Priya Raman',
      role: 'Product designer, Lumen',
    },
  ],
  interval = 5,
  mode: initialMode = 'signin',
  signInTitle = 'Welcome back.',
  signUpTitle = 'Create your account.',
  providers = ['Google', 'GitHub'],
  forgotHref = '#',
  termsHref = '#',
  onSubmit,
  onProvider,
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
  showPause = true,
}) {
  const id = useId();
  const [mode, setMode] = useState(initialMode);
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [field, setField] = useState('');
  const wrong = (name, text) => {
    setField(name);
    setError(text);
  };
  // Ties the message to the field it is about.
  const bad = (name) => (error && field === name ? { 'aria-invalid': true, 'aria-describedby': \`\${id}-error\` } : {});
  const [status, setStatus] = useState('idle');
  // The form is replaced by this message, so the keyboard position moves here instead of getting lost.
  const boxRef = useRef(null);
  const doneRef = useRef(null);
  useEffect(() => {
    if (status === 'done' && (!document.activeElement || document.activeElement === document.body))
      doneRef.current?.focus({ preventScroll: true });
  }, [status]);
  const [q, setQ] = useState(0);
  const [held, setHeld] = useState(false);

  const [previous, remember] = useState(initialMode);
  if (previous !== initialMode) {
    remember(initialMode);
    setMode(initialMode);
  }

  useEffect(() => {
    if (held || quotes.length < 2 || !interval || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setQ((n) => (n + 1) % quotes.length), interval * 1000);
    return () => clearInterval(t);
  }, [held, quotes.length, interval]);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setError('');
    setField('');
  };
  const switchTo = (m) => {
    if (status === 'sending') return; // the answer belongs to the form that was sent
    setMode(m);
    setError('');
    setStatus('idle');
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (mode === 'signup' && !values.name.trim()) return wrong('name', 'Please add your name.');
    if (!emailOk(values.email)) return wrong('email', 'That email address doesn’t look right.');
    if (values.password.length < 8) return wrong('password', 'Passwords are at least 8 characters.');
    setStatus('sending');
    try {
      if (onSubmit) await onSubmit({ mode, ...values, email: values.email.trim() });
      else await new Promise((r) => setTimeout(r, 1100));
      setStatus('done');
    } catch (err) {
      setStatus('idle');
      setError(err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const quote = quotes[q % Math.max(1, quotes.length)];

  return (
    <section
      ref={boxRef}
      id={anchor}
      data-mech="sign-in-panel"
      data-held={held || undefined}
      className={\`sign-in-panel \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--si-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="sign-in-panel__inner">
        <div data-m="pane" className="sign-in-panel__card">
          <aside className="sign-in-panel__art">
            <span
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              className="sign-in-panel__brand"
            >
              <i
                style={{
                  fontFamily:
                    'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                }}
                aria-hidden="true"
              />
              {brand}
            </span>
            <span className="sign-in-panel__shape" data-n="1" aria-hidden="true" />
            <span className="sign-in-panel__shape" data-n="2" aria-hidden="true" />
            {quote && (
              <figure className="sign-in-panel__quote" key={q}>
                <blockquote className="sign-in-panel__quote-text">“{quote.text}”</blockquote>
                <figcaption className="sign-in-panel__quote-by">
                  <strong>{quote.name}</strong>
                  {quote.role && <span>{quote.role}</span>}
                </figcaption>
              </figure>
            )}
            {quotes.length > 1 && (
              <div className="sign-in-panel__dots" aria-hidden="true">
                {quotes.map((_, i) => (
                  <i key={i} data-on={i === q % quotes.length || undefined} />
                ))}
              </div>
            )}
            {showPause && quotes.length > 1 && (
              <PauseButton
                held={held}
                onToggle={() => setHeld((h) => !h)}
                style={{ position: 'absolute', right: 20, bottom: 20, zIndex: 2 }}
              />
            )}
          </aside>

          <div className="sign-in-panel__panel">
            {status === 'done' ? (
              <div
                data-m="flap"
                className="sign-in-panel__done"
                ref={doneRef}
                tabIndex={-1}
                style={{ outline: 'none' }}
                role="status"
              >
                <svg className="sign-in-panel__done-icon" viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="26" cy="26" r="24" />
                  <path d="M15 27l7 7 15-15" />
                </svg>
                <h2
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  className="sign-in-panel__title"
                >
                  {mode === 'signin' ? 'You’re signed in.' : 'Account created.'}
                </h2>
                <p className="sign-in-panel__sub">
                  {mode === 'signin'
                    ? 'Taking you to your workspace.'
                    : \`Welcome to \${brand}. Check your inbox to confirm your email.\`}
                </p>
                <button
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="button"
                  className="sign-in-panel__text-button"
                  onClick={() => {
                    switchTo(mode);
                    requestAnimationFrame(() =>
                      boxRef.current?.querySelector('form input:not([tabindex="-1"])')?.focus(),
                    );
                  }}
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <>
                <div
                  className="sign-in-panel__switch"
                  role="group"
                  aria-label="Sign in or create an account"
                  data-mode={mode}
                >
                  <span data-m="gone" className="sign-in-panel__thumb" aria-hidden="true" />
                  <button
                    data-m="key"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    type="button"
                    className="sign-in-panel__tab"
                    aria-pressed={mode === 'signin'}
                    onClick={() => switchTo('signin')}
                  >
                    Sign in
                  </button>
                  <button
                    data-m="key"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    type="button"
                    className="sign-in-panel__tab"
                    aria-pressed={mode === 'signup'}
                    onClick={() => switchTo('signup')}
                  >
                    Create account
                  </button>
                </div>

                <h2
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  className="sign-in-panel__title"
                  key={mode}
                >
                  {mode === 'signin' ? signInTitle : signUpTitle}
                </h2>

                {providers.length > 0 && (
                  <>
                    <div className="sign-in-panel__providers">
                      {providers.map((p) => (
                        <button
                          data-m="key key"
                          style={{
                            fontFamily:
                              'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                          }}
                          key={p}
                          type="button"
                          className="sign-in-panel__provider"
                          onClick={() => onProvider?.(p)}
                        >
                          <ProviderIcon name={p} />
                          {p}
                        </button>
                      ))}
                    </div>
                    <div className="sign-in-panel__or">
                      <span>or with email</span>
                    </div>
                  </>
                )}

                <form className="sign-in-panel__form" onSubmit={submit} noValidate>
                  <div
                    className="sign-in-panel__collapse"
                    data-open={mode === 'signup' || undefined}
                    aria-hidden={mode !== 'signup'}
                  >
                    <div className="sign-in-panel__collapse-inner">
                      <label className="sign-in-panel__field">
                        <span className="sign-in-panel__label">Name</span>
                        <input
                          data-m="well field"
                          style={{
                            fontFamily:
                              'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                          }}
                          className="sign-in-panel__input"
                          type="text"
                          autoComplete="name"
                          placeholder="Ada Lovelace"
                          value={values.name}
                          onChange={set('name')}
                          {...bad('name')}
                          tabIndex={mode === 'signup' ? 0 : -1}
                        />
                      </label>
                    </div>
                  </div>
                  <label className="sign-in-panel__field">
                    <span className="sign-in-panel__label">Email</span>
                    <input
                      data-m="well field"
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      className="sign-in-panel__input"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={set('email')}
                      {...bad('email')}
                    />
                  </label>
                  <label className="sign-in-panel__field">
                    <span className="sign-in-panel__label-row">
                      <span className="sign-in-panel__label">Password</span>
                      {mode === 'signin' && (
                        <a className="sign-in-panel__forgot" href={forgotHref}>
                          Forgot it?
                        </a>
                      )}
                    </span>
                    <span className="sign-in-panel__password">
                      <input
                        data-m="well field"
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="sign-in-panel__input"
                        type={show ? 'text' : 'password'}
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                        placeholder={mode === 'signin' ? 'Your password' : 'At least 8 characters'}
                        value={values.password}
                        onChange={set('password')}
                        aria-label="Password"
                        {...bad('password')}
                      />
                      <button
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        type="button"
                        className="sign-in-panel__eye"
                        aria-label={show ? 'Hide password' : 'Show password'}
                        aria-pressed={show}
                        onClick={() => setShow((s) => !s)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                          <circle cx="12" cy="12" r="3" />
                          {show && <path d="M4 20L20 4" />}
                        </svg>
                      </button>
                    </span>
                    <span data-m="pins" data-open={values.password.length >= 8 || undefined} aria-hidden="true">
                      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                        <i key={k} data-up={k < values.password.length || undefined} />
                      ))}
                      <b />
                    </span>
                  </label>

                  <p
                    id={\`\${id}-error\`}
                    className="sign-in-panel__error"
                    role="alert"
                    data-on={error ? true : undefined}
                  >
                    {error}
                  </p>

                  <button
                    data-m="main"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    className="sign-in-panel__submit"
                    type="submit"
                    data-sending={status === 'sending' || undefined}
                  >
                    {status === 'sending' ? (
                      <span className="sign-in-panel__spinner" aria-label="Working" />
                    ) : mode === 'signin' ? (
                      'Sign in'
                    ) : (
                      'Create account'
                    )}
                  </button>

                  {mode === 'signup' && (
                    <p className="sign-in-panel__fine">
                      By creating an account you agree to the{' '}
                      <a className="sign-in-panel__fine-link" href={termsHref}>
                        terms
                      </a>
                      .
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};