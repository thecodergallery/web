var e=`import { useId, useState, type CSSProperties } from 'react';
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
  /** The plan that starts pressed in. */
  featured?: boolean;
}

// A drum also carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const DRUM = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// one price as number drums; both prices share the same columns so they can roll into each other
function Odometer({ value, width }: { value: number; width: number }) {
  const text = String(Math.max(0, Math.round(value))).padStart(width, ' ');
  return (
    <span className="odometer-pricing__number" aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          className="odometer-pricing__col"
          data-blank={c === ' ' || undefined}
          style={{ '--op-i': i, '--op-d': Number(c) } as CSSProperties}
        >
          <span className="odometer-pricing__wheel">
            {DRUM.map((d, k) => (
              <span key={k}>{d}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export interface OdometerPricingProps {
  /** Small label above the heading. Empty hides it. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The plans: { name, monthly, yearly, description, features, cta, href, featured }. */
  plans?: PricingPlan[];
  /** Currency sign before the price. */
  currency?: string;
  /** Small note beside Yearly, such as the saving. Empty hides it. */
  yearlyNote?: string;
  /** Which price shows first. */
  defaultPeriod?: 'monthly' | 'yearly';
  /** Called when a visitor picks a plan. */
  onPlanChange?: (plan: PricingPlan) => void;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** Accent for the lever, lamps and the picked plan. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// Pricing plans as big keys: the picked one stays pressed in, and a lever rolls every price.
export default function OdometerPricing({
  eyebrow = 'Pricing',
  title = 'Simple plans that grow with you.',
  text = 'Start small and move up when you need more room. Change or cancel at any time.',
  plans = [
    {
      name: 'Starter',
      monthly: 15,
      yearly: 12,
      description: 'For a first project.',
      features: ['3 projects', '1 seat', 'Community help'],
      cta: 'Choose Starter',
    },
    {
      name: 'Studio',
      monthly: 45,
      yearly: 36,
      description: 'For a small team that ships every week.',
      features: ['Unlimited projects', '5 seats', 'Shared library'],
      cta: 'Choose Studio',
      featured: true,
    },
    {
      name: 'Scale',
      monthly: 120,
      yearly: 96,
      description: 'For companies with several teams.',
      features: ['Everything in Studio', '25 seats', 'Priority support'],
      cta: 'Choose Scale',
    },
  ],
  currency = '$',
  yearlyNote = 'Save 20%',
  defaultPeriod = 'monthly',
  onPlanChange,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: OdometerPricingProps) {
  const group = useId();
  const [yearly, setYearly] = useState(defaultPeriod === 'yearly');
  const [picked, setPicked] = useState(() =>
    Math.max(
      0,
      plans.findIndex((p) => p.featured),
    ),
  );
  const [touched, setTouched] = useState(false);
  return (
    <section data-mech="odometer-pricing" id={id}
      className={\`odometer-pricing \${className}\`}
      data-theme={theme}
      style={{ '--m-accent-prop': accent, '--op-count': Math.min(plans.length, 4) } as CSSProperties}
    >
      <div className="op-board">
        <div className="op-mast">
          <div>
            {eyebrow && (
              <p className="op-eyebrow">
                <span className="op-lamp" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            <h2>{title}</h2>
            {text && <p className="op-text">{text}</p>}
          </div>
          <button data-m="pill"
            type="button"
            className="op-lever"
            role="switch"
            aria-checked={yearly}
            aria-label="Yearly billing"
            onClick={() => {
              setYearly(!yearly);
              setTouched(true);
            }}
          >
            <span>Monthly</span>
            <span className="op-slot">
              <span className="op-knob" />
            </span>
            <span className="op-year">
              Yearly
              {yearlyNote && <small>{yearlyNote}</small>}
            </span>
          </button>
        </div>
        <p className="op-sr" role="status">
          {touched ? \`Prices now show \${yearly ? 'yearly' : 'monthly'} billing.\` : ''}
        </p>
        <div className="op-plans" role="radiogroup" aria-label="Plan">
          {plans.map((p, i) => {
            const price = Math.max(0, Math.round(yearly ? p.yearly : p.monthly));
            return (
              <article data-m="slab" key={p.name} data-on={i === picked || undefined}>
                <h3>
                  <label>
                    <input
                      type="radio"
                      name={group}
                      value={p.name}
                      checked={i === picked}
                      onChange={() => {
                        setPicked(i);
                        onPlanChange?.(p);
                      }}
                    />
                    {p.name}
                    <span className="op-lamp" aria-hidden="true" />
                  </label>
                </h3>
                <div
                  className="op-price"
                  role="img"
                  aria-label={\`\${currency}\${price} per month, billed \${yearly ? 'yearly' : 'monthly'}\`}
                >
                  <b>{currency}</b>
                  <Odometer
                    value={price}
                    width={String(Math.max(0, Math.round(p.monthly), Math.round(p.yearly))).length}
                  />
                  <small>/mo</small>
                </div>
                {p.description && <p className="op-desc">{p.description}</p>}
                {!!p.features?.length && (
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                {p.cta && <a data-m="plain" href={p.href || '#'}>{p.cta}</a>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};