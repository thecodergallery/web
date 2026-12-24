var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='onboarding-checklist'] {
  --m-a: var(--onb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='onboarding-checklist'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface OnboardingStep {
  /** Unique within the list. */
  id: string;
  title: string;
  /** Short how-to shown when the step is expanded. */
  description?: string;
  /** Text of the action button, e.g. 'Invite people'. */
  action?: string;
  /** Makes the action a link. */
  href?: string;
  /** Quiet label next to the title, e.g. '2 min'. */
  meta?: string;
}

/**
 * OnboardingChecklist — a getting-started card. Each step has a native
 * checkbox and expands to a short how-to with an action button; a segmented
 * sunflower ring fills as steps are done, a small burst marks the finish, and
 * the card can be dismissed once everything is done.
 */
export interface OnboardingChecklistProps {
  /** The steps. Defaults to a sample set. */
  steps?: OnboardingStep[];
  /** Controlled list of done step ids. Use with onChange. */
  completed?: string[];
  /** Done step ids at the start (uncontrolled). */
  defaultCompleted?: string[];
  /** Called with the new list of done step ids. */
  onChange?: (ids: string[]) => void;
  /** Called with the step id when its action button is used. */
  onAction?: (id: string) => void;
  /** Mark a step as done when its action button is used. */
  completeOnAction?: boolean;
  /** After a step is ticked, open the next step that is not done. */
  autoAdvance?: boolean;
  /** Step open at the start. Defaults to the first step that is not done; null opens none. */
  defaultOpen?: string | null;
  /** When the dismiss button shows: once every step is done, always, or never. */
  dismissible?: 'complete' | 'always' | 'never';
  /** Called after the card is dismissed. */
  onDismiss?: () => void;
  eyebrow?: string;
  /** Heading. Also names the card's landmark. */
  title?: string;
  text?: string;
  /** Heading once every step is done. */
  completeTitle?: string;
  completeText?: string;
  /** Pill next to the eyebrow. Defaults to 'Sample steps' with the sample steps. */
  note?: string;
  emptyText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample steps: replace them with your own. */
const SAMPLE_STEPS: OnboardingStep[] = [
  { id: 'workspace', title: 'Name your workspace', meta: '1 min', description: 'Pick a name and a short web address. You can change both later in Settings.', action: 'Open settings' },
  { id: 'invite', title: 'Invite your team', meta: '2 min', description: 'Add people by email. They get a link that works for seven days.', action: 'Invite people' },
  { id: 'connect', title: 'Connect a data source', meta: '5 min', description: 'Link a spreadsheet or a database so your dashboards have something to show.', action: 'Add a source' },
  { id: 'dashboard', title: 'Build your first dashboard', meta: '4 min', description: 'Start from a template, then drag charts around until it tells your story.', action: 'Pick a template' },
  { id: 'alerts', title: 'Turn on alerts', meta: '1 min', description: 'Get an email when a number crosses a line you set.', action: 'Set up alerts' },
];

const RING = 34;
const C0 = 40;
const pt = (deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return (C0 + RING * Math.cos(rad)).toFixed(2) + ' ' + (C0 + RING * Math.sin(rad)).toFixed(2);
};
/** One arc per step. With many steps the gaps close so the ring stays readable. */
function segments(n: number): string[] {
  if (n < 2) return [];
  const span = 360 / n;
  const gap = n <= 24 ? Math.min(5, span * 0.3) : 0;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = -90 + i * span + gap / 2;
    const a1 = a0 + span - gap;
    out.push('M ' + pt(a0) + ' A ' + RING + ' ' + RING + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + pt(a1));
  }
  return out;
}

const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/onb box-border w-[min(620px,100%)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left focus:outline-none [--onb-accent:var(--cg-accent,var(--onb-accent-prop,#ff5a1f))] [--onb-focus:var(--cg-focus,var(--onb-fg))] [--onb-ink:var(--cg-on-accent,oklch(from_var(--onb-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [--onb-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--onb-bg:var(--cg-card,#232328)] data-[theme=dark]:[--onb-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--onb-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--onb-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--onb-fill:var(--onb-accent)] data-[theme=dark]:[--onb-on-fill:var(--onb-ink)] data-[theme=dark]:[--onb-strong:var(--onb-accent)] data-[theme=dark]:[--onb-soft:color-mix(in_oklab,var(--onb-accent)_7%,var(--onb-bg))] data-[theme=dark]:[--onb-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--onb-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--onb-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--onb-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--onb-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--onb-fill:color-mix(in_oklab,var(--onb-accent)_50%,#000)] data-[theme=light]:[--onb-on-fill:#ffffff] data-[theme=light]:[--onb-strong:color-mix(in_oklab,var(--onb-accent)_50%,#000)] data-[theme=light]:[--onb-soft:color-mix(in_oklab,var(--onb-accent)_12%,var(--onb-bg))] data-[theme=light]:[--onb-shadow:0_6px_0_rgb(0_0_0_/_0.32)]",
  card: "group/card relative isolate box-border @container overflow-hidden p-5 border border-[color:var(--onb-border)] rounded-[16px] bg-[color:var(--onb-bg)] text-[color:var(--onb-fg)] [box-shadow:var(--onb-shadow)] [transition:opacity_.34s_ease,transform_.38s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] data-[leaving]:opacity-0 data-[leaving]:[transform:translateY(8px)_scale(.98)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(160px_140px_at_58px_58px,color-mix(in_oklab,var(--onb-accent)_20%,transparent),transparent_75%),linear-gradient(90deg,color-mix(in_oklab,var(--onb-accent)_70%,transparent),transparent_55%)_top/100%_2px_no-repeat] group-data-[decoration=none]/onb:before:hidden forced-colors:before:hidden",
  head: "grid grid-cols-[auto_minmax(0,1fr)_auto] [grid-template-areas:'ring_intro_dismiss'] items-start gap-4 @max-[440px]:grid-cols-[auto_minmax(0,1fr)] @max-[440px]:[grid-template-areas:'ring_dismiss'_'intro_intro'] @max-[440px]:gap-3",
  ring: "[grid-area:ring] relative grid place-items-center w-[76px] h-[76px] @max-[440px]:w-[60px] @max-[440px]:h-[60px]",
  svg: "absolute inset-0 w-full h-full overflow-visible",
  track: "fill-none [stroke-width:7] [stroke:color-mix(in_oklab,var(--onb-fg)_14%,transparent)] forced-colors:[stroke:GrayText]",
  seg: "fill-none [stroke-width:7] [stroke:var(--onb-fill)] opacity-0 [transition:opacity_.4s_ease] motion-reduce:[transition:none] data-[on]:opacity-100 forced-colors:[stroke:Highlight]",
  count: "relative [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[21px] font-[650] tracking-[-0.02em] tabular-nums leading-none [transition:opacity_.3s_ease,transform_.4s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] group-data-[complete]/card:opacity-0 group-data-[complete]/card:[transform:scale(.7)] @max-[440px]:text-[17px]",
  of: "text-[color:var(--onb-muted)] text-[13px] font-medium",
  badge: "absolute grid place-items-center w-[46px] h-[46px] rounded-full bg-[color:var(--onb-fill)] text-[color:var(--onb-on-fill)] opacity-0 [transform:scale(.55)] [transition:opacity_.3s_ease,transform_.5s_cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:[transition:none] group-data-[complete]/card:opacity-100 group-data-[complete]/card:[transform:scale(1)] forced-colors:border forced-colors:border-[ButtonText] @max-[440px]:w-9 @max-[440px]:h-9",
  spark: "absolute top-1/2 left-1/2 w-[3px] h-2.5 mt-[-5px] ml-[-1.5px] rounded-[3px] bg-[color:var(--onb-fill)] opacity-0 pointer-events-none forced-colors:hidden",
  intro: "[grid-area:intro] min-w-0",
  eyebrow: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-0.5 mb-1.5 text-[color:var(--onb-strong)] [font:600_13px/1.3_var(--onb-mono)] ",
  note: "py-[3px] px-2 border border-[color:var(--onb-border)] rounded-[10px] text-[color:var(--onb-muted)] tracking-[0.06em] normal-case text-[13px]",
  title: "m-0 [font-family:var(--cg-font-display,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-[21px] font-[650] leading-[1.2] tracking-[-0.015em] [overflow-wrap:anywhere] @max-[440px]:text-[18px]",
  text: "mt-1.5 mb-0 text-[color:var(--onb-muted)] text-[14px] leading-normal [overflow-wrap:anywhere]",
  progress: "mt-2 mb-0 text-[13px] font-semibold tabular-nums",
  dismiss: "[grid-area:dismiss] justify-self-end inline-flex items-center justify-center min-w-11 min-h-11 px-3.5 border border-[color:var(--onb-border)] rounded-[10px] bg-transparent text-[color:var(--onb-fg)] [font:600_13px/1_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] cursor-pointer invisible opacity-0 [transform:translateY(-4px)] [transition:opacity_.3s_ease,transform_.3s_ease,visibility_0s_linear_.3s,border-color_.2s_ease] data-[ready]:visible data-[ready]:opacity-100 data-[ready]:[transform:none] data-[ready]:[transition:opacity_.3s_ease_.25s,transform_.3s_ease_.25s,visibility_0s,border-color_.2s_ease] motion-reduce:[transition:none] motion-reduce:data-[ready]:[transition:none] hover:border-[color:var(--onb-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--onb-focus)]",
  list: "mt-[18px] mb-0 p-0 list-none border-t border-[color:var(--onb-border)]",
  step: "group/step border-b border-[color:var(--onb-border)] last:border-b-0",
  row: "flex items-center gap-1 py-1",
  check: "relative grid flex-none place-items-center w-11 h-11 cursor-pointer",
  box: "peer appearance-none box-border w-[22px] h-[22px] m-0 border-2 border-[color:var(--onb-muted)] rounded-[6px] bg-transparent cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] checked:border-[color:var(--onb-fill)] checked:bg-[color:var(--onb-fill)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--onb-focus)] forced-colors:border-[ButtonText] forced-colors:checked:border-[Highlight]",
  tick: "absolute top-1/2 left-1/2 -mt-2 -ml-2 text-[color:var(--onb-on-fill)] opacity-0 [transform:scale(.5)] pointer-events-none [transition:opacity_.2s_ease,transform_.3s_cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:[transition:none] peer-checked:opacity-100 peer-checked:[transform:scale(1)]",
  toggle: "group/tg flex flex-1 items-center gap-2.5 min-w-0 min-h-11 py-1.5 pr-2 pl-1.5 border-0 rounded-[10px] bg-transparent text-inherit [font:inherit] text-left cursor-pointer data-[static]:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--onb-focus)]",
  name: "flex-1 min-w-0 text-[15px] font-[550] leading-[1.4] [overflow-wrap:anywhere] line-through decoration-transparent [text-decoration-thickness:1.5px] [transition:color_.2s_ease,text-decoration-color_.2s_ease] motion-reduce:[transition:none] group-data-[done]/step:text-[color:var(--onb-muted)] group-data-[done]/step:decoration-current",
  meta: "flex-none text-[color:var(--onb-muted)] [font:500_13px/1_var(--onb-mono)] whitespace-nowrap @max-[440px]:hidden",
  chev: "flex-none text-[color:var(--onb-muted)] [transition:transform_.3s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] group-aria-expanded/tg:[transform:rotate(180deg)] group-hover/tg:text-[color:var(--onb-fg)]",
  panel: "mt-0 mr-0 mb-3 ml-12 pt-3 px-3.5 pb-3.5 rounded-[10px] bg-[color:var(--onb-soft)] [transition:opacity_.28s_ease,transform_.32s_cubic-bezier(0.2,0.8,0.2,1)] starting:opacity-0 starting:[transform:translateY(-6px)] motion-reduce:[transition:none] @max-[440px]:ml-0",
  how: "mt-0 mb-3 text-[color:var(--onb-fg)] text-[14px] leading-[1.55] [overflow-wrap:anywhere]",
  action: "inline-flex items-center max-w-full min-h-11 px-4 border-0 rounded-[10px] [font:650_14px/1.2_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] no-underline [overflow-wrap:anywhere] cursor-pointer [transition:transform_.2s_ease] motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--onb-focus)] forced-colors:border forced-colors:border-[ButtonText] bg-[var(--onb-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--onb-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--onb-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--onb-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--onb-accent),#000_48%)] active:[translate:0_3px]",
  sr: "sr-only",
};

export default function OnboardingChecklist({
  steps,
  completed,
  defaultCompleted,
  onChange,
  onAction,
  completeOnAction = true,
  autoAdvance = true,
  defaultOpen,
  dismissible = 'complete',
  onDismiss,
  eyebrow = 'Getting started',
  title = 'Set up your workspace',
  text = 'A few short steps and you are ready to go.',
  completeTitle = 'You are all set',
  completeText = 'Every step is done. You can hide this card now.',
  note,
  emptyText = 'No steps yet.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: OnboardingChecklistProps) {
  const uid = useId();
  const sample = steps === undefined;
  const list = steps ?? SAMPLE_STEPS;
  const [local, setLocal] = useState<string[]>(() => defaultCompleted ?? (sample ? ['workspace'] : []));
  const done = completed ?? local;
  const doneSet = useMemo(() => new Set(done), [done]);
  const [openId, setOpenId] = useState<string | null>(() => (defaultOpen !== undefined ? defaultOpen : (list.find((s) => !doneSet.has(s.id))?.id ?? null)));
  const [phase, setPhase] = useState<'shown' | 'leaving' | 'gone'>('shown');
  const count = list.length;
  const doneCount = list.filter((s) => doneSet.has(s.id)).length;
  const complete = count > 0 && doneCount === count;
  const paths = useMemo(() => segments(count), [count]);
  const rootRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const sparkRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prev = useRef({ doneCount, complete });
  const timer = useRef(0);

  // Announce progress when it changes (never on the first render), and play the finish.
  useEffect(() => {
    const was = prev.current;
    if (was.doneCount === doneCount && was.complete === complete) return;
    prev.current = { doneCount, complete };
    const live = liveRef.current;
    if (live) live.textContent = complete ? 'All ' + count + ' steps done. ' + completeTitle + '.' : doneCount + ' of ' + count + ' steps done.';
    if (!complete || was.complete || reduced()) return;
    ringRef.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(0.2,0.8,0.2,1)' });
    if (decoration === 'none') return;
    sparkRefs.current.forEach((el, i) => {
      const a = SPARKS[i] ?? 0;
      el?.animate(
        [
          { opacity: 0, transform: 'rotate(' + a + 'deg) translateY(-30px) scaleY(.4)' },
          { opacity: 1, offset: 0.25 },
          { opacity: 0, transform: 'rotate(' + a + 'deg) translateY(-54px) scaleY(1)' },
        ],
        { duration: 640, delay: 60, easing: 'cubic-bezier(0.2,0.8,0.2,1)', fill: 'both' },
      );
    });
  }, [doneCount, complete, count, completeTitle, decoration]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = (ids: string[]) => {
    if (completed === undefined) setLocal(ids);
    onChange?.(ids);
  };

  const toggle = (id: string) => {
    const on = !doneSet.has(id);
    commit(on ? [...done, id] : done.filter((x) => x !== id));
    if (on && autoAdvance && openId === id) {
      const at = list.findIndex((s) => s.id === id);
      const next = [...list.slice(at + 1), ...list.slice(0, at)].find((s) => !doneSet.has(s.id));
      setOpenId(next ? next.id : null);
    }
  };

  const act = (id: string) => {
    onAction?.(id);
    if (completeOnAction && !doneSet.has(id)) toggle(id);
    // The button folds away with its step: carry on at the step that is open now.
    window.setTimeout(() => {
      const card = rootRef.current;
      if (!card || (document.activeElement && document.activeElement !== document.body && (document.activeElement as HTMLElement).offsetParent)) return;
      (card.querySelector<HTMLElement>('[aria-expanded="true"]') ?? card.querySelector<HTMLElement>('[aria-expanded], button:not(:disabled)'))?.focus({ preventScroll: true });
    }, 60);
  };

  const dismiss = () => {
    const card = rootRef.current;
    const hadFocus = !!card && card.contains(document.activeElement);
    const finish = () => {
      setPhase('gone');
      if (liveRef.current) liveRef.current.textContent = 'Checklist dismissed.';
      if (hadFocus) rootRef.current?.focus();
      onDismiss?.();
    };
    if (reduced()) return finish();
    setPhase('leaving');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(finish, 380);
  };

  const canDismiss = dismissible === 'always' || (dismissible === 'complete' && complete);
  const pill = note ?? (sample ? 'Sample steps' : '');
  const titleId = uid + '-title';
  const vars = { '--onb-accent-prop': accent } as CSSProperties;

  return (
    <div id={id} data-mech="onboarding-checklist" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} tabIndex={-1}>
      <section data-m="pane" className={C.card} aria-labelledby={titleId} data-complete={complete || undefined} data-leaving={phase === 'leaving' || undefined} hidden={phase === 'gone'}>
        <div className={C.head}>
          <div ref={ringRef} className={C.ring} aria-hidden="true">
            <svg viewBox="0 0 80 80" className={C.svg}>
              {count === 1 ? (
                <>
                  <circle cx={C0} cy={C0} r={RING} className={C.track} />
                  <circle cx={C0} cy={C0} r={RING} className={C.seg} data-on={complete || undefined} />
                </>
              ) : count === 0 ? (
                <circle cx={C0} cy={C0} r={RING} className={C.track} />
              ) : (
                <>
                  {paths.map((d, i) => (
                    <path key={'t' + i} d={d} className={C.track} />
                  ))}
                  {paths.map((d, i) => (
                    <path key={'s' + i} d={d} className={C.seg} data-on={i < doneCount || undefined} />
                  ))}
                </>
              )}
            </svg>
            <span className={C.count}>
              {doneCount}
              <span className={C.of}>/{count}</span>
            </span>
            <span className={C.badge}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
            {SPARKS.map((a, i) => (
              <span
                key={a}
                ref={(el) => {
                  sparkRefs.current[i] = el;
                }}
                className={C.spark}
              />
            ))}
          </div>
          <div className={C.intro}>
            <p className={C.eyebrow}>
              <span>{eyebrow}</span>
              {pill && <span data-m="tag" className={C.note}>{pill}</span>}
            </p>
            <h3 id={titleId} className={C.title}>
              {complete ? completeTitle : title}
            </h3>
            <p className={C.text}>{complete ? completeText : text}</p>
            <p className={C.progress}>{count ? doneCount + ' of ' + count + ' steps done' : emptyText}</p>
          </div>
          {dismissible !== 'never' && (
            <button data-m="key" type="button" className={C.dismiss} data-ready={canDismiss || undefined} disabled={!canDismiss} onClick={dismiss} aria-label={'Dismiss: ' + (complete ? completeTitle : title)}>
              Dismiss
            </button>
          )}
        </div>
        {count > 0 && (
          <ol className={C.list}>
            {list.map((step) => {
              const on = doneSet.has(step.id);
              const open = openId === step.id;
              const sid = uid + '-' + step.id;
              const hasBody = !!(step.description || step.action);
              return (
                <li key={step.id} className={C.step} data-done={on || undefined} data-open={open || undefined}>
                  <div className={C.row}>
                    <label className={C.check}>
                      <input data-m="socket" type="checkbox" className={C.box} checked={on} onChange={() => toggle(step.id)} aria-labelledby={sid + '-t'} />
                      <svg className={C.tick} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    </label>
                    {hasBody ? (
                      <button type="button" className={C.toggle} aria-expanded={open} aria-controls={sid + '-p'} onClick={() => setOpenId(open ? null : step.id)}>
                        <span id={sid + '-t'} className={C.name}>
                          {step.title}
                        </span>
                        {step.meta && <span className={C.meta}>{step.meta}</span>}
                        <svg className={C.chev} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    ) : (
                      <span className={C.toggle} data-static="">
                        <span id={sid + '-t'} className={C.name}>
                          {step.title}
                        </span>
                        {step.meta && <span className={C.meta}>{step.meta}</span>}
                      </span>
                    )}
                  </div>
                  {hasBody && (
                    <div data-m="hatch" id={sid + '-p'} className={C.panel} hidden={!open}>
                      {step.description && <p className={C.how}>{step.description}</p>}
                      {step.action &&
                        (step.href ? (
                          <a data-m="main" className={C.action} href={step.href} onClick={() => act(step.id)}>
                            {step.action}
                            <span aria-hidden="true"> →</span>
                          </a>
                        ) : (
                          <button data-m="main" type="button" className={C.action} onClick={() => act(step.id)}>
                            {step.action}
                            <span aria-hidden="true"> →</span>
                          </button>
                        ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}
      </section>
      <p ref={liveRef} className={C.sr} role="status" aria-live="polite" />
    <style>{mech}</style></div>
  );
}
`;export{e as default};