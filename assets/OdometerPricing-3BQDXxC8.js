var e=`import { useState, type CSSProperties } from 'react';\r
import './OdometerPricing.css';\r
\r
export interface PricingPlan {\r
  name: string;\r
  /** Price per month when billed monthly. */\r
  monthly: number;\r
  /** Price per month when billed yearly. */\r
  yearly: number;\r
  description?: string;\r
  features?: string[];\r
  cta?: string;\r
  href?: string;\r
  /** Marks the plan you want people to pick. */\r
  featured?: boolean;\r
}\r
\r
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];\r
\r
// one price as rolling digit wheels; both prices share the same columns so they can roll into each other\r
function Odometer({ value, width }: { value: number; width: number }) {\r
  const text = String(Math.max(0, Math.round(value))).padStart(width, ' ');\r
  return (\r
    <span className="odometer-pricing__number" aria-hidden="true">\r
      {Array.from(text).map((c, i) => (\r
        <span\r
          key={i}\r
          className="odometer-pricing__col"\r
          data-blank={c === ' ' || undefined}\r
          style={{ '--op-i': i } as CSSProperties}\r
        >\r
          <span\r
            className="odometer-pricing__wheel"\r
            style={{ '--op-d': c === ' ' ? 0 : Number(c) } as CSSProperties}\r
          >\r
            {DIGITS.map((d) => (\r
              <span key={d}>{d}</span>\r
            ))}\r
          </span>\r
        </span>\r
      ))}\r
    </span>\r
  );\r
}\r
\r
export interface OdometerPricingProps {\r
  /** Section label. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The plans: { name, monthly, yearly, description, features, cta, href, featured }. */\r
  plans?: PricingPlan[];\r
  /** Currency sign before the price. */\r
  currency?: string;\r
  /** Small note on the Yearly button, such as the saving. */\r
  yearlyNote?: string;\r
  /** Which price shows first. */\r
  defaultPeriod?: 'monthly' | 'yearly';\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Section accent. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
// Swiss railway fare board with rolling mechanical counters.\r
export default function OdometerPricing({\r
  eyebrow = 'Berner Oberland Rail',\r
  title = 'Summit Pass',\r
  text = 'Interlaken Ost — Grindelwald — Jungfraujoch',\r
  plans = [\r
    {\r
      name: 'Valley',\r
      monthly: 45,\r
      yearly: 36,\r
      description: 'Interlaken to Lauterbrunnen',\r
      features: ['8 return journeys', 'Local buses included'],\r
      cta: 'Choose Valley',\r
    },\r
    {\r
      name: 'Alpine',\r
      monthly: 85,\r
      yearly: 68,\r
      description: 'All valley lines + Grindelwald',\r
      features: ['Unlimited rail travel', 'Eiger Express gondola'],\r
      cta: 'Choose Alpine',\r
      featured: true,\r
    },\r
    {\r
      name: 'Expedition',\r
      monthly: 145,\r
      yearly: 116,\r
      description: 'Entire network to Jungfraujoch',\r
      features: ['All Alpine benefits', '2 summit trips per month'],\r
      cta: 'Choose Expedition',\r
    },\r
  ],\r
  currency = '$',\r
  yearlyNote = 'Save 20%',\r
  defaultPeriod = 'monthly',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#d63822',\r
  className = '',\r
}: OdometerPricingProps) {\r
  const [yearly, setYearly] = useState(defaultPeriod === 'yearly');\r
  return (\r
    <section\r
      className={\`odometer-pricing \${className}\`}\r
      data-theme={theme}\r
      style={\r
        {\r
          '--op-accent': \`var(--cg-accent, \${accent})\`,\r
          '--cg-decoration': decoration === 'none' ? 'none' : undefined,\r
        } as CSSProperties\r
      }\r
    >\r
      <div className="op-board">\r
        <header>\r
          <div className="op-brand">\r
            <svg aria-hidden="true" viewBox="0 0 82 40">\r
              <path\r
                fill="currentColor"\r
                d="M0 40 23 0h12L12 40zm18 0L41 0h12L30 40zm18 0L59 0l23 40H69L59 22 49 40Z"\r
              />\r
            </svg>\r
            {eyebrow}\r
          </div>\r
          <span aria-hidden="true">46° 41′ N &nbsp; 07° 52′ E</span>\r
        </header>\r
        <div className="op-mast">\r
          <h2>{title}</h2>\r
          <div className="op-switch" role="group" aria-label="Billing period">\r
            {['Monthly', 'Yearly'].map((period, i) => (\r
              <button key={period} type="button" aria-pressed={yearly === !!i} onClick={() => setYearly(!!i)}>\r
                {period}\r
                {i === 1 && yearlyNote && <small>{yearlyNote}</small>}\r
              </button>\r
            ))}\r
          </div>\r
        </div>\r
        <div className="op-view" aria-hidden="true">\r
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=85" alt="" />\r
          <span>Jungfraujoch &nbsp; 3,454 m</span>\r
        </div>\r
        {text && <p className="op-route">{text}</p>}\r
        <div aria-live="polite">\r
          {plans.map((p, i) => {\r
            const price = yearly ? p.yearly : p.monthly;\r
            return (\r
              <article key={p.name} data-featured={p.featured || undefined}>\r
                <span className="op-index" aria-hidden="true">\r
                  {String(i + 1).padStart(2, '0')}\r
                </span>\r
                <div className="op-name">\r
                  <h3>{p.name}</h3>\r
                  {p.description && <p>{p.description}</p>}\r
                </div>\r
                <ul>\r
                  {p.features?.map((f) => (\r
                    <li key={f}>{f}</li>\r
                  ))}\r
                </ul>\r
                <div\r
                  className="op-price"\r
                  aria-label={currency + price + ' per month billed ' + (yearly ? 'yearly' : 'monthly')}\r
                  role="img"\r
                >\r
                  <b>{currency}</b>\r
                  <Odometer\r
                    value={price}\r
                    width={String(Math.max(0, Math.round(p.monthly), Math.round(p.yearly))).length}\r
                  />\r
                  <small>/mo</small>\r
                </div>\r
                <div className="op-stub">\r
                  {p.cta && (\r
                    <a href={p.href || '#'}>\r
                      {p.cta}\r
                      <span aria-hidden="true">↗</span>\r
                    </a>\r
                  )}\r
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