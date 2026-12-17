var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
export interface WaitlistJoinResult {\r
  /** The visitor's place in line, from your backend. */\r
  position: number;\r
}\r
\r
export type WaitlistStatus = 'idle' | 'loading' | 'error' | 'success';\r
\r
/**\r
 * WaitlistHero — a full hero whose join form is printed on an admission\r
 * ticket blank. When the join succeeds the number prints into the blank and\r
 * the stub tears away. The number always comes from onJoin or the position\r
 * prop, never from the component.\r
 */\r
export interface WaitlistHeroProps {\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** Short promises listed under the text. */\r
  points?: string[];\r
  /** Visible label of the email field. */\r
  label?: string;\r
  placeholder?: string;\r
  buttonLabel?: string;\r
  loadingLabel?: string;\r
  retryLabel?: string;\r
  /** Quiet line under the field. */\r
  note?: string;\r
  invalidText?: string;\r
  errorText?: string;\r
  /** Called with the trimmed email. Resolve with { position } to print it; throw to show the error state. */\r
  onJoin?: (email: string) => Promise<WaitlistJoinResult | void> | WaitlistJoinResult | void;\r
  /** Controlled state. Omit to let the component manage it. */\r
  status?: WaitlistStatus;\r
  /** Controlled place in line, shown on the ticket. */\r
  position?: number;\r
  /** Email shown on the ticket when status is controlled. */\r
  email?: string;\r
  /** Only without onJoin: the sample number the demo prints (labelled as a sample). */\r
  samplePosition?: number;\r
  /** Only without onJoin: make the demo join succeed or fail. */\r
  sampleResult?: 'success' | 'error';\r
  ticketTitle?: string;\r
  ticketText?: string;\r
  /** Ticket text when no position came back. */\r
  noNumberText?: string;\r
  stubLabel?: string;\r
  /** Locale for the number, e.g. 'de-DE'. Fixed so server and browser agree. */\r
  locale?: string;\r
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/wl grid content-center relative isolate overflow-clip box-border w-full py-[clamp(40px,8vw,104px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--wl-bg)] text-[color:var(--wl-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--wl-accent:var(--cg-accent,var(--wl-accent-prop,#c9d3df))] [--wl-on-accent:var(--cg-accent-text,var(--cg-ink,#17191e))] [--wl-focus:var(--cg-focus,var(--wl-accent))] [--wl-paper:var(--cg-paper,#f0ebdf)] [--wl-paper-ink:var(--cg-ink,#17191e)] [--wl-paper-muted:color-mix(in_oklab,var(--wl-paper-ink)_70%,var(--wl-paper))] [--wl-paper-line:color-mix(in_oklab,var(--wl-paper-ink)_55%,var(--wl-paper))] [--wl-paper-focus:var(--cg-focus,var(--wl-paper-ink))] [--wl-error:#a3221b] data-[theme=dark]:[--wl-bg:var(--cg-bg,#0c0e12)] data-[theme=dark]:[--wl-fg:var(--cg-fg,#eef1f5)] data-[theme=dark]:[--wl-muted:var(--cg-muted,#a1a9b4)] data-[theme=dark]:[--wl-border:var(--cg-border,#2a3039)] data-[theme=dark]:[--wl-shadow:0_34px_70px_-34px_rgb(0_0_0/0.85)] data-[theme=light]:[--wl-bg:var(--cg-bg,#eef0f3)] data-[theme=light]:[--wl-fg:var(--cg-fg,#14171c)] data-[theme=light]:[--wl-muted:var(--cg-muted,#555d68)] data-[theme=light]:[--wl-border:var(--cg-border,#cfd5dd)] data-[theme=light]:[--wl-shadow:0_34px_70px_-40px_rgb(20_30_50/0.4)]",\r
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(38%_46%_at_74%_52%,color-mix(in_oklab,var(--wl-accent)_18%,transparent),transparent_72%),repeating-radial-gradient(circle_at_74%_52%,transparent_0_46px,color-mix(in_oklab,var(--wl-fg)_6%,transparent)_46px_47px)] [mask-image:radial-gradient(60%_70%_at_74%_52%,#000_30%,transparent_75%)] group-data-[decoration=none]/wl:hidden forced-colors:hidden",\r
  inner: "@container/wl w-full max-w-[1200px] mx-auto",\r
  grid: "grid grid-cols-[minmax(0,1fr)] gap-10 items-center @min-[860px]/wl:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] @min-[860px]/wl:gap-14",\r
  copy: "min-w-0",\r
  eyebrow: "inline-flex items-center gap-2.5 m-0 mb-5 text-[color:var(--wl-muted)] [font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.16em] uppercase [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-[22px] before:h-0 before:border-t-2 before:border-dashed before:border-[color:var(--wl-accent)]",\r
  title: "m-0 max-w-[13ch] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(38px,7.6cqi,92px)] font-bold leading-[0.98] tracking-[-0.04em] [text-wrap:balance] [overflow-wrap:anywhere]",\r
  text: "max-w-[48ch] mt-[22px] mb-0 mx-0 text-[color:var(--wl-muted)] text-[length:clamp(16px,2cqi,19px)] leading-[1.6] [overflow-wrap:anywhere]",\r
  points: "grid gap-2.5 mt-7 mb-0 mx-0 p-0 list-none text-[15px] leading-[1.45] [&>li]:flex [&>li]:gap-3 [&>li]:min-w-0 [&>li]:[overflow-wrap:anywhere] [&>li]:before:content-[''] [&>li]:before:flex-none [&>li]:before:w-3.5 [&>li]:before:h-0 [&>li]:before:mt-[0.72em] [&>li]:before:border-t-2 [&>li]:before:border-dashed [&>li]:before:border-[color:var(--wl-accent)]",\r
  holder: "@container/ticket min-w-0",\r
  ticket: "group/t grid grid-cols-[minmax(0,1fr)] text-[color:var(--wl-paper-ink)] @min-[500px]/ticket:grid-cols-[minmax(0,1fr)_96px] @min-[860px]/wl:[transform:rotate(-1.2deg)]",\r
  main: "relative min-w-0 overflow-hidden pt-6 px-[clamp(18px,6cqi,32px)] pb-7 border border-b-0 border-[color:var(--wl-paper-line)] rounded-[18px_18px_0_0] bg-[color:var(--wl-paper)] [box-shadow:var(--wl-shadow)] @min-[500px]/ticket:border-b @min-[500px]/ticket:border-r-0 @min-[500px]/ticket:rounded-[18px_0_0_18px] forced-colors:border-[CanvasText]",\r
  stub: "relative flex items-center justify-between gap-4 min-h-16 py-3.5 px-[clamp(18px,6cqi,32px)] border border-t-0 border-[color:var(--wl-paper-line)] rounded-[0_0_18px_18px] [background:repeating-linear-gradient(90deg,var(--wl-paper-line)_0_7px,transparent_7px_12px)_top/100%_2px_no-repeat,var(--wl-accent)] text-[color:var(--wl-on-accent)] [box-shadow:var(--wl-shadow)] origin-top-left motion-safe:[transition:transform_.7s_cubic-bezier(.3,1.5,.5,1)] before:content-[''] before:absolute before:-top-[11px] before:-left-[11px] before:size-5 before:rounded-full before:bg-[color:var(--wl-bg)] after:content-[''] after:absolute after:-top-[11px] after:-right-[11px] after:size-5 after:rounded-full after:bg-[color:var(--wl-bg)] @max-[500px]/ticket:group-data-[state=success]/t:[transform:translate(6px,12px)_rotate(-3deg)] @min-[500px]/ticket:flex-col @min-[500px]/ticket:py-6 @min-[500px]/ticket:px-0 @min-[500px]/ticket:border-t @min-[500px]/ticket:border-l-0 @min-[500px]/ticket:rounded-[0_18px_18px_0] @min-[500px]/ticket:[background:repeating-linear-gradient(180deg,var(--wl-paper-line)_0_7px,transparent_7px_12px)_left/2px_100%_no-repeat,var(--wl-accent)] @min-[500px]/ticket:after:top-auto @min-[500px]/ticket:after:-bottom-[11px] @min-[500px]/ticket:after:right-auto @min-[500px]/ticket:after:-left-[11px] @min-[500px]/ticket:group-data-[state=success]/t:[transform:translate(14px,6px)_rotate(6deg)] forced-colors:border-[CanvasText]",\r
  stubLabel: "min-w-0 [font:700_13px/1.2_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.24em] uppercase [overflow-wrap:anywhere] @min-[500px]/ticket:[writing-mode:vertical-rl] @min-[500px]/ticket:[transform:rotate(180deg)]",\r
  stubMark: "flex-none w-16 h-7 opacity-85 [background:repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_5px,transparent_5px_9px)] @min-[500px]/ticket:w-7 @min-[500px]/ticket:h-16 @min-[500px]/ticket:[background:repeating-linear-gradient(180deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_5px,transparent_5px_9px)] forced-colors:[forced-color-adjust:none] forced-colors:[background:repeating-linear-gradient(90deg,CanvasText_0_2px,transparent_2px_5px)]",\r
  faces: "grid",\r
  face: "[grid-area:1/1] min-w-0",\r
  faceForm: "motion-safe:[transition:opacity_.35s_ease,transform_.5s_cubic-bezier(.2,.9,.2,1),visibility_0s_linear_0s] group-data-[state=success]/t:invisible group-data-[state=success]/t:opacity-0 group-data-[state=success]/t:[transform:translateY(-12px)] motion-safe:group-data-[state=success]/t:[transition-delay:0s,0s,.5s]",\r
  faceDone: "motion-safe:[transition:opacity_.35s_ease,transform_.5s_cubic-bezier(.2,.9,.2,1),visibility_0s_linear_.5s] invisible opacity-0 [transform:translateY(12px)] group-data-[state=success]/t:visible group-data-[state=success]/t:opacity-100 group-data-[state=success]/t:[transform:none] motion-safe:group-data-[state=success]/t:[transition-delay:0s,0s,0s]",\r
  kicker: "m-0 mb-3.5 text-[color:var(--wl-paper-muted)] [font:600_11px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.18em] uppercase [overflow-wrap:anywhere]",\r
  no: "flex flex-wrap items-baseline gap-[0.2em] m-0 mb-[18px] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,9cqi,52px)] font-bold leading-none tracking-[-0.03em]",\r
  noMark: "text-[0.42em] tracking-normal text-[color:var(--wl-paper-muted)]",\r
  blank: "inline-block w-[4.2em] max-w-[70%] h-[0.09em] [background:repeating-linear-gradient(90deg,var(--wl-paper-line)_0_0.62em,transparent_0.62em_0.9em)] forced-colors:[forced-color-adjust:none] forced-colors:[background:repeating-linear-gradient(90deg,CanvasText_0_2px,transparent_2px_5px)]",\r
  noBig: "mt-1 mb-3.5 text-[length:clamp(48px,17cqi,112px)] leading-[0.92]",\r
  digits: "inline-block min-w-0 tabular-nums [overflow-wrap:anywhere] origin-[0_80%] opacity-0 [transform:scale(1.35)] motion-safe:[transition:transform_.6s_cubic-bezier(.2,1.4,.4,1)_.18s,opacity_.3s_ease_.18s] group-data-[state=success]/t:opacity-100 group-data-[state=success]/t:[transform:none]",\r
  label: "block mb-2 text-[14px] font-semibold [overflow-wrap:anywhere]",\r
  row: "flex flex-wrap gap-2.5",\r
  input: "flex-[999_1_13em] min-w-0 min-h-[50px] px-4 py-0 border border-[color:var(--wl-paper-line)] rounded-xl bg-[color-mix(in_oklab,var(--wl-paper)_35%,#ffffff)] text-[color:var(--wl-paper-ink)] [font:inherit] text-[16px] placeholder:text-[color:var(--wl-paper-muted)] placeholder:opacity-100 aria-[invalid=true]:border-[color:var(--wl-error)] aria-[invalid=true]:[box-shadow:inset_0_0_0_1px_var(--wl-error)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--wl-paper-focus)] forced-colors:border-[CanvasText]",\r
  button: "group/b flex-[1_1_auto] inline-flex items-center justify-center gap-2.5 min-h-[50px] px-[22px] py-0 border border-[color:var(--wl-paper-ink)] rounded-xl bg-[color:var(--wl-paper-ink)] text-[color:var(--wl-paper)] [font:inherit] text-[16px] font-[650] cursor-pointer [transition:transform_.2s_ease] active:[transform:translateY(1px)] data-[busy]:cursor-progress focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--wl-paper-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText]",\r
  spin: "hidden flex-none size-4 border-2 border-current border-r-transparent rounded-full animate-spin [animation-duration:.9s] group-data-[busy]/b:block motion-reduce:animate-none motion-reduce:border-r-current motion-reduce:border-dotted",\r
  msg: "flex gap-2 min-h-[1.45em] mt-3 mb-0 mx-0 text-[color:var(--wl-paper-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere] data-[problem]:text-[color:var(--wl-error)] data-[problem]:font-semibold forced-colors:data-[problem]:text-[CanvasText]",\r
  bang: "inline-grid place-items-center flex-none size-[1.3em] mt-[0.08em] rounded-full bg-[color:var(--wl-error)] text-white text-[12px] font-bold leading-none forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText] forced-colors:text-[Canvas]",\r
  progress: "absolute left-0 right-0 bottom-0 h-[3px] bg-[color:var(--wl-paper-ink)] [transform:scaleX(0)] origin-left motion-safe:[transition:transform_.3s_ease,opacity_.3s_ease] group-data-[state=loading]/t:[transform:scaleX(.9)] motion-safe:group-data-[state=loading]/t:[transition:transform_7s_cubic-bezier(.1,.8,.2,1)] group-data-[state=success]/t:[transform:scaleX(1)] group-data-[state=success]/t:opacity-0 motion-safe:group-data-[state=success]/t:[transition:transform_.3s_ease,opacity_.3s_ease_.3s] forced-colors:hidden",\r
  doneTitle: "m-0 [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[18px] font-[650] tracking-[-0.01em] [overflow-wrap:anywhere] rounded outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--wl-paper-focus)]",\r
  for: "m-0 mb-1.5 text-[15px] leading-[1.45] [overflow-wrap:anywhere]",\r
  ticketText: "m-0 text-[color:var(--wl-paper-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",\r
  after: "flex flex-wrap items-center gap-x-4 gap-y-1 mt-2.5",\r
  sample: "py-1 px-2.5 border border-dashed border-[color:var(--wl-paper-ink)] rounded-full [font:600_11px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.12em] uppercase",\r
  again: "min-h-11 px-1 py-0 border-0 rounded-md bg-transparent text-[color:var(--wl-paper-ink)] [font:inherit] text-[14px] font-semibold underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--wl-paper-focus)]",\r
  sr: "sr-only",\r
};\r
\r
const EMAIL = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\r
\r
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
}: WaitlistHeroProps) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const fieldId = uid + '-email';\r
  const msgId = uid + '-msg';\r
  const [value, setValue] = useState('');\r
  const [local, setLocal] = useState<WaitlistStatus>('idle');\r
  const [localPos, setLocalPos] = useState<number | undefined>(undefined);\r
  const [joined, setJoined] = useState('');\r
  const [sample, setSample] = useState(false);\r
  const [invalid, setInvalid] = useState(false);\r
  const [announce, setAnnounce] = useState('');\r
  const busy = useRef(false);\r
  const mounted = useRef(false);\r
  const timer = useRef(0);\r
  const focusAfter = useRef<'ticket' | 'field' | null>(null);\r
  const fieldRef = useRef<HTMLInputElement>(null);\r
  const ticketHeadRef = useRef<HTMLHeadingElement>(null);\r
\r
  const state: WaitlistStatus = status ?? local;\r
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
  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));\r
  const format = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);\r
