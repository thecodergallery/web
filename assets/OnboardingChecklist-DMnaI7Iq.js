var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';\r
import './OnboardingChecklist.css';\r
\r
export interface OnboardingStep {\r
  /** Unique within the list. */\r
  id: string;\r
  title: string;\r
  /** Short how-to shown when the step is expanded. */\r
  description?: string;\r
  /** Text of the action button, e.g. 'Invite people'. */\r
  action?: string;\r
  /** Makes the action a link. */\r
  href?: string;\r
  /** Quiet label next to the title, e.g. '2 min'. */\r
  meta?: string;\r
}\r
\r
/**\r
 * OnboardingChecklist — a getting-started card. Each step has a native\r
 * checkbox and expands to a short how-to with an action button; a segmented\r
 * sunflower ring fills as steps are done, a small burst marks the finish, and\r
 * the card can be dismissed once everything is done.\r
 */\r
export interface OnboardingChecklistProps {\r
  /** The steps. Defaults to a sample set. */\r
  steps?: OnboardingStep[];\r
  /** Controlled list of done step ids. Use with onChange. */\r
  completed?: string[];\r
  /** Done step ids at the start (uncontrolled). */\r
  defaultCompleted?: string[];\r
  /** Called with the new list of done step ids. */\r
  onChange?: (ids: string[]) => void;\r
  /** Called with the step id when its action button is used. */\r
  onAction?: (id: string) => void;\r
  /** Mark a step as done when its action button is used. */\r
  completeOnAction?: boolean;\r
  /** After a step is ticked, open the next step that is not done. */\r
  autoAdvance?: boolean;\r
  /** Step open at the start. Defaults to the first step that is not done; null opens none. */\r
  defaultOpen?: string | null;\r
  /** When the dismiss button shows: once every step is done, always, or never. */\r
  dismissible?: 'complete' | 'always' | 'never';\r
  /** Called after the card is dismissed. */\r
  onDismiss?: () => void;\r
  eyebrow?: string;\r
  /** Heading. Also names the card's landmark. */\r
  title?: string;\r
  text?: string;\r
  /** Heading once every step is done. */\r
  completeTitle?: string;\r
  completeText?: string;\r
  /** Pill next to the eyebrow. Defaults to 'Sample steps' with the sample steps. */\r
  note?: string;\r
  emptyText?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample steps: replace them with your own. */\r
const SAMPLE_STEPS: OnboardingStep[] = [\r
  { id: 'workspace', title: 'Name your workspace', meta: '1 min', description: 'Pick a name and a short web address. You can change both later in Settings.', action: 'Open settings' },\r
  { id: 'invite', title: 'Invite your team', meta: '2 min', description: 'Add people by email. They get a link that works for seven days.', action: 'Invite people' },\r
  { id: 'connect', title: 'Connect a data source', meta: '5 min', description: 'Link a spreadsheet or a database so your dashboards have something to show.', action: 'Add a source' },\r
  { id: 'dashboard', title: 'Build your first dashboard', meta: '4 min', description: 'Start from a template, then drag charts around until it tells your story.', action: 'Pick a template' },\r
  { id: 'alerts', title: 'Turn on alerts', meta: '1 min', description: 'Get an email when a number crosses a line you set.', action: 'Set up alerts' },\r
];\r
\r
const RING = 34;\r
const C0 = 40;\r
const pt = (deg: number) => {\r
  const rad = (deg * Math.PI) / 180;\r
  return (C0 + RING * Math.cos(rad)).toFixed(2) + ' ' + (C0 + RING * Math.sin(rad)).toFixed(2);\r
};\r
/** One arc per step. With many steps the gaps close so the ring stays readable. */\r
function segments(n: number): string[] {\r
  if (n < 2) return [];\r
  const span = 360 / n;\r
  const gap = n <= 24 ? Math.min(5, span * 0.3) : 0;\r
  const out: string[] = [];\r
  for (let i = 0; i < n; i++) {\r
    const a0 = -90 + i * span + gap / 2;\r
    const a1 = a0 + span - gap;\r
    out.push('M ' + pt(a0) + ' A ' + RING + ' ' + RING + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + pt(a1));\r
  }\r
  return out;\r
}\r
\r
const SPARKS = [0, 45, 90, 135, 180, 225, 270, 315];\r
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
\r
export default function OnboardingChecklist({\r
  steps,\r
  completed,\r
  defaultCompleted,\r
  onChange,\r
  onAction,\r
  completeOnAction = true,\r
  autoAdvance = true,\r
  defaultOpen,\r
  dismissible = 'complete',\r
  onDismiss,\r
  eyebrow = 'Getting started',\r
  title = 'Set up your workspace',\r
  text = 'A few short steps and you are ready to go.',\r
  completeTitle = 'You are all set',\r
  completeText = 'Every step is done. You can hide this card now.',\r
  note,\r
  emptyText = 'No steps yet.',\r
  theme = 'dark',\r
  accent = '#FFDD33',\r
  decoration = 'default',\r
  className = '',\r
}: OnboardingChecklistProps) {\r
  const uid = useId();\r
  const sample = steps === undefined;\r
  const list = steps ?? SAMPLE_STEPS;\r
  const [local, setLocal] = useState<string[]>(() => defaultCompleted ?? (sample ? ['workspace'] : []));\r
  const done = completed ?? local;\r
  const doneSet = useMemo(() => new Set(done), [done]);\r
  const [openId, setOpenId] = useState<string | null>(() => (defaultOpen !== undefined ? defaultOpen : (list.find((s) => !doneSet.has(s.id))?.id ?? null)));\r
  const [phase, setPhase] = useState<'shown' | 'leaving' | 'gone'>('shown');\r
  const count = list.length;\r
  const doneCount = list.filter((s) => doneSet.has(s.id)).length;\r
  const complete = count > 0 && doneCount === count;\r
  const paths = useMemo(() => segments(count), [count]);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const liveRef = useRef<HTMLParagraphElement>(null);\r
  const ringRef = useRef<HTMLDivElement>(null);\r
  const sparkRefs = useRef<(HTMLSpanElement | null)[]>([]);\r
  const prev = useRef({ doneCount, complete });\r
  const timer = useRef(0);\r
\r
  // Announce progress when it changes (never on the first render), and play the finish.\r
  useEffect(() => {\r
    const was = prev.current;\r
    if (was.doneCount === doneCount && was.complete === complete) return;\r
    prev.current = { doneCount, complete };\r
    const live = liveRef.current;\r
    if (live) live.textContent = complete ? 'All ' + count + ' steps done. ' + completeTitle + '.' : doneCount + ' of ' + count + ' steps done.';\r
    if (!complete || was.complete || reduced()) return;\r
    ringRef.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.2,1)' });\r
    if (decoration === 'none') return;\r
    sparkRefs.current.forEach((el, i) => {\r
      const a = SPARKS[i] ?? 0;\r
      el?.animate(\r
        [\r
          { opacity: 0, transform: 'rotate(' + a + 'deg) translateY(-30px) scaleY(.4)' },\r
          { opacity: 1, offset: 0.25 },\r
          { opacity: 0, transform: 'rotate(' + a + 'deg) translateY(-54px) scaleY(1)' },\r
        ],\r
        { duration: 640, delay: 60, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' },\r
      );\r
    });\r
  }, [doneCount, complete, count, completeTitle, decoration]);\r
\r
  useEffect(() => () => window.clearTimeout(timer.current), []);\r
\r
  const commit = (ids: string[]) => {\r
    if (completed === undefined) setLocal(ids);\r
    onChange?.(ids);\r
  };\r
\r
  const toggle = (id: string) => {\r
    const on = !doneSet.has(id);\r
    commit(on ? [...done, id] : done.filter((x) => x !== id));\r
    if (on && autoAdvance && openId === id) {\r
      const at = list.findIndex((s) => s.id === id);\r
      const next = [...list.slice(at + 1), ...list.slice(0, at)].find((s) => !doneSet.has(s.id));\r
      setOpenId(next ? next.id : null);\r
    }\r
  };\r
\r
  const act = (id: string) => {\r
    onAction?.(id);\r
    if (completeOnAction && !doneSet.has(id)) toggle(id);\r
  };\r
\r
  const dismiss = () => {\r
    const card = rootRef.current;\r
    const hadFocus = !!card && card.contains(document.activeElement);\r
    const finish = () => {\r
      setPhase('gone');\r
      if (liveRef.current) liveRef.current.textContent = 'Checklist dismissed.';\r
      if (hadFocus) rootRef.current?.focus();\r
      onDismiss?.();\r
    };\r
    if (reduced()) return finish();\r
    setPhase('leaving');\r
    window.clearTimeout(timer.current);\r
    timer.current = window.setTimeout(finish, 380);\r
  };\r
\r
  const canDismiss = dismissible === 'always' || (dismissible === 'complete' && complete);\r
  const pill = note ?? (sample ? 'Sample steps' : '');\r
  const titleId = uid + '-title';\r
  const vars = { '--onb-accent-prop': accent } as CSSProperties;\r
\r
  return (\r
    <div ref={rootRef} className={'cg-onb ' + className} data-theme={theme} data-decoration={decoration} style={vars} tabIndex={phase === 'gone' ? -1 : undefined}>\r
      <section className="cg-onb__card" aria-labelledby={titleId} data-complete={complete || undefined} data-leaving={phase === 'leaving' || undefined} hidden={phase === 'gone'}>\r
        <div className="cg-onb__head">\r
          <div ref={ringRef} className="cg-onb__ring" aria-hidden="true">\r
            <svg viewBox="0 0 80 80" className="cg-onb__svg">\r
              {count === 1 ? (\r
                <>\r
                  <circle cx={C0} cy={C0} r={RING} className="cg-onb__track" />\r
                  <circle cx={C0} cy={C0} r={RING} className="cg-onb__seg" data-on={complete || undefined} />\r
                </>\r
              ) : count === 0 ? (\r
                <circle cx={C0} cy={C0} r={RING} className="cg-onb__track" />\r
              ) : (\r
                <>\r
                  {paths.map((d, i) => (\r
                    <path key={'t' + i} d={d} className="cg-onb__track" />\r
                  ))}\r
                  {paths.map((d, i) => (\r
                    <path key={'s' + i} d={d} className="cg-onb__seg" data-on={i < doneCount || undefined} />\r
                  ))}\r
                </>\r
              )}\r
            </svg>\r
            <span className="cg-onb__count">\r
              {doneCount}\r
              <span className="cg-onb__of">/{count}</span>\r
            </span>\r
            <span className="cg-onb__badge">\r
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">\r
                <path d="m5 12.5 4.5 4.5L19 7.5" />\r
              </svg>\r
            </span>\r
            {SPARKS.map((a, i) => (\r
              <span\r
                key={a}\r
                ref={(el) => {\r
                  sparkRefs.current[i] = el;\r
                }}\r
                className="cg-onb__spark"\r
              />\r
            ))}\r
          </div>\r
          <div className="cg-onb__intro">\r
            <p className="cg-onb__eyebrow">\r
              <span>{eyebrow}</span>\r
              {pill && <span className="cg-onb__note">{pill}</span>}\r
            </p>\r
            <h3 id={titleId} className="cg-onb__title">\r
              {complete ? completeTitle : title}\r
            </h3>\r
            <p className="cg-onb__text">{complete ? completeText : text}</p>\r
            <p className="cg-onb__progress">{count ? doneCount + ' of ' + count + ' steps done' : emptyText}</p>\r
          </div>\r
          {dismissible !== 'never' && (\r
            <button type="button" className="cg-onb__dismiss" data-ready={canDismiss || undefined} disabled={!canDismiss} onClick={dismiss} aria-label={'Dismiss: ' + (complete ? completeTitle : title)}>\r
              Dismiss\r
            </button>\r
          )}\r
        </div>\r
        {count > 0 && (\r
          <ol className="cg-onb__list">\r
            {list.map((step) => {\r
              const on = doneSet.has(step.id);\r
              const open = openId === step.id;\r
              const sid = uid + '-' + step.id;\r
              const hasBody = !!(step.description || step.action);\r
              return (\r
                <li key={step.id} className="cg-onb__step" data-done={on || undefined} data-open={open || undefined}>\r
                  <div className="cg-onb__row">\r
                    <label className="cg-onb__check">\r
                      <input type="checkbox" className="cg-onb__box" checked={on} onChange={() => toggle(step.id)} aria-labelledby={sid + '-t'} />\r
                      <svg className="cg-onb__tick" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                        <path d="m5 12.5 4.5 4.5L19 7.5" />\r
                      </svg>\r
                    </label>\r
                    {hasBody ? (\r
                      <button type="button" className="cg-onb__toggle" aria-expanded={open} aria-controls={sid + '-p'} onClick={() => setOpenId(open ? null : step.id)}>\r
                        <span id={sid + '-t'} className="cg-onb__name">\r
                          {step.title}\r
                        </span>\r
                        {step.meta && <span className="cg-onb__meta">{step.meta}</span>}\r
                        <svg className="cg-onb__chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                          <path d="m6 9 6 6 6-6" />\r
                        </svg>\r
                      </button>\r
                    ) : (\r
                      <span className="cg-onb__toggle" data-static="">\r
                        <span id={sid + '-t'} className="cg-onb__name">\r
                          {step.title}\r
                        </span>\r
                        {step.meta && <span className="cg-onb__meta">{step.meta}</span>}\r
                      </span>\r
                    )}\r
                  </div>\r
                  {hasBody && (\r
                    <div id={sid + '-p'} className="cg-onb__panel" hidden={!open}>\r
                      {step.description && <p className="cg-onb__how">{step.description}</p>}\r
                      {step.action &&\r
                        (step.href ? (\r
                          <a className="cg-onb__action" href={step.href} onClick={() => act(step.id)}>\r
                            {step.action}\r
                            <span aria-hidden="true"> →</span>\r
                          </a>\r
                        ) : (\r
                          <button type="button" className="cg-onb__action" onClick={() => act(step.id)}>\r
                            {step.action}\r
                            <span aria-hidden="true"> →</span>\r
                          </button>\r
                        ))}\r
                    </div>\r
                  )}\r
                </li>\r
              );\r
            })}\r
          </ol>\r
        )}\r
      </section>\r
      <p ref={liveRef} className="cg-onb__sr" role="status" aria-live="polite" />\r
    </div>\r
  );\r
}\r
`;export{e as default};