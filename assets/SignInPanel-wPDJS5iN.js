var e=`import { useRef, useEffect, useId, useState } from 'react';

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
/* Fields show the same ring as the buttons. */
[data-mech='sign-in-panel'] input:focus-visible {
  outline: 2px solid var(--cg-focus, var(--si-fg));
  outline-offset: 2px;
}
[data-mech='sign-in-panel'][data-held] aside * {
  animation-play-state: paused !important;
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='sign-in-panel'] {
  --m-a: var(--si-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='sign-in-panel'][data-theme='light'] {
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
[data-mech] [data-m~='gone'] {
  display: none;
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
/* The password is a lock: each character lifts a pin and the eighth draws the bolt. */
[data-mech='sign-in-panel'] [data-m~='pins'] {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr)) 52px;
  gap: 5px;
  height: 34px;
  margin-top: 10px;
  padding: 5px;
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-well);
}
[data-mech='sign-in-panel'] [data-m~='pins'] > * {
  overflow: hidden;
  border-radius: 4px;
  background: color-mix(in oklab, var(--m-face), #000 25%);
}
[data-mech='sign-in-panel'] [data-m~='pins'] > *::after {
  content: '';
  display: block;
  height: 100%;
  border-radius: 4px;
  background: color-mix(in oklab, var(--m-face), var(--m-ink) 34%);
  transform: translateY(72%);
  transition: transform 0.28s var(--m-snap), background-color 0.2s;
}
[data-mech='sign-in-panel'] [data-m~='pins'] > [data-up]::after {
  background: var(--m-a);
  transform: none;
}
[data-mech='sign-in-panel'] [data-m~='pins'] > b::after {
  height: 40%;
  margin-top: 7px;
  background: var(--m-ink);
  transform: none;
  transition-duration: 0.4s;
}
[data-mech='sign-in-panel'] [data-m~='pins'][data-open] > b::after {
  transform: translateX(74%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech='sign-in-panel'] [data-m~='pins'] > *::after {
    transition: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-sign-in-panel]{--si-bg:var(--cg-bg, #0b0b0c);--si-fg:var(--cg-fg, #f4f4f5);--si-muted:var(--cg-muted, #a3a3ab);--si-line:var(--cg-border, #2f2f35);--si-card:var(--cg-card, #232328);--si-field:var(--cg-ink, #101011);--si-bad:#e0876a}
[data-sign-in-panel][data-theme='light']{--si-bg:var(--cg-bg, #f0f0ef);--si-fg:var(--cg-fg, #101011);--si-muted:var(--cg-muted, #57575c);--si-line:var(--cg-border, #d2d2d1);--si-card:var(--cg-card, #ffffff);--si-field:#f0f0ef;--si-bad:#b5482a}
[data-si-brand] i{width:22px;height:22px;border-radius:6px;background:var(--cg-ink, #101011)}
[data-si-shape][data-n='1']{width:70%;aspect-ratio:1;right:-24%;top:-18%}
[data-si-shape][data-n='2']{width:36%;aspect-ratio:1;right:18%;top:34%;opacity:0.1;animation-duration:10s;animation-direction:alternate-reverse}
@keyframes sign-in-panel-float{to{transform:translate(-6%,8%) scale(1.06)}}
[data-si-quote-by] span{opacity:0.9}
[data-si-dots] i{width:6px;height:6px;border-radius:10px;background:var(--cg-ink, #101011);opacity:0.25;transition:width 0.4s,opacity 0.4s}
[data-si-dots] i[data-on]{width:22px;opacity:0.9}
[data-si-switch][data-mode='signup'] [data-si-thumb]{transform:translateX(100%)}
[data-si-tab]{font:inherit;font-size:14px;font-weight:600}
[data-si-tab][aria-pressed='true']{color:var(--si-bg)}
@keyframes sign-in-panel-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
[data-si-provider]{font:inherit;font-size:15px;font-weight:500}
[data-si-provider]:hover{border-color:var(--si-fg);transform:translateY(-1px)}
[data-si-provider] svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
[data-si-or]::before,[data-si-or]::after{content:'';flex:1;height:1px;background:var(--si-line)}
[data-si-collapse][data-open]{grid-template-rows:1fr;margin-bottom:0;opacity:1}
[data-si-forgot],[data-si-fine-link]{color:var(--si-muted);font-size:13px;text-decoration:underline;text-underline-offset:3px}
[data-si-forgot]:hover,[data-si-fine-link]:hover{color:var(--si-fg)}
[data-si-input]{font:inherit;font-size:16px}
[data-si-input]::placeholder{color:var(--si-muted)}
[data-si-input]:focus{border-color:var(--si-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--si-accent) 28%,transparent)}
[data-si-password] [data-si-input]{padding-right:50px}
[data-si-eye]:hover{color:var(--si-fg)}
[data-si-eye] svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
[data-si-error]:empty{display:none}
[data-si-error][data-on]{animation:sign-in-panel-in 0.3s}
[data-si-submit]{font:inherit;font-size:16px;font-weight:600}
[data-si-submit]:hover{transform:translateY(-1px)}
[data-si-submit][data-sending]{cursor:progress}
[data-si-submit]:focus-visible,[data-si-provider]:focus-visible,[data-si-tab]:focus-visible,[data-si-eye]:focus-visible{outline:2px solid var(--si-fg);outline-offset:2px}
[data-si-spinner]{border:2px solid rgba(16,16,17,0.25);border-top-color:var(--cg-ink, #101011)}
@keyframes sign-in-panel-spin{to{transform:rotate(360deg)}}
[data-si-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:sign-in-panel-draw 0.6s 0.1s forwards}
[data-si-done-icon] path{stroke-dasharray:36;stroke-dashoffset:36;animation:sign-in-panel-draw 0.35s 0.6s forwards}
@keyframes sign-in-panel-draw{to{stroke-dashoffset:0}}
[data-si-text-button]{font:inherit;font-size:15px;font-weight:600}
@container (min-width:780px){[data-si-card]{grid-template-columns:minmax(0,0.95fr) minmax(0,1.05fr);min-height:600px}[data-si-art]{min-height:0}}
@media (prefers-reduced-motion:reduce){[data-si-shape],[data-si-quote],[data-si-title],[data-si-error][data-on]{animation:none}[data-si-thumb],[data-si-collapse]{transition:none}[data-si-done-icon] circle,[data-si-done-icon] path{animation:none;stroke-dashoffset:0}}
[data-sign-in-panel][data-theme='light'] {--si-field: #f7f6fc; background-image: var(--cg-decoration, linear-gradient(120deg,#ffebfa,transparent));}
[data-sign-in-panel][data-theme='light'] > div > div {box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);}\`;

/**
 * SignInPanel — a split-screen sign-in section. A flat colour panel with
 * your brand and rotating customer quotes beside a form that switches
 * between signing in and creating an account (the name field slides in).
 * Social buttons, a show-password toggle, inline errors, a spinner while it
 * works and a drawn tick when it's done. Sizes itself to its own width.
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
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
  return (
    <span className="grid place-items-center w-[20px] h-[20px] rounded-full bg-[var(--si-fg)] text-[color:var(--si-card)] [font-size:13px] font-bold">
      {name.charAt(0)}
    </span>
  );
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
      data-sign-in-panel=""
      className={\`[container-type:inline-size] bg-[var(--si-bg)] text-[color:var(--si-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--si-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div className="max-w-[1120px] mx-auto p-[clamp(40px,7cqi,96px)_clamp(16px,4cqi,48px)]">
        <div
          data-m="pane"
          data-si-card=""
          className="grid [border:1px_solid_var(--si-line)] rounded-[16px] bg-[var(--si-card)] overflow-hidden"
        >
          <aside
            data-si-art=""
            className="relative flex flex-col justify-between gap-[28px] min-h-[240px] p-[clamp(24px,4cqi,44px)] bg-[var(--si-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--si-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] overflow-hidden"
          >
            <span
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              data-si-brand=""
              className="relative z-[1] inline-flex items-center gap-[10px] [font-size:18px] font-bold tracking-[-0.03em]"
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
            <span
              data-si-shape=""
              className="absolute rounded-full bg-[var(--cg-ink,#101011)] opacity-[0.08] [animation:sign-in-panel-float_14s_ease-in-out_infinite_alternate]"
              data-n="1"
              aria-hidden="true"
            />
            <span
              data-si-shape=""
              className="absolute rounded-full bg-[var(--cg-ink,#101011)] opacity-[0.08] [animation:sign-in-panel-float_14s_ease-in-out_infinite_alternate]"
              data-n="2"
              aria-hidden="true"
            />
            {quote && (
              <figure
                data-si-quote=""
                className="relative z-[1] m-0 [animation:sign-in-panel-in_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
                key={q}
              >
                <blockquote className="m-0 [font-size:clamp(1.25rem,2.6cqi,1.9rem)] font-semibold leading-[1.2] tracking-[-0.025em]">
                  “{quote.text}”
                </blockquote>
                <figcaption data-si-quote-by="" className="flex flex-col gap-[2px] mt-[18px] [font-size:14px]">
                  <strong>{quote.name}</strong>
                  {quote.role && <span>{quote.role}</span>}
                </figcaption>
              </figure>
            )}
            {quotes.length > 1 && (
              <div data-si-dots="" className="relative z-[1] flex gap-[6px]" aria-hidden="true">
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

          <div className="flex flex-col justify-center gap-[22px] p-[clamp(24px,5cqi,56px)]">
            {status === 'done' ? (
              <div
                data-m="flap"
                className="flex flex-col items-start gap-[14px]"
                ref={doneRef}
                tabIndex={-1}
                style={{ outline: 'none' }}
                role="status"
              >
                <svg
                  data-si-done-icon=""
                  className="w-[56px] h-[56px] fill-none [stroke:var(--si-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"
                  viewBox="0 0 52 52"
                  aria-hidden="true"
                >
                  <circle cx="26" cy="26" r="24" />
                  <path d="M15 27l7 7 15-15" />
                </svg>
                <h2
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  data-si-title=""
                  className="m-0 [font-size:clamp(1.8rem,3.6cqi,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] [animation:sign-in-panel-in_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"
                >
                  {mode === 'signin' ? 'You’re signed in.' : 'Account created.'}
                </h2>
                <p className="max-w-[24em] m-0 text-[color:var(--si-muted)] [font-size:16px] leading-[1.5]">
                  {mode === 'signin'
                    ? 'Taking you to your workspace.'
                    : \`Welcome to \${brand}. Check your inbox to confirm your email.\`}
                </p>
                <button
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="button"
                  data-si-text-button=""
                  className="p-0 border-0 bg-transparent text-[color:var(--si-fg)] underline underline-offset-4 cursor-pointer"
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
                  data-si-switch=""
                  className="relative grid grid-cols-[1fr_1fr] p-[4px] [border:1px_solid_var(--si-line)] rounded-[10px]"
                  role="group"
                  aria-label="Sign in or create an account"
                  data-mode={mode}
                >
                  <span
                    data-m="gone"
                    data-si-thumb=""
                    className="absolute top-[4px] bottom-[4px] left-[4px] w-[calc(50%_-_4px)] rounded-full bg-[var(--si-fg)] [transition:transform_0.35s_cubic-bezier(0.2,0.8,0.2,1)]"
                    aria-hidden="true"
                  />
                  <button
                    data-m="key"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    type="button"
                    data-si-tab=""
                    className="relative z-[1] p-[10px_12px] border-0 rounded-[10px] bg-transparent text-[color:var(--si-muted)] cursor-pointer [transition:color_0.3s]"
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
                    data-si-tab=""
                    className="relative z-[1] p-[10px_12px] border-0 rounded-[10px] bg-transparent text-[color:var(--si-muted)] cursor-pointer [transition:color_0.3s]"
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
                  data-si-title=""
                  className="m-0 [font-size:clamp(1.8rem,3.6cqi,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] [animation:sign-in-panel-in_0.45s_cubic-bezier(0.2,0.8,0.2,1)]"
                  key={mode}
                >
                  {mode === 'signin' ? signInTitle : signUpTitle}
                </h2>

                {providers.length > 0 && (
                  <>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-[10px]">
                      {providers.map((p) => (
                        <button
                          data-m="key key"
                          style={{
                            fontFamily:
                              'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                          }}
                          key={p}
                          type="button"
                          data-si-provider=""
                          className="inline-flex items-center justify-center gap-[10px] p-[12px_14px] [border:1px_solid_var(--si-line)] rounded-[16px] bg-transparent text-inherit cursor-pointer [transition:border-color_0.2s,transform_0.2s]"
                          onClick={() => onProvider?.(p)}
                        >
                          <ProviderIcon name={p} />
                          {p}
                        </button>
                      ))}
                    </div>
                    <div
                      data-si-or=""
                      className="flex items-center gap-[14px] text-[color:var(--si-muted)] [font-size:13px]"
                    >
                      <span>or with email</span>
                    </div>
                  </>
                )}

                <form className="flex flex-col gap-[14px]" onSubmit={submit} noValidate>
                  <div
                    data-si-collapse=""
                    className="grid grid-rows-[0fr] mb-[-14px] opacity-[0] [transition:grid-template-rows_0.4s_cubic-bezier(0.2,0.8,0.2,1),margin-bottom_0.4s,opacity_0.3s]"
                    data-open={mode === 'signup' || undefined}
                    aria-hidden={mode !== 'signup'}
                  >
                    <div className="min-h-[0] overflow-hidden">
                      <label className="flex flex-col gap-[8px]">
                        <span className="[font-size:14px] font-medium">Name</span>
                        <input
                          data-m="well field"
                          style={{
                            fontFamily:
                              'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                          }}
                          data-si-input=""
                          className="w-full p-[13px_16px] [border:1px_solid_var(--si-line)] rounded-[16px] bg-[var(--si-field)] text-inherit [outline:2px_solid_transparent] [transition:border-color_0.2s,box-shadow_0.2s]"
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
                  <label className="flex flex-col gap-[8px]">
                    <span className="[font-size:14px] font-medium">Email</span>
                    <input
                      data-m="well field"
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      data-si-input=""
                      className="w-full p-[13px_16px] [border:1px_solid_var(--si-line)] rounded-[16px] bg-[var(--si-field)] text-inherit [outline:2px_solid_transparent] [transition:border-color_0.2s,box-shadow_0.2s]"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={set('email')}
                      {...bad('email')}
                    />
                  </label>
                  <label className="flex flex-col gap-[8px]">
                    <span className="flex items-baseline justify-between">
                      <span className="[font-size:14px] font-medium">Password</span>
                      {mode === 'signin' && (
                        <a data-si-forgot="" href={forgotHref}>
                          Forgot it?
                        </a>
                      )}
                    </span>
                    <span data-si-password="" className="relative flex">
                      <input
                        data-m="well field"
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        data-si-input=""
                        className="w-full p-[13px_16px] [border:1px_solid_var(--si-line)] rounded-[16px] bg-[var(--si-field)] text-inherit [outline:2px_solid_transparent] [transition:border-color_0.2s,box-shadow_0.2s]"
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
                        data-si-eye=""
                        className="absolute top-[50%] right-[8px] grid place-items-center w-[36px] h-[36px] p-0 border-0 rounded-[10px] bg-transparent text-[color:var(--si-muted)] cursor-pointer [transform:translateY(-50%)]"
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
                    data-si-error=""
                    className="min-h-[0] m-[-4px_0_0] text-[color:var(--si-bad)] [font-size:14px]"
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
                    data-si-submit=""
                    className="grid place-items-center h-[50px] mt-[4px] border-0 rounded-[16px] cursor-pointer [transition:transform_0.2s] bg-[var(--si-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--si-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--si-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--si-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--si-accent),#000_48%)] active:[translate:0_3px]"
                    type="submit"
                    data-sending={status === 'sending' || undefined}
                  >
                    {status === 'sending' ? (
                      <span
                        data-si-spinner=""
                        className="w-[20px] h-[20px] rounded-full [animation:sign-in-panel-spin_0.7s_linear_infinite]"
                        aria-label="Working"
                      />
                    ) : mode === 'signin' ? (
                      'Sign in'
                    ) : (
                      'Create account'
                    )}
                  </button>

                  {mode === 'signup' && (
                    <p className="m-0 text-[color:var(--si-muted)] [font-size:13px] text-center">
                      By creating an account you agree to the{' '}
                      <a data-si-fine-link="" href={termsHref}>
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
      <style>{mech}</style>
    </section>
  );
}
`;export{e as default};