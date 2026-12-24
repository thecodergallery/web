var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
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
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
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

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='usage-pricing'] {
  --m-a: var(--upr-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='usage-pricing'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Fader: a ridged block on a slider. */
[data-mech] [data-m~='fader']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 28px;
  border: 1px solid var(--m-rim);
  border-radius: 5px;
  background: linear-gradient(90deg, transparent 7px, var(--m-a) 7px 9px, transparent 9px) var(--m-face);
  box-shadow: 0 3px 0 var(--m-edge);
  cursor: grab;
}
[data-mech] [data-m~='fader']:active::-webkit-slider-thumb {
  box-shadow: 0 1px 0 var(--m-edge);
  cursor: grabbing;
}
[data-mech] [data-m~='fader']::-moz-range-thumb {
  width: 16px;
  height: 26px;
  border: 1px solid var(--m-rim);
  border-radius: 5px;
  background: linear-gradient(90deg, transparent 6px, var(--m-a) 6px 8px, transparent 8px) var(--m-face);
  box-shadow: 0 3px 0 var(--m-edge);
}
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/** One usage slider, e.g. seats, API calls or storage. */
export interface UsageMeter {
  /** Key used in plans' included / rates / limits. */
  id: string;
  label: string;
  /** Unit after the number, e.g. 'seats', 'GB'. */
  unit?: string;
  /** Unit used when the number is exactly 1, e.g. 'seat'. */
  unitOne?: string;
  min?: number;
  max?: number;
  step?: number;
  /** Fixed values to snap to (e.g. 0, 10K, 100K, 1M). Replaces min / max / step. */
  stops?: number[];
  /** Starting value. */
  defaultValue?: number;
}

/** Graduated tier: \`price\` per \`per\` units for billable units up to \`upTo\` (no \`upTo\` = the rest). */
export interface UsageTier {
  upTo?: number;
  price: number;
}

/** What a plan charges for one meter beyond its included amount. */
export interface UsageRate {
  /** Price applies per this many units. Default 1. */
  per?: number;
  /** Flat price per \`per\` units (used when there are no tiers). */
  price?: number;
  /** Graduated tiers over the billable units. */
  tiers?: UsageTier[];
}

export interface UsagePlan {
  id: string;
  name: string;
  /** Monthly base price. */
  base: number;
  description?: string;
  /** Units included in the base price, per meter id. */
  included?: Record<string, number>;
  /** Price beyond the included units, per meter id. A meter with no rate is not charged. */
  rates?: Record<string, UsageRate>;
  /** Hard limits per meter id: more usage than this and the plan does not fit. */
  limits?: Record<string, number>;
  /** Monthly spend cap: the total never goes above it. */
  maxPrice?: number;
  /** Price on request (e.g. Enterprise). Recommended only when no priced plan fits. */
  custom?: boolean;
  cta?: string;
  href?: string;
}

export interface QuoteLine {
  meter: string;
  used: number;
  included: number;
  billable: number;
  /** Charge for this meter, rounded to cents. */
  amount: number;
}

export interface PlanQuote {
  id: string;
  name: string;
  custom: boolean;
  /** False when usage goes over one of the plan's limits. */
  fits: boolean;
  /** Meter ids that are over the plan's limits. */
  over: string[];
  base: number;
  lines: QuoteLine[];
  /** Base plus usage before any cap. */
  subtotal: number;
  /** What is billed: subtotal, capped at maxPrice. null for custom plans. */
  total: number | null;
  capped: boolean;
}

export interface PriceResult {
  quotes: PlanQuote[];
  /** Cheapest priced plan that fits; a custom plan if none does; null if nothing fits. */
  recommended: string | null;
}

const cents = (n: number) => Math.round(n * 100);
const clean = (n: number | undefined) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : 0);

