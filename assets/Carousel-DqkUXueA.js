var e=`import { useEffect, useRef, useState, type ReactNode } from 'react';
export interface CarouselProps {
  slides?: (ReactNode | { src: string; alt?: string })[];
  autoplay?: boolean;
  interval?: number;
  label?: string;

  theme?: 'light' | 'dark';
  accent?: string;
  className?: string;
}
export default function Carousel({
  slides = [],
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
  const start = useRef<[number, number] | null>(null);
  const count = slides.length;
  const current = count ? index % count : 0;
  const playing = autoplay && count > 1 && !paused && !hover && !focus;
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), Math.max(1, interval));
    return () => clearInterval(timer);
  }, [playing, count, interval]);
  if (!count) return null;
  const move = (delta: number) => setIndex((i) => (i + delta + count) % count);
  const slide = slides[current];
  const ink = 'var(--cg-accent-text, color-mix(in srgb, currentColor 68%, var(--cg-accent, ' + accent + ')))';
  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      className={'overflow-hidden rounded-2xl w-full max-w-xl touch-pan-y ' + className}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',
        background: theme === 'dark' ? 'var(--cg-bg,#11151b)' : 'var(--cg-bg,#f8fafc)',
        color: theme === 'dark' ? 'var(--cg-fg,#fff)' : 'var(--cg-fg,#171a21)',
      }}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget && !(e.target as HTMLElement).closest('[data-controls]')) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          move(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
      onTouchStart={(e) => {
        const t = e.touches[0]!;
        start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const t = e.changedTouches[0]!,
          dx = t.clientX - start.current[0],
          dy = t.clientY - start.current[1];
        start.current = null;
        if (Math.abs(dx) > Math.max(42, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      }}
    >
      <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        <div
          role="group"
          aria-roledescription="slide"
          aria-label={current + 1 + ' of ' + count}
          key={current}
          className="grid place-items-center [&>img]:w-full [&>img]:aspect-video [&>img]:object-cover"
        >
          {typeof slide === 'string' ? (
            <img src={slide} alt="" />
          ) : slide && typeof slide === 'object' && 'src' in slide ? (
            <img src={slide.src} alt={slide.alt ?? ''} />
          ) : (
            slide
          )}
        </div>
      </div>
      {count > 1 && (
        <div
          className="flex items-center justify-between p-4 gap-3 [&>button]:p-2 [&>button]:cursor-pointer"
          data-controls=""
        >
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" onClick={() => move(-1)} aria-label="Previous slide">
            ←
          </button>
          <span style={{ color: ink }}>
            {current + 1} / {count}
          </span>
          {autoplay && (
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" onClick={() => setPaused((v) => !v)}>
              {paused ? 'Resume' : 'Pause'}
            </button>
          )}
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" onClick={() => move(1)} aria-label="Next slide">
            →
          </button>
        </div>
      )}
    </section>
  );
}
`;export{e as default};