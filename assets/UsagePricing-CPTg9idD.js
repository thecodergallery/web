var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './UsagePricing.css';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span
            key={'d' + (chars.length - i)}
            data-drum-col=""
            aria-hidden="true"
            style={{ '--d': on ? Number(c) : 0, '--i': i }}
          >
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

const cents = (n) => Math.round(n * 100);
const clean = (n) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : 0);

function rateCost(units, rate) {
  if (units <= 0) return 0;
  const per = rate.per && rate.per > 0 ? rate.per : 1;
  const tiers = rate.tiers && rate.tiers.length ? rate.tiers : [{ price: rate.price ?? 0 }];
  let cost = 0;
  let from = 0;
  for (const t of tiers) {
    if (units <= from) break;
    const to = t.upTo ?? Infinity;
    const n = Math.min(units, to) - from;
    if (n > 0) cost += (n / per) * clean(t.price);
    from = Math.max(from, to);
  }
  // Bounded tiers that run out: the last tier's price carries on.
  const last = tiers[tiers.length - 1];
  if (units > from && last) cost += ((units - from) / per) * clean(last.price);
  return cost;
}

/**
 * Pure price maths: per-plan totals for a usage and the recommended plan.
 * Deterministic, no DOM. Money is summed in whole cents.
 */
// oxlint-disable-next-line react/only-export-components -- the price maths is public so it can be tested and reused
export function priceFor(usage, plans) {
  const meters = new Set(Object.keys(usage));
  for (const p of plans) for (const k of Object.keys(p.rates ?? {})) meters.add(k);
  const quotes = plans.map((p) => {
    const lines = [];
    const over = [];
    let sum = cents(clean(p.base));
    for (const m of meters) {
      const used = clean(usage[m]);
      const limit = p.limits?.[m];
      if (typeof limit === 'number' && used > limit) over.push(m);
      const included = clean(p.included?.[m]);
      const billable = Math.max(0, used - included);
      const rate = p.rates?.[m];
      const amount = rate ? cents(rateCost(billable, rate)) : 0;
      sum += amount;
      if (rate || included) lines.push({ meter: m, used, included, billable, amount: amount / 100 });
    }
    const cap = typeof p.maxPrice === 'number' && p.maxPrice >= 0 ? cents(p.maxPrice) : Infinity;
    const custom = !!p.custom;
    return {
      id: p.id,
      name: p.name,
      custom,
      fits: over.length === 0,
      over,
      base: cents(clean(p.base)) / 100,
      lines,
      subtotal: sum / 100,
      total: custom ? null : Math.min(sum, cap) / 100,
      capped: !custom && sum > cap,
    };
  });
  let best = null;
  for (const q of quotes)
    if (q.fits && q.total !== null && (best === null || best.total === null || q.total < best.total)) best = q;
  if (!best) best = quotes.find((q) => q.fits && q.custom) ?? null;
  return { quotes, recommended: best ? best.id : null };
}

/**
 * UsagePricing — a pricing section driven by usage. Up to four native range
 * sliders (seats, API calls, storage…) feed a pure price function; the
 * monthly estimate slides to its new value, the best-fitting plan is
 * recommended with a line-by-line breakdown, and every plan is priced for the
 * same usage underneath. Raspberry accent, zero dependencies besides React.
 */

/** Sample meters: replace them with your own. */
const SAMPLE_METERS = [
  { id: 'seats', label: 'Team seats', unit: 'seats', unitOne: 'seat', min: 1, max: 50, step: 1, defaultValue: 5 },
  {
    id: 'calls',
    label: 'API calls per month',
    unit: 'calls',
    stops: [0, 10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000],
    defaultValue: 100_000,
  },
  { id: 'storage', label: 'Storage', unit: 'GB', stops: [1, 5, 10, 25, 50, 100, 250, 500, 1000], defaultValue: 25 },
];

/** Sample plans and prices, not real ones: replace them with your own. */
const SAMPLE_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    base: 0,
    description: 'One person, small projects.',
    included: { seats: 1, calls: 10_000, storage: 1 },
    rates: { calls: { per: 1000, price: 1 }, storage: { price: 0.5 } },
    limits: { seats: 1, calls: 250_000, storage: 25 },
    cta: 'Start for free',
    href: '#',
  },
  {
    id: 'team',
    name: 'Team',
    base: 29,
    description: 'Small teams shipping every week.',
    included: { seats: 3, calls: 100_000, storage: 25 },
    rates: {
      seats: { price: 10 },
      calls: { per: 1000, tiers: [{ upTo: 400_000, price: 0.6 }, { price: 0.4 }] },
      storage: { price: 0.25 },
    },
    limits: { seats: 25 },
    cta: 'Start with Team',
    href: '#',
  },
  {
    id: 'scale',
    name: 'Scale',
    base: 199,
    description: 'Heavy traffic and bigger teams.',
    included: { seats: 10, calls: 1_000_000, storage: 250 },
    rates: {
      seats: { price: 8 },
      calls: { per: 1000, tiers: [{ upTo: 4_000_000, price: 0.3 }, { price: 0.2 }] },
      storage: { price: 0.15 },
    },
    cta: 'Start with Scale',
    href: '#',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    base: 0,
    custom: true,
    description: 'Contracts, SSO and a named contact.',
    cta: 'Talk to sales',
    href: '#',
  },
];

