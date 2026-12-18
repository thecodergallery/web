var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';\r
import './UsagePricing.css';\r
\r
/** One usage slider, e.g. seats, API calls or storage. */\r
export interface UsageMeter {\r
  /** Key used in plans' included / rates / limits. */\r
  id: string;\r
  label: string;\r
  /** Unit after the number, e.g. 'seats', 'GB'. */\r
  unit?: string;\r
  /** Unit used when the number is exactly 1, e.g. 'seat'. */\r
  unitOne?: string;\r
  min?: number;\r
  max?: number;\r
  step?: number;\r
  /** Fixed values to snap to (e.g. 0, 10K, 100K, 1M). Replaces min / max / step. */\r
  stops?: number[];\r
  /** Starting value. */\r
  defaultValue?: number;\r
}\r
\r
/** Graduated tier: \`price\` per \`per\` units for billable units up to \`upTo\` (no \`upTo\` = the rest). */\r
export interface UsageTier {\r
  upTo?: number;\r
  price: number;\r
}\r
\r
/** What a plan charges for one meter beyond its included amount. */\r
export interface UsageRate {\r
  /** Price applies per this many units. Default 1. */\r
  per?: number;\r
  /** Flat price per \`per\` units (used when there are no tiers). */\r
  price?: number;\r
  /** Graduated tiers over the billable units. */\r
  tiers?: UsageTier[];\r
}\r
\r
export interface UsagePlan {\r
  id: string;\r
  name: string;\r
  /** Monthly base price. */\r
  base: number;\r
  description?: string;\r
  /** Units included in the base price, per meter id. */\r
  included?: Record<string, number>;\r
  /** Price beyond the included units, per meter id. A meter with no rate is not charged. */\r
  rates?: Record<string, UsageRate>;\r
  /** Hard limits per meter id: more usage than this and the plan does not fit. */\r
  limits?: Record<string, number>;\r
  /** Monthly spend cap: the total never goes above it. */\r
  maxPrice?: number;\r
  /** Price on request (e.g. Enterprise). Recommended only when no priced plan fits. */\r
  custom?: boolean;\r
  cta?: string;\r
  href?: string;\r
}\r
\r
export interface QuoteLine {\r
  meter: string;\r
  used: number;\r
  included: number;\r
  billable: number;\r
  /** Charge for this meter, rounded to cents. */\r
  amount: number;\r
}\r
\r
export interface PlanQuote {\r
  id: string;\r
  name: string;\r
  custom: boolean;\r
  /** False when usage goes over one of the plan's limits. */\r
  fits: boolean;\r
  /** Meter ids that are over the plan's limits. */\r
  over: string[];\r
  base: number;\r
  lines: QuoteLine[];\r
  /** Base plus usage before any cap. */\r
  subtotal: number;\r
  /** What is billed: subtotal, capped at maxPrice. null for custom plans. */\r
  total: number | null;\r
  capped: boolean;\r
}\r
\r
export interface PriceResult {\r
  quotes: PlanQuote[];\r
  /** Cheapest priced plan that fits; a custom plan if none does; null if nothing fits. */\r
  recommended: string | null;\r
}\r
\r
const cents = (n: number) => Math.round(n * 100);\r
const clean = (n: number | undefined) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : 0);\r
\r
function rateCost(units: number, rate: UsageRate): number {\r
  if (units <= 0) return 0;\r
  const per = rate.per && rate.per > 0 ? rate.per : 1;\r
  const tiers: UsageTier[] = rate.tiers && rate.tiers.length ? rate.tiers : [{ price: rate.price ?? 0 }];\r
  let cost = 0;\r
  let from = 0;\r
  for (const t of tiers) {\r
    if (units <= from) break;\r
    const to = t.upTo ?? Infinity;\r
    const n = Math.min(units, to) - from;\r
    if (n > 0) cost += (n / per) * clean(t.price);\r
    from = Math.max(from, to);\r
  }\r
  // Bounded tiers that run out: the last tier's price carries on.\r
  const last = tiers[tiers.length - 1];\r
  if (units > from && last) cost += ((units - from) / per) * clean(last.price);\r
  return cost;\r
}\r
\r
/**\r
 * Pure price maths: per-plan totals for a usage and the recommended plan.\r
 * Deterministic, no DOM. Money is summed in whole cents.\r
 */\r
