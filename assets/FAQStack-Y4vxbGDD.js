var e=`import { useId, useState, type CSSProperties } from 'react';

const STYLES = \`[data-faq-stack]{--fs-bg:var(--cg-bg, #121210);--fs-fg:var(--cg-fg, #ece8df);--fs-muted:var(--cg-muted, rgba(236,232,223,.62));--fs-line:var(--cg-border, rgba(236,232,223,.14))}
[data-faq-stack][data-theme=light]{--fs-bg:var(--cg-bg, #f1f6ef);--fs-fg:var(--cg-fg, #172b1a);--fs-muted:var(--cg-muted, rgba(18,18,16,.62));--fs-line:var(--cg-border, rgba(18,18,16,.12))}
[data-fs-title]{font-size:clamp(1.75rem,9cqi,2.6rem);text-wrap:balance}
@container (min-width:720px){[data-fs-inner]{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:start}[data-fs-head]{position:sticky;top:40px}[data-fs-title]{font-size:clamp(2.2rem,5.2cqi,3.75rem)}}
[data-fs-item][data-open] [data-fs-num]{color:var(--cg-accent-text,color-mix(in srgb,var(--fs-fg) 68%,var(--fs-accent)))}
[data-fs-icon]{transition:background-color .3s,border-color .3s,transform .4s cubic-bezier(.3,.7,.2,1)}
[data-fs-icon] i{transition:transform .4s cubic-bezier(.3,.7,.2,1)}
[data-fs-icon] i+i{transform:rotate(90deg)}
[data-fs-item][data-open] [data-fs-icon]{border-color:var(--fs-accent);background:var(--fs-accent);color:var(--cg-ink, #121210);transform:rotate(180deg)}
[data-fs-item][data-open] [data-fs-icon] i+i{transform:rotate(0deg)}
[data-fs-a]{grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.3,.7,.2,1)}
[data-fs-item][data-open] [data-fs-a]{grid-template-rows:1fr}
[data-fs-a] p{padding:0 54px 26px calc(clamp(1.0625rem,1.8cqi,1.3125rem) * 1.54 + 18px);opacity:0;transform:translateY(-6px);transition:opacity .3s,transform .45s cubic-bezier(.3,.7,.2,1)}
[data-fs-item][data-open] [data-fs-a] p{opacity:1;transform:none;transition-delay:.08s}
@media (prefers-reduced-motion:reduce){[data-fs-a],[data-fs-a] p,[data-fs-icon],[data-fs-icon] i,[data-fs-question]{transition:none}}\`;

export type FAQItem = { question: string; answer: string };

/**
 * FAQStack — a questions section. Heading and a contact line on one side,
 * numbered questions on the other. Each answer slides open smoothly while
 * its plus turns into a minus. One open at a time, or as many as you like.
 * Keyboard and screen reader friendly, sizes itself to its own width.
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
    {
      question: 'Do you offer discounts for students?',
      answer: 'Students and teachers get Pro at half price. Sign up with your school email and it applies on its own.',
    },
    {
      question: 'Where is my data stored?',
      answer: 'In data centres in the EU and the US. You choose the region when you create a workspace, and you can move it later.',
    },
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
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));

  return (
    <section
      data-faq-stack=""
      className={\`bg-[var(--fs-bg)] text-[color:var(--fs-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--fs-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-fs-inner className="mx-auto grid max-w-[1240px] gap-[clamp(36px,5cqi,64px)] px-[clamp(20px,5cqi,56px)] py-[clamp(64px,9cqi,120px)]">
        <header data-fs-head>
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--fs-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} data-fs-title className="mt-[18px] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="mt-[18px] max-w-[26em] text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--fs-muted)]">{text}</p>}
          {contactLabel && (
            <a
              className="group mt-7 inline-flex h-[46px] items-center gap-2.5 rounded-full bg-[var(--fs-fg)] px-[22px] text-[15px] font-medium text-[color:var(--fs-bg)] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--fs-accent)] hover:text-[var(--cg-ink,#121210)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--fs-fg))]"
              href={contactHref}
            >
              {contactLabel}
              <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                →
              </span>
            </a>
          )}
        </header>
        <div className="border-t border-[color:var(--fs-line)]">
          {items.map((it, i) => {
            const on = open.includes(i);
            return (
              <div key={i} data-fs-item className="border-b border-[color:var(--fs-line)]" data-open={on || undefined}>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font:inherit]">
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    type="button"
                    className="group flex w-full cursor-pointer items-center gap-[18px] border-0 bg-transparent px-0 py-6 text-left font-[inherit] text-[clamp(1.0625rem,1.8cqi,1.3125rem)] font-medium tracking-[-0.01em] text-inherit focus-visible:rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--cg-focus,var(--fs-fg))]"
                    id={\`\${id}-q\${i}\`}
                    aria-expanded={on}
                    aria-controls={\`\${id}-a\${i}\`}
                    onClick={() => toggle(i)}
                  >
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-fs-num
                      className="w-[2.2em] flex-none font-mono text-[0.7em] tracking-[0.06em] text-[color:var(--fs-muted)] transition-colors duration-300"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span data-fs-question className="flex-1 transition-transform duration-[400ms] ease-[cubic-bezier(.3,.7,.2,1)] group-hover:translate-x-1">
                      {it.question}
                    </span>
                    <span
                      data-fs-icon
                      className="relative h-9 w-9 flex-none rounded-full border border-[color:var(--fs-line)] [&>i]:absolute [&>i]:left-1/2 [&>i]:top-1/2 [&>i]:-ml-1.5 [&>i]:-mt-[0.75px] [&>i]:h-[1.5px] [&>i]:w-3 [&>i]:rounded-[1px] [&>i]:bg-current"
                      aria-hidden="true"
                    >
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                <div data-fs-a className="grid" id={\`\${id}-a\${i}\`} role="region" aria-labelledby={\`\${id}-q\${i}\`} inert={!on || undefined}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="m-0 max-w-[38em] text-base leading-[1.6] text-[color:var(--fs-muted)]">{it.answer}</p>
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