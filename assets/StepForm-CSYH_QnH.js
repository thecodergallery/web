var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
\r
export type StepFieldType = 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox';\r
export type StepValue = string | boolean;\r
export type StepValues = Record<string, StepValue>;\r
\r
export interface StepOption {\r
  value: string;\r
  label: string;\r
}\r
\r
export interface StepField {\r
  /** Key in the values object. Unique across all steps. */\r
  name: string;\r
  label: string;\r
  type?: StepFieldType;\r
  required?: boolean;\r
  /** For select: plain strings or { value, label }. */\r
  options?: (string | StepOption)[];\r
  placeholder?: string;\r
  /** Quiet help line under the label. */\r
  hint?: string;\r
  /** Fewest characters for text, email, password and textarea. */\r
  minLength?: number;\r
  autoComplete?: string;\r
  /** Return an error message, or nothing when the value is fine. Runs after the built-in checks pass. */\r
  validate?: (value: StepValue, values: StepValues) => string | null | undefined;\r
}\r
\r
export interface FormStep {\r
  title: string;\r
  description?: string;\r
  fields: StepField[];\r
}\r
\r
/**\r
 * StepForm — a multi-step form on deep indigo with a coral accent. A numbered\r
 * step list on top, one fieldset per step, Back / Next / Submit below and a\r
 * review page at the end. Each Next checks only that step's fields, puts\r
 * focus on the first problem and links every error to its field. Values\r
 * stay when you go back. Native inputs, zero dependencies besides React.\r
 */\r
