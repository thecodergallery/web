var e=`import { useEffect, useId, useState } from 'react';\r
import './SignInPanel.css';\r
\r
/**\r
 * SignInPanel — a split-screen sign-in section. A flat colour panel with\r
 * your brand and rotating customer quotes beside a form that switches\r
 * between signing in and creating an account (the name field slides in).\r
 * Social buttons, a show-password toggle, inline errors, a spinner while it\r
 * works and a drawn tick when it's done. Sizes itself to its own width.\r
 * Dark or light theme. Zero dependencies.\r
 */\r
\r
const emailOk = (s) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s.trim());\r
\r
function ProviderIcon({ name }) {\r
  const n = name.toLowerCase();\r
  if (n.includes('git'))\r
    return (\r
      <svg viewBox="0 0 24 24" aria-hidden="true">\r
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />\r
      </svg>\r
    );\r
  if (n.includes('apple'))\r
    return (\r
      <svg viewBox="0 0 24 24" aria-hidden="true">\r
        <path d="M12 7c0-2 1.5-4 3.5-4M8 8c-3 0-4.5 2.5-4.5 5.5S6 21 8.5 21c1.5 0 2-1 3.5-1s2 1 3.5 1c2.5 0 5-4.5 5-7.5S19 8 16 8c-1.6 0-2.6 1-4 1s-2.4-1-4-1z" />\r
      </svg>\r
    );\r
  return <span className="sign-in-panel__provider-letter">{name.charAt(0)}</span>;\r
}\r
\r
export default function SignInPanel({\r
  brand = 'Northwind',\r
  quotes = [\r
    {\r
      text: 'We moved our whole studio over in an afternoon. Nobody has asked to go back.',\r
      name: 'Maya Okafor',\r
      role: 'Founder, Okafor Studio',\r
    },\r
    {\r
      text: 'The first project tool our clients actually open without being reminded.',\r
      name: 'Theo Lindqvist',\r
      role: 'Head of delivery, Fieldnote',\r
    },\r
    {\r
      text: 'It feels fast in a way that makes you want to keep things tidy.',\r
      name: 'Priya Raman',\r
      role: 'Product designer, Lumen',\r
    },\r
  ],\r
  interval = 5,\r
  mode: initialMode = 'signin',\r
  signInTitle = 'Welcome back.',\r
  signUpTitle = 'Create your account.',\r
  providers = ['Google', 'GitHub'],\r
  forgotHref = '#',\r
  termsHref = '#',\r
  onSubmit,\r
  onProvider,\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#B69AFF',\r
  className = '',\r
}) {\r
  const id = useId();\r
  const [mode, setMode] = useState(initialMode);\r
  const [values, setValues] = useState({ name: '', email: '', password: '' });\r
  const [show, setShow] = useState(false);\r
  const [error, setError] = useState('');\r
  const [status, setStatus] = useState('idle');\r
  const [q, setQ] = useState(0);\r
\r
  const [previous, remember] = useState(initialMode);\r
  if (previous !== initialMode) {\r
    remember(initialMode);\r
    setMode(initialMode);\r
  }\r
\r
  useEffect(() => {\r
    if (quotes.length < 2 || !interval || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const t = setInterval(() => setQ((n) => (n + 1) % quotes.length), interval * 1000);\r
    return () => clearInterval(t);\r
  }, [quotes.length, interval]);\r
\r
  const set = (k) => (e) => {\r
    setValues((v) => ({ ...v, [k]: e.target.value }));\r
    setError('');\r
  };\r
  const switchTo = (m) => {\r
    setMode(m);\r
    setError('');\r
    setStatus('idle');\r
  };\r
\r
  const submit = async (e) => {\r
    e.preventDefault();\r
    if (status === 'sending') return;\r
    if (mode === 'signup' && !values.name.trim()) return setError('Please add your name.');\r
    if (!emailOk(values.email)) return setError('That email address doesn’t look right.');\r
    if (values.password.length < 8) return setError('Passwords are at least 8 characters.');\r
    setStatus('sending');\r
    try {\r
      if (onSubmit) await onSubmit({ mode, ...values, email: values.email.trim() });\r
      else await new Promise((r) => setTimeout(r, 1100));\r
      setStatus('done');\r
    } catch (err) {\r
      setStatus('idle');\r
      setError(err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.');\r
    }\r
  };\r
\r
  const quote = quotes[q % Math.max(1, quotes.length)];\r
\r
  return (\r
    <section className={\`sign-in-panel \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--si-accent': \`var(--cg-accent, \${accent})\` }}>\r
      <div className="sign-in-panel__inner">\r
        <div className="sign-in-panel__card">\r
          <aside className="sign-in-panel__art">\r
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="sign-in-panel__brand">\r
              <i style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} aria-hidden="true" />\r
              {brand}\r
            </span>\r
            <span className="sign-in-panel__shape" data-n="1" aria-hidden="true" />\r
            <span className="sign-in-panel__shape" data-n="2" aria-hidden="true" />\r
            {quote && (\r
              <figure className="sign-in-panel__quote" key={q}>\r
                <blockquote className="sign-in-panel__quote-text">“{quote.text}”</blockquote>\r
                <figcaption className="sign-in-panel__quote-by">\r
                  <strong>{quote.name}</strong>\r
                  {quote.role && <span>{quote.role}</span>}\r
                </figcaption>\r
              </figure>\r
            )}\r
            {quotes.length > 1 && (\r
              <div className="sign-in-panel__dots" aria-hidden="true">\r
                {quotes.map((_, i) => (\r
                  <i key={i} data-on={i === q % quotes.length || undefined} />\r
                ))}\r
              </div>\r
            )}\r
          </aside>\r
\r
          <div className="sign-in-panel__panel">\r
            {status === 'done' ? (\r
              <div className="sign-in-panel__done" role="status">\r
                <svg className="sign-in-panel__done-icon" viewBox="0 0 52 52" aria-hidden="true">\r
                  <circle cx="26" cy="26" r="24" />\r
                  <path d="M15 27l7 7 15-15" />\r
                </svg>\r
                <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="sign-in-panel__title">{mode === 'signin' ? 'You’re signed in.' : 'Account created.'}</h2>\r
                <p className="sign-in-panel__sub">\r
                  {mode === 'signin'\r
                    ? 'Taking you to your workspace.'\r
                    : \`Welcome to \${brand}. Check your inbox to confirm your email.\`}\r
                </p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="sign-in-panel__text-button" onClick={() => switchTo(mode)}>\r
                  Back to the form\r
                </button>\r
              </div>\r
            ) : (\r
              <>\r
                <div\r
                  className="sign-in-panel__switch"\r
                  role="group"\r
                  aria-label="Sign in or create an account"\r
                  data-mode={mode}\r
                >\r
                  <span className="sign-in-panel__thumb" aria-hidden="true" />\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="button"\r
                    className="sign-in-panel__tab"\r
                    aria-pressed={mode === 'signin'}\r
                    onClick={() => switchTo('signin')}\r
                  >\r
                    Sign in\r
                  </button>\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="button"\r
                    className="sign-in-panel__tab"\r
                    aria-pressed={mode === 'signup'}\r
                    onClick={() => switchTo('signup')}\r
                  >\r
                    Create account\r
                  </button>\r
                </div>\r
\r
                <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="sign-in-panel__title" key={mode}>\r
                  {mode === 'signin' ? signInTitle : signUpTitle}\r
                </h2>\r
\r
                {providers.length > 0 && (\r
                  <>\r
                    <div className="sign-in-panel__providers">\r
                      {providers.map((p) => (\r
                        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          key={p}\r
                          type="button"\r
                          className="sign-in-panel__provider"\r
                          onClick={() => onProvider?.(p)}\r
                        >\r
                          <ProviderIcon name={p} />\r
                          {p}\r
                        </button>\r
                      ))}\r
                    </div>\r
                    <div className="sign-in-panel__or">\r
                      <span>or with email</span>\r
                    </div>\r
                  </>\r
                )}\r
\r
                <form className="sign-in-panel__form" onSubmit={submit} noValidate>\r
                  <div\r
                    className="sign-in-panel__collapse"\r
                    data-open={mode === 'signup' || undefined}\r
                    aria-hidden={mode !== 'signup'}\r
                  >\r
                    <div className="sign-in-panel__collapse-inner">\r
                      <label className="sign-in-panel__field">\r
                        <span className="sign-in-panel__label">Name</span>\r
                        <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          className="sign-in-panel__input"\r
                          type="text"\r
                          autoComplete="name"\r
                          placeholder="Ada Lovelace"\r
                          value={values.name}\r
                          onChange={set('name')}\r
                          tabIndex={mode === 'signup' ? 0 : -1}\r
                        />\r
                      </label>\r
                    </div>\r
                  </div>\r
                  <label className="sign-in-panel__field">\r
                    <span className="sign-in-panel__label">Email</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      className="sign-in-panel__input"\r
                      type="email"\r
                      autoComplete="email"\r
                      placeholder="you@company.com"\r
                      value={values.email}\r
                      onChange={set('email')}\r
                    />\r
                  </label>\r
                  <label className="sign-in-panel__field">\r
                    <span className="sign-in-panel__label-row">\r
                      <span className="sign-in-panel__label">Password</span>\r
                      {mode === 'signin' && (\r
                        <a className="sign-in-panel__forgot" href={forgotHref}>\r
                          Forgot it?\r
                        </a>\r
                      )}\r
                    </span>\r
                    <span className="sign-in-panel__password">\r
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        className="sign-in-panel__input"\r
                        type={show ? 'text' : 'password'}\r
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}\r
                        placeholder={mode === 'signin' ? 'Your password' : 'At least 8 characters'}\r
                        value={values.password}\r
                        onChange={set('password')}\r
                      />\r
                      <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        type="button"\r
                        className="sign-in-panel__eye"\r
                        aria-label={show ? 'Hide password' : 'Show password'}\r
                        aria-pressed={show}\r
                        onClick={() => setShow((s) => !s)}\r
                      >\r
                        <svg viewBox="0 0 24 24" aria-hidden="true">\r
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />\r
                          <circle cx="12" cy="12" r="3" />\r
                          {show && <path d="M4 20L20 4" />}\r
                        </svg>\r
                      </button>\r
                    </span>\r
                  </label>\r
\r
                  <p\r
                    id={\`\${id}-error\`}\r
                    className="sign-in-panel__error"\r
                    role="alert"\r
                    data-on={error ? true : undefined}\r
                  >\r
                    {error}\r
                  </p>\r
\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    className="sign-in-panel__submit"\r
                    type="submit"\r
                    data-sending={status === 'sending' || undefined}\r
                  >\r
                    {status === 'sending' ? (\r
                      <span className="sign-in-panel__spinner" aria-label="Working" />\r
                    ) : mode === 'signin' ? (\r
                      'Sign in'\r
                    ) : (\r
                      'Create account'\r
                    )}\r
                  </button>\r
\r
                  {mode === 'signup' && (\r
                    <p className="sign-in-panel__fine">\r
                      By creating an account you agree to the{' '}\r
                      <a className="sign-in-panel__fine-link" href={termsHref}>\r
                        terms\r
                      </a>\r
                      .\r
                    </p>\r
                  )}\r
                </form>\r
              </>\r
            )}\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};