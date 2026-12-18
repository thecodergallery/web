var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';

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

/** Shape of the rendered cost-curve centrepiece. */
export type CostCurveStyle = 'ribbon' | 'area' | 'bars';
/** Bundles a matching set of the curve/theme options below. */
export type UsagePricingPreset = '' | 'default' | 'vivid' | 'minimal' | 'mono';
export type UsagePricingQuality = 'auto' | 'high' | 'low';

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
  /** Second colour for the cost-curve gradient, particles and marker glow. */
  accent2?: string;
  decoration?: 'default' | 'none';
  /** Bundles a matching set of the options below. Overrides values it sets. */
  preset?: UsagePricingPreset;
  /** Shape of the rendered cost curve. */
  curveStyle?: CostCurveStyle;
  /** Meter id that drives the curve's x-axis. Defaults to the first metered (priced) meter. */
  curveMeter?: string;
  /** Curve line / bar thickness, relative scale. */
  curveThickness?: number;
  /** Bloom strength on the curve, marker and particles. */
  glowIntensity?: number;
  /** Film grain over the rendered curve. */
  grainAmount?: number;
  /** How stiff the curve's spring settle is when usage changes. */
  springStiffness?: number;
  /** How quickly the curve's spring motion damps out. */
  springDamping?: number;
  /** Particles flowing along the curve, relative density. 0 turns them off. */
  particleDensity?: number;
  /** Speed of the flowing particles. */
  particleSpeed?: number;
  /** Background dot-grid parallax amount on pointer move. */
  depthParallax?: number;
  /** Background dot-grid opacity. */
  gridOpacity?: number;
  /** Shows the current-usage marker on the curve. */
  showMarker?: boolean;
  /** Pulses a ring around the marker. */
  markerPulse?: boolean;
  /** Rendering quality / sample count for the curve. */
  quality?: UsagePricingQuality;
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

/** Bundled option sets applied by the \`preset\` prop. A preset wins over a matching prop passed alongside it. */
const PRESETS: Record<Exclude<UsagePricingPreset, ''>, Partial<UsagePricingProps>> = {
  default: { curveStyle: 'ribbon', theme: 'dark', accent: '#FF4F8B', accent2: '#FFB454', curveThickness: 1, glowIntensity: 1, grainAmount: 1, springStiffness: 1, springDamping: 1, particleDensity: 1, particleSpeed: 1, depthParallax: 1, gridOpacity: 1, markerPulse: true },
  vivid: { curveStyle: 'ribbon', theme: 'dark', accent: '#FF4F8B', accent2: '#5BE7FF', curveThickness: 1.15, glowIntensity: 1.6, grainAmount: 1.2, springStiffness: 1.3, springDamping: 0.8, particleDensity: 1.6, particleSpeed: 1.4, depthParallax: 1.3, gridOpacity: 1.2, markerPulse: true },
  minimal: { curveStyle: 'area', theme: 'light', accent: '#2A2A2A', accent2: '#6B6B6B', curveThickness: 0.85, glowIntensity: 0, grainAmount: 0, springStiffness: 1.4, springDamping: 1.5, particleDensity: 0, particleSpeed: 1, depthParallax: 0, gridOpacity: 0.4, markerPulse: false },
  mono: { curveStyle: 'bars', theme: 'dark', accent: '#D8D2D6', accent2: '#8A8690', curveThickness: 1, glowIntensity: 0.55, grainAmount: 0.6, springStiffness: 0.8, springDamping: 1.2, particleDensity: 0.4, particleSpeed: 0.8, depthParallax: 0.6, gridOpacity: 0.8, markerPulse: false },
};

// ---------------------------------------------------------------------------
// Cost-curve rendering engine: a small WebGL2 (canvas-2D fallback) line/area/
// bar chart of one plan's cost across a meter's range, spring-eased toward the
// live usage and topped with flowing particles, a marker and bloom + grain.
// ---------------------------------------------------------------------------