export interface StepFormProps {\r
  /** The steps. Defaults to a sample sign-up. */\r
  steps?: FormStep[];\r
  /** Gets every value. Return a promise to show a spinner; throw an Error to show its message. Without it the form only pretends. */\r
  onSubmit?: (values: StepValues) => void | Promise<unknown>;\r
  /** Starting values, by field name. */\r
  defaultValues?: StepValues;\r
  /** Heading above the steps. Empty hides it. */\r
  title?: string;\r
  /** Adds a last step that lists every answer before submitting. */\r
  review?: boolean;\r
  reviewTitle?: string;\r
  nextLabel?: string;\r
  backLabel?: string;\r
  submitLabel?: string;\r
  successTitle?: string;\r
  successText?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample steps: replace them with your own. */\r
const SAMPLE_STEPS: FormStep[] = [\r
  {\r
    title: 'Account',\r
    description: 'How you sign in.',\r
    fields: [\r
      { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },\r
      { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@company.com' },\r
      {\r
        name: 'password',\r
        label: 'Password',\r
        type: 'password',\r
        required: true,\r
        minLength: 8,\r
        autoComplete: 'new-password',\r
        hint: 'At least 8 characters, with one number.',\r
        validate: (v) => (typeof v === 'string' && !/\\d/.test(v) ? 'Add at least one number.' : null),\r
      },\r
    ],\r
  },\r
  {\r
    title: 'Details',\r
    description: 'Tell us a little about the work.',\r
    fields: [\r
      { name: 'role', label: 'Your role', type: 'select', required: true, options: ['Designer', 'Developer', 'Founder', 'Something else'] },\r
      { name: 'company', label: 'Company', autoComplete: 'organization' },\r
      { name: 'project', label: 'What are you building?', type: 'textarea', required: true, minLength: 20, hint: 'A sentence or two is plenty.' },\r
      { name: 'updates', label: 'Send me occasional product news', type: 'checkbox' },\r
    ],\r
  },\r
];\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/root relative box-border w-full max-w-[640px] @container isolate p-7 overflow-hidden border border-[color:var(--step-border)] rounded-3xl bg-[color:var(--step-bg)] text-[color:var(--step-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--step-accent:var(--cg-accent,var(--step-accent-prop,#ff7a5c))] [--step-focus:var(--cg-focus,var(--step-strong))] [--step-ink:var(--cg-ink,#1c1030)] data-[theme=dark]:[--step-bg:var(--cg-card,#16132e)] data-[theme=dark]:[--step-fg:var(--cg-card-fg,var(--cg-fg,#f1effb))] data-[theme=dark]:[--step-muted:var(--cg-muted,#a9a4c9)] data-[theme=dark]:[--step-border:var(--cg-border,#2e2a57)] data-[theme=dark]:[--step-line:#6e68a6] data-[theme=dark]:[--step-field:color-mix(in_oklab,var(--step-fg)_4%,var(--step-bg))] data-[theme=dark]:[--step-strong:var(--step-accent)] data-[theme=dark]:[--step-indigo:#7b6cff] data-[theme=dark]:[--step-danger:#ff9db0] data-[theme=light]:[--step-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--step-fg:var(--cg-card-fg,var(--cg-fg,#1b1838))] data-[theme=light]:[--step-muted:var(--cg-muted,#5c5880)] data-[theme=light]:[--step-border:var(--cg-border,#e3e0f1)] data-[theme=light]:[--step-line:#8a85ad] data-[theme=light]:[--step-field:color-mix(in_oklab,var(--step-fg)_3%,var(--step-bg))] data-[theme=light]:[--step-strong:color-mix(in_oklab,var(--step-accent)_66%,#000)] data-[theme=light]:[--step-indigo:#4b3fd6] data-[theme=light]:[--step-danger:#c0264f] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[220px] before:-z-10 before:pointer-events-none before:[background:radial-gradient(55%_100%_at_0%_0%,color-mix(in_oklab,var(--step-indigo)_30%,transparent),transparent_70%),radial-gradient(40%_80%_at_100%_0%,color-mix(in_oklab,var(--step-accent)_16%,transparent),transparent_70%)] data-[decoration=none]:before:hidden forced-colors:before:hidden @max-[460px]:py-5 @max-[460px]:px-4 @max-[460px]:rounded-[20px]",\r
  top: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-[22px]",\r
  title: "m-0 min-w-0 [font-family:var(--cg-font-display,inherit)] text-[24px] font-[650] tracking-[-0.02em] leading-[1.2] [overflow-wrap:anywhere]",\r
  sample: "py-1 px-2.5 border border-[color:var(--step-border)] rounded-full text-[color:var(--step-muted)] text-[12px] font-semibold tracking-[0.02em]",\r
  steps: "flex mt-0 mx-0 mb-[26px] p-0 list-none",\r
  item: "group/item relative flex-[1_1_0] min-w-0",\r
  line: "absolute top-[21px] left-[calc(-50%+24px)] right-[calc(50%+24px)] h-0.5 rounded-sm bg-[color:var(--step-border)] overflow-hidden pointer-events-none forced-colors:bg-[CanvasText]",\r
  fill: "absolute inset-0 bg-[color:var(--step-accent)] [transform:scaleX(0)] origin-left [transition:transform_.5s_cubic-bezier(.2,.9,.2,1)] group-data-[state=done]/item:[transform:scaleX(1)] group-data-[state=current]/item:[transform:scaleX(1)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight]",\r
  jump: "flex flex-col items-center gap-1.5 box-border w-full min-h-11 pt-1 px-1 pb-0.5 border-0 rounded-xl bg-transparent text-[color:var(--step-muted)] [font:inherit] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)]",\r
  jumpButton: "group/jump cursor-pointer",\r
  dot: "grid place-items-center box-border w-[34px] h-[34px] border-[1.5px] border-[color:var(--step-line)] rounded-full bg-[color:var(--step-bg)] text-[14px] font-[650] tabular-nums [transition:background-color_.3s_ease,border-color_.3s_ease,color_.3s_ease] group-data-[state=current]/item:border-2 group-data-[state=current]/item:border-[color:var(--step-strong)] group-data-[state=current]/item:text-[color:var(--step-strong)] group-data-[state=current]/item:[box-shadow:0_0_0_5px_color-mix(in_oklab,var(--step-accent)_18%,transparent)] group-data-[decoration=none]/root:group-data-[state=current]/item:[box-shadow:none] group-data-[state=done]/item:border-[color:var(--step-accent)] group-data-[state=done]/item:bg-[color:var(--step-accent)] group-data-[state=done]/item:text-[color:var(--step-ink)] motion-reduce:[transition:none] forced-colors:group-data-[state=current]/item:border-[Highlight] forced-colors:group-data-[state=done]/item:[forced-color-adjust:none] forced-colors:group-data-[state=done]/item:bg-[Highlight] forced-colors:group-data-[state=done]/item:text-[HighlightText]",\r
  name: "max-w-full text-[13px] leading-[1.3] [overflow-wrap:anywhere] group-hover/jump:text-[color:var(--step-fg)] group-hover/jump:underline group-hover/jump:underline-offset-[3px] group-data-[state=current]/item:text-[color:var(--step-fg)] group-data-[state=current]/item:font-[650] @max-[460px]:group-data-[state=done]/item:sr-only @max-[460px]:group-data-[state=todo]/item:sr-only",\r
  form: "block m-0",\r
  panel: "data-[dir]:[transition:opacity_.32s_ease,transform_.42s_cubic-bezier(.2,.9,.2,1)] starting:data-[dir=next]:opacity-0 starting:data-[dir=next]:[transform:translateX(24px)] starting:data-[dir=back]:opacity-0 starting:data-[dir=back]:[transform:translateX(-24px)] motion-reduce:[transition:none]",\r
  set: "min-w-0 m-0 p-0 border-0",\r
  legend: "w-full p-0",\r
  heading: "m-0 [font-family:var(--cg-font-display,inherit)] text-[22px] font-[650] tracking-[-0.015em] leading-[1.25] [overflow-wrap:anywhere] focus:outline-none",\r
  count: "block mb-1 text-[color:var(--step-strong)] [font:600_12px/1.3_var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.12em] uppercase",\r
  desc: "mt-1.5 mx-0 mb-0 text-[color:var(--step-muted)] text-[15px] leading-normal [overflow-wrap:anywhere]",\r
  doneDesc: "m-0 text-[color:var(--step-muted)] text-[15px] leading-normal [overflow-wrap:anywhere]",\r
  fields: "grid gap-[18px] mt-5",\r
  field: "grid gap-[7px] min-w-0",\r
  label: "text-[14px] font-semibold leading-[1.35] [overflow-wrap:anywhere]",\r
  opt: "text-[color:var(--step-muted)] font-normal",\r
  control: "box-border w-full min-h-12 m-0 py-[11px] px-3.5 border border-[color:var(--step-line)] rounded-xl bg-[color:var(--step-field)] text-[color:var(--step-fg)] [font:inherit] text-[16px] leading-[1.4] [transition:border-color_.2s_ease] placeholder:text-[color:var(--step-muted)] placeholder:opacity-100 hover:border-[color:var(--step-muted)] focus-visible:border-[color:var(--step-strong)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--step-focus)] aria-[invalid=true]:border-[color:var(--step-danger)] motion-reduce:[transition:none] forced-colors:aria-[invalid=true]:border-[Mark]",\r
  area: "min-h-[116px] resize-y",\r
  selectControl: "appearance-none pr-11 cursor-pointer [&>option]:bg-[color:var(--step-bg)] [&>option]:text-[color:var(--step-fg)]",\r
  select: "relative block",\r
  chev: "absolute top-1/2 right-3.5 grid text-[color:var(--step-muted)] [transform:translateY(-50%)] pointer-events-none",\r
  check: "flex items-start gap-3 min-h-11 py-2.5 px-0 box-border text-[15px] leading-[1.45] [overflow-wrap:anywhere] cursor-pointer",\r
  box: "flex-none w-5 h-5 mt-px mx-0 mb-0 [accent-color:var(--step-strong)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)]",\r
  hint: "text-[color:var(--step-muted)] text-[13px] leading-[1.45] [overflow-wrap:anywhere]",\r
  error: "flex items-start gap-[7px] text-[color:var(--step-danger)] text-[13px] font-[550] leading-[1.45] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-px",\r
  summary: "flex items-start gap-[7px] mt-4 mx-0 mb-0 py-[11px] px-3.5 border-l-[3px] border-[color:var(--step-danger)] rounded-[10px] bg-[color:color-mix(in_oklab,var(--step-danger)_9%,var(--step-bg))] text-[color:var(--step-danger)] text-[14px] font-[550] leading-[1.45] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-px forced-colors:border-[Mark]",\r
  review: "grid gap-3 mt-[18px]",\r
  group: "pt-1.5 pr-2 pb-3.5 pl-4 border border-[color:var(--step-border)] rounded-2xl bg-[color:var(--step-field)]",\r
  groupHead: "flex items-center justify-between gap-3",\r
  groupTitle: "min-w-0 text-[15px] font-[650] [overflow-wrap:anywhere]",\r
  edit: "flex-none min-w-11 min-h-11 py-0 px-3 border-0 rounded-[10px] bg-transparent text-[color:var(--step-strong)] [font:inherit] text-[14px] font-semibold underline underline-offset-[3px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)]",\r
  list: "grid gap-2 mt-0.5 mr-2 mb-0 ml-0",\r
  pair: "grid grid-cols-[minmax(0,11em)_minmax(0,1fr)] gap-x-3.5 gap-y-0.5 text-[14px] leading-[1.45] @max-[460px]:grid-cols-[minmax(0,1fr)]",\r
  dt: "text-[color:var(--step-muted)] [overflow-wrap:anywhere]",\r
  dd: "m-0 [overflow-wrap:anywhere] whitespace-pre-line",\r
  none: "text-[color:var(--step-muted)] italic",\r
  nav: "flex flex-wrap justify-end gap-3 mt-[26px]",\r
  btn: "inline-flex items-center justify-center gap-[9px] box-border min-h-12 py-0 px-[22px] border border-transparent rounded-xl [font:inherit] text-[15px] font-[650] cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease,transform_.2s_ease] active:[transform:translateY(1px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:[transition:none] motion-reduce:active:[transform:none] @max-[460px]:flex-auto forced-colors:border-[ButtonText]",\r
  primary: "ml-auto bg-[color:var(--step-accent)] text-[color:var(--step-ink)] hover:bg-[color:color-mix(in_oklab,var(--step-accent)_88%,var(--step-fg))] aria-disabled:cursor-progress",\r
  ghost: "border-[color:var(--step-line)] bg-transparent text-[color:var(--step-fg)] hover:border-[color:var(--step-fg)]",\r
  spin: "w-4 h-4 box-border border-2 border-current border-r-transparent rounded-full animate-spin motion-reduce:[animation-duration:2.4s]",\r
  done: "grid justify-items-start gap-3 pt-2 px-0 pb-1",\r
  doneMark: "grid place-items-center w-14 h-14 rounded-full bg-[color:var(--step-accent)] text-[color:var(--step-ink)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",\r
  sr: "sr-only",\r
};\r
\r
const emailOk = (s: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s);\r
const optionsOf = (f: StepField): StepOption[] => (f.options ?? []).map((o) => (typeof o === 'string' ? { value: o, label: o } : o));\r
const blank = (f: StepField): StepValue => ((f.type ?? 'text') === 'checkbox' ? false : '');\r
\r
/** Built-in checks first (required, email, length), then the field's own validate. */\r
function check(f: StepField, values: StepValues): string | null {\r
  const type = f.type ?? 'text';\r
  const v = values[f.name] ?? blank(f);\r
  if (type === 'checkbox') {\r
    if (f.required && v !== true) return 'Tick this box to continue.';\r
  } else {\r
    const s = typeof v === 'string' ? v : '';\r
    if (!s.trim()) {\r
      if (f.required) return type === 'select' ? 'Choose an option.' : f.label + ' is required.';\r
      return null;\r
    }\r
    if (type === 'email' && !emailOk(s.trim())) return 'Enter an email address like name@example.com.';\r
    if (f.minLength && s.length < f.minLength) return 'Use at least ' + f.minLength + ' characters (now ' + s.length + ').';\r
  }\r
  return f.validate?.(v, values) || null;\r
}\r
\r
const svg = (d: string, size = 16) => (\r
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
    <path d={d} />\r
  </svg>\r
);\r
const ICON_OK = 'M5 12.5 10 17l9-10';\r
const ICON_ALERT = 'M12 8v5M12 16.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z';\r
const ICON_DOWN = 'm6 9 6 6 6-6';\r
\r
type Focus = { to: 'heading' } | { to: 'field'; name: string } | { to: 'done' };\r
\r
export default function StepForm({\r
  steps = SAMPLE_STEPS,\r
  onSubmit,\r
  defaultValues,\r
  title = 'Create your workspace',\r
  review = true,\r
  reviewTitle = 'Review',\r
  nextLabel = 'Next',\r
  backLabel = 'Back',\r
  submitLabel = 'Submit',\r
  successTitle = 'You are all set',\r
  successText = 'Thanks. We have everything we need.',\r
  theme = 'dark',\r
  accent = '#FF7A5C',\r
  decoration = 'default',\r
  className = '',\r
}: StepFormProps) {\r
  const uid = useId();\r
  const [values, setValues] = useState<StepValues>(() => ({ ...defaultValues }));\r
  const [step, setStep] = useState(0);\r
  const [dir, setDir] = useState<'next' | 'back' | undefined>(undefined);\r
  const [errors, setErrors] = useState<Record<string, string>>({});\r
  const [phase, setPhase] = useState<'form' | 'submitting' | 'done'>('form');\r
  const [submitError, setSubmitError] = useState('');\r
  const [status, setStatus] = useState('');\r
  const fieldRefs = useRef(new Map<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>());\r
  const headingRef = useRef<HTMLHeadingElement>(null);\r
  const doneRef = useRef<HTMLHeadingElement>(null);\r
  const pending = useRef<Focus | null>(null);\r
  const alive = useRef(false);\r
  const timer = useRef(0);\r
\r
  useEffect(() => {\r
    alive.current = true;\r
    return () => {\r
      alive.current = false;\r
      window.clearTimeout(timer.current);\r
    };\r
  }, []);\r
\r
  // Move focus once the new step, the errors or the done panel are on screen.\r
  useEffect(() => {\r
    const p = pending.current;\r
    if (!p) return;\r
    pending.current = null;\r
    if (p.to === 'heading') headingRef.current?.focus();\r
    else if (p.to === 'done') doneRef.current?.focus();\r
    else fieldRefs.current.get(p.name)?.focus();\r
  }, [step, errors, phase]);\r
\r
  const total = steps.length + (review ? 1 : 0);\r
  const last = total - 1;\r
  const onReview = review && step === steps.length;\r
  const current = steps[step];\r
  const fields = onReview || !current ? [] : current.fields;\r
  const val = (f: StepField) => values[f.name] ?? blank(f);\r
  const busy = phase === 'submitting';\r
\r
  const go = (to: number) => {\r
    setDir(to > step ? 'next' : 'back');\r
    setErrors({});\r
    setSubmitError('');\r
    setStep(to);\r
    pending.current = { to: 'heading' };\r
  };\r
\r
  /** Checks a set of fields; shows the errors and focuses the first one. Returns true when all pass. */\r
  const validate = (list: StepField[]) => {\r
    const found: Record<string, string> = {};\r
    for (const f of list) {\r
      const e = check(f, values);\r
      if (e) found[f.name] = e;\r
    }\r
    const names = Object.keys(found);\r
    setErrors(found);\r
    if (names.length) {\r
      pending.current = { to: 'field', name: names[0] ?? '' };\r
      setStatus(names.length === 1 ? '1 field needs attention.' : names.length + ' fields need attention.');\r
    }\r
    return names.length === 0;\r
  };\r
\r
  const finish = () => {\r
    // Every step again, in case something changed since.\r
    for (let i = 0; i < steps.length; i++) {\r
      const s = steps[i];\r
      if (!s) continue;\r
      if (s.fields.some((f) => check(f, values))) {\r
        if (i !== step) go(i);\r
        // Runs after go(), so its errors and focus target win.\r
        validate(s.fields);\r
        return;\r
      }\r
    }\r
    setPhase('submitting');\r
    setSubmitError('');\r
    setStatus('Submitting…');\r
    const done = () => {\r
      if (!alive.current) return;\r
      setPhase('done');\r
      setStatus('');\r
      pending.current = { to: 'done' };\r
    };\r
    const fail = (err: unknown) => {\r
      if (!alive.current) return;\r
      const msg = err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.';\r
      setPhase('form');\r
      setSubmitError(msg);\r
      setStatus('');\r
    };\r
    if (!onSubmit) {\r
      // Sample: pretend to send for a moment.\r
      timer.current = window.setTimeout(done, 900);\r
      return;\r
    }\r
    try {\r
      Promise.resolve(onSubmit({ ...values })).then(done, fail);\r
    } catch (err) {\r
      fail(err);\r
    }\r
  };\r
\r
  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (busy || phase === 'done') return;\r
    if (step < last) {\r
      if (validate(fields)) go(step + 1);\r
    } else if (onReview || validate(fields)) finish();\r
  };\r
\r
  const change = (f: StepField, v: StepValue) => {\r
    const next = { ...values, [f.name]: v };\r
    setValues(next);\r
    // Once an error shows, it updates as the person types.\r
    if (errors[f.name] !== undefined) {\r
      const e = check(f, next);\r
      setErrors((prev) => {\r
        const copy = { ...prev };\r
        if (e) copy[f.name] = e;\r
        else delete copy[f.name];\r
        return copy;\r
      });\r
    }\r
  };\r
\r
  const restart = () => {\r
    setValues({ ...defaultValues });\r
    setPhase('form');\r
    setSubmitError('');\r
    go(0);\r
    setDir(undefined);\r
  };\r
\r
  const fieldId = (f: StepField) => uid + '-' + f.name.replace(/[^\\w-]/g, '_');\r
  const errorNames = fields.filter((f) => errors[f.name]).map((f) => f.label);\r
  const vars = { '--step-accent-prop': accent } as CSSProperties;\r
  const stepNames = [...steps.map((s) => s.title), ...(review ? [reviewTitle] : [])];\r
\r
  const renderField = (f: StepField) => {\r
    const type = f.type ?? 'text';\r
    const id = fieldId(f);\r
    const err = errors[f.name];\r
    const describedBy = [f.hint ? id + '-hint' : '', err ? id + '-err' : ''].filter(Boolean).join(' ') || undefined;\r
    const v = val(f);\r
    const ref = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null) => {\r
      if (el) fieldRefs.current.set(f.name, el);\r
      else fieldRefs.current.delete(f.name);\r
    };\r
    const common = {\r
      id,\r
      name: f.name,\r
      required: f.required,\r
      'aria-invalid': err ? true : undefined,\r
      'aria-describedby': describedBy,\r
    };\r
    const extra = (\r
      <>\r
        {f.hint && (\r
          <span id={id + '-hint'} className={C.hint}>\r
            {f.hint}\r
          </span>\r
        )}\r
        {err && (\r
          <span id={id + '-err'} className={C.error}>\r
            {svg(ICON_ALERT)}\r
            <span>{err}</span>\r
          </span>\r
        )}\r
      </>\r
    );\r
    if (type === 'checkbox')\r
      return (\r
        <div key={f.name} className={C.field} data-invalid={err ? true : undefined}>\r
          <label className={C.check} htmlFor={id}>\r
            <input {...common} ref={ref} type="checkbox" className={C.box} checked={v === true} onChange={(e) => change(f, e.target.checked)} />\r
            <span>\r
              {f.label}\r
              {!f.required && <span className={C.opt}> (optional)</span>}\r
            </span>\r
          </label>\r
          {extra}\r
        </div>\r
      );\r
    const label = (\r
      <label className={C.label} htmlFor={id}>\r
        {f.label}\r
        {!f.required && <span className={C.opt}> (optional)</span>}\r
      </label>\r
    );\r
    const text = typeof v === 'string' ? v : '';\r
    return (\r
      <div key={f.name} className={C.field} data-invalid={err ? true : undefined}>\r
        {label}\r
        {type === 'textarea' ? (\r
          <textarea {...common} ref={ref} className={C.control + ' ' + C.area} rows={4} placeholder={f.placeholder} autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)} />\r
        ) : type === 'select' ? (\r
          <span className={C.select}>\r
            <select {...common} ref={ref} className={C.control + ' ' + C.selectControl} autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)}>\r
              <option value="">{f.placeholder ?? 'Choose…'}</option>\r
              {optionsOf(f).map((o) => (\r
                <option key={o.value} value={o.value}>\r
                  {o.label}\r
                </option>\r
              ))}\r
            </select>\r
            <span className={C.chev}>{svg(ICON_DOWN, 18)}</span>\r
          </span>\r
        ) : (\r
          <input {...common} ref={ref} className={C.control} type={type} placeholder={f.placeholder} autoComplete={f.autoComplete} spellCheck={type === 'text' ? undefined : false} value={text} onChange={(e) => change(f, e.target.value)} />\r
        )}\r
        {extra}\r
      </div>\r
    );\r
  };\r