// oxlint-disable-next-line react/only-export-components -- the price maths is public so it can be tested and reused\r
export function priceFor(usage: Record<string, number>, plans: UsagePlan[]): PriceResult {\r
  const meters = new Set<string>(Object.keys(usage));\r
  for (const p of plans) for (const k of Object.keys(p.rates ?? {})) meters.add(k);\r
  const quotes = plans.map((p): PlanQuote => {\r
    const lines: QuoteLine[] = [];\r
    const over: string[] = [];\r
    let sum = cents(clean(p.base));\r
    for (const m of meters) {\r
      const used = clean(usage[m]);\r
      const limit = p.limits?.[m];\r
      if (typeof limit === 'number' && used > limit) over.push(m);\r
      const included = clean(p.included?.[m]);\r
      const billable = Math.max(0, used - included);\r
      const rate = p.rates?.[m];\r
      const amount = rate ? cents(rateCost(billable, rate)) : 0;\r
      sum += amount;\r
      if (rate || included) lines.push({ meter: m, used, included, billable, amount: amount / 100 });\r
    }\r
    const cap = typeof p.maxPrice === 'number' && p.maxPrice >= 0 ? cents(p.maxPrice) : Infinity;\r
    const custom = !!p.custom;\r
    return {\r
      id: p.id,\r
      name: p.name,\r
      custom,\r
      fits: over.length === 0,\r
      over,\r
      base: cents(clean(p.base)) / 100,\r
      lines,\r
      subtotal: sum / 100,\r
      total: custom ? null : Math.min(sum, cap) / 100,\r
      capped: !custom && sum > cap,\r
    };\r
  });\r
  let best: PlanQuote | null = null;\r
  for (const q of quotes)\r
    if (q.fits && q.total !== null && (best === null || best.total === null || q.total < best.total)) best = q;\r
  if (!best) best = quotes.find((q) => q.fits && q.custom) ?? null;\r
  return { quotes, recommended: best ? best.id : null };\r
}\r
\r
/**\r
 * UsagePricing — a pricing section driven by usage. Up to four native range\r
 * sliders (seats, API calls, storage…) feed a pure price function; the\r
 * monthly estimate slides to its new value, the best-fitting plan is\r
 * recommended with a line-by-line breakdown, and every plan is priced for the\r
 * same usage underneath. Raspberry accent, zero dependencies besides React.\r
 */\r
