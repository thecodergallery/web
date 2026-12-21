var e=`import { useId, useState, type CSSProperties } from 'react';
const styles = \`.faq-stack {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--fs-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.faq-stack[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
}
.faq-stack * {
  box-sizing: border-box;
}
.faq-stack :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.faq-stack :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.faq-stack :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.faq-stack__inner,
.faq-stack .fs-desk {
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.faq-stack h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.faq-stack header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.faq-stack__eyebrow,
.faq-stack .fs-imprint,
.faq-stack header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
  margin-bottom: 20px;
}
.faq-stack__eyebrow:before,
.faq-stack .fs-imprint:before,
.faq-stack header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.fs-desk {
  display: grid;
  grid-template-columns: 34% 1fr;
  gap: 6cqw;
}
.fs-desk header svg {
  width: 80%;
  margin-top: 24px;
}
.fs-desk a {
  display: inline-block;
  color: inherit;
  font-weight: 600;
  margin-top: 20px;
  text-underline-offset: 5px;
}
.fs-drawer input {
  cursor: text;
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px 18px;
  margin-bottom: 20px;
  background: var(--soft);
}
.fs-index,
.fs-drawer button {
  display: flex;
  width: 100%;
  align-items: center;
  text-align: left;
  gap: 16px;
}
.fs-index {
  justify-content: space-between;
  font: 12px monospace;
  text-transform: uppercase;
  padding: 10px 0;
  color: var(--muted);
}
.fs-drawer article {
  border-top: 1px solid var(--line);
}
.fs-drawer h3 {
  font-size: clamp(16px, 1.8cqw, 21px);
  font-weight: 560;
  letter-spacing: -0.025em;
}
.fs-drawer h3 button {
  padding: 18px 0;
}
.fs-tab {
  flex: none;
  white-space: nowrap;
  font: 12px monospace;
  color: var(--muted);
}
.fs-mark {
  display: grid;
  place-items: center;
  margin-left: auto;
  border-radius: 50%;
  background: var(--soft);
  flex: 0 0 32px;
  height: 32px;
}
[data-open='true'] .fs-mark,
.fs-drawer button:hover .fs-mark {
  background: var(--a);
  color: #111;
}
.fs-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s;
}
.fs-answer > div {
  overflow: hidden;
  min-height: 0;
}
.fs-answer p {
  padding: 0 32px 24px;
  color: var(--muted);
}
[data-open='true'] .fs-answer {
  grid-template-rows: 1fr;
}
@container (max-width:680px) {
  .fs-desk {
    display: block;
  }
  .fs-drawer {
    margin-top: 24px;
  }
  .fs-desk header svg {
    width: 140px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fs-answer {
    transition: none;
  }
}
\`;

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
  theme = 'light',
  accent = '#a33d32',
  showImage = true,
  showContact = true,
  showIndex = true,
  limit = undefined,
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
    <section
      className={\`faq-stack \${className}\`}
      data-theme={theme}
      style={{ '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{styles}</style>
      <div className="fs-desk relative mx-auto w-full">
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
        <div className="fs-drawer">
          <input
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
                    <span aria-hidden="true" className="fs-mark">
                      {on ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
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