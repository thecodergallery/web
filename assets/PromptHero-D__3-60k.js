var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';\r
import './PromptHero.css';\r
\r
export interface PromptSuggestion {\r
  /** Typed into the box by the demo, and put there when the chip is clicked. */\r
  prompt: string;\r
  /** Short chip text. Defaults to the prompt. */\r
  label?: string;\r
  /** Sample reply shown in the preview panel. Written in advance, not generated. */\r
  reply?: string;\r
}\r
\r
/**\r
 * PromptHero — a full hero with a big headline and an AI-style prompt box.\r
 * While nobody is using it, sample prompts type themselves in one character\r
 * at a time and a sample reply answers below, joined by a crimson elbow line.\r
 * The demo stops for good the moment the visitor focuses the box.\r
 */\r
export interface PromptHeroProps {\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Visible label of the prompt box. */\r
  label?: string;\r
  placeholder?: string;\r
  submitLabel?: string;\r
  /** Sample prompts with their sample replies. The built-in ones are sample data. */\r
  suggestions?: PromptSuggestion[];\r
  /** How many suggestions show as chips (the demo cycles through all of them). */\r
  chipCount?: number;\r
  chipsLabel?: string;\r
  /** Badge on the preview panel. */\r
  previewLabel?: string;\r
  previewNote?: string;\r
  /** Type the suggestions in by themselves while the box is idle. */\r
  autoType?: boolean;\r
  /** Milliseconds per typed character. */\r
  typeSpeed?: number;\r
  /** Called with the trimmed prompt when the visitor sends it. */\r
  onSubmit?: (prompt: string) => void;\r
  /** Line under the sent prompt. Defaults to a note that depends on onSubmit. */\r
  sentText?: string;\r
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample prompts and replies: written in advance to show the idea. Replace them. */\r
const SAMPLE_SUGGESTIONS: PromptSuggestion[] = [\r
  {\r
    prompt: 'Draft a friendly reminder for an unpaid invoice',\r
    label: 'Invoice reminder',\r
    reply: 'Hi Sam, a quick nudge on invoice 1042, which was due last Friday. If it is already on its way, thank you and please ignore this. If something is holding it up, tell me and we will sort it out together.',\r
  },\r
  {\r
    prompt: 'Turn these meeting notes into three action items',\r
    label: 'Meeting notes',\r
    reply: '1. Mira sends the revised quote by Thursday. 2. Joel books the venue walkthrough. 3. Everyone reads the brand draft before the Monday call.',\r
  },\r
  {\r
    prompt: 'Explain what a CDN does in one sentence',\r
    label: 'Explain a CDN',\r
    reply: 'A CDN keeps copies of your site on servers around the world, so every visitor loads it from one nearby and pages open faster.',\r
  },\r
  {\r
    prompt: 'Suggest three names for a neighbourhood bakery',\r
    label: 'Name a bakery',\r
    reply: 'Second Rise, Crumb & Corner, The Morning Loaf. Check your local business register before you fall for one.',\r
  },\r
];\r
\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const readMotion = () => window.matchMedia(MOTION).matches;\r
const watchMotion = (update: () => void) => {\r
  const media = window.matchMedia(MOTION);\r
  media.addEventListener('change', update);\r
  return () => media.removeEventListener('change', update);\r
};\r
\r
const HOLD = 2600;\r
\r
export default function PromptHero({\r
  eyebrow = 'Sample AI assistant',\r
  title = 'Ask for the thing you actually need.',\r
  text = 'Describe a task in your own words and get a first draft back in seconds. Start typing, or pick one of the examples.',\r
  label = 'Your prompt',\r
  placeholder = 'Describe what you need…',\r
  submitLabel = 'Send',\r
  suggestions = SAMPLE_SUGGESTIONS,\r
  chipCount = 4,\r
  chipsLabel = 'Try an example',\r
  previewLabel = 'Sample reply',\r
  previewNote = 'Written in advance to show the idea, not generated.',\r
  autoType = true,\r
  typeSpeed = 38,\r
  onSubmit,\r
  sentText,\r
  height,\r
  theme = 'dark',\r
  accent = '#FF4D5E',\r
  decoration = 'default',\r
  className = '',\r
}: PromptHeroProps) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const fieldId = uid + '-field';\r
  const hintId = uid + '-hint';\r
  const list = useMemo(() => suggestions.filter((s) => s.prompt.trim() !== ''), [suggestions]);\r
  const chips = list.slice(0, Math.max(0, chipCount));\r
  const first = list[0];\r
  const canAnimate = autoType && list.length > 1;\r
\r
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);\r
  const [value, setValue] = useState('');\r
  const [stopped, setStopped] = useState(false);\r
  const [paused, setPaused] = useState(false);\r
  const [sent, setSent] = useState<string | null>(null);\r
  const [empty, setEmpty] = useState(false);\r
  const [announce, setAnnounce] = useState('');\r
