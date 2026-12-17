var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';\r
import './StepForm.css';\r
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
          <span id={id + '-hint'} className="cg-step__hint">\r
            {f.hint}\r
          </span>\r
        )}\r
        {err && (\r
          <span id={id + '-err'} className="cg-step__error">\r
            {svg(ICON_ALERT)}\r
            <span>{err}</span>\r
          </span>\r
        )}\r
      </>\r
    );\r
    if (type === 'checkbox')\r
      return (\r
        <div key={f.name} className="cg-step__field" data-invalid={err ? true : undefined}>\r
          <label className="cg-step__check" htmlFor={id}>\r
            <input {...common} ref={ref} type="checkbox" className="cg-step__box" checked={v === true} onChange={(e) => change(f, e.target.checked)} />\r
            <span>\r
              {f.label}\r
              {!f.required && <span className="cg-step__opt"> (optional)</span>}\r
            </span>\r
          </label>\r
          {extra}\r
        </div>\r
      );\r
    const label = (\r
      <label className="cg-step__label" htmlFor={id}>\r
        {f.label}\r
        {!f.required && <span className="cg-step__opt"> (optional)</span>}\r
      </label>\r
    );\r
    const text = typeof v === 'string' ? v : '';\r
    return (\r
      <div key={f.name} className="cg-step__field" data-invalid={err ? true : undefined}>\r
        {label}\r
        {type === 'textarea' ? (\r
          <textarea {...common} ref={ref} className="cg-step__control cg-step__area" rows={4} placeholder={f.placeholder} autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)} />\r
        ) : type === 'select' ? (\r
          <span className="cg-step__select">\r
            <select {...common} ref={ref} className="cg-step__control" autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)}>\r
              <option value="">{f.placeholder ?? 'Choose…'}</option>\r
              {optionsOf(f).map((o) => (\r
                <option key={o.value} value={o.value}>\r
                  {o.label}\r
                </option>\r
              ))}\r
            </select>\r
            <span className="cg-step__chev">{svg(ICON_DOWN, 18)}</span>\r
          </span>\r
        ) : (\r
          <input {...common} ref={ref} className="cg-step__control" type={type} placeholder={f.placeholder} autoComplete={f.autoComplete} spellCheck={type === 'text' ? undefined : false} value={text} onChange={(e) => change(f, e.target.value)} />\r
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
    if (!s) return <span className="cg-step__none">Not given</span>;\r
    if (type === 'password')\r
      return (\r
        <>\r
          <span aria-hidden="true">{'•'.repeat(Math.min(s.length, 12))}</span>\r
          <span className="cg-step__sr">Hidden</span>\r
        </>\r
      );\r
    if (type === 'select') return optionsOf(f).find((o) => o.value === s)?.label ?? s;\r
    return s;\r
  };\r
