var e=`import { useEffect, useRef, useState, type ReactNode } from 'react';\r
export interface CarouselProps {\r
  slides?: (ReactNode | { src: string; alt?: string })[];\r
  autoplay?: boolean;\r
  interval?: number;\r
  label?: string;\r
\r
  theme?: 'light' | 'dark';\r
  accent?: string;\r
  className?: string;\r
}\r
export default function Carousel({\r
  slides = [],\r
  autoplay = false,\r
  interval = 5000,\r
  label = 'Slides',\r
  theme = 'dark',\r
  accent = '#72e6bd',\r
  className = '',\r
}: CarouselProps) {\r
  const [index, setIndex] = useState(0);\r
  const [paused, setPaused] = useState(false);\r
  const [hover, setHover] = useState(false);\r
  const [focus, setFocus] = useState(false);\r
  const start = useRef<[number, number] | null>(null);\r
  const count = slides.length;\r
  const current = count ? index % count : 0;\r
  const playing = autoplay && count > 1 && !paused && !hover && !focus;\r
  useEffect(() => {\r
    if (!playing) return;\r
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), Math.max(1, interval));\r
    return () => clearInterval(timer);\r
  }, [playing, count, interval]);\r
  if (!count) return null;\r
  const move = (delta: number) => setIndex((i) => (i + delta + count) % count);\r
  const slide = slides[current];\r
  const ink = 'var(--cg-accent-text, color-mix(in srgb, currentColor 68%, var(--cg-accent, ' + accent + ')))';\r
  return (\r
    <section\r
      aria-roledescription="carousel"\r
      aria-label={label}\r
      tabIndex={0}\r
      className={'overflow-hidden rounded-2xl w-full max-w-xl touch-pan-y ' + className}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
        background: theme === 'dark' ? 'var(--cg-bg,#11151b)' : 'var(--cg-bg,#f8fafc)',\r
        color: theme === 'dark' ? 'var(--cg-fg,#fff)' : 'var(--cg-fg,#171a21)',\r
      }}\r
      onFocus={() => setFocus(true)}\r
      onBlur={(e) => {\r
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);\r
      }}\r
      onMouseEnter={() => setHover(true)}\r
      onMouseLeave={() => setHover(false)}\r
      onKeyDown={(e) => {\r
        if (e.target !== e.currentTarget && !(e.target as HTMLElement).closest('[data-controls]')) return;\r
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {\r
          e.preventDefault();\r
          move(e.key === 'ArrowLeft' ? -1 : 1);\r
        }\r
      }}\r
      onTouchStart={(e) => {\r
        const t = e.touches[0]!;\r
        start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;\r
      }}\r
      onTouchEnd={(e) => {\r
        if (!start.current) return;\r
        const t = e.changedTouches[0]!,\r
          dx = t.clientX - start.current[0],\r
          dy = t.clientY - start.current[1];\r
        start.current = null;\r
        if (Math.abs(dx) > Math.max(42, Math.abs(dy))) move(dx < 0 ? 1 : -1);\r
      }}\r
    >\r
      <div aria-live={playing ? 'off' : 'polite'} aria-atomic="true">\r
        <div\r
          role="group"\r
          aria-roledescription="slide"\r
          aria-label={current + 1 + ' of ' + count}\r
          key={current}\r
          className="grid place-items-center [&>img]:w-full [&>img]:aspect-video [&>img]:object-cover"\r
        >\r
          {typeof slide === 'string' ? (\r
            <img src={slide} alt="" />\r
          ) : slide && typeof slide === 'object' && 'src' in slide ? (\r
            <img src={slide.src} alt={slide.alt ?? ''} />\r
          ) : (\r
            slide\r
          )}\r
        </div>\r
      </div>\r
      {count > 1 && (\r
        <div\r
          className="flex items-center justify-between p-4 gap-3 [&>button]:p-2 [&>button]:cursor-pointer"\r
          data-controls=""\r
        >\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" onClick={() => move(-1)} aria-label="Previous slide">\r
            ←\r
          </button>\r
          <span style={{ color: ink }}>\r
            {current + 1} / {count}\r
          </span>\r
          {autoplay && (\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" onClick={() => setPaused((v) => !v)}>\r
              {paused ? 'Resume' : 'Pause'}\r
            </button>\r
          )}\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" onClick={() => move(1)} aria-label="Next slide">\r
            →\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};