function rateCost(units: number, rate: UsageRate): number {
  if (units <= 0) return 0;
  const per = rate.per && rate.per > 0 ? rate.per : 1;
  const tiers: UsageTier[] = rate.tiers && rate.tiers.length ? rate.tiers : [{ price: rate.price ?? 0 }];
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
export function priceFor(usage: Record<string, number>, plans: UsagePlan[]): PriceResult {
  const meters = new Set<string>(Object.keys(usage));
  for (const p of plans) for (const k of Object.keys(p.rates ?? {})) meters.add(k);
  const quotes = plans.map((p): PlanQuote => {
    const lines: QuoteLine[] = [];
    const over: string[] = [];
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
  let best: PlanQuote | null = null;
  for (const q of quotes) if (q.fits && q.total !== null && (best === null || best.total === null || q.total < best.total)) best = q;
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
export interface UsagePricingProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Small pill by the title, e.g. 'Sample pricing'. Defaults to that with the sample plans. */
  note?: string;
  /** 1–4 sliders. Defaults to sample seats, API calls and storage. */
  meters?: UsageMeter[];
  /** The plans. Defaults to a sample set. */
  plans?: UsagePlan[];
  /** ISO 4217 code, e.g. 'USD', 'EUR'. */
  currency?: string;
  /** Fixed locale for numbers, so server and client print the same text. */
  locale?: string;
  /** Starting usage by meter id (overrides each meter's defaultValue). */
  defaultUsage?: Record<string, number>;
  onUsageChange?: (usage: Record<string, number>, result: PriceResult) => void;
  /** Called by the recommended plan's button when it has no href. */
  onChoose?: (planId: string, usage: Record<string, number>) => void;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample meters: replace them with your own. */
const SAMPLE_METERS: UsageMeter[] = [
  { id: 'seats', label: 'Team seats', unit: 'seats', unitOne: 'seat', min: 1, max: 50, step: 1, defaultValue: 5 },
  { id: 'calls', label: 'API calls per month', unit: 'calls', stops: [0, 10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000], defaultValue: 100_000 },
  { id: 'storage', label: 'Storage', unit: 'GB', stops: [1, 5, 10, 25, 50, 100, 250, 500, 1000], defaultValue: 25 },
];

/** Sample plans and prices, not real ones: replace them with your own. */
const SAMPLE_PLANS: UsagePlan[] = [
  {
    id: 'starter', name: 'Starter', base: 0, description: 'One person, small projects.',
    included: { seats: 1, calls: 10_000, storage: 1 },
    rates: { calls: { per: 1000, price: 1 }, storage: { price: 0.5 } },
    limits: { seats: 1, calls: 250_000, storage: 25 },
    cta: 'Start for free', href: '#',
  },
  {
    id: 'team', name: 'Team', base: 29, description: 'Small teams shipping every week.',
    included: { seats: 3, calls: 100_000, storage: 25 },
    rates: { seats: { price: 10 }, calls: { per: 1000, tiers: [{ upTo: 400_000, price: 0.6 }, { price: 0.4 }] }, storage: { price: 0.25 } },
    limits: { seats: 25 },
    cta: 'Start with Team', href: '#',
  },
  {
    id: 'scale', name: 'Scale', base: 199, description: 'Heavy traffic and bigger teams.',
    included: { seats: 10, calls: 1_000_000, storage: 250 },
    rates: { seats: { price: 8 }, calls: { per: 1000, tiers: [{ upTo: 4_000_000, price: 0.3 }, { price: 0.2 }] }, storage: { price: 0.15 } },
    cta: 'Start with Scale', href: '#',
  },
  { id: 'enterprise', name: 'Enterprise', base: 0, custom: true, description: 'Contracts, SSO and a named contact.', cta: 'Talk to sales', href: '#' },
];

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "relative box-border w-full max-w-full min-w-0 @container isolate overflow-hidden [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] bg-[color:var(--upr-bg)] text-[color:var(--upr-fg)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--upr-accent:var(--cg-accent,var(--upr-accent-prop,#ff5a1f))] [--upr-strong:var(--cg-accent-text,color-mix(in_oklab,var(--upr-accent)_78%,var(--upr-fg)))] [--upr-focus:var(--cg-focus,var(--upr-fg))] [--upr-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--upr-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--upr-thumb:20px] data-[theme=dark]:[--upr-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--upr-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--upr-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--upr-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--upr-control:#5e5e5e] data-[theme=dark]:[--upr-rail:#333333] data-[theme=dark]:[--upr-panel:rgb(255_255_255/0.03)] data-[theme=light]:[--upr-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--upr-fg:var(--cg-fg,#101011)] data-[theme=light]:[--upr-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--upr-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--upr-control:#8f8f8f] data-[theme=light]:[--upr-rail:#d4d4d4] data-[theme=light]:[--upr-panel:rgb(0_0_0/0.025)]",
  head: "grid gap-3 max-w-[720px] mb-[clamp(24px,4vw,40px)]",
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",
  eyebrow: "inline-flex items-center gap-2.5 text-[color:var(--upr-muted)] text-[14px] font-medium leading-[1.3] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[color:var(--upr-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  note: "py-[3px] px-2.5 border border-[color:var(--upr-border)] rounded-[10px] text-[color:var(--upr-muted)] text-[13px] leading-[1.4]",
  title: "m-0 [font-family:var(--upr-display)] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[58ch] text-[color:var(--upr-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  grid: "grid gap-5 items-start @min-[760px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @min-[760px]:gap-7",
  meters: "grid min-w-0 py-2 px-[clamp(16px,3vw,28px)] border border-[color:var(--upr-border)] rounded-[10px] bg-transparent",
  meter: "grid gap-1.5 min-w-0 pt-[18px] pb-4 [&+&]:border-t [&+&]:border-solid [&+&]:border-[color:var(--upr-border)]",
  meterTop: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
  label: "min-w-0 text-[15px] font-semibold leading-[1.35] [overflow-wrap:anywhere] cursor-pointer",
  value: "text-[color:var(--upr-fg)] [font:600_18px/1.3_var(--upr-mono)] tabular-nums [overflow-wrap:anywhere]",
  track: "relative",
  range: "block box-border w-full h-11 m-0 p-0 bg-transparent [-webkit-appearance:none] appearance-none cursor-pointer touch-pan-y rounded-[10px] focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--upr-focus)] [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded [&::-webkit-slider-runnable-track]:[background:linear-gradient(to_right,var(--upr-accent)_calc(var(--upr-thumb)_/_2_+_(100%_-_var(--upr-thumb))_*_var(--upr-p)),var(--upr-rail)_0)] [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded [&::-moz-range-track]:[background:linear-gradient(to_right,var(--upr-accent)_calc(var(--upr-thumb)_/_2_+_(100%_-_var(--upr-thumb))_*_var(--upr-p)),var(--upr-rail)_0)] [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-[var(--upr-thumb)] [&::-webkit-slider-thumb]:mt-[calc((4px_-_var(--upr-thumb))_/_2)] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-[color:var(--upr-fg)] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[color:var(--upr-bg)] [&::-webkit-slider-thumb]:[transition:transform_.18s_ease] [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-[var(--upr-thumb)] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-[color:var(--upr-fg)] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[color:var(--upr-bg)] [&::-moz-range-thumb]:[transition:transform_.18s_ease] active:[&::-webkit-slider-thumb]:[transform:scale(1.12)] active:[&::-moz-range-thumb]:[transform:scale(1.12)] motion-reduce:[&::-webkit-slider-thumb]:[transition:none] motion-reduce:[&::-moz-range-thumb]:[transition:none] forced-colors:[&::-webkit-slider-runnable-track]:[background:CanvasText] forced-colors:[&::-moz-range-track]:[background:CanvasText] forced-colors:[&::-webkit-slider-thumb]:border-[CanvasText] forced-colors:[&::-webkit-slider-thumb]:bg-[Canvas] forced-colors:[&::-moz-range-thumb]:border-[CanvasText] forced-colors:[&::-moz-range-thumb]:bg-[Canvas]",
  inc: "absolute top-1/2 left-[calc(var(--upr-thumb)_/_2_+_(100%_-_var(--upr-thumb))_*_var(--upr-inc))] w-0.5 h-3.5 rounded-[1px] bg-[color:var(--upr-fg)] [transform:translate(-50%,-50%)] pointer-events-none forced-colors:bg-[CanvasText]",
  scale: "[&>:last-child]:text-right flex justify-between gap-x-3 gap-y-1 text-[color:var(--upr-muted)] text-[13px] leading-[1.4] tabular-nums",
  included: "inline-flex items-center gap-1.5 text-[color:var(--upr-fg)] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-0.5 before:h-3 before:rounded-[2px] before:bg-[color:var(--upr-fg)] forced-colors:before:bg-[CanvasText]",
  empty: "m-0 py-[18px] text-[color:var(--upr-muted)] text-[14px]",
  quote: "@container grid gap-3.5 min-w-0 p-[clamp(20px,3vw,28px)] border border-[color:var(--upr-border)] rounded-[10px] bg-transparent",
  quoteLabel: "m-0 text-[color:var(--upr-muted)] text-[14px] font-medium leading-[1.3]",
  figure: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 m-0 min-w-0",
  clip: "relative inline-block max-w-full [overflow:visible_clip] py-[0.06em] [font-family:var(--upr-display)] text-[length:clamp(40px,15cqi,72px)] font-semibold leading-[1.02] tracking-[-0.035em] tabular-nums",
  num: "inline-block max-w-full [overflow-wrap:anywhere]",
  cur: "mr-[0.04em] text-[color:var(--upr-muted)] text-[0.56em] align-[0.55em]",
  ghost: "absolute top-[0.06em] left-0 whitespace-nowrap opacity-0 pointer-events-none",
  per: "text-[color:var(--upr-muted)] text-[15px]",
  rec: "flex flex-wrap items-center gap-x-3 gap-y-2 m-0",
  recNone: "m-0 text-[color:var(--upr-muted)] text-[15px] leading-[1.5]",
  badge: "inline-flex items-center gap-1.5 py-1 pr-2.5 pl-2 rounded-[10px] bg-[color:color-mix(in_oklab,var(--upr-accent)_14%,transparent)] text-[color:var(--upr-strong)] text-[13px] font-semibold leading-[1.2] forced-colors:border forced-colors:border-[ButtonText]",
  recName: "min-w-0 [font-family:var(--upr-display)] text-[22px] font-semibold leading-[1.2] [overflow-wrap:anywhere]",
  lines: "grid m-0",
  line: "flex items-baseline justify-between gap-3 py-2.5 border-t border-solid border-[color:var(--upr-border)]",
  dt: "grid gap-0.5 min-w-0 text-[14.5px] leading-[1.4] [overflow-wrap:anywhere]",
  small: "text-[color:var(--upr-muted)] text-[13px]",
  dd: "flex-none m-0 [font:600_14.5px/1.4_var(--upr-mono)] tabular-nums text-right",
  custom: "m-0 text-[color:var(--upr-muted)] text-[15px] leading-[1.5]",
  cta: "group inline-flex items-center justify-center gap-2.5 box-border w-full min-h-12 py-2.5 px-5 border-0 rounded-[10px] bg-[var(--upr-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--upr-accent)_clamp(0,(0.64_-_l)*1000,1)_0_0))] shadow-[0_4px_0_color-mix(in_oklab,var(--upr-accent),#000_48%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--upr-accent),#000_48%)] active:[translate:0_3px] [font:inherit] text-[15px] font-medium hover:bg-[color-mix(in_oklab,var(--upr-accent),#fff_10%)] text-center no-underline [overflow-wrap:anywhere] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--upr-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",
  ctaIcon: "flex-none [transition:transform_.25s_cubic-bezier(0.2,0.8,0.2,1)] group-hover:[transform:translateX(4px)] motion-reduce:[transition:none]",
  fine: "m-0 text-[color:var(--upr-muted)] text-[13px] leading-[1.5]",
  ladder: "mt-[clamp(24px,4vw,36px)]",
  ladderTitle: "m-0 mb-3 text-[color:var(--upr-muted)] text-[14px] font-medium leading-[1.3]",
  plans: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] m-0 p-0 list-none border-t border-[color:var(--upr-border)]",
  plan: "relative flex flex-col gap-1.5 min-w-0 pt-4 px-4 pb-[18px] border-b border-[color:var(--upr-border)] data-[best]:bg-[color:var(--upr-panel)] before:content-[''] before:absolute before:-top-px before:left-0 before:right-0 before:h-0.5 before:bg-[color:var(--upr-accent)] before:[transform:scaleX(0)] before:origin-left before:[transition:transform_.4s_cubic-bezier(0.2,0.8,0.2,1)] data-[best]:before:[transform:scaleX(1)] motion-reduce:before:[transition:none] forced-colors:before:bg-[CanvasText] forced-colors:data-[best]:outline-2 forced-colors:data-[best]:outline-[Highlight] forced-colors:data-[best]:-outline-offset-2",
  planName: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[16px] font-semibold leading-[1.3] [overflow-wrap:anywhere]",
  planBest: "inline-flex items-center gap-1 text-[color:var(--upr-strong)] text-[13px] font-semibold",
  planDesc: "text-[color:var(--upr-muted)] text-[13.5px] leading-[1.45] [overflow-wrap:anywhere]",
  planLink: "inline-flex items-center self-start min-h-8 p-0 border-0 bg-transparent text-[color:var(--upr-fg)] [font:600_14px/1.3_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] underline underline-offset-4 cursor-pointer focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--upr-focus)]",
  planPrice: "mt-auto pt-1.5 [font:600_18px/1.3_var(--upr-mono)] tabular-nums [overflow-wrap:anywhere]",
  planSmall: "text-[color:var(--upr-muted)] text-[13px] font-medium",
  planOver: "inline-flex items-start gap-1.5 text-[color:var(--upr-muted)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[13.5px] font-medium leading-[1.4]",
  overIcon: "flex-none mt-0.5",
  sr: "sr-only",
};

const SVG = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

function nearestIndex(stops: number[], v: number) {
  let best = 0;
  stops.forEach((s, i) => {
    if (Math.abs(s - v) < Math.abs((stops[best] ?? 0) - v)) best = i;
  });
  return best;
}

interface Range {
  min: number;
  max: number;
  step: number;
  stops: number[] | null;
}

function rangeOf(m: UsageMeter): Range {
  if (m.stops && m.stops.length > 1) return { min: 0, max: m.stops.length - 1, step: 1, stops: m.stops };
  const min = m.min ?? 0;
  const max = Math.max(min + 1, m.max ?? 100);
  return { min, max, step: m.step && m.step > 0 ? m.step : 1, stops: null };
}

const clampTo = (r: Range, v: number) => (r.stops ? (r.stops[nearestIndex(r.stops, v)] ?? 0) : Math.min(r.max, Math.max(r.min, v)));
const position = (r: Range, v: number) => (r.stops ? nearestIndex(r.stops, v) : v);
/** 0–1 position of a value on the track (stops are evenly spaced). */
function fraction(r: Range, v: number) {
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
}: UsagePricingProps) {
  const uid = useId();
  const list = useMemo(() => meters.slice(0, 4), [meters]);
  const [usage, setUsage] = useState<Record<string, number>>(() => {
    const out: Record<string, number> = {};
    for (const m of list) out[m.id] = clampTo(rangeOf(m), defaultUsage?.[m.id] ?? m.defaultValue ?? m.min ?? 0);
    return out;
  });
  const value = (m: UsageMeter) => usage[m.id] ?? clampTo(rangeOf(m), m.defaultValue ?? m.min ?? 0);
  const result = useMemo(() => priceFor(usage, plans), [usage, plans]);
  const rec = result.quotes.find((q) => q.id === result.recommended) ?? null;
  const recPlan = plans.find((p) => p.id === result.recommended) ?? null;
  const shownNote = note ?? (plans === SAMPLE_PLANS ? 'Sample pricing' : '');

  const fmt = useMemo(() => {
    const whole = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });
    const exact = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const plain = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    const compact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 });
    return {
      money: (n: number) => (Number.isInteger(n) ? whole : exact).format(n),
      parts: (n: number) => (Number.isInteger(n) ? whole : exact).formatToParts(n),
      count: (n: number) => (Math.abs(n) >= 10_000 ? compact : plain).format(n),
    };
  }, [locale, currency]);
  const amount = (m: UsageMeter | undefined, n: number) => {
    const unit = n === 1 && m?.unitOne ? m.unitOne : m?.unit;
    return fmt.count(n) + (unit ? ' ' + unit : '');
  };
  const meterOf = (id: string) => list.find((m) => m.id === id);
  const labelOf = (id: string) => meterOf(id)?.label ?? id;
  /** 'Over the team seats, API calls per month and storage limits'. Names that start with an acronym keep their capitals. */
  const overText = (ids: string[]) => {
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
  const numRef = useRef<HTMLSpanElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);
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
    ghost.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(' + -dir * 55 + '%)', opacity: 0 }], { duration: 360, easing: ease });
    num.animate([{ transform: 'translateY(' + dir * 55 + '%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 420, easing: ease });
  }, [figure, total]);
  useEffect(() => {
    const num = numRef.current;
    const ghost = ghostRef.current;
    return () => {
      for (const a of [...(num?.getAnimations() ?? []), ...(ghost?.getAnimations() ?? [])]) a.cancel();
    };
  }, []);

  const set = (m: UsageMeter, raw: number) => {
    const r = rangeOf(m);
    const v = r.stops ? (r.stops[Math.round(raw)] ?? 0) : clampTo(r, raw);
    touched.current = true;
    if (usage[m.id] === v) return;
    const next = { ...usage, [m.id]: v };
    setUsage(next);
    onUsageChange?.(next, priceFor(next, plans));
  };

  const vars = { '--upr-accent-prop': accent } as CSSProperties;
  const titleId = uid + '-t';
  const recHref = recPlan?.href;
  const ctaText = recPlan ? recPlan.cta ?? 'Choose ' + recPlan.name : '';

  return (
    <section id={id} data-mech="usage-pricing" className={C.root + ' ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <header className={C.head}>
        <div className={C.kicker}>
          {eyebrow && <span className={C.eyebrow}>{eyebrow}</span>}
          {shownNote && <span className={C.note}>{shownNote}</span>}
        </div>
        <h2 id={titleId} className={C.title}>
          {title}
        </h2>
        {text && <p className={C.text}>{text}</p>}
      </header>

      <div className={C.grid}>
        <div data-m="pane" className={C.meters} role="group" aria-label="Your usage">
          {list.length === 0 && <p className={C.empty}>No usage to set: the plans below are priced at their base.</p>}
          {list.map((m) => {
            const r = rangeOf(m);
            const v = value(m);
            const id = uid + '-m-' + m.id;
            const inc = rec?.lines.find((l) => l.meter === m.id)?.included ?? 0;
            const incFrac = fraction(r, inc);
            const style = { '--upr-p': fraction(r, v), '--upr-inc': incFrac } as CSSProperties;
            const lo = r.stops ? (r.stops[0] ?? 0) : r.min;
            const hi = r.stops ? (r.stops[r.stops.length - 1] ?? 0) : r.max;
            return (
              <div key={m.id} className={C.meter} style={style}>
                <div className={C.meterTop}>
                  <label htmlFor={id} className={C.label}>
                    {m.label}
                  </label>
                  <output htmlFor={id} aria-live="off" className={C.value}><MechDrum text={String(amount(m, v))} /></output>
                </div>
                <div className={C.track}>
                  <input data-m="fader"
                    id={id}
                    className={C.range}
                    type="range"
                    min={r.min}
                    max={r.max}
                    step={r.step}
                    value={position(r, v)}
                    aria-valuetext={amount(m, v)}
                    onChange={(e) => set(m, Number(e.target.value))}
                  />
                  {rec && inc > 0 && incFrac > 0 && incFrac < 1 && <span className={C.inc} aria-hidden="true" />}
                </div>
                <div className={C.scale}>
                  <span>{amount(m, lo)}</span>
                  {rec && inc > 0 && (
                    <span className={C.included}>
                      {rec.name} includes {amount(m, inc)}
                    </span>
                  )}
                  <span>{amount(m, hi)}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div data-m="pane" className={C.quote}>
          <p className={C.quoteLabel}>Your monthly estimate</p>
          <p className={C.figure}>
            <span className={C.clip}>
              <span ref={numRef} className={C.num}><MechDrum text={figure} /></span>
              <span ref={ghostRef} className={C.ghost} aria-hidden="true" />
            </span>
            {total !== null && <span className={C.per}>/ month</span>}
          </p>
          {rec ? (
            <p className={C.rec}>
              <span data-m="tag" className={C.badge}>
                <svg {...SVG}>
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                Recommended
              </span>
              <span className={C.recName}>{rec.name}</span>
            </p>
          ) : (
            <p className={C.recNone}>{plans.length ? 'No plan fits this usage. Try lower numbers or contact us.' : 'No plans to show yet.'}</p>
          )}

          {rec && !rec.custom && (
            <dl className={C.lines}>
              <div className={C.line}>
                <dt className={C.dt}>Base price</dt>
                <dd className={C.dd}>{fmt.money(rec.base)}</dd>
              </div>
              {rec.lines.map((l) => {
                const m = meterOf(l.meter);
                return (
                  <div key={l.meter} className={C.line}>
                    <dt className={C.dt}>
                      {labelOf(l.meter)}
                      <small className={C.small}>{l.billable > 0 ? amount(m, l.billable) + ' over ' + amount(m, l.included) + ' included' : 'within ' + amount(m, l.included) + ' included'}</small>
                    </dt>
                    <dd className={C.dd}>{fmt.money(l.amount)}</dd>
                  </div>
                );
              })}
              {rec.capped && (
                <div className={C.line}>
                  <dt className={C.dt}>Spend cap</dt>
                  <dd className={C.dd}>{'capped at ' + fmt.money(rec.total ?? 0)}</dd>
                </div>
              )}
            </dl>
          )}
          {rec?.custom && <p className={C.custom}>This much usage needs a custom contract. We will price it with you.</p>}

          {recPlan &&
            (recHref ? (
              <a data-m="main" className={C.cta} href={recHref}>
                {ctaText}
                <svg {...SVG} className={C.ctaIcon}>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </a>
            ) : (
              <button data-m="main" type="button" className={C.cta} onClick={() => onChoose?.(recPlan.id, usage)}>
                {ctaText}
                <svg {...SVG} className={C.ctaIcon}>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </button>
            ))}
          <p className={C.fine}>Prices exclude tax. Estimates update as you move the sliders.</p>
        </div>
      </div>

      {plans.length > 0 && (
        <div data-m="pane" className={C.ladder}>
          <h3 className={C.ladderTitle}>Every plan at this usage</h3>
          <ul className={C.plans}>
            {result.quotes.map((q) => {
              const best = q.id === result.recommended;
              const p = plans.find((x) => x.id === q.id);
              return (
                <li data-m="slab" key={q.id} className={C.plan} data-best={best || undefined} data-fits={q.fits || undefined}>
                  <span className={C.planName}>
                    {q.name}
                    {best && (
                      <span data-m="cap" className={C.planBest}>
                        <svg {...SVG} width={14} height={14}>
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                        Best fit
                      </span>
                    )}
                  </span>
                  {p?.description && <span className={C.planDesc}>{p.description}</span>}
                  <span className={C.planPrice}>
                    {!q.fits ? (
                      <span className={C.planOver}>
                        <svg {...SVG} width={14} height={14} className={C.overIcon}>
                          <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                        {overText(q.over)}
                      </span>
                    ) : q.total === null ? (
                      'Custom price'
                    ) : (
                      <>
                        {fmt.money(q.total)}
                        <small className={C.planSmall}> / month</small>
                      </>
                    )}
                  </span>
                  {!best && p && (p.href || (onChoose && p.cta)) && (
                    p.href ? (
                      <a className={C.planLink} href={p.href}>{p.cta ?? 'Choose ' + p.name}</a>
                    ) : (
                      <button type="button" className={C.planLink} onClick={() => onChoose?.(p.id, usage)}>{p.cta ?? 'Choose ' + p.name}</button>
                    )
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className={C.sr} role="status" aria-live="polite" aria-atomic="true">
        {said}
      </p>
    <style>{mech}</style></section>
  );
}
`;export{e as default};