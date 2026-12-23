var e=`import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';

export type CarouselVariant = 'row' | 'centered' | 'stacked';

export interface CarouselProps {
  slides?: (ReactNode | { src: string; alt?: string })[];
  /** 'row' slides a full-width page at a time. 'centered' keeps one slide large with neighbours peeking either side. 'stacked' is a draggable deck: the top card throws to the back. */
  variant?: CarouselVariant;
  /** Wrap from the last slide to the first. A 'stacked' deck always loops. */
  loop?: boolean;
  /** Drag with the pointer, mouse included. */
  draggable?: boolean;
  showIndicators?: boolean;
  autoplay?: boolean;
  interval?: number;
  label?: string;

  theme?: 'light' | 'dark';
  accent?: string;
  className?: string;
}

interface DragSample {
  x: number;
  t: number;
}

const SPRING = 'transform 460ms cubic-bezier(.17,.89,.32,1.21)';
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export default function Carousel({
  slides = [],
  variant = 'row',
  loop = true,
  draggable = true,
  showIndicators = true,
  autoplay = false,
  interval = 5000,
  label = 'Slides',
  theme = 'dark',
  accent = '#72e6bd',
  className = '',
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [width, setWidth] = useState(0);
  const [dragPx, setDragPx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<DragSample | null>(null);
  const dragSamples = useRef<DragSample[]>([]);
  const count = slides.length;
  const wrap = loop || variant === 'stacked';
  const current = count ? ((index % count) + count) % count : 0;
  const playing = autoplay && count > 1 && !paused && !hover && !focus && !dragging;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((i) => i + 1), Math.max(1, interval));
    return () => clearInterval(timer);
  }, [playing, interval]);

  if (!count) return null;

  const move = (delta: number) => {
    setIndex((i) => {
      const next = i + delta;
      if (wrap) return next;
      return clamp(next, 0, count - 1);
    });
  };
  const goTo = (i: number) => setIndex(i);

  const step = variant === 'centered' ? width * 0.78 + 14 : width;

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggable || count < 2) return;
    (e.target as Element).setPointerCapture(e.pointerId);
    const sample = { x: e.clientX, t: performance.now() };
    dragStart.current = sample;
    dragSamples.current = [sample];
    setDragging(true);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current) return;
    let dx = e.clientX - dragStart.current.x;
    if (!wrap) {
      const overshoot = (current === 0 && dx > 0) || (current === count - 1 && dx < 0);
      if (overshoot) dx *= 0.35;
    }
    setDragPx(dx);
    const samples = dragSamples.current;
    samples.push({ x: e.clientX, t: performance.now() });
    if (samples.length > 6) samples.shift();
  };
  const endDrag = () => {
    if (!dragStart.current) return;
    const samples = dragSamples.current;
    const last = samples[samples.length - 1];
    const first = samples[0];
    let velocity = 0;
    if (last && first && last.t !== first.t) velocity = (last.x - first.x) / (last.t - first.t);
    const dx = dragPx;
    const distanceThreshold = Math.max(40, step * 0.22);
    const shouldAdvance = Math.abs(dx) > distanceThreshold || Math.abs(velocity) > 0.45;
    dragStart.current = null;
    setDragging(false);
    setDragPx(0);
    if (shouldAdvance) move(dx < 0 ? 1 : -1);
  };

  const ink = 'var(--cg-accent-text, color-mix(in srgb, currentColor 68%, var(--cg-accent, ' + accent + ')))';
  const bg = theme === 'dark' ? 'var(--cg-bg,#11151b)' : 'var(--cg-bg,#f8fafc)';
  const fg = theme === 'dark' ? 'var(--cg-fg,#fff)' : 'var(--cg-fg,#171a21)';

  const renderSlide = (s: (typeof slides)[number]) =>
    typeof s === 'string' ? (
      <img src={s} alt="" className="w-full h-full object-cover" draggable={false} />
    ) : s && typeof s === 'object' && 'src' in s ? (
      <img src={s.src} alt={s.alt ?? ''} className="w-full h-full object-cover" draggable={false} />
    ) : (
      s
    );

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className={'relative w-full max-w-xl select-none ' + className}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', color: fg }}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest('input, textarea, [contenteditable]')) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          move(e.key === 'ArrowLeft' ? -1 : 1);
        } else if (e.key === 'Home') {
          e.preventDefault();
          goTo(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          goTo(count - 1);
        }
      }}
    >
      <div
        ref={viewportRef}
        tabIndex={0}
        role="group"
        aria-roledescription="slide"
        aria-label={current + 1 + ' of ' + count}
        aria-live={playing ? 'off' : 'polite'}
        data-variant={variant}
        data-dragging={dragging || undefined}
        className={
          'relative overflow-hidden rounded-2xl touch-pan-y outline-none focus-visible:[box-shadow:inset_0_0_0_2px_var(--cg-accent,#6E8BFF)] ' +
          (variant === 'stacked' ? 'aspect-video' : 'aspect-video')
        }
        style={{ background: bg, cursor: draggable && count > 1 ? (dragging ? 'grabbing' : 'grab') : undefined }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {variant === 'stacked' ? (
          slides.map((s, i) => {
            const rel = (() => {
              let d = (i - current) % count;
              if (d < 0) d += count;
              return d;
            })();
            if (rel > 3 && count > 5) return null;
            const isTop = rel === 0;
            const tx = isTop ? dragPx : 0;
            const rot = isTop ? dragPx * 0.02 : 0;
            const recede = rel * 10;
            const scale = 1 - rel * 0.045;
            return (
              <div
                key={i}
                aria-hidden={!isTop || undefined}
                className="absolute inset-x-0 top-0 bottom-8 origin-bottom grid place-items-center rounded-2xl overflow-hidden [&>img]:w-full [&>img]:h-full"
                style={{
                  transform: \`translate(\${tx}px, \${recede}px) scale(\${scale}) rotate(\${rot}deg)\`,
                  transition: dragging && isTop ? 'none' : SPRING,
                  zIndex: count - rel,
                  boxShadow: rel === 0 ? '0 18px 40px -16px rgb(0 0 0 / 0.45)' : 'none',
                }}
                data-top={isTop || undefined}
              >
                {renderSlide(s)}
              </div>
            );
          })
        ) : variant === 'centered' ? (
          <div
            className="flex h-full items-center"
            style={{
              gap: 14,
              transform: \`translateX(\${(width - width * 0.78) / 2 - current * step + dragPx}px)\`,
              transition: dragging ? 'none' : SPRING,
            }}
          >
            {slides.map((s, i) => (
              <div
                key={i}
                aria-hidden={i !== current || undefined}
                className="flex-none h-full rounded-xl overflow-hidden grid place-items-center [&>img]:w-full [&>img]:h-full"
                data-current={i === current || undefined}
                style={{
                  width: width ? width * 0.78 : '78%',
                  opacity: i === current ? 1 : 0.42,
                  transform: \`scale(\${i === current ? 1 : 0.92})\`,
                  transition: dragging ? 'none' : 'opacity 320ms ease, transform 320ms ease',
                }}
              >
                {renderSlide(s)}
              </div>
            ))}
          </div>
        ) : (
          <div
            className="flex h-full [&>div]:flex-none [&>div]:w-full [&>div]:h-full [&>div]:grid [&>div]:place-items-center"
            style={{
              transform: \`translateX(\${-current * step + dragPx}px)\`,
              transition: dragging ? 'none' : SPRING,
            }}
          >
            {slides.map((s, i) => (
              <div key={i} aria-hidden={i !== current || undefined}>
                {renderSlide(s)}
              </div>
            ))}
          </div>
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between pt-3.5 gap-3" data-controls="">
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="p-2 cursor-pointer rounded-full hover:bg-[color:color-mix(in_oklab,currentColor_10%,transparent)]"
            type="button"
            onClick={() => move(-1)}
            disabled={!wrap && current === 0}
            aria-label="Previous slide"
          >
            ←
          </button>

          {showIndicators ? (
            <div role="tablist" aria-label="Slides" className="flex items-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === current}
                  aria-label={'Go to slide ' + (i + 1)}
                  onClick={() => goTo(i)}
                  className="h-2 rounded-full cursor-pointer [transition:width_.3s_ease,background-color_.3s_ease] motion-reduce:transition-none"
                  style={{
                    width: i === current ? 20 : 8,
                    background: i === current ? ink : 'color-mix(in oklab, currentColor 28%, transparent)',
                  }}
                />
              ))}
            </div>
          ) : (
            <span style={{ color: ink }}>
              {current + 1} / {count}
            </span>
          )}

          {autoplay && (
            <button
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="p-2 cursor-pointer text-[13px]"
              type="button"
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
          )}

          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            className="p-2 cursor-pointer rounded-full hover:bg-[color:color-mix(in_oklab,currentColor_10%,transparent)]"
            type="button"
            onClick={() => move(1)}
            disabled={!wrap && current === count - 1}
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
`;export{e as default};