export interface UsagePricingProps {\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Small pill by the title, e.g. 'Sample pricing'. Defaults to that with the sample plans. */\r
  note?: string;\r
  /** 1–4 sliders. Defaults to sample seats, API calls and storage. */\r
  meters?: UsageMeter[];\r
  /** The plans. Defaults to a sample set. */\r
  plans?: UsagePlan[];\r
  /** ISO 4217 code, e.g. 'USD', 'EUR'. */\r
  currency?: string;\r
  /** Fixed locale for numbers, so server and client print the same text. */\r
  locale?: string;\r
  /** Starting usage by meter id (overrides each meter's defaultValue). */\r
  defaultUsage?: Record<string, number>;\r
  onUsageChange?: (usage: Record<string, number>, result: PriceResult) => void;\r
  /** Called by the recommended plan's button when it has no href. */\r
  onChoose?: (planId: string, usage: Record<string, number>) => void;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  mode?: 'orb' | 'tank';\r
  secondary?: string;\r
  bubbles?: number;\r
  speed?: number;\r
  intensity?: number;\r
  response?: number;\r
  glow?: number;\r
  grain?: number;\r
  className?: string;\r
}\r
\r
/** Sample meters: replace them with your own. */\r
const SAMPLE_METERS: UsageMeter[] = [\r
  { id: 'seats', label: 'Team seats', unit: 'seats', unitOne: 'seat', min: 1, max: 50, step: 1, defaultValue: 5 },\r
  {\r
    id: 'calls',\r
    label: 'API calls per month',\r
    unit: 'calls',\r
    stops: [0, 10_000, 25_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000],\r
    defaultValue: 100_000,\r
  },\r
  { id: 'storage', label: 'Storage', unit: 'GB', stops: [1, 5, 10, 25, 50, 100, 250, 500, 1000], defaultValue: 25 },\r
];\r
\r
/** Sample plans and prices, not real ones: replace them with your own. */\r
const SAMPLE_PLANS: UsagePlan[] = [\r
  {\r
    id: 'starter',\r
    name: 'Starter',\r
    base: 0,\r
    description: 'One person, small projects.',\r
    included: { seats: 1, calls: 10_000, storage: 1 },\r
    rates: { calls: { per: 1000, price: 1 }, storage: { price: 0.5 } },\r
    limits: { seats: 1, calls: 250_000, storage: 25 },\r
    cta: 'Start for free',\r
    href: '#',\r
  },\r
  {\r
    id: 'team',\r
    name: 'Team',\r
    base: 29,\r
    description: 'Small teams shipping every week.',\r
    included: { seats: 3, calls: 100_000, storage: 25 },\r
    rates: {\r
      seats: { price: 10 },\r
      calls: { per: 1000, tiers: [{ upTo: 400_000, price: 0.6 }, { price: 0.4 }] },\r
      storage: { price: 0.25 },\r
    },\r
    limits: { seats: 25 },\r
    cta: 'Start with Team',\r
    href: '#',\r
  },\r
  {\r
    id: 'scale',\r
    name: 'Scale',\r
    base: 199,\r
    description: 'Heavy traffic and bigger teams.',\r
    included: { seats: 10, calls: 1_000_000, storage: 250 },\r
    rates: {\r
      seats: { price: 8 },\r
      calls: { per: 1000, tiers: [{ upTo: 4_000_000, price: 0.3 }, { price: 0.2 }] },\r
      storage: { price: 0.15 },\r
    },\r
    cta: 'Start with Scale',\r
    href: '#',\r
  },\r
  {\r
    id: 'enterprise',\r
    name: 'Enterprise',\r
    base: 0,\r
    custom: true,\r
    description: 'Contracts, SSO and a named contact.',\r
    cta: 'Talk to sales',\r
    href: '#',\r
  },\r
];\r
\r
const SVG = {\r
  viewBox: '0 0 24 24',\r
  width: 18,\r
  height: 18,\r
  fill: 'none',\r
  stroke: 'currentColor',\r
  strokeWidth: 2,\r
  strokeLinecap: 'round',\r
  strokeLinejoin: 'round',\r
  'aria-hidden': true,\r
} as const;\r
\r
function nearestIndex(stops: number[], v: number) {\r
  let best = 0;\r
  stops.forEach((s, i) => {\r
    if (Math.abs(s - v) < Math.abs((stops[best] ?? 0) - v)) best = i;\r
  });\r
  return best;\r
}\r
\r
interface Range {\r
  min: number;\r
  max: number;\r
  step: number;\r
  stops: number[] | null;\r
}\r
\r
function rangeOf(m: UsageMeter): Range {\r
  if (m.stops && m.stops.length > 1) return { min: 0, max: m.stops.length - 1, step: 1, stops: m.stops };\r
  const min = m.min ?? 0;\r
  const max = Math.max(min + 1, m.max ?? 100);\r
  return { min, max, step: m.step && m.step > 0 ? m.step : 1, stops: null };\r
}\r
\r
const clampTo = (r: Range, v: number) =>\r
  r.stops ? (r.stops[nearestIndex(r.stops, v)] ?? 0) : Math.min(r.max, Math.max(r.min, v));\r