\r
  const sampleJoin = () =>\r
    new Promise<WaitlistJoinResult>((resolve, reject) => {\r
      timer.current = window.setTimeout(() => {\r
        if (sampleResult === 'error') reject(new Error('Sample error'));\r
        else resolve({ position: samplePosition });\r
      }, 1100);\r
    });\r
\r
  const submit = async (e: FormEvent<HTMLFormElement>) => {\r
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
      say(n !== undefined ? 'You are on the list. Your number is ' + format(Math.max(0, Math.round(n))) + '.' : 'You are on the list. ' + noNumberText);\r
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
  const vars = { '--wl-accent-prop': accent, minHeight: height } as CSSProperties;\r
\r
  return (\r
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <div className={C.glow} aria-hidden="true" />\r
      <div className={C.inner}>\r
        <div className={C.grid}>\r
          <div className={C.copy}>\r
            {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}\r
            <h1 id={titleId} className={C.title}>\r
              {title}\r
            </h1>\r
            {text && <p className={C.text}>{text}</p>}\r
            {points.length > 0 && (\r
              <ul className={C.points}>\r
                {points.map((p, i) => (\r
                  <li key={i}>{p}</li>\r
                ))}\r
              </ul>\r
            )}\r
          </div>\r
\r
          <div className={C.holder}>\r
            <div className={C.ticket} data-state={state}>\r
              <div className={C.main}>\r
                <div className={C.faces}>\r
                  <form className={C.face + ' ' + C.faceForm} onSubmit={submit} noValidate aria-busy={loading} inert={done}>\r
                    <p className={C.kicker}>{stubLabel + ' · ' + ticketTitle}</p>\r
                    <p className={C.no} aria-hidden="true">\r
                      <span className={C.noMark}>No.</span>\r
                      <span className={C.blank} />\r
                    </p>\r
                    <label htmlFor={fieldId} className={C.label}>\r
                      {label}\r
                    </label>\r
                    <div className={C.row}>\r
                      <input\r
                        ref={fieldRef}\r
                        id={fieldId}\r
                        name="email"\r
                        type="email"\r
                        className={C.input}\r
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
                      <button type="submit" className={C.button} aria-disabled={loading || undefined} data-busy={loading || undefined}>\r
                        <span className={C.spin} aria-hidden="true" />\r
                        <span>{loading ? loadingLabel : state === 'error' ? retryLabel : buttonLabel}</span>\r
                      </button>\r
                    </div>\r
                    <p id={msgId} className={C.msg} data-problem={problem || undefined}>\r
                      {problem && (\r
                        <span className={C.bang} aria-hidden="true">\r
                          !\r
                        </span>\r
                      )}\r
                      <span>{message}</span>\r
                    </p>\r
                  </form>\r
\r
                  <div className={C.face + ' ' + C.faceDone} inert={!done}>\r
                    <p className={C.kicker}>{stubLabel + ' · ' + ticketTitle}</p>\r
                    <h2 ref={ticketHeadRef} tabIndex={-1} className={C.doneTitle}>\r
                      {shownPos !== undefined ? 'Your place in line' : 'You are on the list'}\r
                    </h2>\r
                    {shownPos !== undefined && (\r
                      <p className={C.no + ' ' + C.noBig}>\r
                        <span className={C.noMark}>No.</span>\r
                        <span className={C.digits}>{format(shownPos)}</span>\r
                      </p>\r
                    )}\r
                    {shownEmail && (\r
                      <p className={C.for}>\r
                        Reserved for <strong>{shownEmail}</strong>\r
                      </p>\r
                    )}\r
                    <p className={C.ticketText}>{shownPos !== undefined ? ticketText : noNumberText}</p>\r
                    {(isSample || !controlled) && (\r
                      <div className={C.after}>\r
                        {isSample && <span className={C.sample}>Sample number</span>}\r
                        {!controlled && (\r
                          <button type="button" className={C.again} onClick={reset}>\r
                            Use a different email\r
                          </button>\r
                        )}\r
                      </div>\r
                    )}\r
                  </div>\r
                </div>\r
                <span className={C.progress} aria-hidden="true" />\r
              </div>\r
              <div className={C.stub} aria-hidden="true">\r
                <span className={C.stubLabel}>{stubLabel}</span>\r
                <span className={C.stubMark} />\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
      <p className={C.sr} role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};