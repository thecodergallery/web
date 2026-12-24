var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';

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
[data-mech='product-configurator'] {
  --m-a: var(--pcf-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='product-configurator'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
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
[data-mech='product-configurator'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='product-configurator'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

/** How an option changes the drawn product. Later groups win when two set the same thing. */
export interface ConfigLook {
  /** Shade colour. */
  shade?: string;
  /** Base colour. */
  base?: string;
  /** Stem and trim colour. */
  trim?: string;
  /** Surface drawn over the base. */
  finish?: 'matte' | 'wood' | 'metal' | 'stone';
  /** Size of the drawing, 0.5–1. */
  scale?: number;
}

export interface ConfigOption {
  id: string;
  name: string;
  /** Price change for this option, in currency units (may be negative). */
  price?: number;
  /** Colour shown next to the name (the name is always shown too). */
  swatch?: string;
  /** Short line under the name, e.g. '42 cm tall'. */
  detail?: string;
  /** Out of stock: shown, but cannot be picked. */
  soldOut?: boolean;
  /** Why it is sold out, shown next to it, e.g. 'Back in April'. */
  reason?: string;
  look?: ConfigLook;
}

export interface ConfigGroup {
  id: string;
  /** Legend of the group, e.g. 'Shade colour'. */
  label: string;
  /** swatch: colour dots; tile: cards with detail; size: a row of segments. */
  display?: 'swatch' | 'tile' | 'size';
  options: ConfigOption[];
}

/** Chosen option id per group id. */
export type ConfigSelection = Record<string, string>;

export interface ConfigPriceLine {
  group: string;
  option: string;
  /** Price change of the chosen option, rounded to cents. */
  amount: number;
}

export interface ConfigPrice {
  base: number;
  lines: ConfigPriceLine[];
  /** Base plus every chosen option, never below zero. */
  total: number;
  /** True when every group with options has an in-stock choice. */
  complete: boolean;
  /** Group ids with no valid choice. */
  missing: string[];
  /** Group ids whose choice is sold out. */
  unavailable: string[];
}

const toCents = (n: number | undefined) => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 100) : 0);

/**
 * Pure price maths: base price plus the price change of each chosen option.
 * Deterministic, no DOM, money summed in whole cents.
 */
// oxlint-disable-next-line react/only-export-components -- the price maths is public so it can be tested and reused
export function priceFor(selection: ConfigSelection, options: ConfigGroup[], base = 0): ConfigPrice {
  const lines: ConfigPriceLine[] = [];
  const missing: string[] = [];
  const unavailable: string[] = [];
  const start = Math.max(0, toCents(base));
  let sum = start;
  for (const g of options) {
    if (!g.options.length) continue;
    const chosen = Object.prototype.hasOwnProperty.call(selection, g.id) ? selection[g.id] : undefined;
    const o = chosen === undefined ? undefined : g.options.find((x) => x.id === chosen);
    if (!o) {
      missing.push(g.id);
      continue;
    }
    if (o.soldOut) unavailable.push(g.id);
    const a = toCents(o.price);
    sum += a;
    lines.push({ group: g.id, option: o.id, amount: a / 100 });
  }
  return { base: start / 100, lines, total: Math.max(0, sum) / 100, complete: missing.length === 0 && unavailable.length === 0, missing, unavailable };
}

/**
 * ProductConfigurator — a product section: pick colour, material and size in
 * native radio groups and a hand-drawn SVG lamp recolours, changes its finish
 * and grows to the chosen size while the price and summary update. Sold-out
 * options stay visible with their reason. Add to cart is your callback. Mauve
 * accent, zero dependencies besides React.
 */
export interface ProductConfiguratorProps {
  /** Small label above the name. Defaults to 'Sample product'. */
  eyebrow?: string;
  /** Product name (names the section landmark). */
  name?: string;
  text?: string;
  /** Price before options. */
  basePrice?: number;
  /** Option groups. Defaults to sample colour, material and size groups. */
  groups?: ConfigGroup[];
  /** Starting choice per group id. Sold-out or unknown ids fall back to the first in-stock option. */
  defaultSelection?: ConfigSelection;
  /** ISO 4217 code, e.g. 'USD'. */
  currency?: string;
  /** Fixed locale for prices, so server and client print the same text. */
  locale?: string;
  /** Small print under the price. Defaults to a sample-prices note with the sample product. */
  note?: string;
  /** Text of the add-to-cart button. */
  addLabel?: string;
  onChange?: (selection: ConfigSelection, price: ConfigPrice) => void;
  /** Called with the choice. Return a promise to show a busy state; a rejected promise shows an error. */
  onAddToCart?: (selection: ConfigSelection, price: ConfigPrice) => void | Promise<unknown>;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample groups and prices for an invented lamp: replace them with your own. */
const SAMPLE_GROUPS: ConfigGroup[] = [
  {
    id: 'shade',
    label: 'Shade colour',
    display: 'swatch',
    options: [
      { id: 'clay', name: 'Clay', swatch: '#C46A4A', look: { shade: '#C46A4A' } },
      { id: 'sage', name: 'Sage', swatch: '#8DA487', look: { shade: '#8DA487' } },
      { id: 'ink', name: 'Ink', swatch: '#2E3442', price: 10, look: { shade: '#2E3442' } },
      { id: 'oat', name: 'Oat', swatch: '#E4D6BE', look: { shade: '#E4D6BE' } },
      { id: 'saffron', name: 'Saffron', swatch: '#DFA436', price: 10, soldOut: true, reason: 'Back in stock in April', look: { shade: '#DFA436' } },
      { id: 'rose', name: 'Rose', swatch: '#D7959C', look: { shade: '#D7959C' } },
    ],
  },
  {
    id: 'material',
    label: 'Base material',
    display: 'tile',
    options: [
      { id: 'oak', name: 'Oiled oak', detail: 'Warm, light grain', look: { base: '#C49A6C', trim: '#3A302A', finish: 'wood' } },
      { id: 'walnut', name: 'Walnut', detail: 'Dark, tight grain', price: 40, look: { base: '#6B4A33', trim: '#2B2421', finish: 'wood' } },
      { id: 'brass', name: 'Brushed brass', detail: 'Matching brass stem', price: 65, look: { base: '#C9A45C', trim: '#C9A45C', finish: 'metal' } },
      { id: 'concrete', name: 'Concrete', detail: 'Cast by hand, each one varies', price: 20, look: { base: '#9A9893', trim: '#2F2F2F', finish: 'stone' } },
      { id: 'marble', name: 'White marble', detail: 'Polished stone', price: 90, soldOut: true, reason: 'Quarry delay, no restock date yet', look: { base: '#E9E6E1', trim: '#B9B5AE', finish: 'stone' } },
    ],
  },
  {
    id: 'size',
    label: 'Size',
    display: 'size',
    options: [
      { id: 's', name: 'Small', detail: '32 cm tall', price: -30, look: { scale: 0.74 } },
      { id: 'm', name: 'Medium', detail: '42 cm tall', look: { scale: 0.87 } },
      { id: 'l', name: 'Large', detail: '55 cm tall', price: 70, look: { scale: 1 } },
    ],
  },
];

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/pcf relative isolate overflow-clip grid content-center box-border w-full py-[clamp(48px,8vw,112px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--pcf-bg)] text-[color:var(--pcf-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--pcf-accent:var(--cg-accent,var(--pcf-accent-prop,#ff5a1f))] [--pcf-on-accent:var(--cg-on-accent,oklch(from_var(--pcf-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [--pcf-ease:cubic-bezier(0.2,0.8,0.2,1)] [--pcf-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--pcf-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--pcf-ctl:color-mix(in_oklab,var(--pcf-fg)_46%,var(--pcf-bg))] data-[theme=dark]:[--pcf-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--pcf-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--pcf-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--pcf-card:var(--cg-card,#232328)] data-[theme=dark]:[--pcf-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--pcf-mark:var(--pcf-accent)] data-[theme=dark]:[--pcf-focus:var(--cg-focus,var(--pcf-fg))] data-[theme=dark]:[--pcf-wall:#231d27] data-[theme=dark]:[--pcf-floor:#2c2431] data-[theme=light]:[--pcf-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--pcf-fg:var(--cg-fg,#101011)] data-[theme=light]:[--pcf-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--pcf-card:var(--cg-card,#ffffff)] data-[theme=light]:[--pcf-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--pcf-mark:color-mix(in_oklab,var(--pcf-accent)_52%,#000)] data-[theme=light]:[--pcf-focus:var(--cg-focus,var(--pcf-mark))] data-[theme=light]:[--pcf-wall:#efe7ec] data-[theme=light]:[--pcf-floor:#e2d6de] [&_*]:box-border",
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(45%_40%_at_0%_0%,color-mix(in_oklab,var(--pcf-accent)_14%,transparent),transparent_70%),radial-gradient(40%_40%_at_100%_100%,color-mix(in_oklab,var(--pcf-accent)_10%,transparent),transparent_70%)] group-data-[decoration=none]/pcf:hidden forced-colors:hidden",
  inner: "@container w-full max-w-[1200px] mx-auto",
  grid: "grid gap-y-8 gap-x-14 @min-[820px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] @min-[820px]:items-start",
  stageWrap: "grid justify-items-start gap-3 min-w-0 @min-[820px]:sticky @min-[820px]:top-6",
  stage: "group/st relative w-full aspect-[4/5] max-h-[82vh] m-0 overflow-clip rounded-[16px] [background:linear-gradient(180deg,var(--pcf-wall)_0_76%,var(--pcf-floor)_76%)] [box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:[background:radial-gradient(60%_45%_at_50%_30%,color-mix(in_oklab,var(--pcf-accent)_16%,transparent),transparent_75%)] before:[box-shadow:inset_0_-1px_0_color-mix(in_oklab,white_10%,transparent)] after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:[background:linear-gradient(180deg,color-mix(in_oklab,white_5%,transparent),transparent_24%),radial-gradient(60%_30%_at_50%_100%,rgb(0_0_0/0.35),transparent_70%)] after:[mix-blend-mode:overlay] group-data-[decoration=none]/pcf:before:hidden forced-colors:before:hidden forced-colors:after:hidden forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText] forced-colors:[box-shadow:none]",
  svg: "absolute top-[4%] right-[4%] bottom-[13%] left-[4%] w-[92%] h-[83%] overflow-visible forced-colors:[forced-color-adjust:none]",
  lamp: "[transform-box:view-box] [transform-origin:160px_374px] [transform:scale(var(--pcf-scale,0.87))] [transition:transform_.7s_var(--pcf-ease)] motion-reduce:[transition:none]",
  light: "opacity-0 [transition:opacity_.6s_ease] group-data-[lit]/st:opacity-100 motion-reduce:[transition:none]",
  shadow: "[fill:#000] opacity-[0.28] [filter:blur(6px)]",
  ruler: "[&>path]:[fill:none] [&>path]:[stroke:var(--pcf-muted)] [&>path]:[stroke-width:1.5] [&>path]:[vector-effect:non-scaling-stroke]",
  stem: "[fill:var(--pcf-trim)] [transition:fill_.6s_ease] motion-reduce:[transition:none]",
  bulb: "[fill:#fff4dc] opacity-30 [transition:opacity_.5s_ease] group-data-[lit]/st:opacity-100 motion-reduce:[transition:none]",
  base: "[fill:var(--pcf-base)] [transition:fill_.6s_ease] motion-reduce:[transition:none]",
  tex: "opacity-0 [transition:opacity_.5s_ease] group-data-[finish=wood]/st:data-[k=wood]:opacity-100 group-data-[finish=stone]/st:data-[k=stone]:opacity-100 group-data-[finish=metal]/st:data-[k=metal]:opacity-100 motion-reduce:[transition:none]",
  shade: "[fill:var(--pcf-shade)] [transition:fill_.6s_ease] motion-reduce:[transition:none]",
  rim: "[fill:#1a1418] opacity-45 [transition:fill_.5s_ease,opacity_.5s_ease] group-data-[lit]/st:[fill:#ffd9a3] group-data-[lit]/st:opacity-90 motion-reduce:[transition:none]",
  caption: "absolute left-4 right-4 bottom-4 flex [&>span]:max-w-full [&>span]:py-2 [&>span]:px-3 [&>span]:border [&>span]:border-solid [&>span]:border-[color:var(--pcf-border)] [&>span]:rounded-[10px] [&>span]:bg-[color:var(--pcf-card)] [&>span]:text-[color:var(--pcf-fg)] [&>span]:text-[13px] [&>span]:leading-[1.4] [&>span]:[overflow-wrap:anywhere] [&>span]:[box-shadow:0_6px_0_rgb(0_0_0_/_0.32)]",
  ghostBtn: "inline-flex items-center justify-center gap-2 min-h-11 py-0 px-4 border border-solid border-[color:var(--pcf-ctl)] rounded-[10px] bg-[color:var(--pcf-card)] text-[color:var(--pcf-fg)] [font:inherit] text-[14px] font-semibold cursor-pointer [box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] hover:bg-[color-mix(in_oklab,var(--pcf-accent)_10%,var(--pcf-card))] hover:[box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] motion-safe:hover:-translate-y-px aria-pressed:border-[color:var(--pcf-mark)] aria-pressed:bg-[color-mix(in_oklab,var(--pcf-accent)_16%,var(--pcf-bg))] aria-pressed:[&>svg]:[fill:color-mix(in_oklab,var(--pcf-accent)_60%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pcf-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:aria-pressed:border-[3px]",
  form: "min-w-0",
  head: "mb-7",
  eyebrow: "inline-block mt-0 mx-0 mb-4 py-1 px-2.5 border border-dashed border-[color:var(--pcf-mark)] rounded-[10px] [font:600_13px/1.3_var(--pcf-mono)] [overflow-wrap:anywhere] forced-colors:border-[ButtonText]",
  title: "m-0 [font-family:var(--pcf-display)] text-[length:clamp(32px,5cqi,60px)] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] [overflow-wrap:anywhere]",
  text: "max-w-[54ch] mt-3.5 mb-0 mx-0 text-[color:var(--pcf-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  empty: "mt-0 mx-0 mb-6 p-5 border border-dashed border-[color:var(--pcf-border)] rounded-[16px] text-[color:var(--pcf-muted)]",
  group: "group/g min-w-0 mt-0 mx-0 mb-[26px] p-0 border-0",
  legend: "flex flex-wrap items-baseline justify-between gap-y-1 gap-x-4 w-full mt-0 mx-0 mb-3 p-0",
  legendLabel: "text-[color:var(--pcf-muted)] [font:600_13px/1.3_var(--pcf-mono)] [overflow-wrap:anywhere]",
  legendValue: "text-[15px] font-[650] [overflow-wrap:anywhere]",
  options: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,190px),1fr))] gap-2.5 group-data-[display=swatch]/g:flex group-data-[display=swatch]/g:flex-wrap group-data-[display=size]/g:grid-cols-[repeat(auto-fit,minmax(min(100%,120px),1fr))]",
  opt: "group/o relative flex items-center gap-3 min-w-0 min-h-12 pt-2.5 pr-3 pb-2.5 pl-3.5 border border-solid border-[color:var(--pcf-ctl)] rounded-[16px] bg-[color:var(--pcf-card)] text-[color:var(--pcf-fg)] cursor-pointer [box-shadow:0_1px_2px_rgb(0_0_0/0.14)] [transition:border-color_.2s_ease,background-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] group-data-[display=swatch]/g:flex-[0_1_auto] group-data-[display=swatch]/g:max-w-full group-data-[display=swatch]/g:pt-[7px] group-data-[display=swatch]/g:pr-2.5 group-data-[display=swatch]/g:pb-[7px] group-data-[display=swatch]/g:pl-2 group-data-[display=swatch]/g:rounded-[10px] group-data-[display=tile]/g:items-start group-data-[display=tile]/g:pt-3.5 group-data-[display=tile]/g:pr-3 group-data-[display=tile]/g:pb-3.5 group-data-[display=tile]/g:pl-4 [&:hover:not([data-sold])]:bg-[color-mix(in_oklab,var(--pcf-accent)_8%,var(--pcf-card))] [&:hover:not([data-sold])]:[box-shadow:0_6px_0_rgb(0_0_0_/_0.32)] motion-safe:[&:hover:not([data-sold])]:-translate-y-px has-[input:checked]:border-[color:var(--pcf-mark)] has-[input:checked]:[box-shadow:0_6px_0_rgb(0_0_0_/_0.32),inset_0_0_0_1px_var(--pcf-mark)] has-[input:checked]:bg-[color-mix(in_oklab,var(--pcf-accent)_12%,var(--pcf-card))] has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-[color:var(--pcf-focus)] data-[sold]:border-dashed data-[sold]:bg-transparent data-[sold]:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:has-[input:checked]:border-[3px] forced-colors:has-[input:checked]:border-[Highlight] forced-colors:data-[sold]:border-[GrayText] forced-colors:data-[sold]:text-[GrayText]",
  radio: "absolute inset-0 w-full h-full m-0 opacity-0 [cursor:inherit]",
  swatch: "flex-none w-7 h-7 border border-solid border-[color:var(--pcf-ctl)] rounded-full [box-shadow:0_3px_0_rgb(0_0_0_/_0.32),inset_0_0_0_2px_color-mix(in_oklab,var(--pcf-card)_35%,transparent),inset_0_-3px_5px_rgb(0_0_0/0.22),inset_0_2px_3px_rgb(255_255_255/0.3)] group-data-[sold]/o:[background-image:linear-gradient(135deg,transparent_46%,var(--pcf-fg)_46%_54%,transparent_54%)]! forced-colors:[forced-color-adjust:none]",
  optBody: "grid gap-0.5 min-w-0",
  optName: "text-[15px] font-[650] leading-[1.3] [overflow-wrap:anywhere]",
  optDetail: "text-[color:var(--pcf-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere]",
  sold: "text-[color:var(--pcf-muted)] text-[13px] leading-[1.35] italic [overflow-wrap:anywhere]",
  optPrice: "text-[color:var(--pcf-muted)] text-[13px] leading-[1.35] [font-family:var(--pcf-mono)] tabular-nums [overflow-wrap:anywhere]",
  check: "grid place-items-center flex-none self-center w-[22px] h-[22px] ml-auto rounded-full bg-[color:var(--pcf-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--pcf-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] opacity-0 [transform:scale(0.5)] [box-shadow:0_3px_0_rgb(0_0_0_/_0.32)] [transition:opacity_.2s_ease,transform_.3s_var(--pcf-ease)] group-data-[display=tile]/g:self-start group-has-[input:checked]/o:opacity-100 group-has-[input:checked]/o:[transform:none] motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[CanvasText]",
  total: "mt-2 pt-5 border-t border-solid border-[color:var(--pcf-border)]",
  lines: "grid gap-2 m-0",
  line: "flex items-baseline justify-between gap-4 text-[14px] [&>dt]:grid [&>dt]:min-w-0 [&>dt]:[overflow-wrap:anywhere] [&_small]:text-[color:var(--pcf-muted)] [&_small]:text-[13px] [&>dd]:m-0 [&>dd]:[font-family:var(--pcf-mono)] [&>dd]:tabular-nums [&>dd]:whitespace-nowrap",
  price: "flex flex-wrap items-baseline justify-between gap-y-1 gap-x-4 mt-4 mx-0 mb-[18px]",
  priceLabel: "text-[color:var(--pcf-muted)] [font:600_13px/1.3_var(--pcf-mono)] ",
  priceNum: "[font-family:var(--pcf-display)] text-[length:clamp(32px,5cqi,48px)] font-bold leading-none tracking-[-0.02em] tabular-nums [overflow-wrap:anywhere]",
  blocked: "mt-0 mx-0 mb-3.5 py-2.5 px-3.5 border-l-[3px] border-solid border-[color:var(--pcf-mark)] rounded-[6px] bg-[color-mix(in_oklab,var(--pcf-accent)_10%,var(--pcf-bg))] text-[14px] leading-[1.5] forced-colors:border-[CanvasText]",
  cta: "inline-flex flex-wrap items-center justify-center gap-2 w-full min-h-14 py-2.5 px-6 border-0 rounded-[10px] [background:linear-gradient(180deg,color-mix(in_oklab,white_16%,var(--pcf-accent)),var(--pcf-accent))] text-[color:var(--pcf-on-accent)] [font:inherit] text-[16px] font-bold text-center cursor-pointer [box-shadow:0_6px_0_rgb(0_0_0_/_0.32),inset_0_1px_0_color-mix(in_oklab,white_28%,transparent)] [transition:transform_.25s_var(--pcf-ease),filter_.2s_ease,box-shadow_.25s_ease] motion-safe:enabled:hover:[transform:translateY(-2px)] enabled:hover:[box-shadow:0_6px_0_rgb(0_0_0_/_0.32),inset_0_1px_0_color-mix(in_oklab,white_32%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pcf-focus)] disabled:[background:color-mix(in_oklab,var(--pcf-fg)_12%,var(--pcf-bg))] disabled:text-[color:var(--pcf-muted)] disabled:cursor-not-allowed disabled:[box-shadow:none] aria-disabled:cursor-progress motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",
  ctaPrice: "tabular-nums",
  status: "min-h-[1.45em] mt-3 mb-0 mx-0 text-[14px] leading-[1.45] [overflow-wrap:anywhere] data-[state=error]:pl-3 data-[state=error]:border-l-[3px] data-[state=error]:border-solid data-[state=error]:border-[color:var(--pcf-mark)] forced-colors:data-[state=error]:border-[CanvasText]",
  note: "mt-2 mb-0 mx-0 text-[color:var(--pcf-muted)] text-[13px] leading-[1.5]",
  sr: "sr-only",
};