const position = (r: Range, v: number) => (r.stops ? nearestIndex(r.stops, v) : v);\r
/** 0–1 position of a value on the track (stops are evenly spaced). */\r
function fraction(r: Range, v: number) {\r
  if (r.stops) {\r
    const s = r.stops;\r
    if (v <= (s[0] ?? 0)) return 0;\r
    for (let i = 1; i < s.length; i++) {\r
      const a = s[i - 1] ?? 0;\r
      const b = s[i] ?? 0;\r
      if (v <= b) return (i - 1 + (b > a ? (v - a) / (b - a) : 0)) / (s.length - 1);\r
    }\r
    return 1;\r
  }\r
  return Math.min(1, Math.max(0, (v - r.min) / (r.max - r.min)));\r
}\r
\r
export default function UsagePricing({\r
  eyebrow = 'Pricing',\r
  title = 'Price your usage.',\r
  text = 'Adjust your monthly usage to find the best plan.',\r
  note,\r
  meters = SAMPLE_METERS,\r
  plans = SAMPLE_PLANS,\r
  currency = 'USD',\r
  locale = 'en-US',\r
  defaultUsage,\r
  onUsageChange,\r
  onChoose,\r
  theme = 'dark',\r
  accent = '#ff688c',\r
  decoration = 'default',\r
  mode = 'orb',\r
  secondary = '#ffac42',\r
  bubbles = 64,\r
  speed = 1,\r
  intensity = 1,\r
  response = 1,\r
  glow = 0.6,\r
  grain = 0.25,\r
  className = '',\r
}: UsagePricingProps) {\r
  const uid = useId();\r
  const list = useMemo(() => meters.slice(0, 4), [meters]);\r
  const [usage, setUsage] = useState<Record<string, number>>(() => {\r
    const out: Record<string, number> = {};\r
    for (const m of list) out[m.id] = clampTo(rangeOf(m), defaultUsage?.[m.id] ?? m.defaultValue ?? m.min ?? 0);\r
    return out;\r
  });\r
  const value = (m: UsageMeter) => usage[m.id] ?? clampTo(rangeOf(m), m.defaultValue ?? m.min ?? 0);\r
  const result = useMemo(() => priceFor(usage, plans), [usage, plans]);\r
  const rec = result.quotes.find((q) => q.id === result.recommended) ?? null;\r
  const recPlan = plans.find((p) => p.id === result.recommended) ?? null;\r
  const shownNote = note ?? (plans === SAMPLE_PLANS ? 'Sample pricing' : '');\r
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
    const plain = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });\r
    const compact = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 });\r
    return {\r
      money: (n: number) => (Number.isInteger(n) ? whole : exact).format(n),\r
      parts: (n: number) => (Number.isInteger(n) ? whole : exact).formatToParts(n),\r
      count: (n: number) => (Math.abs(n) >= 10_000 ? compact : plain).format(n),\r
    };\r
  }, [locale, currency]);\r
  const amount = (m: UsageMeter | undefined, n: number) => {\r
    const unit = n === 1 && m?.unitOne ? m.unitOne : m?.unit;\r
    return fmt.count(n) + (unit ? ' ' + unit : '');\r
  };\r
  const meterOf = (id: string) => list.find((m) => m.id === id);\r
  const labelOf = (id: string) => meterOf(id)?.label ?? id;\r
\r
  const total = rec?.total ?? null;\r
  const figure = total === null ? (rec ? 'Custom' : '—') : fmt.money(total);\r
\r
  // Polite announcement, only once the slider has been still for a moment.\r
  const [said, setSaid] = useState('');\r
  const sentence = rec\r
    ? rec.total === null\r
      ? 'No priced plan fits this usage. Recommended: ' + rec.name + ', custom pricing.'\r
      : 'Estimate ' + fmt.money(rec.total) + ' per month. Recommended plan: ' + rec.name + '.'\r
    : 'No plan fits this usage.';\r
  const touched = useRef(false);\r
  useEffect(() => {\r
    if (!touched.current) return;\r
    const t = window.setTimeout(() => setSaid(sentence), 700);\r
    return () => window.clearTimeout(t);\r
  }, [sentence]);\r
