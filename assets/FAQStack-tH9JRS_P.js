var e=`import { useId, useState, type CSSProperties } from 'react';
import './FAQStack.css';

export type FAQItem = { question: string, answer: string };

/**
 * FAQStack — a questions section. Heading and a contact line on one side,
 * numbered questions on the other. Each answer slides open smoothly while
 * its plus turns into a minus. One open at a time, or as many as you like.
 * Keyboard and screen reader friendly, sizes itself to its own width.
 * Dark or light theme, flat colours. Zero dependencies.
 */
export interface FAQStackProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Link text under the heading. Empty hides it. */
  contactLabel?: string;
  contactHref?: string;
  /** The questions: { question, answer }. */
  items?: FAQItem[];
  /** Let more than one answer stay open. */
  multiple?: boolean;
  /** Which question starts open (-1 for none). */
  defaultOpen?: number;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  className?: string;
}

export default function FAQStack({
  eyebrow = 'FAQ',
  title = 'Questions, answered.',
  text = 'Everything people usually ask before they sign up. Still curious? We reply within a day.',
  contactLabel = 'Ask us anything',
  contactHref = '#',
  items = [
    { question: 'Is there really a free plan?', answer: 'Yes. The Starter plan is free forever for up to three projects. No card needed to sign up.' },
    { question: 'Can I cancel at any time?', answer: 'Any time, from your settings, in two clicks. You keep access until the end of the period you paid for.' },
    { question: 'Do you offer discounts for students?', answer: 'Students and teachers get Pro at half price. Sign up with your school email and it applies on its own.' },
    { question: 'Where is my data stored?', answer: 'In data centres in the EU and the US. You choose the region when you create a workspace, and you can move it later.' },
    { question: 'Can I bring my own domain?', answer: 'On Pro and above. Point your domain at us and we handle the certificates and renewals for you.' },
  ],
  multiple = false,
  defaultOpen = 0,
  theme = 'light', // 'dark' | 'light'
  accent = '#91DAAC',
  className = '',
}: FAQStackProps) {
  const id = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen >= 0 ? [defaultOpen] : []);
  const toggle = (i: number) =>
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));

  return (
    <section className={\`faq-stack \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="faq-stack__inner">
        <header className="faq-stack__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="faq-stack__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="faq-stack__title">{title}</h2>
          {text && <p className="faq-stack__text">{text}</p>}
          {contactLabel && (
            <a className="faq-stack__contact" href={contactHref}>
              {contactLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>
        <div className="faq-stack__list">
          {items.map((it, i) => {
            const on = open.includes(i);
            return (
              <div key={i} className="faq-stack__item" data-open={on || undefined}>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="faq-stack__q">
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" id={\`\${id}-q\${i}\`} aria-expanded={on} aria-controls={\`\${id}-a\${i}\`} onClick={() => toggle(i)}>
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="faq-stack__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-stack__question">{it.question}</span>
                    <span className="faq-stack__icon" aria-hidden="true">
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                <div className="faq-stack__a" id={\`\${id}-a\${i}\`} role="region" aria-labelledby={\`\${id}-q\${i}\`} inert={!on || undefined}>
                  <div>
                    <p>{it.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};