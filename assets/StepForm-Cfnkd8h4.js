var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import './StepForm.css';

export type StepFieldType = 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox';
export type StepValue = string | boolean;
export type StepValues = Record<string, StepValue>;

export interface StepOption {
  value: string;
  label: string;
}

export interface StepField {
  /** Key in the values object. Unique across all steps. */
  name: string;
  label: string;
  type?: StepFieldType;
  required?: boolean;
  /** For select: plain strings or { value, label }. */
  options?: (string | StepOption)[];
  placeholder?: string;
  /** Quiet help line under the label. */
  hint?: string;
  /** Fewest characters for text, email, password and textarea. */
  minLength?: number;
  autoComplete?: string;
  /** Return an error message, or nothing when the value is fine. Runs after the built-in checks pass. */
  validate?: (value: StepValue, values: StepValues) => string | null | undefined;
}

export interface FormStep {
  title: string;
  description?: string;
  fields: StepField[];
}

/**
 * StepForm — a multi-step form on deep indigo with a coral accent. A numbered
 * step list on top, one fieldset per step, Back / Next / Submit below and a
 * review page at the end. Each Next checks only that step's fields, puts
 * focus on the first problem and links every error to its field. Values
 * stay when you go back. Native inputs, zero dependencies besides React.
 */
