var e=`import { useId, useState, type CSSProperties, type FormEvent } from 'react';\r
import './ContactSection.css';\r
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
 * Dark or light theme. Zero dependencies.\r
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
    <section className={\`contact-section \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--cs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="contact-section__inner">\r
        <div className="contact-section__side">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="contact-section__eyebrow">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="contact-section__title">{title}</h2>\r
          {text && <p className="contact-section__text">{text}</p>}\r
          {details.length > 0 && (\r
            <dl className="contact-section__details">\r
              {details.map((d, i) => (\r
                <div key={i} className="contact-section__detail">\r
                  <dt style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="contact-section__detail-label">{d.label}</dt>\r
                  <dd className="contact-section__detail-value">\r
                    {d.href ? (\r
                      <a className="contact-section__link" href={d.href}>\r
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
        <div className="contact-section__panel">\r
          {status === 'sent' ? (\r
            <div className="contact-section__done" role="status">\r
              <svg className="contact-section__done-icon" viewBox="0 0 52 52" aria-hidden="true">\r
                <circle cx="26" cy="26" r="24" />\r
                <path d="M15 27l7 7 15-15" />\r
              </svg>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="contact-section__done-title">{successTitle}</h3>\r
              <p className="contact-section__done-text">{successText}</p>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="contact-section__again" onClick={() => setStatus('idle')}>\r
                Send another\r
              </button>\r
            </div>\r
          ) : (\r
            <form className="contact-section__form" onSubmit={submit}>\r
              {topics.length > 0 && (\r
                <fieldset className="contact-section__topics">\r
                  <legend className="contact-section__legend">What is it about?</legend>\r
                  {topics.map((t) => (\r
                    <label key={t} className="contact-section__pill" data-on={t === topic || undefined}>\r
                      <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="contact-section__radio" type="radio" name={\`\${id}-topic\`} value={t} checked={t === topic} onChange={() => setTopic(t)} />\r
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
              <div className="contact-section__row">\r
                <label className="contact-section__field">\r
                  <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="contact-section__input" name="name" autoComplete="name" required placeholder=" " value={values.name} onChange={set('name')} />\r
                  <span className="contact-section__label">Your name</span>\r
                </label>\r
                <label className="contact-section__field">\r
                  <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    className="contact-section__input"\r
                    type="email"\r
                    name="email"\r
                    autoComplete="email"\r
                    required\r
                    placeholder=" "\r
                    value={values.email}\r
                    onChange={set('email')}\r
                  />\r
                  <span className="contact-section__label">Email</span>\r
                </label>\r
              </div>\r
              <label className="contact-section__field">\r
                <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="contact-section__input" name="message" rows={4} required placeholder=" " value={values.message} onChange={set('message')} />\r
                <span className="contact-section__label">Your message</span>\r
              </label>\r
              </>}\r
              <div className="contact-section__actions">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="submit" className="contact-section__submit" data-state={status}>\r
                  <span className="contact-section__submit-label">{status === 'sending' ? 'Sending' : submitLabel}</span>\r
                  <span className="contact-section__spinner" aria-hidden="true" />\r
                  <span className="contact-section__arrow" aria-hidden="true">\r
                    →\r
                  </span>\r
                </button>\r
                {status === 'error' && (\r
                  <p className="contact-section__error" role="alert">\r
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