var e=`import { useEffect, useRef, useId, useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='contact-section'] {
  --m-a: var(--cs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='contact-section'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-contact-section]{--cs-bg:var(--cg-bg, #0b0b0c);--cs-fg:var(--cg-fg, #f4f4f5);--cs-muted:var(--cg-muted, #a3a3ab);--cs-line:var(--cg-border, #2f2f35);--cs-panel:var(--cg-card, #232328)}
[data-contact-section][data-theme='light']{--cs-bg:var(--cg-bg, #f0f0ef);--cs-fg:var(--cg-fg, #101011);--cs-muted:var(--cg-muted, #57575c);--cs-line:var(--cg-border, #d2d2d1);--cs-panel:var(--cg-card, #ffffff)}
[data-cs-link] span{transition:transform 0.25s}
[data-cs-link]:hover{color:var(--cs-accent)}
[data-cs-link]:hover span{transform:translate(2px,-2px)}
[data-cs-pill]:hover{border-color:var(--cs-fg)}
[data-cs-pill][data-on]{border-color:var(--cs-accent);background:var(--cs-accent);color: var(--cg-on-accent, oklch(from var(--cs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-cs-pill]:has(:focus-visible){outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:3px}
[data-cs-input]{border:0;border-bottom:1px solid var(--cs-line);font:inherit;font-size:16px}
[data-cs-input]:focus{outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:2px;border-bottom-color:var(--cg-focus,var(--cs-fg));box-shadow:0 1px 0 var(--cg-focus,var(--cs-fg))}
[data-cs-input]:focus + [data-cs-label],[data-cs-input]:not(:placeholder-shown) + [data-cs-label]{transform:translateY(-34px) scale(0.8)}
[data-cs-input]:focus + [data-cs-label]{color:var(--cs-accent)}
[data-cs-submit]{font:inherit;font-size:15px;font-weight:500}
[data-cs-submit]:hover{background:var(--cs-accent);color: var(--cg-on-accent, oklch(from var(--cs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-cs-submit]:focus-visible{outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:3px}
[data-cs-submit]:hover [data-cs-arrow]{transform:translateX(3px)}
[data-cs-spinner]{border:2px solid currentColor;border-right-color:transparent}
[data-cs-submit][data-state='sending']{cursor:progress}
[data-cs-submit][data-state='sending'] [data-cs-spinner]{display:block}
[data-cs-submit][data-state='sending'] [data-cs-arrow]{display:none}
[data-cs-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:cs-draw 0.6s 0.1s cubic-bezier(0.2,0.8,0.2,1) forwards}
[data-cs-done-icon] path{stroke-dasharray:34;stroke-dashoffset:34;animation:cs-draw 0.4s 0.6s cubic-bezier(0.2,0.8,0.2,1) forwards}
[data-cs-again]{border:0;border-bottom:1px solid currentColor;font:inherit;font-size:15px}
@container (min-width:820px){[data-cs-inner]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);align-items:start}}
@container (min-width:560px){[data-cs-row]{grid-template-columns:1fr 1fr}}
@keyframes cs-spin{to{transform:rotate(360deg)}}
@keyframes cs-draw{to{stroke-dashoffset:0}}
@keyframes cs-in{from{opacity:0;transform:translateY(10px)}}
@media (prefers-reduced-motion:reduce){[data-cs-done],[data-cs-done-icon] circle,[data-cs-done-icon] path{animation:none;stroke-dashoffset:0}[data-cs-label]{transition:none}}
[data-contact-section][data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(circle at 6% 21%,#702646,transparent 46%));}
[data-contact-section] h2 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 600;}\`;

/**
 * ContactSection — a contact page section. Heading and your details on one
 * side, a form on the other: labels float out of the way as you type, topic
 * pills, and a button that spins while sending and turns into a drawn tick
 * when it lands. Pass onSubmit to send the message your way; without it the
 * form only pretends, so you can try it. Sizes itself to its own width.
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const EMPTY = { name: '', email: '', message: '' };

/** @param {Record<string, any>} props */
export default function ContactSection({
  eyebrow = 'Contact',
  title = "Let's build something good.",
  text = 'Tell us a little about what you have in mind. A real person reads every message and replies within one working day.',
  details = [
    { label: 'Email', value: 'hello@northwind.studio', href: 'mailto:hello@northwind.studio' },
    { label: 'Phone', value: '+1 (604) 555 0142', href: 'tel:+16045550142' },
    { label: 'Studio', value: '210 Water Street, Vancouver' },
  ],
  fields = undefined,
  topics = ['New project', 'Partnership', 'Press', 'Something else'],
  submitLabel = 'Send message',
  successTitle = 'Message sent.',
  successText = "Thanks for writing. We'll get back to you within one working day.",
  onSubmit,
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}) {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [topic, setTopic] = useState(topics[0] ?? '');
  const [status, setStatus] = useState('idle');
  // The form is replaced by this message, so the keyboard position moves here instead of getting lost.
  const boxRef = useRef(null);
  const doneRef = useRef(null);
  useEffect(() => {
    if (status === 'sent' && (!document.activeElement || document.activeElement === document.body))
      doneRef.current?.focus({ preventScroll: true });
  }, [status]);
  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      if (onSubmit) {
        if (fields) {
          const data = new FormData(e.currentTarget);
          const custom = Object.fromEntries(fields.map((field) => [field.name, String(data.get(field.name) ?? '')]));
          await onSubmit({ ...EMPTY, topic, ...custom });
        } else await onSubmit({ ...values, topic });
      } else await new Promise((r) => setTimeout(r, 1100));
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      ref={boxRef}
      id={anchor}
      data-mech="contact-section"
      data-contact-section=""
      className={\`[container-type:inline-size] bg-[var(--cs-bg)] text-[color:var(--cs-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--cs-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div
        data-cs-inner=""
        className="grid gap-[clamp(40px,6cqi,72px)] max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]"
      >
        <div>
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="[font-size:13px] text-[color:var(--cs-muted)]"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="max-w-[10em] m-[18px_0_0] [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]"
          >
            {title}
          </h2>
          {text && (
            <p className="max-w-[26em] m-[18px_0_0] text-[color:var(--cs-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">
              {text}
            </p>
          )}
          {details.length > 0 && (
            <dl data-m="pane" className="m-[clamp(32px,5cqi,56px)_0_0] [border-top:1px_solid_var(--cs-line)]">
              {details.map((d, i) => (
                <div
                  key={i}
                  className="flex flex-wrap items-baseline justify-between gap-[6px_20px] p-[18px_0] [border-bottom:1px_solid_var(--cs-line)]"
                >
                  <dt
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="[font-size:13px] text-[color:var(--cs-muted)]"
                  >
                    {d.label}
                  </dt>
                  <dd className="m-0 [font-size:16px]">
                    {d.href ? (
                      <a
                        data-cs-link=""
                        className="inline-flex gap-[8px] text-inherit no-underline [transition:color_0.2s]"
                        href={d.href}
                      >
                        {d.value}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div
          data-m="pane"
          className="p-[clamp(24px,4cqi,44px)] [border:1px_solid_var(--cs-line)] rounded-[16px] bg-[var(--cs-panel)]"
        >
          {status === 'sent' ? (
            <div
              data-m="flap"
              data-cs-done=""
              className="flex flex-col items-start justify-center min-h-[360px] [animation:cs-in_0.5s_cubic-bezier(0.2,0.8,0.2,1)]"
              ref={doneRef}
              tabIndex={-1}
              style={{ outline: 'none' }}
              role="status"
            >
              <svg
                data-cs-done-icon=""
                className="w-[60px] h-[60px] fill-none [stroke:var(--cs-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 52 52"
                aria-hidden="true"
              >
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-15" />
              </svg>
              <h3
                style={{
                  fontFamily:
                    'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                }}
                className="m-[24px_0_0] [font-size:clamp(1.75rem,3.6cqi,2.5rem)] font-semibold tracking-[-0.03em]"
              >
                {successTitle}
              </h3>
              <p className="max-w-[24em] m-[12px_0_0] text-[color:var(--cs-muted)] leading-[1.55]">{successText}</p>
              <button
                data-m="key"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                type="button"
                data-cs-again=""
                className="mt-[28px] p-0 bg-transparent text-inherit cursor-pointer"
                onClick={() => {
                  setStatus('idle');
                  requestAnimationFrame(() => boxRef.current?.querySelector('form input, form textarea')?.focus());
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="grid gap-[26px]" onSubmit={submit}>
              {topics.length > 0 && (
                <fieldset className="flex flex-wrap gap-[8px] min-w-[0] m-0 p-0 border-0">
                  <legend className="w-full mb-[12px] p-0 text-[color:var(--cs-muted)] [font-size:14px]">
                    What is it about?
                  </legend>
                  {topics.map((t) => (
                    <label
                      data-m="key"
                      key={t}
                      data-cs-pill=""
                      className="relative inline-flex items-center h-[38px] p-[0_16px] [border:1px_solid_var(--cs-line)] rounded-[10px] [font-size:14px] cursor-pointer select-none [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                      data-on={t === topic || undefined}
                    >
                      <input
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="absolute w-[1px] h-[1px] opacity-[0] pointer-events-none"
                        type="radio"
                        name={\`\${id}-topic\`}
                        value={t}
                        checked={t === topic}
                        onChange={() => setTopic(t)}
                      />
                      {t}
                    </label>
                  ))}
                </fieldset>
              )}
              {fields ? (
                fields.map((field) => (
                  <label key={field.name} style={{ display: 'grid', gap: 8 }}>
                    <span>{field.label}</span>
                    {field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        rows={4}
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                          font: 'inherit',
                          color: 'inherit',
                          background: 'transparent',
                          border: '1px solid var(--cs-line)',
                          padding: 12,
                        }}
                      />
                    ) : (
                      <input
                        name={field.name}
                        type={field.type || 'text'}
                        required={field.required}
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                          font: 'inherit',
                          color: 'inherit',
                          background: 'transparent',
                          border: '1px solid var(--cs-line)',
                          padding: 12,
                        }}
                      />
                    )}
                  </label>
                ))
              ) : (
                <>
                  <div data-cs-row="" className="grid gap-[26px]">
                    <label className="relative block pt-[16px]">
                      <input
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        data-cs-input=""
                        className="block w-full p-[10px_0_12px] rounded-[0] bg-transparent text-inherit [outline:2px_solid_transparent] resize-y [transition:border-color_0.2s]"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder=" "
                        value={values.name}
                        onChange={set('name')}
                      />
                      <span
                        data-cs-label=""
                        className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.2,0.8,0.2,1),color_0.2s]"
                      >
                        Your name
                      </span>
                    </label>
                    <label className="relative block pt-[16px]">
                      <input
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        data-cs-input=""
                        className="block w-full p-[10px_0_12px] rounded-[0] bg-transparent text-inherit [outline:2px_solid_transparent] resize-y [transition:border-color_0.2s]"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        placeholder=" "
                        value={values.email}
                        onChange={set('email')}
                      />
                      <span
                        data-cs-label=""
                        className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.2,0.8,0.2,1),color_0.2s]"
                      >
                        Email
                      </span>
                    </label>
                  </div>
                  <label className="relative block pt-[16px]">
                    <textarea
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      data-cs-input=""
                      className="block w-full p-[10px_0_12px] rounded-[0] bg-transparent text-inherit [outline:2px_solid_transparent] resize-y [transition:border-color_0.2s]"
                      name="message"
                      rows={4}
                      required
                      placeholder=" "
                      value={values.message}
                      onChange={set('message')}
                    />
                    <span
                      data-cs-label=""
                      className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.2,0.8,0.2,1),color_0.2s]"
                    >
                      Your message
                    </span>
                  </label>
                </>
              )}
              <div className="flex flex-wrap items-center gap-[16px]">
                <button
                  data-m="main"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="submit"
                  data-cs-submit=""
                  className="relative inline-flex items-center gap-[10px] h-[52px] p-[0_26px] border-0 rounded-[10px] cursor-pointer [transition:background-color_0.2s] bg-[var(--cs-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--cs-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--cs-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--cs-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--cs-accent),#000_48%)] active:[translate:0_3px]"
                  data-state={status}
                >
                  <span>{status === 'sending' ? 'Sending' : submitLabel}</span>
                  <span
                    data-cs-spinner=""
                    className="hidden w-[16px] h-[16px] rounded-full [animation:cs-spin_0.7s_linear_infinite]"
                    aria-hidden="true"
                  />
                  <span data-cs-arrow="" className="[transition:transform_0.25s]" aria-hidden="true">
                    →
                  </span>
                </button>
                {status === 'error' && (
                  <p className="m-0 text-[#c9c9cc] [font-size:14px]" role="alert">
                    That didn't send. Please try again.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
      <style>{mech}</style>
    </section>
  );
}
`;export{e as default};