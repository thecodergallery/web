var e=`import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';\r
import './VideoTestimonials.css';\r
\r
/**\r
 * VideoTestimonials — a wall of portrait film frames. Pick one and the frame\r
 * lifts off the wall and grows into a player with its transcript beside it,\r
 * then plays (with sound, because the visitor asked). Captions on by default,\r
 * one video at a time across every instance on the page, Escape flies it back.\r
 * Items without a video show as quote cards. Zero dependencies besides React.\r
 */\r
\r
/** Sample items: invented people, no real video. Replace them with your own. */\r
const SAMPLE_ITEMS = [\r
  {\r
    name: 'Ilse Marquardt',\r
    role: 'Runs a two-chair barber shop',\r
    quote: 'Saturday bookings stopped slipping through the cracks the week the new site went live.',\r
    transcript:\r
      'We used to take bookings by phone between cuts, and we lost a few every Saturday. Now people book themselves at night, and the chair is full by Friday. I did not expect a website to change my weekend.',\r
    duration: '0:48',\r
    sample: true,\r
  },\r
  {\r
    name: 'Tomasz Aberley',\r
    role: 'Owner, a corner bakery',\r
    quote: 'People find the opening hours now instead of ringing us at six in the morning.',\r
    duration: '0:36',\r
    sample: true,\r
  },\r
  {\r
    name: 'Noor Calloway',\r
    role: 'Physiotherapist',\r
    quote: 'Patients arrive knowing what to bring. That alone saves me ten minutes a visit.',\r
    transcript:\r
      'The new pages explain the first visit step by step. People turn up with their referral letter and comfortable clothes, so we start on time and nobody feels rushed.',\r
    duration: '1:05',\r
    sample: true,\r
  },\r
  {\r
    name: 'Bastian Okoro',\r
    role: 'Wedding photographer',\r
    quote: 'The gallery loads fast on a phone, which is where couples look at it.',\r
    duration: '0:52',\r
    sample: true,\r
  },\r
  {\r
    name: 'Freya Lindqvist',\r
    role: 'Language school director',\r
    quote: 'Enquiries doubled, and they are better enquiries: people already know the level they need.',\r
    transcript:\r
      'The level test on the site does the first conversation for us. When someone writes in, they already know whether they need the beginner or the evening course.',\r
    duration: '1:12',\r
    sample: true,\r
  },\r
  {\r
    name: 'Matteo Reyes-Whitfield',\r
    role: 'Family-run hardware store',\r
    quote: 'My father said it looks like us. That was the whole brief.',\r
    duration: '0:29',\r
    sample: true,\r
  },\r
];\r
\r
const PLAY_EVENT = 'cg-video-testimonials:play';\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const EASE = 'cubic-bezier(.2,.8,.2,1)';\r
const reducedNow = () => window.matchMedia(MOTION).matches;\r
const frameCode = (i) => 'VT-' + String(i + 1).padStart(2, '0');\r
const initials = (name) =>\r
  name\r
    .trim()\r
    .split(/\\s+/)\r
    .filter(Boolean)\r
    .slice(0, 2)\r
    .map((w) => (Array.from(w)[0] ?? '').toUpperCase())\r
    .join('');\r
\r
function PlayIcon() {\r
  return (\r
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">\r
      <path d="M6 3.8v12.4L16.2 10z" fill="currentColor" />\r
    </svg>\r
  );\r
}\r
\r
/** @param {Record<string, any>} props */\r
export default function VideoTestimonials({\r
  eyebrow = 'Sample video testimonials',\r
  title = 'Heard it from them, not from us.',\r
  text = 'Short films from the people we work with. Pick one to watch it with captions, or read what they said right here.',\r
  items = SAMPLE_ITEMS,\r
  emptyText = 'No testimonials yet.',\r
  height,\r
  theme = 'dark',\r
  accent = '#F26BE8',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const nameId = uid + '-name';\r
  const list = items.filter((it) => it.name.trim() !== '' || it.quote.trim() !== '');\r
  const playable = list.flatMap((it, i) => (it.src ? [i] : []));\r
\r
  const [active, setActive] = useState(null);\r
  const [playToken, setPlayToken] = useState(0);\r
  const [failed, setFailed] = useState(false);\r
  const [ready, setReady] = useState(false);\r
  const [captionsOn, setCaptionsOn] = useState(true);\r
\r
  const dialogRef = useRef(null);\r
  const scrimRef = useRef(null);\r
  const stageRef = useRef(null);\r
  const asideRef = useRef(null);\r
  const sheetRef = useRef(null);\r
  const closeRef = useRef(null);\r
  const videoRef = useRef(null);\r
  const posters = useRef(new Map());\r
  const fromRect = useRef(null);\r
  const shown = useRef(null);\r
  const closing = useRef(false);\r
  const swapping = useRef(false);\r
  const anims = useRef([]);\r
\r
  const item = active !== null ? list[active] : undefined;\r
\r
  const stopAnims = () => {\r
    for (const a of anims.current) a.cancel();\r
    anims.current = [];\r
  };\r
  const run = (el, frames, opts) => {\r
    if (!el || typeof el.animate !== 'function') return null;\r
    const a = el.animate(frames, opts);\r
    anims.current.push(a);\r
    return a;\r
  };\r
  // Transform that puts the stage exactly over a poster's box.\r
  const toPoster = (stage, box) => {\r
    const to = stage.getBoundingClientRect();\r
    if (!box || box.width === 0 || to.width === 0 || to.height === 0) return null;\r
    return \`translate(\${box.left - to.left}px, \${box.top - to.top}px) scale(\${box.width / to.width}, \${box.height / to.height})\`;\r
  };\r
\r
  // One video at a time: across this component and every other instance on the page.\r
  useEffect(() => {\r
    const onOther = (e) => {\r
      const other = e instanceof CustomEvent ? e.detail : null;\r
      const own = videoRef.current;\r
      if (own && other !== own && !own.paused) own.pause();\r
    };\r
    window.addEventListener(PLAY_EVENT, onOther);\r
    return () => window.removeEventListener(PLAY_EVENT, onOther);\r
  }, []);\r
\r
  useEffect(() => () => stopAnims(), []);\r
\r
  // Open the dialog, then fly the stage from the poster (or cross-fade when switching).\r
  useLayoutEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (active === null || !dialog) return;\r
    shown.current = active;\r
    if (!dialog.open) {\r
      closing.current = false;\r
      dialog.showModal();\r
      closeRef.current?.focus();\r
      stopAnims();\r
      if (reducedNow()) return;\r
      const stage = stageRef.current;\r
      const from = stage ? toPoster(stage, fromRect.current) : null;\r
      if (stage && from) run(stage, [{ transform: from }, { transform: 'none' }], { duration: 560, easing: EASE });\r
      run(scrimRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });\r
      run(\r
        sheetRef.current,\r
        [\r
          { opacity: 0, transform: 'scale(0.98)' },\r
          { opacity: 1, transform: 'none' },\r
        ],\r
        { duration: 340, delay: 90, easing: EASE, fill: 'backwards' },\r
      );\r
      run(\r
        asideRef.current,\r
        [\r
          { opacity: 0, transform: 'translateY(14px)' },\r
          { opacity: 1, transform: 'none' },\r
        ],\r
        { duration: 380, delay: 180, easing: EASE, fill: 'backwards' },\r
      );\r
    } else if (swapping.current) {\r
      swapping.current = false;\r
      stopAnims();\r
      if (reducedNow()) return;\r
      run(stageRef.current, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });\r
      run(\r
        asideRef.current,\r
        [\r
          { opacity: 0, transform: 'translateX(10px)' },\r
          { opacity: 1, transform: 'none' },\r
        ],\r
        { duration: 320, easing: EASE },\r
      );\r
    }\r
  }, [active]);\r
\r
  // If the items change under an open player and its item is gone, close it.\r
  useEffect(() => {\r
    if (active !== null && !list[active]?.src) dialogRef.current?.close();\r
  });\r
\r
  // Play only after the visitor chose a video (playToken changes on their click or key press).\r
  useEffect(() => {\r
    if (playToken === 0) return;\r
    const video = videoRef.current;\r
    if (!video) return;\r
    const p = video.play();\r
    // Blocked or broken: the native controls stay, and onError shows the message.\r
    p.catch(() => {});\r
  }, [playToken]);\r
\r
  // Captions on or off, kept in step with the native captions menu.\r
  useEffect(() => {\r
    const video = videoRef.current;\r
    if (!video) return undefined;\r
    const tracks = video.textTracks;\r
    for (const t of Array.from(tracks))\r
      if (t.kind === 'captions' || t.kind === 'subtitles') t.mode = captionsOn ? 'showing' : 'hidden';\r
    const sync = () => {\r
      const t = Array.from(tracks).find((x) => x.kind === 'captions' || x.kind === 'subtitles');\r
      if (t && t.mode !== 'disabled') setCaptionsOn(t.mode === 'showing');\r
    };\r
    tracks.addEventListener('change', sync);\r
    return () => tracks.removeEventListener('change', sync);\r
  }, [active, captionsOn]);\r
\r
  const open = (i) => {\r
    fromRect.current = posters.current.get(i)?.getBoundingClientRect() ?? null;\r
    setFailed(false);\r
    setReady(false);\r
    setActive(i);\r
    setPlayToken((t) => t + 1);\r
  };\r
\r
  const step = (dir) => {\r
    if (active === null || playable.length < 2) return;\r
    const at = playable.indexOf(active);\r
    const next = playable[(at + dir + playable.length) % playable.length];\r
    if (next === undefined) return;\r
    videoRef.current?.pause();\r
    swapping.current = true;\r
    setFailed(false);\r
    setReady(false);\r
    setActive(next);\r
    setPlayToken((t) => t + 1);\r
  };\r
\r
  const requestClose = () => {\r
    const dialog = dialogRef.current;\r
    if (!dialog?.open || closing.current) return;\r
    closing.current = true;\r
    videoRef.current?.pause();\r
    stopAnims();\r
    const finish = () => {\r
      if (dialog.open) dialog.close();\r
    };\r
    const stage = stageRef.current;\r
    if (reducedNow() || !stage) return finish();\r
    const box = shown.current !== null ? (posters.current.get(shown.current)?.getBoundingClientRect() ?? null) : null;\r
    const onScreen = box !== null && box.bottom > 0 && box.top < window.innerHeight;\r
    const target = onScreen ? toPoster(stage, box) : null;\r
    const fade = { duration: 300, easing: 'ease-in', fill: 'forwards' };\r
    run(asideRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });\r
    run(sheetRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' });\r
    run(scrimRef.current, [{ opacity: 1 }, { opacity: 0 }], { ...fade, duration: 420 });\r
    const a = target\r
      ? run(stage, [{ transform: 'none' }, { transform: target }], { duration: 440, easing: EASE, fill: 'forwards' })\r
      : run(\r
          stage,\r
          [\r
            { opacity: 1, transform: 'none' },\r
            { opacity: 0, transform: 'scale(0.96)' },\r
          ],\r
          fade,\r
        );\r
    if (a) a.onfinish = finish;\r
    else finish();\r
  };\r
\r
  // Native close (Escape the browser did not let us animate, or our own close): tidy up, focus the poster.\r
  const onClose = () => {\r
    closing.current = false;\r
    stopAnims();\r
    videoRef.current?.pause();\r
    const back = shown.current;\r
    shown.current = null;\r
    setActive(null);\r
    if (back !== null) posters.current.get(back)?.focus();\r
  };\r
\r
  const onDialogClick = (e) => {\r
    if (e.target === e.currentTarget || e.target === scrimRef.current) requestClose();\r
  };\r
\r
  const onPlay = (e) => {\r
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));\r
  };\r
\r
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);\r
  const vars = { '--vt-accent-prop': accent, minHeight: height };\r
  const nextName =\r
    active !== null && playable.length > 1\r
      ? list[playable[(playable.indexOf(active) + 1) % playable.length] ?? -1]?.name\r
      : undefined;\r
  const prevName =\r
    active !== null && playable.length > 1\r
      ? list[playable[(playable.indexOf(active) - 1 + playable.length) % playable.length] ?? -1]?.name\r
      : undefined;\r
\r
  return (\r
    <section\r
      className={'cg-vt ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={title ? titleId : undefined}\r
      aria-label={title ? undefined : eyebrow || 'Video testimonials'}\r
    >\r
      <div className="cg-vt__glow" aria-hidden="true" />\r
      <div className="cg-vt__inner">\r
        <header className="cg-vt__head">\r
          <div className="cg-vt__intro">\r
            {eyebrow && <p className="cg-vt__eyebrow">{eyebrow}</p>}\r
            {title && (\r
              <h2 id={titleId} className="cg-vt__title">\r
                {title}\r
              </h2>\r
            )}\r
            {text && <p className="cg-vt__text">{text}</p>}\r
          </div>\r
          {list.length > 0 && (\r
            <p className="cg-vt__count">\r
              <span className="cg-vt__count-n">{plural(list.length, 'story', 'stories')}</span>\r
              <span className="cg-vt__count-v">\r
                {playable.length > 0\r
                  ? plural(playable.length, 'film', 'films') + ', all with transcripts'\r
                  : 'Read as quotes'}\r
              </span>\r
            </p>\r
          )}\r
        </header>\r
\r
        {list.length === 0 ? (\r
          <p className="cg-vt__empty">{emptyText}</p>\r
        ) : (\r
          <ul className="cg-vt__wall" role="list">\r
            {list.map((it, i) => {\r
              const tone = String(i % 5);\r
              const tid = uid + '-t' + i;\r
              const tags = (\r
                <>\r
                  <span className="cg-vt__code cg-vt__pt" data-t={frameCode(i)} />\r
                  {it.sample && <span className="cg-vt__tag cg-vt__pt" data-t="Sample" />}\r
                </>\r
              );\r
              return (\r
                <li key={i} className="cg-vt__item">\r
                  <article className="cg-vt__tile" aria-labelledby={tid}>\r
                    {it.src ? (\r
                      <button\r
                        type="button"\r
                        ref={(el) => {\r
                          if (el) posters.current.set(i, el);\r
                          else posters.current.delete(i);\r
                        }}\r
                        className="cg-vt__poster"\r
                        data-lifted={active === i || undefined}\r
                        aria-label={'Play' + (it.duration ? ' · ' + it.duration : '') + ', testimonial from ' + it.name}\r
                        onClick={() => open(i)}\r
                      >\r
                        <span className="cg-vt__art" data-tone={tone} aria-hidden="true">\r
                          {it.poster ? (\r
                            <img className="cg-vt__img" src={it.poster} alt="" loading="lazy" decoding="async" />\r
                          ) : (\r
                            <span className="cg-vt__mono cg-vt__pt" data-t={initials(it.name)} />\r
                          )}\r
                        </span>\r
                        <span className="cg-vt__perf" aria-hidden="true" />\r
                        <span className="cg-vt__tags" aria-hidden="true">\r
                          {tags}\r
                        </span>\r
                        <span className="cg-vt__play" aria-hidden="true">\r
                          <span className="cg-vt__disc">\r
                            <PlayIcon />\r
                          </span>\r
                          <span className="cg-vt__play-text">\r
                            Play{it.duration ? <span className="cg-vt__dur"> · {it.duration}</span> : null}\r
                          </span>\r
                        </span>\r
                      </button>\r
                    ) : (\r
                      <div className="cg-vt__poster cg-vt__card" data-tone={tone}>\r
                        <span className="cg-vt__perf" aria-hidden="true" />\r
                        <span className="cg-vt__tags" aria-hidden="true">\r
                          {tags}\r
                        </span>\r
                        <span className="cg-vt__mark" aria-hidden="true">\r
                          “\r
                        </span>\r
                        <blockquote className="cg-vt__card-quote">\r
                          <p>{it.quote}</p>\r
                        </blockquote>\r
                      </div>\r
                    )}\r
                    <div className="cg-vt__meta">\r
                      {it.src && (\r
                        <blockquote className="cg-vt__quote">\r
                          <p>“{it.quote}”</p>\r
                        </blockquote>\r
                      )}\r
                      <p id={tid} className="cg-vt__name">\r
                        {it.name}\r
                        {it.sample && <span className="cg-vt__sr">, sample</span>}\r
                      </p>\r
                      {it.role && <p className="cg-vt__role">{it.role}</p>}\r
                      {it.transcript && (\r
                        <details className="cg-vt__details">\r
                          <summary className="cg-vt__summary">Read transcript</summary>\r
                          <p className="cg-vt__transcript-text">{it.transcript}</p>\r
                        </details>\r
                      )}\r
                    </div>\r
                  </article>\r
                </li>\r
              );\r
            })}\r
          </ul>\r
        )}\r
      </div>\r
\r
      <dialog\r
        ref={dialogRef}\r
        className="cg-vt__dialog"\r
        aria-labelledby={nameId}\r
        onCancel={(e) => {\r
          e.preventDefault();\r
          requestClose();\r
        }}\r
        onClose={onClose}\r
        onClick={onDialogClick}\r
      >\r
        <div ref={scrimRef} className="cg-vt__scrim" />\r
        {item && active !== null && (\r
          <div className="cg-vt__panel">\r
            <div ref={sheetRef} className="cg-vt__sheet" aria-hidden="true" />\r
            <div className="cg-vt__bar">\r
              <span className="cg-vt__bar-code">\r
                {frameCode(active)}\r
                {item.sample && <span className="cg-vt__tag">Sample</span>}\r
              </span>\r
              <button ref={closeRef} type="button" className="cg-vt__btn cg-vt__close" onClick={requestClose}>\r
                <svg\r
                  viewBox="0 0 20 20"\r
                  width="16"\r
                  height="16"\r
                  fill="none"\r
                  stroke="currentColor"\r
                  strokeWidth="2"\r
                  strokeLinecap="round"\r
                  aria-hidden="true"\r
                >\r
                  <path d="M5 5l10 10M15 5 5 15" />\r
                </svg>\r
                <span>Close</span>\r
              </button>\r
            </div>\r
            <div ref={stageRef} className="cg-vt__stage" data-ready={ready || undefined}>\r
              <span className="cg-vt__art" data-tone={String(active % 5)} aria-hidden="true">\r
                {item.poster ? (\r
                  <img className="cg-vt__img" src={item.poster} alt="" />\r
                ) : (\r
                  <span className="cg-vt__mono">{initials(item.name)}</span>\r
                )}\r
              </span>\r
              {item.src && !failed && (\r
                <video\r
                  key={active}\r
                  ref={videoRef}\r
                  className="cg-vt__video"\r
                  controls\r
                  playsInline\r
                  preload="metadata"\r
                  poster={item.poster}\r
                  src={item.src}\r
                  aria-label={'Testimonial from ' + item.name}\r
                  onPlay={onPlay}\r
                  onLoadedData={() => setReady(true)}\r
                  onError={() => setFailed(true)}\r
                >\r
                  {item.captions && (\r
                    <track\r
                      kind="captions"\r
                      default\r
                      src={item.captions.src}\r
                      srcLang={item.captions.lang ?? 'en'}\r
                      label={item.captions.label ?? 'Captions'}\r
                    />\r
                  )}\r
                </video>\r
              )}\r
              {failed && (\r
                <p className="cg-vt__error" role="status">\r
                  This video could not be loaded. The transcript has every word.\r
                </p>\r
              )}\r
            </div>\r
            <div ref={asideRef} className="cg-vt__aside">\r
              <h3 id={nameId} className="cg-vt__d-name">\r
                {item.name}\r
              </h3>\r
              {item.role && <p className="cg-vt__role">{item.role}</p>}\r
              <blockquote className="cg-vt__d-quote">\r
                <p>“{item.quote}”</p>\r
              </blockquote>\r
              <div className="cg-vt__tools">\r
                {item.captions ? (\r
                  <button\r
                    type="button"\r
                    className="cg-vt__btn cg-vt__cc"\r
                    aria-pressed={captionsOn}\r
                    disabled={failed}\r
                    onClick={() => setCaptionsOn((c) => !c)}\r
                  >\r
                    <span className="cg-vt__cc-icon" aria-hidden="true">\r
                      CC\r
                    </span>\r
                    <span>Captions {captionsOn ? 'on' : 'off'}</span>\r
                  </button>\r
                ) : (\r
                  <p className="cg-vt__note">No captions file for this film. The transcript below has every word.</p>\r
                )}\r
                {playable.length > 1 && (\r
                  <span className="cg-vt__nav">\r
                    <button type="button" className="cg-vt__btn" onClick={() => step(-1)}>\r
                      <span aria-hidden="true">←</span> Previous<span className="cg-vt__sr">: {prevName}</span>\r
                    </button>\r
                    <button type="button" className="cg-vt__btn" onClick={() => step(1)}>\r
                      Next<span className="cg-vt__sr">: {nextName}</span> <span aria-hidden="true">→</span>\r
                    </button>\r
                  </span>\r
                )}\r
              </div>\r
              <div className="cg-vt__transcript">\r
                <p className="cg-vt__label">Transcript</p>\r
                <p className="cg-vt__transcript-text">{item.transcript ?? item.quote}</p>\r
              </div>\r
            </div>\r
          </div>\r
        )}\r
      </dialog>\r
    </section>\r
  );\r
}\r
`;export{e as default};