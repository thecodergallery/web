var e=`import { useEffect, useRef, useId, useState } from 'react';
import './ContactSection.css';

/**
 * ContactSection — a contact page section. Heading and your details on one
 * side, a form on the other: labels float out of the way as you type, topic
 * pills, and a button that spins while sending and turns into a drawn tick
 * when it lands. Pass onSubmit to send the message your way; without it the
 * form only pretends, so you can try it. Sizes itself to its own width.
 * Dark or light theme. Zero dependencies.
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
      className={\`contact-section \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--cs-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="contact-section__inner">
        <div className="contact-section__side">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="contact-section__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            className="contact-section__title"
          >
            {title}
          </h2>
          {text && <p className="contact-section__text">{text}</p>}
          {details.length > 0 && (
            <dl data-m="pane" className="contact-section__details">
              {details.map((d, i) => (
                <div key={i} className="contact-section__detail">
                  <dt
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    className="contact-section__detail-label"
                  >
                    {d.label}
                  </dt>
                  <dd className="contact-section__detail-value">
                    {d.href ? (
                      <a className="contact-section__link" href={d.href}>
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

        <div data-m="pane" className="contact-section__panel">
          {status === 'sent' ? (
            <div
              data-m="flap"
              className="contact-section__done"
              ref={doneRef}
              tabIndex={-1}
              style={{ outline: 'none' }}
              role="status"
            >
              <svg className="contact-section__done-icon" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-15" />
              </svg>
              <h3
                style={{
                  fontFamily:
                    'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                }}
                className="contact-section__done-title"
              >
                {successTitle}
              </h3>
              <p className="contact-section__done-text">{successText}</p>
              <button
                data-m="key"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                type="button"
                className="contact-section__again"
                onClick={() => {
                  setStatus('idle');
                  requestAnimationFrame(() => boxRef.current?.querySelector('form input, form textarea')?.focus());
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="contact-section__form" onSubmit={submit}>
              {topics.length > 0 && (
                <fieldset className="contact-section__topics">
                  <legend className="contact-section__legend">What is it about?</legend>
                  {topics.map((t) => (
                    <label data-m="key" key={t} className="contact-section__pill" data-on={t === topic || undefined}>
                      <input
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="contact-section__radio"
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
                  <div className="contact-section__row">
                    <label className="contact-section__field">
                      <input
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="contact-section__input"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder=" "
                        value={values.name}
                        onChange={set('name')}
                      />
                      <span className="contact-section__label">Your name</span>
                    </label>
                    <label className="contact-section__field">
                      <input
                        style={{
                          fontFamily:
                            'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                        }}
                        className="contact-section__input"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        placeholder=" "
                        value={values.email}
                        onChange={set('email')}
                      />
                      <span className="contact-section__label">Email</span>
                    </label>
                  </div>
                  <label className="contact-section__field">
                    <textarea
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      className="contact-section__input"
                      name="message"
                      rows={4}
                      required
                      placeholder=" "
                      value={values.message}
                      onChange={set('message')}
                    />
                    <span className="contact-section__label">Your message</span>
                  </label>
                </>
              )}
              <div className="contact-section__actions">
                <button
                  data-m="main"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="submit"
                  className="contact-section__submit"
                  data-state={status}
                >
                  <span className="contact-section__submit-label">
                    {status === 'sending' ? 'Sending' : submitLabel}
                  </span>
                  <span className="contact-section__spinner" aria-hidden="true" />
                  <span className="contact-section__arrow" aria-hidden="true">
                    →
                  </span>
                </button>
                {status === 'error' && (
                  <p className="contact-section__error" role="alert">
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