\r
  return (\r
    <div className={'cg-step ' + className} data-theme={theme} data-decoration={decoration} style={vars}>\r
      {title && (\r
        <div className="cg-step__top">\r
          <h2 className="cg-step__title">{title}</h2>\r
          {!onSubmit && <span className="cg-step__sample">Sample form</span>}\r
        </div>\r
      )}\r
      {phase === 'done' ? (\r
        <div className="cg-step__done">\r
          <span className="cg-step__done-mark" aria-hidden="true">\r
            {svg(ICON_OK, 28)}\r
          </span>\r
          <h3 ref={doneRef} tabIndex={-1} className="cg-step__heading">\r
            {successTitle}\r
          </h3>\r
          <p className="cg-step__desc">{onSubmit ? successText : successText + ' (Sample form: nothing was sent.)'}</p>\r
          <button type="button" className="cg-step__btn cg-step__btn--ghost" onClick={restart}>\r
            Start over\r
          </button>\r
        </div>\r
      ) : (\r
        <>\r
          <ol className="cg-step__steps" aria-label="Form progress">\r
            {stepNames.map((name, i) => {\r
              const state = i < step ? 'done' : i === step ? 'current' : 'todo';\r
              const inner = (\r
                <>\r
                  <span className="cg-step__dot" aria-hidden="true">\r
                    {state === 'done' ? svg(ICON_OK, 14) : i + 1}\r
                  </span>\r
                  <span className="cg-step__name">\r
                    <span className="cg-step__sr">{'Step ' + (i + 1) + ': '}</span>\r
                    {name}\r
                    {state === 'done' && <span className="cg-step__sr">, completed</span>}\r
                  </span>\r
                </>\r
              );\r
              return (\r
                <li key={i} className="cg-step__item" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>\r
                  {i > 0 && (\r
                    <span className="cg-step__line" aria-hidden="true">\r
                      <span className="cg-step__fill" />\r
                    </span>\r
                  )}\r
                  {state === 'done' && !busy ? (\r
                    <button type="button" className="cg-step__jump" onClick={() => go(i)}>\r
                      {inner}\r
                    </button>\r
                  ) : (\r
                    <span className="cg-step__jump">{inner}</span>\r
                  )}\r
                </li>\r
              );\r
            })}\r
          </ol>\r
          <form className="cg-step__form" noValidate onSubmit={onFormSubmit} aria-busy={busy || undefined}>\r
            <div key={step} className="cg-step__panel" data-dir={dir}>\r
              <fieldset className="cg-step__set" disabled={busy}>\r
                <legend className="cg-step__legend">\r
                  <h3 ref={headingRef} tabIndex={-1} className="cg-step__heading">\r
                    <span className="cg-step__count">{'Step ' + (step + 1) + ' of ' + total}</span>\r
                    <span className="cg-step__sr">: </span>\r
                    {onReview ? reviewTitle : current?.title}\r
                  </h3>\r
                </legend>\r
                {onReview ? (\r
                  <>\r
                    <p className="cg-step__desc">{steps.length ? 'Check your answers, then submit.' : 'There is nothing to fill in.'}</p>\r
                    <div className="cg-step__review">\r
                      {steps.map((s, si) => (\r
                        <div key={si} className="cg-step__group" role="group" aria-label={s.title}>\r
                          <div className="cg-step__group-head">\r
                            <span className="cg-step__group-title">{s.title}</span>\r
                            <button type="button" className="cg-step__edit" onClick={() => go(si)} aria-label={'Edit ' + s.title}>\r
                              Edit\r
                            </button>\r
                          </div>\r
                          <dl className="cg-step__list">\r
                            {s.fields.map((f) => (\r
                              <div key={f.name} className="cg-step__pair">\r
                                <dt>{f.label}</dt>\r
                                <dd>{shown(f)}</dd>\r
                              </div>\r
                            ))}\r
                          </dl>\r
                        </div>\r
                      ))}\r
                    </div>\r
                  </>\r
                ) : (\r
                  <>\r
                    {current?.description && <p className="cg-step__desc">{current.description}</p>}\r
                    {errorNames.length > 0 && (\r
                      <p className="cg-step__summary">\r
                        {svg(ICON_ALERT)}\r
                        <span>{(errorNames.length === 1 ? '1 field needs' : errorNames.length + ' fields need') + ' attention: ' + errorNames.join(', ') + '.'}</span>\r
                      </p>\r
                    )}\r
                    <div className="cg-step__fields">{fields.map(renderField)}</div>\r
                  </>\r
                )}\r
              </fieldset>\r
            </div>\r
            {submitError && (\r
              <p className="cg-step__failed" role="alert">\r
                {svg(ICON_ALERT)}\r
                <span>{'Could not submit: ' + submitError}</span>\r
              </p>\r
            )}\r
            <div className="cg-step__nav">\r
              {step > 0 && (\r
                <button type="button" className="cg-step__btn cg-step__btn--ghost" disabled={busy} onClick={() => go(step - 1)}>\r
                  {backLabel}\r
                </button>\r
              )}\r
              <button type="submit" className="cg-step__btn cg-step__btn--primary" aria-disabled={busy || undefined}>\r
                {busy && <span className="cg-step__spin" aria-hidden="true" />}\r
                {step < last ? nextLabel : busy ? 'Submitting…' : submitLabel}\r
              </button>\r
            </div>\r
          </form>\r
        </>\r
      )}\r
      <div className="cg-step__sr" role="status" aria-live="polite">\r
        {status}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};