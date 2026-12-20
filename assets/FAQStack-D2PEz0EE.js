var e=`import { useId, useState, type CSSProperties } from 'react';

// Scoped theme, container queries and motion.
const styles = \`/* FAQ Stack: flat black and white, one accent used sparingly. */
.faq-stack-tw {
  --desk: var(--cg-bg, #ffffff);
  --sheet: var(--cg-bg, #ffffff);
  --ink: var(--cg-fg, #0a0a0a);
  --muted: var(--cg-muted, #525252);
  --line: var(--cg-border, #e5e5e5);
  --stamp: var(--cg-accent-text, color-mix(in oklab, var(--fs-accent) 78%, var(--ink)));
  --display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  container-type: inline-size;
  background: var(--desk);
  color: var(--ink);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  &[data-theme='dark'] {
    --desk: var(--cg-bg, #0a0a0a);
    --sheet: var(--cg-bg, #0a0a0a);
    --ink: var(--cg-fg, #f5f5f5);
    --muted: var(--cg-muted, #a3a3a3);
    --line: var(--cg-border, #262626);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, figure) {
    margin: 0;
  }
  & :focus-visible {
    outline: 2px solid var(--cg-focus, var(--ink));
    outline-offset: 2px;
  }
  & .fs-desk {
    display: grid;
    grid-template-columns: 36% 57%;
    justify-content: space-between;
    padding: 4.5cqi 6cqi;
    font-size: clamp(15px, 1.22cqi, 21px);
    overflow-wrap: anywhere;
  }
  & .fs-imprint {
    display: flex;
    gap: 10px;
    align-items: center;
    color: var(--muted);
    font-size: 14px;
    font-weight: 500;
  }
  & .fs-imprint:before {
    content: '';
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    background: var(--fs-accent);
  }
  & h2 {
    font: 600 6.6cqi/1.02 var(--display);
    letter-spacing: -0.04em;
    margin: 0.35em 0;
  }
  & figure {
    position: relative;
    width: 100%;
    padding: 0;
    margin: 2em 0;
  }
  & img {
    display: block;
    width: 100%;
    aspect-ratio: 1.95;
    object-fit: cover;
    border-radius: 10px;
    filter: grayscale(1);
  }
  & figure span {
    display: none;
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--desk);
    color: var(--ink);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
  }
  & header p {
    line-height: 1.5;
    max-width: 34ch;
    color: var(--muted);
  }
  & a {
    color: var(--ink);
    display: inline-block;
    margin-top: 1.4em;
    font-weight: 500;
    text-decoration-color: var(--fs-accent);
    text-underline-offset: 0.3em;
  }
  & .fs-index {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
    padding-bottom: 0.75em;
    margin-bottom: 2.8em;
    color: var(--muted);
    font-size: 14px;
  }
  & article {
    position: relative;
    background: var(--sheet);
    padding: 0 0 0.6em;
    border-top: 1px solid var(--line);
    transition: box-shadow 0.3s;
  }
  & article[data-open='true'] {
    box-shadow: inset 2px 0 0 var(--fs-accent);
    padding-left: 1.2em;
  }
  & article:last-child {
    border-bottom: 1px solid var(--line);
  }
  & .fs-tab {
    position: absolute;
    left: calc(4% + 23% * var(--tab));
    top: -1.58em;
    display: none;
  }
  & button {
    background: none;
    border: 0;
    cursor: pointer;
    color: inherit;
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    text-align: left;
    gap: 0.55em;
    padding: 0.83em 0;
    font: 600 clamp(18px, 1.6cqi, 26px)/1.3 var(--display);
    letter-spacing: -0.015em;
    padding: 1em 0;
  }
  & .fs-mark {
    color: var(--muted);
    font-weight: 400;
  }
  & .fs-answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.42s ease;
  }
  & .fs-answer > div {
    overflow: hidden;
  }
  & [data-open='true'] .fs-mark {
    color: var(--stamp);
  }
  & [data-open='true'] .fs-answer {
    grid-template-rows: 1fr;
  }
  & .fs-answer p {
    max-width: 62ch;
    color: var(--muted);
    line-height: 1.65;
    padding-bottom: 1.1em;
  }
  @container (max-width:800px) {
    & .fs-desk {
      display: block;
      padding: 8cqi 6cqi;
    }
    & h2 {
      font-size: 11cqi;
      margin: 0.65em 0 0.35em;
    }
    & figure {
      width: 100%;
      margin: 1.5em 0;
    }
    & img {
      aspect-ratio: 1;
    }
    & .fs-drawer {
      clear: both;
      margin-top: 3em;
    }
    & article[data-open='true'] {
      padding-left: 0.9em;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & article,
    & .fs-answer {
      transition: none;
    }
  }
}\`;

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
  accent = '#2563EB',
  showImage = true,
  showContact = true,
  showIndex = true,
  limit = undefined,
  className = '',
}: FAQStackProps) {
  if (limit !== undefined) items = items.slice(0, Math.max(1, limit));
  const id = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen >= 0 && defaultOpen < items.length ? [defaultOpen] : []);
  return (
    <section
      className={\`faq-stack-tw [container-type:inline-size] leading-[normal] \${className}\`}
      data-theme={theme}
      style={{ '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{styles}</style>
      <div className="fs-desk grid [grid-template-columns:36%_57%] justify-between [padding:4.5cqi_6cqi] [font-size:clamp(15px,_1.22cqi,_21px)] [overflow-wrap:anywhere]">
        <header>
          {eyebrow && <div className="fs-imprint flex [gap:1em] items-center font-bold">{eyebrow}</div>}
          <h2>{title}</h2>
          {showImage && (<figure className="relative [width:84%] [padding:0.55em]">
            <img
              className="block w-full [aspect-ratio:1.95] object-cover"
              alt=""
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=750&q=85"
            />
            <span aria-hidden="true">
              REFERENCE
              <br />✳<br />
              DESK
            </span>
          </figure>)}
          {text && <p>{text}</p>}
          {showContact && contactLabel && (
            <a
              className="[text-decoration:underline] [color:var(--stamp,_var(--fs-accent))] inline-block [margin-top:1.4em] font-bold [text-underline-offset:0.3em]"
              href={contactHref}
            >
              {contactLabel} ↗
            </a>
          )}
        </header>
        <div className="fs-drawer">
          <div
            style={{display:showIndex?undefined:"none"}} className="fs-index flex justify-between [padding-bottom:0.5em] [margin-bottom:2.8em]"
            aria-hidden="true"
          >
            Subject index <span>1 — {String(items.length).padStart(2, '0')}</span>
          </div>
          {items.map((item, i) => {
            const on = open.includes(i);
            return (
              <article
                className="relative [padding:0_2em_1.2em]"
                key={i}
                data-open={on}
                style={{ '--tab': i % 4 } as CSSProperties}
              >
                <h3>
                  <button
                    className="cursor-pointer text-inherit flex w-full justify-between items-center text-left [gap:0.55em] [padding:0.83em_0]"
                    type="button"
                    id={id + 'q' + i}
                    aria-expanded={on}
                    aria-controls={id + 'a' + i}
                    onClick={() => setOpen((old) => (on ? old.filter((n) => n !== i) : multiple ? [...old, i] : [i]))}
                  >
                    <span className="fs-tab absolute [left:calc(4%_+_23%_*_var(--tab))] [top:-1.58em] [width:20%] text-center">
                      № {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.question}
                    <span aria-hidden="true" className="fs-mark [color:var(--stamp,_var(--fs-accent))]">
                      {on ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                <div
                  className="fs-answer grid [grid-template-rows:0fr]"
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