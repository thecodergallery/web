var e=`import { useState, type CSSProperties } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Odometer Pricing: flat black and white, one accent used sparingly. */
.odometer-pricing-tw {
  --op-a: var(--op-accent, #2563eb);
  --op-bg: var(--cg-bg, #ffffff);
  --op-fg: var(--cg-fg, #0a0a0a);
  --op-muted: var(--cg-muted, #525252);
  --op-border: var(--cg-border, #e5e5e5);
  --op-control: #8f8f8f;
  --op-strong: var(--cg-accent-text, color-mix(in oklab, var(--op-a) 78%, var(--op-fg)));
  --op-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  container-type: inline-size;
  background: var(--op-bg);
  color: var(--op-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  &[data-theme='dark'] {
    --op-bg: var(--cg-bg, #0a0a0a);
    --op-fg: var(--cg-fg, #f5f5f5);
    --op-muted: var(--cg-muted, #a3a3a3);
    --op-border: var(--cg-border, #262626);
    --op-control: #5e5e5e;
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, ul) {
    margin: 0;
    padding: 0;
  }
  & :focus-visible {
    outline: 2px solid var(--cg-focus, var(--op-fg));
    outline-offset: 2px;
  }
  & .op-board {
    padding: clamp(24px, 5cqi, 72px) clamp(20px, 4.5cqi, 64px);
    font-size: 15px;
  }
  & header {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--op-muted);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  & .op-brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  & .op-dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    background: var(--op-a);
  }
  & .op-mast {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px 48px;
    padding-top: 14px;
  }
  & h2 {
    max-width: 18ch;
    font: 600 clamp(32px, 5.2cqi, 60px) / 1.04 var(--op-display);
    letter-spacing: -0.035em;
    overflow-wrap: anywhere;
  }
  & .op-switch {
    display: inline-flex;
    flex: none;
    gap: 2px;
    padding: 3px;
    border: 1px solid var(--op-border);
    border-radius: 10px;
  }
  & button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 14px;
    border: 0;
    border-radius: 7px;
    background: none;
    color: var(--op-muted);
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 0.15s, color 0.15s;
  }
  & button:hover {
    color: var(--op-fg);
  }
  & button[aria-pressed='true'] {
    background: var(--op-fg);
    color: var(--op-bg);
  }
  & button small {
    padding: 2px 7px;
    border-radius: 999px;
    background: color-mix(in oklab, var(--op-a) 14%, transparent);
    color: var(--op-strong);
    font-size: 12px;
    font-weight: 600;
  }
  & button[aria-pressed='true'] small {
    background: color-mix(in oklab, currentColor 18%, transparent);
    color: inherit;
  }
  & .op-route {
    max-width: 60ch;
    margin-top: 14px;
    color: var(--op-muted);
    font-size: 16px;
    line-height: 1.6;
  }
  & .op-board > [aria-live] {
    margin-top: 40px;
    border-top: 1px solid var(--op-border);
  }
  & article {
    position: relative;
    display: grid;
    grid-template-columns: 48px minmax(0, 1.3fr) minmax(0, 1fr) minmax(0, 0.9fr) auto;
    align-items: center;
    gap: 0 24px;
    padding: 26px 0;
    border-bottom: 1px solid var(--op-border);
    overflow-wrap: anywhere;
  }
  & article[data-featured]::before {
    content: '';
    position: absolute;
    top: -1px;
    bottom: -1px;
    left: 0;
    width: 2px;
    background: var(--op-a);
  }
  & .op-index {
    align-self: start;
    padding: 3px 0 0 16px;
    color: var(--op-muted);
    font: 500 13px/1.4 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
    font-variant-numeric: tabular-nums;
  }
  & h3 {
    font: 600 20px/1.2 var(--op-display);
    letter-spacing: -0.015em;
  }
  & .op-name p {
    margin-top: 6px;
    color: var(--op-muted);
    font-size: 14px;
    line-height: 1.5;
  }
  & ul {
    list-style: none;
    font-size: 14px;
    line-height: 1.75;
  }
  & li::before {
    content: '';
    display: inline-block;
    width: 4px;
    height: 4px;
    margin: 0 10px 3px 0;
    border-radius: 1px;
    background: var(--op-control);
  }
  & .op-price {
    display: flex;
    align-items: baseline;
    gap: 2px;
    font-variant-numeric: tabular-nums;
  }
  & .op-price b {
    align-self: flex-start;
    margin-top: 4px;
    color: var(--op-muted);
    font-size: 18px;
    font-weight: 500;
  }
  & .op-price small {
    margin-left: 4px;
    color: var(--op-muted);
    font-size: 14px;
  }
  & .odometer-pricing__number {
    display: flex;
    font: 600 40px/1 var(--op-display);
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }
  & .odometer-pricing__col {
    height: 1em;
    overflow: hidden;
  }
  & [data-blank] {
    width: 0;
  }
  & .odometer-pricing__wheel {
    display: grid;
    transform: translateY(calc(-1em * var(--op-d)));
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) calc(var(--op-i) * 60ms);
  }
  & .odometer-pricing__wheel span {
    height: 1em;
    text-align: center;
  }
  & .op-stub {
    display: flex;
    justify-content: flex-end;
  }
  & a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 18px;
    border: 1px solid var(--op-control);
    border-radius: 8px;
    color: var(--op-fg);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: border-color 0.15s, opacity 0.15s;
  }
  & a:hover {
    border-color: var(--op-fg);
  }
  & article[data-featured] a {
    border-color: var(--op-fg);
    background: var(--op-fg);
    color: var(--op-bg);
  }
  & article[data-featured] a:hover {
    opacity: 0.88;
  }
  @container (max-width: 900px) {
    & .op-mast {
      display: block;
    }
    & .op-switch {
      margin-top: 22px;
    }
    & article {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 16px;
      padding: 22px 0 22px 16px;
    }
    & .op-index {
      display: none;
    }
    & ul {
      grid-row: 2;
      grid-column: 1 / -1;
    }
    & .op-price {
      justify-content: flex-end;
    }
    & .odometer-pricing__number {
      font-size: 34px;
    }
    & .op-stub {
      grid-column: 1 / -1;
    }
    & .op-stub a {
      width: 100%;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .odometer-pricing__wheel,
    & button,
    & a {
      transition: none;
    }
  }
  @media (forced-colors: active) {
    & article[data-featured]::before,
    & .op-dot {
      background: CanvasText;
    }
    & button[aria-pressed='true'],
    & article[data-featured] a {
      forced-color-adjust: none;
      background: Highlight;
      color: HighlightText;
    }
  }
}\`;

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
      className={\`odometer-pricing-tw \${className}\`}
      data-theme={theme}
      style={
        {
          '--op-accent': \`var(--cg-accent, \${accent})\`
        } as CSSProperties
      }
    >
      <style>{styles}</style>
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