var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import './UsagePricing.css';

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
  decoration?: 'default' | 'none';
  mode?: 'orb' | 'tank';
  secondary?: string;
  bubbles?: number;
  speed?: number;
  intensity?: number;
  response?: number;
  glow?: number;
  grain?: number;
  className?: string;
}

/** Sample meters: replace them with your own. */
const SAMPLE_METERS: UsageMeter[] = [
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
const SAMPLE_PLANS: UsagePlan[] = [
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
} as const;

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

const clampTo = (r: Range, v: number) =>
  r.stops ? (r.stops[nearestIndex(r.stops, v)] ?? 0) : Math.min(r.max, Math.max(r.min, v));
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
  title = 'Price your usage.',
  text = 'Adjust your monthly usage to find the best plan.',
  note,
  meters = SAMPLE_METERS,
  plans = SAMPLE_PLANS,
  currency = 'USD',
  locale = 'en-US',
  defaultUsage,
  onUsageChange,
  onChoose,
  theme = 'dark',
  accent = '#ff688c',
  decoration = 'default',
  mode = 'orb',
  secondary = '#ffac42',
  bubbles = 64,
  speed = 1,
  intensity = 1,
  response = 1,
  glow = 0.6,
  grain = 0.25,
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
    const ease = 'cubic-bezier(.2,.9,.2,1)';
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

  const set = (m: UsageMeter, raw: number) => {
    const r = rangeOf(m);
    const v = r.stops ? (r.stops[Math.round(raw)] ?? 0) : clampTo(r, raw);
    touched.current = true;
    if (usage[m.id] === v) return;
    const next = { ...usage, [m.id]: v };
    setUsage(next);
    onUsageChange?.(next, priceFor(next, plans));
  };

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rank = Math.max(
    0,
    plans.findIndex((p) => p.id === rec?.id),
  );
  const fill =
    0.16 +
    (0.66 * (rank + list.reduce((a, m) => a + fraction(rangeOf(m), value(m)), 0) / Math.max(1, list.length))) /
      Math.max(1, plans.length);
  const fluid = useRef({ level: fill, v: 0, tilt: 0, kick: 0, target: fill });
  useLayoutEffect(() => {
    const f = fluid.current;
    f.kick += Math.sign(fill - f.target) * 0.052;
    f.target = fill;
  }, [fill]);

  useEffect(() => {
    const canvas = canvasRef.current,
      ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false,
      frame = 0,
      last = 0,
      time = 0,
      x = 0,
      y = 0,
      px = 0,
      py = 0;
    const host = canvas.parentElement!;
    const noise = document.createElement('canvas');
    noise.width = noise.height = 128;
    const nc = noise.getContext('2d')!;
    for (let j = 0; j < 6000; j++) {
      nc.fillStyle = j % 2 ? 'white' : 'black';
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);
    }
    const pattern = ctx.createPattern(noise, 'repeat');
    const paint = (now: number) => {
      frame = 0;
      if (!visible) return;
      const still = motion.matches,
        dt = Math.min(2, (now - last) * 0.06);
      last = now;
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = Math.min(2, devicePixelRatio);
      if (w && h) {
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
          canvas.width = Math.round(w * d);
          canvas.height = Math.round(h * d);
        }
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        time = still ? 0 : time + dt * 0.016 * speed;
        x = still ? 0 : x + (px - x) * 0.09 * dt;
        y = still ? 0 : y + (py - y) * 0.09 * dt;
        const tint = getComputedStyle(canvas).color;

        const f = fluid.current;
        f.v = (f.v + (f.target - f.level) * 0.038 * dt) * Math.pow(0.82, dt);
        f.level = still ? f.target : f.level + f.v * dt;
        f.kick = (f.kick + (0.11 * x * response - f.tilt) * 0.046 * dt) * Math.pow(0.92, dt);
        f.tilt = still ? 0 : f.tilt + f.kick * dt;
        const r = Math.min(w, h) * 0.433,
          ink = rank % 2 ? tint : secondary;
        ctx.translate(w / 2, h / 2);
        const aura = ctx.createRadialGradient(0, r * 0.32, 0, 0, r * 0.32, r * 1.45);
        aura.addColorStop(0, ink);
        aura.addColorStop(1, 'transparent');
        ctx.globalAlpha = decoration === 'none' ? 0 : glow * 0.72;
        ctx.fillStyle = aura;
        ctx.fillRect(-w, -h, w * 2, h * 2);
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.roundRect(-r, -r, r * 2, r * 2, mode === 'orb' ? r : r * 0.24);
        ctx.strokeStyle = '#ffffff90';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.clip();
        ctx.fillStyle = '#23203855';
        ctx.fillRect(-r, -r, 2 * r, 2 * r);
        for (let layer = 0; layer < 3; layer++) {
          const liquid = ctx.createLinearGradient(0, -r, 0, r);
          liquid.addColorStop(0, secondary);
          liquid.addColorStop(0.54, ink);
          liquid.addColorStop(1, layer === 2 ? '#530d39' : secondary);
          ctx.beginPath();
          ctx.moveTo(-r, r);
          for (let u = -1; u <= 1.01; u += 0.01)
            ctx.lineTo(
              u * r,
              r *
                (1 -
                  2 * f.level +
                  0.044 * (layer - 1) +
                  intensity *
                    (Math.min(0.48, Math.max(-0.48, f.tilt)) * u +
                      0.077 * Math.sin(4 * u + time * 1.7 + layer * 2) +
                      0.031 * Math.sin(7 * u - time * 2 + layer))),
            );
          ctx.lineTo(r, r);
          ctx.fillStyle = layer === 0 ? secondary : liquid;
          ctx.globalAlpha = layer === 0 ? 0.63 : 0.87;
          ctx.fill();
          ctx.strokeStyle = '#fff9';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        for (let j = 0; j < Math.min(400, bubbles); j++) {
          ctx.beginPath();
          ctx.arc(
            r * (Math.sin(j * 76) * 0.93 + 0.018 * Math.sin(time + j)),
            r * (1 - ((j * 0.618 + time * 0.08) % 1) * f.level * 1.82),
            r * (0.003 + (j % 6) * 0.002),
            0,
            7,
          );
          ctx.strokeStyle = '#ffffff77';
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
        const glass = ctx.createRadialGradient(0, 0, r * 0.55, 0, 0, r * 1.03);
        for (const [stop, color] of [
          [0, 'transparent'],
          [0.7, '#fff1'],
          [0.9, '#13092077'],
          [0.96, '#fffb'],
          [1, 'transparent'],
        ] as const)
          glass.addColorStop(stop, color);
        if (mode === 'orb') {
          ctx.fillStyle = glass;
          ctx.fillRect(-r, -r, r * 2, r * 2);
        }
        ctx.strokeStyle = '#fffc';
        ctx.lineCap = 'round';
        for (let j = 0; j < 3; j++) {
          ctx.beginPath();
          ctx.lineWidth = r * [0.045, 0.012, 0.022][j]!;
          ctx.arc(0, 0, r * (0.89 + j * 0.03), 3.53 + j * 0.18 + x * 0.04, 4.27 + j * 0.1 + x * 0.04);
          ctx.stroke();
        }
        for (let j = -8; j <= 8; j++) {
          ctx.fillStyle = '#fffb';
          ctx.fillRect(r * 0.61, j * r * 0.063, j % 4 ? 5 : 16, 1.4);
        }

        ctx.restore();
        if (pattern && grain) {
          ctx.globalAlpha = grain * 0.15;
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }
      }
      if (!still) wake();
    };
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      wake();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(wake);
    resize.observe(canvas);
    function move(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
    }
    function leave() {
      px = py = 0;
    }
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    motion.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', wake);
    };
  }, [theme, accent, decoration, mode, secondary, bubbles, speed, intensity, response, glow, grain, rank, fill]);
  const vars = { '--upr-accent-prop': accent } as CSSProperties;
  const titleId = uid + '-t';
  const parts = total === null ? null : fmt.parts(total);
  const recHref = recPlan?.href;
  const ctaText = recPlan ? (recPlan.cta ?? 'Choose ' + recPlan.name) : '';

  return (
    <section
      className={'cg-upr ' + className}
      data-theme={theme}
      data-decoration={decoration}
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
        <div className="cg-upr__meters" role="group" aria-label="Your usage">
          {list.length === 0 && (
            <p className="cg-upr__empty">No usage to set: the plans below are priced at their base.</p>
          )}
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
              <div key={m.id} className="cg-upr__meter" style={style}>
                <div className="cg-upr__meter-top">
                  <label htmlFor={id} className="cg-upr__label">
                    {m.label}
                  </label>
                  <output htmlFor={id} aria-live="off" className="cg-upr__value">
                    {amount(m, v)}
                  </output>
                </div>
                <div className="cg-upr__track">
                  <input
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

        <canvas aria-hidden="true" ref={canvasRef} className="cg-upr__art" />
        <div className="cg-upr__quote">
          <p className="cg-upr__quote-label">Your monthly estimate</p>
          <p className="cg-upr__figure">
            <span className="cg-upr__clip">
              <span ref={numRef} className="cg-upr__num">
                {parts
                  ? parts.map((p, i) => (
                      <span key={i} className={p.type === 'currency' ? 'cg-upr__cur' : undefined}>
                        {p.value}
                      </span>
                    ))
                  : figure}
              </span>
              <span ref={ghostRef} className="cg-upr__ghost" aria-hidden="true" />
            </span>
            {total !== null && <span className="cg-upr__per">/ month</span>}
          </p>
          {rec ? (
            <p className="cg-upr__rec">
              <span className="cg-upr__badge">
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
              <a className="cg-upr__cta" href={recHref}>
                {ctaText}
                <svg {...SVG}>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </a>
            ) : (
              <button type="button" className="cg-upr__cta" onClick={() => onChoose?.(recPlan.id, usage)}>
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
        <div className="cg-upr__ladder">
          <h3 className="cg-upr__ladder-title">Every plan at this usage</h3>
          <ul className="cg-upr__plans">
            {result.quotes.map((q) => {
              const best = q.id === result.recommended;
              const p = plans.find((x) => x.id === q.id);
              return (
                <li key={q.id} className="cg-upr__plan" data-best={best || undefined} data-fits={q.fits || undefined}>
                  <span className="cg-upr__plan-name">
                    {q.name}
                    {best && (
                      <span className="cg-upr__plan-best">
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
                        {'Over the ' + q.over.map((o) => labelOf(o).toLowerCase()).join(' and ') + ' limit'}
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