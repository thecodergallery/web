var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';\r
import './PodcastPlayer.css';\r
\r
/**\r
 * PodcastPlayer — an episode section around a native <audio>: a big copper\r
 * waveform drawn from peak data that fills as it plays, skip back 15 / forward\r
 * 30, playback speed, chapters, and a transcript that lights up line by line\r
 * and follows along inside its own box. Works without audio: chapters and\r
 * transcript stay readable and seekable. One player plays at a time across the\r
 * page. Zero dependencies besides React.\r
 */\r
\r
/** Deterministic, speech-like sample peaks (no Math.random), computed once. */\r
function samplePeaks(n, seed) {\r
  let s = seed >>> 0;\r
  const rnd = () => {\r
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;\r
    return s / 4294967296;\r
  };\r
  const out = [];\r
  for (let i = 0; i < n; i++) {\r
    const phrase = 0.55 + 0.45 * Math.sin(i / 9.5) * Math.sin(i / 23 + 1.3);\r
    const pause = i % 37 < 3 ? 0.18 : 1;\r
    out.push(Math.max(0.04, Math.min(1, (0.25 + 0.75 * rnd()) * Math.abs(phrase) * pause)));\r
  }\r
  return out;\r
}\r
\r
const SAMPLE_PEAKS = samplePeaks(640, 18);\r
\r
/** Sample chapters: an invented episode. */\r
const SAMPLE_CHAPTERS = [\r
  { start: 0, title: 'Cold open: the kettle test' },\r
  { start: 185, title: 'Why mornings decide the day' },\r
  { start: 640, title: 'Designing a shop for slow browsing' },\r
  { start: 1210, title: 'What we got wrong the first year' },\r
  { start: 1795, title: 'Listener question: pricing the small jobs' },\r
  { start: 2290, title: 'One thing to try this week' },\r
];\r
\r
/** Sample transcript: invented people and words. */\r
const SAMPLE_TRANSCRIPT = [\r
  {\r
    start: 0,\r
    speaker: 'Mara',\r
    text: 'Welcome back to Field Notes on Making. Before we start, I have to tell you about the kettle test.',\r
  },\r
  {\r
    start: 42,\r
    speaker: 'Oren',\r
    text: 'Is this the one where you time how long people stay in the shop while the kettle boils?',\r
  },\r
  {\r
    start: 96,\r
    speaker: 'Mara',\r
    text: 'Exactly that. If they are still looking around when it clicks off, the shop is working.',\r
  },\r
  {\r
    start: 185,\r
    speaker: 'Mara',\r
    text: 'So, mornings. Most of our customers come in before nine, and they are in no hurry at all.',\r
  },\r
  {\r
    start: 318,\r
    speaker: 'Oren',\r
    text: 'Which changes everything about the layout. You are designing for wandering, not for finding.',\r
  },\r
  {\r
    start: 470,\r
    speaker: 'Mara',\r
    text: 'Right. The first shelf is the one with no prices on it, just things to pick up and hold.',\r
  },\r
  {\r
    start: 640,\r
    speaker: 'Oren',\r
    text: 'Let us talk about the website, because it does the same job before anyone walks through the door.',\r
  },\r
  {\r
    start: 812,\r
    speaker: 'Mara',\r
    text: 'The site has one long page, slow photos, and the opening hours in big type at the very top.',\r
  },\r
  {\r
    start: 1010,\r
    speaker: 'Oren',\r
    text: 'And it loads in under a second on the bus, which is where people actually look at it.',\r
  },\r
  {\r
    start: 1210,\r
    speaker: 'Mara',\r
    text: 'What did we get wrong? We opened at ten for a whole year because that is what shops do.',\r
  },\r
  { start: 1460, speaker: 'Oren', text: 'Meanwhile the street was full of people at eight with nowhere to go.' },\r
  {\r
    start: 1795,\r
    speaker: 'Mara',\r
    text: 'A listener asks how to price the small repair jobs. My answer: never below the time it takes to say yes.',\r
  },\r
  { start: 2040, speaker: 'Oren', text: 'Put a floor on it and say so on the page. People respect a clear number.' },\r
  {\r
    start: 2290,\r
    speaker: 'Mara',\r
    text: 'One thing to try this week: open thirty minutes earlier and count who comes in.',\r
  },\r
  { start: 2410, speaker: 'Oren', text: 'And tell us what happens. That is it from us, see you next week.' },\r
];\r
\r
const PLAY_EVENT = 'cg-podcast-player:play';\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const MAX_BARS = 112;\r
\r
const clock = (sec) => {\r
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));\r
  const h = Math.floor(t / 3600);\r
  const m = Math.floor((t % 3600) / 60);\r
  const s = t % 60;\r
  return (h > 0 ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');\r
};\r
const spoken = (sec) => {\r
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));\r
  const h = Math.floor(t / 3600);\r
  const m = Math.floor((t % 3600) / 60);\r
  const s = t % 60;\r
  const parts = [];\r
  if (h) parts.push(h + (h === 1 ? ' hour' : ' hours'));\r
  if (m) parts.push(m + (m === 1 ? ' minute' : ' minutes'));\r
  if (s || parts.length === 0) parts.push(s + (s === 1 ? ' second' : ' seconds'));\r
  return parts.join(' ');\r
};\r
/** Index of the last item that starts at or before t (items sorted by start), -1 if none. */\r
const activeIndex = (items, t) => {\r
  let at = -1;\r
  for (let i = 0; i < items.length; i++) {\r
    if ((items[i]?.start ?? Infinity) <= t + 0.001) at = i;\r
    else break;\r
  }\r
  return at;\r
};\r
/** Downsample to at most \`max\` bars by taking each bucket's peak, then normalise to 0–1. */\r
const toBars = (peaks, max) => {\r
  const clean = peaks.map((p) => (Number.isFinite(p) ? Math.max(0, Math.abs(p)) : 0));\r
  const n = Math.min(clean.length, max);\r
  const out = [];\r
  for (let i = 0; i < n; i++) {\r
    const a = Math.floor((i * clean.length) / n);\r
    const b = Math.max(a + 1, Math.floor(((i + 1) * clean.length) / n));\r
    let v = 0;\r
    for (let j = a; j < b; j++) v = Math.max(v, clean[j] ?? 0);\r
    out.push(v);\r
  }\r
  const top = Math.max(...out, 0);\r
  return top > 0 ? out.map((v) => v / top) : out;\r
};\r
\r
const ICON = {\r
  viewBox: '0 0 24 24',\r
  width: 20,\r
  height: 20,\r
  fill: 'none',\r
  stroke: 'currentColor',\r
  strokeWidth: 2,\r
  strokeLinecap: 'round',\r
  strokeLinejoin: 'round',\r
  'aria-hidden': true,\r
};\r
\r
/** @param {Record<string, any>} props */\r
export default function PodcastPlayer({\r
  eyebrow = 'Sample episode',\r
  show = 'Field Notes on Making',\r
  episode = 'Episode 18',\r
  title = 'Designing for slow mornings',\r
  people = 'Mara Quint and Oren Vale (sample hosts)',\r
  description = 'Why the first hour of the day shapes a small shop, its website and its prices. An invented episode to show the player: no real audio is attached.',\r
  date = 'March 4, 2026',\r
  cover,\r
  src,\r
  duration,\r
  peaks = SAMPLE_PEAKS,\r
  chapters = SAMPLE_CHAPTERS,\r
  transcript = SAMPLE_TRANSCRIPT,\r
  speeds = [0.75, 1, 1.25, 1.5, 1.75, 2],\r
  unavailableText = 'Audio not available in this sample. Chapters and transcript still work: pick one to move through the episode.',\r
  height,\r
  theme = 'dark',\r
  accent = '#F08A50',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const seekId = uid + '-seek';\r
  const speedId = uid + '-speed';\r
  const noteId = uid + '-note';\r
  const trId = uid + '-tr';\r
\r
  const lines = useMemo(\r
    () =>\r
      transcript\r
        .filter((l) => l.text.trim() !== '')\r
        .slice()\r
        .sort((a, b) => a.start - b.start),\r
    [transcript],\r
  );\r
  const chaps = useMemo(\r
    () =>\r
      chapters\r
        .filter((c) => c.title.trim() !== '')\r
        .slice()\r
        .sort((a, b) => a.start - b.start),\r
    [chapters],\r
  );\r
  const bars = useMemo(() => toBars(peaks, MAX_BARS), [peaks]);\r
  const speedList = speeds.length ? speeds : [1];\r
\r
  const [time, setTime] = useState(0);\r
  const [playing, setPlaying] = useState(false);\r
  const [rate, setRate] = useState(speedList.includes(1) ? 1 : (speedList[0] ?? 1));\r
  // Media facts are stored with the src they belong to, so a new src starts clean without an effect.\r
  const [media, setMedia] = useState(null);\r
  const [failedSrc, setFailedSrc] = useState(null);\r
  const [follow, setFollow] = useState(true);\r
  const [rover, setRover] = useState(0);\r
  const [reduced, setReduced] = useState(false);\r
\r
  const rootRef = useRef(null);\r
  const audioRef = useRef(null);\r
  const waveRef = useRef(null);\r
  const ghostTextRef = useRef(null);\r
  const boxRef = useRef(null);\r
  const listRef = useRef(null);\r
  const lineRefs = useRef([]);\r
  const engaged = useRef(false);\r
\r
  const hasSrc = !!src;\r
  const failed = hasSrc && failedSrc === src;\r
  const hasAudio = hasSrc && !failed;\r
  const lastStart = Math.max(lines[lines.length - 1]?.start ?? 0, chaps[chaps.length - 1]?.start ?? 0);\r
  const fallbackDur = duration && duration > 0 ? duration : lastStart > 0 ? lastStart + 60 : 0;\r
  const dur = media && media.src === src && media.dur > 0 ? media.dur : fallbackDur;\r
  const at = Math.min(time, dur || time);\r
  const lineAt = activeIndex(lines, at);\r
  const chapAt = activeIndex(chaps, at);\r
  const roverAt = Math.min(rover, Math.max(0, lines.length - 1));\r
\r
  const exactTime = () => {\r
    const a = audioRef.current;\r
    return a && hasAudio && Number.isFinite(a.currentTime) ? a.currentTime : time;\r
  };\r
  const paint = (t) => {\r
    rootRef.current?.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, Math.max(0, t / dur)) : 0));\r
  };\r
