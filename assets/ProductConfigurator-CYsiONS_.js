var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';
import './ProductConfigurator.css';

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
    <section id={id} data-mech="product-configurator" className={'cg-pcf ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={name ? titleId : undefined} aria-label={name ? undefined : 'Product configurator'}>
      <div className="cg-pcf__glow" aria-hidden="true" />
      <div className="cg-pcf__inner">
        <div className="cg-pcf__grid">
          <div className="cg-pcf__stage-wrap">
            <figure data-m="pane" className="cg-pcf__stage" data-finish={look.finish} data-lit={lit || undefined} style={stageVars}>
              <svg className="cg-pcf__svg" viewBox="0 0 320 400" role="img" aria-label={previewLabel}>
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
                <g className="cg-pcf__lamp">
                  <ellipse className="cg-pcf__light" cx="160" cy="128" rx="150" ry="120" fill={'url(#' + sid + '-halo)'} />
                  <path className="cg-pcf__light" d="M66 186 L254 186 L306 374 L14 374 Z" fill={'url(#' + sid + '-cone)'} />
                  <ellipse className="cg-pcf__shadow" cx="160" cy="374" rx="92" ry="10" />
                  <g className="cg-pcf__ruler">
                    <path d="M298 66 V374 M290 66 H306 M290 374 H306 M294 143 H302 M294 220 H302 M294 297 H302" />
                  </g>
                  <rect className="cg-pcf__stem" x="155" y="150" width="10" height="184" rx="5" />
                  <circle className="cg-pcf__bulb" cx="160" cy="170" r="15" />
                  <rect className="cg-pcf__base" x="98" y="330" width="124" height="42" rx="11" />
                  <rect className="cg-pcf__tex" data-k="wood" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-wood)'} />
                  <rect className="cg-pcf__tex" data-k="stone" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-stone)'} />
                  <rect className="cg-pcf__tex" data-k="metal" x="98" y="330" width="124" height="42" rx="11" fill={'url(#' + sid + '-metal)'} />
                  <ellipse cx="160" cy="333" rx="58" ry="6" fill="#fff" fillOpacity="0.16" />
                  <path className="cg-pcf__shade" d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" />
                  <path d="M94 72 Q160 58 226 72 L256 182 Q160 200 64 182 Z" fill={'url(#' + sid + '-form)'} />
                  <ellipse className="cg-pcf__rim" cx="160" cy="184" rx="96" ry="11" />
                </g>
              </svg>
              <figcaption className="cg-pcf__caption">
                <span>{summary || 'No options chosen'}</span>
              </figcaption>
            </figure>
            <button data-m="key" type="button" className="cg-pcf__ghost-btn" aria-pressed={lit} onClick={() => setLit((v) => !v)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3Z" />
              </svg>
              Lamp light
            </button>
          </div>

          <form data-m="pane" className="cg-pcf__form" onSubmit={submit} onKeyDown={onFormKey} noValidate>
            <header className="cg-pcf__head">
              {shownEyebrow && <p className="cg-pcf__eyebrow">{shownEyebrow}</p>}
              {name && (
                <h2 id={titleId} className="cg-pcf__title">
                  {name}
                </h2>
              )}
              {text && <p className="cg-pcf__text">{text}</p>}
            </header>

            {list.length === 0 && <p className="cg-pcf__empty">This product comes in one version, no options to choose.</p>}

            {list.map((g) => {
              const current = g.options.find((o) => o.id === sel[g.id]);
              const display = g.display ?? 'tile';
              return (
                <fieldset key={g.id} className="cg-pcf__group" data-display={display}>
                  <legend className="cg-pcf__legend">
                    <span className="cg-pcf__legend-label">{g.label}</span>
                    <span className="cg-pcf__legend-value" aria-hidden="true">
                      {current ? current.name : 'None available'}
                    </span>
                  </legend>
                  <div className="cg-pcf__options">
                    {g.options.map((o) => {
                      const rid = uid + '-' + g.id + '-' + o.id;
                      const why = o.soldOut ? rid + '-why' : undefined;
                      return (
                        <label data-m="key" key={o.id} className="cg-pcf__opt" data-sold={o.soldOut || undefined}>
                          <input
                            className="cg-pcf__radio"
                            type="radio"
                            name={uid + '-' + g.id}
                            value={o.id}
                            checked={sel[g.id] === o.id}
                            disabled={o.soldOut}
                            aria-describedby={why}
                            onChange={() => pick(g.id, o.id)}
                          />
                          {display === 'swatch' && <span className="cg-pcf__swatch" style={{ background: o.swatch ?? 'transparent' }} aria-hidden="true" />}
                          <span className="cg-pcf__opt-body">
                            <span className="cg-pcf__opt-name">{o.name}</span>
                            {o.detail && <span className="cg-pcf__opt-detail">{o.detail}</span>}
                            {o.soldOut ? (
                              <span id={why} className="cg-pcf__sold">
                                Sold out{o.reason ? ': ' + o.reason : ''}
                              </span>
                            ) : (
                              display !== 'swatch' || toCents(o.price) !== 0 ? <span className="cg-pcf__opt-price">{delta(o.price)}</span> : null
                            )}
                          </span>
                          <span className="cg-pcf__check" aria-hidden="true">
                            {CHECK}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}

            <div className="cg-pcf__total">
              <dl data-m="hatch" className="cg-pcf__lines">
                <div className="cg-pcf__line">
                  <dt>Base price</dt>
                  <dd>{fmt(price.base)}</dd>
                </div>
                {price.lines
                  .filter((l) => l.amount !== 0)
                  .map((l) => {
                    const g = list.find((x) => x.id === l.group);
                    const o = g?.options.find((x) => x.id === l.option);
                    return (
                      <div key={l.group} className="cg-pcf__line">
                        <dt>
                          {o?.name ?? l.option}
                          <small>{g?.label ?? l.group}</small>
                        </dt>
                        <dd>{delta(l.amount)}</dd>
                      </div>
                    );
                  })}
              </dl>
              <p className="cg-pcf__price">
                <span className="cg-pcf__price-label">Total</span>
                <span className="cg-pcf__price-num"><MechDrum text={String(fmt(price.total))} /></span>
              </p>
              {blocked && (
                <p className="cg-pcf__blocked">
                  {'Not available right now: ' + gaps.map((g) => g.label.toLowerCase()).join(' and ') + (gaps.length === 1 ? ' has' : ' have') + ' no option in stock.'}
                </p>
              )}
              <button data-m="key" data-main="" type="submit" className="cg-pcf__cta" disabled={blocked} aria-disabled={cart.state === 'busy' || undefined}>
                {cart.state === 'busy' ? 'Adding…' : addLabel}
                {!blocked && cart.state !== 'busy' && <span className="cg-pcf__cta-price"> · {fmt(price.total)}</span>}
              </button>
              <p className="cg-pcf__status" role="status" data-state={cart.state}>
                {cart.text}
              </p>
              {shownNote && <p className="cg-pcf__note">{shownNote}</p>}
            </div>
          </form>
        </div>
      </div>
      <p className="cg-pcf__sr" aria-live="polite" aria-atomic="true">
        {said}
      </p>
    </section>
  );
}
`;export{e as default};