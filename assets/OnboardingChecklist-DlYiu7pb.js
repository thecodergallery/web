var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';
import './OnboardingChecklist.css';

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
    <div id={id} data-mech="onboarding-checklist" ref={rootRef} className={'cg-onb ' + className} data-theme={theme} data-decoration={decoration} style={vars} tabIndex={-1}>
      <section data-m="pane" className="cg-onb__card" aria-labelledby={titleId} data-complete={complete || undefined} data-leaving={phase === 'leaving' || undefined} hidden={phase === 'gone'}>
        <div className="cg-onb__head">
          <div ref={ringRef} className="cg-onb__ring" aria-hidden="true">
            <svg viewBox="0 0 80 80" className="cg-onb__svg">
              {count === 1 ? (
                <>
                  <circle cx={C0} cy={C0} r={RING} className="cg-onb__track" />
                  <circle cx={C0} cy={C0} r={RING} className="cg-onb__seg" data-on={complete || undefined} />
                </>
              ) : count === 0 ? (
                <circle cx={C0} cy={C0} r={RING} className="cg-onb__track" />
              ) : (
                <>
                  {paths.map((d, i) => (
                    <path key={'t' + i} d={d} className="cg-onb__track" />
                  ))}
                  {paths.map((d, i) => (
                    <path key={'s' + i} d={d} className="cg-onb__seg" data-on={i < doneCount || undefined} />
                  ))}
                </>
              )}
            </svg>
            <span className="cg-onb__count">
              {doneCount}
              <span className="cg-onb__of">/{count}</span>
            </span>
            <span className="cg-onb__badge">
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
                className="cg-onb__spark"
              />
            ))}
          </div>
          <div className="cg-onb__intro">
            <p className="cg-onb__eyebrow">
              <span>{eyebrow}</span>
              {pill && <span data-m="tag" className="cg-onb__note">{pill}</span>}
            </p>
            <h3 id={titleId} className="cg-onb__title">
              {complete ? completeTitle : title}
            </h3>
            <p className="cg-onb__text">{complete ? completeText : text}</p>
            <p className="cg-onb__progress">{count ? doneCount + ' of ' + count + ' steps done' : emptyText}</p>
          </div>
          {dismissible !== 'never' && (
            <button data-m="key" type="button" className="cg-onb__dismiss" data-ready={canDismiss || undefined} disabled={!canDismiss} onClick={dismiss} aria-label={'Dismiss: ' + (complete ? completeTitle : title)}>
              Dismiss
            </button>
          )}
        </div>
        {count > 0 && (
          <ol className="cg-onb__list">
            {list.map((step) => {
              const on = doneSet.has(step.id);
              const open = openId === step.id;
              const sid = uid + '-' + step.id;
              const hasBody = !!(step.description || step.action);
              return (
                <li key={step.id} className="cg-onb__step" data-done={on || undefined} data-open={open || undefined}>
                  <div className="cg-onb__row">
                    <label className="cg-onb__check">
                      <input data-m="socket" type="checkbox" className="cg-onb__box" checked={on} onChange={() => toggle(step.id)} aria-labelledby={sid + '-t'} />
                      <svg className="cg-onb__tick" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    </label>
                    {hasBody ? (
                      <button type="button" className="cg-onb__toggle" aria-expanded={open} aria-controls={sid + '-p'} onClick={() => setOpenId(open ? null : step.id)}>
                        <span id={sid + '-t'} className="cg-onb__name">
                          {step.title}
                        </span>
                        {step.meta && <span className="cg-onb__meta">{step.meta}</span>}
                        <svg className="cg-onb__chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    ) : (
                      <span className="cg-onb__toggle" data-static="">
                        <span id={sid + '-t'} className="cg-onb__name">
                          {step.title}
                        </span>
                        {step.meta && <span className="cg-onb__meta">{step.meta}</span>}
                      </span>
                    )}
                  </div>
                  {hasBody && (
                    <div data-m="hatch" id={sid + '-p'} className="cg-onb__panel" hidden={!open}>
                      {step.description && <p className="cg-onb__how">{step.description}</p>}
                      {step.action &&
                        (step.href ? (
                          <a data-m="main" className="cg-onb__action" href={step.href} onClick={() => act(step.id)}>
                            {step.action}
                            <span aria-hidden="true"> →</span>
                          </a>
                        ) : (
                          <button data-m="main" type="button" className="cg-onb__action" onClick={() => act(step.id)}>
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
      <p ref={liveRef} className="cg-onb__sr" role="status" aria-live="polite" />
    </div>
  );
}
`;export{e as default};