import { useId, useState, type CSSProperties, type FormEvent } from 'react';
import './ContactSection.css';

export interface ContactDetail {
  label: string;
  value: string;
  /** Makes the value a link, like mailto: or tel:. */
  href?: string;
}

export interface ContactValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

/**
 * ContactSection — a contact page section. Heading and your details on one
 * side, a form on the other: labels float out of the way as you type, topic
 * pills, and a button that spins while sending and turns into a drawn tick
 * when it lands. Pass onSubmit to send the message your way; without it the
 * form only pretends, so you can try it. Sizes itself to its own width.
 * Dark or light theme, flat colours. Zero dependencies.
 */
export interface ContactSectionProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Rows under the heading: { label, value, href? }. */
  details?: ContactDetail[];
  /** Pills to pick what the message is about. Empty hides them. */
  topics?: string[];
  submitLabel?: string;
  successTitle?: string;
  successText?: string;
  /** Called with { name, email, topic, message }. Throw to show an error. */
  onSubmit?: (values: ContactValues) => void | Promise<void>;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for focus, pills and the button. */
  accent?: string;
  className?: string;
}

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
  topics = ['New project', 'Partnership', 'Press', 'Something else'],
  submitLabel = 'Send message',
  successTitle = 'Message sent.',
  successText = "Thanks for writing. We'll get back to you within one working day.",
  onSubmit,
  theme = 'dark', // 'dark' | 'light'
  accent = '#B3C7A6',
  className = '',
}: ContactSectionProps) {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [topic, setTopic] = useState(topics[0] ?? '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      if (onSubmit) await onSubmit({ ...values, topic });
      else await new Promise((r) => setTimeout(r, 1100));
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className={`contact-section ${className}`} data-theme={theme} style={{ '--cs-accent': accent } as CSSProperties}>
      <div className="contact-section__inner">
        <div className="contact-section__side">
          {eyebrow && <span className="contact-section__eyebrow">{eyebrow}</span>}
          <h2 className="contact-section__title">{title}</h2>
          {text && <p className="contact-section__text">{text}</p>}
          {details.length > 0 && (
            <dl className="contact-section__details">
              {details.map((d, i) => (
                <div key={i} className="contact-section__detail">
                  <dt className="contact-section__detail-label">{d.label}</dt>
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

        <div className="contact-section__panel">
          {status === 'sent' ? (
            <div className="contact-section__done" role="status">
              <svg className="contact-section__done-icon" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-15" />
              </svg>
              <h3 className="contact-section__done-title">{successTitle}</h3>
              <p className="contact-section__done-text">{successText}</p>
              <button type="button" className="contact-section__again" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <form className="contact-section__form" onSubmit={submit}>
              {topics.length > 0 && (
                <fieldset className="contact-section__topics">
                  <legend className="contact-section__legend">What is it about?</legend>
                  {topics.map((t) => (
                    <label key={t} className="contact-section__pill" data-on={t === topic || undefined}>
                      <input className="contact-section__radio" type="radio" name={`${id}-topic`} value={t} checked={t === topic} onChange={() => setTopic(t)} />
                      {t}
                    </label>
                  ))}
                </fieldset>
              )}
              <div className="contact-section__row">
                <label className="contact-section__field">
                  <input className="contact-section__input" name="name" autoComplete="name" required placeholder=" " value={values.name} onChange={set('name')} />
                  <span className="contact-section__label">Your name</span>
                </label>
                <label className="contact-section__field">
                  <input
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
                <textarea className="contact-section__input" name="message" rows={4} required placeholder=" " value={values.message} onChange={set('message')} />
                <span className="contact-section__label">Your message</span>
              </label>
              <div className="contact-section__actions">
                <button type="submit" className="contact-section__submit" data-state={status}>
                  <span className="contact-section__submit-label">{status === 'sending' ? 'Sending' : submitLabel}</span>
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