\r
  const rootRef = useRef<HTMLElement>(null);\r
  const fieldRef = useRef<HTMLTextAreaElement>(null);\r
  const ghostRef = useRef<HTMLSpanElement>(null);\r
  const repliesRef = useRef<HTMLDivElement>(null);\r
  const caretToEnd = useRef(false);\r
  const pendingReply = useRef<number | null>(null);\r
  const kick = useRef<() => void>(() => {});\r
  const opts = useRef({ paused, stopped, reduced, speed: typeSpeed });\r
\r
  useEffect(() => {\r
    opts.current = { paused, stopped, reduced, speed: Math.max(10, typeSpeed) };\r
    kick.current();\r
  });\r
\r
  // Shows reply k in the preview stack. All replies share one grid cell, so the panel never changes height.\r
  const showReply = (k: number) => {\r
    const box = repliesRef.current;\r
    if (!box) return;\r
    for (const el of Array.from(box.children)) {\r
      if (!(el instanceof HTMLElement) || el.dataset['k'] === undefined) continue;\r
      if (el.dataset['k'] === String(k)) el.dataset['on'] = '';\r
      else delete el.dataset['on'];\r
    }\r
    box.dataset['phase'] = 'answer';\r
  };\r
\r
  // After a chip: caret after the placed text, and its reply in the panel (the panel may have just come back).\r
  useLayoutEffect(() => {\r
    const field = fieldRef.current;\r
    if (caretToEnd.current && field) {\r
      caretToEnd.current = false;\r
      field.setSelectionRange(field.value.length, field.value.length);\r
    }\r
    if (pendingReply.current !== null && repliesRef.current) {\r
      showReply(pendingReply.current);\r
      pendingReply.current = null;\r
    }\r
  });\r
\r
  // The demo: type, answer, hold, erase, next. Timers run only on screen, with the tab visible, not paused.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !canAnimate) return undefined;\r
    let timer = 0;\r
    let onScreen = false;\r
    let i = 0;\r
    let pos = list[0]?.prompt.length ?? 0;\r
    let phase: 'type' | 'hold' | 'erase' = 'hold';\r
    let answered = 0;\r
\r
    const write = () => {\r
      const ghost = ghostRef.current;\r
      if (ghost) ghost.textContent = (list[i]?.prompt ?? '').slice(0, pos);\r
    };\r
    const setPhase = (p: string) => {\r
      const box = repliesRef.current;\r
      if (box) box.dataset['phase'] = p;\r
    };\r
    const running = () => {\r
      const o = opts.current;\r
      return onScreen && !document.hidden && !o.paused && !o.stopped && !o.reduced;\r
    };\r
    const stop = () => {\r
      window.clearTimeout(timer);\r
      timer = 0;\r
    };\r
    const step = () => {\r
      timer = 0;\r
      if (!running()) return;\r
      const prompt = list[i]?.prompt ?? '';\r
      const speed = opts.current.speed;\r
      let wait = speed;\r
      if (phase === 'type') {\r
        pos = Math.min(prompt.length, pos + 1);\r
        write();\r
        if (pos >= prompt.length) {\r
          answered = i;\r
          showReply(i);\r
          phase = 'hold';\r
          wait = HOLD;\r
        } else {\r
          const ch = prompt[pos - 1] ?? '';\r
          wait = ch === ' ' ? speed * 1.7 : /[.,;:!?]/.test(ch) ? speed * 5 : speed;\r
        }\r
      } else if (phase === 'hold') {\r
        phase = 'erase';\r
        setPhase('clear');\r
        wait = 240;\r
      } else {\r
        pos = Math.max(0, pos - Math.ceil(prompt.length / 16));\r
        write();\r
        if (pos === 0) {\r
          i = (i + 1) % list.length;\r
          phase = 'type';\r
          setPhase('thinking');\r
          wait = 420;\r
        } else wait = 24;\r
      }\r
      timer = window.setTimeout(step, wait);\r
    };\r
    const sync = () => {\r
      const o = opts.current;\r
      if (o.stopped) {\r
        stop();\r
        showReply(answered);\r
        return;\r
      }\r
      if (o.reduced) {\r
        // Reduced motion: the first suggestion, fully typed, and its reply. Nothing moves.\r
        stop();\r
        i = 0;\r
        pos = list[0]?.prompt.length ?? 0;\r
        phase = 'hold';\r
        answered = 0;\r
        write();\r
        showReply(0);\r
        return;\r
      }\r
      if (running()) {\r
        if (!timer) timer = window.setTimeout(step, phase === 'hold' ? HOLD : 80);\r
      } else stop();\r
    };\r
    kick.current = sync;\r
