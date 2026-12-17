var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './VideoHero.css';\r
\r
export interface HeroStat {\r
  value: string;\r
  label: string;\r
}\r
\r
/**\r
 * VideoHero — a full-height hero over a muted, looping background video.\r
 * The headline rises in word by word, a row of facts sits along the bottom,\r
 * and a round button pauses the film while a ring around it shows how far\r
 * it has played. "Watch the film" opens the video with sound in a player\r
 * over the hero. With no video yet, it plays a soft moving light so the\r
 * hero never looks empty. Respects reduced motion. Dark or light theme.\r
 * Zero dependencies.\r
 */\r
export interface VideoHeroProps {\r
  /** Small label above the headline. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Main button text. Empty hides it. */\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button text. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** The background video (mp4 or webm), muted and looping. Empty plays the moving light. */\r
  images?: (string | { src: string; focus?: string })[];\r
  slideshow?: boolean;\r
  interval?: number;\r
  showControls?: boolean;\r
  /** Load the background image first (use it when the hero is the first thing on the page). */\r
  priority?: boolean;\r
  highlightWords?: string[];\r
  src?: string;\r
  /** A still shown before the video loads. */\r
  poster?: string;\r
  /** Video for the full player, with sound. Uses src when empty. */\r
  filmSrc?: string;\r
  /** Button that opens the full player. Shown only when there is a video. */\r
  filmLabel?: string;\r
  /** Facts along the bottom: { value, label }. Empty hides the row. */\r
  stats?: HeroStat[];\r
  /** Minimum height of the section. */\r
  height?: string;\r
  /** Colour theme. Light puts dark words over a pale wash. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the button, the ring and the light. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function VideoHero({\r
  eyebrow = 'Builders since 1998',\r
  title = 'We build the places you live in.',\r
  text = 'Homes, extensions and full renovations, built by our own crews and finished on the day we promised.',\r
  primaryLabel = 'Get a free quote',\r
  primaryHref = '#',\r
  secondaryLabel = 'See our projects',\r
  secondaryHref = '#',\r
  images = [],\r
  slideshow = false,\r
  interval = 5000,\r
  showControls = true,\r
  priority = false,\r
  highlightWords = [],\r
  src = '',\r
  poster = '',\r
  filmSrc = '',\r
  filmLabel = 'Watch the film',\r
  stats = [\r
    { value: '640+', label: 'Homes finished' },\r
    { value: '27 yrs', label: 'On site' },\r
    { value: '4.9/5', label: 'From 380 reviews' },\r
  ],\r
  height = '100svh',\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#E8A13A',\r
  className = '',\r
}: VideoHeroProps) {\r
  const videoRef = useRef<HTMLVideoElement>(null);\r
  const ringRef = useRef<SVGCircleElement>(null);\r
  const filmRef = useRef<HTMLVideoElement>(null);\r
  const [paused, setPaused] = useState(false);\r
  const [film, setFilm] = useState(false);\r
  const [slide, setSlide] = useState(0);\r
  const count = images.length;\r
  const image = images[slide % (count || 1)]!;\r
  useEffect(() => {\r
    if (count < 2 || !slideshow || paused || film) return;\r
    const timer = setInterval(() => setSlide(i => (i + 1) % count), Math.max(1, interval));\r
    return () => clearInterval(timer);\r
  }, [count, slideshow, interval, paused, film]);\r
\r
  const words = title.split(' ');\r
  const full = filmSrc || src;\r
\r
  // start paused for people who prefer less motion\r
  useEffect(() => {\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\r
      videoRef.current?.pause();\r
      const frame = requestAnimationFrame(() => setPaused(true));\r
      return () => cancelAnimationFrame(frame);\r
    }\r
    return undefined;\r
  }, []);\r
\r
  // the ring around the pause button follows the video\r
  useEffect(() => {\r
    const v = videoRef.current;\r
    const ring = ringRef.current;\r
    if (!v || !ring) return;\r
    const tick = () => {\r
      const p = v.duration ? v.currentTime / v.duration : 0;\r
      ring.style.strokeDashoffset = String(1 - p);\r
    };\r
    v.addEventListener('timeupdate', tick);\r
    return () => v.removeEventListener('timeupdate', tick);\r
  }, [src, count, showControls]);\r
\r
  // the player closes with Escape and stops the background while it is open\r
  useEffect(() => {\r
    if (!film) return;\r
    const v = videoRef.current;\r
    v?.pause();\r
    filmRef.current?.focus();\r
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFilm(false);\r
    window.addEventListener('keydown', onKey);\r
    return () => {\r
      window.removeEventListener('keydown', onKey);\r
      if (v && !paused) v.play().catch(() => {});\r
    };\r
  }, [film, paused]);\r
\r
  const toggle = () => {\r
    const v = videoRef.current;\r
    if (v) {\r
      if (paused) v.play().catch(() => {});\r
      else v.pause();\r
    }\r
    setPaused(!paused);\r
  };\r
\r
  return (\r
    <section\r
      className={\`video-hero \${className}\`}\r
      data-theme={theme}\r
      data-paused={paused || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--vh-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}\r
    >\r
      <div className="video-hero__media" aria-hidden="true">\r
        {count ? (\r
          <img className="video-hero__video" fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : undefined} decoding="async" src={typeof image === 'string' ? image : image.src}\r
            style={{ objectPosition: typeof image === 'string' ? undefined : image.focus }} alt="" />\r
        ) : src ? (\r
          <video ref={videoRef} className="video-hero__video" src={src} poster={poster || undefined} autoPlay muted loop playsInline />\r
        ) : (\r
          <div className="video-hero__scene" style={{display: 'var(--cg-decoration, block)'}}>\r
            <span className="video-hero__blob" />\r
            <span className="video-hero__blob" />\r
            <span className="video-hero__blob" />\r
            <span className="video-hero__sweep" />\r
          </div>\r
        )}\r
        <span className="video-hero__grain" />\r
        <span className="video-hero__shade" />\r
      </div>\r
\r
      <div className="video-hero__inner">\r
        <div className="video-hero__copy">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="video-hero__eyebrow">{eyebrow}</span>}\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="video-hero__title" aria-label={title}>\r
            {words.map((w, i) => (\r
              <span key={i} className="video-hero__word" aria-hidden="true" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', '--vh-i': i, color: highlightWords.includes(w) ? 'var(--vh-accent)' : undefined } as CSSProperties}>\r
                {w}\r
              </span>\r
            ))}\r
          </h1>\r
          {text && <p className="video-hero__text">{text}</p>}\r
          <div className="video-hero__actions">\r
            {primaryLabel && (\r
              <a className="video-hero__primary" href={primaryHref}>\r
                {primaryLabel}\r
                <span aria-hidden="true">→</span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a className="video-hero__secondary" href={secondaryHref}>\r
                {secondaryLabel}\r
              </a>\r
            )}\r
            {showControls && full && filmLabel && (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="video-hero__film" onClick={() => setFilm(true)}>\r
                <span className="video-hero__film-icon" aria-hidden="true">\r
                  <svg className="video-hero__play" viewBox="0 0 24 24">\r
                    <path d="M8 5.5v13l11-6.5z" />\r
                  </svg>\r
                </span>\r
                {filmLabel}\r
              </button>\r
            )}\r
          </div>\r
        </div>\r
\r
        <div className="video-hero__bar">\r
          {stats.length > 0 && (\r
            <dl className="video-hero__stats">\r
              {stats.map((s, i) => (\r
                <div key={s.label} className="video-hero__stat" style={{ '--vh-i': i } as CSSProperties}>\r
                  <dt className="video-hero__stat-label">{s.label}</dt>\r
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="video-hero__stat-value">{s.value}</dd>\r
                </div>\r
              ))}\r
            </dl>\r
          )}\r
          {showControls && ((!count && (src || decoration !== 'none')) || (count > 1 && slideshow)) && (\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="video-hero__toggle" onClick={toggle} aria-label={paused ? 'Play background' : 'Pause background'}>\r
            <svg className="video-hero__ring" viewBox="0 0 48 48" aria-hidden="true">\r
              <circle className="video-hero__ring-track" cx="24" cy="24" r="22" pathLength={1} />\r
              <circle ref={ringRef} className="video-hero__ring-fill" data-scene={!!count || !src || undefined} cx="24" cy="24" r="22" pathLength={1} />\r
            </svg>\r
            <svg className="video-hero__toggle-icon" viewBox="0 0 24 24" aria-hidden="true">\r
              <path d={paused ? 'M8 5.5v13l11-6.5z' : 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z'} />\r
            </svg>\r
          </button>\r
          )}\r
        </div>\r
      </div>\r
\r
      {film && full && (\r
        <div className="video-hero__player" role="dialog" aria-modal="true" aria-label={filmLabel} onClick={() => setFilm(false)}>\r
          <video ref={filmRef} className="video-hero__player-video" src={full} poster={poster || undefined} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="video-hero__close" onClick={() => setFilm(false)} aria-label="Close the film">\r
            <svg className="video-hero__close-icon" viewBox="0 0 24 24" aria-hidden="true">\r
              <path d="M6 6l12 12 M18 6L6 18" />\r
            </svg>\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};