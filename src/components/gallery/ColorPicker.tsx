import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';

/* A small in-page colour picker (saturation/value square, hue bar, hex field, swatches).
   Replaces <input type="color">, which opens the operating system's dialog in some browsers. */

type HSV = { h: number; s: number; v: number };

const SWATCHES = ['#B3C7A6', '#D98E6E', '#E3C98A', '#ECE8DF', '#7C9CB8', '#9B8FD1', '#E07A9B', '#5FB3A1', '#FF8A3D', '#FF3D8B', '#7C5CFF', '#FFFFFF'];

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

function parseColor(input: string): [number, number, number] | null {
  const s = input.trim();
  let m = s.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) {
    const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    const n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  m = s.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  return null;
}

const toHex = (r: number, g: number, b: number) => '#' + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase();

function rgbToHsv(r: number, g: number, b: number): HSV {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max };
}

function hsvToRgb({ h, s, v }: HSV): [number, number, number] {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

/** Keeps the alpha of an rgba() value when the user picks a new colour. */
function withAlpha(original: string, hex: string) {
  const m = original.match(/^rgba\([^)]*,\s*([\d.]+)\s*\)$/i);
  if (!m) return hex;
  const [r, g, b] = parseColor(hex)!;
  return `rgba(${r}, ${g}, ${b}, ${m[1]})`;
}

export function ColorPicker({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const [open, setOpen] = useState(false);
  const rgb = parseColor(value) ?? [255, 255, 255];
  const [hsv, setHsv] = useState<HSV>(() => rgbToHsv(...rgb));
  const [text, setText] = useState(toHex(...rgb));
  const wrap = useRef<HTMLDivElement>(null);

  // follow outside changes (reset, switching component)
  const [previous, setPrevious] = useState(value);
  if (previous !== value) {
    setPrevious(value);
    const c = parseColor(value);
    if (c) {
      const hex = toHex(...c);
      setText(hex);
      setHsv((cur) => (toHex(...hsvToRgb(cur)) === hex ? cur : rgbToHsv(...c)));
    }
  }

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const commit = (next: HSV) => {
    setHsv(next);
    const hex = toHex(...hsvToRgb(next));
    setText(hex);
    onChange(withAlpha(value, hex));
  };

  const drag = (e: RPointerEvent<HTMLDivElement>, fn: (x: number, y: number) => void) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const move = (ev: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect();
      fn(clamp((ev.clientX - r.left) / r.width), clamp((ev.clientY - r.top) / r.height));
    };
    move(e);
    const up = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
  };

  const current = toHex(...hsvToRgb(hsv));
  const pure = toHex(...hsvToRgb({ h: hsv.h, s: 1, v: 1 }));

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`${label}: ${current}. Change colour`}
        className="flex items-center gap-2 rounded-full border border-[color:var(--h-line-2)] py-1 pl-1 pr-3 transition hover:border-[color:var(--h-ink)]"
      >
        <span className="h-6 w-6 rounded-full border border-black/10" style={{ background: value }} />
        <span className="font-mono text-xs text-fg-2">{current}</span>
      </button>

      {open && (
        <div className="cp-pop absolute right-0 top-[calc(100%+8px)] z-30 w-[248px] p-3" role="dialog" aria-label={`${label} colour`}>
          <div
            className="relative h-36 cursor-crosshair touch-none rounded-[4px]"
            style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${pure})` }}
            onPointerDown={(e) => drag(e, (x, y) => commit({ ...hsv, s: x, v: 1 - y }))}
          >
            <span
              className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]"
              style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: current }}
            />
          </div>
          <div
            className="relative mt-3 h-3 cursor-pointer touch-none rounded-full"
            style={{ background: 'linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)' }}
            onPointerDown={(e) => drag(e, (x) => commit({ ...hsv, h: Math.min(359.9, x * 360) }))}
            role="slider"
            aria-label="Hue"
            aria-valuemin={0}
            aria-valuemax={360}
            aria-valuenow={Math.round(hsv.h)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                commit({ ...hsv, h: (hsv.h + (e.key === 'ArrowRight' ? 5 : -5) + 360) % 360 });
              }
            }}
          >
            <span
              className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]"
              style={{ left: `${(hsv.h / 360) * 100}%`, background: pure }}
            />
          </div>

          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {SWATCHES.map((s) => (
              <button
                key={s}
                type="button"
                aria-label={s}
                onClick={() => {
                  const c = parseColor(s)!;
                  commit(rgbToHsv(...c));
                }}
                className={`h-7 rounded-[4px] border transition hover:scale-105 ${current === s ? 'border-[color:var(--h-ink)]' : 'border-black/10'}`}
                style={{ background: s }}
              />
            ))}
          </div>

          <label className="mt-3 flex items-center gap-2">
            <span className="meta">Hex</span>
            <input
              value={text}
              spellCheck={false}
              onChange={(e) => {
                setText(e.target.value);
                const c = parseColor(e.target.value);
                if (c && /^#?[0-9a-f]{6}$/i.test(e.target.value.trim())) {
                  setHsv(rgbToHsv(...c));
                  onChange(withAlpha(value, toHex(...c)));
                }
              }}
              onBlur={() => setText(current)}
              className="field-h !rounded-md px-2.5 py-1.5 font-mono text-[13px] uppercase"
            />
          </label>
        </div>
      )}
    </div>
  );
}
