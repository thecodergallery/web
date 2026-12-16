var e=`import { useId, useState } from 'react';

const STYLES = \`[data-contact-section]{--cs-bg:var(--cg-bg, #24142c);--cs-fg:var(--cg-fg, #fff2fb);--cs-muted:var(--cg-muted, rgba(236,232,223,0.62));--cs-line:var(--cg-border, rgba(236,232,223,0.16));--cs-panel:var(--cg-card, #1c1c19)}
[data-contact-section][data-theme='light']{--cs-bg:var(--cg-bg, #f4f1ea);--cs-fg:var(--cg-fg, #121210);--cs-muted:var(--cg-muted, rgba(18,18,16,0.62));--cs-line:var(--cg-border, rgba(18,18,16,0.14));--cs-panel:var(--cg-card, #ffffff)}
[data-cs-link] span{transition:transform 0.25s}
[data-cs-link]:hover{color:var(--cs-accent)}
[data-cs-link]:hover span{transform:translate(2px,-2px)}
[data-cs-pill]:hover{border-color:var(--cs-fg)}
[data-cs-pill][data-on]{border-color:var(--cs-accent);background:var(--cs-accent);color:var(--cg-ink, #121210)}
[data-cs-pill]:has(:focus-visible){outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:3px}
[data-cs-input]{border:0;border-bottom:1px solid var(--cs-line);font:inherit;font-size:16px}
[data-cs-input]:focus{outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:2px;border-bottom-color:var(--cg-focus,var(--cs-fg));box-shadow:0 1px 0 var(--cg-focus,var(--cs-fg))}
[data-cs-input]:focus + [data-cs-label],[data-cs-input]:not(:placeholder-shown) + [data-cs-label]{transform:translateY(-24px) scale(0.8)}
[data-cs-input]:focus + [data-cs-label]{color:var(--cs-accent)}
[data-cs-submit]{font:inherit;font-size:15px;font-weight:500}
[data-cs-submit]:hover{background:var(--cs-accent);color:var(--cg-ink, #121210)}
[data-cs-submit]:focus-visible{outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:3px}
[data-cs-submit]:hover [data-cs-arrow]{transform:translateX(3px)}
[data-cs-spinner]{border:2px solid currentColor;border-right-color:transparent}
[data-cs-submit][data-state='sending']{cursor:progress}
[data-cs-submit][data-state='sending'] [data-cs-spinner]{display:block}
[data-cs-submit][data-state='sending'] [data-cs-arrow]{display:none}
[data-cs-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:cs-draw 0.6s 0.1s cubic-bezier(0.3,0.7,0.2,1) forwards}
[data-cs-done-icon] path{stroke-dasharray:34;stroke-dashoffset:34;animation:cs-draw 0.4s 0.6s cubic-bezier(0.3,0.7,0.2,1) forwards}
[data-cs-again]{border:0;border-bottom:1px solid currentColor;font:inherit;font-size:15px}
@container (min-width:820px){[data-cs-inner]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);align-items:start}}
@container (min-width:560px){[data-cs-row]{grid-template-columns:1fr 1fr}}
@keyframes cs-spin{to{transform:rotate(360deg)}}
@keyframes cs-draw{to{stroke-dashoffset:0}}
@keyframes cs-in{from{opacity:0;transform:translateY(10px)}}
@media (prefers-reduced-motion:reduce){[data-cs-done],[data-cs-done-icon] circle,[data-cs-done-icon] path{animation:none;stroke-dashoffset:0}[data-cs-label]{transition:none}}
[data-contact-section][data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(circle at 6% 21%,#702646,transparent 46%));}
[data-contact-section] h2 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\`;

/**
 * ContactSection — a contact page section. Heading and your details on one
 * side, a form on the other: labels float out of the way as you type, topic
 * pills, and a button that spins while sending and turns into a drawn tick
 * when it lands. Pass onSubmit to send the message your way; without it the
 * form only pretends, so you can try it. Sizes itself to its own width.
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const EMPTY = { name: '', email: '', message: '' };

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
  decoration = 'default',
  accent = '#FFA9CA',
  className = '',
}) {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [topic, setTopic] = useState(topics[0] ?? '');
  const [status, setStatus] = useState('idle');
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
      data-contact-section=""
      className={\`[container-type:inline-size] bg-[var(--cs-bg)] text-[color:var(--cs-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--cs-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div
        data-cs-inner=""
        className="grid gap-[clamp(40px,6cqi,72px)] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]"
      >
        <div>
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--cs-muted)]"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="max-w-[10em] m-[18px_0_0] [font-size:clamp(2.2rem,5.6cqi,4rem)] font-semibold leading-none tracking-[-0.04em]"
          >
            {title}
          </h2>
          {text && (
            <p className="max-w-[26em] m-[18px_0_0] text-[color:var(--cs-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">
              {text}
            </p>
          )}
          {details.length > 0 && (
            <dl className="m-[clamp(32px,5cqi,56px)_0_0] [border-top:1px_solid_var(--cs-line)]">
              {details.map((d, i) => (
                <div
                  key={i}
                  className="flex flex-wrap items-baseline justify-between gap-[6px_20px] p-[18px_0] [border-bottom:1px_solid_var(--cs-line)]"
                >
                  <dt
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="font-mono [font-size:12px] tracking-[0.12em] uppercase text-[color:var(--cs-muted)]"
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

        <div className="p-[clamp(24px,4cqi,44px)] [border:1px_solid_var(--cs-line)] rounded-[24px] bg-[var(--cs-panel)]">
          {status === 'sent' ? (
            <div
              data-cs-done=""
              className="flex flex-col items-start justify-center min-h-[360px] [animation:cs-in_0.5s_cubic-bezier(0.3,0.7,0.2,1)]"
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
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="m-[24px_0_0] [font-size:clamp(1.75rem,3.6cqi,2.5rem)] font-semibold tracking-[-0.03em]"
              >
                {successTitle}
              </h3>
              <p className="max-w-[24em] m-[12px_0_0] text-[color:var(--cs-muted)] leading-[1.55]">{successText}</p>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                data-cs-again=""
                className="mt-[28px] p-0 bg-transparent text-inherit cursor-pointer"
                onClick={() => setStatus('idle')}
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
                      key={t}
                      data-cs-pill=""
                      className="relative inline-flex items-center h-[38px] p-[0_16px] [border:1px_solid_var(--cs-line)] rounded-full [font-size:14px] cursor-pointer select-none [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                      data-on={t === topic || undefined}
                    >
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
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
                          fontFamily: 'var(--cg-font-body, revert-layer)',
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
                          fontFamily: 'var(--cg-font-body, revert-layer)',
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
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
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
                        className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.3,0.7,0.2,1),color_0.2s]"
                      >
                        Your name
                      </span>
                    </label>
                    <label className="relative block pt-[16px]">
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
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
                        className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.3,0.7,0.2,1),color_0.2s]"
                      >
                        Email
                      </span>
                    </label>
                  </div>
                  <label className="relative block pt-[16px]">
                    <textarea
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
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
                      className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.3,0.7,0.2,1),color_0.2s]"
                    >
                      Your message
                    </span>
                  </label>
                </>
              )}
              <div className="flex flex-wrap items-center gap-[16px]">
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="submit"
                  data-cs-submit=""
                  className="relative inline-flex items-center gap-[10px] h-[52px] p-[0_26px] border-0 rounded-full bg-[var(--cs-fg)] text-[color:var(--cs-bg)] cursor-pointer [transition:background-color_0.2s]"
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
                  <p className="m-0 text-[#d98e6e] [font-size:14px]" role="alert">
                    That didn't send. Please try again.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};