\r
  const shown = (f: StepField) => {\r
    const v = val(f);\r
    const type = f.type ?? 'text';\r
    if (type === 'checkbox') return v === true ? 'Yes' : 'No';\r
    const s = typeof v === 'string' ? v.trim() : '';\r
    if (!s) return <span className={C.none}>Not given</span>;\r
    if (type === 'password')\r
      return (\r
        <>\r
          <span aria-hidden="true">{'•'.repeat(Math.min(s.length, 12))}</span>\r
          <span className={C.sr}>Hidden</span>\r
        </>\r
      );\r
    if (type === 'select') return optionsOf(f).find((o) => o.value === s)?.label ?? s;\r
    return s;\r
  };\r
\r
  return (\r
    <div className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      {title && (\r
        <div className={C.top}>\r
          <h2 className={C.title}>{title}</h2>\r
          {!onSubmit && <span className={C.sample}>Sample form</span>}\r
        </div>\r
      )}\r
      {phase === 'done' ? (\r
        <div className={C.done}>\r
          <span className={C.doneMark} aria-hidden="true">\r
            {svg(ICON_OK, 28)}\r
          </span>\r
          <h3 ref={doneRef} tabIndex={-1} className={C.heading}>\r
            {successTitle}\r
          </h3>\r
          <p className={C.doneDesc}>{onSubmit ? successText : successText + ' (Sample form: nothing was sent.)'}</p>\r
          <button type="button" className={C.btn + ' ' + C.ghost} onClick={restart}>\r
            Start over\r
          </button>\r
        </div>\r
      ) : (\r
        <>\r
          <ol className={C.steps} aria-label="Form progress">\r
            {stepNames.map((name, i) => {\r
              const state = i < step ? 'done' : i === step ? 'current' : 'todo';\r
              const inner = (\r
                <>\r
                  <span className={C.dot} aria-hidden="true">\r
                    {state === 'done' ? svg(ICON_OK, 14) : i + 1}\r
                  </span>\r
                  <span className={C.name}>\r
                    <span className={C.sr}>{'Step ' + (i + 1) + ': '}</span>\r
                    {name}\r
                    {state === 'done' && <span className={C.sr}>, completed</span>}\r
                  </span>\r
                </>\r
              );\r
              return (\r
                <li key={i} className={C.item} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>\r
                  {i > 0 && (\r
                    <span className={C.line} aria-hidden="true">\r
                      <span className={C.fill} />\r
                    </span>\r
                  )}\r
                  {state === 'done' && !busy ? (\r
                    <button type="button" className={C.jump + ' ' + C.jumpButton} onClick={() => go(i)}>\r
                      {inner}\r
                    </button>\r
                  ) : (\r
                    <span className={C.jump}>{inner}</span>\r
                  )}\r
                </li>\r
              );\r
            })}\r
          </ol>\r
          <form className={C.form} noValidate onSubmit={onFormSubmit} aria-busy={busy || undefined}>\r
            <div key={step} className={C.panel} data-dir={dir}>\r
              <fieldset className={C.set} disabled={busy}>\r
                <legend className={C.legend}>\r
                  <h3 ref={headingRef} tabIndex={-1} className={C.heading}>\r
                    <span className={C.count}>{'Step ' + (step + 1) + ' of ' + total}</span>\r
                    <span className={C.sr}>: </span>\r
                    {onReview ? reviewTitle : current?.title}\r
                  </h3>\r
                </legend>\r
                {onReview ? (\r
                  <>\r
                    <p className={C.desc}>{steps.length ? 'Check your answers, then submit.' : 'There is nothing to fill in.'}</p>\r
                    <div className={C.review}>\r
                      {steps.map((s, si) => (\r
                        <div key={si} className={C.group} role="group" aria-label={s.title}>\r
                          <div className={C.groupHead}>\r
                            <span className={C.groupTitle}>{s.title}</span>\r
                            <button type="button" className={C.edit} onClick={() => go(si)} aria-label={'Edit ' + s.title}>\r
                              Edit\r
                            </button>\r
                          </div>\r
                          <dl className={C.list}>\r
                            {s.fields.map((f) => (\r
                              <div key={f.name} className={C.pair}>\r
                                <dt className={C.dt}>{f.label}</dt>\r
                                <dd className={C.dd}>{shown(f)}</dd>\r
                              </div>\r
                            ))}\r
                          </dl>\r
                        </div>\r
                      ))}\r
                    </div>\r
                  </>\r
                ) : (\r
                  <>\r
                    {current?.description && <p className={C.desc}>{current.description}</p>}\r
                    {errorNames.length > 0 && (\r
                      <p className={C.summary}>\r
                        {svg(ICON_ALERT)}\r
                        <span>{(errorNames.length === 1 ? '1 field needs' : errorNames.length + ' fields need') + ' attention: ' + errorNames.join(', ') + '.'}</span>\r
                      </p>\r
                    )}\r
                    <div className={C.fields}>{fields.map(renderField)}</div>\r
                  </>\r
                )}\r
              </fieldset>\r
            </div>\r
            {submitError && (\r
              <p className={C.summary} role="alert">\r
                {svg(ICON_ALERT)}\r
                <span>{'Could not submit: ' + submitError}</span>\r
              </p>\r
            )}\r
            <div className={C.nav}>\r
              {step > 0 && (\r
                <button type="button" className={C.btn + ' ' + C.ghost} disabled={busy} onClick={() => go(step - 1)}>\r
                  {backLabel}\r
                </button>\r
              )}\r
              <button type="submit" className={C.btn + ' ' + C.primary} aria-disabled={busy || undefined}>\r
                {busy && <span className={C.spin} aria-hidden="true" />}\r
                {step < last ? nextLabel : busy ? 'Submitting…' : submitLabel}\r
              </button>\r
            </div>\r
          </form>\r
        </>\r
      )}\r
      <div className={C.sr} role="status" aria-live="polite">\r
        {status}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};