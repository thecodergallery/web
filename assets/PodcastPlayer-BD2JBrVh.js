var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type SyntheticEvent } from 'react';
import './PodcastPlayer.css';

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

export interface PodcastChapter {
  /** Start time in seconds. */
  start: number;
  title: string;
}

export interface PodcastTranscriptLine {
  /** Start time in seconds. */
  start: number;
  speaker?: string;
  text: string;
}

/**
 * PodcastPlayer — an episode section around a native <audio>: a big
 * waveform drawn from peak data that fills as it plays, skip back 15 / forward
 * 30, playback speed, chapters, and a transcript that lights up line by line
 * and follows along inside its own box. Works without audio: chapters and
 * transcript stay readable and seekable. One player plays at a time across the
 * page. Zero dependencies besides React.
 */
export interface PodcastPlayerProps {
  /** Small label above the show name. */
  eyebrow?: string;
  /** Name of the show. */
  show?: string;
  /** Episode label, e.g. 'Episode 18'. Also printed on the drawn cover. */
  episode?: string;
  /** Episode title (names the section landmark). */
  title?: string;
  /** Hosts and guests line. */
  people?: string;
  /** Short episode description. */
  description?: string;
  /** Display date, e.g. 'March 4, 2026' (plain text, so server and client match). */
  date?: string;
  /** Cover image. Without one the cover is drawn with CSS. */
  cover?: string;
  /** Audio file. Without one the player says so and the rest still works. */
  src?: string;
  /** Length in seconds, used until the audio's own length is known (and when there is no audio). */
  duration?: number;
  /** Waveform peaks, 0–1, any length (downsampled to bars). Defaults to sample peaks. */
  peaks?: number[];
  chapters?: PodcastChapter[];
  transcript?: PodcastTranscriptLine[];
  /** Playback speeds offered. */
  speeds?: number[];
  /** Shown in place of the player controls when there is no src. */
  unavailableText?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated Has no effect: the player no longer draws a glow or cover rings. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Deterministic, speech-like sample peaks (no Math.random), computed once. */
function samplePeaks(n: number, seed: number): number[] {
  let s = seed >>> 0;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const phrase = 0.55 + 0.45 * Math.sin(i / 9.5) * Math.sin(i / 23 + 1.3);
    const pause = i % 37 < 3 ? 0.18 : 1;
    out.push(Math.max(0.04, Math.min(1, (0.25 + 0.75 * rnd()) * Math.abs(phrase) * pause)));
  }
  return out;
}

const SAMPLE_PEAKS = samplePeaks(640, 18);

/** Sample chapters: an invented episode. */
const SAMPLE_CHAPTERS: PodcastChapter[] = [
  { start: 0, title: 'Cold open: the kettle test' },
  { start: 185, title: 'Why mornings decide the day' },
  { start: 640, title: 'Designing a shop for slow browsing' },
  { start: 1210, title: 'What we got wrong the first year' },
  { start: 1795, title: 'Listener question: pricing the small jobs' },
  { start: 2290, title: 'One thing to try this week' },
];

