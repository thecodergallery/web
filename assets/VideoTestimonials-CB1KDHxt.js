var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react';
import './VideoTestimonials.css';

export interface VideoCaptions {
  /** WebVTT file. */
  src: string;
  /** Language of the captions, e.g. 'en'. */
  lang?: string;
  /** Name in the player's captions menu. */
  label?: string;
}

export interface VideoTestimonial {
  name: string;
  /** Job, place or anything that says who they are. */
  role?: string;
  /** The line that stands for the video. Always shown, so the wall works without video. */
  quote: string;
  /** Full words of the video, shown in the player and under a "Read transcript" toggle. */
  transcript?: string;
  /** Poster image. Without one the poster is drawn with CSS. */
  poster?: string;
  /** The video. Without one the poster is a quote card with no play button. */
  src?: string;
  /** Captions track, shown by default and switched with the captions button. */
  captions?: VideoCaptions;
  /** Display only, e.g. '1:24'. */
  duration?: string;
  /** Puts a "Sample" tag on the item. */
  sample?: boolean;
}

/**
 * VideoTestimonials — a wall of portrait film frames. Pick one and the frame
 * lifts off the wall and grows into a player with its transcript beside it,
 * then plays (with sound, because the visitor asked). Captions on by default,
 * one video at a time across every instance on the page, Escape flies it back.
 * Items without a video show as quote cards. Zero dependencies besides React.
 */
export interface VideoTestimonialsProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The testimonials. Defaults to sample items with no video. */
  items?: VideoTestimonial[];
  /** Shown when items is empty. */
  emptyText?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated Has no effect: the section no longer draws a glow or film marks. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample items: invented people, no real video. Replace them with your own. */
const SAMPLE_ITEMS: VideoTestimonial[] = [
  {
    name: 'Ilse Marquardt',
    role: 'Runs a two-chair barber shop',
    quote: 'Saturday bookings stopped slipping through the cracks the week the new site went live.',
    transcript: 'We used to take bookings by phone between cuts, and we lost a few every Saturday. Now people book themselves at night, and the chair is full by Friday. I did not expect a website to change my weekend.',
    duration: '0:48',
    sample: true,
  },
  {
    name: 'Tomasz Aberley',
    role: 'Owner, a corner bakery',
    quote: 'People find the opening hours now instead of ringing us at six in the morning.',
    duration: '0:36',
    sample: true,
  },
  {
    name: 'Noor Calloway',
    role: 'Physiotherapist',
    quote: 'Patients arrive knowing what to bring. That alone saves me ten minutes a visit.',
    transcript: 'The new pages explain the first visit step by step. People turn up with their referral letter and comfortable clothes, so we start on time and nobody feels rushed.',
    duration: '1:05',
    sample: true,
  },
  {
    name: 'Bastian Okoro',
    role: 'Wedding photographer',
    quote: 'The gallery loads fast on a phone, which is where couples look at it.',
    duration: '0:52',
    sample: true,
  },
  {
    name: 'Freya Lindqvist',
    role: 'Language school director',
    quote: 'Enquiries doubled, and they are better enquiries: people already know the level they need.',
    transcript: 'The level test on the site does the first conversation for us. When someone writes in, they already know whether they need the beginner or the evening course.',
    duration: '1:12',
    sample: true,
  },
  {
    name: 'Matteo Reyes-Whitfield',
    role: 'Family-run hardware store',
    quote: 'My father said it looks like us. That was the whole brief.',
    duration: '0:29',
    sample: true,
  },
];

const PLAY_EVENT = 'cg-video-testimonials:play';
const MOTION = '(prefers-reduced-motion: reduce)';
const EASE = 'cubic-bezier(0.2,0.8,0.2,1)';
const reducedNow = () => window.matchMedia(MOTION).matches;
const frameCode = (i: number) => 'VT-' + String(i + 1).padStart(2, '0');
const initials = (name: string) =>
  name
    .trim()
    .split(/\\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => (Array.from(w)[0] ?? '').toUpperCase())
    .join('');

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M6 3.8v12.4L16.2 10z" fill="currentColor" />
    </svg>
  );
}

