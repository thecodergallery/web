var e=`import { useRef, useState, useEffect } from 'react';

export interface LensBarsProps {
  values?: number[];
  startDate?: string;
  title?: string;
  accent?: string;
  strength?: number;
  height?: number;
  className?: string;
}
const sample = Array.from({ length: 365 }, (_, i) =>
  Math.round(
    180 +
      1.4 * i +
      85 * Math.sin(i / 12) +
      60 * Math.sin(i / 4) +
      210 * Math.sin(i * 71) ** 2 +
      (i % 53 === 0 ? 260 : 0),
  ),
);
const format = new Intl.NumberFormat('en-US');
const calendar = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export default function LensBars({
  values = sample,
  startDate = '2025-01-01',
  title = 'Daily visitors',
  accent = '#baf675',
  strength = 9,
  height = 210,
  className = '',
}: LensBarsProps) {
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
      ctx.fillStyle = '#ffffff12';
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
      for (let i = 0; i < count; i++) {
        const x = project(i / count),
          end = project((i + 1) / count),
          width = end - x;
        const size = ((data[i] ?? 0) / max) * (h - 6);
        ctx.fillStyle = i === current ? '#ffffff' : accent;
        ctx.globalAlpha =
          current === null ? 0.84 : i === current ? 1 : 0.43 + 0.5 * Math.exp(-Math.abs(i - current) / 8);
        const gap = width > 2 ? Math.min(2, width * 0.22) : 0;
        ctx.fillRect(x + gap / 2, h - size, Math.max(0.2, width - gap), size);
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
  }, [values, current, strength, height, accent, count]);
  if (!count)
    return (
      <div
        className={
          'box-border w-full max-w-[740px] p-[clamp(16px,4vw,32px)] rounded-3xl bg-[#17191c] text-white text-base tabular-nums text-left shadow-xl ' +
          className
        }
      >
        No daily values
      </div>
    );
  function point(x: number) {
    const rect = canvas.current!.getBoundingClientRect();
    set(Math.max(0, Math.min(count - 1, Math.floor(((x - rect.left) * count) / rect.width))));
  }
  const value = current ?? count - 1;
  return (
    <div
      className={
        'box-border w-full max-w-[740px] p-[clamp(16px,4vw,32px)] rounded-3xl bg-[#17191c] text-white text-base tabular-nums text-left shadow-xl ' +
        className
      }
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <strong>{title}</strong>
        <span style={{ fontSize: 12, color: accent }}>{current === null ? count + ' days' : day(current)}</span>
      </div>
      <div className="text-[clamp(32px,6vw,52px)] tracking-[-.055em] font-semibold mt-1 mb-[14px]">
        {format.format(current === null ? total : (data[value] ?? 0))}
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
      <div className="flex justify-between text-[11px] text-[#b4b8c0] mt-2">
        <span>{day(0)}</span>
        <span>{day(count - 1)}</span>
      </div>
      <div className="flex justify-between flex-wrap gap-3 border-t border-white/15 pt-4 mt-[22px] text-[13px] text-[#b4b8c0]">
        <div>
          Daily average
          <strong style={{ display: 'block', color: 'white' }}>{format.format(Math.round(total / count))}</strong>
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
          Best day ↗<strong style={{ display: 'block', color: accent }}>{format.format(data[best] ?? 0)}</strong>
        </button>
        <div title="Compared with the preceding 30 days">
          Last 30 days
          <strong style={{ display: 'block', color: 'white' }}>
            {change === null ? '—' : (change > 0 ? '+' : '') + change + '%'}
          </strong>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};