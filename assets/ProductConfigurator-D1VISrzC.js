var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';\r
\r
/** How an option changes the drawn product. Later groups win when two set the same thing. */\r
export interface ConfigLook {\r
  /** Shade colour. */\r
  shade?: string;\r
  /** Base colour. */\r
  base?: string;\r
  /** Stem and trim colour. */\r
  trim?: string;\r
  /** Surface drawn over the base. */\r
  finish?: 'matte' | 'wood' | 'metal' | 'stone';\r
  /** Size of the drawing, 0.5–1. */\r
  scale?: number;\r
}\r
\r
export interface ConfigOption {\r
  id: string;\r
  name: string;\r
  /** Price change for this option, in currency units (may be negative). */\r
  price?: number;\r
  /** Colour shown next to the name (the name is always shown too). */\r
  swatch?: string;\r
  /** Short line under the name, e.g. '42 cm tall'. */\r
  detail?: string;\r
  /** Out of stock: shown, but cannot be picked. */\r
  soldOut?: boolean;\r
  /** Why it is sold out, shown next to it, e.g. 'Back in April'. */\r
  reason?: string;\r
  look?: ConfigLook;\r
}\r
\r
export interface ConfigGroup {\r
  id: string;\r
  /** Legend of the group, e.g. 'Shade colour'. */\r
  label: string;\r
  /** swatch: colour dots; tile: cards with detail; size: a row of segments. */\r
  display?: 'swatch' | 'tile' | 'size';\r
  options: ConfigOption[];\r
}\r
\r
/** Chosen option id per group id. */\r
export type ConfigSelection = Record<string, string>;\r
\r
export interface ConfigPriceLine {\r
  group: string;\r
  option: string;\r
  /** Price change of the chosen option, rounded to cents. */\r
  amount: number;\r
}\r
\r
export interface ConfigPrice {\r
  base: number;\r
  lines: ConfigPriceLine[];\r
  /** Base plus every chosen option, never below zero. */\r
  total: number;\r
  /** True when every group with options has an in-stock choice. */\r
  complete: boolean;\r
  /** Group ids with no valid choice. */\r
  missing: string[];\r
  /** Group ids whose choice is sold out. */\r
  unavailable: string[];\r
}\r
\r
const toCents = (n: number | undefined) => (typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 100) : 0);\r
\r
/**\r
 * Pure price maths: base price plus the price change of each chosen option.\r
 * Deterministic, no DOM, money summed in whole cents.\r
 */\r
// oxlint-disable-next-line react/only-export-components -- the price maths is public so it can be tested and reused\r
export function priceFor(selection: ConfigSelection, options: ConfigGroup[], base = 0): ConfigPrice {\r
  const lines: ConfigPriceLine[] = [];\r
  const missing: string[] = [];\r
  const unavailable: string[] = [];\r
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
  return { base: start / 100, lines, total: Math.max(0, sum) / 100, complete: missing.length === 0 && unavailable.length === 0, missing, unavailable };\r
}\r
\r
/**\r
 * ProductConfigurator — a product section: pick colour, material and size in\r
 * native radio groups and a hand-drawn SVG lamp recolours, changes its finish\r
 * and grows to the chosen size while the price and summary update. Sold-out\r
 * options stay visible with their reason. Add to cart is your callback. Mauve\r
 * accent, zero dependencies besides React.\r
 */\r