\r
  // Reduced motion, live.\r
  useEffect(() => {\r
    const mq = window.matchMedia(MOTION);\r
    const on = () => setReduced(mq.matches);\r
    on();\r
    mq.addEventListener('change', on);\r
    return () => mq.removeEventListener('change', on);\r
  }, []);\r
\r
  // One player at a time across every instance on the page.\r
  useEffect(() => {\r
    const onOther = (e) => {\r
      const other = e instanceof CustomEvent ? e.detail : null;\r
      const own = audioRef.current;\r
      if (own && other !== own && !own.paused) own.pause();\r
    };\r
    window.addEventListener(PLAY_EVENT, onOther);\r
    return () => window.removeEventListener(PLAY_EVENT, onOther);\r
  }, []);\r
\r
  // Keep the waveform fill in step when time or length change (paused, seeking, no audio).\r
  useLayoutEffect(() => {\r
    paint(exactTime());\r
  });\r
\r
  // While playing: move the fill every frame through a CSS variable (never setState per frame).\r
  // Runs only when on screen, the tab is visible and motion is allowed.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const audio = audioRef.current;\r
    if (!playing || reduced || !root || !audio) return undefined;\r
    let raf = 0;\r
    let onScreen = true;\r
    const tick = () => {\r
      root.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, audio.currentTime / dur) : 0));\r
      raf = requestAnimationFrame(tick);\r
    };\r
    const stop = () => {\r
      cancelAnimationFrame(raf);\r
      raf = 0;\r
    };\r
    const start = () => {\r
      if (!raf && onScreen && document.visibilityState === 'visible') raf = requestAnimationFrame(tick);\r
    };\r
    const io = new IntersectionObserver((entries) => {\r
      onScreen = entries.some((e) => e.isIntersecting);\r
      if (onScreen) start();\r
      else stop();\r
    });\r
    io.observe(root);\r
    const onVis = () => (document.visibilityState === 'visible' ? start() : stop());\r
    document.addEventListener('visibilitychange', onVis);\r
    start();\r
    return () => {\r
      stop();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', onVis);\r
    };\r
  }, [playing, reduced, dur]);\r
