var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='prompt-hero'] {
  --m-a: var(--ph-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='prompt-hero'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface PromptSuggestion {
  /** Typed into the box by the demo, and put there when the chip is clicked. */
  prompt: string;
  /** Short chip text. Defaults to the prompt. */
  label?: string;
  /** Sample reply shown in the preview panel. Written in advance, not generated. */
  reply?: string;
}

/**
 * PromptHero — a full hero with a big headline and an AI-style prompt box.
 * While nobody is using it, sample prompts type themselves in one character
 * at a time and a sample reply answers below, joined by a crimson elbow line.
 * The demo stops for good the moment the visitor focuses the box.
 */
export interface PromptHeroProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Visible label of the prompt box. */
  label?: string;
  placeholder?: string;
  submitLabel?: string;
  /** Sample prompts with their sample replies. The built-in ones are sample data. */
  suggestions?: PromptSuggestion[];
  /** How many suggestions show as chips (the demo cycles through all of them). */
  chipCount?: number;
  chipsLabel?: string;
  /** Badge on the preview panel. */
  previewLabel?: string;
  previewNote?: string;
  /** Type the suggestions in by themselves while the box is idle. */
  autoType?: boolean;
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Called with the trimmed prompt when the visitor sends it. */
  onSubmit?: (prompt: string) => void;
  /** Line under the sent prompt. Defaults to a note that depends on onSubmit. */
  sentText?: string;
  /** Minimum height of the section, e.g. '100svh'. Content is centred vertically. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample prompts and replies: written in advance to show the idea. Replace them. */
const SAMPLE_SUGGESTIONS: PromptSuggestion[] = [
  {
    prompt: 'Draft a friendly reminder for an unpaid invoice',
    label: 'Invoice reminder',
    reply: 'Hi Sam, a quick nudge on invoice 1042, which was due last Friday. If it is already on its way, thank you and please ignore this. If something is holding it up, tell me and we will sort it out together.',
  },
  {
    prompt: 'Turn these meeting notes into three action items',
    label: 'Meeting notes',
    reply: '1. Mira sends the revised quote by Thursday. 2. Joel books the venue walkthrough. 3. Everyone reads the brand draft before the Monday call.',
  },
  {
    prompt: 'Explain what a CDN does in one sentence',
    label: 'Explain a CDN',
    reply: 'A CDN keeps copies of your site on servers around the world, so every visitor loads it from one nearby and pages open faster.',
  },
  {
    prompt: 'Suggest three names for a neighbourhood bakery',
    label: 'Name a bakery',
    reply: 'Second Rise, Crumb & Corner, The Morning Loaf. Check your local business register before you fall for one.',
  },
];

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/ph grid content-center relative isolate overflow-clip box-border w-full py-[clamp(40px,8vw,104px)] px-[var(--cg-section-x,clamp(20px,5vw,56px))] bg-[color:var(--ph-bg)] text-[color:var(--ph-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--ph-accent:var(--cg-accent,var(--ph-accent-prop,#ff5a1f))] [--ph-focus:var(--cg-focus,var(--ph-fg))] data-[theme=dark]:[--ph-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--ph-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--ph-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--ph-card:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--ph-card-fg:var(--cg-fg,var(--ph-fg))] data-[theme=dark]:[--ph-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--ph-control:#5e5e5e] data-[theme=light]:[--ph-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--ph-fg:var(--cg-fg,#101011)] data-[theme=light]:[--ph-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--ph-card:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--ph-card-fg:var(--cg-fg,var(--ph-fg))] data-[theme=light]:[--ph-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--ph-control:#8f8f8f]",
  inner: "@container w-full max-w-[calc(var(--cg-section-max,1240px)_-_2*var(--cg-section-x,clamp(20px,5vw,56px)))] mx-auto",
  grid: "grid grid-cols-[minmax(0,1fr)] gap-6 @min-[760px]:grid-cols-12 @min-[760px]:gap-x-6 @min-[760px]:gap-y-8",
  head: "min-w-0 mb-2 @min-[760px]:[grid-column:1/span_10]",
  eyebrow: "inline-flex items-center gap-2.5 m-0 mb-5 text-[color:var(--ph-muted)] text-[14px] font-medium leading-[1.3] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[color:var(--ph-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  title: "m-0 max-w-[15ch] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(38px,7.6cqi,88px)] font-semibold leading-none tracking-[-0.04em] [text-wrap:balance] [overflow-wrap:anywhere]",
  caret: "inline-block w-[0.09em] h-[0.78em] ml-[0.08em] align-[-0.04em] bg-[color:var(--ph-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  text: "max-w-[54ch] mt-[22px] mb-0 mx-0 text-[color:var(--ph-muted)] text-[length:clamp(16px,2.1cqi,19px)] leading-[1.6] [overflow-wrap:anywhere]",
  form: "min-w-0 p-3 border border-[color:var(--ph-border)] rounded-[10px] bg-[color:var(--ph-card)] text-[color:var(--ph-card-fg)] @min-[760px]:[grid-column:1/span_8]",
  bar: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 min-h-11 pt-0 pr-1 pb-1.5 pl-2",
  label: "text-[14px] font-medium leading-[1.3] [overflow-wrap:anywhere]",
  state: "text-[color:var(--ph-muted)] text-[13px]",
  pause: "inline-flex items-center gap-2 min-h-11 px-3 py-0 border border-transparent rounded-[10px] bg-transparent text-[color:var(--ph-muted)] [font:inherit] text-[13px] cursor-pointer [transition:color_.2s_ease,border-color_.2s_ease] hover:text-[color:var(--ph-card-fg)] hover:border-[color:var(--ph-border)] data-[paused]:text-[color:var(--ph-card-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ph-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  field: "group/field relative [contain:inline-size] border border-[color:var(--ph-control)] rounded-[10px] bg-transparent [transition:border-color_.2s_ease] focus-within:border-[color:var(--ph-fg)] focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-[color:var(--ph-focus)] motion-reduce:[transition:none] forced-colors:border-[CanvasText] forced-colors:focus-within:outline-[Highlight]",
  input: "block w-full min-h-[calc(3*1.5em+32px)] max-h-[18em] [field-sizing:content] m-0 py-4 px-[18px] border-0 rounded-[inherit] outline-none bg-transparent text-[color:var(--ph-card-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(17px,2.4cqi,21px)] leading-[1.5] tracking-[-0.005em] whitespace-pre-wrap [overflow-wrap:anywhere] resize-y placeholder:text-[color:var(--ph-muted)] placeholder:opacity-100 group-data-[ghost]/field:placeholder:text-transparent",
  ghost: "absolute inset-0 overflow-hidden py-4 px-[18px] text-[color:var(--ph-muted)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(17px,2.4cqi,21px)] leading-[1.5] tracking-[-0.005em] whitespace-pre-wrap [overflow-wrap:anywhere] pointer-events-none forced-colors:text-[GrayText]",
  cursor: "inline-block w-0.5 h-[1.15em] ml-0.5 align-[-0.2em] bg-[color:var(--ph-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  foot: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 pt-3 pr-0.5 pb-0.5 pl-2",
  hint: "flex-[1_1_14em] m-0 text-[color:var(--ph-muted)] text-[13px] leading-[1.4] data-[error]:text-[color:var(--ph-card-fg)] data-[error]:font-semibold data-[error]:before:content-['!_'] data-[error]:before:text-[color:var(--ph-accent)]",
  send: "inline-flex items-center justify-center gap-2.5 min-w-28 min-h-12 ml-auto px-5 py-0 border rounded-[10px] [font:inherit] text-[15px] font-medium cursor-pointer [transition:transform_.2s_ease,opacity_.2s_ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ph-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText] bg-[var(--ph-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--ph-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--ph-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--ph-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--ph-accent),#000_48%)] active:[translate:0_3px]",
  chips: "min-w-0 @min-[760px]:[grid-column:9/span_4] @min-[760px]:self-start @min-[760px]:pt-1.5",
  chipsTitle: "m-0 mb-1.5 text-[color:var(--ph-muted)] text-[14px] font-medium leading-[1.3]",
  chipList: "m-0 p-0 list-none [&>li]:border-t [&>li]:border-[color:var(--ph-border)] [&>li:last-child]:border-b",
  chip: "group/chip flex items-baseline gap-3.5 w-full min-h-12 py-3 px-1.5 border-0 rounded-[10px] bg-transparent text-[color:var(--ph-fg)] [font:inherit] text-[15px] leading-[1.4] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ph-focus)]",
  num: "flex-none text-[color:var(--ph-muted)] [font:500_13px/1_var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] tracking-[0.06em]",
  chipText: "min-w-0 [overflow-wrap:anywhere] [transition:transform_.25s_cubic-bezier(0.2,0.8,0.2,1)] group-hover/chip:[transform:translateX(4px)] group-hover/chip:underline group-hover/chip:decoration-[color:var(--ph-accent)] group-hover/chip:decoration-1 group-hover/chip:underline-offset-4 motion-reduce:[transition:none]",
  preview: "relative min-w-0 m-0 ml-[22px] pt-5 px-[22px] pb-6 border-l-2 border-[color:var(--ph-accent)] rounded-none bg-transparent before:content-[''] before:absolute before:right-full before:-top-6 before:w-[22px] before:h-[52px] before:border-l before:border-b before:border-[color:var(--ph-control)] before:rounded-bl-[10px] @min-[760px]:[grid-column:4/span_9] @min-[760px]:ml-0 @min-[760px]:before:-top-8 @min-[760px]:before:w-[calc((100cqi_-_264px)/8_+_48px)] @min-[760px]:before:h-16 @min-[760px]:before:rounded-bl-[10px] forced-colors:border-[CanvasText] forced-colors:before:border-[CanvasText]",
  cap: "flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3.5",
  badge: "py-[3px] px-2.5 border border-[color:var(--ph-border)] rounded-[10px] text-[color:var(--ph-fg)] text-[13px] font-medium leading-[1.4] forced-colors:border-[ButtonText]",
  note: "text-[color:var(--ph-muted)] text-[13px] leading-[1.4] [overflow-wrap:anywhere]",
  sent: "",
  replies: "group/rep grid",
  reply: "[grid-area:1/1] min-w-0 invisible opacity-0 [transform:translateY(8px)] motion-safe:[transition:opacity_.3s_ease,transform_.45s_cubic-bezier(0.2,0.8,0.2,1),visibility_0s_linear_.45s] data-[on]:visible data-[on]:opacity-100 data-[on]:[transform:none] motion-safe:data-[on]:[transition-delay:0s] group-data-[phase=thinking]/rep:data-[on]:invisible group-data-[phase=thinking]/rep:data-[on]:opacity-0 group-data-[phase=thinking]/rep:data-[on]:[transform:translateY(8px)] motion-safe:group-data-[phase=thinking]/rep:data-[on]:[transition-delay:0s,0s,.45s] group-data-[phase=clear]/rep:data-[on]:invisible group-data-[phase=clear]/rep:data-[on]:opacity-0 group-data-[phase=clear]/rep:data-[on]:[transform:translateY(8px)] motion-safe:group-data-[phase=clear]/rep:data-[on]:[transition-delay:0s,0s,.45s]",
  ask: "m-0 mb-2 text-[color:var(--ph-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  replyText: "max-w-[62ch] m-0 text-[length:clamp(16px,2.2cqi,19px)] leading-[1.6] [overflow-wrap:anywhere]",
  empty: "text-[color:var(--ph-muted)]",
  thinking: "[grid-area:1/1] min-w-0 flex items-center gap-2.5 self-start m-0 text-[color:var(--ph-muted)] text-[14px] opacity-0 motion-safe:[transition:opacity_.25s_ease] group-data-[phase=thinking]/rep:opacity-100",
  dots: "w-[26px] h-1.5 [background:radial-gradient(circle,var(--ph-accent)_2.5px,transparent_3px)_0_50%/10px_6px_repeat-x] forced-colors:[forced-color-adjust:none] forced-colors:[background:radial-gradient(circle,CanvasText_2.5px,transparent_3px)_0_50%/10px_6px_repeat-x]",
  sr: "sr-only",
};

const MOTION = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(MOTION).matches;
const watchMotion = (update: () => void) => {
  const media = window.matchMedia(MOTION);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
};

const HOLD = 2600;

export default function PromptHero({
  eyebrow = 'Sample AI assistant',
  title = 'Ask for the thing you actually need.',
  text = 'Describe a task in your own words and get a first draft back in seconds. Start typing, or pick one of the examples.',
  label = 'Your prompt',
  placeholder = 'Describe what you need…',
  submitLabel = 'Send',
  suggestions = SAMPLE_SUGGESTIONS,
  chipCount = 4,
  chipsLabel = 'Try an example',
  previewLabel = 'Sample reply',
  previewNote = 'Written in advance to show the idea, not generated.',
  autoType = true,
  typeSpeed = 38,
  onSubmit,
  sentText,
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: PromptHeroProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const fieldId = uid + '-field';
  const hintId = uid + '-hint';
  const list = useMemo(() => suggestions.filter((s) => s.prompt.trim() !== ''), [suggestions]);
  const chips = list.slice(0, Math.max(0, chipCount));
  const first = list[0];
  const canAnimate = autoType && list.length > 1;

  const reduced = useSyncExternalStore(watchMotion, readMotion, () => false);
  const [value, setValue] = useState('');
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  const [empty, setEmpty] = useState(false);
  const [announce, setAnnounce] = useState('');

  const rootRef = useRef<HTMLElement>(null);
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);
  const repliesRef = useRef<HTMLDivElement>(null);
  const caretToEnd = useRef(false);
  const pendingReply = useRef<number | null>(null);
  const answered = useRef(0);
  const kick = useRef<() => void>(() => {});
  const opts = useRef({ paused, stopped, reduced, speed: typeSpeed });

  useEffect(() => {
    opts.current = { paused, stopped, reduced, speed: Math.max(10, typeSpeed) };
    kick.current();
  });

  // Shows reply k in the preview stack. All replies share one grid cell, so the panel never changes height.
  const showReply = (k: number) => {
    const box = repliesRef.current;
    if (!box) return;
    for (const el of Array.from(box.children)) {
      if (!(el instanceof HTMLElement) || el.dataset['k'] === undefined) continue;
      if (el.dataset['k'] === String(k)) el.dataset['on'] = '';
      else delete el.dataset['on'];
    }
    box.dataset['phase'] = 'answer';
  };

  // After a chip: caret after the placed text, and its reply in the panel (the panel may have just come back).
  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (caretToEnd.current && field) {
      caretToEnd.current = false;
      field.setSelectionRange(field.value.length, field.value.length);
    }
    if (pendingReply.current !== null && repliesRef.current) {
      showReply(pendingReply.current);
      pendingReply.current = null;
    }
  });

  // The demo: type, answer, hold, erase, next. Timers run only on screen, with the tab visible, not paused.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !canAnimate) return undefined;
    let timer = 0;
    let onScreen = false;
    let i = 0;
    let pos = list[0]?.prompt.length ?? 0;
    let phase: 'type' | 'hold' | 'erase' = 'hold';

    const write = () => {
      const ghost = ghostRef.current;
      if (ghost) ghost.textContent = (list[i]?.prompt ?? '').slice(0, pos);
    };
    const setPhase = (p: string) => {
      const box = repliesRef.current;
      if (box) box.dataset['phase'] = p;
    };
    const running = () => {
      const o = opts.current;
      return onScreen && !document.hidden && !o.paused && !o.stopped && !o.reduced;
    };
    const stop = () => {
      window.clearTimeout(timer);
      timer = 0;
    };
    const step = () => {
      timer = 0;
      if (!running()) return;
      const prompt = list[i]?.prompt ?? '';
      const speed = opts.current.speed;
      let wait = speed;
      if (phase === 'type') {
        pos = Math.min(prompt.length, pos + 1);
        write();
        if (pos >= prompt.length) {
          answered.current = i;
          showReply(i);
          phase = 'hold';
          wait = HOLD;
        } else {
          const ch = prompt[pos - 1] ?? '';
          wait = ch === ' ' ? speed * 1.7 : /[.,;:!?]/.test(ch) ? speed * 5 : speed;
        }
      } else if (phase === 'hold') {
        phase = 'erase';
        setPhase('clear');
        wait = 240;
      } else {
        pos = Math.max(0, pos - Math.ceil(prompt.length / 16));
        write();
        if (pos === 0) {
          i = (i + 1) % list.length;
          phase = 'type';
          setPhase('thinking');
          wait = 420;
        } else wait = 24;
      }
      timer = window.setTimeout(step, wait);
    };
    const sync = () => {
      const o = opts.current;
      if (o.stopped) {
        stop();
        showReply(answered.current);
        return;
      }
      if (o.reduced) {
        // Reduced motion: the first suggestion, fully typed, and its reply. Nothing moves.
        stop();
        i = 0;
        pos = list[0]?.prompt.length ?? 0;
        phase = 'hold';
        answered.current = 0;
        write();
        showReply(0);
        return;
      }
      if (running()) {
        if (!timer) timer = window.setTimeout(step, phase === 'hold' ? HOLD : 80);
      } else stop();
    };
    kick.current = sync;

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) onScreen = e.isIntersecting;
      sync();
    });
    // Start from a clean first suggestion (also after the list changes).
    if (!opts.current.stopped) {
      write();
      showReply(0);
    }
    io.observe(root);
    document.addEventListener('visibilitychange', sync);
    // A value the browser restored counts as the visitor's own text.
    if (fieldRef.current?.value) {
      opts.current.stopped = true;
      setStopped(true);
    }
    sync();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      kick.current = () => {};
    };
  }, [list, canAnimate]);

  const takeOver = () => {
    if (opts.current.stopped) return;
    opts.current.stopped = true;
    setStopped(true);
    kick.current();
  };

  const say = (msg: string) => setAnnounce((prev) => (prev === msg ? msg + '\xA0' : msg));

  const pick = (k: number) => {
    const s = list[k];
    if (!s) return;
    takeOver();
    setValue(s.prompt);
    setSent(null);
    setEmpty(false);
    answered.current = k;
    pendingReply.current = k;
    showReply(k);
    caretToEnd.current = true;
    fieldRef.current?.focus();
    say('Example added to the prompt box.');
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const prompt = value.trim();
    takeOver();
    if (!prompt) {
      setEmpty(true);
      fieldRef.current?.focus();
      say('Type a prompt first.');
      return;
    }
    onSubmit?.(prompt);
    setSent(prompt);
    setValue('');
    setEmpty(false);
    say('Prompt sent.');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    e.currentTarget.form?.requestSubmit();
  };

  const ghost = !stopped && first !== undefined;
  const live = canAnimate && !stopped && !reduced;
  const note = sentText ?? (onSubmit ? 'Sent. Your app takes it from here.' : 'Sample mode: nothing was sent anywhere. Pass onSubmit to handle prompts.');
  const vars = { '--ph-accent-prop': accent, minHeight: height } as CSSProperties;

  return (
    <section id={id} data-mech="prompt-hero" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <div className={C.inner}>
        <div className={C.grid}>
          <header className={C.head}>
            {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}
            <h1 id={titleId} className={C.title}>
              {title}
              <span className={C.caret} aria-hidden="true" />
            </h1>
            {text && <p className={C.text}>{text}</p>}
          </header>

          <form data-m="pane" className={C.form} onSubmit={submit}>
            <div className={C.bar}>
              <label htmlFor={fieldId} className={C.label}>
                {label}
              </label>
              {live ? (
                <button data-m="key" type="button" className={C.pause} data-paused={paused || undefined} onClick={() => setPaused((p) => !p)}>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    {paused ? <path d="M4 2.5v11l9-5.5z" fill="currentColor" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />}
                  </svg>
                  <span>{paused ? 'Resume typing' : 'Pause typing'}</span>
                </button>
              ) : (
                <span className={C.state}>{stopped ? 'Your turn' : ghost ? 'Example' : ''}</span>
              )}
            </div>
            <div data-m="well" className={C.field} data-ghost={ghost || undefined}>
              <textarea
                ref={fieldRef}
                id={fieldId}
                name="prompt"
                className={C.input}
                rows={3}
                placeholder={placeholder}
                value={value}
                aria-describedby={hintId}
                aria-invalid={empty || undefined}
                onFocus={takeOver}
                onPointerDown={takeOver}
                onChange={(e) => {
                  takeOver();
                  setValue(e.target.value);
                  if (empty) setEmpty(false);
                }}
                onKeyDown={onKeyDown}
              />
              {ghost && first !== undefined && (
                <div className={C.ghost} aria-hidden="true">
                  <span ref={ghostRef}>{first.prompt}</span>
                  <span className={C.cursor} />
                </div>
              )}
            </div>
            <div className={C.foot}>
              <p id={hintId} className={C.hint} data-error={empty || undefined}>
                {empty ? 'Type a prompt first.' : 'Enter to send, Shift + Enter for a new line.'}
              </p>
              <button data-m="main" type="submit" className={C.send}>
                <span>{submitLabel}</span>
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 16V4M5 9l5-5 5 5" />
                </svg>
              </button>
            </div>
          </form>

          {chips.length > 0 && (
            <div className={C.chips} role="group" aria-labelledby={uid + '-chips'}>
              <p id={uid + '-chips'} className={C.chipsTitle}>
                {chipsLabel}
              </p>
              <ul className={C.chipList}>
                {chips.map((s, k) => (
                  <li key={k}>
                    <button data-m="key" type="button" className={C.chip} onClick={() => pick(k)}>
                      <span data-m="cap" className={C.num} aria-hidden="true">
                        {String(k + 1).padStart(2, '0')}
                      </span>
                      <span className={C.chipText}>{s.label ?? s.prompt}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <figure data-m="pane" className={C.preview} aria-labelledby={uid + '-cap'}>
            <figcaption id={uid + '-cap'} className={C.cap}>
              <span data-m="tag" className={C.badge}>{sent !== null ? 'Sent' : previewLabel}</span>
              <span className={C.note}>{sent !== null ? note : previewNote}</span>
            </figcaption>
            {sent !== null ? (
              <div className={C.sent}>
                <p className={C.ask}>You asked</p>
                <p className={C.replyText}>{sent}</p>
              </div>
            ) : first === undefined ? (
              <p className={C.replyText + ' ' + C.empty}>Replies show up here once you ask something.</p>
            ) : (
              <div ref={repliesRef} className={C.replies}>
                {list.map((s, k) => (
                  <div data-m="hatch" key={k} className={C.reply} data-k={k} data-on={k === 0 ? '' : undefined}>
                    <p className={C.ask}>
                      <span className={C.sr}>Prompt: </span>
                      {s.prompt}
                    </p>
                    <p className={C.replyText}>{s.reply ?? 'No sample reply was written for this prompt.'}</p>
                  </div>
                ))}
                <p className={C.thinking} aria-hidden="true">
                  <span className={C.dots} />
                  Writing a sample reply
                </p>
              </div>
            )}
          </figure>
        </div>
      </div>
      <p className={C.sr} role="status" aria-live="polite">
        {announce}
      </p>
    <style>{mech}</style></section>
  );
}
`;export{e as default};