export interface StepFormProps {
  radius?: number;
  /** The steps. Defaults to a sample sign-up. */
  steps?: FormStep[];
  /** Gets every value. Return a promise to show a spinner; throw an Error to show its message. Without it the form only pretends. */
  onSubmit?: (values: StepValues) => void | Promise<unknown>;
  /** Starting values, by field name. */
  defaultValues?: StepValues;
  /** Heading above the steps. Empty hides it. */
  title?: string;
  /** Adds a last step that lists every answer before submitting. */
  review?: boolean;
  reviewTitle?: string;
  nextLabel?: string;
  backLabel?: string;
  submitLabel?: string;
  successTitle?: string;
  successText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample steps: replace them with your own. */
const SAMPLE_STEPS: FormStep[] = [
  {
    title: 'Account',
    description: 'How you sign in.',
    fields: [
      { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
      { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@company.com' },
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        required: true,
        minLength: 8,
        autoComplete: 'new-password',
        hint: 'At least 8 characters, with one number.',
        validate: (v) => (typeof v === 'string' && !/\\d/.test(v) ? 'Add at least one number.' : null),
      },
    ],
  },
  {
    title: 'Details',
    description: 'Tell us a little about the work.',
    fields: [
      { name: 'role', label: 'Your role', type: 'select', required: true, options: ['Designer', 'Developer', 'Founder', 'Something else'] },
      { name: 'company', label: 'Company', autoComplete: 'organization' },
      { name: 'project', label: 'What are you building?', type: 'textarea', required: true, minLength: 20, hint: 'A sentence or two is plenty.' },
      { name: 'updates', label: 'Send me occasional product news', type: 'checkbox' },
    ],
  },
];

const emailOk = (s: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(s);
const optionsOf = (f: StepField): StepOption[] => (f.options ?? []).map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
const blank = (f: StepField): StepValue => ((f.type ?? 'text') === 'checkbox' ? false : '');

/** Built-in checks first (required, email, length), then the field's own validate. */
function check(f: StepField, values: StepValues): string | null {
  const type = f.type ?? 'text';
  const v = values[f.name] ?? blank(f);
  if (type === 'checkbox') {
    if (f.required && v !== true) return 'Tick this box to continue.';
  } else {
    const s = typeof v === 'string' ? v : '';
    if (!s.trim()) {
      if (f.required) return type === 'select' ? 'Choose an option.' : f.label + ' is required.';
      return null;
    }
    if (type === 'email' && !emailOk(s.trim())) return 'Enter an email address like name@example.com.';
    if (f.minLength && s.length < f.minLength) return 'Use at least ' + f.minLength + ' characters (now ' + s.length + ').';
  }
  return f.validate?.(v, values) || null;
}

const svg = (d: string, size = 16) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON_OK = 'M5 12.5 10 17l9-10';
const ICON_ALERT = 'M12 8v5M12 16.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z';
const ICON_DOWN = 'm6 9 6 6 6-6';

type Focus = { to: 'heading' } | { to: 'field'; name: string } | { to: 'done' };

export default function StepForm({
  radius = 16,
  steps = SAMPLE_STEPS,
  onSubmit,
  defaultValues,
  title = 'Create your workspace',
  review = true,
  reviewTitle = 'Review',
  nextLabel = 'Next',
  backLabel = 'Back',
  submitLabel = 'Submit',
  successTitle = 'You are all set',
  successText = 'Thanks. We have everything we need.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id: anchor,
  className = '',
}: StepFormProps) {
  const uid = useId();
  const [values, setValues] = useState<StepValues>(() => ({ ...defaultValues }));
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<'next' | 'back' | undefined>(undefined);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<'form' | 'submitting' | 'done'>('form');
  const [submitError, setSubmitError] = useState('');
  const [status, setStatus] = useState('');
  const fieldRefs = useRef(new Map<string, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const pending = useRef<Focus | null>(null);
  const alive = useRef(false);
  const timer = useRef(0);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  // Move focus once the new step, the errors or the done panel are on screen.
  useEffect(() => {
    const p = pending.current;
    if (!p) return;
    pending.current = null;
    if (p.to === 'heading') headingRef.current?.focus();
    else if (p.to === 'done') doneRef.current?.focus();
    else fieldRefs.current.get(p.name)?.focus();
  }, [step, errors, phase]);

  const total = steps.length + (review ? 1 : 0);
  const last = total - 1;
  const onReview = review && step === steps.length;
  const current = steps[step];
  const fields = onReview || !current ? [] : current.fields;
  const val = (f: StepField) => values[f.name] ?? blank(f);
  const busy = phase === 'submitting';

  const go = (to: number) => {
    setDir(to > step ? 'next' : 'back');
    setErrors({});
    setSubmitError('');
    setStep(to);
    pending.current = { to: 'heading' };
  };

  /** Checks a set of fields; shows the errors and focuses the first one. Returns true when all pass. */
  const validate = (list: StepField[]) => {
    const found: Record<string, string> = {};
    for (const f of list) {
      const e = check(f, values);
      if (e) found[f.name] = e;
    }
    const names = Object.keys(found);
    setErrors(found);
    if (names.length) {
      pending.current = { to: 'field', name: names[0] ?? '' };
      setStatus(names.length === 1 ? '1 field needs attention.' : names.length + ' fields need attention.');
    }
    return names.length === 0;
  };

  const finish = () => {
    // Every step again, in case something changed since.
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      if (!s) continue;
      if (s.fields.some((f) => check(f, values))) {
        if (i !== step) go(i);
        // Runs after go(), so its errors and focus target win.
        validate(s.fields);
        return;
      }
    }
    setPhase('submitting');
    setSubmitError('');
    setStatus('Submitting…');
    const done = () => {
      if (!alive.current) return;
      setPhase('done');
      setStatus('');
      pending.current = { to: 'done' };
    };
    const fail = (err: unknown) => {
      if (!alive.current) return;
      const msg = err instanceof Error && err.message ? err.message : 'Something went wrong. Please try again.';
      setPhase('form');
      setSubmitError(msg);
      setStatus('');
    };
    if (!onSubmit) {
      // Sample: pretend to send for a moment.
      timer.current = window.setTimeout(done, 900);
      return;
    }
    try {
      Promise.resolve(onSubmit({ ...values })).then(done, fail);
    } catch (err) {
      fail(err);
    }
  };

  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || phase === 'done') return;
    if (step < last) {
      if (validate(fields)) go(step + 1);
    } else if (onReview || validate(fields)) finish();
  };

  const change = (f: StepField, v: StepValue) => {
    const next = { ...values, [f.name]: v };
    setValues(next);
    // Once an error shows, it updates as the person types.
    if (errors[f.name] !== undefined) {
      const e = check(f, next);
      setErrors((prev) => {
        const copy = { ...prev };
        if (e) copy[f.name] = e;
        else delete copy[f.name];
        return copy;
      });
    }
  };

  const restart = () => {
    setValues({ ...defaultValues });
    setPhase('form');
    setSubmitError('');
    go(0);
    setDir(undefined);
  };

  const fieldId = (f: StepField) => uid + '-' + f.name.replace(/[^\\w-]/g, '_');
  const errorNames = fields.filter((f) => errors[f.name]).map((f) => f.label);
  const vars = { '--step-radius': Math.max(0, radius) + 'px', '--step-accent-prop': accent } as CSSProperties;
  const stepNames = [...steps.map((s) => s.title), ...(review ? [reviewTitle] : [])];

  const renderField = (f: StepField) => {
    const type = f.type ?? 'text';
    const id = fieldId(f);
    const err = errors[f.name];
    const describedBy = [f.hint ? id + '-hint' : '', err ? id + '-err' : ''].filter(Boolean).join(' ') || undefined;
    const v = val(f);
    const ref = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null) => {
      if (el) fieldRefs.current.set(f.name, el);
      else fieldRefs.current.delete(f.name);
    };
    const common = {
      id,
      name: f.name,
      required: f.required,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': describedBy,
    };
    const extra = (
      <>
        {f.hint && (
          <span id={id + '-hint'} className="cg-step__hint">
            {f.hint}
          </span>
        )}
        {err && (
          <span id={id + '-err'} className="cg-step__error">
            {svg(ICON_ALERT)}
            <span>{err}</span>
          </span>
        )}
      </>
    );
    if (type === 'checkbox')
      return (
        <div key={f.name} className="cg-step__field" data-invalid={err ? true : undefined}>
          <label className="cg-step__check" htmlFor={id}>
            <input data-m="socket" {...common} ref={ref} type="checkbox" className="cg-step__box" checked={v === true} onChange={(e) => change(f, e.target.checked)} />
            <span>
              {f.label}
              {!f.required && <span className="cg-step__opt"> (optional)</span>}
            </span>
          </label>
          {extra}
        </div>
      );
    const label = (
      <label className="cg-step__label" htmlFor={id}>
        {f.label}
        {!f.required && <span className="cg-step__opt"> (optional)</span>}
      </label>
    );
    const text = typeof v === 'string' ? v : '';
    return (
      <div key={f.name} className="cg-step__field" data-invalid={err ? true : undefined}>
        {label}
        {type === 'textarea' ? (
          <textarea data-m="well" {...common} ref={ref} className="cg-step__control cg-step__area" rows={4} placeholder={f.placeholder} autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)} />
        ) : type === 'select' ? (
          <span className="cg-step__select">
            <select data-m="well" {...common} ref={ref} className="cg-step__control" autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)}>
              <option value="">{f.placeholder ?? 'Choose…'}</option>
              {optionsOf(f).map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <span className="cg-step__chev">{svg(ICON_DOWN, 18)}</span>
          </span>
        ) : (
          <input data-m="well" {...common} ref={ref} className="cg-step__control" type={type} placeholder={f.placeholder} autoComplete={f.autoComplete} spellCheck={type === 'text' ? undefined : false} value={text} onChange={(e) => change(f, e.target.value)} />
        )}
        {extra}
      </div>
    );
  };

  const shown = (f: StepField) => {
    const v = val(f);
    const type = f.type ?? 'text';
    if (type === 'checkbox') return v === true ? 'Yes' : 'No';
    const s = typeof v === 'string' ? v.trim() : '';
    if (!s) return <span className="cg-step__none">Not given</span>;
    if (type === 'password')
      return (
        <>
          <span aria-hidden="true">{'•'.repeat(Math.min(s.length, 12))}</span>
          <span className="cg-step__sr">Hidden</span>
        </>
      );
    if (type === 'select') return optionsOf(f).find((o) => o.value === s)?.label ?? s;
    return s;
  };

  return (
    <div data-m="pane" id={anchor} data-mech="step-form" className={'cg-step ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {title && (
        <div className="cg-step__top">
          <h2 className="cg-step__title">{title}</h2>
          {!onSubmit && <span className="cg-step__sample">Sample form</span>}
        </div>
      )}
      {phase === 'done' ? (
        <div className="cg-step__done">
          <span className="cg-step__done-mark" aria-hidden="true">
            {svg(ICON_OK, 28)}
          </span>
          <h3 ref={doneRef} tabIndex={-1} className="cg-step__heading">
            {successTitle}
          </h3>
          <p className="cg-step__desc">{onSubmit ? successText : successText + ' (Sample form: nothing was sent.)'}</p>
          <button data-m="key" type="button" className="cg-step__btn cg-step__btn--ghost" onClick={restart}>
            Start over
          </button>
        </div>
      ) : (
        <>
          <ol className="cg-step__steps" aria-label="Form progress">
            {stepNames.map((name, i) => {
              const state = i < step ? 'done' : i === step ? 'current' : 'todo';
              const inner = (
                <>
                  <span data-m="cap" className="cg-step__dot" aria-hidden="true">
                    {state === 'done' ? svg(ICON_OK, 14) : i + 1}
                  </span>
                  <span className="cg-step__name">
                    <span className="cg-step__sr">{'Step ' + (i + 1) + ': '}</span>
                    {name}
                    {state === 'done' && <span className="cg-step__sr">, completed</span>}
                  </span>
                </>
              );
              return (
                <li key={i} className="cg-step__item" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                  {i > 0 && (
                    <span className="cg-step__line" aria-hidden="true">
                      <span data-m="gauge" className="cg-step__fill" />
                    </span>
                  )}
                  {state === 'done' && !busy ? (
                    <button type="button" className="cg-step__jump" onClick={() => go(i)}>
                      {inner}
                    </button>
                  ) : (
                    <span className="cg-step__jump">{inner}</span>
                  )}
                </li>
              );
            })}
          </ol>
          <form className="cg-step__form" noValidate onSubmit={onFormSubmit} aria-busy={busy || undefined}>
            <div data-m="flap" key={step} className="cg-step__panel" data-dir={dir}>
              <fieldset className="cg-step__set" disabled={busy}>
                <legend className="cg-step__legend">
                  <h3 ref={headingRef} tabIndex={-1} className="cg-step__heading">
                    <span className="cg-step__count">{'Step ' + (step + 1) + ' of ' + total}</span>
                    <span className="cg-step__sr">: </span>
                    {onReview ? reviewTitle : current?.title}
                  </h3>
                </legend>
                {onReview ? (
                  <>
                    <p className="cg-step__desc">{steps.length ? 'Check your answers, then submit.' : 'There is nothing to fill in.'}</p>
                    <div className="cg-step__review">
                      {steps.map((s, si) => (
                        <div key={si} className="cg-step__group" role="group" aria-label={s.title}>
                          <div className="cg-step__group-head">
                            <span className="cg-step__group-title">{s.title}</span>
                            <button data-m="key" type="button" className="cg-step__edit" onClick={() => go(si)} aria-label={'Edit ' + s.title}>
                              Edit
                            </button>
                          </div>
                          <dl className="cg-step__list">
                            {s.fields.map((f) => (
                              <div key={f.name} className="cg-step__pair">
                                <dt>{f.label}</dt>
                                <dd>{shown(f)}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    {current?.description && <p className="cg-step__desc">{current.description}</p>}
                    {errorNames.length > 0 && (
                      <p className="cg-step__summary">
                        {svg(ICON_ALERT)}
                        <span>{(errorNames.length === 1 ? '1 field needs' : errorNames.length + ' fields need') + ' attention: ' + errorNames.join(', ') + '.'}</span>
                      </p>
                    )}
                    <div className="cg-step__fields">{fields.map(renderField)}</div>
                  </>
                )}
              </fieldset>
            </div>
            {submitError && (
              <p className="cg-step__failed" role="alert">
                {svg(ICON_ALERT)}
                <span>{'Could not submit: ' + submitError}</span>
              </p>
            )}
            <div className="cg-step__nav">
              {step > 0 && (
                <button data-m="key" type="button" className="cg-step__btn cg-step__btn--ghost" disabled={busy} onClick={() => go(step - 1)}>
                  {backLabel}
                </button>
              )}
              <button data-m="main" type="submit" className="cg-step__btn cg-step__btn--primary" aria-disabled={busy || undefined}>
                {busy && <span className="cg-step__spin" aria-hidden="true" />}
                {step < last ? nextLabel : busy ? 'Submitting…' : submitLabel}
              </button>
            </div>
          </form>
        </>
      )}
      <div className="cg-step__sr" role="status" aria-live="polite">
        {status}
      </div>
    </div>
  );
}
`;export{e as default};