var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-video-hero]{--vh-bg:var(--cg-bg, #0e0e0c);--vh-fg:var(--cg-fg, #f2eee6);--vh-muted:var(--cg-muted, rgba(242,238,230,0.7));--vh-line:var(--cg-border, rgba(242,238,230,0.22));--vh-shade:var(--cg-hero-shade, linear-gradient(180deg,rgba(14,14,12,0.35) 0%,rgba(14,14,12,0.1) 35%,rgba(14,14,12,0.82) 100%));--vh-ink:var(--cg-ink, #121210)}\r
[data-video-hero][data-theme='light']{--vh-bg:var(--cg-bg, #e9e4d8);--vh-fg:var(--cg-fg, #121210);--vh-muted:var(--cg-muted, rgba(18,18,16,0.7));--vh-line:var(--cg-border, rgba(18,18,16,0.2));--vh-shade:var(--cg-hero-shade, linear-gradient(180deg,rgba(244,241,234,0.3) 0%,rgba(244,241,234,0.15) 35%,rgba(244,241,234,0.92) 100%))}\r
[data-vh-blob]:nth-child(1){top:5%;left:-5%;background:var(--vh-accent);opacity:0.55}\r
[data-vh-blob]:nth-child(2){top:30%;right:-10%;background:#4d6a73;animation-duration:23s;animation-delay:-6s}\r
[data-vh-blob]:nth-child(3){bottom:-20%;left:25%;background:#6b5a45;animation-duration:27s;animation-delay:-12s}\r
[data-video-hero][data-theme='light'] [data-vh-blob]:nth-child(2){background:#a9c0c4}\r
[data-video-hero][data-theme='light'] [data-vh-blob]:nth-child(3){background:#d8c4a6}\r
@keyframes vh-drift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(12%,-8%) scale(1.15)}100%{transform:translate(-8%,10%) scale(0.92)}}\r
@keyframes vh-sweep{0%, 20%{left:-40%}80%, 100%{left:120%}}\r
[data-video-hero][data-paused] [data-vh-blob],[data-video-hero][data-paused] [data-vh-sweep],[data-video-hero][data-paused] [data-vh-ring-fill]{animation-play-state:paused}\r
[data-vh-grain]{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}\r
[data-vh-eyebrow]::before{content:'';width:26px;height:1px;background:var(--vh-accent)}\r
[data-vh-word]{animation:vh-rise 1s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(0.2s + var(--vh-i) * 70ms)}\r
@keyframes vh-rise{from{opacity:0;filter:blur(8px);transform:translateY(0.45em)}to{opacity:1;filter:none;transform:none}}\r
@keyframes vh-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\r
[data-vh-primary]:hover{transform:translateY(-2px)}\r
[data-vh-secondary]:hover{border-color:var(--vh-fg)}\r
[data-vh-film]{font:inherit;font-size:15px;font-weight:500}\r
[data-vh-film]:hover [data-vh-film-icon]{border-color:var(--vh-accent);background:var(--vh-accent);color:var(--vh-ink)}\r
[data-vh-stat]{animation:vh-fade 0.8s both;animation-delay:calc(0.9s + var(--vh-i) * 100ms)}\r
[data-vh-toggle]:focus-visible{outline:2px solid var(--cg-focus,var(--vh-fg));outline-offset:3px}\r
[data-vh-ring-fill][data-scene]{animation:vh-ring 11s linear infinite}\r
@keyframes vh-ring{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\r
@container (max-width:520px){[data-vh-stat]:nth-child(n + 3){display:none}}\r
@media (prefers-reduced-motion:reduce){[data-vh-blob],[data-vh-sweep],[data-vh-ring-fill][data-scene],[data-vh-word],[data-vh-eyebrow],[data-vh-text],[data-vh-actions],[data-vh-stat]{animation:none}}\r
@media (max-width:760px){[data-video-hero][data-theme='light']{--vh-shade:var(--cg-hero-shade, linear-gradient(180deg,color-mix(in srgb,var(--vh-bg) 55%,transparent) 0%,color-mix(in srgb,var(--vh-bg) 78%,transparent) 45%,color-mix(in srgb,var(--vh-bg) 94%,transparent) 100%))}}\`;\r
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
 * Tailwind CSS (v3 or v4). Zero dependencies.\r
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
      data-video-hero=""\r
      className={\`relative flex [container-type:inline-size] bg-[var(--vh-bg)] text-[color:var(--vh-fg)] overflow-hidden [isolation:isolate] \${className}\`}\r
      data-theme={theme}\r
      data-paused={paused || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--vh-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="absolute inset-0 z-[-1]" aria-hidden="true">\r
        {count ? (\r
          <img className="absolute inset-0 w-full h-full object-cover" fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : undefined} decoding="async" src={typeof image === 'string' ? image : image.src}\r
            style={{ objectPosition: typeof image === 'string' ? undefined : image.focus }} alt="" />\r
        ) : src ? (\r
          <video\r
            ref={videoRef}\r
            className="absolute inset-0 w-full h-full object-cover"\r
            src={src}\r
            poster={poster || undefined}\r
            autoPlay\r
            muted\r
            loop\r
            playsInline\r
          />\r
        ) : (\r
          <div className="absolute [inset:-10%] [filter:blur(60px)_saturate(1.1)]" style={{display: 'var(--cg-decoration, block)'}}>\r
            <span data-vh-blob="" className="absolute w-[60%] aspect-[1] rounded-full opacity-[0.75] [animation:vh-drift_18s_ease-in-out_infinite_alternate]" />\r
            <span data-vh-blob="" className="absolute w-[60%] aspect-[1] rounded-full opacity-[0.75] [animation:vh-drift_18s_ease-in-out_infinite_alternate]" />\r
            <span data-vh-blob="" className="absolute w-[60%] aspect-[1] rounded-full opacity-[0.75] [animation:vh-drift_18s_ease-in-out_infinite_alternate]" />\r
            <span\r
              data-vh-sweep=""\r
              className="absolute top-[-20%] bottom-[-20%] left-[-40%] w-[40%] [background:var(--cg-decoration, linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent))] [transform:skewX(-18deg)] [animation:vh-sweep_11s_ease-in-out_infinite]"\r
            />\r
          </div>\r
        )}\r
        <span data-vh-grain="" className="absolute inset-0 opacity-[0.16] [mix-blend-mode:overlay] pointer-events-none" />\r
        <span className="absolute inset-0 [background:var(--vh-shade)]" />\r
      </div>\r
\r
      <div className="relative flex flex-col justify-end gap-[clamp(36px,6cqi,72px)] w-full max-w-[1320px] mx-auto p-[clamp(110px,14cqi,160px)_clamp(20px,5cqi,56px)_clamp(24px,4cqi,44px)]">\r
        <div className="flex flex-col items-start gap-[20px] max-w-[var(--cg-hero-copy-width,980px)]">\r
          {eyebrow && (\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-vh-eyebrow=""\r
              className="inline-flex items-center gap-[10px] font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--vh-muted)] [animation:vh-fade_0.8s_0.1s_both]"\r
            >\r
              {eyebrow}\r
            </span>\r
          )}\r
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:var(--cg-hero-title-size,clamp(2.5rem,10cqi,6.75rem))] [font-weight:var(--cg-hero-title-weight,600)] leading-[0.98] tracking-[-0.045em] [text-wrap:balance]" aria-label={title}>\r
            {words.map((w, i) => (\r
              <span key={i} data-vh-word="" className="inline-block mr-[0.22em]" aria-hidden="true" style={{ '--vh-i': i, color: highlightWords.includes(w) ? 'var(--vh-accent)' : undefined } as CSSProperties}>\r
                {w}\r
              </span>\r
            ))}\r
          </h1>\r
          {text && (\r
            <p\r
              data-vh-text=""\r
              className="max-w-[34em] m-0 text-[color:var(--vh-muted)] [font-size:clamp(1rem,1.8cqi,1.2rem)] leading-[1.55] [animation:vh-fade_0.8s_0.6s_both]"\r
            >\r
              {text}\r
            </p>\r
          )}\r
          <div data-vh-actions="" className="flex flex-wrap items-center gap-[12px] mt-[6px] [animation:vh-fade_0.8s_0.75s_both]">\r
            {primaryLabel && (\r
              <a\r
                data-vh-primary=""\r
                className="inline-flex items-center gap-[10px] h-[52px] p-[0_24px] rounded-full bg-[var(--vh-accent)] text-[color:var(--vh-ink)] [font-size:15px] font-semibold no-underline whitespace-nowrap [transition:transform_0.3s_cubic-bezier(0.3,1.6,0.5,1)]"\r
                href={primaryHref}\r
              >\r
                {primaryLabel}\r
                <span aria-hidden="true">→</span>\r
              </a>\r
            )}\r
            {secondaryLabel && (\r
              <a\r
                data-vh-secondary=""\r
                className="inline-flex items-center h-[52px] p-[0_22px] [border:1px_solid_var(--vh-line)] rounded-full text-inherit [font-size:15px] font-medium no-underline whitespace-nowrap [backdrop-filter:blur(10px)] [transition:border-color_0.25s]"\r
                href={secondaryHref}\r
              >\r
                {secondaryLabel}\r
              </a>\r
            )}\r
            {showControls && full && filmLabel && (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-vh-film=""\r
                className="inline-flex items-center gap-[12px] h-[52px] p-[0_8px] border-0 bg-transparent text-inherit cursor-pointer"\r
                onClick={() => setFilm(true)}\r
              >\r
                <span\r
                  data-vh-film-icon=""\r
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--vh-line)] rounded-full [transition:background-color_0.25s,border-color_0.25s,color_0.25s]"\r
                  aria-hidden="true"\r
                >\r
                  <svg className="w-[16px] h-[16px] [fill:currentColor]" viewBox="0 0 24 24">\r
                    <path d="M8 5.5v13l11-6.5z" />\r
                  </svg>\r
                </span>\r
                {filmLabel}\r
              </button>\r
            )}\r
          </div>\r
        </div>\r
\r
        <div className="flex items-end justify-between gap-[20px] pt-[22px] [border-top:1px_solid_var(--vh-line)]">\r
          {stats.length > 0 && (\r
            <dl className="flex flex-wrap gap-[18px_clamp(24px,5cqi,64px)] m-0">\r
              {stats.map((s, i) => (\r
                <div key={s.label} data-vh-stat="" className="flex flex-col-reverse gap-[4px]" style={{ '--vh-i': i } as CSSProperties}>\r
                  <dt className="text-[color:var(--vh-muted)] [font-size:13px]">{s.label}</dt>\r
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(1.35rem,3cqi,2rem)] font-semibold tracking-[-0.03em] tabular-nums">{s.value}</dd>\r
                </div>\r
              ))}\r
            </dl>\r
          )}\r
          {showControls && ((!count && (src || decoration !== 'none')) || (count > 1 && slideshow)) && (\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            data-vh-toggle=""\r
            className="relative grid place-items-center flex-none w-[48px] h-[48px] p-0 border-0 rounded-full bg-transparent text-inherit cursor-pointer"\r
            onClick={toggle}\r
            aria-label={paused ? 'Play background' : 'Pause background'}\r
          >\r
            <svg className="absolute inset-0 w-full h-full [transform:rotate(-90deg)]" viewBox="0 0 48 48" aria-hidden="true">\r
              <circle className="fill-none [stroke:var(--vh-line)] [stroke-width:2]" cx="24" cy="24" r="22" pathLength={1} />\r
              <circle\r
                ref={ringRef}\r
                data-vh-ring-fill=""\r
                className="fill-none [stroke:var(--vh-accent)] [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:1] [stroke-dashoffset:1] [transition:stroke-dashoffset_0.25s_linear]"\r
                data-scene={!!count || !src || undefined}\r
                cx="24"\r
                cy="24"\r
                r="22"\r
                pathLength={1}\r
              />\r
            </svg>\r
            <svg className="w-[16px] h-[16px] [fill:currentColor]" viewBox="0 0 24 24" aria-hidden="true">\r
              <path d={paused ? 'M8 5.5v13l11-6.5z' : 'M7 5h3.5v14H7z M13.5 5H17v14h-3.5z'} />\r
            </svg>\r
          </button>\r
          )}\r
        </div>\r
      </div>\r
\r
      {film && full && (\r
        <div\r
          className="absolute inset-0 z-[5] grid place-items-center p-[clamp(16px,5cqi,64px)] [background:rgba(8,8,7,0.86)] [backdrop-filter:blur(14px)] [animation:vh-fade_0.35s_both]"\r
          role="dialog"\r
          aria-modal="true"\r
          aria-label={filmLabel}\r
          onClick={() => setFilm(false)}\r
        >\r
          <video\r
            ref={filmRef}\r
            className="w-full max-w-[1100px] [max-height:100%] rounded-[18px] bg-[#000] [outline:2px_solid_transparent]"\r
            src={full}\r
            poster={poster || undefined}\r
            controls\r
            autoPlay\r
            playsInline\r
            onClick={(e) => e.stopPropagation()}\r
          />\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            className="absolute top-[18px] right-[18px] grid place-items-center w-[44px] h-[44px] [border:1px_solid_rgba(242,238,230,0.25)] rounded-full [background:rgba(14,14,12,0.6)] text-[var(--cg-paper,#f2eee6)] cursor-pointer"\r
            onClick={() => setFilm(false)}\r
            aria-label="Close the film"\r
          >\r
            <svg className="w-[18px] h-[18px] fill-none stroke-current [stroke-width:2] [stroke-linecap:round]" viewBox="0 0 24 24" aria-hidden="true">\r
              <path d="M6 6l12 12 M18 6L6 18" />\r
            </svg>\r
          </button>\r
        </div>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};