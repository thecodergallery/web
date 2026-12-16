var e=`import { useState, type CSSProperties } from 'react';

const STYLES = \`[data-odometer-pricing]{--op-bg:var(--cg-bg, #121210);--op-fg:var(--cg-fg, #ece8df);--op-muted:var(--cg-muted, rgba(236,232,223,.62));--op-line:var(--cg-border, rgba(236,232,223,.12));--op-card:var(--cg-card, #1a1a17)}
[data-odometer-pricing][data-theme=light]{--op-bg:var(--cg-bg, #f1ebff);--op-fg:var(--cg-fg, #301c42);--op-muted:var(--cg-muted, rgba(18,18,16,.62));--op-line:var(--cg-border, rgba(18,18,16,.1));--op-card:var(--cg-card, #fbfaf6)}
@container (min-width:760px){[data-op-plans]{grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;max-width:none}}
[data-op-plan]{--op-pfg:var(--op-fg);--op-pmuted:var(--op-muted);--op-pline:var(--op-line)}
[data-op-plan][data-featured]{--op-pfg:var(--cg-ink, #121210);--op-pmuted:rgba(18,18,16,0.82);--op-pline:rgba(18,18,16,.14)}
[data-op-switch][data-yearly] [data-op-thumb]{transform:translateX(100%)}
[data-op-col]{transition:width .5s cubic-bezier(.3,.7,.2,1),opacity .3s}
[data-op-wheel]{transform:translateY(calc(var(--op-d) * -1em));transition:transform .9s cubic-bezier(.2,.8,.2,1) calc(var(--op-i) * 70ms)}
@media (prefers-reduced-motion:reduce){[data-op-wheel],[data-op-col],[data-op-thumb]{transition:none}}
[data-odometer-pricing][data-theme='light'] {background-image: var(--cg-decoration, radial-gradient(ellipse at 25% 0%,#fff,transparent 65%));}
[data-odometer-pricing] h2 {font-weight: 700; letter-spacing: -.06em;}\`;

export interface PricingPlan {
  name: string;
  /** Price per month when billed monthly. */
  monthly: number;
  /** Price per month when billed yearly. */
  yearly: number;
  description?: string;
  features?: string[];
  cta?: string;
  href?: string;
  /** Marks the plan you want people to pick. */
  featured?: boolean;
}

const SWITCH =
  'relative inline-flex h-[42px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border-0 bg-transparent px-5 font-[inherit] text-sm font-medium text-[color:var(--op-muted)] transition-colors focus-visible:transition-none duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cg-focus,var(--op-fg))] aria-pressed:text-[color:var(--op-bg)]';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// one price as rolling digit wheels; both prices share the same columns so they can roll into each other
function Odometer({ value, width }: { value: number; width: number }) {
  const text = String(Math.max(0, Math.round(value))).padStart(width, ' ');
  return (
    <span className="inline-flex [font-variant-numeric:tabular-nums]" aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          data-op-col
          className={\`inline-block h-[1em] overflow-hidden \${c === ' ' ? 'w-0 opacity-0' : 'w-[0.6em]'}\`}
          style={{ '--op-i': i } as CSSProperties}
        >
          <span
            data-op-wheel
            className="flex flex-col [&>span]:block [&>span]:h-[1em] [&>span]:text-center"
            style={{ '--op-d': c === ' ' ? 0 : Number(c) } as CSSProperties}
          >
            {DIGITS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * OdometerPricing — a pricing section with three plans and a Monthly /
 * Yearly switch. Flip it and every price rolls to the new number like a
 * car's mileage counter, digit by digit. The featured plan stands out in
 * solid colour. Sizes itself to its own width (cards stack on phones).
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface OdometerPricingProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The plans: { name, monthly, yearly, description, features, cta, href, featured }. */
  plans?: PricingPlan[];
  /** Currency sign before the price. */
  currency?: string;
  /** Small note on the Yearly button, such as the saving. */
  yearlyNote?: string;
  /** Which price shows first. */
  defaultPeriod?: 'monthly' | 'yearly';
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  className?: string;
}

export default function OdometerPricing({
  eyebrow = 'Pricing',
  title = 'Simple plans that grow with you.',
  text = 'Start free. Upgrade when your team does. Cancel any time.',
  plans = [
    {
      name: 'Starter',
      monthly: 0,
      yearly: 0,
      description: 'For side projects and trying things out.',
      features: ['3 projects', '1 GB storage', 'Community support'],
      cta: 'Start for free',
      href: '#',
    },
    {
      name: 'Pro',
      monthly: 24,
      yearly: 19,
      description: 'For freelancers and small teams who ship often.',
      features: ['Unlimited projects', '100 GB storage', 'Custom domains', 'Priority support'],
      cta: 'Start a free trial',
      href: '#',
      featured: true,
    },
    {
      name: 'Business',
      monthly: 119,
      yearly: 95,
      description: 'For companies that need more control.',
      features: ['Everything in Pro', 'Single sign-on', 'Audit log', 'A named contact'],
      cta: 'Talk to us',
      href: '#',
    },
  ],
  currency = '$',
  yearlyNote = 'Save 20%',
  defaultPeriod = 'monthly', // 'monthly' | 'yearly'
  theme = 'light', // 'dark' | 'light'
  decoration = 'default',
  accent = '#BFA0FF',
  className = '',
}: OdometerPricingProps) {
  const [yearly, setYearly] = useState(defaultPeriod === 'yearly');

  return (
    <section
      data-odometer-pricing=""
      className={\`bg-[var(--op-bg)] text-[color:var(--op-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--op-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5cqi,56px)] py-[clamp(64px,9cqi,120px)]">
        <header className="flex flex-col items-center text-center">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--op-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-[18px] max-w-[14em] text-[clamp(2rem,5cqi,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">
            {title}
          </h2>
          {text && <p className="mt-4 text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--op-muted)]">{text}</p>}
          <div
            data-op-switch
            className="relative mt-8 grid grid-cols-2 rounded-full border border-[color:var(--op-line)] p-1"
            role="group"
            aria-label="Billing period"
            data-yearly={yearly || undefined}
          >
            <span
              data-op-thumb
              className="absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-[var(--op-fg)] transition-transform duration-[450ms] ease-[cubic-bezier(.3,.7,.2,1)]"
              aria-hidden="true"
            />
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className={SWITCH} aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className={SWITCH} aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly
              {yearlyNote && <small className="rounded-full bg-[var(--op-accent)] px-2 py-0.5 text-[11px] font-semibold text-[var(--cg-ink,#121210)]">{yearlyNote}</small>}
            </button>
          </div>
        </header>

        <div data-op-plans className="mx-auto mt-[clamp(40px,5cqi,60px)] grid max-w-[460px] gap-3.5">
          {plans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            const width = String(Math.max(Math.round(p.monthly), Math.round(p.yearly), 0)).length;
            return (
              <article
                key={p.name}
                data-op-plan
                data-featured={p.featured || undefined}
                className={\`flex flex-col rounded-3xl border p-7 text-[color:var(--op-pfg)] \${p.featured ? 'border-[color:var(--op-accent)] bg-[var(--op-accent)]' : 'border-[color:var(--op-line)] bg-[var(--op-card)]'}\`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 text-lg font-semibold">{p.name}</h3>
                  {p.featured && (
                    <span className="rounded-full bg-[var(--cg-ink,#121210)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] text-[color:var(--op-accent)]">
                      Most popular
                    </span>
                  )}
                </div>
                {p.description && <p className="mt-2.5 min-h-[3em] text-[15px] leading-normal text-[color:var(--op-pmuted)]">{p.description}</p>}
                <div className="mt-[26px] flex items-start text-[clamp(3.25rem,6cqi,4.25rem)] font-semibold leading-none tracking-[-0.04em]">
                  <span className="sr-only">
                    {currency}
                    {price} per month{yearly ? ', billed yearly' : ''}
                  </span>
                  <span className="mr-[0.04em] mt-[0.12em] text-[0.42em] tracking-normal" aria-hidden="true">
                    {currency}
                  </span>
                  <Odometer value={price} width={width} />
                  <span
                    className="mb-[0.1em] ml-[0.2em] flex flex-col self-end text-[0.24em] font-medium leading-[1.3] tracking-normal text-[color:var(--op-pmuted)]"
                    aria-hidden="true"
                  >
                    /mo
                    <small className="text-[0.8em]">{price === 0 ? 'free forever' : yearly ? 'billed yearly' : 'billed monthly'}</small>
                  </span>
                </div>
                {p.cta && (
                  <a
                    className={\`mt-[26px] grid h-12 place-items-center rounded-full border text-[15px] font-medium no-underline transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--op-pfg)] \${p.featured ? 'border-[var(--cg-ink,#121210)] bg-[var(--cg-ink,#121210)] text-[color:var(--op-accent)] hover:bg-[#2a2a26]' : 'border-[color:var(--op-pline)] text-inherit hover:border-[color:var(--op-pfg)]'}\`}
                    href={p.href || '#'}
                  >
                    {p.cta}
                  </a>
                )}
                {p.features && p.features.length > 0 && (
                  <ul className="m-0 mt-[26px] grid list-none gap-3 border-t border-[color:var(--op-pline)] p-0 pt-6 text-[15px]">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <svg
                          className={\`h-4 w-4 flex-none fill-none stroke-2 [stroke-linecap:round] [stroke-linejoin:round] \${p.featured ? 'stroke-[var(--cg-ink,#121210)]' : 'stroke-[var(--op-accent)]'}\`}
                          viewBox="0 0 16 16"
                          aria-hidden="true"
                        >
                          <path d="M3.5 8.5l3 3 6-7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};