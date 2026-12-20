var e=`import { useId, useState, type CSSProperties } from 'react';\r
import './FAQStack.css';\r
\r
export type FAQItem = { question: string; answer: string };\r
\r
export interface FAQStackProps {\r
  showImage?: boolean;\r
  showContact?: boolean;\r
  showIndex?: boolean;\r
  limit?: number;\r
  /** Section label. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Link text under the heading. Empty hides it. */\r
  contactLabel?: string;\r
  contactHref?: string;\r
  /** The questions: { question, answer }. */\r
  items?: FAQItem[];\r
  /** Let more than one answer stay open. */\r
  multiple?: boolean;\r
  /** Which question starts open (-1 for none). */\r
  defaultOpen?: number;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Section accent. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
// A reference drawer of staggered catalogue slips.\r
export default function FAQStack({\r
  eyebrow = 'The Bindery',\r
  title = 'Ask the bindery.',\r
  text = 'Notes on the repair and care of well-loved books, from our workshop in Bath.',\r
  contactLabel = 'Write to the workshop',\r
  contactHref = '#',\r
  items = [\r
    {\r
      question: 'Can you save the original spine?',\r
      answer:\r
        'Usually, yes. We lift the old spine, sew the loose sections back in and fit a new linen hinge. The original title and tooling go back on top, down to the last fleck of gold.',\r
    },\r
    {\r
      question: 'What should I send for an estimate?',\r
      answer:\r
        'Send three photographs in daylight. Show us the cover, the open book and the damaged area beside a ruler. We’ll reply within two working days.',\r
    },\r
    {\r
      question: 'How do I choose a bookcloth?',\r
      answer:\r
        'We post a strip of six swatches with your estimate. Hold each against the endpapers in daylight to find a match.',\r
    },\r
    {\r
      question: 'Will you keep the handwritten notes?',\r
      answer:\r
        'Always. We record inscriptions, pressed flowers and loose notes on arrival. Anything we can’t safely reattach goes into an acid-free envelope.',\r
    },\r
    {\r
      question: 'How long does a repair take?',\r
      answer:\r
        'Allow four to six weeks for a reback. A full leather binding takes around twelve weeks, including time in the press.',\r
    },\r
    {\r
      question: 'How should I pack my book?',\r
      answer:\r
        'Wrap the closed book in clean paper. Place it flat in a rigid box with 5 cm of padding on every side and send it by tracked post.',\r
    },\r
  ],\r
  multiple = false,\r
  defaultOpen = 0,\r
  theme = 'light',\r
  accent = '#a33d32',\r
  showImage = true,\r
  showContact = true,\r
  showIndex = true,\r
  limit = undefined,\r
  className = '',\r
}: FAQStackProps) {\r
  if (limit !== undefined) items = items.slice(0, Math.max(1, limit));\r
  const id = useId();\r
  const [open, setOpen] = useState<number[]>(defaultOpen >= 0 && defaultOpen < items.length ? [defaultOpen] : []);\r
  return (\r
    <section\r
      className={\`faq-stack \${className}\`}\r
      data-theme={theme}\r
      style={{ '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <div className="fs-desk">\r
        <header>\r
          {eyebrow && <div className="fs-imprint">{eyebrow}</div>}\r
          <h2>{title}</h2>\r
          {showImage && (<figure>\r
            <img alt="" src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=750&q=85" />\r
            <span aria-hidden="true">\r
              REFERENCE\r
              <br />✳<br />\r
              DESK\r
            </span>\r
          </figure>)}\r
          {text && <p>{text}</p>}\r
          {showContact && contactLabel && <a href={contactHref}>{contactLabel} ↗</a>}\r
        </header>\r
        <div className="fs-drawer">\r
          {showIndex && (<div className="fs-index" aria-hidden="true">\r
            Subject index <span>1 — {String(items.length).padStart(2, '0')}</span>\r
          </div>)}\r
          {items.map((item, i) => {\r
            const on = open.includes(i);\r
            return (\r
              <article key={i} data-open={on} style={{ '--tab': i % 4 } as CSSProperties}>\r
                <h3>\r
                  <button\r
                    type="button"\r
                    id={id + 'q' + i}\r
                    aria-expanded={on}\r
                    aria-controls={id + 'a' + i}\r
                    onClick={() =>\r
                      setOpen((old) => (on ? old.filter((n) => n !== i) : multiple ? [...old, i] : [i]))\r
                    }\r
                  >\r
                    <span className="fs-tab">№ {String(i + 1).padStart(2, '0')}</span>\r
                    {item.question}\r
                    <span aria-hidden="true" className="fs-mark">\r
                      {on ? '−' : '+'}\r
                    </span>\r
                  </button>\r
                </h3>\r
                <div\r
                  className="fs-answer"\r
                  role="region"\r
                  inert={!on || undefined}\r
                  aria-labelledby={id + 'q' + i}\r
                  id={id + 'a' + i}\r
                >\r
                  <div>\r
                    <p>{item.answer}</p>\r
                  </div>\r
                </div>\r
              </article>\r
            );\r
          })}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};