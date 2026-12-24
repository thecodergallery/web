var e=`import { useId, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='faq-stack'] {
  --m-a: var(--fs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='faq-stack'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='faq-stack'] article {
  transition: box-shadow 0.22s var(--m-snap);
}
[data-mech='faq-stack'] article h3 button:active {
  translate: 0 2px;
}
[data-mech='faq-stack'] [data-m~='hatchx'] > * {
  transform-origin: top;
}
[data-mech='faq-stack'] article[data-open='true'] [data-m~='hatchx'] > * {
  animation: m-hatch 0.46s var(--m-snap);
}
[data-mech='faq-stack'] article[data-open='true'] [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.faq-stack {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--fs-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.faq-stack[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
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
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.faq-stack h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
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
  font: 600 13px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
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
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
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
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};