\r
  // Speed applies to the element (and survives a new src).\r
  useEffect(() => {\r
    const a = audioRef.current;\r
    if (!a) return;\r
    a.defaultPlaybackRate = rate;\r
    a.playbackRate = rate;\r
  }, [rate, src]);\r
\r
  // The transcript follows the current line inside its own box only (never scrolls the page).\r
  useEffect(() => {\r
    const box = boxRef.current;\r
    const li = lineAt >= 0 ? lineRefs.current[lineAt]?.parentElement : null;\r
    if (!follow || !engaged.current || !box || !li) return;\r
    const top = Math.max(0, li.offsetTop - box.clientHeight * 0.28);\r
    if (Math.abs(box.scrollTop - top) < 2) return;\r
    if (typeof box.scrollTo === 'function') box.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });\r
    else box.scrollTop = top;\r
  }, [lineAt, follow, reduced]);\r
\r
  // Keyboard entry point of the transcript tracks the current line while focus is elsewhere.\r
  useEffect(() => {\r
    if (lineAt < 0) return;\r
    if (listRef.current?.contains(document.activeElement)) return;\r
    setRover(lineAt);\r
  }, [lineAt]);\r
\r
  // Stop the media when the component goes away.\r
  useEffect(() => {\r
    const a = audioRef.current;\r
    return () => a?.pause();\r
  }, []);\r