export interface ProductConfiguratorProps {\r
  /** Small label above the name. Defaults to 'Sample product'. */\r
  eyebrow?: string;\r
  /** Product name (names the section landmark). */\r
  name?: string;\r
  text?: string;\r
  /** Price before options. */\r
  basePrice?: number;\r
  /** Option groups. Defaults to sample colour, material and size groups. */\r
  groups?: ConfigGroup[];\r
  /** Starting choice per group id. Sold-out or unknown ids fall back to the first in-stock option. */\r
  defaultSelection?: ConfigSelection;\r
  /** ISO 4217 code, e.g. 'USD'. */\r
  currency?: string;\r
  /** Fixed locale for prices, so server and client print the same text. */\r
  locale?: string;\r
  /** Small print under the price. Defaults to a sample-prices note with the sample product. */\r
  note?: string;\r
  /** Text of the add-to-cart button. */\r
  addLabel?: string;\r
  onChange?: (selection: ConfigSelection, price: ConfigPrice) => void;\r
  /** Called with the choice. Return a promise to show a busy state; a rejected promise shows an error. */\r
  onAddToCart?: (selection: ConfigSelection, price: ConfigPrice) => void | Promise<unknown>;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample groups and prices for an invented lamp: replace them with your own. */\r
const SAMPLE_GROUPS: ConfigGroup[] = [\r
  {\r
    id: 'shade',\r
    label: 'Shade colour',\r
    display: 'swatch',\r
    options: [\r
      { id: 'clay', name: 'Clay', swatch: '#C46A4A', look: { shade: '#C46A4A' } },\r
      { id: 'sage', name: 'Sage', swatch: '#8DA487', look: { shade: '#8DA487' } },\r
      { id: 'ink', name: 'Ink', swatch: '#2E3442', price: 10, look: { shade: '#2E3442' } },\r
      { id: 'oat', name: 'Oat', swatch: '#E4D6BE', look: { shade: '#E4D6BE' } },\r
      { id: 'saffron', name: 'Saffron', swatch: '#DFA436', price: 10, soldOut: true, reason: 'Back in stock in April', look: { shade: '#DFA436' } },\r
      { id: 'rose', name: 'Rose', swatch: '#D7959C', look: { shade: '#D7959C' } },\r
    ],\r
  },\r
  {\r
    id: 'material',\r
    label: 'Base material',\r
    display: 'tile',\r
    options: [\r
      { id: 'oak', name: 'Oiled oak', detail: 'Warm, light grain', look: { base: '#C49A6C', trim: '#3A302A', finish: 'wood' } },\r
      { id: 'walnut', name: 'Walnut', detail: 'Dark, tight grain', price: 40, look: { base: '#6B4A33', trim: '#2B2421', finish: 'wood' } },\r
      { id: 'brass', name: 'Brushed brass', detail: 'Matching brass stem', price: 65, look: { base: '#C9A45C', trim: '#C9A45C', finish: 'metal' } },\r
      { id: 'concrete', name: 'Concrete', detail: 'Cast by hand, each one varies', price: 20, look: { base: '#9A9893', trim: '#2F2F2F', finish: 'stone' } },\r
      { id: 'marble', name: 'White marble', detail: 'Polished stone', price: 90, soldOut: true, reason: 'Quarry delay, no restock date yet', look: { base: '#E9E6E1', trim: '#B9B5AE', finish: 'stone' } },\r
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
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/pcf relative isolate overflow-clip grid content-center box-border w-full py-[clamp(48px,8vw,112px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--pcf-bg)] text-[color:var(--pcf-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--pcf-accent:var(--cg-accent,var(--pcf-accent-prop,#d99bc6))] [--pcf-on-accent:var(--cg-accent-text,var(--cg-ink,#22101c))] [--pcf-ease:cubic-bezier(0.2,0.8,0.2,1)] [--pcf-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--pcf-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--pcf-ctl:color-mix(in_oklab,var(--pcf-fg)_46%,var(--pcf-bg))] data-[theme=dark]:[--pcf-bg:var(--cg-bg,#141117)] data-[theme=dark]:[--pcf-fg:var(--cg-fg,#f4eef3)] data-[theme=dark]:[--pcf-muted:var(--cg-muted,#b5a8b3)] data-[theme=dark]:[--pcf-card:var(--cg-card,#1d1920)] data-[theme=dark]:[--pcf-border:var(--cg-border,#3a3140)] data-[theme=dark]:[--pcf-mark:var(--pcf-accent)] data-[theme=dark]:[--pcf-focus:var(--cg-focus,var(--pcf-accent))] data-[theme=dark]:[--pcf-wall:#231d27] data-[theme=dark]:[--pcf-floor:#2c2431] data-[theme=light]:[--pcf-bg:var(--cg-bg,#f8f5f7)] data-[theme=light]:[--pcf-fg:var(--cg-fg,#221a21)] data-[theme=light]:[--pcf-muted:var(--cg-muted,#675a65)] data-[theme=light]:[--pcf-card:var(--cg-card,#ffffff)] data-[theme=light]:[--pcf-border:var(--cg-border,#e4d9e1)] data-[theme=light]:[--pcf-mark:color-mix(in_oklab,var(--pcf-accent)_52%,#000)] data-[theme=light]:[--pcf-focus:var(--cg-focus,var(--pcf-mark))] data-[theme=light]:[--pcf-wall:#efe7ec] data-[theme=light]:[--pcf-floor:#e2d6de] [&_*]:box-border",\r
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(45%_40%_at_0%_0%,color-mix(in_oklab,var(--pcf-accent)_14%,transparent),transparent_70%),radial-gradient(40%_40%_at_100%_100%,color-mix(in_oklab,var(--pcf-accent)_10%,transparent),transparent_70%)] group-data-[decoration=none]/pcf:hidden forced-colors:hidden",\r
  inner: "@container w-full max-w-[1200px] mx-auto",\r
  grid: "grid gap-y-8 gap-x-14 @min-[820px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] @min-[820px]:items-start",\r
  stageWrap: "grid justify-items-start gap-3 min-w-0 @min-[820px]:sticky @min-[820px]:top-6",\r
  stage: "group/st relative w-full aspect-[4/5] max-h-[82vh] m-0 overflow-clip rounded-[32px] [background:linear-gradient(180deg,var(--pcf-wall)_0_76%,var(--pcf-floor)_76%)] [box-shadow:0_2px_6px_rgb(0_0_0/0.3),0_60px_110px_-50px_rgb(0_0_0/0.75),0_20px_44px_-28px_color-mix(in_oklab,var(--pcf-accent)_40%,transparent)] before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:[background:radial-gradient(60%_45%_at_50%_30%,color-mix(in_oklab,var(--pcf-accent)_16%,transparent),transparent_75%)] before:[box-shadow:inset_0_-1px_0_color-mix(in_oklab,white_10%,transparent)] after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:[background:linear-gradient(180deg,color-mix(in_oklab,white_5%,transparent),transparent_24%),radial-gradient(60%_30%_at_50%_100%,rgb(0_0_0/0.35),transparent_70%)] after:[mix-blend-mode:overlay] group-data-[decoration=none]/pcf:before:hidden forced-colors:before:hidden forced-colors:after:hidden forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText] forced-colors:[box-shadow:none]",\r
  svg: "absolute top-[4%] right-[4%] bottom-[13%] left-[4%] w-[92%] h-[83%] overflow-visible forced-colors:[forced-color-adjust:none]",\r
  lamp: "[transform-box:view-box] [transform-origin:160px_374px] [transform:scale(var(--pcf-scale,0.87))] [transition:transform_.7s_var(--pcf-ease)] motion-reduce:[transition:none]",\r
  light: "opacity-0 [transition:opacity_.6s_ease] group-data-[lit]/st:opacity-100 motion-reduce:[transition:none]",\r
  shadow: "[fill:#000] opacity-[0.28] [filter:blur(6px)]",\r
  ruler: "[&>path]:[fill:none] [&>path]:[stroke:var(--pcf-muted)] [&>path]:[stroke-width:1.5] [&>path]:[vector-effect:non-scaling-stroke]",\r
  stem: "[fill:var(--pcf-trim)] [transition:fill_.6s_ease] motion-reduce:[transition:none]",\r
  bulb: "[fill:#fff4dc] opacity-30 [transition:opacity_.5s_ease] group-data-[lit]/st:opacity-100 motion-reduce:[transition:none]",\r
  base: "[fill:var(--pcf-base)] [transition:fill_.6s_ease] motion-reduce:[transition:none]",\r
  tex: "opacity-0 [transition:opacity_.5s_ease] group-data-[finish=wood]/st:data-[k=wood]:opacity-100 group-data-[finish=stone]/st:data-[k=stone]:opacity-100 group-data-[finish=metal]/st:data-[k=metal]:opacity-100 motion-reduce:[transition:none]",\r
  shade: "[fill:var(--pcf-shade)] [transition:fill_.6s_ease] motion-reduce:[transition:none]",\r
  rim: "[fill:#1a1418] opacity-45 [transition:fill_.5s_ease,opacity_.5s_ease] group-data-[lit]/st:[fill:#ffd9a3] group-data-[lit]/st:opacity-90 motion-reduce:[transition:none]",\r
  caption: "absolute left-4 right-4 bottom-4 flex [&>span]:max-w-full [&>span]:py-2 [&>span]:px-3 [&>span]:border [&>span]:border-solid [&>span]:border-[color:var(--pcf-border)] [&>span]:rounded-xl [&>span]:bg-[color:var(--pcf-card)] [&>span]:text-[color:var(--pcf-fg)] [&>span]:text-[13px] [&>span]:leading-[1.4] [&>span]:[overflow-wrap:anywhere] [&>span]:[box-shadow:0_2px_4px_rgb(0_0_0/0.2),0_14px_28px_-18px_rgb(0_0_0/0.55)]",\r
  ghostBtn: "inline-flex items-center justify-center gap-2 min-h-11 py-0 px-4 border border-solid border-[color:var(--pcf-ctl)] rounded-full bg-[color:var(--pcf-card)] text-[color:var(--pcf-fg)] [font:inherit] text-[14px] font-semibold cursor-pointer [box-shadow:0_2px_4px_rgb(0_0_0/0.18),0_10px_22px_-16px_rgb(0_0_0/0.5)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] hover:bg-[color-mix(in_oklab,var(--pcf-accent)_10%,var(--pcf-card))] hover:[box-shadow:0_2px_4px_rgb(0_0_0/0.18),0_14px_26px_-16px_rgb(0_0_0/0.55)] motion-safe:hover:-translate-y-px aria-pressed:border-[color:var(--pcf-mark)] aria-pressed:bg-[color-mix(in_oklab,var(--pcf-accent)_16%,var(--pcf-bg))] aria-pressed:[&>svg]:[fill:color-mix(in_oklab,var(--pcf-accent)_60%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pcf-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:aria-pressed:border-[3px]",\r
  form: "min-w-0",\r
  head: "mb-7",\r
  eyebrow: "inline-block mt-0 mx-0 mb-4 py-1 px-2.5 border border-dashed border-[color:var(--pcf-mark)] rounded-full [font:600_12px/1.3_var(--pcf-mono)] tracking-[0.12em] uppercase [overflow-wrap:anywhere] forced-colors:border-[ButtonText]",\r
  title: "m-0 [font-family:var(--pcf-display)] text-[length:clamp(32px,5cqi,60px)] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] [overflow-wrap:anywhere]",\r
  text: "max-w-[54ch] mt-3.5 mb-0 mx-0 text-[color:var(--pcf-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",\r
  empty: "mt-0 mx-0 mb-6 p-5 border border-dashed border-[color:var(--pcf-border)] rounded-2xl text-[color:var(--pcf-muted)]",\r
  group: "group/g min-w-0 mt-0 mx-0 mb-[26px] p-0 border-0",\r
  legend: "flex flex-wrap items-baseline justify-between gap-y-1 gap-x-4 w-full mt-0 mx-0 mb-3 p-0",\r
  legendLabel: "text-[color:var(--pcf-muted)] [font:600_12px/1.3_var(--pcf-mono)] tracking-[0.14em] uppercase [overflow-wrap:anywhere]",\r
  legendValue: "text-[15px] font-[650] [overflow-wrap:anywhere]",\r
  options: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,190px),1fr))] gap-2.5 group-data-[display=swatch]/g:flex group-data-[display=swatch]/g:flex-wrap group-data-[display=size]/g:grid-cols-[repeat(auto-fit,minmax(min(100%,120px),1fr))]",\r
  opt: "group/o relative flex items-center gap-3 min-w-0 min-h-12 pt-2.5 pr-3 pb-2.5 pl-3.5 border border-solid border-[color:var(--pcf-ctl)] rounded-2xl bg-[color:var(--pcf-card)] text-[color:var(--pcf-fg)] cursor-pointer [box-shadow:0_1px_2px_rgb(0_0_0/0.14)] [transition:border-color_.2s_ease,background-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] group-data-[display=swatch]/g:flex-[0_1_auto] group-data-[display=swatch]/g:max-w-full group-data-[display=swatch]/g:pt-[7px] group-data-[display=swatch]/g:pr-2.5 group-data-[display=swatch]/g:pb-[7px] group-data-[display=swatch]/g:pl-2 group-data-[display=swatch]/g:rounded-full group-data-[display=tile]/g:items-start group-data-[display=tile]/g:pt-3.5 group-data-[display=tile]/g:pr-3 group-data-[display=tile]/g:pb-3.5 group-data-[display=tile]/g:pl-4 [&:hover:not([data-sold])]:bg-[color-mix(in_oklab,var(--pcf-accent)_8%,var(--pcf-card))] [&:hover:not([data-sold])]:[box-shadow:0_10px_22px_-14px_rgb(0_0_0/0.5)] motion-safe:[&:hover:not([data-sold])]:-translate-y-px has-[input:checked]:border-[color:var(--pcf-mark)] has-[input:checked]:[box-shadow:inset_0_0_0_1px_var(--pcf-mark),0_10px_24px_-14px_color-mix(in_oklab,var(--pcf-accent)_55%,transparent)] has-[input:checked]:bg-[color-mix(in_oklab,var(--pcf-accent)_12%,var(--pcf-card))] has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-[color:var(--pcf-focus)] data-[sold]:border-dashed data-[sold]:bg-transparent data-[sold]:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText] forced-colors:has-[input:checked]:border-[3px] forced-colors:has-[input:checked]:border-[Highlight] forced-colors:data-[sold]:border-[GrayText] forced-colors:data-[sold]:text-[GrayText]",\r
  radio: "absolute inset-0 w-full h-full m-0 opacity-0 [cursor:inherit]",\r
  swatch: "flex-none w-7 h-7 border border-solid border-[color:var(--pcf-ctl)] rounded-full [box-shadow:inset_0_0_0_2px_color-mix(in_oklab,var(--pcf-card)_35%,transparent),inset_0_-3px_5px_rgb(0_0_0/0.22),inset_0_2px_3px_rgb(255_255_255/0.3),0_2px_4px_rgb(0_0_0/0.25)] group-data-[sold]/o:[background-image:linear-gradient(135deg,transparent_46%,var(--pcf-fg)_46%_54%,transparent_54%)]! forced-colors:[forced-color-adjust:none]",\r
  optBody: "grid gap-0.5 min-w-0",\r
  optName: "text-[15px] font-[650] leading-[1.3] [overflow-wrap:anywhere]",\r
  optDetail: "text-[color:var(--pcf-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere]",\r
  sold: "text-[color:var(--pcf-muted)] text-[13px] leading-[1.35] italic [overflow-wrap:anywhere]",\r
  optPrice: "text-[color:var(--pcf-muted)] text-[13px] leading-[1.35] [font-family:var(--pcf-mono)] tabular-nums [overflow-wrap:anywhere]",\r
  check: "grid place-items-center flex-none self-center w-[22px] h-[22px] ml-auto rounded-full bg-[color:var(--pcf-accent)] text-[color:var(--pcf-on-accent)] opacity-0 [transform:scale(0.5)] [box-shadow:0_4px_10px_-4px_color-mix(in_oklab,var(--pcf-accent)_70%,transparent)] [transition:opacity_.2s_ease,transform_.3s_var(--pcf-ease)] group-data-[display=tile]/g:self-start group-has-[input:checked]/o:opacity-100 group-has-[input:checked]/o:[transform:none] motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[CanvasText]",\r
  total: "mt-2 pt-5 border-t border-solid border-[color:var(--pcf-border)]",\r
  lines: "grid gap-2 m-0",\r
  line: "flex items-baseline justify-between gap-4 text-[14px] [&>dt]:grid [&>dt]:min-w-0 [&>dt]:[overflow-wrap:anywhere] [&_small]:text-[color:var(--pcf-muted)] [&_small]:text-[12px] [&>dd]:m-0 [&>dd]:[font-family:var(--pcf-mono)] [&>dd]:tabular-nums [&>dd]:whitespace-nowrap",\r
  price: "flex flex-wrap items-baseline justify-between gap-y-1 gap-x-4 mt-4 mx-0 mb-[18px]",\r
  priceLabel: "text-[color:var(--pcf-muted)] [font:600_12px/1.3_var(--pcf-mono)] tracking-[0.14em] uppercase",\r
  priceNum: "[font-family:var(--pcf-display)] text-[length:clamp(32px,5cqi,48px)] font-bold leading-none tracking-[-0.02em] tabular-nums [overflow-wrap:anywhere]",\r
  blocked: "mt-0 mx-0 mb-3.5 py-2.5 px-3.5 border-l-[3px] border-solid border-[color:var(--pcf-mark)] rounded-[4px] bg-[color-mix(in_oklab,var(--pcf-accent)_10%,var(--pcf-bg))] text-[14px] leading-[1.5] forced-colors:border-[CanvasText]",\r
  cta: "inline-flex flex-wrap items-center justify-center gap-2 w-full min-h-14 py-2.5 px-6 border-0 rounded-full [background:linear-gradient(180deg,color-mix(in_oklab,white_16%,var(--pcf-accent)),var(--pcf-accent))] text-[color:var(--pcf-on-accent)] [font:inherit] text-[16px] font-bold text-center cursor-pointer [box-shadow:0_2px_4px_rgb(0_0_0/0.25),0_22px_42px_-20px_color-mix(in_oklab,var(--pcf-accent)_68%,transparent),inset_0_1px_0_color-mix(in_oklab,white_28%,transparent)] [transition:transform_.25s_var(--pcf-ease),filter_.2s_ease,box-shadow_.25s_ease] motion-safe:enabled:hover:[transform:translateY(-2px)] enabled:hover:[box-shadow:0_2px_4px_rgb(0_0_0/0.25),0_28px_52px_-20px_color-mix(in_oklab,var(--pcf-accent)_72%,transparent),inset_0_1px_0_color-mix(in_oklab,white_32%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pcf-focus)] disabled:[background:color-mix(in_oklab,var(--pcf-fg)_12%,var(--pcf-bg))] disabled:text-[color:var(--pcf-muted)] disabled:cursor-not-allowed disabled:[box-shadow:none] aria-disabled:cursor-progress motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",\r
  ctaPrice: "tabular-nums",\r
  status: "min-h-[1.45em] mt-3 mb-0 mx-0 text-[14px] leading-[1.45] [overflow-wrap:anywhere] data-[state=error]:pl-3 data-[state=error]:border-l-[3px] data-[state=error]:border-solid data-[state=error]:border-[color:var(--pcf-mark)] forced-colors:data-[state=error]:border-[CanvasText]",\r
  note: "mt-2 mb-0 mx-0 text-[color:var(--pcf-muted)] text-[13px] leading-[1.5]",\r
  sr: "sr-only",\r
};\r
\r
/** Starting choice of the sample: the middle size. */\r
const SAMPLE_SELECTION: ConfigSelection = { shade: 'clay', material: 'oak', size: 'm' };\r
\r
const BASE_LOOK: Required<ConfigLook> = { shade: '#C46A4A', base: '#C49A6C', trim: '#3A302A', finish: 'matte', scale: 0.87 };\r
\r
function startSelection(groups: ConfigGroup[], wanted: ConfigSelection | undefined): ConfigSelection {\r
  const out: ConfigSelection = {};\r
  for (const g of groups) {\r
    const w = wanted?.[g.id];\r
    const pick = g.options.find((o) => o.id === w && !o.soldOut) ?? g.options.find((o) => !o.soldOut);\r
    if (pick) out[g.id] = pick.id;\r
  }\r
  return out;\r
}\r
\r
const CHECK = (\r
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d="m3.5 8.5 3 3 6-7" />\r
  </svg>\r
);\r
\r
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
}: ProductConfiguratorProps) {\r
  const uid = useId();\r
  const sid = 'pcf' + uid.replace(/[^\\w-]/g, '');\r
  const titleId = uid + '-title';\r
  const sample = groups === SAMPLE_GROUPS;\r
  const shownEyebrow = eyebrow ?? (sample ? 'Sample product' : '');\r
  const shownNote = note ?? (sample ? 'Sample product and sample prices, for demonstration only. Free delivery and tax are not included.' : '');\r
  const list = useMemo(() => groups.filter((g) => g.options.length > 0), [groups]);\r
\r
  const [selection, setSelection] = useState<ConfigSelection>(() => startSelection(list, defaultSelection ?? (sample ? SAMPLE_SELECTION : undefined)));\r
  const [lit, setLit] = useState(true);\r
  const [cart, setCart] = useState<{ state: 'idle' | 'busy' | 'done' | 'error' | 'demo'; text: string }>({ state: 'idle', text: '' });\r
  const [said, setSaid] = useState('');\r
  const alive = useRef(true);\r
  const touched = useRef(false);\r
\r
  // Only choices that still exist and are in stock count; anything else falls back to the first in-stock option.\r
  const sel = useMemo(() => startSelection(list, selection), [list, selection]);\r
  const price = useMemo(() => priceFor(sel, list, basePrice), [sel, list, basePrice]);\r
\r
  const fmt = useMemo(() => {\r
    const whole = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: 0 });\r
    const exact = new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 });\r
    return (n: number) => (Number.isInteger(n) ? whole : exact).format(n);\r
  }, [locale, currency]);\r
  const delta = (n: number | undefined) => {\r
    const v = toCents(n) / 100;\r
    if (v === 0) return 'Included';\r
    return (v > 0 ? '+' : '−') + fmt(Math.abs(v));\r
  };\r
