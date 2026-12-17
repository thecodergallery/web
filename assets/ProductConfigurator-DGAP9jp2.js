var e=`import { useEffect, useId, useMemo, useRef, useState } from 'react';\r
import './ProductConfigurator.css';\r
\r
const toCents = (n) => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 100) : 0);\r
\r
/**\r
 * Pure price maths: base price plus the price change of each chosen option.\r
 * Deterministic, no DOM, money summed in whole cents.\r
 */\r
// oxlint-disable-next-line react/only-export-components -- the price maths is public so it can be tested and reused\r
export function priceFor(selection, options, base = 0) {\r
  const lines = [];\r
  const missing = [];\r
  const unavailable = [];\r
  const start = Math.max(0, toCents(base));\r
  let sum = start;\r
  for (const g of options) {\r
    if (!g.options.length) continue;\r
    const chosen = Object.prototype.hasOwnProperty.call(selection, g.id) ? selection[g.id] : undefined;\r
    const o = chosen === undefined ? undefined : g.options.find((x) => x.id === chosen);\r
    if (!o) {\r
      missing.push(g.id);\r
      continue;\r
    }\r
    if (o.soldOut) unavailable.push(g.id);\r
    const a = toCents(o.price);\r
    sum += a;\r
    lines.push({ group: g.id, option: o.id, amount: a / 100 });\r
  }\r
  return {\r
    base: start / 100,\r
    lines,\r
    total: Math.max(0, sum) / 100,\r
    complete: missing.length === 0 && unavailable.length === 0,\r
    missing,\r
    unavailable,\r
  };\r
}\r
\r
/**\r
 * ProductConfigurator — a product section: pick colour, material and size in\r
 * native radio groups and a hand-drawn SVG lamp recolours, changes its finish\r
 * and grows to the chosen size while the price and summary update. Sold-out\r
 * options stay visible with their reason. Add to cart is your callback. Mauve\r
 * accent, zero dependencies besides React.\r
 */\r
\r
/** Sample groups and prices for an invented lamp: replace them with your own. */\r
const SAMPLE_GROUPS = [\r
  {\r
    id: 'shade',\r
    label: 'Shade colour',\r
    display: 'swatch',\r
    options: [\r
      { id: 'clay', name: 'Clay', swatch: '#C46A4A', look: { shade: '#C46A4A' } },\r
      { id: 'sage', name: 'Sage', swatch: '#8DA487', look: { shade: '#8DA487' } },\r
      { id: 'ink', name: 'Ink', swatch: '#2E3442', price: 10, look: { shade: '#2E3442' } },\r
      { id: 'oat', name: 'Oat', swatch: '#E4D6BE', look: { shade: '#E4D6BE' } },\r
      {\r
        id: 'saffron',\r
        name: 'Saffron',\r
        swatch: '#DFA436',\r
        price: 10,\r
        soldOut: true,\r
        reason: 'Back in stock in April',\r
        look: { shade: '#DFA436' },\r
      },\r
      { id: 'rose', name: 'Rose', swatch: '#D7959C', look: { shade: '#D7959C' } },\r
    ],\r
  },\r
  {\r
    id: 'material',\r
    label: 'Base material',\r
    display: 'tile',\r
    options: [\r
      {\r
        id: 'oak',\r
        name: 'Oiled oak',\r
        detail: 'Warm, light grain',\r
        look: { base: '#C49A6C', trim: '#3A302A', finish: 'wood' },\r
      },\r
      {\r
        id: 'walnut',\r
        name: 'Walnut',\r
        detail: 'Dark, tight grain',\r
        price: 40,\r
        look: { base: '#6B4A33', trim: '#2B2421', finish: 'wood' },\r
      },\r
      {\r
        id: 'brass',\r
        name: 'Brushed brass',\r
        detail: 'Matching brass stem',\r
        price: 65,\r
        look: { base: '#C9A45C', trim: '#C9A45C', finish: 'metal' },\r
      },\r
      {\r
        id: 'concrete',\r
        name: 'Concrete',\r
        detail: 'Cast by hand, each one varies',\r
        price: 20,\r
        look: { base: '#9A9893', trim: '#2F2F2F', finish: 'stone' },\r
      },\r
      {\r
        id: 'marble',\r
        name: 'White marble',\r
        detail: 'Polished stone',\r
        price: 90,\r
        soldOut: true,\r
        reason: 'Quarry delay, no restock date yet',\r
        look: { base: '#E9E6E1', trim: '#B9B5AE', finish: 'stone' },\r
      },\r
    ],\r
  },\r
  {\r
    id: 'size',\r
    label: 'Size',\r
    display: 'size',\r
    options: [\r
      { id: 's', name: 'Small', detail: '32 cm tall', price: -30, look: { scale: 0.74 } },\r
      { id: 'm', name: 'Medium', detail: '42 cm tall', look: { scale: 0.87 } },\r
      { id: 'l', name: 'Large', detail: '55 cm tall', price: 70, look: { scale: 1 } },\r
    ],\r
  },\r
];\r
\r
/** Starting choice of the sample: the middle size. */\r
const SAMPLE_SELECTION = { shade: 'clay', material: 'oak', size: 'm' };\r
\r
const BASE_LOOK = { shade: '#C46A4A', base: '#C49A6C', trim: '#3A302A', finish: 'matte', scale: 0.87 };\r
\r
function startSelection(groups, wanted) {\r
  const out = {};\r
  for (const g of groups) {\r
    const w = wanted?.[g.id];\r
    const pick = g.options.find((o) => o.id === w && !o.soldOut) ?? g.options.find((o) => !o.soldOut);\r
    if (pick) out[g.id] = pick.id;\r
  }\r
  return out;\r
}\r
\r
const CHECK = (\r
  <svg\r
    viewBox="0 0 16 16"\r
    width="12"\r
    height="12"\r
    fill="none"\r
    stroke="currentColor"\r
    strokeWidth="2.4"\r
    strokeLinecap="round"\r
    strokeLinejoin="round"\r
    aria-hidden="true"\r
  >\r
    <path d="m3.5 8.5 3 3 6-7" />\r
  </svg>\r
);\r
\r
/** @param {Record<string, any>} props */\r
export default function ProductConfigurator({\r
  eyebrow,\r
  name = 'Halden table lamp',\r
  text = 'A small lamp for a reading corner, made to order. Pick a shade, a base and a size: the drawing and the price follow along.',\r
  basePrice = 189,\r
  groups = SAMPLE_GROUPS,\r
  defaultSelection,\r
  currency = 'USD',\r
  locale = 'en-US',\r
  note,\r
  addLabel = 'Add to cart',\r
  onChange,\r
  onAddToCart,\r
  height,\r
  theme = 'dark',\r
  accent = '#D99BC6',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const uid = useId();\r
  const sid = 'pcf' + uid.replace(/[^\\w-]/g, '');\r
  const titleId = uid + '-title';\r
  const sample = groups === SAMPLE_GROUPS;\r
  const shownEyebrow = eyebrow ?? (sample ? 'Sample product' : '');\r
  const shownNote =\r
    note ??\r
    (sample ? 'Sample product and sample prices, for demonstration only. Free delivery and tax are not included.' : '');\r
  const list = useMemo(() => groups.filter((g) => g.options.length > 0), [groups]);\r
\r
  const [selection, setSelection] = useState(() =>\r
    startSelection(list, defaultSelection ?? (sample ? SAMPLE_SELECTION : undefined)),\r
  );\r
  const [lit, setLit] = useState(true);\r
  const [cart, setCart] = useState({ state: 'idle', text: '' });\r
  const [said, setSaid] = useState('');\r
  const alive = useRef(true);\r
  const touched = useRef(false);\r
\r
  // Only choices that still exist and are in stock count; anything else falls back to the first in-stock option.\r
  const sel = useMemo(() => startSelection(list, selection), [list, selection]);\r
  const price = useMemo(() => priceFor(sel, list, basePrice), [sel, list, basePrice]);\r
\r
  const fmt = useMemo(() => {\r
    const whole = new Intl.NumberFormat(locale, {\r
      style: 'currency',\r
      currency,\r
      minimumFractionDigits: 0,\r
      maximumFractionDigits: 0,\r
    });\r
    const exact = new Intl.NumberFormat(locale, {\r
      style: 'currency',\r
      currency,\r
      minimumFractionDigits: 2,\r
      maximumFractionDigits: 2,\r
    });\r
    return (n) => (Number.isInteger(n) ? whole : exact).format(n);\r
  }, [locale, currency]);\r
  const delta = (n) => {\r
    const v = toCents(n) / 100;\r
    if (v === 0) return 'Included';\r
    return (v > 0 ? '+' : '−') + fmt(Math.abs(v));\r
  };\r
\r
  const chosen = list.flatMap((g) => {\r
    const o = g.options.find((x) => x.id === sel[g.id]);\r
    return o ? [{ g, o }] : [];\r
  });\r
  const look = { ...BASE_LOOK };\r
  for (const { o } of chosen) {\r
    const l = o.look;\r
    if (!l) continue;\r
    if (l.shade) look.shade = l.shade;\r
    if (l.base) look.base = l.base;\r
    if (l.trim) look.trim = l.trim;\r
    if (l.finish) look.finish = l.finish;\r
    if (typeof l.scale === 'number' && Number.isFinite(l.scale)) look.scale = Math.min(1, Math.max(0.5, l.scale));\r
  }\r
  const summary = chosen\r
    .map(\r
      ({ g, o }) =>\r
        o.name + ' (' + g.label.toLowerCase() + (o.detail && g.display === 'size' ? ', ' + o.detail : '') + ')',\r
    )\r
    .join(', ');\r
  const gaps = list.filter((g) => price.missing.includes(g.id) || price.unavailable.includes(g.id));\r
  const blocked = list.length > 0 && !price.complete;\r
\r
  useEffect(() => {\r
    alive.current = true;\r
    return () => {\r
      alive.current = false;\r
    };\r
  }, []);\r
\r
  // Polite price announcement shortly after a change (never on load).\r
  const sentence = 'Total ' + fmt(price.total) + (summary ? '. ' + summary + '.' : '.');\r
  useEffect(() => {\r
    if (!touched.current) return undefined;\r
    const t = window.setTimeout(() => setSaid(sentence), 450);\r
    return () => window.clearTimeout(t);\r
  }, [sentence]);\r
\r
  const pick = (groupId, optionId) => {\r
    touched.current = true;\r
    const next = { ...sel, [groupId]: optionId };\r
    setSelection(next);\r
    if (cart.state !== 'busy') setCart({ state: 'idle', text: '' });\r
    onChange?.(next, priceFor(next, list, basePrice));\r
  };\r
\r
  const submit = (e) => {\r
    e.preventDefault();\r
    if (blocked || cart.state === 'busy') return;\r
    const what = summary ? ': ' + summary : '';\r
    if (!onAddToCart) {\r
      setCart({\r
        state: 'demo',\r
        text: 'Sample only, no cart is connected. Your choice' + what + ', ' + fmt(price.total) + '.',\r
      });\r
      return;\r
    }\r
    let r;\r
    try {\r
      r = onAddToCart(sel, price);\r
    } catch {\r
      setCart({ state: 'error', text: 'Could not add it to the cart. Please try again.' });\r
      return;\r
    }\r
    if (r instanceof Promise) {\r
      setCart({ state: 'busy', text: 'Adding to cart…' });\r
      r.then(\r
        () => alive.current && setCart({ state: 'done', text: 'Added to cart' + what + '.' }),\r
        () => alive.current && setCart({ state: 'error', text: 'Could not add it to the cart. Please try again.' }),\r
      );\r
    } else setCart({ state: 'done', text: 'Added to cart' + what + '.' });\r
  };\r
\r
  // Enter on an option must not add to cart (browsers submit a form on Enter in a radio).\r
  const onFormKey = (e) => {\r
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement && e.target.type === 'radio') e.preventDefault();\r
  };\r
\r
  const vars = { '--pcf-accent-prop': accent, minHeight: height };\r
  const stageVars = {\r
    '--pcf-shade': look.shade,\r
    '--pcf-base': look.base,\r
    '--pcf-trim': look.trim,\r
    '--pcf-scale': look.scale,\r
  };\r
  const previewLabel = 'Preview of the ' + (name || 'product') + (summary ? ': ' + summary : '');\r
\r
  return (\r
    <section\r
      className={'cg-pcf ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={name ? titleId : undefined}\r
      aria-label={name ? undefined : 'Product configurator'}\r
    >\r
      <div className="cg-pcf__glow" aria-hidden="true" />\r
      <div className="cg-pcf__inner">\r
        <div className="cg-pcf__grid">\r
          <div className="cg-pcf__stage-wrap">\r
            <figure className="cg-pcf__stage" data-finish={look.finish} data-lit={lit || undefined} style={stageVars}>\r
              <svg className="cg-pcf__svg" viewBox="0 0 320 400" role="img" aria-label={previewLabel}>\r
                <defs>\r
                  <pattern id={sid + '-wood'} width="26" height="9" patternUnits="userSpaceOnUse">\r
                    <path\r
                      d="M0 4.5c6.5-3 13 3 19.5 0S26 3 26 4.5"\r
                      fill="none"\r
                      stroke="#000"\r
                      strokeOpacity="0.22"\r
                      strokeWidth="1.1"\r
                    />\r
                  </pattern>\r
                  <pattern id={sid + '-stone'} width="11" height="11" patternUnits="userSpaceOnUse">\r
                    <circle cx="2.5" cy="3" r="0.9" fill="#000" fillOpacity="0.22" />\r
                    <circle cx="8" cy="8" r="0.7" fill="#fff" fillOpacity="0.28" />\r
                    <circle cx="7" cy="2" r="0.5" fill="#000" fillOpacity="0.16" />\r
                  </pattern>\r
                  <linearGradient id={sid + '-metal'} x1="0" x2="1" y1="0" y2="0">\r
                    <stop offset="0" stopColor="#fff" stopOpacity="0" />\r
                    <stop offset="0.32" stopColor="#fff" stopOpacity="0.5" />\r
                    <stop offset="0.44" stopColor="#fff" stopOpacity="0" />\r
                    <stop offset="1" stopColor="#000" stopOpacity="0.25" />\r
                  </linearGradient>\r
                  <linearGradient id={sid + '-form'} x1="0" x2="1" y1="0" y2="0">\r
                    <stop offset="0" stopColor="#fff" stopOpacity="0.2" />\r
                    <stop offset="0.45" stopColor="#fff" stopOpacity="0" />\r
                    <stop offset="1" stopColor="#000" stopOpacity="0.32" />\r
                  </linearGradient>\r
                  <linearGradient id={sid + '-cone'} x1="0" x2="0" y1="0" y2="1">\r
                    <stop offset="0" stopColor="#ffd9a3" stopOpacity="0.55" />\r
                    <stop offset="1" stopColor="#ffd9a3" stopOpacity="0" />\r
                  </linearGradient>\r
                  <radialGradient id={sid + '-halo'}>\r
                    <stop offset="0" stopColor="#ffe2b8" stopOpacity="0.6" />\r
                    <stop offset="1" stopColor="#ffe2b8" stopOpacity="0" />\r
                  </radialGradient>\r
                </defs>\r
                <g className="cg-pcf__lamp">\r
                  <ellipse\r
                    className="cg-pcf__light"\r
                    cx="160"\r
                    cy="128"\r
                    rx="150"\r
                    ry="120"\r
                    fill={'url(#' + sid + '-halo)'}\r
                  />\r
                  <path\r
                    className="cg-pcf__light"\r
                    d="M66 186 L254 186 L306 374 L14 374 Z"\r
                    fill={'url(#' + sid + '-cone)'}\r
                  />\r
                  <ellipse className="cg-pcf__shadow" cx="160" cy="374" rx="92" ry="10" />\r
                  <g className="cg-pcf__ruler">\r
                    <path d="M298 66 V374 M290 66 H306 M290 374 H306 M294 143 H302 M294 220 H302 M294 297 H302" />\r
                  </g>\r
                  <rect className="cg-pcf__stem" x="155" y="150" width="10" height="184" rx="5" />\r
                  <circle className="cg-pcf__bulb" cx="160" cy="170" r="15" />\r
                  <rect className="cg-pcf__base" x="98" y="330" width="124" height="42" rx="11" />\r
                  <rect\r
                    className="cg-pcf__tex"\r
                    data-k="wood"\r
                    x="98"\r
                    y="330"\r
                    width="124"\r
                    height="42"\r
                    rx="11"\r
                    fill={'url(#' + sid + '-wood)'}\r
                  />\r
                  <rect\r
                    className="cg-pcf__tex"\r
                    data-k="stone"\r
                    x="98"\r
                    y="330"\r
                    width="124"\r
                    height="42"\r
                    rx="11"\r
                    fill={'url(#' + sid + '-stone)'}\r
                  />\r
                  <rect\r
                    className="cg-pcf__tex"\r
                    data-k="metal"\r
                    x="98"\r
                    y="330"\r
                    width="124"\r
                    height="42"\r
                    rx="11"\r
                    fill={'url(#' + sid + '-metal)'}\r
                  />\r
                  <ellipse cx="160" cy="333" rx="58" ry="6" fill="#fff" fillOpacity="0.16" />\r
                  <path className="cg-pcf__shade" d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" />\r
                  <path d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" fill={'url(#' + sid + '-form)'} />\r
                  <ellipse className="cg-pcf__rim" cx="160" cy="184" rx="96" ry="11" />\r
                </g>\r
              </svg>\r
              <figcaption className="cg-pcf__caption">\r
                <span>{summary || 'No options chosen'}</span>\r
              </figcaption>\r
            </figure>\r
            <button type="button" className="cg-pcf__ghost-btn" aria-pressed={lit} onClick={() => setLit((v) => !v)}>\r
              <svg\r
                viewBox="0 0 24 24"\r
                width="18"\r
                height="18"\r
                fill="none"\r
                stroke="currentColor"\r
                strokeWidth="2"\r
                strokeLinecap="round"\r
                strokeLinejoin="round"\r
                aria-hidden="true"\r
              >\r
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />\r
              </svg>\r
              Lamp light\r
            </button>\r
          </div>\r
\r
          <form className="cg-pcf__form" onSubmit={submit} onKeyDown={onFormKey} noValidate>\r
            <header className="cg-pcf__head">\r
              {shownEyebrow && <p className="cg-pcf__eyebrow">{shownEyebrow}</p>}\r
              {name && (\r
                <h2 id={titleId} className="cg-pcf__title">\r
                  {name}\r
                </h2>\r
              )}\r
              {text && <p className="cg-pcf__text">{text}</p>}\r
            </header>\r
\r
            {list.length === 0 && (\r
              <p className="cg-pcf__empty">This product comes in one version, no options to choose.</p>\r
            )}\r
\r
            {list.map((g) => {\r
              const current = g.options.find((o) => o.id === sel[g.id]);\r
              const display = g.display ?? 'tile';\r
              return (\r
                <fieldset key={g.id} className="cg-pcf__group" data-display={display}>\r
                  <legend className="cg-pcf__legend">\r
                    <span className="cg-pcf__legend-label">{g.label}</span>\r
                    <span className="cg-pcf__legend-value" aria-hidden="true">\r
                      {current ? current.name : 'None available'}\r
                    </span>\r
                  </legend>\r
                  <div className="cg-pcf__options">\r
                    {g.options.map((o) => {\r
                      const rid = uid + '-' + g.id + '-' + o.id;\r
                      const why = o.soldOut ? rid + '-why' : undefined;\r
                      return (\r
                        <label key={o.id} className="cg-pcf__opt" data-sold={o.soldOut || undefined}>\r
                          <input\r
                            className="cg-pcf__radio"\r
                            type="radio"\r
                            name={uid + '-' + g.id}\r
                            value={o.id}\r
                            checked={sel[g.id] === o.id}\r
                            disabled={o.soldOut}\r
                            aria-describedby={why}\r
                            onChange={() => pick(g.id, o.id)}\r
                          />\r
                          {display === 'swatch' && (\r
                            <span\r
                              className="cg-pcf__swatch"\r
                              style={{ background: o.swatch ?? 'transparent' }}\r
                              aria-hidden="true"\r
                            />\r
                          )}\r
                          <span className="cg-pcf__opt-body">\r
                            <span className="cg-pcf__opt-name">{o.name}</span>\r
                            {o.detail && <span className="cg-pcf__opt-detail">{o.detail}</span>}\r
                            {o.soldOut ? (\r
                              <span id={why} className="cg-pcf__sold">\r
                                Sold out{o.reason ? ': ' + o.reason : ''}\r
                              </span>\r
                            ) : display !== 'swatch' || toCents(o.price) !== 0 ? (\r
                              <span className="cg-pcf__opt-price">{delta(o.price)}</span>\r
                            ) : null}\r
                          </span>\r
                          <span className="cg-pcf__check" aria-hidden="true">\r
                            {CHECK}\r
                          </span>\r
                        </label>\r
                      );\r
                    })}\r
                  </div>\r
                </fieldset>\r
              );\r
            })}\r
\r
            <div className="cg-pcf__total">\r
              <dl className="cg-pcf__lines">\r
                <div className="cg-pcf__line">\r
                  <dt>Base price</dt>\r
                  <dd>{fmt(price.base)}</dd>\r
                </div>\r
                {price.lines\r
                  .filter((l) => l.amount !== 0)\r
                  .map((l) => {\r
                    const g = list.find((x) => x.id === l.group);\r
                    const o = g?.options.find((x) => x.id === l.option);\r
                    return (\r
                      <div key={l.group} className="cg-pcf__line">\r
                        <dt>\r
                          {o?.name ?? l.option}\r
                          <small>{g?.label ?? l.group}</small>\r
                        </dt>\r
                        <dd>{delta(l.amount)}</dd>\r
                      </div>\r
                    );\r
                  })}\r
              </dl>\r
              <p className="cg-pcf__price">\r
                <span className="cg-pcf__price-label">Total</span>\r
                <span className="cg-pcf__price-num">{fmt(price.total)}</span>\r
              </p>\r
              {blocked && (\r
                <p className="cg-pcf__blocked">\r
                  {'Not available right now: ' +\r
                    gaps.map((g) => g.label.toLowerCase()).join(' and ') +\r
                    (gaps.length === 1 ? ' has' : ' have') +\r
                    ' no option in stock.'}\r
                </p>\r
              )}\r
              <button\r
                type="submit"\r
                className="cg-pcf__cta"\r
                disabled={blocked}\r
                aria-disabled={cart.state === 'busy' || undefined}\r
              >\r
                {cart.state === 'busy' ? 'Adding…' : addLabel}\r
                {!blocked && cart.state !== 'busy' && <span className="cg-pcf__cta-price"> · {fmt(price.total)}</span>}\r
              </button>\r
              <p className="cg-pcf__status" role="status" data-state={cart.state}>\r
                {cart.text}\r
              </p>\r
              {shownNote && <p className="cg-pcf__note">{shownNote}</p>}\r
            </div>\r
          </form>\r
        </div>\r
      </div>\r
      <p className="cg-pcf__sr" aria-live="polite" aria-atomic="true">\r
        {said}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};