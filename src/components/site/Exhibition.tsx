import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { registry, type RegistryItem } from '@/registry';
import { pad, toned } from '@/components/gallery/ComponentCard';

const SHOW = ['particle-field', 'grid-beams', 'scramble-text', 'aurora'];
const DURATION = 6000;

/** Hero stage: a few live works on rotation, like a slow gallery wall. Pauses on hover and when off screen. */
export function Exhibition() {
  const items = SHOW.map((s) => registry.find((r) => r.slug === s)).filter(Boolean) as RegistryItem[];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const go = useCallback((d: number) => setIdx((i) => (i + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = !paused && visible && !reduce;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [running, idx, go]);

  const item = items[idx];
  const n = registry.findIndex((r) => r.slug === item.slug) + 1;

  return (
    <div ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <Link to={`/components/${item.slug}`} className="work group block" aria-label={`${item.name}: open the component`}>
        <div className="frame">
          <div className="frame-stage h-[320px] sm:h-[420px]">
            <div key={item.slug} className={`exh-slide absolute inset-0 ${item.fullBleed ? '' : 'flex items-center justify-center'}`}>
              {item.preview(toned(item))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">Live · {item.category}</span>
              <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-white/45">
                {pad(idx + 1)} / {pad(items.length)}
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Progress: one hairline per work, the current one fills */}
      <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }} aria-hidden="true">
        {items.map((it, i) => (
          <span key={it.slug} className="exh-track">
            <span
              key={`${it.slug}-${idx}-${running}`}
              className={`exh-fill ${i < idx ? 'is-done' : ''} ${i === idx ? (running ? 'is-run' : 'is-hold') : ''}`}
              style={{ ['--d' as string]: `${DURATION}ms` }}
            />
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <Link to={`/components/${item.slug}`} className="work group flex items-baseline gap-3">
          <span className="meta">No. {pad(n)}</span>
          <span className="work-title text-[17px] font-medium tracking-tight">{item.name}</span>
          <ArrowUpRight size={14} className="muted hidden sm:block" />
        </Link>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(-1)} className="exh-btn" aria-label="Previous component">
            <ArrowLeft size={15} />
          </button>
          <button type="button" onClick={() => go(1)} className="exh-btn" aria-label="Next component">
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