\r
  const chosen = list.flatMap((g) => {\r
    const o = g.options.find((x) => x.id === sel[g.id]);\r
    return o ? [{ g, o }] : [];\r
  });\r
  const look: Required<ConfigLook> = { ...BASE_LOOK };\r
  for (const { o } of chosen) {\r
    const l = o.look;\r
    if (!l) continue;\r
    if (l.shade) look.shade = l.shade;\r
    if (l.base) look.base = l.base;\r
    if (l.trim) look.trim = l.trim;\r
    if (l.finish) look.finish = l.finish;\r
    if (typeof l.scale === 'number' && Number.isFinite(l.scale)) look.scale = Math.min(1, Math.max(0.5, l.scale));\r
  }\r
  const summary = chosen.map(({ g, o }) => o.name + ' (' + g.label.toLowerCase() + (o.detail && g.display === 'size' ? ', ' + o.detail : '') + ')').join(', ');\r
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
  const pick = (groupId: string, optionId: string) => {\r
    touched.current = true;\r
    const next = { ...sel, [groupId]: optionId };\r
    setSelection(next);\r
    if (cart.state !== 'busy') setCart({ state: 'idle', text: '' });\r
    onChange?.(next, priceFor(next, list, basePrice));\r
  };\r
\r
  const submit = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (blocked || cart.state === 'busy') return;\r
    const what = summary ? ': ' + summary : '';\r
    if (!onAddToCart) {\r
      setCart({ state: 'demo', text: 'Sample only, no cart is connected. Your choice' + what + ', ' + fmt(price.total) + '.' });\r
      return;\r
    }\r
    let r: void | Promise<unknown>;\r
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
  const onFormKey = (e: KeyboardEvent<HTMLFormElement>) => {\r
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement && e.target.type === 'radio') e.preventDefault();\r
  };\r