/** Starting choice of the sample: the middle size. */
const SAMPLE_SELECTION: ConfigSelection = { shade: 'clay', material: 'oak', size: 'm' };

const BASE_LOOK: Required<ConfigLook> = { shade: '#C46A4A', base: '#C49A6C', trim: '#3A302A', finish: 'matte', scale: 0.87 };

function startSelection(groups: ConfigGroup[], wanted: ConfigSelection | undefined): ConfigSelection {
  const out: ConfigSelection = {};
  for (const g of groups) {
    const w = wanted?.[g.id];
    const pick = g.options.find((o) => o.id === w && !o.soldOut) ?? g.options.find((o) => !o.soldOut);
    if (pick) out[g.id] = pick.id;
  }
  return out;
}

const CHECK = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);

export default function ProductConfigurator({
  eyebrow,
  name = 'Halden table lamp',
  text = 'A small lamp for a reading corner, made to order. Pick a shade, a base and a size: the drawing and the price follow along.',
  basePrice = 189,
  groups = SAMPLE_GROUPS,
  defaultSelection,
  currency = 'USD',
  locale = 'en-US',
  note,
  addLabel = 'Add to cart',
  onChange,
  onAddToCart,
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: ProductConfiguratorProps) {
  const uid = useId();
  const sid = 'pcf' + uid.replace(/[^\\w-]/g, '');
  const titleId = uid + '-title';
  const sample = groups === SAMPLE_GROUPS;
  const shownEyebrow = eyebrow ?? (sample ? 'Sample product' : '');
  const shownNote = note ?? (sample ? 'Sample product and sample prices, for demonstration only. Free delivery and tax are not included.' : '');
  const list = useMemo(() => groups.filter((g) => g.options.length > 0), [groups]);

  const [selection, setSelection] = useState<ConfigSelection>(() => startSelection(list, defaultSelection ?? (sample ? SAMPLE_SELECTION : undefined)));
  const [lit, setLit] = useState(true);
  const [cart, setCart] = useState<{ state: 'idle' | 'busy' | 'done' | 'error' | 'demo'; text: string }>({ state: 'idle', text: '' });
  const [said, setSaid] = useState('');
  const alive = useRef(true);
  const touched = useRef(false);

  // Only choices that still exist and are in stock count; anything else falls back to the first in-stock option.
  const sel = useMemo(() => startSelection(list, selection), [list, selection]);
  const price = useMemo(() => priceFor(sel, list, basePrice), [sel, list, basePrice]);

  const fmt = useMemo(() => {
    const whole = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });
    const exact = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (n: number) => (Number.isInteger(n) ? whole : exact).format(n);
  }, [locale, currency]);
  const delta = (n: number | undefined) => {
    const v = toCents(n) / 100;
    if (v === 0) return 'Included';
    return (v > 0 ? '+' : '−') + fmt(Math.abs(v));
  };

  const chosen = list.flatMap((g) => {
    const o = g.options.find((x) => x.id === sel[g.id]);
    return o ? [{ g, o }] : [];
  });
  const look: Required<ConfigLook> = { ...BASE_LOOK };
  for (const { o } of chosen) {
    const l = o.look;
    if (!l) continue;
    if (l.shade) look.shade = l.shade;
    if (l.base) look.base = l.base;
    if (l.trim) look.trim = l.trim;
    if (l.finish) look.finish = l.finish;
    if (typeof l.scale === 'number' && Number.isFinite(l.scale)) look.scale = Math.min(1, Math.max(0.5, l.scale));
  }
  const summary = chosen.map(({ g, o }) => o.name + ' (' + g.label.toLowerCase() + (o.detail && g.display === 'size' ? ', ' + o.detail : '') + ')').join(', ');
  const gaps = list.filter((g) => price.missing.includes(g.id) || price.unavailable.includes(g.id));
  const blocked = list.length > 0 && !price.complete;

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Polite price announcement shortly after a change (never on load).
  const sentence = 'Total ' + fmt(price.total) + (summary ? '. ' + summary + '.' : '.');
  useEffect(() => {
    if (!touched.current) return undefined;
    const t = window.setTimeout(() => setSaid(sentence), 450);
    return () => window.clearTimeout(t);
  }, [sentence]);

  const pick = (groupId: string, optionId: string) => {
    touched.current = true;
    const next = { ...sel, [groupId]: optionId };
    setSelection(next);
    if (cart.state !== 'busy') setCart({ state: 'idle', text: '' });
    onChange?.(next, priceFor(next, list, basePrice));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (blocked || cart.state === 'busy') return;
    const what = summary ? ': ' + summary : '';
    if (!onAddToCart) {
      setCart({ state: 'demo', text: 'Sample only, no cart is connected. Your choice' + what + ', ' + fmt(price.total) + '.' });
      return;
    }
    let r: void | Promise<unknown>;
    try {
      r = onAddToCart(sel, price);
    } catch {
      setCart({ state: 'error', text: 'Could not add it to the cart. Please try again.' });
      return;
    }
    if (r instanceof Promise) {
      setCart({ state: 'busy', text: 'Adding to cart…' });
      r.then(
        () => alive.current && setCart({ state: 'done', text: 'Added to cart' + what + '.' }),
        () => alive.current && setCart({ state: 'error', text: 'Could not add it to the cart. Please try again.' }),
      );
    } else setCart({ state: 'done', text: 'Added to cart' + what + '.' });
  };

  // Enter on an option must not add to cart (browsers submit a form on Enter in a radio).
  const onFormKey = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement && e.target.type === 'radio') e.preventDefault();
  };

  const vars = { '--pcf-accent-prop': accent, minHeight: height } as CSSProperties;
  const stageVars = { '--pcf-shade': look.shade, '--pcf-base': look.base, '--pcf-trim': look.trim, '--pcf-scale': look.scale } as CSSProperties;
  const previewLabel = 'Preview of the ' + (name || 'product') + (summary ? ': ' + summary : '');

  return (
    <section id={id} data-mech="product-configurator" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={name ? titleId : undefined} aria-label={name ? undefined : 'Product configurator'}>
      <div className={C.glow} aria-hidden="true" />
      <div className={C.inner}>
        <div className={C.grid}>
          <div className={C.stageWrap}>
            <figure data-m="pane" className={C.stage} data-finish={look.finish} data-lit={lit || undefined} style={stageVars}>
              <svg className={C.svg} viewBox="0 0 320 400" role="img" aria-label={previewLabel}>
                <defs>
                  <pattern id={sid + '-wood'} width="26" height="9" patternUnits="userSpaceOnUse">
                    <path d="M0 4.5c6.5-3 13 3 19.5 0S26 3 26 4.5" fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="1.1" />
                  </pattern>
                  <pattern id={sid + '-stone'} width="11" height="11" patternUnits="userSpaceOnUse">
                    <circle cx="2.5" cy="3" r="0.9" fill="#000" fillOpacity="0.22" />
                    <circle cx="8" cy="8" r="0.7" fill="#fff" fillOpacity="0.28" />
                    <circle cx="7" cy="2" r="0.5" fill="#000" fillOpacity="0.16" />
                  </pattern>
                  <linearGradient id={sid + '-metal'} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#fff" stopOpacity="0" />
                    <stop offset="0.32" stopColor="#fff" stopOpacity="0.5" />
                    <stop offset="0.44" stopColor="#fff" stopOpacity="0" />
                    <stop offset="1" stopColor="#000" stopOpacity="0.25" />
                  </linearGradient>
                  <linearGradient id={sid + '-form'} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                    <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
                    <stop offset="1" stopColor="#000" stopOpacity="0.32" />
                  </linearGradient>
                  <linearGradient id={sid + '-cone'} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#ffd9a3" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#ffd9a3" stopOpacity="0" />
                  </linearGradient>
                  <radialGradient id={sid + '-halo'}>
                    <stop offset="0" stopColor="#ffe2b8" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#ffe2b8" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g className={C.lamp}>
                  <ellipse className={C.light} cx="160" cy="128" rx="150" ry="120" fill={'url(#' + sid + '-halo)'} />
                  <path className={C.light} d="M66 186 L254 186 L306 374 L14 374 Z" fill={'url(#' + sid + '-cone)'} />
                  <ellipse className={C.shadow} cx="160" cy="374" rx="92" ry="10" />
                  <g className={C.ruler}>
                    <path d="M298 66 V374 M290 66 H306 M290 374 H306 M294 143 H302 M294 220 H302 M294 297 H302" />
                  </g>
                  <rect className={C.stem} x="155" y="150" width="10" height="184" rx="5" />
                  <circle className={C.bulb} cx="160" cy="170" r="15" />
                  <rect className={C.base} x="98" y="330" width="124" height="42" rx="11" />
                  <rect className={C.tex} data-k="wood" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-wood)'} />
                  <rect className={C.tex} data-k="stone" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-stone)'} />
                  <rect className={C.tex} data-k="metal" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-metal)'} />
                  <ellipse cx="160" cy="333" rx="58" ry="6" fill="#fff" fillOpacity="0.16" />
                  <path className={C.shade} d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" />
                  <path d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" fill={'url(#' + sid + '-form)'} />
                  <ellipse className={C.rim} cx="160" cy="184" rx="96" ry="11" />
                </g>
              </svg>
              <figcaption className={C.caption}>
                <span>{summary || 'No options chosen'}</span>
              </figcaption>
            </figure>
            <button data-m="key" type="button" className={C.ghostBtn} aria-pressed={lit} onClick={() => setLit((v) => !v)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
              </svg>
              Lamp light
            </button>
          </div>

          <form data-m="pane" className={C.form} onSubmit={submit} onKeyDown={onFormKey} noValidate>
            <header className={C.head}>
              {shownEyebrow && <p className={C.eyebrow}>{shownEyebrow}</p>}
              {name && (
                <h2 id={titleId} className={C.title}>
                  {name}
                </h2>
              )}
              {text && <p className={C.text}>{text}</p>}
            </header>

            {list.length === 0 && <p className={C.empty}>This product comes in one version, no options to choose.</p>}

            {list.map((g) => {
              const current = g.options.find((o) => o.id === sel[g.id]);
              const display = g.display ?? 'tile';
              return (
                <fieldset key={g.id} className={C.group} data-display={display}>
                  <legend className={C.legend}>
                    <span className={C.legendLabel}>{g.label}</span>
                    <span className={C.legendValue} aria-hidden="true">
                      {current ? current.name : 'None available'}
                    </span>
                  </legend>
                  <div className={C.options}>
                    {g.options.map((o) => {
                      const rid = uid + '-' + g.id + '-' + o.id;
                      const why = o.soldOut ? rid + '-why' : undefined;
                      return (
                        <label data-m="key" key={o.id} className={C.opt} data-sold={o.soldOut || undefined}>
                          <input
                            className={C.radio}
                            type="radio"
                            name={uid + '-' + g.id}
                            value={o.id}
                            checked={sel[g.id] === o.id}
                            disabled={o.soldOut}
                            aria-describedby={why}
                            onChange={() => pick(g.id, o.id)}
                          />
                          {display === 'swatch' && <span className={C.swatch} style={{ background: o.swatch ?? 'transparent' }} aria-hidden="true" />}
                          <span className={C.optBody}>
                            <span className={C.optName}>{o.name}</span>
                            {o.detail && <span className={C.optDetail}>{o.detail}</span>}
                            {o.soldOut ? (
                              <span id={why} className={C.sold}>
                                Sold out{o.reason ? ': ' + o.reason : ''}
                              </span>
                            ) : (
                              display !== 'swatch' || toCents(o.price) !== 0 ? <span className={C.optPrice}>{delta(o.price)}</span> : null
                            )}
                          </span>
                          <span className={C.check} aria-hidden="true">
                            {CHECK}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}

            <div className={C.total}>
              <dl data-m="hatch" className={C.lines}>
                <div className={C.line}>
                  <dt>Base price</dt>
                  <dd>{fmt(price.base)}</dd>
                </div>
                {price.lines
                  .filter((l) => l.amount !== 0)
                  .map((l) => {
                    const g = list.find((x) => x.id === l.group);
                    const o = g?.options.find((x) => x.id === l.option);
                    return (
                      <div key={l.group} className={C.line}>
                        <dt>
                          {o?.name ?? l.option}
                          <small>{g?.label ?? l.group}</small>
                        </dt>
                        <dd>{delta(l.amount)}</dd>
                      </div>
                    );
                  })}
              </dl>
              <p className={C.price}>
                <span className={C.priceLabel}>Total</span>
                <span className={C.priceNum}><MechDrum text={String(fmt(price.total))} /></span>
              </p>
              {blocked && (
                <p className={C.blocked}>
                  {'Not available right now: ' + gaps.map((g) => g.label.toLowerCase()).join(' and ') + (gaps.length === 1 ? ' has' : ' have') + ' no option in stock.'}
                </p>
              )}
              <button data-m="key" data-main="" type="submit" className={C.cta} disabled={blocked} aria-disabled={cart.state === 'busy' || undefined}>
                {cart.state === 'busy' ? 'Adding…' : addLabel}
                {!blocked && cart.state !== 'busy' && <span className={C.ctaPrice}> · {fmt(price.total)}</span>}
              </button>
              <p className={C.status} role="status" data-state={cart.state}>
                {cart.text}
              </p>
              {shownNote && <p className={C.note}>{shownNote}</p>}
            </div>
          </form>
        </div>
      </div>
      <p className={C.sr} aria-live="polite" aria-atomic="true">
        {said}
      </p>
    <style>{mech}</style></section>
  );
}
`;export{e as default};