var e=`import { useEffect, useId, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
const STYLES = \`[data-sign-in-panel]{--si-bg:var(--cg-bg, #121210);--si-fg:var(--cg-fg, #ece8df);--si-muted:var(--cg-muted, rgba(236,232,223,0.62));--si-line:var(--cg-border, rgba(236,232,223,0.14));--si-card:var(--cg-card, #1b1b18);--si-field:var(--cg-ink, #121210);--si-bad:#e0876a}\r
[data-sign-in-panel][data-theme='light']{--si-bg:var(--cg-bg, #ece9ff);--si-fg:var(--cg-fg, #211d3a);--si-muted:var(--cg-muted, rgba(18,18,16,0.62));--si-line:var(--cg-border, rgba(18,18,16,0.12));--si-card:var(--cg-card, #ffffff);--si-field:#f4f1ea;--si-bad:#b5482a}\r
[data-si-brand] i{width:22px;height:22px;border-radius:7px;background:var(--cg-ink, #121210)}\r
[data-si-shape][data-n='1']{width:70%;aspect-ratio:1;right:-24%;top:-18%}\r
[data-si-shape][data-n='2']{width:36%;aspect-ratio:1;right:18%;top:34%;opacity:0.1;animation-duration:10s;animation-direction:alternate-reverse}\r
@keyframes sign-in-panel-float{to{transform:translate(-6%,8%) scale(1.06)}}\r
[data-si-quote-by] span{opacity:0.7}\r
[data-si-dots] i{width:6px;height:6px;border-radius:999px;background:var(--cg-ink, #121210);opacity:0.25;transition:width 0.4s,opacity 0.4s}\r
[data-si-dots] i[data-on]{width:22px;opacity:0.9}\r
[data-si-switch][data-mode='signup'] [data-si-thumb]{transform:translateX(100%)}\r
[data-si-tab]{font:inherit;font-size:14px;font-weight:600}\r
[data-si-tab][aria-pressed='true']{color:var(--si-bg)}\r
@keyframes sign-in-panel-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}\r
[data-si-provider]{font:inherit;font-size:15px;font-weight:500}\r
[data-si-provider]:hover{border-color:var(--si-fg);transform:translateY(-1px)}\r
[data-si-provider] svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\r
[data-si-or]::before,[data-si-or]::after{content:'';flex:1;height:1px;background:var(--si-line)}\r
[data-si-collapse][data-open]{grid-template-rows:1fr;margin-bottom:0;opacity:1}\r
[data-si-forgot],[data-si-fine-link]{color:var(--si-muted);font-size:13px;text-decoration:underline;text-underline-offset:3px}\r
[data-si-forgot]:hover,[data-si-fine-link]:hover{color:var(--si-fg)}\r
[data-si-input]{font:inherit;font-size:16px}\r
[data-si-input]::placeholder{color:var(--si-muted)}\r
[data-si-input]:focus{border-color:var(--si-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--si-accent) 28%,transparent)}\r
[data-si-password] [data-si-input]{padding-right:50px}\r
[data-si-eye]:hover{color:var(--si-fg)}\r
[data-si-eye] svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\r
[data-si-error]:empty{display:none}\r
[data-si-error][data-on]{animation:sign-in-panel-in 0.3s}\r
[data-si-submit]{font:inherit;font-size:16px;font-weight:600}\r
[data-si-submit]:hover{transform:translateY(-1px)}\r
[data-si-submit][data-sending]{cursor:progress}\r
[data-si-submit]:focus-visible,[data-si-provider]:focus-visible,[data-si-tab]:focus-visible,[data-si-eye]:focus-visible{outline:2px solid var(--si-fg);outline-offset:2px}\r
[data-si-spinner]{border:2px solid rgba(18,18,16,0.25);border-top-color:var(--cg-ink, #121210)}\r
@keyframes sign-in-panel-spin{to{transform:rotate(360deg)}}\r
[data-si-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:sign-in-panel-draw 0.6s 0.1s forwards}\r
[data-si-done-icon] path{stroke-dasharray:36;stroke-dashoffset:36;animation:sign-in-panel-draw 0.35s 0.6s forwards}\r
@keyframes sign-in-panel-draw{to{stroke-dashoffset:0}}\r
[data-si-text-button]{font:inherit;font-size:15px;font-weight:600}\r
@container (min-width:780px){[data-si-card]{grid-template-columns:minmax(0,0.95fr) minmax(0,1.05fr);min-height:600px}[data-si-art]{min-height:0}}\r
@media (prefers-reduced-motion:reduce){[data-si-shape],[data-si-quote],[data-si-title],[data-si-error][data-on]{animation:none}[data-si-thumb],[data-si-collapse]{transition:none}[data-si-done-icon] circle,[data-si-done-icon] path{animation:none;stroke-dashoffset:0}}\r
[data-sign-in-panel][data-theme='light'] {--si-field: #f7f6fc; background-image: var(--cg-decoration, linear-gradient(120deg,#ffebfa,transparent));}\r
[data-sign-in-panel][data-theme='light'] > div > div {box-shadow: 0 24px 75px -26px #3c279550;}\`;\r
\r
export interface Quote {\r
  text: string;\r
  name: string;\r
  role?: string;\r
}\r
\r
export interface SignInValues {\r
  mode: 'signin' | 'signup';\r
  name: string;\r
  email: string;\r
  password: string;\r
}\r
\r
/**\r
 * SignInPanel — a split-screen sign-in section. A flat colour panel with\r
 * your brand and rotating customer quotes beside a form that switches\r
 * between signing in and creating an account (the name field slides in).\r
 * Social buttons, a show-password toggle, inline errors, a spinner while it\r
 * works and a drawn tick when it's done. Sizes itself to its own width.\r
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface SignInPanelProps {\r
  /** Your product's name, on the colour panel. */\r
  brand?: string;\r
  /** Quotes that take turns on the colour panel. Empty hides them. */\r
  quotes?: Quote[];\r
  /** Seconds each quote stays. */\r
  interval?: number;\r
  /** Which form shows first. */\r
  mode?: 'signin' | 'signup';\r
  signInTitle?: string;\r
  signUpTitle?: string;\r
  /** Social sign-in buttons, such as Google and GitHub. Empty hides them. */\r
  providers?: string[];\r
  forgotHref?: string;\r
  termsHref?: string;\r
  /** Gets { mode, name, email, password }. Throw an Error to show its message. Without it the form only pretends. */\r
  onSubmit?: (values: SignInValues) => void | Promise<void>;\r
  /** Called with the provider's name when a social button is pressed. */\r
  onProvider?: (provider: string) => void;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the panel and the button. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const emailOk = (s: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s.trim());\r
\r
function ProviderIcon({ name }: { name: string }) {\r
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
  return (\r
    <span className="grid place-items-center w-[20px] h-[20px] rounded-full bg-[var(--si-fg)] text-[color:var(--si-card)] [font-size:12px] font-bold">\r
      {name.charAt(0)}\r
    </span>\r
  );\r
}\r
\r
export default function SignInPanel({\r
  brand = 'Northwind',\r
  quotes = [\r
    { text: 'We moved our whole studio over in an afternoon. Nobody has asked to go back.', name: 'Maya Okafor', role: 'Founder, Okafor Studio' },\r
    { text: 'The first project tool our clients actually open without being reminded.', name: 'Theo Lindqvist', role: 'Head of delivery, Fieldnote' },\r
    { text: 'It feels fast in a way that makes you want to keep things tidy.', name: 'Priya Raman', role: 'Product designer, Lumen' },\r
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
}: SignInPanelProps) {\r
  const id = useId();\r
  const [mode, setMode] = useState(initialMode);\r
  const [values, setValues] = useState({ name: '', email: '', password: '' });\r
  const [show, setShow] = useState(false);\r
  const [error, setError] = useState('');\r
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');\r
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
  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {\r
    setValues((v) => ({ ...v, [k]: e.target.value }));\r
    setError('');\r
  };\r
  const switchTo = (m: 'signin' | 'signup') => {\r
    setMode(m);\r
    setError('');\r
    setStatus('idle');\r
  };\r
\r
  const submit = async (e: FormEvent) => {\r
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
    <section\r
      data-sign-in-panel=""\r
      className={\`[container-type:inline-size] bg-[var(--si-bg)] text-[color:var(--si-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--si-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1120px] mx-auto p-[clamp(40px,7cqi,96px)_clamp(16px,4cqi,48px)]">\r
        <div data-si-card="" className="grid [border:1px_solid_var(--si-line)] rounded-[32px] bg-[var(--si-card)] overflow-hidden">\r
          <aside\r
            data-si-art=""\r
            className="relative flex flex-col justify-between gap-[28px] min-h-[240px] p-[clamp(24px,4cqi,44px)] bg-[var(--si-accent)] text-[var(--cg-ink,#121210)] overflow-hidden"\r
          >\r
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} data-si-brand="" className="relative z-[1] inline-flex items-center gap-[10px] [font-size:18px] font-bold tracking-[-0.03em]">\r
              <i style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} aria-hidden="true" />\r
              {brand}\r
            </span>\r
            <span\r
              data-si-shape=""\r
              className="absolute rounded-full bg-[var(--cg-ink,#121210)] opacity-[0.08] [animation:sign-in-panel-float_14s_ease-in-out_infinite_alternate]"\r
              data-n="1"\r
              aria-hidden="true"\r
            />\r
            <span\r
              data-si-shape=""\r
              className="absolute rounded-full bg-[var(--cg-ink,#121210)] opacity-[0.08] [animation:sign-in-panel-float_14s_ease-in-out_infinite_alternate]"\r
              data-n="2"\r
              aria-hidden="true"\r
            />\r
            {quote && (\r
              <figure data-si-quote="" className="relative z-[1] m-0 [animation:sign-in-panel-in_0.6s_cubic-bezier(0.2,0.8,0.2,1)]" key={q}>\r
                <blockquote className="m-0 [font-size:clamp(1.25rem,2.6cqi,1.9rem)] font-semibold leading-[1.2] tracking-[-0.025em]">“{quote.text}”</blockquote>\r
                <figcaption data-si-quote-by="" className="flex flex-col gap-[2px] mt-[18px] [font-size:14px]">\r
                  <strong>{quote.name}</strong>\r
                  {quote.role && <span>{quote.role}</span>}\r
                </figcaption>\r
              </figure>\r
            )}\r
            {quotes.length > 1 && (\r
              <div data-si-dots="" className="relative z-[1] flex gap-[6px]" aria-hidden="true">\r
                {quotes.map((_, i) => (\r
                  <i key={i} data-on={i === q % quotes.length || undefined} />\r
                ))}\r
              </div>\r
            )}\r
          </aside>\r
\r
          <div className="flex flex-col justify-center gap-[22px] p-[clamp(24px,5cqi,56px)]">\r
            {status === 'done' ? (\r
              <div className="flex flex-col items-start gap-[14px]" role="status">\r
                <svg\r
                  data-si-done-icon=""\r
                  className="w-[56px] h-[56px] fill-none [stroke:var(--si-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"\r
                  viewBox="0 0 52 52"\r
                  aria-hidden="true"\r
                >\r
                  <circle cx="26" cy="26" r="24" />\r
                  <path d="M15 27l7 7 15-15" />\r
                </svg>\r
                <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                  data-si-title=""\r
                  className="m-0 [font-size:clamp(1.8rem,3.6cqi,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] [animation:sign-in-panel-in_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                >\r
                  {mode === 'signin' ? 'You’re signed in.' : 'Account created.'}\r
                </h2>\r
                <p className="max-w-[24em] m-0 text-[color:var(--si-muted)] [font-size:16px] leading-[1.5]">\r
                  {mode === 'signin' ? 'Taking you to your workspace.' : \`Welcome to \${brand}. Check your inbox to confirm your email.\`}\r
                </p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-si-text-button=""\r
                  className="p-0 border-0 bg-transparent text-[color:var(--si-accent)] cursor-pointer"\r
                  onClick={() => switchTo(mode)}\r
                >\r
                  Back to the form\r
                </button>\r
              </div>\r
            ) : (\r
              <>\r
                <div\r
                  data-si-switch=""\r
                  className="relative grid grid-cols-[1fr_1fr] p-[4px] [border:1px_solid_var(--si-line)] rounded-full"\r
                  role="group"\r
                  aria-label="Sign in or create an account"\r
                  data-mode={mode}\r
                >\r
                  <span\r
                    data-si-thumb=""\r
                    className="absolute top-[4px] bottom-[4px] left-[4px] w-[calc(50%_-_4px)] rounded-full bg-[var(--si-fg)] [transition:transform_0.35s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                    aria-hidden="true"\r
                  />\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="button"\r
                    data-si-tab=""\r
                    className="relative z-[1] p-[10px_12px] border-0 rounded-full bg-transparent text-[color:var(--si-muted)] cursor-pointer [transition:color_0.3s]"\r
                    aria-pressed={mode === 'signin'}\r
                    onClick={() => switchTo('signin')}\r
                  >\r
                    Sign in\r
                  </button>\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="button"\r
                    data-si-tab=""\r
                    className="relative z-[1] p-[10px_12px] border-0 rounded-full bg-transparent text-[color:var(--si-muted)] cursor-pointer [transition:color_0.3s]"\r
                    aria-pressed={mode === 'signup'}\r
                    onClick={() => switchTo('signup')}\r
                  >\r
                    Create account\r
                  </button>\r
                </div>\r
\r
                <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                  data-si-title=""\r
                  className="m-0 [font-size:clamp(1.8rem,3.6cqi,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] [animation:sign-in-panel-in_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                  key={mode}\r
                >\r
                  {mode === 'signin' ? signInTitle : signUpTitle}\r
                </h2>\r
\r
                {providers.length > 0 && (\r
                  <>\r
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-[10px]">\r
                      {providers.map((p) => (\r
                        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          key={p}\r
                          type="button"\r
                          data-si-provider=""\r
                          className="inline-flex items-center justify-center gap-[10px] p-[12px_14px] [border:1px_solid_var(--si-line)] rounded-[14px] bg-transparent text-inherit cursor-pointer [transition:border-color_0.2s,transform_0.2s]"\r
                          onClick={() => onProvider?.(p)}\r
                        >\r
                          <ProviderIcon name={p} />\r
                          {p}\r
                        </button>\r
                      ))}\r
                    </div>\r
                    <div data-si-or="" className="flex items-center gap-[14px] text-[color:var(--si-muted)] [font-size:13px]">\r
                      <span>or with email</span>\r
                    </div>\r
                  </>\r
                )}\r
\r
                <form className="flex flex-col gap-[14px]" onSubmit={submit} noValidate>\r
                  <div\r
                    data-si-collapse=""\r
                    className="grid grid-rows-[0fr] mb-[-14px] opacity-[0] [transition:grid-template-rows_0.4s_cubic-bezier(0.2,0.8,0.2,1),margin-bottom_0.4s,opacity_0.3s]"\r
                    data-open={mode === 'signup' || undefined}\r
                    aria-hidden={mode !== 'signup'}\r
                  >\r
                    <div className="min-h-[0] overflow-hidden">\r
                      <label className="flex flex-col gap-[8px]">\r
                        <span className="[font-size:14px] font-medium">Name</span>\r
                        <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          data-si-input=""\r
                          className="w-full p-[13px_16px] [border:1px_solid_var(--si-line)] rounded-[14px] bg-[var(--si-field)] text-inherit [outline:2px_solid_transparent] [transition:border-color_0.2s,box-shadow_0.2s]"\r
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
                  <label className="flex flex-col gap-[8px]">\r
                    <span className="[font-size:14px] font-medium">Email</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-si-input=""\r
                      className="w-full p-[13px_16px] [border:1px_solid_var(--si-line)] rounded-[14px] bg-[var(--si-field)] text-inherit [outline:2px_solid_transparent] [transition:border-color_0.2s,box-shadow_0.2s]"\r
                      type="email"\r
                      autoComplete="email"\r
                      placeholder="you@company.com"\r
                      value={values.email}\r
                      onChange={set('email')}\r
                    />\r
                  </label>\r
                  <label className="flex flex-col gap-[8px]">\r
                    <span className="flex items-baseline justify-between">\r
                      <span className="[font-size:14px] font-medium">Password</span>\r
                      {mode === 'signin' && (\r
                        <a data-si-forgot="" href={forgotHref}>\r
                          Forgot it?\r
                        </a>\r
                      )}\r
                    </span>\r
                    <span data-si-password="" className="relative flex">\r
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        data-si-input=""\r
                        className="w-full p-[13px_16px] [border:1px_solid_var(--si-line)] rounded-[14px] bg-[var(--si-field)] text-inherit [outline:2px_solid_transparent] [transition:border-color_0.2s,box-shadow_0.2s]"\r
                        type={show ? 'text' : 'password'}\r
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}\r
                        placeholder={mode === 'signin' ? 'Your password' : 'At least 8 characters'}\r
                        value={values.password}\r
                        onChange={set('password')}\r
                      />\r
                      <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        type="button"\r
                        data-si-eye=""\r
                        className="absolute top-[50%] right-[8px] grid place-items-center w-[36px] h-[36px] p-0 border-0 rounded-[10px] bg-transparent text-[color:var(--si-muted)] cursor-pointer [transform:translateY(-50%)]"\r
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
                    data-si-error=""\r
                    className="min-h-[0] m-[-4px_0_0] text-[color:var(--si-bad)] [font-size:14px]"\r
                    role="alert"\r
                    data-on={error ? true : undefined}\r
                  >\r
                    {error}\r
                  </p>\r
\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-si-submit=""\r
                    className="grid place-items-center h-[50px] mt-[4px] border-0 rounded-[14px] bg-[var(--si-accent)] text-[var(--cg-ink,#121210)] cursor-pointer [transition:transform_0.2s]"\r
                    type="submit"\r
                    data-sending={status === 'sending' || undefined}\r
                  >\r
                    {status === 'sending' ? (\r
                      <span\r
                        data-si-spinner=""\r
                        className="w-[20px] h-[20px] rounded-full [animation:sign-in-panel-spin_0.7s_linear_infinite]"\r
                        aria-label="Working"\r
                      />\r
                    ) : mode === 'signin' ? (\r
                      'Sign in'\r
                    ) : (\r
                      'Create account'\r
                    )}\r
                  </button>\r
\r
                  {mode === 'signup' && (\r
                    <p className="m-0 text-[color:var(--si-muted)] [font-size:13px] text-center">\r
                      By creating an account you agree to the{' '}\r
                      <a data-si-fine-link="" href={termsHref}>\r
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