\r
  const vars = { '--pcf-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const stageVars = { '--pcf-shade': look.shade, '--pcf-base': look.base, '--pcf-trim': look.trim, '--pcf-scale': look.scale } as CSSProperties;\r
  const previewLabel = 'Preview of the ' + (name || 'product') + (summary ? ': ' + summary : '');\r
\r
  return (\r
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={name ? titleId : undefined} aria-label={name ? undefined : 'Product configurator'}>\r
      <div className={C.glow} aria-hidden="true" />\r
      <div className={C.inner}>\r
        <div className={C.grid}>\r
          <div className={C.stageWrap}>\r
            <figure className={C.stage} data-finish={look.finish} data-lit={lit || undefined} style={stageVars}>\r
              <svg className={C.svg} viewBox="0 0 320 400" role="img" aria-label={previewLabel}>\r
                <defs>\r
                  <pattern id={sid + '-wood'} width="26" height="9" patternUnits="userSpaceOnUse">\r
                    <path d="M0 4.5c6.5-3 13 3 19.5 0S26 3 26 4.5" fill="none" stroke="#000" strokeOpacity="0.22" strokeWidth="1.1" />\r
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
                <g className={C.lamp}>\r
                  <ellipse className={C.light} cx="160" cy="128" rx="150" ry="120" fill={'url(#' + sid + '-halo)'} />\r
                  <path className={C.light} d="M66 186 L254 186 L306 374 L14 374 Z" fill={'url(#' + sid + '-cone)'} />\r
                  <ellipse className={C.shadow} cx="160" cy="374" rx="92" ry="10" />\r
                  <g className={C.ruler}>\r
                    <path d="M298 66 V374 M290 66 H306 M290 374 H306 M294 143 H302 M294 220 H302 M294 297 H302" />\r
                  </g>\r
                  <rect className={C.stem} x="155" y="150" width="10" height="184" rx="5" />\r
                  <circle className={C.bulb} cx="160" cy="170" r="15" />\r
                  <rect className={C.base} x="98" y="330" width="124" height="42" rx="11" />\r
                  <rect className={C.tex} data-k="wood" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-wood)'} />\r
                  <rect className={C.tex} data-k="stone" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-stone)'} />\r
                  <rect className={C.tex} data-k="metal" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-metal)'} />\r
                  <ellipse cx="160" cy="333" rx="58" ry="6" fill="#fff" fillOpacity="0.16" />\r
                  <path className={C.shade} d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" />\r
                  <path d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" fill={'url(#' + sid + '-form)'} />\r
                  <ellipse className={C.rim} cx="160" cy="184" rx="96" ry="11" />\r
                </g>\r
              </svg>\r
              <figcaption className={C.caption}>\r
                <span>{summary || 'No options chosen'}</span>\r
              </figcaption>\r
            </figure>\r
            <button type="button" className={C.ghostBtn} aria-pressed={lit} onClick={() => setLit((v) => !v)}>\r
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />\r
              </svg>\r
              Lamp light\r
            </button>\r
          </div>\r
