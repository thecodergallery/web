var e=`import { useState, type CSSProperties } from 'react';
import './OdometerPricing.css';

export interface PricingPlan {
  name: string,
  /** Price per month when billed monthly. */
  monthly: number,
  /** Price per month when billed yearly. */
  yearly: number,
  description?: string,
  features?: string[],
  cta?: string,
  href?: string,
  /** Marks the plan you want people to pick. */
  featured?: boolean,
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// one price as rolling digit wheels; both prices share the same columns so they can roll into each other
function Odometer({ value, width }: { value: number; width: number }) {
  const text = String(Math.max(0, Math.round(value))).padStart(width, ' ');
  return (
    <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="odometer-pricing__number" aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span key={i} className="odometer-pricing__col" data-blank={c === ' ' || undefined} style={{ '--op-i': i } as CSSProperties}>
          <span className="odometer-pricing__wheel" style={{ '--op-d': c === ' ' ? 0 : Number(c) } as CSSProperties}>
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
 * Dark or light theme. Zero dependencies.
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
    <section className={\`odometer-pricing \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--op-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="odometer-pricing__inner">
        <header className="odometer-pricing__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="odometer-pricing__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="odometer-pricing__title">{title}</h2>
          {text && <p className="odometer-pricing__text">{text}</p>}
          <div className="odometer-pricing__switch" role="group" aria-label="Billing period" data-yearly={yearly || undefined}>
            <span className="odometer-pricing__thumb" aria-hidden="true" />
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
              Monthly
            </button>
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
              Yearly
              {yearlyNote && <small>{yearlyNote}</small>}
            </button>
          </div>
        </header>

        <div className="odometer-pricing__plans">
          {plans.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            const width = String(Math.max(Math.round(p.monthly), Math.round(p.yearly), 0)).length;
            return (
              <article key={p.name} className="odometer-pricing__plan" data-featured={p.featured || undefined}>
                <div className="odometer-pricing__plan-head">
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{p.name}</h3>
                  {p.featured && <span className="odometer-pricing__badge">Most popular</span>}
                </div>
                {p.description && <p className="odometer-pricing__desc">{p.description}</p>}
                <div style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="odometer-pricing__price">
                  <span className="odometer-pricing__sr">
                    {currency}
                    {price} per month{yearly ? ', billed yearly' : ''}
                  </span>
                  <span className="odometer-pricing__currency" aria-hidden="true">
                    {currency}
                  </span>
                  <Odometer value={price} width={width} />
                  <span className="odometer-pricing__per" aria-hidden="true">
                    /mo
                    <small>{price === 0 ? 'free forever' : yearly ? 'billed yearly' : 'billed monthly'}</small>
                  </span>
                </div>
                {p.cta && (
                  <a className="odometer-pricing__cta" href={p.href || '#'}>
                    {p.cta}
                  </a>
                )}
                {p.features && p.features.length > 0 && (
                  <ul className="odometer-pricing__features">
                    {p.features.map((f) => (
                      <li key={f}>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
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