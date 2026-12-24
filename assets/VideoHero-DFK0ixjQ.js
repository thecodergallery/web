var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './VideoHero.css';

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

export interface HeroStat {
  value: string;
  label: string;
}

/**
 * VideoHero — a full-height hero over a muted, looping background video.
 * The headline rises in word by word, a row of facts sits along the bottom,
 * and a round button pauses the film while a ring around it shows how far
 * it has played. "Watch the film" opens the video with sound in a player
 * over the hero. With no video yet, it plays a soft moving light so the
 * hero never looks empty. Respects reduced motion. Dark or light theme.
 * Zero dependencies.
 */
export interface VideoHeroProps {
  /** Small label above the headline. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** The background video (mp4 or webm), muted and looping. Empty plays the moving light. */
  images?: (string | { src: string; focus?: string; alt?: string })[];
  slideshow?: boolean;
  interval?: number;
  showControls?: boolean;
  /** Load the background image first (use it when the hero is the first thing on the page). */
  priority?: boolean;
  highlightWords?: string[];
  src?: string;
  /** A still shown before the video loads. */
  poster?: string;
  /** Video for the full player, with sound. Uses src when empty. */
  filmSrc?: string;
  /** Button that opens the full player. Shown only when there is a video. */
  filmLabel?: string;
  /** Facts along the bottom: { value, label }. Empty hides the row. */
  stats?: HeroStat[];
  /** Minimum height of the section. */
  height?: string;
  /** Colour theme. Light puts dark words over a pale wash. */
  theme?: 'dark' | 'light';
  /** Accent colour for the button, the ring and the light. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function VideoHero({
  eyebrow = 'Builders since 1998',
  title = 'We build the places you live in.',
  text = 'Homes, extensions and full renovations, built by our own crews and finished on the day we promised.',
  primaryLabel = 'Get a free quote',
  primaryHref = '#',
  secondaryLabel = 'See our projects',
  secondaryHref = '#',
  images = [],
  slideshow = false,
  interval = 5000,
  showControls = true,
  priority = false,
  highlightWords = [],
  src = '',
  poster = '',
  filmSrc = '',
  filmLabel = 'Watch the film',
  stats = [
    { value: '640+', label: 'Homes finished' },
    { value: '27 yrs', label: 'On site' },
    { value: '4.9/5', label: 'From 380 reviews' },
  ],
  height = '100svh',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDialogElement>(null);
  const [paused, setPaused] = useState(false);
  const [film, setFilm] = useState(false);
  const [slide, setSlide] = useState(0);
  const count = images.length;
  const image = images[slide % (count || 1)]!;
  useEffect(() => {
    if (count < 2 || !slideshow || paused || film) return;
    const timer = setInterval(() => setSlide(i => (i + 1) % count), Math.max(1, interval));
    return () => clearInterval(timer);
  }, [count, slideshow, interval, paused, film]);

  const words = title.split(' ');
  const full = filmSrc || src;

  // start paused for people who prefer less motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause();
      const frame = requestAnimationFrame(() => setPaused(true));
      return () => cancelAnimationFrame(frame);
    }
    return undefined;
  }, []);

  // the ring around the pause button follows the video
  useEffect(() => {
    const v = videoRef.current;
    const ring = ringRef.current;
    if (!v || !ring) return;
    const tick = () => {
      const p = v.duration ? v.currentTime / v.duration : 0;
      ring.style.strokeDashoffset = String(1 - p);
    };
    v.addEventListener('timeupdate', tick);
    return () => v.removeEventListener('timeupdate', tick);
  }, [src, count, showControls]);

  // the player closes with Escape and stops the background while it is open
  useEffect(() => {
    if (!film) return;
    const v = videoRef.current;
    v?.pause();
    const opener = document.activeElement;
    const page = document.documentElement;
    const before = page.style.overflow;
    const player = playerRef.current;
    if (player && !player.open) player.showModal();
    page.style.overflow = 'hidden';
    filmRef.current?.focus();
    return () => {
      page.style.overflow = before;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      if (v && !paused) v.play().catch(() => {});
    };
  }, [film, paused]);

  const toggle = () => {
    const v = videoRef.current;
    if (v) {
      if (paused) v.play().catch(() => {});
      else v.pause();
    }
    setPaused(!paused);
  };

  const hasToggle = showControls && ((!count && (!!src || decoration !== 'none')) || (count > 1 && slideshow));
  return (
    <section id={id} data-mech="video-hero"
      className={\`video-hero \${className}\`}
      data-theme={theme}
      data-paused={paused || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--vh-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}
    >
      <div className="video-hero__media">
        {count ? (
          <img className="video-hero__video" fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : undefined} decoding="async" src={typeof image === 'string' ? image : image.src}
            style={{ objectPosition: typeof image === 'string' ? undefined : image.focus }} alt={typeof image === 'string' ? '' : (image.alt ?? '')} />
        ) : src ? (
          <video ref={videoRef} aria-hidden="true" tabIndex={-1} className="video-hero__video" src={src} poster={poster || undefined} autoPlay muted loop playsInline />
        ) : (
          <div className="video-hero__scene" aria-hidden="true" style={{display: 'var(--cg-decoration, block)'}}>
            <span className="video-hero__blob" />
            <span className="video-hero__blob" />
            <span className="video-hero__blob" />
            <span className="video-hero__sweep" />
          </div>
        )}
        <span className="video-hero__grain" />
        <span className="video-hero__shade" />
      </div>

      <div className="video-hero__inner">
        <div className="video-hero__copy">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="video-hero__eyebrow">{eyebrow}</span>}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="video-hero__title" aria-label={title}>
            {words.map((w, i) => (
              <span key={i} className="video-hero__word" aria-hidden="true" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', '--vh-i': i, color: highlightWords.includes(w) ? 'var(--vh-accent)' : undefined } as CSSProperties}>
                {w}
              </span>
            ))}
          </h1>
          {text && <p className="video-hero__text">{text}</p>}
          <div className="video-hero__actions">
            {primaryLabel && (
              <a data-m="main" className="video-hero__primary" href={primaryHref}>
                {primaryLabel}
                <span aria-hidden="true">→</span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="video-hero__secondary" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
            {showControls && full && filmLabel && (
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="video-hero__film" onClick={() => setFilm(true)}>
                <span className="video-hero__film-icon" aria-hidden="true">
                  <svg className="video-hero__play" viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                {filmLabel}
              </button>
            )}
          </div>
        </div>

        {/* Without facts or a pause button there is nothing for the line to divide. */}
        {(stats.length > 0 || hasToggle) && (
        <div className="video-hero__bar">
          {stats.length > 0 && (
            <dl className="video-hero__stats">
              {stats.map((s, i) => (
                <div key={s.label} className="video-hero__stat" style={{ '--vh-i': i } as CSSProperties}>
                  <dt className="video-hero__stat-label">{s.label}</dt>
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="video-hero__stat-value"><MechDrum text={String(s.value)} /></dd>
                </div>
              ))}
            </dl>
          )}
          {hasToggle && (
          <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="video-hero__toggle" onClick={toggle} aria-label={paused ? 'Play background' : 'Pause background'}>
            <svg className="video-hero__ring" viewBox="0 0 48 48" aria-hidden="true">
              <circle className="video-hero__ring-track" cx="24" cy="24" r="22" pathLength={1} />
              <circle ref={ringRef} className="video-hero__ring-fill" data-scene={!!count || !src || undefined} cx="24" cy="24" r="22" pathLength={1} />
            </svg>
            <svg className="video-hero__toggle-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={paused ? 'M8 5.5v13l11-6.5z' : 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z'} />
            </svg>
          </button>
          )}
        </div>
        )}
      </div>

      {film && full && (
        <dialog ref={playerRef} className="video-hero__player" aria-label={filmLabel} onClose={() => setFilm(false)} onClick={() => setFilm(false)}>
          <video ref={filmRef} className="video-hero__player-video" src={full} poster={poster || undefined} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
          <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} type="button" className="video-hero__close" onClick={() => setFilm(false)} aria-label="Close the film">
            <svg className="video-hero__close-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12 M18 6L6 18" />
            </svg>
          </button>
        </dialog>
      )}
    </section>
  );
}
`;export{e as default};