\r
  // The figure slides in the direction of the change: up when it grows, down when it shrinks.\r
  const numRef = useRef<HTMLSpanElement>(null);\r
  const ghostRef = useRef<HTMLSpanElement>(null);\r
  const prev = useRef({ text: figure, total });\r
  useLayoutEffect(() => {\r
    const before = prev.current;\r
    prev.current = { text: figure, total };\r
    const num = numRef.current;\r
    const ghost = ghostRef.current;\r
    if (!num || !ghost || before.text === figure) return;\r
    if (typeof num.animate !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const dir = (total ?? 0) >= (before.total ?? 0) ? 1 : -1;\r
    for (const a of [...num.getAnimations(), ...ghost.getAnimations()]) a.cancel();\r
    ghost.textContent = before.text;\r
    const ease = 'cubic-bezier(.2,.9,.2,1)';\r
    ghost.animate(\r
      [\r
        { transform: 'translateY(0)', opacity: 1 },\r
        { transform: 'translateY(' + -dir * 55 + '%)', opacity: 0 },\r
      ],\r
      { duration: 360, easing: ease },\r
    );\r
    num.animate(\r
      [\r
        { transform: 'translateY(' + dir * 55 + '%)', opacity: 0 },\r
        { transform: 'translateY(0)', opacity: 1 },\r
      ],\r
      { duration: 420, easing: ease },\r
    );\r
  }, [figure, total]);\r
  useEffect(() => {\r
    const num = numRef.current;\r
    const ghost = ghostRef.current;\r
    return () => {\r
      for (const a of [...(num?.getAnimations() ?? []), ...(ghost?.getAnimations() ?? [])]) a.cancel();\r
    };\r
  }, []);\r
\r
  const set = (m: UsageMeter, raw: number) => {\r
    const r = rangeOf(m);\r
    const v = r.stops ? (r.stops[Math.round(raw)] ?? 0) : clampTo(r, raw);\r
    touched.current = true;\r
    if (usage[m.id] === v) return;\r
    const next = { ...usage, [m.id]: v };\r
    setUsage(next);\r
    onUsageChange?.(next, priceFor(next, plans));\r
  };\r
\r
  const canvasRef = useRef<HTMLCanvasElement>(null);\r
  const rank = Math.max(\r
    0,\r
    plans.findIndex((p) => p.id === rec?.id),\r
  );\r
  const fill =\r
    0.16 +\r
    (0.66 * (rank + list.reduce((a, m) => a + fraction(rangeOf(m), value(m)), 0) / Math.max(1, list.length))) /\r
      Math.max(1, plans.length);\r
  const fluid = useRef({ level: fill, v: 0, tilt: 0, kick: 0, target: fill });\r
  useLayoutEffect(() => {\r
    const f = fluid.current;\r
    f.kick += Math.sign(fill - f.target) * 0.052;\r
    f.target = fill;\r
  }, [fill]);\r
\r
  useEffect(() => {\r
    const canvas = canvasRef.current,\r
      ctx = canvas?.getContext('2d');\r
    if (!canvas || !ctx) return;\r
    const motion = matchMedia('(prefers-reduced-motion: reduce)');\r
    let visible = false,\r
      frame = 0,\r
      last = 0,\r
      time = 0,\r
      x = 0,\r
      y = 0,\r
      px = 0,\r
      py = 0;\r
    const host = canvas.parentElement!;\r
    const noise = document.createElement('canvas');\r
    noise.width = noise.height = 128;\r
    const nc = noise.getContext('2d')!;\r
    for (let j = 0; j < 6000; j++) {\r
      nc.fillStyle = j % 2 ? 'white' : 'black';\r
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);\r
    }\r
    const pattern = ctx.createPattern(noise, 'repeat');\r
    const paint = (now: number) => {\r
      frame = 0;\r
      if (!visible) return;\r
      const still = motion.matches,\r
        dt = Math.min(2, (now - last) * 0.06);\r
      last = now;\r
      const w = canvas.clientWidth,\r
        h = canvas.clientHeight,\r
        d = Math.min(2, devicePixelRatio);\r
      if (w && h) {\r
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {\r
          canvas.width = Math.round(w * d);\r
          canvas.height = Math.round(h * d);\r
        }\r
        ctx.setTransform(d, 0, 0, d, 0, 0);\r
        ctx.clearRect(0, 0, w, h);\r
        ctx.save();\r
        time = still ? 0 : time + dt * 0.016 * speed;\r
        x = still ? 0 : x + (px - x) * 0.09 * dt;\r
        y = still ? 0 : y + (py - y) * 0.09 * dt;\r
        const tint = getComputedStyle(canvas).color;\r
\r
        const f = fluid.current;\r
        f.v = (f.v + (f.target - f.level) * 0.038 * dt) * Math.pow(0.82, dt);\r
        f.level = still ? f.target : f.level + f.v * dt;\r
        f.kick = (f.kick + (0.11 * x * response - f.tilt) * 0.046 * dt) * Math.pow(0.92, dt);\r
        f.tilt = still ? 0 : f.tilt + f.kick * dt;\r
        const r = Math.min(w, h) * 0.433,\r
          ink = rank % 2 ? tint : secondary;\r
        ctx.translate(w / 2, h / 2);\r
        const aura = ctx.createRadialGradient(0, r * 0.32, 0, 0, r * 0.32, r * 1.45);\r
        aura.addColorStop(0, ink);\r
        aura.addColorStop(1, 'transparent');\r
        ctx.globalAlpha = decoration === 'none' ? 0 : glow * 0.72;\r
        ctx.fillStyle = aura;\r
        ctx.fillRect(-w, -h, w * 2, h * 2);\r
        ctx.globalAlpha = 1;\r
        ctx.beginPath();\r
        ctx.roundRect(-r, -r, r * 2, r * 2, mode === 'orb' ? r : r * 0.24);\r
        ctx.strokeStyle = '#ffffff90';\r
        ctx.lineWidth = 2;\r
        ctx.stroke();\r
        ctx.clip();\r
        ctx.fillStyle = '#23203855';\r
        ctx.fillRect(-r, -r, 2 * r, 2 * r);\r
        for (let layer = 0; layer < 3; layer++) {\r
          const liquid = ctx.createLinearGradient(0, -r, 0, r);\r
          liquid.addColorStop(0, secondary);\r
          liquid.addColorStop(0.54, ink);\r
          liquid.addColorStop(1, layer === 2 ? '#530d39' : secondary);\r
          ctx.beginPath();\r
          ctx.moveTo(-r, r);\r
          for (let u = -1; u <= 1.01; u += 0.01)\r
            ctx.lineTo(\r
              u * r,\r
              r *\r
                (1 -\r
                  2 * f.level +\r
                  0.044 * (layer - 1) +\r
                  intensity *\r
                    (Math.min(0.48, Math.max(-0.48, f.tilt)) * u +\r
                      0.077 * Math.sin(4 * u + time * 1.7 + layer * 2) +\r
                      0.031 * Math.sin(7 * u - time * 2 + layer))),\r
            );\r
          ctx.lineTo(r, r);\r
          ctx.fillStyle = layer === 0 ? secondary : liquid;\r
          ctx.globalAlpha = layer === 0 ? 0.63 : 0.87;\r
          ctx.fill();\r
          ctx.strokeStyle = '#fff9';\r
          ctx.lineWidth = 1.4;\r
          ctx.stroke();\r
        }\r
        for (let j = 0; j < Math.min(400, bubbles); j++) {\r
          ctx.beginPath();\r
          ctx.arc(\r
            r * (Math.sin(j * 76) * 0.93 + 0.018 * Math.sin(time + j)),\r
            r * (1 - ((j * 0.618 + time * 0.08) % 1) * f.level * 1.82),\r
            r * (0.003 + (j % 6) * 0.002),\r
            0,\r
            7,\r
          );\r
          ctx.strokeStyle = '#ffffff77';\r
          ctx.lineWidth = 0.75;\r
          ctx.stroke();\r
        }\r
        const glass = ctx.createRadialGradient(0, 0, r * 0.55, 0, 0, r * 1.03);\r
        for (const [stop, color] of [\r
          [0, 'transparent'],\r
          [0.7, '#fff1'],\r
          [0.9, '#13092077'],\r
          [0.96, '#fffb'],\r
          [1, 'transparent'],\r
        ] as const)\r
          glass.addColorStop(stop, color);\r
        if (mode === 'orb') {\r
          ctx.fillStyle = glass;\r
          ctx.fillRect(-r, -r, r * 2, r * 2);\r
        }\r
        ctx.strokeStyle = '#fffc';\r
        ctx.lineCap = 'round';\r
        for (let j = 0; j < 3; j++) {\r
          ctx.beginPath();\r
          ctx.lineWidth = r * [0.045, 0.012, 0.022][j]!;\r
          ctx.arc(0, 0, r * (0.89 + j * 0.03), 3.53 + j * 0.18 + x * 0.04, 4.27 + j * 0.1 + x * 0.04);\r
          ctx.stroke();\r
        }\r
        for (let j = -8; j <= 8; j++) {\r
          ctx.fillStyle = '#fffb';\r
          ctx.fillRect(r * 0.61, j * r * 0.063, j % 4 ? 5 : 16, 1.4);\r
        }\r
\r
        ctx.restore();\r
        if (pattern && grain) {\r
          ctx.globalAlpha = grain * 0.15;\r
          ctx.fillStyle = pattern;\r
          ctx.fillRect(0, 0, w, h);\r
          ctx.globalAlpha = 1;\r
        }\r
      }\r
      if (!still) wake();\r
    };\r
    function wake() {\r
      if (visible && !frame) frame = requestAnimationFrame(paint);\r
    }\r
    const observer = new IntersectionObserver(([entry]) => {\r
      visible = !!entry?.isIntersecting;\r
      wake();\r
    });\r
    observer.observe(canvas);\r
    const resize = new ResizeObserver(wake);\r
    resize.observe(canvas);\r
    function move(e: PointerEvent) {\r
      const rect = canvas!.getBoundingClientRect();\r
      px = (e.clientX - rect.left) / rect.width - 0.5;\r
      py = (e.clientY - rect.top) / rect.height - 0.5;\r
    }\r
    function leave() {\r
      px = py = 0;\r
    }\r
    host.addEventListener('pointermove', move);\r
    host.addEventListener('pointerleave', leave);\r
    motion.addEventListener('change', wake);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      observer.disconnect();\r
      resize.disconnect();\r
      host.removeEventListener('pointermove', move);\r
      host.removeEventListener('pointerleave', leave);\r
      motion.removeEventListener('change', wake);\r
    };\r
  }, [theme, accent, decoration, mode, secondary, bubbles, speed, intensity, response, glow, grain, rank, fill]);\r
  const vars = { '--upr-accent-prop': accent } as CSSProperties;\r
  const titleId = uid + '-t';\r
  const parts = total === null ? null : fmt.parts(total);\r
  const recHref = recPlan?.href;\r
  const ctaText = recPlan ? (recPlan.cta ?? 'Choose ' + recPlan.name) : '';\r