\r
    const io = new IntersectionObserver((entries) => {\r
      for (const e of entries) onScreen = e.isIntersecting;\r
      sync();\r
    });\r
    // Start from a clean first suggestion (also after the list changes).\r
    if (!opts.current.stopped) {\r
      write();\r
      showReply(0);\r
    }\r
    io.observe(root);\r
    document.addEventListener('visibilitychange', sync);\r
    // A value the browser restored counts as the visitor's own text.\r
    if (fieldRef.current?.value) {\r
      opts.current.stopped = true;\r
      setStopped(true);\r
    }\r
    sync();\r
    return () => {\r
      stop();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', sync);\r
      kick.current = () => {};\r
    };\r
  }, [list, canAnimate]);\r
\r
  const takeOver = () => {\r
    if (opts.current.stopped) return;\r
    opts.current.stopped = true;\r
    setStopped(true);\r
    kick.current();\r
  };\r
\r
  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));\r
\r
  const pick = (k: number) => {\r
    const s = list[k];\r
    if (!s) return;\r
    takeOver();\r
    setValue(s.prompt);\r
    setSent(null);\r
    setEmpty(false);\r
    pendingReply.current = k;\r
    showReply(k);\r
    caretToEnd.current = true;\r
    fieldRef.current?.focus();\r
    say('Example added to the prompt box.');\r
  };\r
\r
  const submit = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    const prompt = value.trim();\r
    takeOver();\r
    if (!prompt) {\r
      setEmpty(true);\r
      fieldRef.current?.focus();\r
      say('Type a prompt first.');\r
      return;\r
    }\r
    onSubmit?.(prompt);\r
    setSent(prompt);\r
    setValue('');\r
    setEmpty(false);\r
    say('Prompt sent.');\r
  };\r
\r
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {\r
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;\r
    e.preventDefault();\r
    e.currentTarget.form?.requestSubmit();\r
  };\r
\r
  const ghost = !stopped && first !== undefined;\r
  const live = canAnimate && !stopped && !reduced;\r
  const note = sentText ?? (onSubmit ? 'Sent. Your app takes it from here.' : 'Sample mode: nothing was sent anywhere. Pass onSubmit to handle prompts.');\r
  const vars = { '--ph-accent-prop': accent, minHeight: height } as CSSProperties;\r