\r
  const seek = (to) => {\r
    const t = Math.max(0, dur > 0 ? Math.min(dur, to) : to);\r
    engaged.current = true;\r
    const a = audioRef.current;\r
    if (a && hasAudio) {\r
      try {\r
        a.currentTime = t;\r
      } catch {\r
        // Not seekable yet: the position still moves on screen.\r
      }\r
    }\r
    setTime(t);\r
    paint(t);\r
  };\r
\r
  const toggle = () => {\r
    const a = audioRef.current;\r
    if (!a || !hasAudio) return;\r
    engaged.current = true;\r
    if (a.paused) {\r
      if (dur > 0 && a.currentTime >= dur - 0.25) a.currentTime = 0;\r
      a.play().catch(() => {});\r
    } else a.pause();\r
  };\r
\r
  const onTimeUpdate = (e) => {\r
    const t = e.currentTarget.currentTime;\r
    // The label and the transcript need whole seconds: render at most once a second.\r
    if (Math.floor(t) !== Math.floor(time)) setTime(t);\r
    if (reduced || !playing) paint(t);\r
  };\r
  const onMeta = (e) => {\r
    const d = e.currentTarget.duration;\r
    if (src && Number.isFinite(d) && d > 0) setMedia({ src, dur: d });\r
  };\r
  const onPlay = (e) => {\r
    setPlaying(true);\r
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));\r
  };\r
\r
  const onSeekKey = (e) => {\r
    const steps = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 };\r
    let to = null;\r
    const step = steps[e.key];\r
    if (step !== undefined) to = exactTime() + step;\r
    else if (e.key === 'Home') to = 0;\r
    else if (e.key === 'End') to = dur;\r
    if (to === null) return;\r
    e.preventDefault();\r
    seek(to);\r
  };\r
\r
  // Hover preview on the waveform (mouse and pen): CSS variable and text through refs, no re-render.\r
  const onWaveMove = (e) => {\r
    const w = waveRef.current;\r
    if (!w || e.pointerType === 'touch' || dur <= 0) return;\r
    const r = w.getBoundingClientRect();\r
    const f = r.width > 0 ? Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) : 0;\r
    w.style.setProperty('--pp-h', String(f));\r
    w.setAttribute('data-hover', '');\r
    if (ghostTextRef.current) ghostTextRef.current.textContent = clock(f * dur);\r
  };\r
  const onWaveLeave = () => {\r
    waveRef.current?.removeAttribute('data-hover');\r
  };\r