\r
  return (\r
    <section\r
      className={'cg-upr ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <header className="cg-upr__head">\r
        <div className="cg-upr__kicker">\r
          {eyebrow && <span className="cg-upr__eyebrow">{eyebrow}</span>}\r
          {shownNote && <span className="cg-upr__note">{shownNote}</span>}\r
        </div>\r
        <h2 id={titleId} className="cg-upr__title">\r
          {title}\r
        </h2>\r
        {text && <p className="cg-upr__text">{text}</p>}\r
      </header>\r
\r
      <div className="cg-upr__grid">\r
        <div className="cg-upr__meters" role="group" aria-label="Your usage">\r
          {list.length === 0 && (\r
            <p className="cg-upr__empty">No usage to set: the plans below are priced at their base.</p>\r
          )}\r
          {list.map((m) => {\r
            const r = rangeOf(m);\r
            const v = value(m);\r
            const id = uid + '-m-' + m.id;\r
            const inc = rec?.lines.find((l) => l.meter === m.id)?.included ?? 0;\r
            const incFrac = fraction(r, inc);\r
            const style = { '--upr-p': fraction(r, v), '--upr-inc': incFrac } as CSSProperties;\r
            const lo = r.stops ? (r.stops[0] ?? 0) : r.min;\r
            const hi = r.stops ? (r.stops[r.stops.length - 1] ?? 0) : r.max;\r
            return (\r
              <div key={m.id} className="cg-upr__meter" style={style}>\r
                <div className="cg-upr__meter-top">\r
                  <label htmlFor={id} className="cg-upr__label">\r
                    {m.label}\r
                  </label>\r
                  <output htmlFor={id} aria-live="off" className="cg-upr__value">\r
                    {amount(m, v)}\r
                  </output>\r
                </div>\r
                <div className="cg-upr__track">\r
                  <input\r
                    id={id}\r
                    className="cg-upr__range"\r
                    type="range"\r
                    min={r.min}\r
                    max={r.max}\r
                    step={r.step}\r
                    value={position(r, v)}\r
                    aria-valuetext={amount(m, v)}\r
                    onChange={(e) => set(m, Number(e.target.value))}\r
                  />\r
                  {rec && inc > 0 && incFrac > 0 && incFrac < 1 && <span className="cg-upr__inc" aria-hidden="true" />}\r
                </div>\r
                <div className="cg-upr__scale">\r
                  <span>{amount(m, lo)}</span>\r
                  {rec && inc > 0 && (\r
                    <span className="cg-upr__included">\r
                      {rec.name} includes {amount(m, inc)}\r
                    </span>\r
                  )}\r
                  <span>{amount(m, hi)}</span>\r
                </div>\r
              </div>\r
            );\r
          })}\r
        </div>\r
\r
        <canvas aria-hidden="true" ref={canvasRef} className="cg-upr__art" />\r
        <div className="cg-upr__quote">\r
          <p className="cg-upr__quote-label">Your monthly estimate</p>\r
          <p className="cg-upr__figure">\r
            <span className="cg-upr__clip">\r
              <span ref={numRef} className="cg-upr__num">\r
                {parts\r
                  ? parts.map((p, i) => (\r
                      <span key={i} className={p.type === 'currency' ? 'cg-upr__cur' : undefined}>\r
                        {p.value}\r
                      </span>\r
                    ))\r
                  : figure}\r
              </span>\r
              <span ref={ghostRef} className="cg-upr__ghost" aria-hidden="true" />\r
            </span>\r
            {total !== null && <span className="cg-upr__per">/ month</span>}\r
          </p>\r
          {rec ? (\r
            <p className="cg-upr__rec">\r
              <span className="cg-upr__badge">\r
                <svg {...SVG}>\r
                  <path d="m5 12.5 4.5 4.5L19 7.5" />\r
                </svg>\r
                Recommended\r
              </span>\r
              <span className="cg-upr__rec-name">{rec.name}</span>\r
            </p>\r
          ) : (\r
            <p className="cg-upr__rec cg-upr__rec--none">\r
              {plans.length ? 'No plan fits this usage. Try lower numbers or contact us.' : 'No plans to show yet.'}\r
            </p>\r
          )}\r
\r
          {rec && !rec.custom && (\r
            <dl className="cg-upr__lines">\r
              <div className="cg-upr__line">\r
                <dt>Base price</dt>\r
                <dd>{fmt.money(rec.base)}</dd>\r
              </div>\r
              {rec.lines.map((l) => {\r
                const m = meterOf(l.meter);\r
                return (\r
                  <div key={l.meter} className="cg-upr__line">\r
                    <dt>\r
                      {labelOf(l.meter)}\r
                      <small>\r
                        {l.billable > 0\r
                          ? amount(m, l.billable) + ' over ' + amount(m, l.included) + ' included'\r
                          : 'within ' + amount(m, l.included) + ' included'}\r
                      </small>\r
                    </dt>\r
                    <dd>{fmt.money(l.amount)}</dd>\r
                  </div>\r
                );\r
              })}\r
              {rec.capped && (\r
                <div className="cg-upr__line">\r
                  <dt>Spend cap</dt>\r
                  <dd>{'capped at ' + fmt.money(rec.total ?? 0)}</dd>\r
                </div>\r
              )}\r
            </dl>\r
          )}\r
          {rec?.custom && (\r
            <p className="cg-upr__custom">This much usage needs a custom contract. We will price it with you.</p>\r
          )}\r
\r
          {recPlan &&\r
            (recHref ? (\r
              <a className="cg-upr__cta" href={recHref}>\r
                {ctaText}\r
                <svg {...SVG}>\r
                  <path d="M5 12h14m-5-5 5 5-5 5" />\r
                </svg>\r
              </a>\r
            ) : (\r
              <button type="button" className="cg-upr__cta" onClick={() => onChoose?.(recPlan.id, usage)}>\r
                {ctaText}\r
                <svg {...SVG}>\r
                  <path d="M5 12h14m-5-5 5 5-5 5" />\r
                </svg>\r
              </button>\r
            ))}\r
          <p className="cg-upr__fine">Prices exclude tax. Estimates update as you move the sliders.</p>\r
        </div>\r
      </div>\r
\r
      {plans.length > 0 && (\r
        <div className="cg-upr__ladder">\r
          <h3 className="cg-upr__ladder-title">Every plan at this usage</h3>\r
          <ul className="cg-upr__plans">\r
            {result.quotes.map((q) => {\r
              const best = q.id === result.recommended;\r
              const p = plans.find((x) => x.id === q.id);\r
              return (\r
                <li key={q.id} className="cg-upr__plan" data-best={best || undefined} data-fits={q.fits || undefined}>\r
                  <span className="cg-upr__plan-name">\r
                    {q.name}\r
                    {best && (\r
                      <span className="cg-upr__plan-best">\r
                        <svg {...SVG} width={14} height={14}>\r
                          <path d="m5 12.5 4.5 4.5L19 7.5" />\r
                        </svg>\r
                        Best fit\r
                      </span>\r
                    )}\r
                  </span>\r
                  {p?.description && <span className="cg-upr__plan-desc">{p.description}</span>}\r
                  <span className="cg-upr__plan-price">\r
                    {!q.fits ? (\r
                      <span className="cg-upr__plan-over">\r
                        <svg {...SVG} width={14} height={14}>\r
                          <path d="M6 6l12 12M18 6 6 18" />\r
                        </svg>\r
                        {'Over the ' + q.over.map((o) => labelOf(o).toLowerCase()).join(' and ') + ' limit'}\r
                      </span>\r
                    ) : q.total === null ? (\r
                      'Custom price'\r
                    ) : (\r
                      <>\r
                        {fmt.money(q.total)}\r
                        <small> / month</small>\r
                      </>\r
                    )}\r
                  </span>\r
                </li>\r
              );\r
            })}\r
          </ul>\r
        </div>\r
      )}\r
\r
      <p className="cg-upr__sr" role="status" aria-live="polite" aria-atomic="true">\r
        {said}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};