var e=`import { useId, useState, type CSSProperties } from 'react';
import './FAQStack.css';

export type FAQItem = { question: string; answer: string };

export interface FAQStackProps {
  showImage?: boolean;
  showContact?: boolean;
  showIndex?: boolean;
  limit?: number;
  /** Section label. */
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
  /** Section accent. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// A reference drawer of staggered catalogue slips.
export default function FAQStack({
  eyebrow = 'The Bindery',
  title = 'Ask the bindery.',
  text = 'Notes on the repair and care of well-loved books, from our workshop in Bath.',
  contactLabel = 'Write to the workshop',
  contactHref = '#',
  items = [
    {
      question: 'Can you save the original spine?',
      answer:
        'Usually, yes. We lift the old spine, sew the loose sections back in and fit a new linen hinge. The original title and tooling go back on top, down to the last fleck of gold.',
    },
    {
      question: 'What should I send for an estimate?',
      answer:
        'Send three photographs in daylight. Show us the cover, the open book and the damaged area beside a ruler. We’ll reply within two working days.',
    },
    {
      question: 'How do I choose a bookcloth?',
      answer:
        'We post a strip of six swatches with your estimate. Hold each against the endpapers in daylight to find a match.',
    },
    {
      question: 'Will you keep the handwritten notes?',
      answer:
        'Always. We record inscriptions, pressed flowers and loose notes on arrival. Anything we can’t safely reattach goes into an acid-free envelope.',
    },
    {
      question: 'How long does a repair take?',
      answer:
        'Allow four to six weeks for a reback. A full leather binding takes around twelve weeks, including time in the press.',
    },
    {
      question: 'How should I pack my book?',
      answer:
        'Wrap the closed book in clean paper. Place it flat in a rigid box with 5 cm of padding on every side and send it by tracked post.',
    },
  ],
  multiple = false,
  defaultOpen = 0,
  theme = 'dark',
  accent = '#FF5A1F',
  showImage = true,
  showContact = true,
  showIndex = true,
  limit = undefined,
  id: anchor,
  className = '',
}: FAQStackProps) {
  if (limit !== undefined) items = items.slice(0, Math.max(1, limit));
  const id = useId();
  const [query, setQuery] = useState('');
  const matches = items.map((item) =>
    (item.question + ' ' + (typeof item.answer === 'string' ? item.answer : ''))
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const [open, setOpen] = useState<number[]>(
    defaultOpen >= 0 && defaultOpen < items.length ? [defaultOpen] : [],
  );
  return (
    <section id={anchor} data-mech="faq-stack"
      className={\`faq-stack \${className}\`}
      data-theme={theme}
      style={{ '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <div className="fs-desk">
        <header>
          {eyebrow && <div className="fs-imprint">{eyebrow}</div>}
          <h2>{title}</h2>
          {showImage && (
            <figure aria-hidden="true">
              <svg viewBox="0 0 260 140">
                {Array.from({ length: 7 }, (_, i) => (
                  <g key={i} transform={'rotate(' + (i * 10 - 30) + ' 130 132)'}>
                    <rect
                      x="92"
                      y="12"
                      width="76"
                      height="116"
                      rx="3"
                      fill={i === 6 ? 'var(--a)' : 'var(--ink)'}
                      stroke="var(--paper)"
                      strokeWidth="2"
                    />
                    <path stroke="var(--paper)" d="M102 12V128" />
                  </g>
                ))}
                <text x="167" y="82" fill="#111" fontSize="50" fontWeight="700" transform="rotate(30 167 82)">
                  ?
                </text>
              </svg>
            </figure>
          )}
          {text && <p>{text}</p>}
          {showContact && contactLabel && <a href={contactHref}>{contactLabel} ↗</a>}
        </header>
        <div data-m="pane" className="fs-drawer">
          <input data-m="well"
            type="search"
            placeholder="Search questions"
            aria-label="Search questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {!matches.some(Boolean) && <p role="status">No results. Try another word.</p>}
          {showIndex && (
            <div className="fs-index" aria-hidden="true">
              Questions <span>{String(matches.filter(Boolean).length).padStart(2, '0')}</span>
            </div>
          )}
          {items.map((item, i) => {
            if (!matches[i]) return null;
            const on = open.includes(i);
            return (
              <article key={i} data-open={on} style={{ '--tab': i % 4 } as CSSProperties}>
                <h3>
                  <button
                    type="button"
                    id={id + 'q' + i}
                    aria-expanded={on}
                    aria-controls={id + 'a' + i}
                    onClick={() =>
                      setOpen((old) => (on ? old.filter((n) => n !== i) : multiple ? [...old, i] : [i]))
                    }
                  >
                    <span className="fs-tab">{String(i + 1).padStart(2, '0')}</span>
                    {item.question}
                    <span data-m="cap" aria-hidden="true" className="fs-mark">
                      {on ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div data-m="hatchx"
                  className="fs-answer"
                  role="region"
                  inert={!on || undefined}
                  aria-labelledby={id + 'q' + i}
                  id={id + 'a' + i}
                >
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};