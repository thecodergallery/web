var e=`import { useState, type CSSProperties } from 'react';
import './OdometerPricing.css';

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

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

// one price as rolling digit wheels; both prices share the same columns so they can roll into each other
function Odometer({ value, width }: { value: number; width: number }) {
  const text = String(Math.max(0, Math.round(value))).padStart(width, ' ');
  return (
    <span className="odometer-pricing__number" aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          className="odometer-pricing__col"
          data-blank={c === ' ' || undefined}
          style={{ '--op-i': i } as CSSProperties}
        >
          <span
            className="odometer-pricing__wheel"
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

export interface OdometerPricingProps {
  /** Section label. */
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
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** Accent for the small marks, the featured plan's bar and the saving pill. */
  accent?: string;
  className?: string;
}

// Pricing rows with rolling digit counters; flat black and white with one accent.
export default function OdometerPricing({
  eyebrow = 'Berner Oberland Rail',
  title = 'Summit Pass',
  text = 'Interlaken Ost — Grindelwald — Jungfraujoch',
  plans = [
    {
      name: 'Valley',
      monthly: 45,
      yearly: 36,
      description: 'Interlaken to Lauterbrunnen',
      features: ['8 return journeys', 'Local buses included'],
      cta: 'Choose Valley',
    },
    {
      name: 'Alpine',
      monthly: 85,
      yearly: 68,
      description: 'All valley lines + Grindelwald',
      features: ['Unlimited rail travel', 'Eiger Express gondola'],
      cta: 'Choose Alpine',
      featured: true,
    },
    {
      name: 'Expedition',
      monthly: 145,
      yearly: 116,
      description: 'Entire network to Jungfraujoch',
      features: ['All Alpine benefits', '2 summit trips per month'],
      cta: 'Choose Expedition',
    },
  ],
  currency = '$',
  yearlyNote = 'Save 20%',
  defaultPeriod = 'monthly',
  theme = 'light',
  accent = '#2563EB',
  className = '',
}: OdometerPricingProps) {
  const [yearly, setYearly] = useState(defaultPeriod === 'yearly');
  return (
    <section
      className={\`odometer-pricing \${className}\`}
      data-theme={theme}
      style={
        {
          '--op-accent': \`var(--cg-accent, \${accent})\`
        } as CSSProperties
      }
    >
      <div className="op-board">
        <header>
          <div className="op-brand">
            <span className="op-dot" aria-hidden="true" />
            {eyebrow}
          </div>
        </header>
        <div className="op-mast">
          <h2>{title}</h2>
          <div className="op-switch" role="group" aria-label="Billing period">
            {['Monthly', 'Yearly'].map((period, i) => (
              <button key={period} type="button" aria-pressed={yearly === !!i} onClick={() => setYearly(!!i)}>
                {period}
                {i === 1 && yearlyNote && <small>{yearlyNote}</small>}
              </button>
            ))}
          </div>
        </div>
        {text && <p className="op-route">{text}</p>}
        <div aria-live="polite">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <article key={p.name} data-featured={p.featured || undefined}>
                <span className="op-index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="op-name">
                  <h3>{p.name}</h3>
                  {p.description && <p>{p.description}</p>}
                </div>
                <ul>
                  {p.features?.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div
                  className="op-price"
                  aria-label={currency + price + ' per month billed ' + (yearly ? 'yearly' : 'monthly')}
                  role="img"
                >
                  <b>{currency}</b>
                  <Odometer
                    value={price}
                    width={String(Math.max(0, Math.round(p.monthly), Math.round(p.yearly))).length}
                  />
                  <small>/mo</small>
                </div>
                <div className="op-stub">
                  {p.cta && (
                    <a href={p.href || '#'}>
                      {p.cta}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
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