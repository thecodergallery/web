var e=`import { useEffect, useId, useRef, useState } from 'react';\r
import './WaitlistHero.css';\r
\r
/**\r
 * WaitlistHero — a full hero whose join form is printed on an admission\r
 * ticket blank. When the join succeeds the number prints into the blank and\r
 * the stub tears away. The number always comes from onJoin or the position\r
 * prop, never from the component.\r
 */\r
\r
const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\r
\r
/** @param {Record<string, any>} props */\r
export default function WaitlistHero({\r
  eyebrow = 'Sample waitlist',\r
  title = 'Get in before the doors open.',\r
  text = 'Leave your email and we will hold your place in line. One message when it is your turn, nothing in between.',\r
  points = ['One email when your turn comes', 'No card needed to join', 'Leave the list with one click'],\r
  label = 'Email address',\r
  placeholder = 'you@example.com',\r
  buttonLabel = 'Join the waitlist',\r
  loadingLabel = 'Saving your place…',\r
  retryLabel = 'Try again',\r
  note = 'We only use it to tell you when you are in.',\r
  invalidText = 'Enter an email address like name@example.com.',\r
  errorText = 'We could not save your place. Check your connection and try again.',\r
  onJoin,\r
  status,\r
  position,\r
  email,\r
  samplePosition = 1284,\r
  sampleResult = 'success',\r
  ticketTitle = 'Early access',\r
  ticketText = 'Keep this number. We will email you when it comes up.',\r
  noNumberText = 'Your number will arrive by email.',\r
  stubLabel = 'Admit one',\r
  locale = 'en-US',\r
  height,\r
  theme = 'dark',\r
  accent = '#C9D3DF',\r
  decoration = 'default',\r
  className = '',\r
}) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const fieldId = uid + '-email';\r
  const msgId = uid + '-msg';\r
  const [value, setValue] = useState('');\r
  const [local, setLocal] = useState('idle');\r
  const [localPos, setLocalPos] = useState(undefined);\r
  const [joined, setJoined] = useState('');\r
  const [sample, setSample] = useState(false);\r
  const [invalid, setInvalid] = useState(false);\r
  const [announce, setAnnounce] = useState('');\r
  const busy = useRef(false);\r
  const mounted = useRef(false);\r
  const timer = useRef(0);\r
  const focusAfter = useRef(null);\r
  const fieldRef = useRef(null);\r
  const ticketHeadRef = useRef(null);\r
\r
  const state = status ?? local;\r
  const controlled = status !== undefined;\r
  const rawPos = position ?? localPos;\r
  const shownPos = rawPos !== undefined && Number.isFinite(rawPos) ? Math.max(0, Math.round(rawPos)) : undefined;\r
  const isSample = sample && position === undefined;\r
  const shownEmail = email ?? joined;\r
  const done = state === 'success';\r
  const loading = state === 'loading';\r
\r
  useEffect(() => {\r
    mounted.current = true;\r
    return () => {\r
      mounted.current = false;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  // Move focus to what replaced the control the visitor used, so it is never lost.\r
  useEffect(() => {\r
    if (focusAfter.current === 'ticket' && done) ticketHeadRef.current?.focus();\r
    if (focusAfter.current === 'field' && !done) fieldRef.current?.focus();\r
    focusAfter.current = null;\r
  });\r
\r
  const say = (msg) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));\r
  const format = (n) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);\r
\r
  const sampleJoin = () =>\r
    new Promise((resolve, reject) => {\r
      timer.current = window.setTimeout(() => {\r
        if (sampleResult === 'error') reject(new Error('Sample error'));\r
        else resolve({ position: samplePosition });\r
      }, 1100);\r
    });\r
\r
  const submit = async (e) => {\r
    e.preventDefault();\r
    if (busy.current || loading || done) return;\r
    const addr = value.trim();\r
    if (!EMAIL.test(addr)) {\r
      setInvalid(true);\r
      fieldRef.current?.focus();\r
      say(invalidText);\r
      return;\r
    }\r
    setInvalid(false);\r
    busy.current = true;\r
    setLocal('loading');\r
    say(loadingLabel);\r
    try {\r
      const res = onJoin ? await onJoin(addr) : await sampleJoin();\r
      if (!mounted.current) return;\r
      const n = res && typeof res.position === 'number' && Number.isFinite(res.position) ? res.position : undefined;\r
      setLocalPos(n);\r
      setSample(!onJoin);\r
      setJoined(addr);\r
      setLocal('success');\r
      focusAfter.current = 'ticket';\r
      say(\r
        n !== undefined\r
          ? 'You are on the list. Your number is ' + format(Math.max(0, Math.round(n))) + '.'\r
          : 'You are on the list. ' + noNumberText,\r
      );\r
    } catch {\r
      if (!mounted.current) return;\r
      setLocal('error');\r
      say(errorText);\r
    } finally {\r
      busy.current = false;\r
    }\r
  };\r
\r
  const reset = () => {\r
    setLocal('idle');\r
    setLocalPos(undefined);\r
    setSample(false);\r
    setValue('');\r
    focusAfter.current = 'field';\r
    say('Ready for another email.');\r
  };\r
\r
  const message = invalid ? invalidText : state === 'error' ? errorText : note;\r
  const problem = invalid || state === 'error';\r
  const vars = { '--wl-accent-prop': accent, minHeight: height };\r
\r
  return (\r
    <section\r
      className={'cg-wl ' + className}\r
      data-theme={theme}\r
      data-decoration={decoration}\r
      style={vars}\r
      aria-labelledby={titleId}\r
    >\r
      <div className="cg-wl__glow" aria-hidden="true" />\r
      <div className="cg-wl__inner">\r
        <div className="cg-wl__grid">\r
          <div className="cg-wl__copy">\r
            {eyebrow && <p className="cg-wl__eyebrow">{eyebrow}</p>}\r
            <h1 id={titleId} className="cg-wl__title">\r
              {title}\r
            </h1>\r
            {text && <p className="cg-wl__text">{text}</p>}\r
            {points.length > 0 && (\r
              <ul className="cg-wl__points">\r
                {points.map((p, i) => (\r
                  <li key={i}>{p}</li>\r
                ))}\r
              </ul>\r
            )}\r
          </div>\r
\r
          <div className="cg-wl__holder">\r
            <div className="cg-wl__ticket" data-state={state}>\r
              <div className="cg-wl__main">\r
                <div className="cg-wl__faces">\r
                  <form\r
                    className="cg-wl__face cg-wl__face--form"\r
                    onSubmit={submit}\r
                    noValidate\r
                    aria-busy={loading}\r
                    inert={done}\r
                  >\r
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>\r
                    <p className="cg-wl__no" aria-hidden="true">\r
                      <span className="cg-wl__no-mark">No.</span>\r
                      <span className="cg-wl__blank" />\r
                    </p>\r
                    <label htmlFor={fieldId} className="cg-wl__label">\r
                      {label}\r
                    </label>\r
                    <div className="cg-wl__row">\r
                      <input\r
                        ref={fieldRef}\r
                        id={fieldId}\r
                        name="email"\r
                        type="email"\r
                        className="cg-wl__input"\r
                        autoComplete="email"\r
                        inputMode="email"\r
                        spellCheck={false}\r
                        placeholder={placeholder}\r
                        value={value}\r
                        readOnly={loading}\r
                        aria-invalid={invalid || undefined}\r
                        aria-describedby={msgId}\r
                        onChange={(e) => {\r
                          setValue(e.target.value);\r
                          if (invalid) setInvalid(false);\r
                          if (local === 'error') setLocal('idle');\r
                        }}\r
                      />\r
                      <button\r
                        type="submit"\r
                        className="cg-wl__button"\r
                        aria-disabled={loading || undefined}\r
                        data-busy={loading || undefined}\r
                      >\r
                        <span className="cg-wl__spin" aria-hidden="true" />\r
                        <span>{loading ? loadingLabel : state === 'error' ? retryLabel : buttonLabel}</span>\r
                      </button>\r
                    </div>\r
                    <p id={msgId} className="cg-wl__msg" data-problem={problem || undefined}>\r
                      {problem && (\r
                        <span className="cg-wl__bang" aria-hidden="true">\r
                          !\r
                        </span>\r
                      )}\r
                      <span>{message}</span>\r
                    </p>\r
                  </form>\r
\r
                  <div className="cg-wl__face cg-wl__face--done" inert={!done}>\r
                    <p className="cg-wl__kicker">{stubLabel + ' · ' + ticketTitle}</p>\r
                    <h2 ref={ticketHeadRef} tabIndex={-1} className="cg-wl__done-title">\r
                      {shownPos !== undefined ? 'Your place in line' : 'You are on the list'}\r
                    </h2>\r
                    {shownPos !== undefined && (\r
                      <p className="cg-wl__no cg-wl__no--big">\r
                        <span className="cg-wl__no-mark">No.</span>\r
                        <span className="cg-wl__digits">{format(shownPos)}</span>\r
                      </p>\r
                    )}\r
                    {shownEmail && (\r
                      <p className="cg-wl__for">\r
                        Reserved for <strong>{shownEmail}</strong>\r
                      </p>\r
                    )}\r
                    <p className="cg-wl__ticket-text">{shownPos !== undefined ? ticketText : noNumberText}</p>\r
                    {(isSample || !controlled) && (\r
                      <div className="cg-wl__after">\r
                        {isSample && <span className="cg-wl__sample">Sample number</span>}\r
                        {!controlled && (\r
                          <button type="button" className="cg-wl__again" onClick={reset}>\r
                            Use a different email\r
                          </button>\r
                        )}\r
                      </div>\r
                    )}\r
                  </div>\r
                </div>\r
                <span className="cg-wl__progress" aria-hidden="true" />\r
              </div>\r
              <div className="cg-wl__stub" aria-hidden="true">\r
                <span className="cg-wl__stub-label">{stubLabel}</span>\r
                <span className="cg-wl__stub-mark" />\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p className="cg-wl__sr" role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};