var e=`import { useId, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
const STYLES = \`[data-contact-section]{--cs-bg:var(--cg-bg, #24142c);--cs-fg:var(--cg-fg, #fff2fb);--cs-muted:var(--cg-muted, rgba(236,232,223,0.62));--cs-line:var(--cg-border, rgba(236,232,223,0.16));--cs-panel:var(--cg-card, #1c1c19)}\r
[data-contact-section][data-theme='light']{--cs-bg:var(--cg-bg, #f4f1ea);--cs-fg:var(--cg-fg, #121210);--cs-muted:var(--cg-muted, rgba(18,18,16,0.62));--cs-line:var(--cg-border, rgba(18,18,16,0.14));--cs-panel:var(--cg-card, #ffffff)}\r
[data-cs-link] span{transition:transform 0.25s}\r
[data-cs-link]:hover{color:var(--cs-accent)}\r
[data-cs-link]:hover span{transform:translate(2px,-2px)}\r
[data-cs-pill]:hover{border-color:var(--cs-fg)}\r
[data-cs-pill][data-on]{border-color:var(--cs-accent);background:var(--cs-accent);color:var(--cg-ink, #121210)}\r
[data-cs-pill]:has(:focus-visible){outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:3px}\r
[data-cs-input]{border:0;border-bottom:1px solid var(--cs-line);font:inherit;font-size:16px}\r
[data-cs-input]:focus{outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:2px;border-bottom-color:var(--cg-focus,var(--cs-fg));box-shadow:0 1px 0 var(--cg-focus,var(--cs-fg))}\r
[data-cs-input]:focus + [data-cs-label],[data-cs-input]:not(:placeholder-shown) + [data-cs-label]{transform:translateY(-24px) scale(0.8)}\r
[data-cs-input]:focus + [data-cs-label]{color:var(--cs-accent)}\r
[data-cs-submit]{font:inherit;font-size:15px;font-weight:500}\r
[data-cs-submit]:hover{background:var(--cs-accent);color:var(--cg-ink, #121210)}\r
[data-cs-submit]:focus-visible{outline:2px solid var(--cg-focus,var(--cs-fg));outline-offset:3px}\r
[data-cs-submit]:hover [data-cs-arrow]{transform:translateX(3px)}\r
[data-cs-spinner]{border:2px solid currentColor;border-right-color:transparent}\r
[data-cs-submit][data-state='sending']{cursor:progress}\r
[data-cs-submit][data-state='sending'] [data-cs-spinner]{display:block}\r
[data-cs-submit][data-state='sending'] [data-cs-arrow]{display:none}\r
[data-cs-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:cs-draw 0.6s 0.1s cubic-bezier(0.3,0.7,0.2,1) forwards}\r
[data-cs-done-icon] path{stroke-dasharray:34;stroke-dashoffset:34;animation:cs-draw 0.4s 0.6s cubic-bezier(0.3,0.7,0.2,1) forwards}\r
[data-cs-again]{border:0;border-bottom:1px solid currentColor;font:inherit;font-size:15px}\r
@container (min-width:820px){[data-cs-inner]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);align-items:start}}\r
@container (min-width:560px){[data-cs-row]{grid-template-columns:1fr 1fr}}\r
@keyframes cs-spin{to{transform:rotate(360deg)}}\r
@keyframes cs-draw{to{stroke-dashoffset:0}}\r
@keyframes cs-in{from{opacity:0;transform:translateY(10px)}}\r
@media (prefers-reduced-motion:reduce){[data-cs-done],[data-cs-done-icon] circle,[data-cs-done-icon] path{animation:none;stroke-dashoffset:0}[data-cs-label]{transition:none}}\r
[data-contact-section][data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(circle at 6% 21%,#702646,transparent 46%));}\r
[data-contact-section] h2 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\`;\r
\r
export interface ContactDetail {\r
  label: string;\r
  value: string;\r
  /** Makes the value a link, like mailto: or tel:. */\r
  href?: string;\r
}\r
\r
export interface ContactValues {\r
  name: string;\r
  email: string;\r
  topic: string;\r
  message: string;\r
}\r
\r
/**\r
 * ContactSection — a contact page section. Heading and your details on one\r
 * side, a form on the other: labels float out of the way as you type, topic\r
 * pills, and a button that spins while sending and turns into a drawn tick\r
 * when it lands. Pass onSubmit to send the message your way; without it the\r
 * form only pretends, so you can try it. Sizes itself to its own width.\r
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface ContactSectionProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Rows under the heading: { label, value, href? }. */\r
  details?: ContactDetail[];\r
  /** Pills to pick what the message is about. Empty hides them. */\r
  fields?: { name: string; type?: string; label: string; required?: boolean }[];\r
  topics?: string[];\r
  submitLabel?: string;\r
  successTitle?: string;\r
  successText?: string;\r
  /** Called with { name, email, topic, message }. Throw to show an error. */\r
  onSubmit?: (values: ContactValues & Record<string, string>) => void | Promise<void>;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for focus, pills and the button. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const EMPTY = { name: '', email: '', message: '' };\r
\r
export default function ContactSection({\r
  eyebrow = 'Contact',\r
  title = "Let's build something good.",\r
  text = 'Tell us a little about what you have in mind. A real person reads every message and replies within one working day.',\r
  details = [\r
    { label: 'Email', value: 'hello@northwind.studio', href: 'mailto:hello@northwind.studio' },\r
    { label: 'Phone', value: '+1 (604) 555 0142', href: 'tel:+16045550142' },\r
    { label: 'Studio', value: '210 Water Street, Vancouver' },\r
  ],\r
  fields = undefined,\r
  topics = ['New project', 'Partnership', 'Press', 'Something else'],\r
  submitLabel = 'Send message',\r
  successTitle = 'Message sent.',\r
  successText = "Thanks for writing. We'll get back to you within one working day.",\r
  onSubmit,\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#FFA9CA',\r
  className = '',\r
}: ContactSectionProps) {\r
  const id = useId();\r
  const [values, setValues] = useState(EMPTY);\r
  const [topic, setTopic] = useState(topics[0] ?? '');\r
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');\r
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));\r
\r
  const submit = async (e: FormEvent) => {\r
    e.preventDefault();\r
    if (status === 'sending') return;\r
    setStatus('sending');\r
    try {\r
      if (onSubmit) {\r
        if (fields) {\r
          const data = new FormData(e.currentTarget as HTMLFormElement);\r
          const custom = Object.fromEntries(fields.map(field => [field.name, String(data.get(field.name) ?? '')]));\r
          await onSubmit({ ...EMPTY, topic, ...custom });\r
        } else await onSubmit({ ...values, topic });\r
      } else await new Promise((r) => setTimeout(r, 1100));\r
      setStatus('sent');\r
      setValues(EMPTY);\r
    } catch {\r
      setStatus('error');\r
    }\r
  };\r
\r
  return (\r
    <section\r
      data-contact-section=""\r
      className={\`[container-type:inline-size] bg-[var(--cs-bg)] text-[color:var(--cs-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--cs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div data-cs-inner="" className="grid gap-[clamp(40px,6cqi,72px)] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <div>\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--cs-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[10em] m-[18px_0_0] [font-size:clamp(2.2rem,5.6cqi,4rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
          {text && <p className="max-w-[26em] m-[18px_0_0] text-[color:var(--cs-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
          {details.length > 0 && (\r
            <dl className="m-[clamp(32px,5cqi,56px)_0_0] [border-top:1px_solid_var(--cs-line)]">\r
              {details.map((d, i) => (\r
                <div key={i} className="flex flex-wrap items-baseline justify-between gap-[6px_20px] p-[18px_0] [border-bottom:1px_solid_var(--cs-line)]">\r
                  <dt style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.12em] uppercase text-[color:var(--cs-muted)]">{d.label}</dt>\r
                  <dd className="m-0 [font-size:16px]">\r
                    {d.href ? (\r
                      <a data-cs-link="" className="inline-flex gap-[8px] text-inherit no-underline [transition:color_0.2s]" href={d.href}>\r
                        {d.value}\r
                        <span aria-hidden="true">↗</span>\r
                      </a>\r
                    ) : (\r
                      d.value\r
                    )}\r
                  </dd>\r
                </div>\r
              ))}\r
            </dl>\r
          )}\r
        </div>\r
\r
        <div className="p-[clamp(24px,4cqi,44px)] [border:1px_solid_var(--cs-line)] rounded-[24px] bg-[var(--cs-panel)]">\r
          {status === 'sent' ? (\r
            <div\r
              data-cs-done=""\r
              className="flex flex-col items-start justify-center min-h-[360px] [animation:cs-in_0.5s_cubic-bezier(0.3,0.7,0.2,1)]"\r
              role="status"\r
            >\r
              <svg\r
                data-cs-done-icon=""\r
                className="w-[60px] h-[60px] fill-none [stroke:var(--cs-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"\r
                viewBox="0 0 52 52"\r
                aria-hidden="true"\r
              >\r
                <circle cx="26" cy="26" r="24" />\r
                <path d="M15 27l7 7 15-15" />\r
              </svg>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[24px_0_0] [font-size:clamp(1.75rem,3.6cqi,2.5rem)] font-semibold tracking-[-0.03em]">{successTitle}</h3>\r
              <p className="max-w-[24em] m-[12px_0_0] text-[color:var(--cs-muted)] leading-[1.55]">{successText}</p>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" data-cs-again="" className="mt-[28px] p-0 bg-transparent text-inherit cursor-pointer" onClick={() => setStatus('idle')}>\r
                Send another\r
              </button>\r
            </div>\r
          ) : (\r
            <form className="grid gap-[26px]" onSubmit={submit}>\r
              {topics.length > 0 && (\r
                <fieldset className="flex flex-wrap gap-[8px] min-w-[0] m-0 p-0 border-0">\r
                  <legend className="w-full mb-[12px] p-0 text-[color:var(--cs-muted)] [font-size:14px]">What is it about?</legend>\r
                  {topics.map((t) => (\r
                    <label\r
                      key={t}\r
                      data-cs-pill=""\r
                      className="relative inline-flex items-center h-[38px] p-[0_16px] [border:1px_solid_var(--cs-line)] rounded-full [font-size:14px] cursor-pointer select-none [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"\r
                      data-on={t === topic || undefined}\r
                    >\r
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        className="absolute w-[1px] h-[1px] opacity-[0] pointer-events-none"\r
                        type="radio"\r
                        name={\`\${id}-topic\`}\r
                        value={t}\r
                        checked={t === topic}\r
                        onChange={() => setTopic(t)}\r
                      />\r
                      {t}\r
                    </label>\r
                  ))}\r
                </fieldset>\r
              )}\r
              {fields ? fields.map(field => (\r
                <label key={field.name} style={{display:'grid',gap:8}}>\r
                  <span>{field.label}</span>\r
                  {field.type === 'textarea' ? (\r
                    <textarea name={field.name} required={field.required} rows={4}\r
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',font:'inherit',color:'inherit',background:'transparent',border:'1px solid var(--cs-line)',padding:12}} />\r
                  ) : (\r
                    <input name={field.name} type={field.type || 'text'} required={field.required}\r
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',font:'inherit',color:'inherit',background:'transparent',border:'1px solid var(--cs-line)',padding:12}} />\r
                  )}\r
                </label>\r
              )) : <>\r
              <div data-cs-row="" className="grid gap-[26px]">\r
                <label className="relative block pt-[16px]">\r
                  <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-cs-input=""\r
                    className="block w-full p-[10px_0_12px] rounded-[0] bg-transparent text-inherit [outline:2px_solid_transparent] resize-y [transition:border-color_0.2s]"\r
                    name="name"\r
                    autoComplete="name"\r
                    required\r
                    placeholder=" "\r
                    value={values.name}\r
                    onChange={set('name')}\r
                  />\r
                  <span\r
                    data-cs-label=""\r
                    className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.3,0.7,0.2,1),color_0.2s]"\r
                  >\r
                    Your name\r
                  </span>\r
                </label>\r
                <label className="relative block pt-[16px]">\r
                  <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-cs-input=""\r
                    className="block w-full p-[10px_0_12px] rounded-[0] bg-transparent text-inherit [outline:2px_solid_transparent] resize-y [transition:border-color_0.2s]"\r
                    type="email"\r
                    name="email"\r
                    autoComplete="email"\r
                    required\r
                    placeholder=" "\r
                    value={values.email}\r
                    onChange={set('email')}\r
                  />\r
                  <span\r
                    data-cs-label=""\r
                    className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.3,0.7,0.2,1),color_0.2s]"\r
                  >\r
                    Email\r
                  </span>\r
                </label>\r
              </div>\r
              <label className="relative block pt-[16px]">\r
                <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-cs-input=""\r
                  className="block w-full p-[10px_0_12px] rounded-[0] bg-transparent text-inherit [outline:2px_solid_transparent] resize-y [transition:border-color_0.2s]"\r
                  name="message"\r
                  rows={4}\r
                  required\r
                  placeholder=" "\r
                  value={values.message}\r
                  onChange={set('message')}\r
                />\r
                <span\r
                  data-cs-label=""\r
                  className="absolute left-[0] top-[26px] text-[color:var(--cs-muted)] [font-size:16px] pointer-events-none origin-top-left [transition:transform_0.25s_cubic-bezier(0.3,0.7,0.2,1),color_0.2s]"\r
                >\r
                  Your message\r
                </span>\r
              </label>\r
              </>}\r
              <div className="flex flex-wrap items-center gap-[16px]">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="submit"\r
                  data-cs-submit=""\r
                  className="relative inline-flex items-center gap-[10px] h-[52px] p-[0_26px] border-0 rounded-full bg-[var(--cs-fg)] text-[color:var(--cs-bg)] cursor-pointer [transition:background-color_0.2s]"\r
                  data-state={status}\r
                >\r
                  <span>{status === 'sending' ? 'Sending' : submitLabel}</span>\r
                  <span data-cs-spinner="" className="hidden w-[16px] h-[16px] rounded-full [animation:cs-spin_0.7s_linear_infinite]" aria-hidden="true" />\r
                  <span data-cs-arrow="" className="[transition:transform_0.25s]" aria-hidden="true">\r
                    →\r
                  </span>\r
                </button>\r
                {status === 'error' && (\r
                  <p className="m-0 text-[#d98e6e] [font-size:14px]" role="alert">\r
                    That didn't send. Please try again.\r
                  </p>\r
                )}\r
              </div>\r
            </form>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};