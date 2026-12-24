var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';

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
[data-mech='lens-bars'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='lens-bars'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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

export interface LensBarsProps {
  values?: number[];
  startDate?: string;
  title?: string;
  accent?: string;
  strength?: number;
  height?: number;
  theme?: 'light' | 'dark';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
const sample = Array.from({ length: 365 }, (_, i) =>
  Math.round(
    38 +
      i * 0.4 +
      Math.abs(Math.sin(i * 71)) * i * 0.28 +
      480 * Math.exp(-((i - 113) ** 2) / 10) +
      165 * Math.exp(-((i - 276) ** 2) / 7),
  ),
);
const format = new Intl.NumberFormat('en-US');
const calendar = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export default function LensBars({
  values = sample,
  startDate = '2025-01-01',
  title = 'Signups',
  accent = '#FF5A1F',
  strength = 9,
  height = 184,
  theme = 'dark',
  id,
  className = '',
}: LensBarsProps) {
  const light = theme === 'light';
  const surface = light ? { background: 'var(--cg-card, #fff)', color: 'var(--cg-card-fg, var(--cg-fg, #181a1e))', borderColor: 'var(--cg-border, #dfe1e5)' } : undefined;
  const muted = light ? '#565c66' : '#b9b9b9';
  const canvas = useRef<HTMLCanvasElement>(null);
  const [selected, set] = useState<number | null>(null);
  const lens = useRef({ center: 0, power: 0 });
  const count = values.length;
  const data = values.map((v) => (Number.isFinite(v) ? Math.max(0, v) : 0));
  const best = data.reduce((a, b, i) => (b > (data[a] ?? 0) ? i : a), 0);
  const max = data[best] || 1;
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
  const total = sum(data),
    previous = sum(data.slice(-60, -30)),
    change = count >= 60 && previous ? Math.round(100 * (sum(data.slice(-30)) / previous - 1)) : null;
  const day = (i: number) => {
    const date = Date.parse(startDate);
    return Number.isFinite(date) ? calendar.format(date + 86400000 * i) : 'Day ' + (i + 1);
  };
  const current = selected === null ? null : Math.min(count - 1, selected);
  useEffect(() => {
    const el = canvas.current,
      ctx = el?.getContext('2d');
    if (!el || !ctx || !count) return;
    const state = lens.current,
      reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const goal = current === null ? 0 : Math.max(0, strength - 1);
    if (current !== null) state.center = (current + 0.5) / count;
    const ink = getComputedStyle(el).getPropertyValue('--cg-accent').trim() || accent;
    const draw = () => {
      const w = el.clientWidth,
        h = el.clientHeight,
        dpr = window.devicePixelRatio || 1;
      if (!w || !h) return;
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr);
        el.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      state.power += reduce ? goal - state.power : (goal - state.power) * 0.24;
      const c = state.center;
      const project = (x: number) => {
        const d = x - c,
          span = d < 0 ? c : 1 - c;
        if (!span) return x * w;
        const u = Math.abs(d) / span;
        return w * (x + (d * state.power * (1 - u)) / (1 + Math.abs(d) * 55 + state.power * u));
      };
      ctx.fillStyle = light ? '#edf0f4' : '#ffffff09';
      for (let y = h - 2; y >= 0; y -= 4) ctx.fillRect(0, y, w, 2);
      for (let i = 0; i < count; i++) {
        const x = project(i / count),
          end = project((i + 1) / count),
          width = end - x;
        const size = ((data[i] ?? 0) / max) * (h - 6);
        ctx.fillStyle = i === current ? (light ? '#163577' : '#c6d9ff') : ink;
        ctx.globalAlpha =
          current === null
            ? light
              ? 0.94
              : 0.66
            : i === current
              ? 1
              : 0.32 + 0.65 * Math.exp(-Math.abs(i - current) / 8);
        const gap = width > 3 ? Math.min(2, width * 0.22) : 0;
        for (let y = 2; y <= size; y += 4)
          ctx.fillRect(
            Math.round((x + gap / 2) * dpr) / dpr,
            h - y,
            Math.max(1, Math.round((end - gap / 2) * dpr) - Math.round((x + gap / 2) * dpr)) / dpr,
            2,
          );
      }
      ctx.globalAlpha = 1;
      if (Math.abs(goal - state.power) > 0.01) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      draw();
    });
    observer.observe(el);
    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [values, current, strength, height, accent, count, light]);
  if (!count)
    return (
      <div data-m="pane" data-mech="lens-bars" data-theme={theme}
        className={
          'box-border w-full max-w-[576px] p-[clamp(14px,3vw,20px)] rounded-[16px] bg-[#191919] text-white text-base tabular-nums text-left border border-[#333] ' +
          className
        }
        style={{ ...(surface), ['--m-accent-prop' as string]: accent }}
      >
        No daily values
      <style>{mech}</style></div>
    );
  function point(x: number) {
    const rect = canvas.current!.getBoundingClientRect();
    set(Math.max(0, Math.min(count - 1, Math.floor(((x - rect.left) * count) / rect.width))));
  }
  const value = current ?? count - 1;
  return (
    <div data-m="pane" data-mech="lens-bars" data-theme={theme} id={id}
      className={
        'box-border w-full max-w-[576px] p-[clamp(14px,3vw,20px)] rounded-[16px] bg-[#191919] text-white text-base tabular-nums text-left border border-[#333] ' +
        className
      }
      style={surface}
    >
      <style>{mech}</style>
      <div style={{ fontSize: 13, color: muted }}>{title}</div>
      <div className="text-[28px] tracking-[-.055em] font-semibold m-0"><MechDrum text={String(format.format(total))} /></div>
      <div style={{ fontSize: 13, color: muted }}>Last {count} days</div>
      <div style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
        {current !== null && (
          <span>
            {day(value)} · <b>{format.format(data[value] ?? 0)}</b>
          </span>
        )}
      </div>
      <canvas
        ref={canvas}
        className="block w-full touch-pan-y cursor-crosshair"
        style={{ height }}
        role="slider"
        tabIndex={0}
        aria-label={title}
        aria-valuemin={1}
        aria-valuemax={count}
        aria-valuenow={value + 1}
        aria-valuetext={day(value) + ', ' + format.format(data[value] ?? 0)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          point(e.clientX);
        }}
        onPointerMove={(e) => point(e.clientX)}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') set(null);
        }}
        onPointerCancel={() => set(null)}
        onBlur={() => set(null)}
        onFocus={() => set((v) => v ?? count - 1)}
        onKeyDown={(e) => {
          const moves: Record<string, number> = {
            ArrowLeft: value - 1,
            ArrowRight: value + 1,
            ArrowUp: value + 1,
            ArrowDown: value - 1,
            Home: 0,
            End: count - 1,
            PageUp: value + 7,
            PageDown: value - 7,
          };
          const next = moves[e.key];
          if (next !== undefined) {
            e.preventDefault();
            set(Math.min(count - 1, Math.max(0, next)));
          } else if (e.key === 'Escape') set(null);
        }}
      />
      <div className="flex justify-around text-[clamp(9px,2vw,11px)] text-[#b9b9b9] mt-2" style={{ color: muted }}>
        {count >= 330 && count <= 366 && Number.isFinite(Date.parse(startDate)) ? (
          Array.from({ length: 12 }, (_, i) => (
            <span key={i}>{day(Math.floor(((i + 0.5) * count) / 12)).slice(0, 3)}</span>
          ))
        ) : (
          <>
            <span>{day(0)}</span>
            <span>{day(count - 1)}</span>
          </>
        )}
      </div>
      <div
        className="flex justify-between flex-wrap gap-3 border-t border-white/15 pt-4 mt-[22px] text-[13px] text-[#b9b9b9]"
        style={{ color: muted, borderColor: light ? '#e1e4ea' : undefined }}
      >
        <div>
          Daily average
          <strong style={{ display: 'block', color: light ? '#1d2229' : '#dedede', fontSize: 18, fontWeight: 550 }}>
            {format.format(Math.round(total / count))}
          </strong>
        </div>
        <button
          type="button"
          className="p-0 bg-transparent border-0 cursor-pointer text-inherit text-left"
          onPointerEnter={() => set(best)}
          onPointerLeave={() => set(null)}
          onFocus={() => set(best)}
          onBlur={() => set(null)}
          onClick={() => {
            canvas.current?.focus();
            set(best);
          }}
        >
          Best day · {day(best).split(',')[0]}
          <strong style={{ display: 'block', color: light ? '#1d2229' : '#dedede', fontSize: 18, fontWeight: 550 }}>
            {format.format(data[best] ?? 0)}
          </strong>
        </button>
        <div title="Compared with the preceding 30 days">
          Last 30 days
          <strong style={{ display: 'block', color: light ? '#1d2229' : '#dedede', fontSize: 18, fontWeight: 550 }}>
            {format.format(sum(data.slice(-30)))}{' '}
            {change !== null && (
              <small
                style={{
                  color: change >= 0 ? (light ? '#067451' : '#40d9a4') : light ? '#ad312a' : '#ff918e',
                  fontSize: 13,
                }}
              >
                {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
              </small>
            )}
          </strong>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};