/** Sample transcript: invented people and words. */
const SAMPLE_TRANSCRIPT: PodcastTranscriptLine[] = [
  { start: 0, speaker: 'Mara', text: 'Welcome back to Field Notes on Making. Before we start, I have to tell you about the kettle test.' },
  { start: 42, speaker: 'Oren', text: 'Is this the one where you time how long people stay in the shop while the kettle boils?' },
  { start: 96, speaker: 'Mara', text: 'Exactly that. If they are still looking around when it clicks off, the shop is working.' },
  { start: 185, speaker: 'Mara', text: 'So, mornings. Most of our customers come in before nine, and they are in no hurry at all.' },
  { start: 318, speaker: 'Oren', text: 'Which changes everything about the layout. You are designing for wandering, not for finding.' },
  { start: 470, speaker: 'Mara', text: 'Right. The first shelf is the one with no prices on it, just things to pick up and hold.' },
  { start: 640, speaker: 'Oren', text: 'Let us talk about the website, because it does the same job before anyone walks through the door.' },
  { start: 812, speaker: 'Mara', text: 'The site has one long page, slow photos, and the opening hours in big type at the very top.' },
  { start: 1010, speaker: 'Oren', text: 'And it loads in under a second on the bus, which is where people actually look at it.' },
  { start: 1210, speaker: 'Mara', text: 'What did we get wrong? We opened at ten for a whole year because that is what shops do.' },
  { start: 1460, speaker: 'Oren', text: 'Meanwhile the street was full of people at eight with nowhere to go.' },
  { start: 1795, speaker: 'Mara', text: 'A listener asks how to price the small repair jobs. My answer: never below the time it takes to say yes.' },
  { start: 2040, speaker: 'Oren', text: 'Put a floor on it and say so on the page. People respect a clear number.' },
  { start: 2290, speaker: 'Mara', text: 'One thing to try this week: open thirty minutes earlier and count who comes in.' },
  { start: 2410, speaker: 'Oren', text: 'And tell us what happens. That is it from us, see you next week.' },
];

const PLAY_EVENT = 'cg-podcast-player:play';
const MOTION = '(prefers-reduced-motion: reduce)';
const MAX_BARS = 112;

const clock = (sec: number) => {
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return (h > 0 ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');
};
const spoken = (sec: number) => {
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const parts: string[] = [];
  if (h) parts.push(h + (h === 1 ? ' hour' : ' hours'));
  if (m) parts.push(m + (m === 1 ? ' minute' : ' minutes'));
  if (s || parts.length === 0) parts.push(s + (s === 1 ? ' second' : ' seconds'));
  return parts.join(' ');
};
/** Index of the last item that starts at or before t (items sorted by start), -1 if none. */
const activeIndex = (items: { start: number }[], t: number) => {
  let at = -1;
  for (let i = 0; i < items.length; i++) {
    if ((items[i]?.start ?? Infinity) <= t + 0.001) at = i;
    else break;
  }
  return at;
};
/** Downsample to at most \`max\` bars by taking each bucket's peak, then normalise to 0–1. */
const toBars = (peaks: number[], max: number) => {
  const clean = peaks.map((p) => (Number.isFinite(p) ? Math.max(0, Math.abs(p)) : 0));
  const n = Math.min(clean.length, max);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.floor((i * clean.length) / n);
    const b = Math.max(a + 1, Math.floor(((i + 1) * clean.length) / n));
    let v = 0;
    for (let j = a; j < b; j++) v = Math.max(v, clean[j] ?? 0);
    out.push(v);
  }
  const top = Math.max(...out, 0);
  return top > 0 ? out.map((v) => v / top) : out;
};

