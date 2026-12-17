var e=`import { useState, type CSSProperties } from 'react';

// Scoped theme, container queries and motion.
const styles = \`@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
.odometer-pricing-tw {
  --paper: var(--cg-bg, #f3efdf);
  --ink: var(--cg-fg, #20231f);
  --face: var(--cg-font-display, var(--cg-font-body, 'Archivo Black', sans-serif));
  background: var(--paper);
  color: var(--ink);
  font-family: var(--cg-font-body, 'IBM Plex Mono', monospace);
  &[data-theme='dark'] {
    --paper: var(--cg-bg, #162420);
    --ink: var(--cg-fg, #f3efdf);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, ul) {
    margin: 0;
    padding: 0;
  }
  & :is(h2, h3) {
    font: 400 9.8cqi/0.98 var(--face);
    letter-spacing: -0.065em;
    overflow-wrap: anywhere;
  }
  & :focus-visible {
    outline: 3px solid var(--op-accent);
    outline-offset: 3px;
  }
  & header {
    border-bottom: 3px solid;
  }
  & .op-switch {
    border: 1.5px solid;
  }
  & button {
    font: inherit;
    font-weight: 600;
    background: none;
    border: none;
  }
  & button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--paper);
  }
  & button small {
    margin-left: 1em;
    font-size: 0.8em;
    border-bottom: 1px solid;
  }
  & .op-view {
    display: var(--cg-decoration, block);
    background: #365c49;
  }
  & img {
    filter: grayscale(1) contrast(1.25);
  }
  & .op-view span {
    position: absolute;
    bottom: 0;
    right: 0;
    background: var(--paper);
    padding: 0.6em 1em 0.4em;
    font-size: 0.85em;
  }
  & .op-route {
    padding: 1em 0;
  }
  & article {
    border-top: 2px solid;
  }
  & article:last-child {
    border-bottom: 2px solid;
  }
  & article[data-featured] {
    background: color-mix(in srgb, var(--op-accent) 84%, #111);
    color: var(--cg-accent-fg, #fffaf0);
    border-color: var(--ink);
  }
  & article[data-featured] a:focus-visible {
    outline-color: currentColor;
  }
  & h3 {
    font-size: 3.35cqi;
    letter-spacing: -0.065em;
  }
  & .op-name p {
    margin-top: 0.65em;
  }
  & .op-price b {
    font-size: 1.6em;
  }
  & .odometer-pricing__number {
    font: 400 4.4cqi/1 var(--face);
  }
  & [data-blank] {
    width: 0;
  }
  & .odometer-pricing__wheel {
    transform: translateY(calc(-1em * var(--op-d)));
    transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.18, 1.04) calc(var(--op-i) * 75ms);
  }
  & .odometer-pricing__wheel span {
    height: 1em;
    text-align: center;
  }
  & .op-stub {
    border-left: 2px dashed;
  }
  & a:hover {
    text-decoration: underline;
  }
  & a span {
    font-size: 1.6em;
  }
  @container (max-width:900px) {
    & .op-board {
      padding: 6cqi 5cqi;
    }
    & header > span {
      display: none;
    }
    & .op-mast {
      display: block;
      padding: 6cqi 0;
    }
    & h2 {
      font-size: 12.4cqi;
    }
    & .op-switch {
      margin-top: 1.3em;
    }
    & button {
      flex: auto;
    }
    & .op-view {
      height: 34cqi;
    }
    & article {
      grid-template-columns: 60% 40%;
      padding: 1.35em 1em;
      row-gap: 1em;
    }
    & .op-index {
      display: none;
    }
    & .op-name {
      padding: 0;
    }
    & h3 {
      font-size: 6.8cqi;
    }
    & ul {
      grid-row: 2;
      grid-column: 1/-1;
    }
    & .odometer-pricing__number {
      font-size: 9cqi;
    }
    & .op-price {
      justify-content: end;
    }
    & .op-price b {
      font-size: 1.15em;
    }
    & .op-stub {
      grid-column: 1/-1;
      border: 0;
      border-top: 1px dashed;
      padding: 0.7em 0 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .odometer-pricing__wheel {
      transition: none;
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
    <span className="odometer-pricing__number flex" aria-hidden="true">
      {Array.from(text).map((c, i) => (
        <span
          key={i}
          className="odometer-pricing__col [height:1em] overflow-hidden"
          data-blank={c === ' ' || undefined}
          style={{ '--op-i': i } as CSSProperties}
        >
          <span
            className="odometer-pricing__wheel grid"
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
  /** Section accent. */
  decoration?: 'default' | 'none';
  accent?: string;
  className?: string;
}

// Swiss railway fare board with rolling mechanical counters.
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
  decoration = 'default',
  accent = '#d63822',
  className = '',
}: OdometerPricingProps) {
  const [yearly, setYearly] = useState(defaultPeriod === 'yearly');
  return (
    <section
      className={\`odometer-pricing-tw [container-type:inline-size] leading-[normal] \${className}\`}
      data-theme={theme}
      style={
        {
          '--op-accent': \`var(--cg-accent, \${accent})\`,
          '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div className="op-board [padding:2.3cqi_4cqi_4cqi] [font-size:clamp(13px,_1cqi,_18px)]">
        <header className="flex items-center justify-between [padding-bottom:1.25em] font-semibold">
          <div className="op-brand flex items-center justify-between">
            <svg
              className="[width:3.5em] [color:var(--op-accent)] [margin-right:1em]"
              aria-hidden="true"
              viewBox="0 0 82 40"
            >
              <path fill="currentColor" d="M0 40 23 0h12L12 40zm18 0L41 0h12L30 40zm18 0L59 0l23 40H69L59 22 49 40Z" />
            </svg>
            {eyebrow}
          </div>
          <span aria-hidden="true">46° 41′ N &nbsp; 07° 52′ E</span>
        </header>
        <div className="op-mast flex items-center justify-between [padding:2cqi_0] [gap:1em]">
          <h2>{title}</h2>
          <div
            className="op-switch flex items-center justify-between flex-none"
            role="group"
            aria-label="Billing period"
          >
            {['Monthly', 'Yearly'].map((period, i) => (
              <button
                className="cursor-pointer text-inherit [padding:0.95em_1.2em]"
                key={period}
                type="button"
                aria-pressed={yearly === !!i}
                onClick={() => setYearly(!!i)}
              >
                {period}
                {i === 1 && yearlyNote && <small>{yearlyNote}</small>}
              </button>
            ))}
          </div>
        </div>
        <div className="op-view [height:16cqi] relative" aria-hidden="true">
          <img
            className="w-full h-full object-cover [object-position:50%_40%] [mix-blend-mode:luminosity]"
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=85"
            alt=""
          />
          <span>Jungfraujoch &nbsp; 3,454 m</span>
        </div>
        {text && <p className="op-route [font-size:0.9em]">{text}</p>}
        <div aria-live="polite">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <article
                className="grid items-center [grid-template-columns:6%_31%_24%_21%_18%] [overflow-wrap:anywhere]"
                key={p.name}
                data-featured={p.featured || undefined}
              >
                <span className="op-index [align-self:start] [padding:2em_0_0_1em]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="op-name [padding:2em_0.5em_2em_0]">
                  <h3>{p.name}</h3>
                  {p.description && <p>{p.description}</p>}
                </div>
                <ul className="list-none [line-height:1.7]">
                  {p.features?.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div
                  className="op-price flex items-center justify-center [gap:0.25em]"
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
                <div className="op-stub [align-self:stretch] grid items-center [padding:1em]">
                  {p.cta && (
                    <a
                      className="flex items-center justify-between text-inherit no-underline font-semibold [gap:0.5em]"
                      href={p.href || '#'}
                    >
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