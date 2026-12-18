var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-video-hero]{--vh-bg:var(--cg-bg, #0e0e0c);--vh-fg:var(--cg-fg, #f2eee6);--vh-muted:var(--cg-muted, rgba(242,238,230,0.7));--vh-line:var(--cg-border, rgba(242,238,230,0.22));--vh-shade:var(--cg-hero-shade, linear-gradient(180deg,rgba(14,14,12,0.35) 0%,rgba(14,14,12,0.1) 35%,rgba(14,14,12,0.82) 100%));--vh-ink:var(--cg-ink, #121210)}
[data-video-hero][data-theme='light']{--vh-bg:var(--cg-bg, #e9e4d8);--vh-fg:var(--cg-fg, #121210);--vh-muted:var(--cg-muted, rgba(18,18,16,0.7));--vh-line:var(--cg-border, rgba(18,18,16,0.2));--vh-shade:var(--cg-hero-shade, linear-gradient(180deg,rgba(244,241,234,0.3) 0%,rgba(244,241,234,0.15) 35%,rgba(244,241,234,0.92) 100%))}
[data-vh-blob]:nth-child(1){top:5%;left:-5%;background:var(--vh-accent);opacity:0.55}
[data-vh-blob]:nth-child(2){top:30%;right:-10%;background:#4d6a73;animation-duration:23s;animation-delay:-6s}
[data-vh-blob]:nth-child(3){bottom:-20%;left:25%;background:#6b5a45;animation-duration:27s;animation-delay:-12s}
[data-video-hero][data-theme='light'] [data-vh-blob]:nth-child(2){background:#a9c0c4}
[data-video-hero][data-theme='light'] [data-vh-blob]:nth-child(3){background:#d8c4a6}
@keyframes vh-drift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(12%,-8%) scale(1.15)}100%{transform:translate(-8%,10%) scale(0.92)}}
@keyframes vh-sweep{0%, 20%{left:-40%}80%, 100%{left:120%}}
[data-video-hero][data-paused] [data-vh-blob],[data-video-hero][data-paused] [data-vh-sweep],[data-video-hero][data-paused] [data-vh-ring-fill]{animation-play-state:paused}
[data-vh-grain]{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
[data-vh-eyebrow]::before{content:'';width:26px;height:1px;background:var(--vh-accent)}
[data-vh-word]{animation:vh-rise 1s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(0.2s + var(--vh-i) * 70ms)}
@keyframes vh-rise{from{opacity:0;filter:blur(8px);transform:translateY(0.45em)}to{opacity:1;filter:none;transform:none}}
@keyframes vh-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
[data-vh-primary]:hover{transform:translateY(-2px)}
[data-vh-secondary]:hover{border-color:var(--vh-fg)}
[data-vh-film]{font:inherit;font-size:15px;font-weight:500}
[data-vh-film]:hover [data-vh-film-icon]{border-color:var(--vh-accent);background:var(--vh-accent);color:var(--vh-ink)}
[data-vh-stat]{animation:vh-fade 0.8s both;animation-delay:calc(0.9s + var(--vh-i) * 100ms)}
[data-vh-toggle]:focus-visible{outline:2px solid var(--cg-focus,var(--vh-fg));outline-offset:3px}
[data-vh-ring-fill][data-scene]{animation:vh-ring 11s linear infinite}
@keyframes vh-ring{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@container (max-width:520px){[data-vh-stat]:nth-child(n + 3){display:none}}
@media (prefers-reduced-motion:reduce){[data-vh-blob],[data-vh-sweep],[data-vh-ring-fill][data-scene],[data-vh-word],[data-vh-eyebrow],[data-vh-text],[data-vh-actions],[data-vh-stat]{animation:none}}
@media (max-width:760px){[data-video-hero][data-theme='light']{--vh-shade:var(--cg-hero-shade, linear-gradient(180deg,color-mix(in srgb,var(--vh-bg) 55%,transparent) 0%,color-mix(in srgb,var(--vh-bg) 78%,transparent) 45%,color-mix(in srgb,var(--vh-bg) 94%,transparent) 100%))}}\`;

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
 * Tailwind CSS (v3 or v4). Zero dependencies.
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
  images?: (string | { src: string; focus?: string })[];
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
  decoration = 'default',
  accent = '#E8A13A',
  className = '',
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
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
    filmRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFilm(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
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

  return (
    <section
      data-video-hero=""
      className={\`relative flex [container-type:inline-size] bg-[var(--vh-bg)] text-[color:var(--vh-fg)] overflow-hidden [isolation:isolate] \${className}\`}
      data-theme={theme}
      data-paused={paused || undefined}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--vh-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="absolute inset-0 z-[-1]" aria-hidden="true">
        {count ? (
          <img className="absolute inset-0 w-full h-full object-cover" fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : undefined} decoding="async" src={typeof image === 'string' ? image : image.src}
            style={{ objectPosition: typeof image === 'string' ? undefined : image.focus }} alt="" />
        ) : src ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src={src}
            poster={poster || undefined}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div className="absolute [inset:-10%] [filter:blur(60px)_saturate(1.1)]" style={{display: 'var(--cg-decoration, block)'}}>
            <span data-vh-blob="" className="absolute w-[60%] aspect-[1] rounded-full opacity-[0.75] [animation:vh-drift_18s_ease-in-out_infinite_alternate]" />
            <span data-vh-blob="" className="absolute w-[60%] aspect-[1] rounded-full opacity-[0.75] [animation:vh-drift_18s_ease-in-out_infinite_alternate]" />
            <span data-vh-blob="" className="absolute w-[60%] aspect-[1] rounded-full opacity-[0.75] [animation:vh-drift_18s_ease-in-out_infinite_alternate]" />
            <span
              data-vh-sweep=""
              className="absolute top-[-20%] bottom-[-20%] left-[-40%] w-[40%] [background:var(--cg-decoration, linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent))] [transform:skewX(-18deg)] [animation:vh-sweep_11s_ease-in-out_infinite]"
            />
          </div>
        )}
        <span data-vh-grain="" className="absolute inset-0 opacity-[0.16] [mix-blend-mode:overlay] pointer-events-none" />
        <span className="absolute inset-0 [background:var(--vh-shade)]" />
      </div>

      <div className="relative flex flex-col justify-end gap-[clamp(36px,6cqi,72px)] w-full max-w-[1320px] mx-auto p-[clamp(110px,14cqi,160px)_clamp(20px,5cqi,56px)_clamp(24px,4cqi,44px)]">
        <div className="flex flex-col items-start gap-[20px] max-w-[var(--cg-hero-copy-width,980px)]">
          {eyebrow && (
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-vh-eyebrow=""
              className="inline-flex items-center gap-[10px] font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--vh-muted)] [animation:vh-fade_0.8s_0.1s_both]"
            >
              {eyebrow}
            </span>
          )}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:var(--cg-hero-title-size,clamp(2.5rem,10cqi,6.75rem))] [font-weight:var(--cg-hero-title-weight,600)] leading-[0.98] tracking-[-0.045em] [text-wrap:balance]" aria-label={title}>
            {words.map((w, i) => (
              <span key={i} data-vh-word="" className="inline-block mr-[0.22em]" aria-hidden="true" style={{ '--vh-i': i, color: highlightWords.includes(w) ? 'var(--vh-accent)' : undefined } as CSSProperties}>
                {w}
              </span>
            ))}
          </h1>
          {text && (
            <p
              data-vh-text=""
              className="max-w-[34em] m-0 text-[color:var(--vh-muted)] [font-size:clamp(1rem,1.8cqi,1.2rem)] leading-[1.55] [animation:vh-fade_0.8s_0.6s_both]"
            >
              {text}
            </p>
          )}
          <div data-vh-actions="" className="flex flex-wrap items-center gap-[12px] mt-[6px] [animation:vh-fade_0.8s_0.75s_both]">
            {primaryLabel && (
              <a
                data-vh-primary=""
                className="inline-flex items-center gap-[10px] h-[52px] p-[0_24px] rounded-full bg-[var(--vh-accent)] text-[color:var(--vh-ink)] [font-size:15px] font-semibold no-underline whitespace-nowrap [transition:transform_0.3s_cubic-bezier(0.3,1.6,0.5,1)]"
                href={primaryHref}
              >
                {primaryLabel}
                <span aria-hidden="true">→</span>
              </a>
            )}
            {secondaryLabel && (
              <a
                data-vh-secondary=""
                className="inline-flex items-center h-[52px] p-[0_22px] [border:1px_solid_var(--vh-line)] rounded-full text-inherit [font-size:15px] font-medium no-underline whitespace-nowrap [backdrop-filter:blur(10px)] [transition:border-color_0.25s]"
                href={secondaryHref}
              >
                {secondaryLabel}
              </a>
            )}
            {showControls && full && filmLabel && (
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                data-vh-film=""
                className="inline-flex items-center gap-[12px] h-[52px] p-[0_8px] border-0 bg-transparent text-inherit cursor-pointer"
                onClick={() => setFilm(true)}
              >
                <span
                  data-vh-film-icon=""
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--vh-line)] rounded-full [transition:background-color_0.25s,border-color_0.25s,color_0.25s]"
                  aria-hidden="true"
                >
                  <svg className="w-[16px] h-[16px] [fill:currentColor]" viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                {filmLabel}
              </button>
            )}
          </div>
        </div>

        <div className="flex items-end justify-between gap-[20px] pt-[22px] [border-top:1px_solid_var(--vh-line)]">
          {stats.length > 0 && (
            <dl className="flex flex-wrap gap-[18px_clamp(24px,5cqi,64px)] m-0">
              {stats.map((s, i) => (
                <div key={s.label} data-vh-stat="" className="flex flex-col-reverse gap-[4px]" style={{ '--vh-i': i } as CSSProperties}>
                  <dt className="text-[color:var(--vh-muted)] [font-size:13px]">{s.label}</dt>
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(1.35rem,3cqi,2rem)] font-semibold tracking-[-0.03em] tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {showControls && ((!count && (src || decoration !== 'none')) || (count > 1 && slideshow)) && (
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            data-vh-toggle=""
            className="relative grid place-items-center flex-none w-[48px] h-[48px] p-0 border-0 rounded-full bg-transparent text-inherit cursor-pointer"
            onClick={toggle}
            aria-label={paused ? 'Play background' : 'Pause background'}
          >
            <svg className="absolute inset-0 w-full h-full [transform:rotate(-90deg)]" viewBox="0 0 48 48" aria-hidden="true">
              <circle className="fill-none [stroke:var(--vh-line)] [stroke-width:2]" cx="24" cy="24" r="22" pathLength={1} />
              <circle
                ref={ringRef}
                data-vh-ring-fill=""
                className="fill-none [stroke:var(--vh-accent)] [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:1] [transition:stroke-dashoffset_0.25s_linear]"
                data-scene={!!count || !src || undefined}
                cx="24"
                cy="24"
                r="22"
                pathLength={1}
              />
            </svg>
            <svg className="w-[16px] h-[16px] [fill:currentColor]" viewBox="0 0 24 24" aria-hidden="true">
              <path d={paused ? 'M8 5.5v13l11-6.5z' : 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z'} />
            </svg>
          </button>
          )}
        </div>
      </div>

      {film && full && (
        <div
          className="absolute inset-0 z-[5] grid place-items-center p-[clamp(16px,5cqi,64px)] [background:rgba(8,8,7,0.86)] [backdrop-filter:blur(14px)] [animation:vh-fade_0.35s_both]"
          role="dialog"
          aria-modal="true"
          aria-label={filmLabel}
          onClick={() => setFilm(false)}
        >
          <video
            ref={filmRef}
            className="w-full max-w-[1100px] [max-height:100%] rounded-[18px] bg-[#000] [outline:2px_solid_transparent]"
            src={full}
            poster={poster || undefined}
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
          />
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="absolute top-[18px] right-[18px] grid place-items-center w-[44px] h-[44px] [border:1px_solid_rgba(242,238,230,0.25)] rounded-full [background:rgba(14,14,12,0.6)] text-[var(--cg-paper,#f2eee6)] cursor-pointer"
            onClick={() => setFilm(false)}
            aria-label="Close the film"
          >
            <svg className="w-[18px] h-[18px] fill-none stroke-current [stroke-width:2] [stroke-linecap:round]" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12 M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
`;export{e as default};