const ICON = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export default function PodcastPlayer({
  eyebrow = 'Sample episode',
  show = 'Field Notes on Making',
  episode = 'Episode 18',
  title = 'Designing for slow mornings',
  people = 'Mara Quint and Oren Vale (sample hosts)',
  description = 'Why the first hour of the day shapes a small shop, its website and its prices. An invented episode to show the player: no real audio is attached.',
  date = 'March 4, 2026',
  cover,
  src,
  duration,
  peaks = SAMPLE_PEAKS,
  chapters = SAMPLE_CHAPTERS,
  transcript = SAMPLE_TRANSCRIPT,
  speeds = [0.75, 1, 1.25, 1.5, 1.75, 2],
  unavailableText = 'Audio not available in this sample. Chapters and transcript still work: pick one to move through the episode.',
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: PodcastPlayerProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const seekId = uid + '-seek';
  const speedId = uid + '-speed';
  const noteId = uid + '-note';
  const trId = uid + '-tr';

  const lines = useMemo(() => transcript.filter((l) => l.text.trim() !== '').slice().sort((a, b) => a.start - b.start), [transcript]);
  const chaps = useMemo(() => chapters.filter((c) => c.title.trim() !== '').slice().sort((a, b) => a.start - b.start), [chapters]);
  const bars = useMemo(() => toBars(peaks, MAX_BARS), [peaks]);
  const speedList = speeds.length ? speeds : [1];

  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(speedList.includes(1) ? 1 : speedList[0] ?? 1);
  // Media facts are stored with the src they belong to, so a new src starts clean without an effect.
  const [media, setMedia] = useState<{ src: string; dur: number } | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [follow, setFollow] = useState(true);
  const [rover, setRover] = useState(0);
  const [reduced, setReduced] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const ghostTextRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const engaged = useRef(false);

  const hasSrc = !!src;
  const failed = hasSrc && failedSrc === src;
  const hasAudio = hasSrc && !failed;
  const lastStart = Math.max(lines[lines.length - 1]?.start ?? 0, chaps[chaps.length - 1]?.start ?? 0);
  const fallbackDur = duration && duration > 0 ? duration : lastStart > 0 ? lastStart + 60 : 0;
  const dur = media && media.src === src && media.dur > 0 ? media.dur : fallbackDur;
  const at = Math.min(time, dur || time);
  const lineAt = activeIndex(lines, at);
  const chapAt = activeIndex(chaps, at);
  const roverAt = Math.min(rover, Math.max(0, lines.length - 1));

  const exactTime = () => {
    const a = audioRef.current;
    return a && hasAudio && Number.isFinite(a.currentTime) ? a.currentTime : time;
  };
  const paint = (t: number) => {
    rootRef.current?.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, Math.max(0, t / dur)) : 0));
  };

  // Reduced motion, live.
  useEffect(() => {
    const mq = window.matchMedia(MOTION);
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // One player at a time across every instance on the page.
  useEffect(() => {
    const onOther = (e: Event) => {
      const other: unknown = e instanceof CustomEvent ? e.detail : null;
      const own = audioRef.current;
      if (own && other !== own && !own.paused) own.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, []);

  // Keep the waveform fill in step when time or length change (paused, seeking, no audio).
  useLayoutEffect(() => {
    paint(exactTime());
  });

  // While playing: move the fill every frame through a CSS variable (never setState per frame).
  // Runs only when on screen, the tab is visible and motion is allowed.
  useEffect(() => {
    const root = rootRef.current;
    const audio = audioRef.current;
    if (!playing || reduced || !root || !audio) return undefined;
    let raf = 0;
    let onScreen = true;
    const tick = () => {
      root.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, audio.currentTime / dur) : 0));
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const start = () => {
      if (!raf && onScreen && document.visibilityState === 'visible') raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      if (onScreen) start();
      else stop();
    });
    io.observe(root);
    const onVis = () => (document.visibilityState === 'visible' ? start() : stop());
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [playing, reduced, dur]);

  // Speed applies to the element (and survives a new src).
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
  }, [rate, src]);

  // The transcript follows the current line inside its own box only (never scrolls the page).
  useEffect(() => {
    const box = boxRef.current;
    const li = lineAt >= 0 ? lineRefs.current[lineAt]?.parentElement : null;
    if (!follow || !engaged.current || !box || !li) return;
    const top = Math.max(0, li.offsetTop - box.clientHeight * 0.28);
    if (Math.abs(box.scrollTop - top) < 2) return;
    if (typeof box.scrollTo === 'function') box.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    else box.scrollTop = top;
  }, [lineAt, follow, reduced]);

  // Keyboard entry point of the transcript tracks the current line while focus is elsewhere.
  useEffect(() => {
    if (lineAt < 0) return;
    if (listRef.current?.contains(document.activeElement)) return;
    setRover(lineAt);
  }, [lineAt]);

  // Stop the media when the component goes away.
  useEffect(() => {
    const a = audioRef.current;
    return () => a?.pause();
  }, []);

  const seek = (to: number) => {
    const t = Math.max(0, dur > 0 ? Math.min(dur, to) : to);
    engaged.current = true;
    const a = audioRef.current;
    if (a && hasAudio) {
      try {
        a.currentTime = t;
      } catch {
        // Not seekable yet: the position still moves on screen.
      }
    }
    setTime(t);
    paint(t);
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a || !hasAudio) return;
    engaged.current = true;
    if (a.paused) {
      if (dur > 0 && a.currentTime >= dur - 0.25) a.currentTime = 0;
      a.play().catch(() => {});
    } else a.pause();
  };

  const onTimeUpdate = (e: SyntheticEvent<HTMLAudioElement>) => {
    const t = e.currentTarget.currentTime;
    // The label and the transcript need whole seconds: render at most once a second.
    if (Math.floor(t) !== Math.floor(time)) setTime(t);
    if (reduced || !playing) paint(t);
  };
  const onMeta = (e: SyntheticEvent<HTMLAudioElement>) => {
    const d = e.currentTarget.duration;
    if (src && Number.isFinite(d) && d > 0) setMedia({ src, dur: d });
  };
  const onPlay = (e: SyntheticEvent<HTMLAudioElement>) => {
    setPlaying(true);
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));
  };

  const onSeekKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 };
    let to: number | null = null;
    const step = steps[e.key];
    if (step !== undefined) to = exactTime() + step;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = dur;
    if (to === null) return;
    e.preventDefault();
    seek(to);
  };

  // Hover preview on the waveform (mouse and pen): CSS variable and text through refs, no re-render.
  const onWaveMove = (e: PointerEvent<HTMLDivElement>) => {
    const w = waveRef.current;
    if (!w || e.pointerType === 'touch' || dur <= 0) return;
    const r = w.getBoundingClientRect();
    const f = r.width > 0 ? Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) : 0;
    w.style.setProperty('--pp-h', String(f));
    w.setAttribute('data-hover', '');
    if (ghostTextRef.current) ghostTextRef.current.textContent = clock(f * dur);
  };
  const onWaveLeave = () => {
    waveRef.current?.removeAttribute('data-hover');
  };

  const stopFollowing = () => {
    if (follow) setFollow(false);
  };
  const reveal = (el: HTMLElement | null | undefined) => {
    const box = boxRef.current;
    if (!box || !el) return;
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 8;
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8;
  };
  const onLinesKey = (e: KeyboardEvent<HTMLOListElement>) => {
    const n = lines.length;
    if (!n) return;
    const di = e.target instanceof HTMLElement ? e.target.getAttribute('data-i') : null;
    const cur = di ? Number(di) : roverAt;
    let next = -1;
    if (e.key === 'ArrowDown') next = Math.min(n - 1, cur + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, cur - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    stopFollowing();
    setRover(next);
    const b = lineRefs.current[next];
    b?.focus({ preventScroll: true });
    reveal(b?.parentElement);
  };
  const pickLine = (i: number) => {
    const l = lines[i];
    if (!l) return;
    setRover(i);
    setFollow(true);
    seek(l.start);
  };
  const pickChapter = (c: PodcastChapter) => {
    setFollow(true);
    seek(c.start);
  };

  const vars = { '--pp-accent-prop': accent, minHeight: height } as CSSProperties;
  const nowChapter = chapAt >= 0 ? chaps[chapAt] : undefined;
  const W = Math.max(1, bars.length) * 4;
  const barRects = bars.map((v, i) => {
    const h = +(6 + v * 88).toFixed(2); // rounded, so server and browser agree
    return <rect key={i} x={i * 4 + 0.7} y={+(50 - h / 2).toFixed(2)} width={2.6} height={h} rx={1.3} />;
  });
  const wave = (
    <svg className="cg-pp__svg" viewBox={'0 0 ' + W + ' 100'} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {bars.length ? barRects : <rect x={0} y={49} width={W} height={2} />}
    </svg>
  );

  return (
    <section id={id} data-mech="podcast-player" ref={rootRef} className={'cg-pp ' + className} data-theme={theme} data-playing={playing || undefined} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : show || 'Podcast episode'}>
      <div className="cg-pp__inner">
        <header className="cg-pp__head">
          <div className="cg-pp__cover" aria-hidden={cover ? undefined : true}>
            {cover ? (
              <img className="cg-pp__img" src={cover} alt={show ? 'Cover of ' + show : ''} loading="lazy" decoding="async" />
            ) : (
              <span className="cg-pp__art">
                <span className="cg-pp__art-show">{show}</span>
                <span className="cg-pp__art-ep">{episode}</span>
              </span>
            )}
          </div>
          <div className="cg-pp__intro">
            <p className="cg-pp__kicker">
              {eyebrow && <span data-m="tag" className="cg-pp__eyebrow">{eyebrow}</span>}
              {show && <span className="cg-pp__show">{show}</span>}
            </p>
            {title && (
              <h2 id={titleId} className="cg-pp__title">
                {title}
              </h2>
            )}
            <p className="cg-pp__meta">
              {episode && <span>{episode}</span>}
              {date && <span>{date}</span>}
              {dur > 0 && <span>{clock(dur)}</span>}
            </p>
            {people && <p className="cg-pp__people">{people}</p>}
            {description && <p className="cg-pp__desc">{description}</p>}
          </div>
        </header>

        <div data-m="pane" className="cg-pp__deck">
          {hasSrc && (
            <audio
              ref={audioRef}
              src={src}
              preload="metadata"
              onPlay={onPlay}
              onPause={() => setPlaying(false)}
              onEnded={(e) => {
                setPlaying(false);
                setTime(e.currentTarget.currentTime);
              }}
              onTimeUpdate={onTimeUpdate}
              onSeeked={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={onMeta}
              onDurationChange={onMeta}
              onError={() => {
                setPlaying(false);
                setFailedSrc(src ?? null);
              }}
            />
          )}
          <div className="cg-pp__top">
            <button data-m="key main" data-main="" type="button" className="cg-pp__play" onClick={toggle} disabled={!hasAudio} aria-describedby={hasAudio ? undefined : noteId}>
              {playing ? (
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M8 4.8v14.4L19.2 12z" fill="currentColor" />
                </svg>
              )}
              <span className="cg-pp__sr">{playing ? 'Pause' : 'Play'}</span>
            </button>
            <div className="cg-pp__now">
              <p className="cg-pp__onair">
                <span className="cg-pp__dot" aria-hidden="true" />
                {playing ? 'Playing' : hasAudio ? 'Paused' : failed ? 'Audio failed to load' : 'No audio'}
                {nowChapter && (
                  <span className="cg-pp__chap-now">
                    {' '}
                    · Chapter {chapAt + 1}: {nowChapter.title}
                  </span>
                )}
              </p>
              <p className="cg-pp__clock">
                <span className="cg-pp__cur"><MechDrum text={String(clock(at))} /></span>
                <span className="cg-pp__of"> / {clock(dur)}</span>
              </p>
            </div>
          </div>

          <div ref={waveRef} className="cg-pp__wave" onPointerMove={onWaveMove} onPointerLeave={onWaveLeave}>
            <div className="cg-pp__layer cg-pp__layer--base">{wave}</div>
            <div className="cg-pp__layer cg-pp__layer--played">{wave}</div>
            {dur > 0 &&
              chaps.map((c, i) =>
                c.start > 0 && c.start < dur ? <span key={i} className="cg-pp__tick" style={{ left: (c.start / dur) * 100 + '%' }} aria-hidden="true" /> : null,
              )}
            <span className="cg-pp__head-line" aria-hidden="true" />
            <span className="cg-pp__ghost" aria-hidden="true">
              <span ref={ghostTextRef} className="cg-pp__ghost-time" />
            </span>
            <label htmlFor={seekId} className="cg-pp__sr">
              Position in episode
            </label>
            <input
              id={seekId}
              className="cg-pp__seek"
              type="range"
              min={0}
              max={dur > 0 ? dur : 1}
              step="any"
              value={dur > 0 ? at : 0}
              disabled={dur <= 0}
              aria-valuetext={spoken(at) + ' of ' + spoken(dur)}
              onChange={(e) => seek(Number(e.target.value))}
              onKeyDown={onSeekKey}
            />
          </div>

          <div className="cg-pp__controls">
            <button data-m="key" type="button" className="cg-pp__btn" onClick={() => seek(exactTime() - 15)} disabled={dur <= 0} aria-label="Back 15 seconds">
              <svg {...ICON}>
                <path d="M4 12a8 8 0 1 0 2.6-5.9" />
                <path d="M4 3.5V8h4.5" />
              </svg>
              <span aria-hidden="true">15</span>
            </button>
            <button data-m="key" type="button" className="cg-pp__btn" onClick={() => seek(exactTime() + 30)} disabled={dur <= 0} aria-label="Forward 30 seconds">
              <span aria-hidden="true">30</span>
              <svg {...ICON}>
                <path d="M20 12a8 8 0 1 1-2.6-5.9" />
                <path d="M20 3.5V8h-4.5" />
              </svg>
            </button>
            <span className="cg-pp__speed">
              <label htmlFor={speedId} className="cg-pp__speed-label">
                Speed
              </label>
              <select data-m="key" id={speedId} className="cg-pp__select" value={rate} onChange={(e) => setRate(Number(e.target.value))} disabled={!hasAudio}>
                {speedList.map((s) => (
                  <option key={s} value={s}>
                    {s + '×'}
                  </option>
                ))}
              </select>
            </span>
          </div>

          {!hasAudio && (
            <p id={noteId} className="cg-pp__note" role="status">
              <svg {...ICON} width={18} height={18}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16.5v.01" />
              </svg>
              {failed ? 'This episode could not be loaded. Chapters and transcript still work.' : unavailableText}
            </p>
          )}
        </div>

        <div className="cg-pp__below">
          <div data-m="pane" className="cg-pp__chapters">
            <h3 className="cg-pp__h3">Chapters</h3>
            {chaps.length === 0 ? (
              <p className="cg-pp__empty">No chapters for this episode.</p>
            ) : (
              <ol className="cg-pp__chap-list">
                {chaps.map((c, i) => (
                  <li key={i}>
                    <button type="button" className="cg-pp__chap" aria-current={i === chapAt ? 'true' : undefined} onClick={() => pickChapter(c)}>
                      <span data-m="cap" className="cg-pp__chap-n" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="cg-pp__chap-title">{c.title}</span>
                      <span className="cg-pp__chap-time">{clock(c.start)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div data-m="pane" className="cg-pp__transcript">
            <div className="cg-pp__tr-head">
              <h3 id={trId} className="cg-pp__h3">
                Transcript
              </h3>
              {lines.length > 0 && (
                <button data-m="key" type="button" className="cg-pp__follow" aria-pressed={follow} onClick={() => setFollow((f) => !f)}>
                  <span className="cg-pp__follow-box" aria-hidden="true" />
                  Follow playback
                </button>
              )}
            </div>
            {lines.length === 0 ? (
              <p className="cg-pp__empty">No transcript for this episode.</p>
            ) : (
              <div
                ref={boxRef}
                className="cg-pp__box"
                onWheel={stopFollowing}
                onTouchMove={stopFollowing}
                onPointerDown={(e) => {
                  if (e.target === e.currentTarget) stopFollowing();
                }}
              >
                <ol ref={listRef} className="cg-pp__lines" aria-labelledby={trId} onKeyDown={onLinesKey}>
                  {lines.map((l, i) => (
                    <li data-m="wheel" key={i} className="cg-pp__line" data-state={i === lineAt ? 'now' : i < lineAt ? 'past' : undefined}>
                      <button
                        type="button"
                        ref={(el) => {
                          lineRefs.current[i] = el;
                        }}
                        data-i={i}
                        tabIndex={i === roverAt ? 0 : -1}
                        className="cg-pp__line-btn"
                        aria-current={i === lineAt ? 'true' : undefined}
                        onClick={() => pickLine(i)}
                      >
                        <span className="cg-pp__line-time">{clock(l.start)}</span>
                        <span className="cg-pp__line-body">
                          {l.speaker && <span className="cg-pp__speaker">{l.speaker}</span>}
                          <span className="cg-pp__line-text">{l.text}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {lines.length > 0 && <p className="cg-pp__hint">Up and Down arrows move through the lines. Enter jumps there.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};