\r
  const stopFollowing = () => {\r
    if (follow) setFollow(false);\r
  };\r
  const reveal = (el) => {\r
    const box = boxRef.current;\r
    if (!box || !el) return;\r
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 8;\r
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight)\r
      box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8;\r
  };\r
  const onLinesKey = (e) => {\r
    const n = lines.length;\r
    if (!n) return;\r
    const di = e.target instanceof HTMLElement ? e.target.getAttribute('data-i') : null;\r
    const cur = di ? Number(di) : roverAt;\r
    let next = -1;\r
    if (e.key === 'ArrowDown') next = Math.min(n - 1, cur + 1);\r
    else if (e.key === 'ArrowUp') next = Math.max(0, cur - 1);\r
    else if (e.key === 'Home') next = 0;\r
    else if (e.key === 'End') next = n - 1;\r
    if (next < 0) return;\r
    e.preventDefault();\r
    stopFollowing();\r
    setRover(next);\r
    const b = lineRefs.current[next];\r
    b?.focus({ preventScroll: true });\r
    reveal(b?.parentElement);\r
  };\r
  const pickLine = (i) => {\r
    const l = lines[i];\r
    if (!l) return;\r
    setRover(i);\r
    setFollow(true);\r
    seek(l.start);\r
  };\r
  const pickChapter = (c) => {\r
    setFollow(true);\r
    seek(c.start);\r
  };\r