export default function VideoTestimonials({
  eyebrow = 'Sample video testimonials',
  title = 'Heard it from them, not from us.',
  text = 'Short films from the people we work with. Pick one to watch it with captions, or read what they said right here.',
  items = SAMPLE_ITEMS,
  emptyText = 'No testimonials yet.',
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: VideoTestimonialsProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const nameId = uid + '-name';
  const list = items.filter((it) => it.name.trim() !== '' || it.quote.trim() !== '');
  const playable = list.flatMap((it, i) => (it.src ? [i] : []));

  const [active, setActive] = useState<number | null>(null);
  const [playToken, setPlayToken] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posters = useRef(new Map<number, HTMLButtonElement>());
  const fromRect = useRef<DOMRect | null>(null);
  const shown = useRef<number | null>(null);
  const closing = useRef(false);
  const swapping = useRef(false);
  const anims = useRef<Animation[]>([]);

  const item = active !== null ? list[active] : undefined;

  const stopAnims = () => {
    for (const a of anims.current) a.cancel();
    anims.current = [];
  };
  const run = (el: Element | null, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
    if (!el || typeof el.animate !== 'function') return null;
    const a = el.animate(frames, opts);
    anims.current.push(a);
    return a;
  };
  // Transform that puts the stage exactly over a poster's box.
  const toPoster = (stage: HTMLElement, box: DOMRect | null) => {
    const to = stage.getBoundingClientRect();
    if (!box || box.width === 0 || to.width === 0 || to.height === 0) return null;
    return \`translate(\${box.left - to.left}px, \${box.top - to.top}px) scale(\${box.width / to.width}, \${box.height / to.height})\`;
  };

  // One video at a time: across this component and every other instance on the page.
  useEffect(() => {
    const onOther = (e: Event) => {
      const other: unknown = e instanceof CustomEvent ? e.detail : null;
      const own = videoRef.current;
      if (own && other !== own && !own.paused) own.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, []);

  useEffect(() => () => stopAnims(), []);

  // Open the dialog, then fly the stage from the poster (or cross-fade when switching).
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (active === null || !dialog) return;
    shown.current = active;
    if (!dialog.open) {
      closing.current = false;
      dialog.showModal();
      closeRef.current?.focus();
      stopAnims();
      if (reducedNow()) return;
      const stage = stageRef.current;
      const from = stage ? toPoster(stage, fromRect.current) : null;
      if (stage && from) run(stage, [{ transform: from }, { transform: 'none' }], { duration: 560, easing: EASE });
      run(scrimRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
      run(sheetRef.current, [{ opacity: 0, transform: 'scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: 90, easing: EASE, fill: 'backwards' });
      run(asideRef.current, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 180, easing: EASE, fill: 'backwards' });
    } else if (swapping.current) {
      swapping.current = false;
      stopAnims();
      if (reducedNow()) return;
      run(stageRef.current, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
      run(asideRef.current, [{ opacity: 0, transform: 'translateX(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE });
    }
  }, [active]);

  // If the items change under an open player and its item is gone, close it.
  useEffect(() => {
    if (active !== null && !list[active]?.src) dialogRef.current?.close();
  });

  // Play only after the visitor chose a video (playToken changes on their click or key press).
  useEffect(() => {
    if (playToken === 0) return;
    const video = videoRef.current;
    if (!video) return;
    const p = video.play();
    // Blocked or broken: the native controls stay, and onError shows the message.
    p.catch(() => {});
  }, [playToken]);

  // Captions on or off, kept in step with the native captions menu.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const tracks = video.textTracks;
    for (const t of Array.from(tracks)) if (t.kind === 'captions' || t.kind === 'subtitles') t.mode = captionsOn ? 'showing' : 'hidden';
    const sync = () => {
      const t = Array.from(tracks).find((x) => x.kind === 'captions' || x.kind === 'subtitles');
      if (t && t.mode !== 'disabled') setCaptionsOn(t.mode === 'showing');
    };
    tracks.addEventListener('change', sync);
    return () => tracks.removeEventListener('change', sync);
  }, [active, captionsOn]);

  const open = (i: number) => {
    fromRect.current = posters.current.get(i)?.getBoundingClientRect() ?? null;
    setFailed(false);
    setReady(false);
    setActive(i);
    setPlayToken((t) => t + 1);
  };

  const step = (dir: 1 | -1) => {
    if (active === null || playable.length < 2) return;
    const at = playable.indexOf(active);
    const next = playable[(at + dir + playable.length) % playable.length];
    if (next === undefined) return;
    videoRef.current?.pause();
    swapping.current = true;
    setFailed(false);
    setReady(false);
    setActive(next);
    setPlayToken((t) => t + 1);
  };

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;
    closing.current = true;
    videoRef.current?.pause();
    stopAnims();
    const finish = () => {
      if (dialog.open) dialog.close();
    };
    const stage = stageRef.current;
    if (reducedNow() || !stage) return finish();
    const box = shown.current !== null ? posters.current.get(shown.current)?.getBoundingClientRect() ?? null : null;
    const onScreen = box !== null && box.bottom > 0 && box.top < window.innerHeight;
    const target = onScreen ? toPoster(stage, box) : null;
    const fade: KeyframeAnimationOptions = { duration: 300, easing: 'ease-in', fill: 'forwards' };
    run(asideRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
    run(sheetRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' });
    run(scrimRef.current, [{ opacity: 1 }, { opacity: 0 }], { ...fade, duration: 420 });
    const a = target
      ? run(stage, [{ transform: 'none' }, { transform: target }], { duration: 440, easing: EASE, fill: 'forwards' })
      : run(stage, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.96)' }], fade);
    if (a) a.onfinish = finish;
    else finish();
  };

  // Native close (Escape the browser did not let us animate, or our own close): tidy up, focus the poster.
  const onClose = () => {
    closing.current = false;
    stopAnims();
    videoRef.current?.pause();
    const back = shown.current;
    shown.current = null;
    setActive(null);
    if (back !== null) posters.current.get(back)?.focus();
  };

  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget || e.target === scrimRef.current) requestClose();
  };

  const onPlay = (e: SyntheticEvent<HTMLVideoElement>) => {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));
  };

  const plural = (n: number, one: string, many: string) => n + ' ' + (n === 1 ? one : many);
  const vars = { '--vt-accent-prop': accent, minHeight: height } as CSSProperties;
  const nextName = active !== null && playable.length > 1 ? list[playable[(playable.indexOf(active) + 1) % playable.length] ?? -1]?.name : undefined;
  const prevName = active !== null && playable.length > 1 ? list[playable[(playable.indexOf(active) - 1 + playable.length) % playable.length] ?? -1]?.name : undefined;

  return (
    <section id={id} data-mech="video-testimonials" className={'cg-vt ' + className} data-theme={theme} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : eyebrow || 'Video testimonials'}>
      <div className="cg-vt__inner">
        <header className="cg-vt__head">
          <div className="cg-vt__intro">
            {eyebrow && <p className="cg-vt__eyebrow">{eyebrow}</p>}
            {title && (
              <h2 id={titleId} className="cg-vt__title">
                {title}
              </h2>
            )}
            {text && <p className="cg-vt__text">{text}</p>}
          </div>
          {list.length > 0 && (
            <p className="cg-vt__count">
              <span className="cg-vt__count-n">{plural(list.length, 'story', 'stories')}</span>
              <span className="cg-vt__count-v">{playable.length > 0 ? plural(playable.length, 'film', 'films') + ', all with transcripts' : 'Read as quotes'}</span>
            </p>
          )}
        </header>

        {list.length === 0 ? (
          <p className="cg-vt__empty">{emptyText}</p>
        ) : (
          <ul className="cg-vt__wall" role="list">
            {list.map((it, i) => {
              const tone = String(i % 5);
              const tid = uid + '-t' + i;
              const tags = (
                <>
                  <span data-m="cap" className="cg-vt__code cg-vt__pt" data-t={frameCode(i)} />
                  {it.sample && <span className="cg-vt__tag cg-vt__pt" data-t="Sample" />}
                </>
              );
              return (
                <li key={i} className="cg-vt__item">
                  <article data-m="pane" className="cg-vt__tile" aria-labelledby={tid}>
                    {it.src ? (
                      <button data-m="slab"
                        type="button"
                        ref={(el) => {
                          if (el) posters.current.set(i, el);
                          else posters.current.delete(i);
                        }}
                        className="cg-vt__poster"
                        data-lifted={active === i || undefined}
                        aria-label={'Play' + (it.duration ? ' · ' + it.duration : '') + ', testimonial from ' + it.name}
                        onClick={() => open(i)}
                      >
                        <span className="cg-vt__art" data-tone={tone} aria-hidden="true">
                          {it.poster ? <img className="cg-vt__img" src={it.poster} alt="" loading="lazy" decoding="async" /> : <span className="cg-vt__mono cg-vt__pt" data-t={initials(it.name)} />}
                        </span>
                        <span className="cg-vt__tags" aria-hidden="true">
                          {tags}
                        </span>
                        <span className="cg-vt__play" aria-hidden="true">
                          <span className="cg-vt__disc">
                            <PlayIcon />
                          </span>
                          <span className="cg-vt__play-text">
                            Play{it.duration ? <span className="cg-vt__dur"> · {it.duration}</span> : null}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div data-m="slab" className="cg-vt__poster cg-vt__card" data-tone={tone}>
                        <span className="cg-vt__tags" aria-hidden="true">
                          {tags}
                        </span>
                        <span className="cg-vt__mark" aria-hidden="true">
                          “
                        </span>
                        <blockquote className="cg-vt__card-quote">
                          <p>{it.quote}</p>
                        </blockquote>
                      </div>
                    )}
                    <div className="cg-vt__meta">
                      {it.src && (
                        <blockquote className="cg-vt__quote">
                          <p>“{it.quote}”</p>
                        </blockquote>
                      )}
                      <p id={tid} className="cg-vt__name">
                        {it.name}
                        {it.sample && <span className="cg-vt__sr">, sample</span>}
                      </p>
                      {it.role && <p className="cg-vt__role">{it.role}</p>}
                      {it.transcript && (
                        <details className="cg-vt__details">
                          <summary className="cg-vt__summary">Read transcript</summary>
                          <p data-m="hatch" className="cg-vt__transcript-text">{it.transcript}</p>
                        </details>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <dialog ref={dialogRef} className="cg-vt__dialog" aria-labelledby={nameId} onCancel={(e) => { e.preventDefault(); requestClose(); }} onClose={onClose} onClick={onDialogClick}>
        <div ref={scrimRef} className="cg-vt__scrim" />
        {item && active !== null && (
          <div data-m="drop" className="cg-vt__panel">
            <div ref={sheetRef} className="cg-vt__sheet" aria-hidden="true" />
            <div className="cg-vt__bar">
              <span className="cg-vt__bar-code">
                {frameCode(active)}
                {item.sample && <span className="cg-vt__tag">Sample</span>}
              </span>
              <button data-m="key" ref={closeRef} type="button" className="cg-vt__btn cg-vt__close" onClick={requestClose}>
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
                <span>Close</span>
              </button>
            </div>
            <div ref={stageRef} className="cg-vt__stage" data-ready={ready || undefined}>
              <span className="cg-vt__art" data-tone={String(active % 5)} aria-hidden="true">
                {item.poster ? <img className="cg-vt__img" src={item.poster} alt="" /> : <span className="cg-vt__mono">{initials(item.name)}</span>}
              </span>
              {item.src && !failed && (
                <video
                  key={active}
                  ref={videoRef}
                  className="cg-vt__video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.poster}
                  src={item.src}
                  aria-label={'Testimonial from ' + item.name}
                  onPlay={onPlay}
                  onLoadedData={() => setReady(true)}
                  onError={() => setFailed(true)}
                >
                  {item.captions && <track kind="captions" default src={item.captions.src} srcLang={item.captions.lang ?? 'en'} label={item.captions.label ?? 'Captions'} />}
                </video>
              )}
              {failed && (
                <p className="cg-vt__error" role="status">
                  This video could not be loaded. The transcript has every word.
                </p>
              )}
            </div>
            <div ref={asideRef} className="cg-vt__aside">
              <h3 id={nameId} className="cg-vt__d-name">
                {item.name}
              </h3>
              {item.role && <p className="cg-vt__role">{item.role}</p>}
              <blockquote className="cg-vt__d-quote">
                <p>“{item.quote}”</p>
              </blockquote>
              <div className="cg-vt__tools">
                {item.captions ? (
                  <button data-m="key" type="button" className="cg-vt__btn cg-vt__cc" aria-pressed={captionsOn} disabled={failed} onClick={() => setCaptionsOn((c) => !c)}>
                    <span className="cg-vt__cc-icon" aria-hidden="true">
                      CC
                    </span>
                    <span>Captions {captionsOn ? 'on' : 'off'}</span>
                  </button>
                ) : (
                  <p className="cg-vt__note">No captions file for this film. The transcript below has every word.</p>
                )}
                {playable.length > 1 && (
                  <span className="cg-vt__nav">
                    <button data-m="key" type="button" className="cg-vt__btn" onClick={() => step(-1)}>
                      <span aria-hidden="true">←</span> Previous<span className="cg-vt__sr">: {prevName}</span>
                    </button>
                    <button data-m="key" type="button" className="cg-vt__btn" onClick={() => step(1)}>
                      Next<span className="cg-vt__sr">: {nextName}</span> <span aria-hidden="true">→</span>
                    </button>
                  </span>
                )}
              </div>
              <div className="cg-vt__transcript">
                <p className="cg-vt__label">Transcript</p>
                <p data-m="hatch" className="cg-vt__transcript-text">{item.transcript ?? item.quote}</p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
`;export{e as default};