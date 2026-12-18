var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react';\r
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
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/onb box-border w-[min(620px,100%)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left focus:outline-none [--onb-accent:var(--cg-accent,var(--onb-accent-prop,#ffdd33))] [--onb-focus:var(--cg-focus,var(--onb-accent))] [--onb-ink:var(--cg-ink,#131316)] [--onb-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace)] data-[theme=dark]:[--onb-bg:var(--cg-card,#15140f)] data-[theme=dark]:[--onb-fg:var(--cg-card-fg,var(--cg-fg,#f5f2e9))] data-[theme=dark]:[--onb-muted:var(--cg-muted,#a29d8f)] data-[theme=dark]:[--onb-border:var(--cg-border,#2d2a22)] data-[theme=dark]:[--onb-fill:var(--onb-accent)] data-[theme=dark]:[--onb-on-fill:var(--onb-ink)] data-[theme=dark]:[--onb-strong:var(--onb-accent)] data-[theme=dark]:[--onb-soft:color-mix(in_oklab,var(--onb-accent)_7%,var(--onb-bg))] data-[theme=dark]:[--onb-shadow:0_34px_80px_-40px_rgb(0_0_0/0.8)] data-[theme=light]:[--onb-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--onb-fg:var(--cg-card-fg,var(--cg-fg,#1b1912))] data-[theme=light]:[--onb-muted:var(--cg-muted,#615c50)] data-[theme=light]:[--onb-border:var(--cg-border,#e7e1d1)] data-[theme=light]:[--onb-fill:color-mix(in_oklab,var(--onb-accent)_50%,#000)] data-[theme=light]:[--onb-on-fill:#ffffff] data-[theme=light]:[--onb-strong:color-mix(in_oklab,var(--onb-accent)_50%,#000)] data-[theme=light]:[--onb-soft:color-mix(in_oklab,var(--onb-accent)_12%,var(--onb-bg))] data-[theme=light]:[--onb-shadow:0_34px_80px_-46px_rgb(60_46_10/0.35)]",\r
  card: "group/card relative isolate box-border @container overflow-hidden p-5 border border-[color:var(--onb-border)] rounded-[20px] bg-[color:var(--onb-bg)] text-[color:var(--onb-fg)] [box-shadow:var(--onb-shadow)] [transition:opacity_.34s_ease,transform_.38s_cubic-bezier(.2,.9,.2,1)] motion-reduce:[transition:none] data-[leaving]:opacity-0 data-[leaving]:[transform:translateY(8px)_scale(.98)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(160px_140px_at_58px_58px,color-mix(in_oklab,var(--onb-accent)_20%,transparent),transparent_75%),linear-gradient(90deg,color-mix(in_oklab,var(--onb-accent)_70%,transparent),transparent_55%)_top/100%_2px_no-repeat] group-data-[decoration=none]/onb:before:hidden forced-colors:before:hidden",\r
  head: "grid grid-cols-[auto_minmax(0,1fr)_auto] [grid-template-areas:'ring_intro_dismiss'] items-start gap-4 @max-[440px]:grid-cols-[auto_minmax(0,1fr)] @max-[440px]:[grid-template-areas:'ring_dismiss'_'intro_intro'] @max-[440px]:gap-3",\r
  ring: "[grid-area:ring] relative grid place-items-center w-[76px] h-[76px] @max-[440px]:w-[60px] @max-[440px]:h-[60px]",\r
  svg: "absolute inset-0 w-full h-full overflow-visible",\r
  track: "fill-none [stroke-width:7] [stroke:color-mix(in_oklab,var(--onb-fg)_14%,transparent)] forced-colors:[stroke:GrayText]",\r
  seg: "fill-none [stroke-width:7] [stroke:var(--onb-fill)] opacity-0 [transition:opacity_.4s_ease] motion-reduce:[transition:none] data-[on]:opacity-100 forced-colors:[stroke:Highlight]",\r
  count: "relative [font-family:var(--cg-font-display,inherit)] text-[21px] font-[650] tracking-[-0.02em] tabular-nums leading-none [transition:opacity_.3s_ease,transform_.4s_cubic-bezier(.2,.9,.2,1)] motion-reduce:[transition:none] group-data-[complete]/card:opacity-0 group-data-[complete]/card:[transform:scale(.7)] @max-[440px]:text-[17px]",\r
  of: "text-[color:var(--onb-muted)] text-[13px] font-medium",\r
  badge: "absolute grid place-items-center w-[46px] h-[46px] rounded-full bg-[color:var(--onb-fill)] text-[color:var(--onb-on-fill)] opacity-0 [transform:scale(.55)] [transition:opacity_.3s_ease,transform_.5s_cubic-bezier(.3,1.5,.5,1)] motion-reduce:[transition:none] group-data-[complete]/card:opacity-100 group-data-[complete]/card:[transform:scale(1)] forced-colors:border forced-colors:border-[ButtonText] @max-[440px]:w-9 @max-[440px]:h-9",\r
  spark: "absolute top-1/2 left-1/2 w-[3px] h-2.5 mt-[-5px] ml-[-1.5px] rounded-[3px] bg-[color:var(--onb-fill)] opacity-0 pointer-events-none forced-colors:hidden",\r
  intro: "[grid-area:intro] min-w-0",\r
  eyebrow: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-0.5 mb-1.5 text-[color:var(--onb-strong)] [font:600_11.5px/1.3_var(--onb-mono)] tracking-[0.14em] uppercase",\r
  note: "py-[3px] px-2 border border-[color:var(--onb-border)] rounded-full text-[color:var(--onb-muted)] tracking-[0.06em] normal-case text-[11px]",\r
  title: "m-0 [font-family:var(--cg-font-display,inherit)] text-[21px] font-[650] leading-[1.2] tracking-[-0.015em] [overflow-wrap:anywhere] @max-[440px]:text-[18px]",\r
  text: "mt-1.5 mb-0 text-[color:var(--onb-muted)] text-[14px] leading-normal [overflow-wrap:anywhere]",\r
  progress: "mt-2 mb-0 text-[13px] font-semibold tabular-nums",\r
  dismiss: "[grid-area:dismiss] justify-self-end inline-flex items-center justify-center min-w-11 min-h-11 px-3.5 border border-[color:var(--onb-border)] rounded-xl bg-transparent text-[color:var(--onb-fg)] [font:600_13px/1_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] cursor-pointer invisible opacity-0 [transform:translateY(-4px)] [transition:opacity_.3s_ease,transform_.3s_ease,visibility_0s_linear_.3s,border-color_.2s_ease] data-[ready]:visible data-[ready]:opacity-100 data-[ready]:[transform:none] data-[ready]:[transition:opacity_.3s_ease_.25s,transform_.3s_ease_.25s,visibility_0s,border-color_.2s_ease] motion-reduce:[transition:none] motion-reduce:data-[ready]:[transition:none] hover:border-[color:var(--onb-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--onb-focus)]",\r
  list: "mt-[18px] mb-0 p-0 list-none border-t border-[color:var(--onb-border)]",\r
  step: "group/step border-b border-[color:var(--onb-border)] last:border-b-0",\r
  row: "flex items-center gap-1 py-1",\r
  check: "relative grid flex-none place-items-center w-11 h-11 cursor-pointer",\r
  box: "peer appearance-none box-border w-[22px] h-[22px] m-0 border-2 border-[color:var(--onb-muted)] rounded-[7px] bg-transparent cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] motion-reduce:[transition:none] checked:border-[color:var(--onb-fill)] checked:bg-[color:var(--onb-fill)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--onb-focus)] forced-colors:border-[ButtonText] forced-colors:checked:border-[Highlight]",\r
  tick: "absolute top-1/2 left-1/2 -mt-2 -ml-2 text-[color:var(--onb-on-fill)] opacity-0 [transform:scale(.5)] pointer-events-none [transition:opacity_.2s_ease,transform_.3s_cubic-bezier(.3,1.5,.5,1)] motion-reduce:[transition:none] peer-checked:opacity-100 peer-checked:[transform:scale(1)]",\r
  toggle: "group/tg flex flex-1 items-center gap-2.5 min-w-0 min-h-11 py-1.5 pr-2 pl-1.5 border-0 rounded-[10px] bg-transparent text-inherit [font:inherit] text-left cursor-pointer data-[static]:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--onb-focus)]",\r
  name: "flex-1 min-w-0 text-[15px] font-[550] leading-[1.4] [overflow-wrap:anywhere] line-through decoration-transparent [text-decoration-thickness:1.5px] [transition:color_.2s_ease,text-decoration-color_.2s_ease] motion-reduce:[transition:none] group-data-[done]/step:text-[color:var(--onb-muted)] group-data-[done]/step:decoration-current",\r
  meta: "flex-none text-[color:var(--onb-muted)] [font:500_12px/1_var(--onb-mono)] whitespace-nowrap @max-[440px]:hidden",\r
  chev: "flex-none text-[color:var(--onb-muted)] [transition:transform_.3s_cubic-bezier(.2,.9,.2,1)] motion-reduce:[transition:none] group-aria-expanded/tg:[transform:rotate(180deg)] group-hover/tg:text-[color:var(--onb-fg)]",\r
  panel: "mt-0 mr-0 mb-3 ml-12 pt-3 px-3.5 pb-3.5 rounded-xl bg-[color:var(--onb-soft)] [transition:opacity_.28s_ease,transform_.32s_cubic-bezier(.2,.9,.2,1)] starting:opacity-0 starting:[transform:translateY(-6px)] motion-reduce:[transition:none] @max-[440px]:ml-0",\r
  how: "mt-0 mb-3 text-[color:var(--onb-fg)] text-[14px] leading-[1.55] [overflow-wrap:anywhere]",\r
  action: "inline-flex items-center max-w-full min-h-11 px-4 border-0 rounded-[11px] bg-[color:var(--onb-fill)] text-[color:var(--onb-on-fill)] [font:650_14px/1.2_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] no-underline [overflow-wrap:anywhere] cursor-pointer [transition:transform_.2s_ease] motion-reduce:[transition:none] hover:[transform:translateY(-1px)] active:[transform:translateY(0)_scale(.98)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--onb-focus)] forced-colors:border forced-colors:border-[ButtonText]",\r
  sr: "sr-only",\r
};\r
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
    <div ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} tabIndex={phase === 'gone' ? -1 : undefined}>\r
      <section className={C.card} aria-labelledby={titleId} data-complete={complete || undefined} data-leaving={phase === 'leaving' || undefined} hidden={phase === 'gone'}>\r
        <div className={C.head}>\r
          <div ref={ringRef} className={C.ring} aria-hidden="true">\r
            <svg viewBox="0 0 80 80" className={C.svg}>\r
              {count === 1 ? (\r
                <>\r
                  <circle cx={C0} cy={C0} r={RING} className={C.track} />\r
                  <circle cx={C0} cy={C0} r={RING} className={C.seg} data-on={complete || undefined} />\r
                </>\r
              ) : count === 0 ? (\r
                <circle cx={C0} cy={C0} r={RING} className={C.track} />\r
              ) : (\r
                <>\r
                  {paths.map((d, i) => (\r
                    <path key={'t' + i} d={d} className={C.track} />\r
                  ))}\r
                  {paths.map((d, i) => (\r
                    <path key={'s' + i} d={d} className={C.seg} data-on={i < doneCount || undefined} />\r
                  ))}\r
                </>\r
              )}\r
            </svg>\r
            <span className={C.count}>\r
              {doneCount}\r
              <span className={C.of}>/{count}</span>\r
            </span>\r
            <span className={C.badge}>\r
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
                className={C.spark}\r
              />\r
            ))}\r
          </div>\r
          <div className={C.intro}>\r
            <p className={C.eyebrow}>\r
              <span>{eyebrow}</span>\r
              {pill && <span className={C.note}>{pill}</span>}\r
            </p>\r
            <h3 id={titleId} className={C.title}>\r
              {complete ? completeTitle : title}\r
            </h3>\r
            <p className={C.text}>{complete ? completeText : text}</p>\r
            <p className={C.progress}>{count ? doneCount + ' of ' + count + ' steps done' : emptyText}</p>\r
          </div>\r
          {dismissible !== 'never' && (\r
            <button type="button" className={C.dismiss} data-ready={canDismiss || undefined} disabled={!canDismiss} onClick={dismiss} aria-label={'Dismiss: ' + (complete ? completeTitle : title)}>\r
              Dismiss\r
            </button>\r
          )}\r
        </div>\r
        {count > 0 && (\r
          <ol className={C.list}>\r
            {list.map((step) => {\r
              const on = doneSet.has(step.id);\r
              const open = openId === step.id;\r
              const sid = uid + '-' + step.id;\r
              const hasBody = !!(step.description || step.action);\r
              return (\r
                <li key={step.id} className={C.step} data-done={on || undefined} data-open={open || undefined}>\r
                  <div className={C.row}>\r
                    <label className={C.check}>\r
                      <input type="checkbox" className={C.box} checked={on} onChange={() => toggle(step.id)} aria-labelledby={sid + '-t'} />\r
                      <svg className={C.tick} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                        <path d="m5 12.5 4.5 4.5L19 7.5" />\r
                      </svg>\r
                    </label>\r
                    {hasBody ? (\r
                      <button type="button" className={C.toggle} aria-expanded={open} aria-controls={sid + '-p'} onClick={() => setOpenId(open ? null : step.id)}>\r
                        <span id={sid + '-t'} className={C.name}>\r
                          {step.title}\r
                        </span>\r
                        {step.meta && <span className={C.meta}>{step.meta}</span>}\r
                        <svg className={C.chev} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">\r
                          <path d="m6 9 6 6 6-6" />\r
                        </svg>\r
                      </button>\r
                    ) : (\r
                      <span className={C.toggle} data-static="">\r
                        <span id={sid + '-t'} className={C.name}>\r
                          {step.title}\r
                        </span>\r
                        {step.meta && <span className={C.meta}>{step.meta}</span>}\r
                      </span>\r
                    )}\r
                  </div>\r
                  {hasBody && (\r
                    <div id={sid + '-p'} className={C.panel} hidden={!open}>\r
                      {step.description && <p className={C.how}>{step.description}</p>}\r
                      {step.action &&\r
                        (step.href ? (\r
                          <a className={C.action} href={step.href} onClick={() => act(step.id)}>\r
                            {step.action}\r
                            <span aria-hidden="true"> →</span>\r
                          </a>\r
                        ) : (\r
                          <button type="button" className={C.action} onClick={() => act(step.id)}>\r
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
      <p ref={liveRef} className={C.sr} role="status" aria-live="polite" />\r
    </div>\r
  );\r
}\r
`;export{e as default};