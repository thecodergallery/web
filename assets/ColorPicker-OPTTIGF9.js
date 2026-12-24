var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='color-picker'] {
  --m-a: var(--cp-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='color-picker'][data-theme='light'] {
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
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
[data-mech='color-picker'] [data-m~='pip'] {
  border-radius: 6px;
  box-shadow: 0 3px 0 rgb(0 0 0 / 0.4);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap);
}
[data-mech='color-picker'] [data-m~='pip']:is(:active, [data-selected], [aria-pressed='true']) {
  box-shadow: 0 0 0 2px var(--m-ink);
  translate: 0 3px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch';

export interface ColorPickerProps {
  /** The colour, in any CSS format. Omit to let the picker hold its own state. */
  value?: string;
  /** Starting colour, when it holds its own state. */
  defaultValue?: string;
  /** Called on every change, each step of a drag included, with the colour written in \`format\`. */
  onChange?: (value: string) => void;
  /** How the value is written. */
  format?: ColorFormat;
  defaultFormat?: ColorFormat;
  onFormatChange?: (format: ColorFormat) => void;
  /** Preset swatches before the picker. */
  presets?: string[];
  /** Hide the format switcher. */
  showFormat?: boolean;
  /** Hide the eyedropper (it only ever shows in browsers that support it). */
  showEyeDropper?: boolean;
  /** Its name for screen readers. */
  label?: string;
  disabled?: boolean;
  theme?: 'dark' | 'light';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Hsva {
  h: number;
  s: number;
  v: number;
  a: number;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const round = (n: number, d = 0) => {
  const m = 10 ** d;
  return Math.round(n * m) / m;
};

/** Resolves any CSS colour string to 0-255 r/g/b and 0-1 alpha, via a 1x1 canvas round-trip. */
/** A pure hex parser, so a plain #hex default renders the same on the server (no document there) as on the client. */
function parseHex(input: string): { r: number; g: number; b: number; a: number } | null {
  const m = input.trim().match(/^#([0-9a-f]{3,8})$/i);
  if (!m) return null;
  let h = m[1] ?? '';
  if (h.length === 3 || h.length === 4) h = [...h].map((ch) => ch + ch).join('');
  if (h.length !== 6 && h.length !== 8) return null;
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  const a = h.length === 8 ? Number.parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

function parseToRgba(input: string): { r: number; g: number; b: number; a: number } | null {
  const hex = parseHex(input);
  if (hex) return hex;
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 1;
  c.height = 1;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000';
  try {
    ctx.fillStyle = input;
  } catch {
    return null;
  }
  if (ctx.fillStyle === '#000000' && input.trim().toLowerCase() !== 'black' && !/^#?000/.test(input.trim())) {
    // fillStyle silently keeps the old value on an unparsable string; a second probe catches that.
    ctx.fillStyle = '#fff';
    try {
      ctx.fillStyle = input;
    } catch {
      return null;
    }
    if (ctx.fillStyle === '#ffffff' && input.trim().toLowerCase() !== 'white') return null;
  }
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return { r: r ?? 0, g: g ?? 0, b: b ?? 0, a: (a ?? 255) / 255 };
}

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  const rr = r / 255;
  const gg = g / 255;
  const bb = b / 255;
  const max = Math.max(rr, gg, bb);
  const min = Math.min(rr, gg, bb);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rr) h = ((gg - bb) / d) % 6;
    else if (max === gg) h = (bb - rr) / d + 2;
    else h = (rr - gg) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

function hsvToRgb(h: number, s: number, v: number): { r: number; g: number; b: number } {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let rr = 0;
  let gg = 0;
  let bb = 0;
  if (h < 60) [rr, gg, bb] = [c, x, 0];
  else if (h < 120) [rr, gg, bb] = [x, c, 0];
  else if (h < 180) [rr, gg, bb] = [0, c, x];
  else if (h < 240) [rr, gg, bb] = [0, x, c];
  else if (h < 300) [rr, gg, bb] = [x, 0, c];
  else [rr, gg, bb] = [c, 0, x];
  return { r: Math.round((rr + m) * 255), g: Math.round((gg + m) * 255), b: Math.round((bb + m) * 255) };
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const { h, s, v } = rgbToHsv(r, g, b);
  const l = v * (1 - s / 2);
  const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return { h, s: sl, l };
}

const cbrt = (n: number) => Math.sign(n) * Math.abs(n) ** (1 / 3);

/** sRGB (0-255) to OKLCH, via Bjorn Ottosson's OKLab formulas. L 0-1, C roughly 0-0.4, H in degrees. */
function rgbToOklch(r: number, g: number, b: number): { l: number; c: number; h: number } {
  const lin = (n: number) => {
    const u = n / 255;
    return u <= 0.04045 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4;
  };
  const [rl, gl, bl] = [lin(r), lin(g), lin(b)];
  const l_ = cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl);
  const m_ = cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl);
  const s_ = cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const C = Math.sqrt(A * A + B * B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { l: L, c: C, h: H };
}

function hsvaToString(hsva: Hsva, format: ColorFormat): string {
  const { r, g, b } = hsvToRgb(hsva.h, hsva.s, hsva.v);
  const a = round(hsva.a, 2);
  if (format === 'rgb') return a < 1 ? \`rgba(\${r}, \${g}, \${b}, \${a})\` : \`rgb(\${r}, \${g}, \${b})\`;
  if (format === 'hsl') {
    const { h, s, l } = rgbToHsl(r, g, b);
    return a < 1
      ? \`hsl(\${round(h)} \${round(s * 100)}% \${round(l * 100)}% / \${a})\`
      : \`hsl(\${round(h)} \${round(s * 100)}% \${round(l * 100)}%)\`;
  }
  if (format === 'oklch') {
    const { l, c, h } = rgbToOklch(r, g, b);
    return a < 1 ? \`oklch(\${round(l, 3)} \${round(c, 3)} \${round(h, 1)} / \${a})\` : \`oklch(\${round(l, 3)} \${round(c, 3)} \${round(h, 1)})\`;
  }
  const hex = (n: number) => n.toString(16).padStart(2, '0');
  return a < 1 ? \`#\${hex(r)}\${hex(g)}\${hex(b)}\${hex(Math.round(a * 255))}\` : \`#\${hex(r)}\${hex(g)}\${hex(b)}\`;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "grid grid-cols-[minmax(0,1fr)] gap-3.5 w-[min(300px,88vw)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--cp-accent:var(--cg-accent,#ff5a1f)] data-[theme=dark]:[--cp-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--cp-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--cp-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--cp-well:#1a1b20] data-[theme=light]:[--cp-fg:var(--cg-fg,#101011)] data-[theme=light]:[--cp-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--cp-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--cp-well:#fff] text-[color:var(--cp-fg)] data-[disabled]:opacity-45 data-[disabled]:pointer-events-none",
  area: "relative h-40 rounded-[10px] overflow-hidden cursor-crosshair touch-none focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))] focus-visible:[&>span]:[box-shadow:0_0_0_2px_var(--cp-well),0_0_0_4px_var(--cp-accent)]",
  areaThumb: "absolute size-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-white [box-shadow:0_3px_0_rgb(0_0_0_/_0.32)] pointer-events-none",
  row: "flex items-center gap-3",
  sliders: "grid gap-2.5 flex-1 min-w-0",
  trackWrap: "relative h-4 flex items-center",
  hue: "w-full h-2.5 appearance-none rounded-full focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))] cursor-pointer [background:linear-gradient(to_right,#f00_0%,#ff0_17%,#0f0_33%,#0ff_50%,#00f_67%,#f0f_83%,#f00_100%)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:[box-shadow:0_3px_0_rgb(0_0_0_/_0.32)] [&::-webkit-slider-thumb]:cursor-grab active:[&::-webkit-slider-thumb]:cursor-grabbing [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:[box-shadow:0_3px_0_rgb(0_0_0_/_0.32)] focus-visible:[&::-webkit-slider-thumb]:[box-shadow:0_0_0_2px_var(--cp-well),0_0_0_4px_var(--cp-accent)] forced-colors:[background:Highlight]",
  alpha: "w-full h-2.5 appearance-none rounded-full focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))] cursor-pointer bg-[length:10px_10px] [background-image:var(--cp-alpha-grad),conic-gradient(#8884_90deg,transparent_90deg_180deg,#8884_180deg_270deg,transparent_270deg)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:[box-shadow:0_3px_0_rgb(0_0_0_/_0.32)] [&::-webkit-slider-thumb]:cursor-grab active:[&::-webkit-slider-thumb]:cursor-grabbing [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white focus-visible:[&::-webkit-slider-thumb]:[box-shadow:0_0_0_2px_var(--cp-well),0_0_0_4px_var(--cp-accent)]",
  swatchPreview: "relative flex-none size-9 rounded-full border border-[color:var(--cp-border)] overflow-hidden bg-[length:8px_8px] [background-image:conic-gradient(#8884_90deg,transparent_90deg_180deg,#8884_180deg_270deg,transparent_270deg)]",
  swatchFill: "absolute inset-0",
  inputRow: "flex items-stretch gap-2",
  input: "flex-1 min-w-0 h-10 px-3 rounded-[10px] border border-[color:var(--cp-border)] bg-[color:var(--cp-well)] text-[color:var(--cp-fg)] [font:inherit] text-[13px] [font-family:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))]",
  iconBtn: "flex-none inline-grid place-items-center size-10 rounded-[10px] border border-[color:var(--cp-border)] bg-transparent text-[color:var(--cp-fg)] cursor-pointer hover:bg-[color:color-mix(in_oklab,var(--cp-fg)_8%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))]",
  formatSel: "h-10 px-2 rounded-[10px] border border-[color:var(--cp-border)] bg-[color:var(--cp-well)] text-[color:var(--cp-fg)] [font:inherit] text-[13px] cursor-pointer focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))]",
  swatches: "flex flex-wrap gap-2",
  swatch: "relative size-7 rounded-full border border-[color:var(--cp-border)] overflow-hidden bg-[length:7px_7px] [background-image:conic-gradient(#8884_90deg,transparent_90deg_180deg,#8884_180deg_270deg,transparent_270deg)] cursor-pointer focus-visible:[outline-style:solid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cg-focus,var(--cp-fg))] data-[selected]:[box-shadow:0_0_0_2px_var(--cp-well),0_0_0_4px_var(--cp-accent)]",
  sr: "sr-only",
};

const DEFAULT_PRESETS = ['#FF5A1F', '#FF6E8B', '#2BD9A3', '#FFB454', '#8B5CF6', '#111111', '#FFFFFF'];

/**
 * ColorPicker — a saturation/brightness area, hue and alpha sliders, a
 * typed value in hex, rgb, hsl or oklch, and presets. Reads any CSS colour.
 * Plain CSS gradients, zero dependencies besides React.
 */
export default function ColorPicker({
  value = undefined,
  defaultValue = '#FF5A1F',
  onChange = undefined,
  format = undefined,
  defaultFormat = 'hex',
  onFormatChange = undefined,
  presets = DEFAULT_PRESETS,
  showFormat = true,
  showEyeDropper = true,
  label = 'Colour',
  disabled = false,
  theme = 'dark',
  id,
  className = '',
}: ColorPickerProps) {
  const uid = useId();
  const controlled = value !== undefined;
  const [fmtState, setFmtState] = useState<ColorFormat>(defaultFormat);
  const fmt = format ?? fmtState;
  const [hsva, setHsva] = useState<Hsva>(() => {
    const rgba = parseToRgba(value ?? defaultValue) ?? { r: 110, g: 139, b: 255, a: 1 };
    return { ...rgbToHsv(rgba.r, rgba.g, rgba.b), a: rgba.a };
  });
  const [isEditingText, setIsEditingText] = useState(false);
  const [editingText, setEditingText] = useState('');
  // Detected after mount, not during the initial render: some browsers define \`EyeDropper\`
  // without being able to use it (e.g. a headless one), which would make this render differ
  // from the server's and break hydration.
  const [hasEyeDropper, setHasEyeDropper] = useState(false);
  useEffect(() => {
    setHasEyeDropper(typeof window !== 'undefined' && 'EyeDropper' in window);
  }, []);
  const areaRef = useRef<HTMLDivElement>(null);
  const [lastEmitted, setLastEmitted] = useState<string | undefined>(undefined);

  // Controlled: adopt an externally-changed \`value\`, unless it is just an echo of what we last emitted.
  // Adjusting state while rendering (not in an effect) per https://react.dev/learn/you-might-not-need-an-effect
  const [prevValue, setPrevValue] = useState(value);
  if (controlled && value !== prevValue) {
    setPrevValue(value);
    if (value !== undefined && value !== lastEmitted) {
      const rgba = parseToRgba(value);
      if (rgba) setHsva({ ...rgbToHsv(rgba.r, rgba.g, rgba.b), a: rgba.a });
    }
  }

  const text = isEditingText ? editingText : hsvaToString(hsva, fmt);

  const emit = (next: Hsva) => {
    setHsva(next);
    const str = hsvaToString(next, fmt);
    setLastEmitted(str);
    onChange?.(str);
  };

  const { r, g, b } = hsvToRgb(hsva.h, hsva.s, hsva.v);
  const rgbaCss = \`rgba(\${r}, \${g}, \${b}, \${hsva.a})\`;
  const opaqueCss = \`rgb(\${r}, \${g}, \${b})\`;

  const setFromPointer = (clientX: number, clientY: number) => {
    const el = areaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const s = clamp((clientX - rect.left) / Math.max(1, rect.width), 0, 1);
    const v = 1 - clamp((clientY - rect.top) / Math.max(1, rect.height), 0, 1);
    emit({ ...hsva, s, v });
  };

  const onAreaDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    (e.target as Element).setPointerCapture(e.pointerId);
    setFromPointer(e.clientX, e.clientY);
  };
  const onAreaMove = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || e.buttons !== 1) return;
    setFromPointer(e.clientX, e.clientY);
  };
  const onAreaKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.01;
    if (e.key === 'ArrowRight') emit({ ...hsva, s: clamp(hsva.s + step, 0, 1) });
    else if (e.key === 'ArrowLeft') emit({ ...hsva, s: clamp(hsva.s - step, 0, 1) });
    else if (e.key === 'ArrowUp') emit({ ...hsva, v: clamp(hsva.v + step, 0, 1) });
    else if (e.key === 'ArrowDown') emit({ ...hsva, v: clamp(hsva.v - step, 0, 1) });
    else return;
    e.preventDefault();
  };

  const commitText = () => {
    const rgba = parseToRgba(editingText);
    if (rgba) emit({ ...rgbToHsv(rgba.r, rgba.g, rgba.b), a: rgba.a });
    setIsEditingText(false);
  };

  const pickFromScreen = async () => {
    const EyeDropperCtor = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
    if (!EyeDropperCtor) return;
    try {
      const res = await new EyeDropperCtor().open();
      const rgba = parseToRgba(res.sRGBHex);
      if (rgba) emit({ ...rgbToHsv(rgba.r, rgba.g, rgba.b), a: rgba.a });
    } catch {
      /* cancelled */
    }
  };

  const vars = {
    '--cp-alpha-grad': \`linear-gradient(to right, transparent, \${opaqueCss})\`,
  } as CSSProperties;

  return (
    <div data-m="pane" id={id} data-mech="color-picker" data-theme={theme} data-disabled={disabled || undefined} className={C.root + ' ' + className} style={vars}>
      <div
        ref={areaRef}
        className={C.area}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label + ' saturation and brightness'}
        aria-valuetext={\`saturation \${Math.round(hsva.s * 100)}%, brightness \${Math.round(hsva.v * 100)}%\`}
        style={{ background: \`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(\${hsva.h} 100% 50%)\` }}
        onPointerDown={onAreaDown}
        onPointerMove={onAreaMove}
        onKeyDown={onAreaKey}
      >
        <span className={C.areaThumb} style={{ left: \`\${hsva.s * 100}%\`, top: \`\${(1 - hsva.v) * 100}%\`, background: opaqueCss }} aria-hidden="true" />
      </div>

      <div className={C.row}>
        <div className={C.swatchPreview} aria-hidden="true">
          <span className={C.swatchFill} style={{ background: rgbaCss }} />
        </div>
        <div className={C.sliders}>
          <div className={C.trackWrap}>
            <input data-m="fader"
              type="range"
              className={C.hue}
              min={0}
              max={360}
              step={1}
              value={hsva.h}
              disabled={disabled}
              aria-label={label + ' hue'}
              onChange={(e) => emit({ ...hsva, h: Number(e.target.value) })}
            />
          </div>
          <div className={C.trackWrap}>
            <input data-m="fader"
              type="range"
              className={C.alpha}
              min={0}
              max={1}
              step={0.01}
              value={hsva.a}
              disabled={disabled}
              aria-label={label + ' opacity'}
              onChange={(e) => emit({ ...hsva, a: Number(e.target.value) })}
            />
          </div>
        </div>
      </div>

      <div className={C.inputRow}>
        <label className={C.sr} htmlFor={uid + '-text'}>
          {label}
        </label>
        <input data-m="well"
          id={uid + '-text'}
          type="text"
          className={C.input}
          value={text}
          disabled={disabled}
          spellCheck={false}
          onFocus={() => {
            setEditingText(text);
            setIsEditingText(true);
          }}
          onChange={(e) => setEditingText(e.target.value)}
          onBlur={commitText}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              commitText();
            } else if (e.key === 'Escape') {
              setIsEditingText(false);
            }
          }}
        />
        {showFormat && (
          <select
            className={C.formatSel}
            value={fmt}
            disabled={disabled}
            aria-label="Colour format"
            onChange={(e) => {
              const next = e.target.value as ColorFormat;
              setFmtState(next);
              onFormatChange?.(next);
            }}
          >
            <option value="hex">Hex</option>
            <option value="rgb">RGB</option>
            <option value="hsl">HSL</option>
            <option value="oklch">OKLCH</option>
          </select>
        )}
        {showEyeDropper && hasEyeDropper && (
          <button data-m="key" type="button" className={C.iconBtn} disabled={disabled} aria-label="Pick a colour from the screen" onClick={pickFromScreen}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19.5 7.5 16.5 4.5a2.1 2.1 0 0 0-3 0L11 7l6 6 2.5-2.5a2.1 2.1 0 0 0 0-3Z" />
              <path d="m10 8-6.5 6.5a2 2 0 0 0-.55 1.02L2 20l4.48-.95a2 2 0 0 0 1.02-.55L14 12" />
            </svg>
          </button>
        )}
      </div>

      {presets.length > 0 && (
        <div className={C.swatches} role="group" aria-label="Preset colours">
          {presets.map((p, i) => {
            const rgba = parseToRgba(p);
            const selected = rgba && rgba.r === r && rgba.g === g && rgba.b === b && Math.abs(rgba.a - hsva.a) < 0.01;
            return (
              <button data-m="pip"
                key={p + i}
                type="button"
                className={C.swatch}
                data-selected={selected || undefined}
                disabled={disabled}
                aria-label={p}
                aria-pressed={selected || undefined}
                onClick={() => {
                  if (rgba) emit({ ...rgbToHsv(rgba.r, rgba.g, rgba.b), a: rgba.a });
                }}
              >
                <span className={C.swatchFill} style={{ background: p }} />
              </button>
            );
          })}
        </div>
      )}
    <style>{mech}</style></div>
  );
}
`;export{e as default};