\r
          <form className={C.form} onSubmit={submit} onKeyDown={onFormKey} noValidate>\r
            <header className={C.head}>\r
              {shownEyebrow && <p className={C.eyebrow}>{shownEyebrow}</p>}\r
              {name && (\r
                <h2 id={titleId} className={C.title}>\r
                  {name}\r
                </h2>\r
              )}\r
              {text && <p className={C.text}>{text}</p>}\r
            </header>\r
\r
            {list.length === 0 && <p className={C.empty}>This product comes in one version, no options to choose.</p>}\r
\r
            {list.map((g) => {\r
              const current = g.options.find((o) => o.id === sel[g.id]);\r
              const display = g.display ?? 'tile';\r
              return (\r
                <fieldset key={g.id} className={C.group} data-display={display}>\r
                  <legend className={C.legend}>\r
                    <span className={C.legendLabel}>{g.label}</span>\r
                    <span className={C.legendValue} aria-hidden="true">\r
                      {current ? current.name : 'None available'}\r
                    </span>\r
                  </legend>\r
                  <div className={C.options}>\r
                    {g.options.map((o) => {\r
                      const rid = uid + '-' + g.id + '-' + o.id;\r
                      const why = o.soldOut ? rid + '-why' : undefined;\r
                      return (\r
                        <label key={o.id} className={C.opt} data-sold={o.soldOut || undefined}>\r
                          <input\r
                            className={C.radio}\r
                            type="radio"\r
                            name={uid + '-' + g.id}\r
                            value={o.id}\r
                            checked={sel[g.id] === o.id}\r
                            disabled={o.soldOut}\r
                            aria-describedby={why}\r
                            onChange={() => pick(g.id, o.id)}\r
                          />\r
                          {display === 'swatch' && <span className={C.swatch} style={{ background: o.swatch ?? 'transparent' }} aria-hidden="true" />}\r
                          <span className={C.optBody}>\r
                            <span className={C.optName}>{o.name}</span>\r
                            {o.detail && <span className={C.optDetail}>{o.detail}</span>}\r
                            {o.soldOut ? (\r
                              <span id={why} className={C.sold}>\r
                                Sold out{o.reason ? ': ' + o.reason : ''}\r
                              </span>\r
                            ) : (\r
                              display !== 'swatch' || toCents(o.price) !== 0 ? <span className={C.optPrice}>{delta(o.price)}</span> : null\r
                            )}\r
                          </span>\r
                          <span className={C.check} aria-hidden="true">\r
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
            <div className={C.total}>\r
              <dl className={C.lines}>\r
                <div className={C.line}>\r
                  <dt>Base price</dt>\r
                  <dd>{fmt(price.base)}</dd>\r
                </div>\r
                {price.lines\r
                  .filter((l) => l.amount !== 0)\r
                  .map((l) => {\r
                    const g = list.find((x) => x.id === l.group);\r
                    const o = g?.options.find((x) => x.id === l.option);\r
                    return (\r
                      <div key={l.group} className={C.line}>\r
                        <dt>\r
                          {o?.name ?? l.option}\r
                          <small>{g?.label ?? l.group}</small>\r
                        </dt>\r
                        <dd>{delta(l.amount)}</dd>\r
                      </div>\r
                    );\r
                  })}\r
              </dl>\r
              <p className={C.price}>\r
                <span className={C.priceLabel}>Total</span>\r
                <span className={C.priceNum}>{fmt(price.total)}</span>\r
              </p>\r
              {blocked && (\r
                <p className={C.blocked}>\r
                  {'Not available right now: ' + gaps.map((g) => g.label.toLowerCase()).join(' and ') + (gaps.length === 1 ? ' has' : ' have') + ' no option in stock.'}\r
                </p>\r
              )}\r
              <button type="submit" className={C.cta} disabled={blocked} aria-disabled={cart.state === 'busy' || undefined}>\r
                {cart.state === 'busy' ? 'Adding…' : addLabel}\r
                {!blocked && cart.state !== 'busy' && <span className={C.ctaPrice}> · {fmt(price.total)}</span>}\r
              </button>\r
              <p className={C.status} role="status" data-state={cart.state}>\r
                {cart.text}\r
              </p>\r
              {shownNote && <p className={C.note}>{shownNote}</p>}\r
            </div>\r
          </form>\r
        </div>\r
      </div>\r
      <p className={C.sr} aria-live="polite" aria-atomic="true">\r
        {said}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};