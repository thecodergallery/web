var e=`import { useState, type CSSProperties } from 'react';\r
\r
// Scoped theme, container queries and motion.\r
const styles = \`@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;500;600&display=swap');\r
.odometer-pricing-tw {\r
  --paper: var(--cg-bg, #f3efdf);\r
  --ink: var(--cg-fg, #20231f);\r
  --face: var(--cg-font-display, var(--cg-font-body, 'Archivo Black', sans-serif));\r
  background: var(--paper);\r
  color: var(--ink);\r
  font-family: var(--cg-font-body, 'IBM Plex Mono', monospace);\r
  &[data-theme='dark'] {\r
    --paper: var(--cg-bg, #162420);\r
    --ink: var(--cg-fg, #f3efdf);\r
  }\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(h2, h3, p, ul) {\r
    margin: 0;\r
    padding: 0;\r
  }\r
  & :is(h2, h3) {\r
    font: 400 9.8cqi/0.98 var(--face);\r
    letter-spacing: -0.065em;\r
    overflow-wrap: anywhere;\r
  }\r
  & :focus-visible {\r
    outline: 3px solid var(--op-accent);\r
    outline-offset: 3px;\r
  }\r
  & header {\r
    border-bottom: 3px solid;\r
  }\r
  & .op-switch {\r
    border: 1.5px solid;\r
  }\r
  & button {\r
    font: inherit;\r
    font-weight: 600;\r
    background: none;\r
    border: none;\r
  }\r
  & button[aria-pressed='true'] {\r
    background: var(--ink);\r
    color: var(--paper);\r
  }\r
  & button small {\r
    margin-left: 1em;\r
    font-size: 0.8em;\r
    border-bottom: 1px solid;\r
  }\r
  & .op-view {\r
    display: var(--cg-decoration, block);\r
    background: #365c49;\r
  }\r
  & img {\r
    filter: grayscale(1) contrast(1.25);\r
  }\r
  & .op-view span {\r
    position: absolute;\r
    bottom: 0;\r
    right: 0;\r
    background: var(--paper);\r
    padding: 0.6em 1em 0.4em;\r
    font-size: 0.85em;\r
  }\r
  & .op-route {\r
    padding: 1em 0;\r
  }\r
  & article {\r
    border-top: 2px solid;\r
  }\r
  & article:last-child {\r
    border-bottom: 2px solid;\r
  }\r
  & article[data-featured] {\r
    background: color-mix(in srgb, var(--op-accent) 84%, #111);\r
    color: var(--cg-accent-fg, #fffaf0);\r
    border-color: var(--ink);\r
  }\r
  & article[data-featured] a:focus-visible {\r
    outline-color: currentColor;\r
  }\r
  & h3 {\r
    font-size: 3.35cqi;\r
    letter-spacing: -0.065em;\r
  }\r
  & .op-name p {\r
    margin-top: 0.65em;\r
  }\r
  & .op-price b {\r
    font-size: 1.6em;\r
  }\r
  & .odometer-pricing__number {\r
    font: 400 4.4cqi/1 var(--face);\r
  }\r
  & [data-blank] {\r
    width: 0;\r
  }\r
  & .odometer-pricing__wheel {\r
    transform: translateY(calc(-1em * var(--op-d)));\r
    transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.18, 1.04) calc(var(--op-i) * 75ms);\r
  }\r
  & .odometer-pricing__wheel span {\r
    height: 1em;\r
    text-align: center;\r
  }\r
  & .op-stub {\r
    border-left: 2px dashed;\r
  }\r
  & a:hover {\r
    text-decoration: underline;\r
  }\r
  & a span {\r
    font-size: 1.6em;\r
  }\r
  @container (max-width:900px) {\r
    & .op-board {\r
      padding: 6cqi 5cqi;\r
    }\r
    & header > span {\r
      display: none;\r
    }\r
    & .op-mast {\r
      display: block;\r
      padding: 6cqi 0;\r
    }\r
    & h2 {\r
      font-size: 12.4cqi;\r
    }\r
    & .op-switch {\r
      margin-top: 1.3em;\r
    }\r
    & button {\r
      flex: auto;\r
    }\r
    & .op-view {\r
      height: 34cqi;\r
    }\r
    & article {\r
      grid-template-columns: 60% 40%;\r
      padding: 1.35em 1em;\r
      row-gap: 1em;\r
    }\r
    & .op-index {\r
      display: none;\r
    }\r
    & .op-name {\r
      padding: 0;\r
    }\r
    & h3 {\r
      font-size: 6.8cqi;\r
    }\r
    & ul {\r
      grid-row: 2;\r
      grid-column: 1/-1;\r
    }\r
    & .odometer-pricing__number {\r
      font-size: 9cqi;\r
    }\r
    & .op-price {\r
      justify-content: end;\r
    }\r
    & .op-price b {\r
      font-size: 1.15em;\r
    }\r
    & .op-stub {\r
      grid-column: 1/-1;\r
      border: 0;\r
      border-top: 1px dashed;\r
      padding: 0.7em 0 0;\r
    }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    & .odometer-pricing__wheel {\r
      transition: none;\r
    }\r
  }\r
}\`;\r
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
    <span className="odometer-pricing__number flex" aria-hidden="true">\r
      {Array.from(text).map((c, i) => (\r
        <span\r
          key={i}\r
          className="odometer-pricing__col [height:1em] overflow-hidden"\r
          data-blank={c === ' ' || undefined}\r
          style={{ '--op-i': i } as CSSProperties}\r
        >\r
          <span\r
            className="odometer-pricing__wheel grid"\r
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
      className={\`odometer-pricing-tw [container-type:inline-size] leading-[normal] \${className}\`}\r
      data-theme={theme}\r
      style={\r
        {\r
          '--op-accent': \`var(--cg-accent, \${accent})\`,\r
          '--cg-decoration': decoration === 'none' ? 'none' : undefined,\r
        } as CSSProperties\r
      }\r
    >\r
      <style>{styles}</style>\r
      <div className="op-board [padding:2.3cqi_4cqi_4cqi] [font-size:clamp(13px,_1cqi,_18px)]">\r
        <header className="flex items-center justify-between [padding-bottom:1.25em] font-semibold">\r
          <div className="op-brand flex items-center justify-between">\r
            <svg\r
              className="[width:3.5em] [color:var(--op-accent)] [margin-right:1em]"\r
              aria-hidden="true"\r
              viewBox="0 0 82 40"\r
            >\r
              <path fill="currentColor" d="M0 40 23 0h12L12 40zm18 0L41 0h12L30 40zm18 0L59 0l23 40H69L59 22 49 40Z" />\r
            </svg>\r
            {eyebrow}\r
          </div>\r
          <span aria-hidden="true">46° 41′ N &nbsp; 07° 52′ E</span>\r
        </header>\r
        <div className="op-mast flex items-center justify-between [padding:2cqi_0] [gap:1em]">\r
          <h2>{title}</h2>\r
          <div\r
            className="op-switch flex items-center justify-between flex-none"\r
            role="group"\r
            aria-label="Billing period"\r
          >\r
            {['Monthly', 'Yearly'].map((period, i) => (\r
              <button\r
                className="cursor-pointer text-inherit [padding:0.95em_1.2em]"\r
                key={period}\r
                type="button"\r
                aria-pressed={yearly === !!i}\r
                onClick={() => setYearly(!!i)}\r
              >\r
                {period}\r
                {i === 1 && yearlyNote && <small>{yearlyNote}</small>}\r
              </button>\r
            ))}\r
          </div>\r
        </div>\r
        <div className="op-view [height:16cqi] relative" aria-hidden="true">\r
          <img\r
            className="w-full h-full object-cover [object-position:50%_40%] [mix-blend-mode:luminosity]"\r
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=85"\r
            alt=""\r
          />\r
          <span>Jungfraujoch &nbsp; 3,454 m</span>\r
        </div>\r
        {text && <p className="op-route [font-size:0.9em]">{text}</p>}\r
        <div aria-live="polite">\r
          {plans.map((p, i) => {\r
            const price = yearly ? p.yearly : p.monthly;\r
            return (\r
              <article\r
                className="grid items-center [grid-template-columns:6%_31%_24%_21%_18%] [overflow-wrap:anywhere]"\r
                key={p.name}\r
                data-featured={p.featured || undefined}\r
              >\r
                <span className="op-index [align-self:start] [padding:2em_0_0_1em]" aria-hidden="true">\r
                  {String(i + 1).padStart(2, '0')}\r
                </span>\r
                <div className="op-name [padding:2em_0.5em_2em_0]">\r
                  <h3>{p.name}</h3>\r
                  {p.description && <p>{p.description}</p>}\r
                </div>\r
                <ul className="list-none [line-height:1.7]">\r
                  {p.features?.map((f) => (\r
                    <li key={f}>{f}</li>\r
                  ))}\r
                </ul>\r
                <div\r
                  className="op-price flex items-center justify-center [gap:0.25em]"\r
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
                <div className="op-stub [align-self:stretch] grid items-center [padding:1em]">\r
                  {p.cta && (\r
                    <a\r
                      className="flex items-center justify-between text-inherit no-underline font-semibold [gap:0.5em]"\r
                      href={p.href || '#'}\r
                    >\r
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