type Rgb = [number, number, number];
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const clamp01 = (v: number) => clamp(v, 0, 1);
const rgba = (c: Rgb, a: number) => \`rgba(\${Math.round(c[0])}, \${Math.round(c[1])}, \${Math.round(c[2])}, \${a})\`;

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

const TONDC_GLSL = \`
  vec2 toNdc(vec2 screenPx, vec2 viewportPx) {
    return vec2(screenPx.x / viewportPx.x * 2.0 - 1.0, 1.0 - screenPx.y / viewportPx.y * 2.0);
  }
\`;

const VS_BILLBOARD = \`#version 300 es
  precision highp float;
  in vec2 aQuad;
  uniform vec2 uCenterPx, uHalfPx, uViewportPx;
  out vec2 vUv;
  \${TONDC_GLSL}
  void main() {
    vUv = aQuad;
    gl_Position = vec4(toNdc(uCenterPx + aQuad * uHalfPx, uViewportPx), 0.0, 1.0);
  }
\`;

const VS_GRID = \`#version 300 es
  precision highp float;
  in vec2 aPos;
  uniform vec2 uViewportPx, uParallaxPx;
  uniform float uDpr, uSize;
  void main() {
    vec2 px = aPos * uViewportPx + uParallaxPx * uDpr;
    gl_Position = vec4(px.x / uViewportPx.x * 2.0 - 1.0, 1.0 - px.y / uViewportPx.y * 2.0, 0.0, 1.0);
    gl_PointSize = uSize * uDpr;
  }
\`;
const FS_GRID = \`#version 300 es
  precision highp float;
  uniform vec3 uColor;
  uniform float uAlpha;
  out vec4 fragColor;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float d = dot(c, c);
    if (d > 1.0) discard;
    float a = (1.0 - smoothstep(0.6, 1.0, d)) * uAlpha;
    fragColor = vec4(uColor, a);
  }
\`;

const VS_CURVE = \`#version 300 es
  precision highp float;
  in vec2 aPosPx;
  in float aT;
  in float aAux;
  uniform vec2 uViewportPx;
  out float vT, vAux;
  \${TONDC_GLSL}
  void main() {
    vT = aT;
    vAux = aAux;
    gl_Position = vec4(toNdc(aPosPx, uViewportPx), 0.0, 1.0);
  }
\`;
const FS_CURVE = \`#version 300 es
  precision highp float;
  in float vT, vAux;
  uniform vec3 uColorA, uColorB;
  uniform float uMode, uOpacity;
  out vec4 fragColor;
  void main() {
    vec3 col = mix(uColorA, uColorB, vT);
    float a;
    if (uMode < 0.5) a = 1.0 - smoothstep(0.78, 1.0, abs(vAux));
    else if (uMode < 1.5) a = (1.0 - vAux) * 0.65;
    else a = mix(0.55, 1.0, 1.0 - vAux);
    fragColor = vec4(col, a * uOpacity);
  }
\`;

const VS_DOT = \`#version 300 es
  precision highp float;
  in vec2 aPosPx;
  in float aSize;
  in float aAlpha;
  uniform vec2 uViewportPx;
  uniform float uDpr;
  out float vAlpha;
  \${TONDC_GLSL}
  void main() {
    vAlpha = aAlpha;
    gl_Position = vec4(toNdc(aPosPx, uViewportPx), 0.0, 1.0);
    gl_PointSize = aSize * uDpr;
  }
\`;
const FS_DOT = \`#version 300 es
  precision highp float;
  in float vAlpha;
  uniform vec3 uColor;
  out vec4 fragColor;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float d = dot(c, c);
    float a = exp(-d * 2.2) * vAlpha;
    fragColor = vec4(uColor, a);
  }
\`;

const FS_RING = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform vec3 uColor;
  uniform float uAlpha;
  out vec4 fragColor;
  void main() {
    float d = length(vUv);
    float ring = smoothstep(0.75, 0.95, d) * (1.0 - smoothstep(0.95, 1.0, d));
    fragColor = vec4(uColor, ring * uAlpha);
  }
\`;

const FS_BRIGHT = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uTex;
  uniform float uThreshold, uBoost;
  out vec4 fragColor;
  void main() {
    vec2 uv = vUv * 0.5 + 0.5;
    vec4 c = texture(uTex, uv);
    vec3 bright = max(c.rgb - uThreshold, 0.0) * uBoost;
    fragColor = vec4(bright, c.a);
  }
\`;

const FS_BLUR = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uDir;
  out vec4 fragColor;
  void main() {
    vec2 uv = vUv * 0.5 + 0.5;
    float w0 = 0.227027, w1 = 0.1945946, w2 = 0.1216216, w3 = 0.054054, w4 = 0.016216;
    vec4 sum = texture(uTex, uv) * w0;
    sum += (texture(uTex, uv + uDir * 1.0) + texture(uTex, uv - uDir * 1.0)) * w1;
    sum += (texture(uTex, uv + uDir * 2.0) + texture(uTex, uv - uDir * 2.0)) * w2;
    sum += (texture(uTex, uv + uDir * 3.0) + texture(uTex, uv - uDir * 3.0)) * w3;
    sum += (texture(uTex, uv + uDir * 4.0) + texture(uTex, uv - uDir * 4.0)) * w4;
    fragColor = sum;
  }
\`;

const FS_COMPOSITE = \`#version 300 es
  precision highp float;
  in vec2 vUv;
  uniform sampler2D uBase, uBloom;
  uniform float uBloomStrength, uGrain, uTime;
  out vec4 fragColor;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  void main() {
    vec2 uv = vUv * 0.5 + 0.5;
    vec4 base = texture(uBase, uv);
    vec4 bloom = texture(uBloom, uv);
    vec3 hdr = base.rgb + bloom.rgb * uBloomStrength;
    float lum = max(dot(hdr, vec3(0.299, 0.587, 0.114)), 1e-4);
    float lumT = lum / (1.0 + lum * 0.5);
    vec3 col = hdr * (lumT / lum);
    float n = (hash(uv * vec2(1920.0, 1080.0) + uTime) - 0.5) * uGrain;
    fragColor = vec4(col + n, base.a);
  }
\`;

interface Prog {
  prog: WebGLProgram;
  u: Map<string, WebGLUniformLocation | null>;
  a: Map<string, number>;
}
const uLoc = (p: Prog, name: string) => p.u.get(name) ?? null;
const aLoc = (p: Prog, name: string) => p.a.get(name) ?? -1;

function makeProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): Prog {
  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type) as WebGLShader;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram() as WebGLProgram;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(prog));
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  const u = new Map<string, WebGLUniformLocation | null>();
  const nu = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < nu; i++) {
    const info = gl.getActiveUniform(prog, i);
    if (info) u.set(info.name, gl.getUniformLocation(prog, info.name));
  }
  const a = new Map<string, number>();
  const na = gl.getProgramParameter(prog, gl.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < na; i++) {
    const info = gl.getActiveAttrib(prog, i);
    if (info) a.set(info.name, gl.getAttribLocation(prog, info.name));
  }
  return { prog, u, a };
}

interface Fbo {
  fb: WebGLFramebuffer;
  tex: WebGLTexture;
  w: number;
  h: number;
}
function makeFbo(gl: WebGL2RenderingContext, w: number, h: number): Fbo {
  const tex = gl.createTexture() as WebGLTexture;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer() as WebGLFramebuffer;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fb, tex, w, h };
}
function freeFbo(gl: WebGL2RenderingContext, f: Fbo | null) {
  if (!f) return;
  gl.deleteFramebuffer(f.fb);
  gl.deleteTexture(f.tex);
}

/** Builds a triangle-strip ribbon (2 verts/sample: center ± normal*half). aAux = -1..1 across the thickness. */
function buildRibbon(xs: Float32Array, ys: Float32Array, thickness: number): Float32Array {
  const n = xs.length;
  const out = new Float32Array(n * 2 * 4);
  let o = 0;
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) : 0;
    const x0 = xs[Math.max(0, i - 1)] ?? 0;
    const x1 = xs[Math.min(n - 1, i + 1)] ?? 0;
    const y0 = ys[Math.max(0, i - 1)] ?? 0;
    const y1 = ys[Math.min(n - 1, i + 1)] ?? 0;
    let dx = x1 - x0;
    let dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const nx = -dy;
    const ny = dx;
    const half = thickness / 2;
    const cx = xs[i] ?? 0;
    const cy = ys[i] ?? 0;
    out[o++] = cx + nx * half;
    out[o++] = cy + ny * half;
    out[o++] = t;
    out[o++] = 1;
    out[o++] = cx - nx * half;
    out[o++] = cy - ny * half;
    out[o++] = t;
    out[o++] = -1;
  }
  return out;
}

/** Triangle-strip from each sample down to the baseline. aAux = 0 at the line, 1 at the baseline. */
function buildArea(xs: Float32Array, ys: Float32Array, baselineY: number): Float32Array {
  const n = xs.length;
  const out = new Float32Array(n * 2 * 4);
  let o = 0;
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) : 0;
    const cx = xs[i] ?? 0;
    const cy = ys[i] ?? 0;
    out[o++] = cx;
    out[o++] = cy;
    out[o++] = t;
    out[o++] = 0;
    out[o++] = cx;
    out[o++] = baselineY;
    out[o++] = t;
    out[o++] = 1;
  }
  return out;
}

/** Independent triangles, two per bar (6 verts/sample). aAux = 0 at the top, 1 at the baseline. */
function buildBars(xs: Float32Array, ys: Float32Array, baselineY: number, halfW: number): Float32Array {
  const n = xs.length;
  const out = new Float32Array(n * 6 * 4);
  let o = 0;
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) : 0;
    const cx = xs[i] ?? 0;
    const top = ys[i] ?? 0;
    const l = cx - halfW;
    const r = cx + halfW;
    const verts: [number, number, number][] = [
      [l, top, 0],
      [r, top, 0],
      [l, baselineY, 1],
      [r, top, 0],
      [r, baselineY, 1],
      [l, baselineY, 1],
    ];
    for (const [x, y, aux] of verts) {
      out[o++] = x;
      out[o++] = y;
      out[o++] = t;
      out[o++] = aux;
    }
  }
  return out;
}

interface CurveData {
  samplesY: Float32Array;
  markerX: number;
  markerY: number;
  meterLabel: string;
  planName: string;
}

interface GraphOpts {
  theme: 'dark' | 'light';
  accent2: string;
  curveStyle: CostCurveStyle;
  curveThickness: number;
  glowIntensity: number;
  grainAmount: number;
  springStiffness: number;
  springDamping: number;
  particleDensity: number;
  particleSpeed: number;
  depthParallax: number;
  gridOpacity: number;
  showMarker: boolean;
  markerPulse: boolean;
  quality: UsagePricingQuality;
  reduced: boolean;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "relative box-border w-full max-w-full min-w-0 @container isolate overflow-hidden p-[clamp(20px,5vw,56px)] border border-[color:var(--upr-border)] rounded-[28px] bg-[color:var(--upr-bg)] text-[color:var(--upr-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--upr-accent:var(--cg-accent,var(--upr-accent-prop,#ff4f8b))] [--upr-focus:var(--cg-focus,var(--upr-strong))] [--upr-ink:var(--cg-ink,#1a0710)] [--upr-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--upr-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--upr-thumb:26px] data-[theme=dark]:[--upr-bg:var(--cg-card,#140d11)] data-[theme=dark]:[--upr-fg:var(--cg-card-fg,var(--cg-fg,#f8eef3))] data-[theme=dark]:[--upr-muted:var(--cg-muted,#b8a5ae)] data-[theme=dark]:[--upr-border:var(--cg-border,#33242c)] data-[theme=dark]:[--upr-strong:var(--cg-accent-text,var(--upr-accent))] data-[theme=dark]:[--upr-panel:color-mix(in_oklab,var(--upr-accent)_10%,var(--upr-bg))] data-[theme=dark]:[--upr-rail:color-mix(in_oklab,var(--upr-fg)_48%,var(--upr-bg))] data-[theme=dark]:[--upr-btn:var(--upr-accent)] data-[theme=dark]:[--upr-btn-text:var(--upr-ink)] data-[theme=dark]:[--upr-stage-bg:#0b0710] data-[theme=light]:[--upr-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--upr-fg:var(--cg-card-fg,var(--cg-fg,#22121a))] data-[theme=light]:[--upr-muted:var(--cg-muted,#6c5862)] data-[theme=light]:[--upr-border:var(--cg-border,#eedfe6)] data-[theme=light]:[--upr-strong:var(--cg-accent-text,color-mix(in_oklab,var(--upr-accent)_70%,#300012))] data-[theme=light]:[--upr-panel:color-mix(in_oklab,var(--upr-accent)_7%,var(--upr-bg))] data-[theme=light]:[--upr-rail:color-mix(in_oklab,var(--upr-fg)_45%,var(--upr-bg))] data-[theme=light]:[--upr-btn:var(--upr-strong)] data-[theme=light]:[--upr-btn-text:var(--cg-paper,#ffffff)] data-[theme=light]:[--upr-stage-bg:#f3eef1] before:content-[''] before:absolute before:inset-0 before:-z-10 before:pointer-events-none before:[background:radial-gradient(50%_60%_at_100%_0%,color-mix(in_oklab,var(--upr-accent)_20%,transparent),transparent_70%),radial-gradient(40%_50%_at_0%_100%,color-mix(in_oklab,var(--upr-accent)_9%,transparent),transparent_70%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",
  head: "grid gap-3 max-w-[720px] mb-[clamp(24px,4vw,40px)]",
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",
  eyebrow: "text-[color:var(--upr-strong)] [font:600_12px/1.3_var(--upr-mono)] tracking-[0.16em] uppercase",
  note: "py-[3px] px-2.5 border border-[color:var(--upr-border)] rounded-full text-[color:var(--upr-muted)] text-[12px] leading-[1.4]",
  title: "m-0 [font-family:var(--upr-display)] text-[length:clamp(30px,5.2cqi,52px)] font-[650] leading-[1.05] tracking-[-0.025em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[58ch] text-[color:var(--upr-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  graph: "relative w-full overflow-hidden rounded-[22px] border border-[color:var(--upr-border)] [height:clamp(170px,19vw,236px)] bg-[color:var(--upr-stage-bg)] mb-5 isolate forced-colors:hidden after:content-[''] after:absolute after:inset-0 after:[background-image:radial-gradient(circle,var(--upr-border)_1px,transparent_1px)] after:[background-size:16px_16px] after:opacity-60 data-[ready]:after:opacity-0 after:transition-opacity after:duration-500 motion-reduce:after:transition-none",
  graphCanvas: "absolute inset-0 block size-full",
  graphCaption: "absolute left-3.5 bottom-2.5 z-10 text-[11px] font-medium tracking-wide text-[color:var(--upr-muted)] [text-shadow:0_1px_3px_rgba(0,0,0,0.4)]",
  grid: "grid gap-5 items-start @min-[760px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @min-[760px]:gap-7",
  meters: "grid min-w-0 py-2 px-[clamp(16px,3vw,28px)] border border-[color:var(--upr-border)] rounded-[22px] bg-[color:color-mix(in_oklab,var(--upr-bg)_80%,transparent)]",
  meter: "grid gap-1.5 min-w-0 pt-[18px] pb-4 [&+&]:border-t [&+&]:border-dashed [&+&]:border-[color:var(--upr-border)]",
  meterTop: "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
  label: "min-w-0 text-[15px] font-semibold leading-[1.35] [overflow-wrap:anywhere] cursor-pointer",
  value: "text-[color:var(--upr-strong)] [font:600_18px/1.3_var(--upr-mono)] tabular-nums [overflow-wrap:anywhere]",
  track: "relative",
  range: "block box-border w-full h-11 m-0 p-0 bg-transparent [-webkit-appearance:none] appearance-none cursor-pointer touch-pan-y rounded-xl focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--upr-focus)] [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-lg [&::-webkit-slider-runnable-track]:[background:linear-gradient(to_right,var(--upr-strong)_calc(var(--upr-thumb)_/_2_+_(100%_-_var(--upr-thumb))_*_var(--upr-p)),var(--upr-rail)_0)] [&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-lg [&::-moz-range-track]:[background:linear-gradient(to_right,var(--upr-strong)_calc(var(--upr-thumb)_/_2_+_(100%_-_var(--upr-thumb))_*_var(--upr-p)),var(--upr-rail)_0)] [&::-webkit-slider-thumb]:[-webkit-appearance:none] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:size-[var(--upr-thumb)] [&::-webkit-slider-thumb]:mt-[calc((8px_-_var(--upr-thumb))_/_2)] [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-[color:var(--upr-strong)] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[color:var(--upr-bg)] [&::-webkit-slider-thumb]:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--upr-accent)_18%,transparent)] [&::-webkit-slider-thumb]:[transition:transform_.18s_ease] [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-[var(--upr-thumb)] [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-[color:var(--upr-strong)] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[color:var(--upr-bg)] [&::-moz-range-thumb]:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--upr-accent)_18%,transparent)] [&::-moz-range-thumb]:[transition:transform_.18s_ease] active:[&::-webkit-slider-thumb]:[transform:scale(1.12)] active:[&::-moz-range-thumb]:[transform:scale(1.12)] motion-reduce:[&::-webkit-slider-thumb]:[transition:none] motion-reduce:[&::-moz-range-thumb]:[transition:none] forced-colors:[&::-webkit-slider-runnable-track]:[background:CanvasText] forced-colors:[&::-moz-range-track]:[background:CanvasText] forced-colors:[&::-webkit-slider-thumb]:border-[CanvasText] forced-colors:[&::-webkit-slider-thumb]:bg-[Canvas] forced-colors:[&::-moz-range-thumb]:border-[CanvasText] forced-colors:[&::-moz-range-thumb]:bg-[Canvas]",
  inc: "absolute top-1/2 left-[calc(var(--upr-thumb)_/_2_+_(100%_-_var(--upr-thumb))_*_var(--upr-inc))] w-0.5 h-[18px] rounded-[2px] bg-[color:var(--upr-fg)] [transform:translate(-50%,-50%)] pointer-events-none forced-colors:bg-[CanvasText]",
  scale: "flex flex-wrap justify-between gap-x-3 gap-y-1 text-[color:var(--upr-muted)] text-[12.5px] leading-[1.4] tabular-nums",
  included: "inline-flex items-center gap-1.5 text-[color:var(--upr-fg)] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-0.5 before:h-3 before:rounded-[2px] before:bg-[color:var(--upr-fg)] forced-colors:before:bg-[CanvasText]",
  empty: "m-0 py-[18px] text-[color:var(--upr-muted)] text-[14px]",
  quote: "@container grid gap-3.5 min-w-0 p-[clamp(20px,3vw,28px)] border border-[color:color-mix(in_oklab,var(--upr-accent)_30%,var(--upr-border))] rounded-[22px] bg-[color:var(--upr-panel)]",
  quoteLabel: "m-0 text-[color:var(--upr-muted)] [font:600_12px/1.3_var(--upr-mono)] tracking-[0.14em] uppercase",
  figure: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 m-0 min-w-0",
  clip: "relative inline-block max-w-full [overflow:visible_clip] py-[0.06em] [font-family:var(--upr-display)] text-[length:clamp(40px,15cqi,76px)] font-[650] leading-[1.02] tracking-[-0.035em] tabular-nums",
  num: "inline-block max-w-full [overflow-wrap:anywhere]",
  cur: "mr-[0.04em] text-[color:var(--upr-strong)] text-[0.56em] align-[0.55em]",
  ghost: "absolute top-[0.06em] left-0 whitespace-nowrap opacity-0 pointer-events-none",
  per: "text-[color:var(--upr-muted)] text-[15px]",
  rec: "flex flex-wrap items-center gap-x-3 gap-y-2 m-0",
  recNone: "m-0 text-[color:var(--upr-muted)] text-[15px] leading-[1.5]",
  badge: "inline-flex items-center gap-1.5 py-[5px] pr-3 pl-[9px] rounded-full bg-[color:var(--upr-btn)] text-[color:var(--upr-btn-text)] text-[13px] font-[650] leading-[1.2] forced-colors:border forced-colors:border-[ButtonText]",
  recName: "min-w-0 [font-family:var(--upr-display)] text-[24px] font-[650] leading-[1.2] [overflow-wrap:anywhere]",
  lines: "grid m-0",
  line: "flex items-baseline justify-between gap-3 py-2.5 border-t border-dashed border-[color:color-mix(in_oklab,var(--upr-accent)_26%,var(--upr-border))]",
  dt: "grid gap-0.5 min-w-0 text-[14.5px] leading-[1.4] [overflow-wrap:anywhere]",
  small: "text-[color:var(--upr-muted)] text-[12.5px]",
  dd: "flex-none m-0 [font:600_14.5px/1.4_var(--upr-mono)] tabular-nums text-right",
  custom: "m-0 text-[color:var(--upr-muted)] text-[15px] leading-[1.5]",
  cta: "group inline-flex items-center justify-center gap-2.5 box-border w-full min-h-[50px] py-2.5 px-5 border-0 rounded-[14px] bg-[color:var(--upr-btn)] text-[color:var(--upr-btn-text)] [font:inherit] text-[16px] font-[650] text-center no-underline [overflow-wrap:anywhere] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--upr-focus)] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText]",
  ctaIcon: "flex-none [transition:transform_.25s_cubic-bezier(.2,.9,.2,1)] group-hover:[transform:translateX(4px)] motion-reduce:[transition:none]",
  fine: "m-0 text-[color:var(--upr-muted)] text-[12.5px] leading-[1.5]",
  ladder: "mt-[clamp(24px,4vw,36px)]",
  ladderTitle: "m-0 mb-3 text-[color:var(--upr-muted)] [font:600_12px/1.3_var(--upr-mono)] tracking-[0.14em] uppercase",
  plans: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] m-0 p-0 list-none border-t border-[color:var(--upr-border)]",
  plan: "relative flex flex-col gap-1.5 min-w-0 pt-4 px-4 pb-[18px] border-b border-[color:var(--upr-border)] data-[best]:bg-[color:var(--upr-panel)] before:content-[''] before:absolute before:-top-px before:left-0 before:right-0 before:h-[3px] before:bg-[color:var(--upr-strong)] before:[transform:scaleX(0)] before:origin-left before:[transition:transform_.4s_cubic-bezier(.2,.9,.2,1)] data-[best]:before:[transform:scaleX(1)] motion-reduce:before:[transition:none] forced-colors:before:bg-[CanvasText] forced-colors:data-[best]:outline-2 forced-colors:data-[best]:outline-[Highlight] forced-colors:data-[best]:-outline-offset-2",
  planName: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[16px] font-[650] leading-[1.3] [overflow-wrap:anywhere]",
  planBest: "inline-flex items-center gap-1 text-[color:var(--upr-strong)] text-[12.5px] font-semibold",
  planDesc: "text-[color:var(--upr-muted)] text-[13.5px] leading-[1.45] [overflow-wrap:anywhere]",
  planPrice: "mt-auto pt-1.5 [font:600_18px/1.3_var(--upr-mono)] tabular-nums [overflow-wrap:anywhere]",
  planSmall: "text-[color:var(--upr-muted)] text-[12.5px] font-medium",
  planOver: "inline-flex items-start gap-1.5 text-[color:var(--upr-muted)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-[13.5px] font-medium leading-[1.4]",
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

export default function UsagePricing(rawProps: UsagePricingProps) {
  const preset = rawProps.preset || '';
  const po = preset ? { ...rawProps, ...PRESETS[preset as Exclude<UsagePricingPreset, ''>] } : rawProps;
  const {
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
    accent = '#FF4F8B',
    accent2 = '#FFB454',
    decoration = 'default',
    curveStyle = 'ribbon',
    curveMeter,
    curveThickness = 1,
    glowIntensity = 1,
    grainAmount = 1,
    springStiffness = 1,
    springDamping = 1,
    particleDensity = 1,
    particleSpeed = 1,
    depthParallax = 1,
    gridOpacity = 1,
    showMarker = true,
    markerPulse = true,
    quality = 'auto',
    className = '',
  } = po;
  const uid = useId();
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const graphRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<{ sync: () => void } | null>(null);
  const targetRef = useRef<CurveData | null>(null);
  const opts = useRef<GraphOpts>({
    theme, accent2, curveStyle, curveThickness, glowIntensity, grainAmount, springStiffness, springDamping,
    particleDensity, particleSpeed, depthParallax, gridOpacity, showMarker, markerPulse, quality, reduced,
  });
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

  // Cost-curve centrepiece: one plan's price across a meter's range, spring-eased toward live usage.
  const curveMeterId = useMemo(() => {
    if (curveMeter && list.some((m) => m.id === curveMeter)) return curveMeter;
    const priced = list.find((m) => plans.some((pl) => pl.rates?.[m.id]));
    return priced?.id ?? list[0]?.id;
  }, [curveMeter, list, plans]);
  const chartPlan = useMemo(() => {
    const recP = plans.find((pl) => pl.id === result.recommended && !pl.custom);
    return recP ?? plans.find((pl) => !pl.custom) ?? null;
  }, [plans, result.recommended]);
  const curveN = quality === 'low' ? 18 : quality === 'high' ? 40 : 28;
  const curveData = useMemo<CurveData | null>(() => {
    if (!curveMeterId || !chartPlan) return null;
    const m = list.find((x) => x.id === curveMeterId);
    if (!m) return null;
    const r = rangeOf(m);
    const n = Math.max(2, curveN);
    const raw = new Float32Array(n);
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const v = r.stops ? (r.stops[Math.round(t * (r.stops.length - 1))] ?? 0) : r.min + t * (r.max - r.min);
      const u = { ...usage, [curveMeterId]: v };
      const cost = priceFor(u, [chartPlan]).quotes[0]?.total ?? 0;
      raw[i] = cost;
      if (cost < lo) lo = cost;
      if (cost > hi) hi = cost;
    }
    hi = Math.max(hi * 1.08, hi + 1, 1);
    lo = 0;
    const span = Math.max(hi - lo, 1e-6);
    const samplesY = new Float32Array(n);
    for (let i = 0; i < n; i++) samplesY[i] = clamp01(((raw[i] ?? 0) - lo) / span);
    const curVal = usage[curveMeterId] ?? clampTo(r, m.defaultValue ?? m.min ?? 0);
    const curCost = priceFor(usage, [chartPlan]).quotes[0]?.total ?? 0;
    return {
      samplesY,
      markerX: fraction(r, curVal),
      markerY: clamp01((curCost - lo) / span),
      meterLabel: m.label,
      planName: chartPlan.name,
    };
  }, [curveMeterId, chartPlan, list, usage, curveN]);
  const graphCaption = curveData ? \`\${curveData.planName} plan \\u2014 cost as \${curveData.meterLabel.toLowerCase()} grows\` : '';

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

  // Cost-curve engine: mounted once; reads live options and curve data from refs each frame.
  useEffect(() => {
    const root = graphRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const forced = window.matchMedia('(forced-colors: active)');
    if (forced.matches) return;
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const pc = probe.getContext('2d', { willReadFrequently: true });
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const lowPower = coarse || (navigator.hardwareConcurrency || 8) <= 4;

    const gl: WebGL2RenderingContext | null = canvas.getContext('webgl2', {
      alpha: false, antialias: true, premultipliedAlpha: false, powerPreference: 'high-performance',
    }) as WebGL2RenderingContext | null;
    const ctx2d = gl ? null : canvas.getContext('2d');
    if (!gl && !ctx2d) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let onScreen = false;
    let shown = document.visibilityState !== 'hidden';
    let dirty = true;
    let gridCount = 0;
    let curY = new Float32Array(0);
    let velY = new Float32Array(0);
    let markerX = 0;
    let markerY = 0;
    let markerVX = 0;
    let markerVY = 0;
    let parX = 0;
    let parY = 0;
    let parTX = 0;
    let parTY = 0;
    const particlePhase = new Float32Array(48);
    const particleSeed = new Float32Array(48);
    for (let i = 0; i < 48; i++) {
      particlePhase[i] = Math.random();
      particleSeed[i] = Math.random();
    }
    let col = { accent: [255, 79, 139] as Rgb, accent2: [255, 180, 84] as Rgb, bg: [11, 7, 16] as Rgb, fg: [248, 238, 243] as Rgb };

    const toRgb = (c: string, fb: Rgb): Rgb => {
      if (!pc || !c) return fb;
      pc.fillStyle = '#010203';
      pc.fillStyle = c;
      if (pc.fillStyle === '#010203' && c !== '#010203') return fb;
      pc.clearRect(0, 0, 1, 1);
      pc.fillRect(0, 0, 1, 1);
      const d = pc.getImageData(0, 0, 1, 1).data;
      return [d[0] ?? fb[0], d[1] ?? fb[1], d[2] ?? fb[2]];
    };
    const readColors = () => {
      const cs = getComputedStyle(root);
      const o = opts.current;
      col = {
        accent: toRgb(cs.getPropertyValue('--upr-accent').trim(), [255, 79, 139]),
        accent2: toRgb(o.accent2, [255, 180, 84]),
        bg: toRgb(cs.getPropertyValue('--upr-stage-bg').trim(), o.theme === 'light' ? [243, 238, 241] : [11, 7, 16]),
        fg: toRgb(cs.getPropertyValue('--upr-fg').trim(), o.theme === 'light' ? [34, 18, 26] : [248, 238, 243]),
      };
    };

    let progGrid: Prog | null = null;
    let progCurve: Prog | null = null;
    let progDot: Prog | null = null;
    let progRing: Prog | null = null;
    let progBright: Prog | null = null;
    let progBlur: Prog | null = null;
    let progComposite: Prog | null = null;
    let quadBuf: WebGLBuffer | null = null;
    let gridBuf: WebGLBuffer | null = null;
    let curveBuf: WebGLBuffer | null = null;
    let particleBuf: WebGLBuffer | null = null;
    let markerBuf: WebGLBuffer | null = null;
    let fboBase: Fbo | null = null;
    let fboBright: Fbo | null = null;
    let fboBlurA: Fbo | null = null;
    let fboBlurB: Fbo | null = null;

    if (gl) {
      progGrid = makeProgram(gl, VS_GRID, FS_GRID);
      progCurve = makeProgram(gl, VS_CURVE, FS_CURVE);
      progDot = makeProgram(gl, VS_DOT, FS_DOT);
      progRing = makeProgram(gl, VS_BILLBOARD, FS_RING);
      progBright = makeProgram(gl, VS_BILLBOARD, FS_BRIGHT);
      progBlur = makeProgram(gl, VS_BILLBOARD, FS_BLUR);
      progComposite = makeProgram(gl, VS_BILLBOARD, FS_COMPOSITE);
      quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gridBuf = gl.createBuffer();
      curveBuf = gl.createBuffer();
      particleBuf = gl.createBuffer();
      markerBuf = gl.createBuffer();
    }

    const drawBillboard = (prog: Prog, cx: number, cy: number, halfX: number, setUniforms: () => void, vp?: [number, number], halfY?: number) => {
      if (!gl) return;
      gl.useProgram(prog.prog);
      gl.uniform2f(uLoc(prog, 'uCenterPx'), cx, cy);
      gl.uniform2f(uLoc(prog, 'uHalfPx'), halfX, halfY ?? halfX);
      gl.uniform2f(uLoc(prog, 'uViewportPx'), vp ? vp[0] : canvas.width, vp ? vp[1] : canvas.height);
      setUniforms();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(aLoc(prog, 'aQuad'));
      gl.vertexAttribPointer(aLoc(prog, 'aQuad'), 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const buildGrid = () => {
      if (!gl || !gridBuf) return;
      const spacing = 26;
      const cols = Math.max(2, Math.round(w / spacing));
      const rows = Math.max(2, Math.round(h / spacing));
      const pts: number[] = [];
      for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) pts.push(c / cols, r / rows);
      gridCount = pts.length / 2;
      gl.bindBuffer(gl.ARRAY_BUFFER, gridBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
    };

    const resizeFbos = () => {
      if (!gl) return;
      freeFbo(gl, fboBase);
      freeFbo(gl, fboBright);
      freeFbo(gl, fboBlurA);
      freeFbo(gl, fboBlurB);
      fboBase = makeFbo(gl, canvas.width, canvas.height);
      const hw = Math.max(1, canvas.width >> 1);
      const hh = Math.max(1, canvas.height >> 1);
      fboBright = makeFbo(gl, hw, hh);
      fboBlurA = makeFbo(gl, hw, hh);
      fboBlurB = makeFbo(gl, hw, hh);
    };

    const ensureSpringArrays = () => {
      const tgt = targetRef.current;
      const n = tgt?.samplesY.length ?? 0;
      if (curY.length !== n) {
        curY = tgt ? tgt.samplesY.slice() : new Float32Array(n);
        velY = new Float32Array(n);
        if (tgt) {
          markerX = tgt.markerX;
          markerY = tgt.markerY;
        }
      }
    };

    const settling = () => {
      const tgt = targetRef.current;
      if (!tgt) return false;
      for (let i = 0; i < curY.length; i++) {
        if (Math.abs((tgt.samplesY[i] ?? 0) - (curY[i] ?? 0)) > 0.001 || Math.abs(velY[i] ?? 0) > 0.001) return true;
      }
      if (Math.abs(tgt.markerX - markerX) > 0.001 || Math.abs(tgt.markerY - markerY) > 0.001) return true;
      return false;
    };
    const moving = () => !opts.current.reduced && (settling() || opts.current.particleDensity > 0 || opts.current.markerPulse);
    const canRun = () => onScreen && shown && w > 0 && h > 0;

    const stepSprings = (dtMs: number) => {
      const o = opts.current;
      const tgt = targetRef.current;
      if (!tgt) return;
      if (o.reduced) {
        curY.set(tgt.samplesY);
        velY.fill(0);
        markerX = tgt.markerX;
        markerY = tgt.markerY;
        markerVX = 0;
        markerVY = 0;
        return;
      }
      const k = 70 * clamp(o.springStiffness, 0.1, 3);
      const c = 12 * clamp(o.springDamping, 0.1, 3);
      const dt = Math.min(dtMs, 48) / 1000;
      for (let i = 0; i < curY.length; i++) {
        const target = tgt.samplesY[i] ?? 0;
        const acc = (target - (curY[i] ?? 0)) * k - (velY[i] ?? 0) * c;
        velY[i] = (velY[i] ?? 0) + acc * dt;
        curY[i] = (curY[i] ?? 0) + (velY[i] ?? 0) * dt;
      }
      const accX = (tgt.markerX - markerX) * k - markerVX * c;
      markerVX += accX * dt;
      markerX += markerVX * dt;
      const accY = (tgt.markerY - markerY) * k - markerVY * c;
      markerVY += accY * dt;
      markerY += markerVY * dt;
      if (o.depthParallax > 0) {
        parX += (parTX - parX) * Math.min(1, dt * 6);
        parY += (parTY - parY) * Math.min(1, dt * 6);
      } else {
        parX = 0;
        parY = 0;
      }
      if (o.particleDensity > 0) {
        const speed = clamp(o.particleSpeed, 0.1, 3) * 0.12;
        for (let i = 0; i < particlePhase.length; i++) particlePhase[i] = ((particlePhase[i] ?? 0) + dt * speed) % 1;
      }
    };

    const layout = (W: number, H: number) => {
      const padL = W * 0.03;
      const padR = W * 0.03;
      const padT = H * 0.16;
      const padB = H * 0.22;
      const n = curY.length;
      const xs = new Float32Array(n);
      const ys = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const fx = n > 1 ? i / (n - 1) : 0;
        xs[i] = padL + fx * (W - padL - padR);
        ys[i] = H - padB - clamp01(curY[i] ?? 0) * (H - padT - padB);
      }
      return { xs, ys, padL, padR, padT, padB, baselineY: H - padB };
    };

    const drawGL = (dtMs: number) => {
      if (!gl || !progGrid || !progCurve || !progDot || !progRing || !progBright || !progBlur || !progComposite) return;
      clock += dtMs / 1000;
      const o = opts.current;
      const W = canvas.width;
      const H = canvas.height;
      const { xs, ys, padL, padR, baselineY } = layout(W, H);
      const n = xs.length;

      gl.bindFramebuffer(gl.FRAMEBUFFER, fboBase!.fb);
      gl.viewport(0, 0, W, H);
      gl.clearColor(col.bg[0] / 255, col.bg[1] / 255, col.bg[2] / 255, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);

      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(progGrid.prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gridBuf);
      gl.enableVertexAttribArray(aLoc(progGrid, 'aPos'));
      gl.vertexAttribPointer(aLoc(progGrid, 'aPos'), 2, gl.FLOAT, false, 8, 0);
      gl.uniform2f(uLoc(progGrid, 'uViewportPx'), W, H);
      gl.uniform2f(uLoc(progGrid, 'uParallaxPx'), parX * clamp(o.depthParallax, 0, 2), parY * clamp(o.depthParallax, 0, 2));
      gl.uniform1f(uLoc(progGrid, 'uDpr'), dpr);
      gl.uniform1f(uLoc(progGrid, 'uSize'), 2.2);
      gl.uniform3f(uLoc(progGrid, 'uColor'), col.fg[0] / 255, col.fg[1] / 255, col.fg[2] / 255);
      gl.uniform1f(uLoc(progGrid, 'uAlpha'), 0.1 * clamp(o.gridOpacity, 0, 2));
      gl.drawArrays(gl.POINTS, 0, gridCount);

      if (n >= 2) {
        const thickness = (H * 0.018 + 2 * dpr) * clamp(o.curveThickness, 0.4, 2);
        gl.useProgram(progCurve.prog);
        const aPos = aLoc(progCurve, 'aPosPx');
        const aT = aLoc(progCurve, 'aT');
        const aAux = aLoc(progCurve, 'aAux');
        gl.uniform2f(uLoc(progCurve, 'uViewportPx'), W, H);
        gl.uniform3f(uLoc(progCurve, 'uColorA'), col.accent[0] / 255, col.accent[1] / 255, col.accent[2] / 255);
        gl.uniform3f(uLoc(progCurve, 'uColorB'), col.accent2[0] / 255, col.accent2[1] / 255, col.accent2[2] / 255);
        gl.uniform1f(uLoc(progCurve, 'uOpacity'), 1);
        const bindCurveBuf = (data: Float32Array) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, curveBuf);
          gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
          gl.enableVertexAttribArray(aPos);
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
          gl.enableVertexAttribArray(aT);
          gl.vertexAttribPointer(aT, 1, gl.FLOAT, false, 16, 8);
          gl.enableVertexAttribArray(aAux);
          gl.vertexAttribPointer(aAux, 1, gl.FLOAT, false, 16, 12);
        };
        if (o.curveStyle === 'area') {
          gl.uniform1f(uLoc(progCurve, 'uMode'), 1);
          bindCurveBuf(buildArea(xs, ys, baselineY));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
          gl.uniform1f(uLoc(progCurve, 'uMode'), 0);
          bindCurveBuf(buildRibbon(xs, ys, thickness * 0.6));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
        } else if (o.curveStyle === 'bars') {
          gl.uniform1f(uLoc(progCurve, 'uMode'), 2);
          const barHalfW = Math.max(2 * dpr, ((W - padL - padR) / n) * 0.34);
          bindCurveBuf(buildBars(xs, ys, baselineY, barHalfW));
          gl.drawArrays(gl.TRIANGLES, 0, n * 6);
        } else {
          gl.uniform1f(uLoc(progCurve, 'uMode'), 0);
          bindCurveBuf(buildRibbon(xs, ys, thickness));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
        }
      }

      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      if (o.particleDensity > 0 && !o.reduced && n >= 2) {
        const count = Math.round(clamp(o.particleDensity, 0, 2) * 22);
        const buf = new Float32Array(count * 4);
        for (let i = 0; i < count; i++) {
          const ph = particlePhase[i % particlePhase.length] ?? 0;
          const fIdx = ph * (n - 1);
          const i0 = Math.floor(fIdx);
          const i1 = Math.min(n - 1, i0 + 1);
          const fr = fIdx - i0;
          const py = (ys[i0] ?? 0) * (1 - fr) + (ys[i1] ?? 0) * fr;
          const px = padL + ph * (W - padL - padR);
          const edgeFade = clamp(Math.min(ph, 1 - ph) * 10, 0, 1);
          buf[i * 4] = px;
          buf[i * 4 + 1] = py;
          buf[i * 4 + 2] = (2.6 + (particleSeed[i % particleSeed.length] ?? 0) * 1.6) * dpr;
          buf[i * 4 + 3] = edgeFade * 0.85;
        }
        gl.useProgram(progDot.prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, particleBuf);
        gl.bufferData(gl.ARRAY_BUFFER, buf, gl.DYNAMIC_DRAW);
        const pPos = aLoc(progDot, 'aPosPx');
        const pSize = aLoc(progDot, 'aSize');
        const pA = aLoc(progDot, 'aAlpha');
        gl.enableVertexAttribArray(pPos);
        gl.vertexAttribPointer(pPos, 2, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(pSize);
        gl.vertexAttribPointer(pSize, 1, gl.FLOAT, false, 16, 8);
        gl.enableVertexAttribArray(pA);
        gl.vertexAttribPointer(pA, 1, gl.FLOAT, false, 16, 12);
        gl.uniform2f(uLoc(progDot, 'uViewportPx'), W, H);
        gl.uniform1f(uLoc(progDot, 'uDpr'), dpr);
        const mixed: Rgb = [(col.accent[0] + col.accent2[0]) / 2, (col.accent[1] + col.accent2[1]) / 2, (col.accent[2] + col.accent2[2]) / 2];
        gl.uniform3f(uLoc(progDot, 'uColor'), mixed[0] / 255, mixed[1] / 255, mixed[2] / 255);
        gl.drawArrays(gl.POINTS, 0, count);
      }

      let mx = 0;
      let my = 0;
      if (o.showMarker && n >= 2) {
        const { padL: pl, padR: pr, padT: pt, padB: pb } = layout(W, H);
        mx = pl + clamp01(markerX) * (W - pl - pr);
        my = H - pb - clamp01(markerY) * (H - pt - pb);
        const mbuf = new Float32Array([mx, my, 7 * dpr, 1]);
        gl.useProgram(progDot.prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, markerBuf);
        gl.bufferData(gl.ARRAY_BUFFER, mbuf, gl.DYNAMIC_DRAW);
        const mPos = aLoc(progDot, 'aPosPx');
        const mSize = aLoc(progDot, 'aSize');
        const mA = aLoc(progDot, 'aAlpha');
        gl.enableVertexAttribArray(mPos);
        gl.vertexAttribPointer(mPos, 2, gl.FLOAT, false, 16, 0);
        gl.enableVertexAttribArray(mSize);
        gl.vertexAttribPointer(mSize, 1, gl.FLOAT, false, 16, 8);
        gl.enableVertexAttribArray(mA);
        gl.vertexAttribPointer(mA, 1, gl.FLOAT, false, 16, 12);
        gl.uniform2f(uLoc(progDot, 'uViewportPx'), W, H);
        gl.uniform1f(uLoc(progDot, 'uDpr'), dpr);
        gl.uniform3f(uLoc(progDot, 'uColor'), col.accent[0] / 255, col.accent[1] / 255, col.accent[2] / 255);
        gl.drawArrays(gl.POINTS, 0, 1);

        if (o.markerPulse && !o.reduced) {
          const period = 1.7;
          const tp = (clock % period) / period;
          const scale = (6 + tp * 18) * dpr;
          const alpha = (1 - tp) * 0.5;
          drawBillboard(progRing, mx, my, scale, () => {
            gl.uniform3f(uLoc(progRing, 'uColor'), col.accent[0] / 255, col.accent[1] / 255, col.accent[2] / 255);
            gl.uniform1f(uLoc(progRing, 'uAlpha'), alpha);
          });
        }
      }

      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fboBright!.fb);
      gl.viewport(0, 0, fboBright!.w, fboBright!.h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      drawBillboard(progBright, fboBright!.w / 2, fboBright!.h / 2, fboBright!.w / 2, () => {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboBase!.tex);
        gl.uniform1i(uLoc(progBright, 'uTex'), 0);
        gl.uniform1f(uLoc(progBright, 'uThreshold'), 0.5);
        gl.uniform1f(uLoc(progBright, 'uBoost'), clamp(o.glowIntensity, 0, 2) * 1.4);
      }, [fboBright!.w, fboBright!.h], fboBright!.h / 2);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurA!.fb);
      gl.viewport(0, 0, fboBlurA!.w, fboBlurA!.h);
      drawBillboard(progBlur, fboBlurA!.w / 2, fboBlurA!.h / 2, fboBlurA!.w / 2, () => {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboBright!.tex);
        gl.uniform1i(uLoc(progBlur, 'uTex'), 0);
        gl.uniform2f(uLoc(progBlur, 'uDir'), 1 / fboBright!.w, 0);
      }, [fboBlurA!.w, fboBlurA!.h], fboBlurA!.h / 2);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurB!.fb);
      gl.viewport(0, 0, fboBlurB!.w, fboBlurB!.h);
      drawBillboard(progBlur, fboBlurB!.w / 2, fboBlurB!.h / 2, fboBlurB!.w / 2, () => {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboBlurA!.tex);
        gl.uniform1i(uLoc(progBlur, 'uTex'), 0);
        gl.uniform2f(uLoc(progBlur, 'uDir'), 0, 1 / fboBlurA!.h);
      }, [fboBlurB!.w, fboBlurB!.h], fboBlurB!.h / 2);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, W, H);
      drawBillboard(progComposite, W / 2, H / 2, W / 2, () => {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboBase!.tex);
        gl.uniform1i(uLoc(progComposite, 'uBase'), 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, fboBlurB!.tex);
        gl.uniform1i(uLoc(progComposite, 'uBloom'), 1);
        gl.uniform1f(uLoc(progComposite, 'uBloomStrength'), clamp(o.glowIntensity, 0, 2) * 0.5);
        gl.uniform1f(uLoc(progComposite, 'uGrain'), 0.035 * clamp(o.grainAmount, 0, 2));
        gl.uniform1f(uLoc(progComposite, 'uTime'), clock * 60);
      }, undefined, H / 2);
    };

    const draw2D = () => {
      if (!ctx2d) return;
      const o = opts.current;
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = rgba(col.bg, 1);
      ctx2d.fillRect(0, 0, w, h);
      if (curY.length < 2) return;
      const { xs, ys, padT, baselineY } = layout(w, h);
      const n = xs.length;
      const grad = ctx2d.createLinearGradient(xs[0] ?? 0, 0, xs[n - 1] ?? w, 0);
      grad.addColorStop(0, rgba(col.accent, 1));
      grad.addColorStop(1, rgba(col.accent2, 1));
      if (o.curveStyle === 'bars') {
        const barHalfW = Math.max(1.5, ((w - (xs[0] ?? 0) * 2) / n) * 0.34);
        for (let i = 0; i < n; i++) {
          ctx2d.fillStyle = grad;
          ctx2d.fillRect((xs[i] ?? 0) - barHalfW, ys[i] ?? 0, barHalfW * 2, baselineY - (ys[i] ?? 0));
        }
      } else {
        if (o.curveStyle === 'area') {
          ctx2d.beginPath();
          ctx2d.moveTo(xs[0] ?? 0, baselineY);
          for (let i = 0; i < n; i++) ctx2d.lineTo(xs[i] ?? 0, ys[i] ?? 0);
          ctx2d.lineTo(xs[n - 1] ?? w, baselineY);
          ctx2d.closePath();
          const ag = ctx2d.createLinearGradient(0, padT, 0, baselineY);
          ag.addColorStop(0, rgba(col.accent, 0.55));
          ag.addColorStop(1, rgba(col.accent, 0));
          ctx2d.fillStyle = ag;
          ctx2d.fill();
        }
        ctx2d.beginPath();
        for (let i = 0; i < n; i++) {
          const x = xs[i] ?? 0;
          const y = ys[i] ?? 0;
          if (i === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.strokeStyle = grad;
        ctx2d.lineWidth = Math.max(1.5, h * 0.018) * clamp(o.curveThickness, 0.4, 2);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.shadowColor = rgba(col.accent, 0.5);
        ctx2d.shadowBlur = 8 * clamp(o.glowIntensity, 0, 2);
        ctx2d.stroke();
        ctx2d.shadowBlur = 0;
      }
      if (o.showMarker) {
        const { padL: pl, padR: pr, padT: pt, padB: pb } = layout(w, h);
        const mx = pl + clamp01(markerX) * (w - pl - pr);
        const my = h - pb - clamp01(markerY) * (h - pt - pb);
        ctx2d.beginPath();
        ctx2d.fillStyle = rgba(col.accent, 1);
        ctx2d.shadowColor = rgba(col.accent, 0.8);
        ctx2d.shadowBlur = 10 * clamp(o.glowIntensity, 0, 2);
        ctx2d.arc(mx, my, 4.5, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.shadowBlur = 0;
      }
    };

    const setState = () => {
      root.setAttribute('data-renderer', gl ? 'webgl2' : '2d');
      if (raf || !opts.current.reduced) root.setAttribute('data-ready', '');
    };

    const frame = (now: number) => {
      raf = 0;
      if (!canRun()) return;
      const dt = last ? Math.min(now - last, 50) : 16.67;
      last = now;
      ensureSpringArrays();
      stepSprings(dt);
      if (gl) drawGL(dt);
      else draw2D();
      dirty = false;
      if (moving()) raf = requestAnimationFrame(frame);
      else last = 0;
      setState();
    };
    const kick = () => {
      if (!canRun()) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        return;
      }
      if (!raf && (dirty || moving())) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
      setState();
    };
    const redraw = () => {
      dirty = true;
      kick();
    };
    const sync = () => {
      readColors();
      redraw();
    };

    const resize = () => {
      const nw = root.clientWidth;
      const nh = root.clientHeight;
      const nd = Math.min(window.devicePixelRatio || 1, gl ? (lowPower ? 1.5 : 2) : 2);
      if (nw === w && nh === h && nd === dpr) return;
      w = nw;
      h = nh;
      dpr = nd;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        resizeFbos();
        buildGrid();
      } else if (ctx2d) {
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      redraw();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      parTX = clamp(nx, -1, 1) * 10;
      parTY = clamp(ny, -1, 1) * 6;
      redraw();
    };
    const onPointerLeave = () => {
      parTX = 0;
      parTY = 0;
      redraw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(root);
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      onScreen = !!e && e.isIntersecting;
      if (onScreen) dirty = true;
      kick();
    });
    io.observe(root);
    const onVis = () => {
      shown = document.visibilityState !== 'hidden';
      kick();
    };
    document.addEventListener('visibilitychange', onVis);
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('pointerleave', onPointerLeave);

    resize();
    engine.current = { sync };
    sync();

    return () => {
      engine.current = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      root.removeAttribute('data-ready');
      if (gl) {
        freeFbo(gl, fboBase);
        freeFbo(gl, fboBright);
        freeFbo(gl, fboBlurA);
        freeFbo(gl, fboBlurB);
        for (const b of [quadBuf, gridBuf, curveBuf, particleBuf, markerBuf]) if (b) gl.deleteBuffer(b);
        for (const pr of [progGrid, progCurve, progDot, progRing, progBright, progBlur, progComposite]) if (pr) gl.deleteProgram(pr.prog);
        const lose = gl.getExtension('WEBGL_lose_context');
        lose?.loseContext();
      }
    };
  }, []);

  // Live options and curve data: handed to the running engine without rebuilding it.
  useEffect(() => {
    opts.current = {
      theme, accent2, curveStyle, curveThickness, glowIntensity, grainAmount, springStiffness, springDamping,
      particleDensity, particleSpeed, depthParallax, gridOpacity, showMarker, markerPulse, quality, reduced,
    };
    engine.current?.sync();
  }, [theme, accent2, curveStyle, curveThickness, glowIntensity, grainAmount, springStiffness, springDamping, particleDensity, particleSpeed, depthParallax, gridOpacity, showMarker, markerPulse, quality, reduced]);
  useEffect(() => {
    targetRef.current = curveData;
    engine.current?.sync();
  }, [curveData]);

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
  const parts = total === null ? null : fmt.parts(total);
  const recHref = recPlan?.href;
  const ctaText = recPlan ? recPlan.cta ?? 'Choose ' + recPlan.name : '';

  return (
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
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

      {curveData && (
        <div className={C.graph} ref={graphRef} aria-hidden="true">
          <canvas ref={canvasRef} className={C.graphCanvas} />
          <span className={C.graphCaption}>{graphCaption}</span>
        </div>
      )}

      <div className={C.grid}>
        <div className={C.meters} role="group" aria-label="Your usage">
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
                  <output htmlFor={id} aria-live="off" className={C.value}>
                    {amount(m, v)}
                  </output>
                </div>
                <div className={C.track}>
                  <input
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

        <div className={C.quote}>
          <p className={C.quoteLabel}>Your monthly estimate</p>
          <p className={C.figure}>
            <span className={C.clip}>
              <span ref={numRef} className={C.num}>
                {parts
                  ? parts.map((p, i) => (
                      <span key={i} className={p.type === 'currency' ? C.cur : undefined}>
                        {p.value}
                      </span>
                    ))
                  : figure}
              </span>
              <span ref={ghostRef} className={C.ghost} aria-hidden="true" />
            </span>
            {total !== null && <span className={C.per}>/ month</span>}
          </p>
          {rec ? (
            <p className={C.rec}>
              <span className={C.badge}>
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
              <a className={C.cta} href={recHref}>
                {ctaText}
                <svg {...SVG} className={C.ctaIcon}>
                  <path d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </a>
            ) : (
              <button type="button" className={C.cta} onClick={() => onChoose?.(recPlan.id, usage)}>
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
        <div className={C.ladder}>
          <h3 className={C.ladderTitle}>Every plan at this usage</h3>
          <ul className={C.plans}>
            {result.quotes.map((q) => {
              const best = q.id === result.recommended;
              const p = plans.find((x) => x.id === q.id);
              return (
                <li key={q.id} className={C.plan} data-best={best || undefined} data-fits={q.fits || undefined}>
                  <span className={C.planName}>
                    {q.name}
                    {best && (
                      <span className={C.planBest}>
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
                        {'Over the ' + q.over.map((o) => labelOf(o).toLowerCase()).join(' and ') + ' limit'}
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
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className={C.sr} role="status" aria-live="polite" aria-atomic="true">
        {said}
      </p>
    </section>
  );
}
`;export{e as default};