\r
  return (\r
    <section ref={rootRef} className={'cg-ph ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <div className="cg-ph__glow" aria-hidden="true" />\r
      <div className="cg-ph__inner">\r
        <div className="cg-ph__grid">\r
          <header className="cg-ph__head">\r
            {eyebrow && <p className="cg-ph__eyebrow">{eyebrow}</p>}\r
            <h1 id={titleId} className="cg-ph__title">\r
              {title}\r
              <span className="cg-ph__caret" aria-hidden="true" />\r
            </h1>\r
            {text && <p className="cg-ph__text">{text}</p>}\r
          </header>\r
\r
          <form className="cg-ph__form" onSubmit={submit}>\r
            <div className="cg-ph__bar">\r
              <label htmlFor={fieldId} className="cg-ph__label">\r
                {label}\r
              </label>\r
              {live ? (\r
                <button type="button" className="cg-ph__pause" data-paused={paused || undefined} onClick={() => setPaused((p) => !p)}>\r
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">\r
                    {paused ? <path d="M4 2.5v11l9-5.5z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}\r
                  </svg>\r
                  <span>{paused ? 'Resume typing' : 'Pause typing'}</span>\r
                </button>\r
              ) : (\r
                <span className="cg-ph__state">{stopped ? 'Your turn' : ghost ? 'Example' : ''}</span>\r
              )}\r
            </div>\r
            <div className="cg-ph__field" data-ghost={ghost || undefined}>\r
              <textarea\r
                ref={fieldRef}\r
                id={fieldId}\r
                name="prompt"\r
                className="cg-ph__input"\r
                rows={3}\r
                placeholder={placeholder}\r
                value={value}\r
                aria-describedby={hintId}\r
                aria-invalid={empty || undefined}\r
                onFocus={takeOver}\r
                onPointerDown={takeOver}\r
                onChange={(e) => {\r
                  takeOver();\r
                  setValue(e.target.value);\r
                  if (empty) setEmpty(false);\r
                }}\r
                onKeyDown={onKeyDown}\r
              />\r
              {ghost && first !== undefined && (\r
                <div className="cg-ph__ghost" aria-hidden="true">\r
                  <span ref={ghostRef}>{first.prompt}</span>\r
                  <span className="cg-ph__cursor" />\r
                </div>\r
              )}\r
            </div>\r
            <div className="cg-ph__foot">\r
              <p id={hintId} className="cg-ph__hint" data-error={empty || undefined}>\r
                {empty ? 'Type a prompt first.' : 'Enter to send, Shift + Enter for a new line.'}\r
              </p>\r
              <button type="submit" className="cg-ph__send">\r
                <span>{submitLabel}</span>\r
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                  <path d="M10 16V4M5 9l5-5 5 5" />\r
                </svg>\r
              </button>\r
            </div>\r
          </form>\r
\r
          {chips.length > 0 && (\r
            <div className="cg-ph__chips" role="group" aria-labelledby={uid + '-chips'}>\r
              <p id={uid + '-chips'} className="cg-ph__chips-title">\r
                {chipsLabel}\r
              </p>\r
              <ul className="cg-ph__chip-list">\r
                {chips.map((s, k) => (\r
                  <li key={k}>\r
                    <button type="button" className="cg-ph__chip" onClick={() => pick(k)}>\r
                      <span className="cg-ph__num" aria-hidden="true">\r
                        {String(k + 1).padStart(2, '0')}\r
                      </span>\r
                      <span className="cg-ph__chip-text">{s.label ?? s.prompt}</span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          )}\r
\r
          <figure className="cg-ph__preview" aria-labelledby={uid + '-cap'}>\r
            <figcaption id={uid + '-cap'} className="cg-ph__cap">\r
              <span className="cg-ph__badge">{sent !== null ? 'Sent' : previewLabel}</span>\r
              <span className="cg-ph__note">{sent !== null ? note : previewNote}</span>\r
            </figcaption>\r
            {sent !== null ? (\r
              <div className="cg-ph__sent">\r
                <p className="cg-ph__ask">You asked</p>\r
                <p className="cg-ph__reply-text">{sent}</p>\r
              </div>\r
            ) : first === undefined ? (\r
              <p className="cg-ph__reply-text cg-ph__empty">Replies show up here once you ask something.</p>\r
            ) : (\r
              <div ref={repliesRef} className="cg-ph__replies">\r
                {list.map((s, k) => (\r
                  <div key={k} className="cg-ph__reply" data-k={k} data-on={k === 0 ? '' : undefined}>\r
                    <p className="cg-ph__ask">\r
                      <span className="cg-ph__sr">Prompt: </span>\r
                      {s.prompt}\r
                    </p>\r
                    <p className="cg-ph__reply-text">{s.reply ?? 'No sample reply was written for this prompt.'}</p>\r
                  </div>\r
                ))}\r
                <p className="cg-ph__thinking" aria-hidden="true">\r
                  <span className="cg-ph__dots" />\r
                  Writing a sample reply\r
                </p>\r
              </div>\r
            )}\r
          </figure>\r
        </div>\r
      </div>\r
      <p className="cg-ph__sr" role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};