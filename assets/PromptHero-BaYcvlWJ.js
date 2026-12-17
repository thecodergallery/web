var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';\r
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
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/ph grid content-center relative isolate overflow-clip box-border w-full py-[clamp(40px,8vw,104px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--ph-bg)] text-[color:var(--ph-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--ph-accent:var(--cg-accent,var(--ph-accent-prop,#ff4d5e))] [--ph-focus:var(--cg-focus,var(--ph-accent))] [--ph-on-accent:var(--cg-accent-text,var(--cg-ink,#170b0d))] data-[theme=dark]:[--ph-bg:var(--cg-bg,#120c0d)] data-[theme=dark]:[--ph-fg:var(--cg-fg,#f7efed)] data-[theme=dark]:[--ph-muted:var(--cg-muted,#b5a3a1)] data-[theme=dark]:[--ph-card:var(--cg-card,#1c1415)] data-[theme=dark]:[--ph-card-fg:var(--cg-card-fg,var(--ph-fg))] data-[theme=dark]:[--ph-border:var(--cg-border,#3a2b2d)] data-[theme=dark]:[--ph-mark:var(--ph-accent)] data-[theme=dark]:[--ph-shadow:0_40px_80px_-40px_rgb(0_0_0/0.8)] data-[theme=light]:[--ph-bg:var(--cg-bg,#fbf6f3)] data-[theme=light]:[--ph-fg:var(--cg-fg,#1e1214)] data-[theme=light]:[--ph-muted:var(--cg-muted,#6b5856)] data-[theme=light]:[--ph-card:var(--cg-card,#ffffff)] data-[theme=light]:[--ph-card-fg:var(--cg-card-fg,var(--ph-fg))] data-[theme=light]:[--ph-border:var(--cg-border,#eadbd7)] data-[theme=light]:[--ph-mark:var(--ph-fg)] data-[theme=light]:[--ph-shadow:0_40px_80px_-48px_rgb(60_20_24/0.35)]",\r
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(42%_38%_at_30%_62%,color-mix(in_oklab,var(--ph-accent)_20%,transparent),transparent_70%),repeating-linear-gradient(to_bottom,transparent_0_39px,color-mix(in_oklab,var(--ph-fg)_5%,transparent)_39px_40px)] [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)] group-data-[decoration=none]/ph:hidden forced-colors:hidden",\r
  inner: "@container w-full max-w-[1200px] mx-auto",\r
  grid: "grid grid-cols-[minmax(0,1fr)] gap-6 @min-[760px]:grid-cols-12 @min-[760px]:gap-x-6 @min-[760px]:gap-y-8",\r
  head: "min-w-0 mb-2 @min-[760px]:[grid-column:1/span_10]",\r
  eyebrow: "inline-flex items-center gap-2.5 m-0 mb-5 text-[color:var(--ph-muted)] [font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.16em] uppercase [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-[22px] before:h-0.5 before:bg-[color:var(--ph-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",\r
  title: "m-0 max-w-[15ch] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(38px,8.4cqi,100px)] font-bold leading-[0.98] tracking-[-0.04em] [text-wrap:balance] [overflow-wrap:anywhere]",\r
  caret: "inline-block w-[0.09em] h-[0.78em] ml-[0.08em] align-[-0.04em] bg-[color:var(--ph-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",\r
  text: "max-w-[54ch] mt-[22px] mb-0 mx-0 text-[color:var(--ph-muted)] text-[length:clamp(16px,2.1cqi,19px)] leading-[1.6] [overflow-wrap:anywhere]",\r
  form: "min-w-0 p-3.5 border border-[color:var(--ph-border)] rounded-[22px] bg-[color:var(--ph-card)] text-[color:var(--ph-card-fg)] [box-shadow:var(--ph-shadow)] @min-[760px]:[grid-column:1/span_8]",\r
  bar: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 min-h-11 pt-0 pr-1 pb-1.5 pl-2",\r
  label: "[font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.14em] uppercase [overflow-wrap:anywhere]",\r
  state: "text-[color:var(--ph-muted)] text-[13px]",\r
  pause: "inline-flex items-center gap-2 min-h-11 px-3 py-0 border border-transparent rounded-xl bg-transparent text-[color:var(--ph-muted)] [font:inherit] text-[13px] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] hover:text-[color:var(--ph-card-fg)] hover:border-[color:var(--ph-border)] data-[paused]:text-[color:var(--ph-card-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ph-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText]",\r
  field: "group/field relative [contain:inline-size] border border-[color:color-mix(in_oklab,var(--ph-card-fg)_48%,var(--ph-card))] rounded-[14px] bg-[color-mix(in_oklab,var(--ph-card-fg)_3%,var(--ph-card))] [transition:border-color_.2s_ease] focus-within:border-[color:var(--ph-accent)] focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-[color:var(--ph-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText] forced-colors:focus-within:outline-[Highlight]",\r
  input: "block w-full min-h-[calc(3*1.5em+32px)] max-h-[18em] [field-sizing:content] m-0 py-4 px-[18px] border-0 rounded-[inherit] outline-none bg-transparent text-[color:var(--ph-card-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(17px,2.4cqi,21px)] leading-[1.5] tracking-[-0.005em] whitespace-pre-wrap [overflow-wrap:anywhere] resize-y placeholder:text-[color:var(--ph-muted)] placeholder:opacity-100 group-data-[ghost]/field:placeholder:text-transparent",\r
  ghost: "absolute inset-0 overflow-hidden py-4 px-[18px] text-[color:var(--ph-muted)] [font-family:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(17px,2.4cqi,21px)] leading-[1.5] tracking-[-0.005em] whitespace-pre-wrap [overflow-wrap:anywhere] pointer-events-none forced-colors:text-[GrayText]",\r
  cursor: "inline-block w-0.5 h-[1.15em] ml-0.5 align-[-0.2em] bg-[color:var(--ph-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",\r
  foot: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 pt-3 pr-0.5 pb-0.5 pl-2",\r
  hint: "flex-[1_1_14em] m-0 text-[color:var(--ph-muted)] text-[13px] leading-[1.4] data-[error]:text-[color:var(--ph-card-fg)] data-[error]:font-semibold data-[error]:before:content-['!_'] data-[error]:before:text-[color:var(--ph-mark)]",\r
  send: "inline-flex items-center justify-center gap-2.5 min-w-28 min-h-12 ml-auto px-5 py-0 border border-transparent rounded-[14px] bg-[color:var(--ph-accent)] text-[color:var(--ph-on-accent)] [font:inherit] text-[16px] font-[650] cursor-pointer [transition:transform_.2s_ease,filter_.2s_ease] hover:brightness-[1.08] active:[transform:translateY(1px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ph-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText]",\r
  chips: "min-w-0 @min-[760px]:[grid-column:9/span_4] @min-[760px]:self-start @min-[760px]:pt-1.5",\r
  chipsTitle: "m-0 mb-1.5 text-[color:var(--ph-muted)] [font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.14em] uppercase",\r
  chipList: "m-0 p-0 list-none [&>li]:border-t [&>li]:border-[color:var(--ph-border)] [&>li:last-child]:border-b",\r
  chip: "group/chip flex items-baseline gap-3.5 w-full min-h-12 py-3 px-1.5 border-0 rounded-lg bg-transparent text-[color:var(--ph-fg)] [font:inherit] text-[15px] leading-[1.4] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ph-focus)]",\r
  num: "flex-none text-[color:var(--ph-mark)] [font:600_12px/1_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.06em]",\r
  chipText: "min-w-0 [overflow-wrap:anywhere] [transition:transform_.25s_cubic-bezier(.2,.9,.2,1)] group-hover/chip:[transform:translateX(4px)] group-hover/chip:underline group-hover/chip:decoration-[color:var(--ph-accent)] group-hover/chip:decoration-2 group-hover/chip:underline-offset-4 motion-reduce:[transition:none]",\r
  preview: "relative min-w-0 m-0 ml-[22px] pt-5 px-[22px] pb-6 border-l-2 border-[color:var(--ph-accent)] rounded-[0_18px_18px_0] bg-[color-mix(in_oklab,var(--ph-card)_70%,var(--ph-bg))] before:content-[''] before:absolute before:right-full before:-top-6 before:w-[22px] before:h-[52px] before:border-l-2 before:border-b-2 before:border-[color:var(--ph-accent)] before:rounded-bl-[14px] @min-[760px]:[grid-column:4/span_9] @min-[760px]:ml-0 @min-[760px]:before:-top-8 @min-[760px]:before:w-[calc((100cqi_-_264px)/8_+_48px)] @min-[760px]:before:h-16 @min-[760px]:before:rounded-bl-[22px] forced-colors:border-[CanvasText] forced-colors:before:border-[CanvasText]",\r
  cap: "flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3.5",\r
  badge: "py-1 px-2.5 border border-dashed border-[color:var(--ph-accent)] rounded-full text-[color:var(--ph-fg)] [font:600_11px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.12em] uppercase forced-colors:border-solid forced-colors:border-[ButtonText]",\r
  note: "text-[color:var(--ph-muted)] text-[13px] leading-[1.4] [overflow-wrap:anywhere]",\r
  sent: "",\r
  replies: "group/rep grid",\r
  reply: "[grid-area:1/1] min-w-0 invisible opacity-0 [transform:translateY(8px)] motion-safe:[transition:opacity_.3s_ease,transform_.45s_cubic-bezier(.2,.9,.2,1),visibility_0s_linear_.45s] data-[on]:visible data-[on]:opacity-100 data-[on]:[transform:none] motion-safe:data-[on]:[transition-delay:0s] group-data-[phase=thinking]/rep:data-[on]:invisible group-data-[phase=thinking]/rep:data-[on]:opacity-0 group-data-[phase=thinking]/rep:data-[on]:[transform:translateY(8px)] motion-safe:group-data-[phase=thinking]/rep:data-[on]:[transition-delay:0s,0s,.45s] group-data-[phase=clear]/rep:data-[on]:invisible group-data-[phase=clear]/rep:data-[on]:opacity-0 group-data-[phase=clear]/rep:data-[on]:[transform:translateY(8px)] motion-safe:group-data-[phase=clear]/rep:data-[on]:[transition-delay:0s,0s,.45s]",\r
  ask: "m-0 mb-2 text-[color:var(--ph-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",\r
  replyText: "max-w-[62ch] m-0 text-[length:clamp(16px,2.2cqi,19px)] leading-[1.6] [overflow-wrap:anywhere]",\r
  empty: "text-[color:var(--ph-muted)]",\r
  thinking: "[grid-area:1/1] min-w-0 flex items-center gap-2.5 self-start m-0 text-[color:var(--ph-muted)] text-[14px] opacity-0 motion-safe:[transition:opacity_.25s_ease] group-data-[phase=thinking]/rep:opacity-100",\r
  dots: "w-[26px] h-1.5 [background:radial-gradient(circle,var(--ph-accent)_2.5px,transparent_3px)_0_50%/10px_6px_repeat-x] forced-colors:[forced-color-adjust:none] forced-colors:[background:radial-gradient(circle,CanvasText_2.5px,transparent_3px)_0_50%/10px_6px_repeat-x]",\r
  sr: "sr-only",\r
};\r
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
    <section ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <div className={C.glow} aria-hidden="true" />\r
      <div className={C.inner}>\r
        <div className={C.grid}>\r
          <header className={C.head}>\r
            {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}\r
            <h1 id={titleId} className={C.title}>\r
              {title}\r
              <span className={C.caret} aria-hidden="true" />\r
            </h1>\r
            {text && <p className={C.text}>{text}</p>}\r
          </header>\r
\r
          <form className={C.form} onSubmit={submit}>\r
            <div className={C.bar}>\r
              <label htmlFor={fieldId} className={C.label}>\r
                {label}\r
              </label>\r
              {live ? (\r
                <button type="button" className={C.pause} data-paused={paused || undefined} onClick={() => setPaused((p) => !p)}>\r
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">\r
                    {paused ? <path d="M4 2.5v11l9-5.5z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}\r
                  </svg>\r
                  <span>{paused ? 'Resume typing' : 'Pause typing'}</span>\r
                </button>\r
              ) : (\r
                <span className={C.state}>{stopped ? 'Your turn' : ghost ? 'Example' : ''}</span>\r
              )}\r
            </div>\r
            <div className={C.field} data-ghost={ghost || undefined}>\r
              <textarea\r
                ref={fieldRef}\r
                id={fieldId}\r
                name="prompt"\r
                className={C.input}\r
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
                <div className={C.ghost} aria-hidden="true">\r
                  <span ref={ghostRef}>{first.prompt}</span>\r
                  <span className={C.cursor} />\r
                </div>\r
              )}\r
            </div>\r
            <div className={C.foot}>\r
              <p id={hintId} className={C.hint} data-error={empty || undefined}>\r
                {empty ? 'Type a prompt first.' : 'Enter to send, Shift + Enter for a new line.'}\r
              </p>\r
              <button type="submit" className={C.send}>\r
                <span>{submitLabel}</span>\r
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                  <path d="M10 16V4M5 9l5-5 5 5" />\r
                </svg>\r
              </button>\r
            </div>\r
          </form>\r