\r
  const vars = { '--pp-accent-prop': accent, minHeight: height };\r
  const nowChapter = chapAt >= 0 ? chaps[chapAt] : undefined;\r
  const W = Math.max(1, bars.length) * 4;\r
  const barRects = bars.map((v, i) => {\r
    const h = 6 + v * 88;\r
    return <rect key={i} x={i * 4 + 0.7} y={50 - h / 2} width={2.6} height={h} rx={1.3} />;\r
  });\r
  const wave = (\r
    <svg\r
      className="cg-pp__svg"\r
      viewBox={'0 0 ' + W + ' 100'}\r
      preserveAspectRatio="none"\r
      aria-hidden="true"\r
      focusable="false"\r
    >\r
      {bars.length ? barRects : <rect x={0} y={49} width={W} height={2} />}\r
    </svg>\r
  );\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      className={'cg-pp ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      data-playing={playing || undefined}\r
      style={vars}\r
      aria-labelledby={title ? titleId : undefined}\r
      aria-label={title ? undefined : show || 'Podcast episode'}\r
    >\r
      <div className="cg-pp__glow" aria-hidden="true" />\r
      <div className="cg-pp__inner">\r
        <header className="cg-pp__head">\r
          <div className="cg-pp__cover" aria-hidden={cover ? undefined : true}>\r
            {cover ? (\r
              <img\r
                className="cg-pp__img"\r
                src={cover}\r
                alt={show ? 'Cover of ' + show : ''}\r
                loading="lazy"\r
                decoding="async"\r
              />\r
            ) : (\r
              <span className="cg-pp__art">\r
                <span className="cg-pp__rings" />\r
                <span className="cg-pp__art-show">{show}</span>\r
                <span className="cg-pp__art-ep">{episode}</span>\r
              </span>\r
            )}\r
          </div>\r
          <div className="cg-pp__intro">\r
            <p className="cg-pp__kicker">\r
              {eyebrow && <span className="cg-pp__eyebrow">{eyebrow}</span>}\r
              {show && <span className="cg-pp__show">{show}</span>}\r
            </p>\r
            {title && (\r
              <h2 id={titleId} className="cg-pp__title">\r
                {title}\r
              </h2>\r
            )}\r
            <p className="cg-pp__meta">\r
              {episode && <span>{episode}</span>}\r
              {date && <span>{date}</span>}\r
              {dur > 0 && <span>{clock(dur)}</span>}\r
            </p>\r
            {people && <p className="cg-pp__people">{people}</p>}\r
            {description && <p className="cg-pp__desc">{description}</p>}\r
          </div>\r
        </header>\r
\r
        <div className="cg-pp__deck">\r
          {hasSrc && (\r
            <audio\r
              ref={audioRef}\r
              src={src}\r
              preload="metadata"\r
              onPlay={onPlay}\r
              onPause={() => setPlaying(false)}\r
              onEnded={(e) => {\r
                setPlaying(false);\r
                setTime(e.currentTarget.currentTime);\r
              }}\r
              onTimeUpdate={onTimeUpdate}\r
              onSeeked={(e) => setTime(e.currentTarget.currentTime)}\r
              onLoadedMetadata={onMeta}\r
              onDurationChange={onMeta}\r
              onError={() => {\r
                setPlaying(false);\r
                setFailedSrc(src ?? null);\r
              }}\r
            />\r
          )}\r
          <div className="cg-pp__top">\r
            <button\r
              type="button"\r
              className="cg-pp__play"\r
              onClick={toggle}\r
              disabled={!hasAudio}\r
              aria-describedby={hasAudio ? undefined : noteId}\r
            >\r
              {playing ? (\r
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">\r
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />\r
                </svg>\r
              ) : (\r
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">\r
                  <path d="M8 4.8v14.4L19.2 12z" fill="currentColor" />\r
                </svg>\r
              )}\r
              <span className="cg-pp__sr">{playing ? 'Pause' : 'Play'}</span>\r
            </button>\r
            <div className="cg-pp__now">\r
              <p className="cg-pp__onair">\r
                <span className="cg-pp__dot" aria-hidden="true" />\r
                {playing ? 'Playing' : hasAudio ? 'Paused' : failed ? 'Audio failed to load' : 'No audio'}\r
                {nowChapter && (\r
                  <span className="cg-pp__chap-now">\r
                    {' '}\r
                    · Chapter {chapAt + 1}: {nowChapter.title}\r
                  </span>\r
                )}\r
              </p>\r
              <p className="cg-pp__clock">\r
                <span className="cg-pp__cur">{clock(at)}</span>\r
                <span className="cg-pp__of"> / {clock(dur)}</span>\r
              </p>\r
            </div>\r
          </div>\r
\r
          <div ref={waveRef} className="cg-pp__wave" onPointerMove={onWaveMove} onPointerLeave={onWaveLeave}>\r
            <div className="cg-pp__layer cg-pp__layer--base">{wave}</div>\r
            <div className="cg-pp__layer cg-pp__layer--played">{wave}</div>\r
            {dur > 0 &&\r
              chaps.map((c, i) =>\r
                c.start > 0 && c.start < dur ? (\r
                  <span\r
                    key={i}\r
                    className="cg-pp__tick"\r
                    style={{ left: (c.start / dur) * 100 + '%' }}\r
                    aria-hidden="true"\r
                  />\r
                ) : null,\r
              )}\r
            <span className="cg-pp__head-line" aria-hidden="true" />\r
            <span className="cg-pp__ghost" aria-hidden="true">\r
              <span ref={ghostTextRef} className="cg-pp__ghost-time" />\r
            </span>\r
            <label htmlFor={seekId} className="cg-pp__sr">\r
              Position in episode\r
            </label>\r
            <input\r
              id={seekId}\r
              className="cg-pp__seek"\r
              type="range"\r
              min={0}\r
              max={dur > 0 ? dur : 1}\r
              step="any"\r
              value={dur > 0 ? at : 0}\r
              disabled={dur <= 0}\r
              aria-valuetext={spoken(at) + ' of ' + spoken(dur)}\r
              onChange={(e) => seek(Number(e.target.value))}\r
              onKeyDown={onSeekKey}\r
            />\r
          </div>\r
\r
          <div className="cg-pp__controls">\r
            <button\r
              type="button"\r
              className="cg-pp__btn"\r
              onClick={() => seek(exactTime() - 15)}\r
              disabled={dur <= 0}\r
              aria-label="Back 15 seconds"\r
            >\r
              <svg {...ICON}>\r
                <path d="M4 12a8 8 0 1 0 2.6-5.9" />\r
                <path d="M4 3.5V8h4.5" />\r
              </svg>\r
              <span aria-hidden="true">15</span>\r
            </button>\r
            <button\r
              type="button"\r
              className="cg-pp__btn"\r
              onClick={() => seek(exactTime() + 30)}\r
              disabled={dur <= 0}\r
              aria-label="Forward 30 seconds"\r
            >\r
              <span aria-hidden="true">30</span>\r
              <svg {...ICON}>\r
                <path d="M20 12a8 8 0 1 1-2.6-5.9" />\r
                <path d="M20 3.5V8h-4.5" />\r
              </svg>\r
            </button>\r
            <span className="cg-pp__speed">\r
              <label htmlFor={speedId} className="cg-pp__speed-label">\r
                Speed\r
              </label>\r
              <select\r
                id={speedId}\r
                className="cg-pp__select"\r
                value={rate}\r
                onChange={(e) => setRate(Number(e.target.value))}\r
                disabled={!hasAudio}\r
              >\r
                {speedList.map((s) => (\r
                  <option key={s} value={s}>\r
                    {s + '×'}\r
                  </option>\r
                ))}\r
              </select>\r
            </span>\r
          </div>\r
\r
          {!hasAudio && (\r
            <p id={noteId} className="cg-pp__note" role="status">\r
              <svg {...ICON} width={18} height={18}>\r
                <circle cx="12" cy="12" r="9" />\r
                <path d="M12 8v5M12 16.5v.01" />\r
              </svg>\r
              {failed ? 'This episode could not be loaded. Chapters and transcript still work.' : unavailableText}\r
            </p>\r
          )}\r
        </div>\r
\r
        <div className="cg-pp__below">\r
          <div className="cg-pp__chapters">\r
            <h3 className="cg-pp__h3">Chapters</h3>\r
            {chaps.length === 0 ? (\r
              <p className="cg-pp__empty">No chapters for this episode.</p>\r
            ) : (\r
              <ol className="cg-pp__chap-list">\r
                {chaps.map((c, i) => (\r
                  <li key={i}>\r
                    <button\r
                      type="button"\r
                      className="cg-pp__chap"\r
                      aria-current={i === chapAt ? 'true' : undefined}\r
                      onClick={() => pickChapter(c)}\r
                    >\r
                      <span className="cg-pp__chap-n" aria-hidden="true">\r
                        {String(i + 1).padStart(2, '0')}\r
                      </span>\r
                      <span className="cg-pp__chap-title">{c.title}</span>\r
                      <span className="cg-pp__chap-time">{clock(c.start)}</span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ol>\r
            )}\r
          </div>\r
\r
          <div className="cg-pp__transcript">\r
            <div className="cg-pp__tr-head">\r
              <h3 id={trId} className="cg-pp__h3">\r
                Transcript\r
              </h3>\r
              {lines.length > 0 && (\r
                <button\r
                  type="button"\r
                  className="cg-pp__follow"\r
                  aria-pressed={follow}\r
                  onClick={() => setFollow((f) => !f)}\r
                >\r
                  <span className="cg-pp__follow-box" aria-hidden="true" />\r
                  Follow playback\r
                </button>\r
              )}\r
            </div>\r
            {lines.length === 0 ? (\r
              <p className="cg-pp__empty">No transcript for this episode.</p>\r
            ) : (\r
              <div\r
                ref={boxRef}\r
                className="cg-pp__box"\r
                onWheel={stopFollowing}\r
                onTouchMove={stopFollowing}\r
                onPointerDown={(e) => {\r
                  if (e.target === e.currentTarget) stopFollowing();\r
                }}\r
              >\r
                <ol ref={listRef} className="cg-pp__lines" aria-labelledby={trId} onKeyDown={onLinesKey}>\r
                  {lines.map((l, i) => (\r
                    <li\r
                      key={i}\r
                      className="cg-pp__line"\r
                      data-state={i === lineAt ? 'now' : i < lineAt ? 'past' : undefined}\r
                    >\r
                      <button\r
                        type="button"\r
                        ref={(el) => {\r
                          lineRefs.current[i] = el;\r
                        }}\r
                        data-i={i}\r
                        tabIndex={i === roverAt ? 0 : -1}\r
                        className="cg-pp__line-btn"\r
                        aria-current={i === lineAt ? 'true' : undefined}\r
                        onClick={() => pickLine(i)}\r
                      >\r
                        <span className="cg-pp__line-time">{clock(l.start)}</span>\r
                        <span className="cg-pp__line-body">\r
                          {l.speaker && <span className="cg-pp__speaker">{l.speaker}</span>}\r
                          <span className="cg-pp__line-text">{l.text}</span>\r
                        </span>\r
                      </button>\r
                    </li>\r
                  ))}\r
                </ol>\r
              </div>\r
            )}\r
            {lines.length > 0 && (\r
              <p className="cg-pp__hint">Up and Down arrows move through the lines. Enter jumps there.</p>\r
            )}\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};