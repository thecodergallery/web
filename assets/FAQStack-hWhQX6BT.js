var e=`import { useId, useState, type CSSProperties } from 'react';\r
\r
// Scoped theme, container queries and motion.\r
const styles = \`@import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Newsreader:ital,opsz,wght@0,6..72,450;1,6..72,450&display=swap');\r
.faq-stack-tw {\r
  --desk: var(--cg-bg, #e9d9b5);\r
  --sheet: var(--cg-card, #faf5e8);\r
  --ink: var(--cg-fg, #253b51);\r
  --display: var(--cg-font-display, var(--cg-font-body, 'Newsreader', serif));\r
  background: var(--desk);\r
  color: var(--ink);\r
  font-family: var(--cg-font-body, 'Courier Prime', monospace);\r
  &[data-theme='dark'] {\r
    --desk: var(--cg-bg, #1b2835);\r
    --sheet: var(--cg-card, #2c3b48);\r
    --ink: var(--cg-fg, #fff0cd);\r
    --stamp: color-mix(in srgb, var(--fs-accent), white 50%);\r
  }\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(h2, h3, p, figure) {\r
    margin: 0;\r
  }\r
  & :focus-visible {\r
    outline: 3px solid currentColor;\r
    outline-offset: -3px;\r
  }\r
  & .fs-imprint:after {\r
    content: '';\r
    height: 4px;\r
    border-block: 1px solid;\r
    flex: 1;\r
  }\r
  & h2 {\r
    font: italic 450 9.5cqi/0.88 var(--display);\r
    letter-spacing: -0.064em;\r
    margin: 0.35em 0;\r
  }\r
  & figure {\r
    transform: rotate(-4deg);\r
    background: var(--sheet);\r
    box-shadow: 0 3px 9px #32230d38;\r
    margin: 2.7em 0 2.5em 1em;\r
  }\r
  & img {\r
    filter: grayscale(1) sepia(0.42);\r
  }\r
  & figure span {\r
    position: absolute;\r
    bottom: -0.7em;\r
    right: -2em;\r
    transform: rotate(18deg);\r
    color: var(--stamp, var(--fs-accent));\r
    background: var(--desk);\r
    font-weight: bold;\r
    font-size: 0.82em;\r
    border: 4px double;\r
    border-radius: 50%;\r
    width: 7em;\r
    height: 7em;\r
    display: grid;\r
    place-content: center;\r
    text-align: center;\r
    line-height: 1.35;\r
  }\r
  & header p {\r
    line-height: 1.5;\r
    max-width: 34ch;\r
    color: var(--cg-muted, inherit);\r
  }\r
  & .fs-index {\r
    border-bottom: 1px solid;\r
  }\r
  & article {\r
    background: var(--sheet);\r
    box-shadow:\r
      0 -1px 0 #573d1940,\r
      0 -5px 14px #573d191a;\r
    transition:\r
      transform 0.4s,\r
      box-shadow 0.4s;\r
  }\r
  & article[data-open='true'] {\r
    transform: translateX(-1.5em);\r
    box-shadow: 0 9px 18px #3b2a1230;\r
  }\r
  & article:last-child {\r
    padding-bottom: 0;\r
    box-shadow:\r
      0 4px 9px #573d1922,\r
      0 -1px 1px #573d1940;\r
  }\r
  & .fs-tab {\r
    font: bold clamp(13px, 1cqi, 19px)/1.65 var(--cg-font-body, 'Courier Prime', monospace);\r
    background: var(--sheet);\r
    border-radius: 0.55em 0.55em 0 0;\r
    box-shadow: 0 -1px 1px #573d1938;\r
  }\r
  & [data-open='true'] .fs-tab {\r
    color: var(--sheet);\r
    background: var(--stamp, var(--fs-accent));\r
  }\r
  & button {\r
    background: none;\r
    border: 0;\r
    font: 450 clamp(24px, 2.3cqi, 44px)/1.1 var(--display);\r
    letter-spacing: -0.035em;\r
  }\r
  & .fs-answer {\r
    transition: grid-template-rows 0.42s ease;\r
  }\r
  & .fs-answer > div {\r
    overflow: hidden;\r
  }\r
  & [data-open='true'] .fs-answer {\r
    grid-template-rows: 1fr;\r
  }\r
  & .fs-answer p {\r
    line-height: 1.65;\r
    padding-bottom: 1.35em;\r
    background: repeating-linear-gradient(\r
      transparent 0 calc(1.65em - 1px),\r
      var(--cg-border, color-mix(in srgb, var(--ink) 18%, transparent)) 0 1.65em\r
    );\r
    background-clip: content-box;\r
  }\r
  @container (max-width:800px) {\r
    & .fs-desk {\r
      display: block;\r
      padding: 8cqi 6cqi;\r
    }\r
    & h2 {\r
      font-size: 13.4cqi;\r
      margin: 0.65em 0 0.35em;\r
    }\r
    & figure {\r
      width: 33%;\r
      float: right;\r
      margin: 0.3em 0.5em 1em 1.4em;\r
    }\r
    & figure span {\r
      font-size: 9px;\r
      right: -1em;\r
      bottom: -2em;\r
    }\r
    & img {\r
      aspect-ratio: 1;\r
    }\r
    & .fs-drawer {\r
      clear: both;\r
      margin-top: 3em;\r
    }\r
    & article {\r
      padding-inline: 1em;\r
    }\r
    & article[data-open='true'] {\r
      transform: translateX(-0.55em);\r
    }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    & article,\r
    & .fs-answer {\r
      transition: none;\r
    }\r
  }\r
}\`;\r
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
      className={\`faq-stack-tw [container-type:inline-size] leading-[normal] \${className}\`}\r
      data-theme={theme}\r
      style={{ '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{styles}</style>\r
      <div className="fs-desk grid [grid-template-columns:36%_57%] justify-between [padding:4.5cqi_6cqi] [font-size:clamp(15px,_1.22cqi,_21px)] [overflow-wrap:anywhere]">\r
        <header>\r
          {eyebrow && <div className="fs-imprint flex [gap:1em] items-center font-bold">{eyebrow}</div>}\r
          <h2>{title}</h2>\r
          {showImage && (<figure className="relative [width:84%] [padding:0.55em]">\r
            <img\r
              className="block w-full [aspect-ratio:1.95] object-cover"\r
              alt=""\r
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=750&q=85"\r
            />\r
            <span aria-hidden="true">\r
              REFERENCE\r
              <br />✳<br />\r
              DESK\r
            </span>\r
          </figure>)}\r
          {text && <p>{text}</p>}\r
          {showContact && contactLabel && (\r
            <a\r
              className="[text-decoration:underline] [color:var(--stamp,_var(--fs-accent))] inline-block [margin-top:1.4em] font-bold [text-underline-offset:0.3em]"\r
              href={contactHref}\r
            >\r
              {contactLabel} ↗\r
            </a>\r
          )}\r
        </header>\r
        <div className="fs-drawer">\r
          <div\r
            style={{display:showIndex?undefined:"none"}} className="fs-index flex justify-between [padding-bottom:0.5em] [margin-bottom:2.8em]"\r
            aria-hidden="true"\r
          >\r
            Subject index <span>1 — {String(items.length).padStart(2, '0')}</span>\r
          </div>\r
          {items.map((item, i) => {\r
            const on = open.includes(i);\r
            return (\r
              <article\r
                className="relative [padding:0_2em_1.2em]"\r
                key={i}\r
                data-open={on}\r
                style={{ '--tab': i % 4 } as CSSProperties}\r
              >\r
                <h3>\r
                  <button\r
                    className="cursor-pointer text-inherit flex w-full justify-between items-center text-left [gap:0.55em] [padding:0.83em_0]"\r
                    type="button"\r
                    id={id + 'q' + i}\r
                    aria-expanded={on}\r
                    aria-controls={id + 'a' + i}\r
                    onClick={() => setOpen((old) => (on ? old.filter((n) => n !== i) : multiple ? [...old, i] : [i]))}\r
                  >\r
                    <span className="fs-tab absolute [left:calc(4%_+_23%_*_var(--tab))] [top:-1.58em] [width:20%] text-center">\r
                      № {String(i + 1).padStart(2, '0')}\r
                    </span>\r
                    {item.question}\r
                    <span aria-hidden="true" className="fs-mark [color:var(--stamp,_var(--fs-accent))]">\r
                      {on ? '−' : '+'}\r
                    </span>\r
                  </button>\r
                </h3>\r
                <div\r
                  className="fs-answer grid [grid-template-rows:0fr]"\r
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