var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='step-form'] {
  --m-a: var(--step-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='step-form'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Socket: a checkbox whose block snaps in. */
[data-mech] [data-m~='socket'] {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  flex: none;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-well);
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.35);
  cursor: pointer;
}
[data-mech] [data-m~='socket']::before {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 3px;
  background: var(--m-a);
  transform: scale(0);
  transition: transform 0.24s var(--m-snap);
}
[data-mech] [data-m~='socket']:checked::before {
  transform: none;
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
[data-mech='step-form'] [data-state='current'] [data-m~='cap'],
[data-mech='step-form'] [data-state='done'] [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/root relative box-border w-full max-w-[640px] @container isolate p-7 overflow-hidden border border-[color:var(--step-border)] rounded-[var(--step-radius)] bg-[color:var(--step-bg)] text-[color:var(--step-fg)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--step-accent:var(--cg-accent,var(--step-accent-prop,#ff5a1f))] [--step-focus:var(--cg-focus,var(--step-strong))] [--step-ink:var(--cg-on-accent,oklch(from_var(--step-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] data-[theme=dark]:[--step-bg:var(--cg-card,#232328)] data-[theme=dark]:[--step-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--step-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--step-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--step-line:#888888] data-[theme=dark]:[--step-field:color-mix(in_oklab,var(--step-fg)_4%,var(--step-bg))] data-[theme=dark]:[--step-strong:var(--step-accent)] data-[theme=dark]:[--step-indigo:#7b6cff] data-[theme=dark]:[--step-danger:#ff9db0] data-[theme=light]:[--step-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--step-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--step-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--step-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--step-line:#777777] data-[theme=light]:[--step-field:color-mix(in_oklab,var(--step-fg)_3%,var(--step-bg))] data-[theme=light]:[--step-strong:color-mix(in_oklab,var(--step-accent)_66%,#000)] data-[theme=light]:[--step-indigo:#4b3fd6] data-[theme=light]:[--step-danger:#c0264f] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[220px] before:-z-10 before:pointer-events-none  data-[decoration=none]:before:hidden forced-colors:before:hidden @max-[460px]:py-5 @max-[460px]:px-4 ",
  top: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-[22px]",
  title: "m-0 min-w-0 [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[24px] font-[650] tracking-[-0.02em] leading-[1.2] [overflow-wrap:anywhere]",
  sample: "py-1 px-2.5 border border-[color:var(--step-border)] rounded-[10px] text-[color:var(--step-muted)] text-[13px] font-semibold tracking-[0.02em]",
  steps: "flex mt-0 mx-0 mb-[26px] p-0 list-none",
  item: "group/item relative flex-[1_1_0] min-w-0",
  line: "absolute top-[21px] left-[calc(-50%+24px)] right-[calc(50%+24px)] h-0.5 rounded-[2px] bg-[color:var(--step-border)] overflow-hidden pointer-events-none forced-colors:bg-[CanvasText]",
  fill: "absolute inset-0 bg-[color:var(--step-accent)] [transform:scaleX(0)] origin-left [transition:transform_.5s_cubic-bezier(0.2,0.8,0.2,1)] group-data-[state=done]/item:[transform:scaleX(1)] group-data-[state=current]/item:[transform:scaleX(1)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight]",
  jump: "flex flex-col items-center gap-1.5 box-border w-full min-h-11 pt-1 px-1 pb-0.5 border-0 rounded-[10px] bg-transparent text-[color:var(--step-muted)] [font:inherit] text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)]",
  jumpButton: "group/jump cursor-pointer",
  dot: "grid place-items-center box-border w-[34px] h-[34px] border-[1.5px] border-[color:var(--step-line)] rounded-full bg-[color:var(--step-bg)] text-[14px] font-[650] tabular-nums [transition:background-color_.3s_ease,border-color_.3s_ease,color_.3s_ease] group-data-[state=current]/item:border-2 group-data-[state=current]/item:border-[color:var(--step-strong)] group-data-[state=current]/item:text-[color:var(--step-strong)] group-data-[state=current]/item:[box-shadow:0_0_0_5px_color-mix(in_oklab,var(--step-accent)_18%,transparent)] group-data-[decoration=none]/root:group-data-[state=current]/item:[box-shadow:none] group-data-[state=done]/item:border-[color:var(--step-accent)] group-data-[state=done]/item:bg-[color:var(--step-accent)] group-data-[state=done]/item:text-[color:var(--step-ink)] motion-reduce:[transition:none] forced-colors:group-data-[state=current]/item:border-[Highlight] forced-colors:group-data-[state=done]/item:[forced-color-adjust:none] forced-colors:group-data-[state=done]/item:bg-[Highlight] forced-colors:group-data-[state=done]/item:text-[HighlightText]",
  name: "max-w-full text-[13px] leading-[1.3] [overflow-wrap:anywhere] group-hover/jump:text-[color:var(--step-fg)] group-hover/jump:underline group-hover/jump:underline-offset-[3px] group-data-[state=current]/item:text-[color:var(--step-fg)] group-data-[state=current]/item:font-[650] @max-[460px]:group-data-[state=done]/item:sr-only @max-[460px]:group-data-[state=todo]/item:sr-only",
  form: "block m-0",
  panel: "data-[dir]:[transition:opacity_.32s_ease,transform_.42s_cubic-bezier(0.2,0.8,0.2,1)] starting:data-[dir=next]:opacity-0 starting:data-[dir=next]:[transform:translateX(24px)] starting:data-[dir=back]:opacity-0 starting:data-[dir=back]:[transform:translateX(-24px)] motion-reduce:[transition:none]",
  set: "min-w-0 m-0 p-0 border-0",
  legend: "w-full p-0",
  heading: "m-0 [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[22px] font-[650] tracking-[-0.015em] leading-[1.25] [overflow-wrap:anywhere] focus:outline-none",
  count: "block mb-1 text-[color:var(--step-strong)] [font:600_13px/1.3_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] ",
  desc: "mt-1.5 mx-0 mb-0 text-[color:var(--step-muted)] text-[15px] leading-normal [overflow-wrap:anywhere]",
  doneDesc: "m-0 text-[color:var(--step-muted)] text-[15px] leading-normal [overflow-wrap:anywhere]",
  fields: "grid gap-[18px] mt-5",
  field: "grid gap-[7px] min-w-0",
  label: "text-[14px] font-semibold leading-[1.35] [overflow-wrap:anywhere]",
  opt: "text-[color:var(--step-muted)] font-normal",
  control: "box-border w-full min-h-12 m-0 py-[11px] px-3.5 border border-[color:var(--step-line)] rounded-[10px] bg-[color:var(--step-field)] text-[color:var(--step-fg)] [font:inherit] text-[16px] leading-[1.4] [transition:border-color_.2s_ease] placeholder:text-[color:var(--step-muted)] placeholder:opacity-100 hover:border-[color:var(--step-muted)] focus-visible:border-[color:var(--step-strong)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[color:var(--step-focus)] aria-[invalid=true]:border-[color:var(--step-danger)] motion-reduce:[transition:none] forced-colors:aria-[invalid=true]:border-[Mark]",
  area: "min-h-[116px] resize-y",
  selectControl: "appearance-none pr-11 cursor-pointer [&>option]:bg-[color:var(--step-bg)] [&>option]:text-[color:var(--step-fg)]",
  select: "relative block",
  chev: "absolute top-1/2 right-3.5 grid text-[color:var(--step-muted)] [transform:translateY(-50%)] pointer-events-none",
  check: "flex items-start gap-3 min-h-11 py-2.5 px-0 box-border text-[15px] leading-[1.45] [overflow-wrap:anywhere] cursor-pointer",
  box: "flex-none w-5 h-5 mt-px mx-0 mb-0 [accent-color:var(--step-strong)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)]",
  hint: "text-[color:var(--step-muted)] text-[13px] leading-[1.45] [overflow-wrap:anywhere]",
  error: "flex items-start gap-[7px] text-[color:var(--step-danger)] text-[13px] font-[550] leading-[1.45] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-px",
  summary: "flex items-start gap-[7px] mt-4 mx-0 mb-0 py-[11px] px-3.5 border-l-[3px] border-[color:var(--step-danger)] rounded-[10px] bg-[color:color-mix(in_oklab,var(--step-danger)_9%,var(--step-bg))] text-[color:var(--step-danger)] text-[14px] font-[550] leading-[1.45] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-px forced-colors:border-[Mark]",
  review: "grid gap-3 mt-[18px]",
  group: "pt-1.5 pr-2 pb-3.5 pl-4 border border-[color:var(--step-border)] rounded-[16px] bg-[color:var(--step-field)]",
  groupHead: "flex items-center justify-between gap-3",
  groupTitle: "min-w-0 text-[15px] font-[650] [overflow-wrap:anywhere]",
  edit: "flex-none min-w-11 min-h-11 py-0 px-3 border-0 rounded-[10px] bg-transparent text-[color:var(--step-strong)] [font:inherit] text-[14px] font-semibold underline underline-offset-[3px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)]",
  list: "grid gap-2 mt-0.5 mr-2 mb-0 ml-0",
  pair: "grid grid-cols-[minmax(0,11em)_minmax(0,1fr)] gap-x-3.5 gap-y-0.5 text-[14px] leading-[1.45] @max-[460px]:grid-cols-[minmax(0,1fr)]",
  dt: "text-[color:var(--step-muted)] [overflow-wrap:anywhere]",
  dd: "m-0 [overflow-wrap:anywhere] whitespace-pre-line",
  none: "text-[color:var(--step-muted)] italic",
  nav: "flex flex-wrap justify-end gap-3 mt-[26px]",
  btn: "inline-flex items-center justify-center gap-[9px] box-border min-h-12 py-0 px-[22px] border border-transparent rounded-[10px] [font:inherit] text-[15px] font-[650] cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease,transform_.2s_ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--step-focus)] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:[transition:none] motion-reduce:active:[transform:none] @max-[460px]:flex-auto forced-colors:border-[ButtonText]",
  primary: "ml-auto bg-[var(--step-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--step-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] shadow-[0_4px_0_color-mix(in_oklab,var(--step-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--step-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--step-accent),#000_48%)] active:[translate:0_3px] aria-disabled:cursor-progress",
  ghost: "border-[color:var(--step-line)] bg-transparent text-[color:var(--step-fg)] hover:border-[color:var(--step-fg)]",
  spin: "w-4 h-4 box-border border-2 border-current border-r-transparent rounded-full animate-spin motion-reduce:[animation-duration:2.4s]",
  done: "grid justify-items-start gap-3 pt-2 px-0 pb-1",
  doneMark: "grid place-items-center w-14 h-14 rounded-full bg-[color:var(--step-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--step-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
  sr: "sr-only",
};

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
          <span id={id + '-hint'} className={C.hint}>
            {f.hint}
          </span>
        )}
        {err && (
          <span id={id + '-err'} className={C.error}>
            {svg(ICON_ALERT)}
            <span>{err}</span>
          </span>
        )}
      </>
    );
    if (type === 'checkbox')
      return (
        <div key={f.name} className={C.field} data-invalid={err ? true : undefined}>
          <label className={C.check} htmlFor={id}>
            <input data-m="socket" {...common} ref={ref} type="checkbox" className={C.box} checked={v === true} onChange={(e) => change(f, e.target.checked)} />
            <span>
              {f.label}
              {!f.required && <span className={C.opt}> (optional)</span>}
            </span>
          </label>
          {extra}
        </div>
      );
    const label = (
      <label className={C.label} htmlFor={id}>
        {f.label}
        {!f.required && <span className={C.opt}> (optional)</span>}
      </label>
    );
    const text = typeof v === 'string' ? v : '';
    return (
      <div key={f.name} className={C.field} data-invalid={err ? true : undefined}>
        {label}
        {type === 'textarea' ? (
          <textarea data-m="well" {...common} ref={ref} className={C.control + ' ' + C.area} rows={4} placeholder={f.placeholder} autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)} />
        ) : type === 'select' ? (
          <span className={C.select}>
            <select data-m="well" {...common} ref={ref} className={C.control + ' ' + C.selectControl} autoComplete={f.autoComplete} value={text} onChange={(e) => change(f, e.target.value)}>
              <option value="">{f.placeholder ?? 'Choose…'}</option>
              {optionsOf(f).map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <span className={C.chev}>{svg(ICON_DOWN, 18)}</span>
          </span>
        ) : (
          <input data-m="well" {...common} ref={ref} className={C.control} type={type} placeholder={f.placeholder} autoComplete={f.autoComplete} spellCheck={type === 'text' ? undefined : false} value={text} onChange={(e) => change(f, e.target.value)} />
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
    if (!s) return <span className={C.none}>Not given</span>;
    if (type === 'password')
      return (
        <>
          <span aria-hidden="true">{'•'.repeat(Math.min(s.length, 12))}</span>
          <span className={C.sr}>Hidden</span>
        </>
      );
    if (type === 'select') return optionsOf(f).find((o) => o.value === s)?.label ?? s;
    return s;
  };

  return (
    <div data-m="pane" id={anchor} data-mech="step-form" className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars}>
      {title && (
        <div className={C.top}>
          <h2 className={C.title}>{title}</h2>
          {!onSubmit && <span className={C.sample}>Sample form</span>}
        </div>
      )}
      {phase === 'done' ? (
        <div className={C.done}>
          <span className={C.doneMark} aria-hidden="true">
            {svg(ICON_OK, 28)}
          </span>
          <h3 ref={doneRef} tabIndex={-1} className={C.heading}>
            {successTitle}
          </h3>
          <p className={C.doneDesc}>{onSubmit ? successText : successText + ' (Sample form: nothing was sent.)'}</p>
          <button data-m="key" type="button" className={C.btn + ' ' + C.ghost} onClick={restart}>
            Start over
          </button>
        </div>
      ) : (
        <>
          <ol className={C.steps} aria-label="Form progress">
            {stepNames.map((name, i) => {
              const state = i < step ? 'done' : i === step ? 'current' : 'todo';
              const inner = (
                <>
                  <span data-m="cap" className={C.dot} aria-hidden="true">
                    {state === 'done' ? svg(ICON_OK, 14) : i + 1}
                  </span>
                  <span className={C.name}>
                    <span className={C.sr}>{'Step ' + (i + 1) + ': '}</span>
                    {name}
                    {state === 'done' && <span className={C.sr}>, completed</span>}
                  </span>
                </>
              );
              return (
                <li key={i} className={C.item} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                  {i > 0 && (
                    <span className={C.line} aria-hidden="true">
                      <span data-m="gauge" className={C.fill} />
                    </span>
                  )}
                  {state === 'done' && !busy ? (
                    <button type="button" className={C.jump + ' ' + C.jumpButton} onClick={() => go(i)}>
                      {inner}
                    </button>
                  ) : (
                    <span className={C.jump}>{inner}</span>
                  )}
                </li>
              );
            })}
          </ol>
          <form className={C.form} noValidate onSubmit={onFormSubmit} aria-busy={busy || undefined}>
            <div data-m="flap" key={step} className={C.panel} data-dir={dir}>
              <fieldset className={C.set} disabled={busy}>
                <legend className={C.legend}>
                  <h3 ref={headingRef} tabIndex={-1} className={C.heading}>
                    <span className={C.count}>{'Step ' + (step + 1) + ' of ' + total}</span>
                    <span className={C.sr}>: </span>
                    {onReview ? reviewTitle : current?.title}
                  </h3>
                </legend>
                {onReview ? (
                  <>
                    <p className={C.desc}>{steps.length ? 'Check your answers, then submit.' : 'There is nothing to fill in.'}</p>
                    <div className={C.review}>
                      {steps.map((s, si) => (
                        <div key={si} className={C.group} role="group" aria-label={s.title}>
                          <div className={C.groupHead}>
                            <span className={C.groupTitle}>{s.title}</span>
                            <button data-m="key" type="button" className={C.edit} onClick={() => go(si)} aria-label={'Edit ' + s.title}>
                              Edit
                            </button>
                          </div>
                          <dl className={C.list}>
                            {s.fields.map((f) => (
                              <div key={f.name} className={C.pair}>
                                <dt className={C.dt}>{f.label}</dt>
                                <dd className={C.dd}>{shown(f)}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    {current?.description && <p className={C.desc}>{current.description}</p>}
                    {errorNames.length > 0 && (
                      <p className={C.summary}>
                        {svg(ICON_ALERT)}
                        <span>{(errorNames.length === 1 ? '1 field needs' : errorNames.length + ' fields need') + ' attention: ' + errorNames.join(', ') + '.'}</span>
                      </p>
                    )}
                    <div className={C.fields}>{fields.map(renderField)}</div>
                  </>
                )}
              </fieldset>
            </div>
            {submitError && (
              <p className={C.summary} role="alert">
                {svg(ICON_ALERT)}
                <span>{'Could not submit: ' + submitError}</span>
              </p>
            )}
            <div className={C.nav}>
              {step > 0 && (
                <button data-m="key" type="button" className={C.btn + ' ' + C.ghost} disabled={busy} onClick={() => go(step - 1)}>
                  {backLabel}
                </button>
              )}
              <button data-m="main" type="submit" className={C.btn + ' ' + C.primary} aria-disabled={busy || undefined}>
                {busy && <span className={C.spin} aria-hidden="true" />}
                {step < last ? nextLabel : busy ? 'Submitting…' : submitLabel}
              </button>
            </div>
          </form>
        </>
      )}
      <div className={C.sr} role="status" aria-live="polite">
        {status}
      </div>
    <style>{mech}</style></div>
  );
}
`;export{e as default};