const SVG = {
  viewBox: '0 0 24 24',
  width: 18,
  height: 18,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

function nearestIndex(stops, v) {
  let best = 0;
  stops.forEach((s, i) => {
    if (Math.abs(s - v) < Math.abs((stops[best] ?? 0) - v)) best = i;
  });
  return best;
}

function rangeOf(m) {
  if (m.stops && m.stops.length > 1) return { min: 0, max: m.stops.length - 1, step: 1, stops: m.stops };
  const min = m.min ?? 0;
  const max = Math.max(min + 1, m.max ?? 100);
  return { min, max, step: m.step && m.step > 0 ? m.step : 1, stops: null };
}

const clampTo = (r, v) => (r.stops ? (r.stops[nearestIndex(r.stops, v)] ?? 0) : Math.min(r.max, Math.max(r.min, v)));
const position = (r, v) => (r.stops ? nearestIndex(r.stops, v) : v);
/** 0–1 position of a value on the track (stops are evenly spaced). */
function fraction(r, v) {
  if (r.stops) {
    const s = r.stops;
    if (v <= (s[0] ?? 0)) return 0;
    for (let i = 1; i < s.length; i++) {
      const a = s[i - 1] ?? 0;
      const b = s[i] ?? 0;
      if (v <= b) return (i - 1 + (b > a ? (v - a) / (b - a) : 0)) / (s.length - 1);
    }
    return 1;
  }
  return Math.min(1, Math.max(0, (v - r.min) / (r.max - r.min)));
}

/** @param {Record<string, any>} props */
export default function UsagePricing({
  eyebrow = 'Pricing',
  title = 'Pay for what you use, nothing more.',
  text = 'Move the sliders to your expected usage. The estimate and the plan that fits best update as you go.',
  note,
  meters = SAMPLE_METERS,
  plans = SAMPLE_PLANS,
  currency = 'USD',
  locale = 'en-US',
  defaultUsage,
  onUsageChange,
  onChoose,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}) {
  const uid = useId();
  const list = useMemo(() => meters.slice(0, 4), [meters]);
  const [usage, setUsage] = useState(() => {
    const out = {};
    for (const m of list) out[m.id] = clampTo(rangeOf(m), defaultUsage?.[m.id] ?? m.defaultValue ?? m.min ?? 0);
    return out;
  });
  const value = (m) => usage[m.id] ?? clampTo(rangeOf(m), m.defaultValue ?? m.min ?? 0);
  const result = useMemo(() => priceFor(usage, plans), [usage, plans]);
  const rec = result.quotes.find((q) => q.id === result.recommended) ?? null;
  const recPlan = plans.find((p) => p.id === result.recommended) ?? null;
  const shownNote = note ?? (plans === SAMPLE_PLANS ? 'Sample pricing' : '');

  const fmt = useMemo(() => {
    const whole = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    const exact = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const plain = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    const compact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 });
    return {
      money: (n) => (Number.isInteger(n) ? whole : exact).format(n),
      parts: (n) => (Number.isInteger(n) ? whole : exact).formatToParts(n),
      count: (n) => (Math.abs(n) >= 10_000 ? compact : plain).format(n),
    };
  }, [locale, currency]);
  const amount = (m, n) => {
    const unit = n === 1 && m?.unitOne ? m.unitOne : m?.unit;
    return fmt.count(n) + (unit ? ' ' + unit : '');
  };
  const meterOf = (id) => list.find((m) => m.id === id);
  const labelOf = (id) => meterOf(id)?.label ?? id;
  /** 'Over the team seats, API calls per month and storage limits'. Names that start with an acronym keep their capitals. */
  const overText = (ids) => {
    const names = ids.map(labelOf).map((n) => (/^\\p{Lu}{2}/u.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1)));
    const last = names.pop();
    return 'Over the ' + (names.length ? names.join(', ') + ' and ' + last + ' limits' : last + ' limit');
  };

  const total = rec?.total ?? null;
  const figure = total === null ? (rec ? 'Custom' : '—') : fmt.money(total);

  // Polite announcement, only once the slider has been still for a moment.
  const [said, setSaid] = useState('');
  const sentence = rec
    ? rec.total === null
      ? 'No priced plan fits this usage. Recommended: ' + rec.name + ', custom pricing.'
      : 'Estimate ' + fmt.money(rec.total) + ' per month. Recommended plan: ' + rec.name + '.'
    : 'No plan fits this usage.';
  const touched = useRef(false);
  useEffect(() => {
    if (!touched.current) return;
    const t = window.setTimeout(() => setSaid(sentence), 700);
    return () => window.clearTimeout(t);
  }, [sentence]);

  // The figure slides in the direction of the change: up when it grows, down when it shrinks.
  const numRef = useRef(null);
  const ghostRef = useRef(null);
  const prev = useRef({ text: figure, total });
  useLayoutEffect(() => {
    const before = prev.current;
    prev.current = { text: figure, total };
    const num = numRef.current;
    const ghost = ghostRef.current;
    if (!num || !ghost || before.text === figure) return;
    if (typeof num.animate !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dir = (total ?? 0) >= (before.total ?? 0) ? 1 : -1;
    for (const a of [...num.getAnimations(), ...ghost.getAnimations()]) a.cancel();
    ghost.textContent = before.text;
    const ease = 'cubic-bezier(0.2,0.8,0.2,1)';
    ghost.animate(
      [
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(' + -dir * 55 + '%)', opacity: 0 },
      ],
      { duration: 360, easing: ease },
    );
    num.animate(
      [
        { transform: 'translateY(' + dir * 55 + '%)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 },
      ],
      { duration: 420, easing: ease },
    );
  }, [figure, total]);
  useEffect(() => {
    const num = numRef.current;
    const ghost = ghostRef.current;
    return () => {
      for (const a of [...(num?.getAnimations() ?? []), ...(ghost?.getAnimations() ?? [])]) a.cancel();
    };
  }, []);

  const set = (m, raw) => {
    const r = rangeOf(m);
    const v = r.stops ? (r.stops[Math.round(raw)] ?? 0) : clampTo(r, raw);
    touched.current = true;
    if (usage[m.id] === v) return;
    const next = { ...usage, [m.id]: v };
    setUsage(next);
    onUsageChange?.(next, priceFor(next, plans));
  };

  const vars = { '--upr-accent-prop': accent };
  const titleId = uid + '-t';
  const recHref = recPlan?.href;
  const ctaText = recPlan ? (recPlan.cta ?? 'Choose ' + recPlan.name) : '';

  return (
    <section
      id={id}
      data-mech="usage-pricing"
      className={'cg-upr ' + className}
      data-theme={theme}
      style={vars}
      aria-labelledby={titleId}
    >
      <header className="cg-upr__head">
        <div className="cg-upr__kicker">
          {eyebrow && <span className="cg-upr__eyebrow">{eyebrow}</span>}
          {shownNote && <span className="cg-upr__note">{shownNote}</span>}
        </div>
        <h2 id={titleId} className="cg-upr__title">
          {title}
        </h2>
        {text && <p className="cg-upr__text">{text}</p>}
      </header>

      <div className="cg-upr__grid">
        <div data-m="pane" className="cg-upr__meters" role="group" aria-label="Your usage">
          {list.length === 0 && (
            <p className="cg-upr__empty">No usage to set: the plans below are priced at their base.</p>
          )}
          {list.map((m) => {
            const r = rangeOf(m);
            const v = value(m);
            const id = uid + '-m-' + m.id;
            const inc = rec?.lines.find((l) => l.meter === m.id)?.included ?? 0;
            const incFrac = fraction(r, inc);
            const style = { '--upr-p': fraction(r, v), '--upr-inc': incFrac };
            const lo = r.stops ? (r.stops[0] ?? 0) : r.min;
            const hi = r.stops ? (r.stops[r.stops.length - 1] ?? 0) : r.max;
            return (
              <div key={m.id} className="cg-upr__meter" style={style}>
                <div className="cg-upr__meter-top">
                  <label htmlFor={id} className="cg-upr__label">
                    {m.label}
                  </label>
                  <output htmlFor={id} aria-live="off" className="cg-upr__value">
                    <MechDrum text={String(amount(m, v))} />
                  </output>
                </div>
                <div className="cg-upr__track">
                  <input
                    data-m="fader"
                    id={id}
                    className="cg-upr__range"
                    type="range"
                    min={r.min}
                    max={r.max}
                    step={r.step}
                    value={position(r, v)}
                    aria-valuetext={amount(m, v)}
                    onChange={(e) => set(m, Number(e.target.value))}
                  />
                  {rec && inc > 0 && incFrac > 0 && incFrac < 1 && <span className="cg-upr__inc" aria-hidden="true" />}
                </div>
                <div className="cg-upr__scale">
                  <span>{amount(m, lo)}</span>
                  {rec && inc > 0 && (
                    <span className="cg-upr__included">
                      {rec.name} includes {amount(m, inc)}
                    </span>
                  )}
                  <span>{amount(m, hi)}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div data-m="pane" className="cg-upr__quote">
          <p className="cg-upr__quote-label">Your monthly estimate</p>
          <p className="cg-upr__figure">
            <span className="cg-upr__clip">
              <span ref={numRef} className="cg-upr__num">
                <MechDrum text={figure} />
              </span>
              <span ref={ghostRef} className="cg-upr__ghost" aria-hidden="true" />
            </span>
            {total !== null && <span className="cg-upr__per">/ month</span>}
          </p>
          {rec ? (
            <p className="cg-upr__rec">
              <span data-m="tag" className="cg-upr__badge">
                <svg {...SVG}>
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                Recommended
              </span>
              <span className="cg-upr__rec-name">{rec.name}</span>
            </p>
          ) : (
            <p className="cg-upr__rec cg-upr__rec--none">
              {plans.length ? 'No plan fits this usage. Try lower numbers or contact us.' : 'No plans to show yet.'}
            </p>
          )}

          {rec && !rec.custom && (
            <dl className="cg-upr__lines">
              <div className="cg-upr__line">
                <dt>Base price</dt>
                <dd>{fmt.money(rec.base)}</dd>
              </div>
              {rec.lines.map((l) => {
                const m = meterOf(l.meter);
                return (
                  <div key={l.meter} className="cg-upr__line">
                    <dt>
                      {labelOf(l.meter)}
                      <small>
                        {l.billable > 0
                          ? amount(m, l.billable) + ' over ' + amount(m, l.included) + ' included'
                          : 'within ' + amount(m, l.included) + ' included'}
                      </small>
                    </dt>
                    <dd>{fmt.money(l.amount)}</dd>
                  </div>
                );
              })}
              {rec.capped && (
                <div className="cg-upr__line">
                  <dt>Spend cap</dt>
                  <dd>{'capped at ' + fmt.money(rec.total ?? 0)}</dd>
                </div>
              )}
            </dl>
          )}
          {rec?.custom && (
            <p className="cg-upr__custom">This much usage needs a custom contract. We will price it with you.</p>
          )}

          {recPlan &&
            (recHref ? (
              <a data-m="main" className="cg-upr__cta" href={recHref}>
                {ctaText}
                <svg {...SVG}>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </a>
            ) : (
              <button data-m="main" type="button" className="cg-upr__cta" onClick={() => onChoose?.(recPlan.id, usage)}>
                {ctaText}
                <svg {...SVG}>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </button>
            ))}
          <p className="cg-upr__fine">Prices exclude tax. Estimates update as you move the sliders.</p>
        </div>
      </div>

      {plans.length > 0 && (
        <div data-m="pane" className="cg-upr__ladder">
          <h3 className="cg-upr__ladder-title">Every plan at this usage</h3>
          <ul className="cg-upr__plans">
            {result.quotes.map((q) => {
              const best = q.id === result.recommended;
              const p = plans.find((x) => x.id === q.id);
              return (
                <li
                  data-m="slab"
                  key={q.id}
                  className="cg-upr__plan"
                  data-best={best || undefined}
                  data-fits={q.fits || undefined}
                >
                  <span className="cg-upr__plan-name">
                    {q.name}
                    {best && (
                      <span data-m="cap" className="cg-upr__plan-best">
                        <svg {...SVG} width={14} height={14}>
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                        Best fit
                      </span>
                    )}
                  </span>
                  {p?.description && <span className="cg-upr__plan-desc">{p.description}</span>}
                  <span className="cg-upr__plan-price">
                    {!q.fits ? (
                      <span className="cg-upr__plan-over">
                        <svg {...SVG} width={14} height={14}>
                          <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                        {overText(q.over)}
                      </span>
                    ) : q.total === null ? (
                      'Custom price'
                    ) : (
                      <>
                        {fmt.money(q.total)}
                        <small> / month</small>
                      </>
                    )}
                  </span>
                  {!best &&
                    p &&
                    (p.href || (onChoose && p.cta)) &&
                    (p.href ? (
                      <a className="cg-upr__plan-link" href={p.href}>
                        {p.cta ?? 'Choose ' + p.name}
                      </a>
                    ) : (
                      <button type="button" className="cg-upr__plan-link" onClick={() => onChoose?.(p.id, usage)}>
                        {p.cta ?? 'Choose ' + p.name}
                      </button>
                    ))}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="cg-upr__sr" role="status" aria-live="polite" aria-atomic="true">
        {said}
      </p>
    </section>
  );
}
`;export{e as default};