\r
          {chips.length > 0 && (\r
            <div className={C.chips} role="group" aria-labelledby={uid + '-chips'}>\r
              <p id={uid + '-chips'} className={C.chipsTitle}>\r
                {chipsLabel}\r
              </p>\r
              <ul className={C.chipList}>\r
                {chips.map((s, k) => (\r
                  <li key={k}>\r
                    <button type="button" className={C.chip} onClick={() => pick(k)}>\r
                      <span className={C.num} aria-hidden="true">\r
                        {String(k + 1).padStart(2, '0')}\r
                      </span>\r
                      <span className={C.chipText}>{s.label ?? s.prompt}</span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          )}\r
\r
          <figure className={C.preview} aria-labelledby={uid + '-cap'}>\r
            <figcaption id={uid + '-cap'} className={C.cap}>\r
              <span className={C.badge}>{sent !== null ? 'Sent' : previewLabel}</span>\r
              <span className={C.note}>{sent !== null ? note : previewNote}</span>\r
            </figcaption>\r
            {sent !== null ? (\r
              <div className={C.sent}>\r
                <p className={C.ask}>You asked</p>\r
                <p className={C.replyText}>{sent}</p>\r
              </div>\r
            ) : first === undefined ? (\r
              <p className={C.replyText + ' ' + C.empty}>Replies show up here once you ask something.</p>\r
            ) : (\r
              <div ref={repliesRef} className={C.replies}>\r
                {list.map((s, k) => (\r
                  <div key={k} className={C.reply} data-k={k} data-on={k === 0 ? '' : undefined}>\r
                    <p className={C.ask}>\r
                      <span className={C.sr}>Prompt: </span>\r
                      {s.prompt}\r
                    </p>\r
                    <p className={C.replyText}>{s.reply ?? 'No sample reply was written for this prompt.'}</p>\r
                  </div>\r
                ))}\r
                <p className={C.thinking} aria-hidden="true">\r
                  <span className={C.dots} />\r
                  Writing a sample reply\r
                </p>\r
              </div>\r
            )}\r
          </figure>\r
        </div>\r
      </div>\r
      <p className={C.sr} role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};