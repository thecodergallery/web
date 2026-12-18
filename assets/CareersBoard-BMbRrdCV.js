var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';\r
\r
export type Workplace = 'remote' | 'hybrid' | 'onsite';\r
\r
export interface CareersRole {\r
  id: string;\r
  title: string;\r
  /** Team name; roles are grouped by it. */\r
  team: string;\r
  /** City or region, e.g. 'Lisbon' or 'Anywhere in Europe'. */\r
  location: string;\r
  workplace?: Workplace;\r
  /** e.g. 'Full-time', 'Contract'. */\r
  type?: string;\r
  /** Shown as written, e.g. '€70k–€85k'. */\r
  salary?: string;\r
  summary?: string;\r
  /** Bullet points under "What you'll do". */\r
  responsibilities?: string[];\r
  /** Where Apply goes. Without it the role says applications open soon. */\r
  href?: string;\r
}\r
\r
export interface CareersTeam {\r
  name: string;\r
  /** One line about the team, shown next to its roles. */\r
  blurb?: string;\r
}\r
\r
/**\r
 * CareersBoard — an open-roles section: a search box, team and location\r
 * chips and a remote-only switch, roles grouped under a team spine, and\r
 * native disclosure rows with the details and an apply link. Search\r
 * matches are swiped with a highlighter; the result count is announced\r
 * politely after you stop typing. Jade accent, zero dependencies\r
 * besides React.\r
 */\r
export interface CareersBoardProps {\r
  title?: string;\r
  /** Small label above the title. Defaults to the sample company, or 'Careers'. Empty hides it. */\r
  eyebrow?: string;\r
  description?: string;\r
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample roles. */\r
  note?: string;\r
  roles?: CareersRole[];\r
  /** Team order and blurbs. Teams used by roles but not listed are added after. */\r
  teams?: CareersTeam[];\r
  /** Link for people who don't see a fitting role. */\r
  openApplicationHref?: string;\r
  /** Text of each role's apply link. */\r
  applyLabel?: string;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "relative box-border w-full max-w-full min-w-0 @container isolate [interpolate-size:allow-keywords] p-[clamp(20px,4.5vw,56px)] border border-[color:var(--crb-border)] rounded-[28px] bg-[color:var(--crb-bg)] text-[color:var(--crb-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--crb-accent:var(--cg-accent,var(--crb-accent-prop,#22b07d))] [--crb-focus:var(--cg-focus,var(--crb-strong))] [--crb-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--crb-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--crb-motion:1] motion-reduce:[--crb-motion:0] data-[theme=dark]:[--crb-bg:var(--cg-bg,#0f1412)] data-[theme=dark]:[--crb-fg:var(--cg-fg,#e9f3ee)] data-[theme=dark]:[--crb-card:var(--cg-card,#161d1a)] data-[theme=dark]:[--crb-card-fg:var(--cg-card-fg,var(--cg-fg,#e9f3ee))] data-[theme=dark]:[--crb-muted:var(--cg-muted,#9fb2a9)] data-[theme=dark]:[--crb-border:var(--cg-border,#26322d)] data-[theme=dark]:[--crb-control:#7a968a] data-[theme=dark]:[--crb-strong:var(--cg-accent-text,var(--crb-accent))] data-[theme=dark]:[--crb-fill:var(--crb-accent)] data-[theme=dark]:[--crb-on-fill:var(--cg-ink,#0f1412)] data-[theme=dark]:[--crb-mark:color-mix(in_oklab,var(--crb-accent)_35%,var(--crb-card))] data-[theme=dark]:[--crb-shadow:0_24px_50px_-28px_rgb(0_0_0/0.75)] data-[theme=dark]:[--crb-shadow-lift:0_20px_40px_-18px_rgb(0_0_0/0.55),0_0_0_1px_color-mix(in_oklab,var(--crb-accent)_30%,transparent)] data-[theme=light]:[--crb-bg:var(--cg-bg,#f5f8f6)] data-[theme=light]:[--crb-fg:var(--cg-fg,#12201a)] data-[theme=light]:[--crb-card:var(--cg-card,#ffffff)] data-[theme=light]:[--crb-card-fg:var(--cg-card-fg,var(--cg-fg,#12201a))] data-[theme=light]:[--crb-muted:var(--cg-muted,#4f625a)] data-[theme=light]:[--crb-border:var(--cg-border,#d8e3dd)] data-[theme=light]:[--crb-control:#7b9187] data-[theme=light]:[--crb-strong:var(--cg-accent-text,color-mix(in_oklab,var(--crb-accent)_55%,#2a0f26))] data-[theme=light]:[--crb-fill:var(--crb-strong)] data-[theme=light]:[--crb-on-fill:var(--cg-paper,#ffffff)] data-[theme=light]:[--crb-mark:color-mix(in_oklab,var(--crb-accent)_28%,var(--crb-card))] data-[theme=light]:[--crb-shadow:0_20px_44px_-26px_rgb(20_40_30/0.3)] data-[theme=light]:[--crb-shadow-lift:0_18px_36px_-16px_rgb(20_40_30/0.22),0_0_0_1px_color-mix(in_oklab,var(--crb-accent)_24%,transparent)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(60%_380px_at_0%_0%,color-mix(in_oklab,var(--crb-accent)_20%,transparent),transparent_72%),repeating-linear-gradient(115deg,color-mix(in_oklab,var(--crb-accent)_7%,transparent)_0_1px,transparent_1px_16px)] before:[-webkit-mask-image:linear-gradient(to_bottom,#000,transparent_420px)] before:[mask-image:linear-gradient(to_bottom,#000,transparent_420px)] data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  head: "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-10 gap-y-5 mb-8 @max-[560px]:grid-cols-[minmax(0,1fr)]",\r
  intro: "grid gap-3 min-w-0 max-w-[720px]",\r
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",\r
  eyebrow: "text-[color:var(--crb-strong)] [font:600_12px/1.3_var(--crb-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere]",\r
  note: "py-[3px] px-2.5 border border-[color:var(--crb-border)] rounded-full text-[color:var(--crb-muted)] text-[12px] leading-[1.4]",\r
  title: "m-0 [font-family:var(--crb-display)] text-[length:clamp(34px,6.4cqi,68px)] font-bold leading-none tracking-[-0.035em] [overflow-wrap:anywhere]",\r
  text: "m-0 max-w-[60ch] text-[color:var(--crb-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",\r
  total: "grid justify-items-end gap-0.5 m-0 text-right @max-[560px]:flex @max-[560px]:flex-wrap @max-[560px]:items-baseline @max-[560px]:gap-x-2.5 @max-[560px]:gap-y-1 @max-[560px]:text-left",\r
  totalNum: "text-[color:var(--crb-strong)] [font-family:var(--crb-display)] text-[length:clamp(48px,9cqi,88px)] font-bold leading-[0.95] tracking-[-0.04em] tabular-nums",\r
  totalText: "text-[color:var(--crb-muted)] text-[14px]",\r
  none: "grid justify-items-start gap-2.5 mt-4 p-[clamp(20px,4cqi,32px)] border border-dashed border-[color:var(--crb-control)] rounded-[20px]",\r
  noneTitle: "m-0 [font-family:var(--crb-display)] text-[20px] font-[650] leading-[1.3] [overflow-wrap:anywhere]",\r
  noneText: "m-0 text-[color:var(--crb-muted)] text-[15px] leading-[1.5]",\r
  noneActions: "flex flex-wrap items-center gap-x-5 gap-y-1",\r
  panel: "grid gap-[18px] p-[clamp(16px,2.6cqi,24px)] border border-[color:var(--crb-border)] rounded-[22px] bg-[color:var(--crb-card)] text-[color:var(--crb-card-fg)] [box-shadow:var(--crb-shadow)]",\r
  search: "grid gap-2",\r
  label: "text-[color:var(--crb-muted)] [font:600_12px/1.3_var(--crb-mono)] tracking-[0.12em] uppercase",\r
  field: "relative flex items-center [&>svg]:absolute [&>svg]:left-3.5 [&>svg]:text-[color:var(--crb-muted)] [&>svg]:pointer-events-none",\r
  input: "box-border w-full min-w-0 min-h-[50px] py-0 pr-4 pl-11 border border-[color:var(--crb-control)] rounded-[14px] bg-[color:var(--crb-bg)] text-[color:var(--crb-fg)] [font-family:inherit] text-[16px] placeholder:text-[color:var(--crb-muted)] placeholder:opacity-100 transition-[border-color,box-shadow] duration-200 motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] focus-visible:border-[color:var(--crb-accent)] focus-visible:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--crb-accent)_22%,transparent)]",\r
  group: "grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 @max-[560px]:grid-cols-[minmax(0,1fr)]",\r
  chips: "flex flex-wrap gap-2 min-w-0",\r
  chip: "inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-3.5 border border-[color:var(--crb-control)] rounded-xl bg-transparent text-[color:var(--crb-card-fg)] [font-family:inherit] text-[14px] font-semibold leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-200 motion-reduce:[transition:none] [&>svg]:flex-none [&>svg]:text-[color:var(--crb-strong)] hover:border-[color:var(--crb-strong)] aria-pressed:border-[color:var(--crb-fill)] aria-pressed:bg-[color:var(--crb-fill)] aria-pressed:text-[color:var(--crb-on-fill)] aria-pressed:[box-shadow:0_10px_22px_-12px_color-mix(in_oklab,var(--crb-accent)_70%,transparent)] aria-pressed:before:content-['✓'] aria-pressed:before:font-extrabold aria-pressed:[&>svg]:text-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",\r
  chipN: "py-px px-[7px] rounded-full bg-[color:color-mix(in_oklab,currentColor_14%,transparent)] [font:600_12px/1.4_var(--crb-mono)] tabular-nums",\r
  switch: "inline-flex items-center gap-3 justify-self-start min-h-11 text-[14px] font-semibold cursor-pointer",\r
  check: "peer sr-only",\r
  track: "relative flex-none box-border w-[46px] h-7 border-[1.5px] border-solid border-[color:var(--crb-control)] rounded-full bg-[color:var(--crb-bg)] transition-[background-color,border-color] duration-[250ms] motion-reduce:[transition:none] [&>span]:[transition:transform_calc(var(--crb-motion,1)*.25s)_cubic-bezier(0.3,1.4,0.5,1),background-color_calc(var(--crb-motion,1)*.25s)] peer-checked:border-[color:var(--crb-fill)] peer-checked:bg-[color:var(--crb-fill)] peer-checked:[&>span]:bg-[color:var(--crb-on-fill)] peer-checked:[&>span]:[transform:translateX(18px)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--crb-focus)] forced-colors:[&>span]:[forced-color-adjust:none] forced-colors:[&>span]:bg-[CanvasText] forced-colors:peer-checked:[forced-color-adjust:none] forced-colors:peer-checked:border-[Highlight] forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:[&>span]:bg-[HighlightText]",\r
  thumb: "absolute top-[3.5px] left-[3.5px] size-[18px] rounded-full bg-[color:var(--crb-muted)]",\r
  status: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mt-[22px] mb-1.5",\r
  count: "m-0 text-[color:var(--crb-muted)] [font:500_13px/1.4_var(--crb-mono)]",\r
  clear: "min-h-11 py-0 px-1 border-0 bg-transparent text-[color:var(--crb-strong)] [font-family:inherit] text-[14px] font-[650] underline underline-offset-[3px] cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",\r
  groups: "",\r
  team: "grid grid-cols-[minmax(170px,250px)_minmax(0,1fr)] gap-x-10 gap-y-3.5 py-7 px-0 border-t border-[color:var(--crb-border)] @max-[720px]:grid-cols-[minmax(0,1fr)] @max-[720px]:py-[22px]",\r
  spine: "sticky top-4 grid self-start gap-1.5 min-w-0 @max-[720px]:static",\r
  teamName: "m-0 [font-family:var(--crb-display)] text-[26px] font-[650] leading-[1.15] tracking-[-0.02em] [overflow-wrap:anywhere]",\r
  teamN: "m-0 text-[color:var(--crb-strong)] [font:600_12.5px/1.4_var(--crb-mono)]",\r
  teamBlurb: "m-0 text-[color:var(--crb-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",\r
  roles: "grid gap-2.5 min-w-0 m-0 p-0 list-none",\r
  item: "min-w-0",\r
  role: "group/role border border-[color:var(--crb-border)] rounded-[18px] bg-[color:var(--crb-card)] text-[color:var(--crb-card-fg)] [box-shadow:var(--crb-shadow)] transition-[border-color,box-shadow,transform] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] hover:[box-shadow:var(--crb-shadow-lift)] hover:-translate-y-[2px] motion-reduce:hover:translate-y-0 open:border-[color:color-mix(in_oklab,var(--crb-accent)_55%,var(--crb-border))] open:[box-shadow:var(--crb-shadow-lift)] [&::details-content]:[block-size:0] [&::details-content]:[overflow-y:clip] [&::details-content]:[transition:block-size_calc(var(--crb-motion,1)*.35s)_cubic-bezier(0.2,0.8,0.2,1),content-visibility_calc(var(--crb-motion,1)*.35s)_allow-discrete] open:[&::details-content]:[block-size:auto]",\r
  sum: "group/sum grid grid-cols-[minmax(0,1fr)_44px] items-center gap-4 min-h-11 pt-[18px] pb-[18px] pr-[18px] pl-[22px] rounded-[17px] list-none cursor-pointer [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] @max-[560px]:pt-4 @max-[560px]:pb-4 @max-[560px]:pr-3.5 @max-[560px]:pl-4 @max-[560px]:gap-2.5",\r
  sumMain: "grid gap-2.5 min-w-0",\r
  roleTitle: "[font-family:var(--crb-display)] text-[19px] font-[640] leading-[1.3] tracking-[-0.01em] [overflow-wrap:anywhere]",\r
  facts: "flex flex-wrap gap-x-2 gap-y-1.5",\r
  fact: "inline-flex items-center gap-1.5 max-w-full py-1 px-2.5 rounded-full bg-[color:color-mix(in_oklab,var(--crb-card-fg)_6%,var(--crb-card))] text-[color:var(--crb-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:text-[color:var(--crb-strong)] data-[workplace=remote]:bg-[color:color-mix(in_oklab,var(--crb-accent)_18%,var(--crb-card))] data-[workplace=remote]:text-[color:var(--crb-card-fg)] forced-colors:border forced-colors:border-[CanvasText]",\r
  plus: "relative block box-border size-11 border border-[color:var(--crb-control)] rounded-full transition-[transform,background-color,color,border-color] duration-[350ms] ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:[transition:none] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:w-3.5 before:h-0.5 before:-mt-px before:-ml-[7px] before:rounded-[2px] before:bg-current after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:w-3.5 after:h-0.5 after:-mt-px after:-ml-[7px] after:rounded-[2px] after:bg-current after:[transform:rotate(90deg)] group-hover/sum:border-[color:var(--crb-strong)] group-open/role:border-[color:var(--crb-fill)] group-open/role:bg-[color:var(--crb-fill)] group-open/role:text-[color:var(--crb-on-fill)] group-open/role:[transform:rotate(135deg)] forced-colors:group-open/role:[forced-color-adjust:none] forced-colors:group-open/role:border-[Highlight] forced-colors:group-open/role:bg-[Highlight] forced-colors:group-open/role:text-[HighlightText]",\r
  detail: "grid justify-items-start gap-3 my-0 mx-[22px] pt-[18px] pb-[22px] px-0 border-t border-dashed border-[color:var(--crb-border)] @max-[560px]:mx-4",\r
  summary: "m-0 max-w-[65ch] text-[15px] leading-[1.6] [overflow-wrap:anywhere]",\r
  sub: "mt-1 mb-0 text-[color:var(--crb-muted)] [font:600_12px/1.3_var(--crb-mono)] tracking-[0.12em] uppercase",\r
  duties: "grid gap-1.5 m-0 pl-5 text-[14.5px] leading-[1.5] [overflow-wrap:anywhere] list-disc marker:text-[color:var(--crb-strong)]",\r
  apply: "inline-flex items-center gap-2.5 box-border max-w-full min-h-[46px] mt-1.5 py-2.5 px-5 rounded-xl bg-[color:var(--crb-fill)] text-[color:var(--crb-on-fill)] text-[15px] font-[650] leading-[1.25] no-underline [overflow-wrap:anywhere] transition-[transform,box-shadow] duration-200 motion-reduce:[transition:none] hover:-translate-y-px hover:[box-shadow:0_14px_28px_-14px_color-mix(in_oklab,var(--crb-accent)_60%,transparent)] motion-reduce:hover:translate-y-0 [&>svg]:flex-none [&>svg]:[transition:transform_calc(var(--crb-motion,1)*.25s)] hover:[&>svg]:[transform:translateX(3px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",\r
  soon: "m-0 text-[color:var(--crb-muted)] text-[14px] italic",\r
  link: "text-[color:var(--crb-strong)] font-[650] underline underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",\r
  linkAction: "inline-flex items-center min-h-11 text-[color:var(--crb-strong)] font-[650] underline underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",\r
  mark: "m-0 py-0 px-px rounded-[4px] [background:linear-gradient(var(--crb-mark),var(--crb-mark))_no-repeat_0_0/100%_100%] text-inherit [-webkit-box-decoration-break:clone] [box-decoration-break:clone] transition-[background-size] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] starting:[background-size:0%_100%] forced-colors:[forced-color-adjust:none] forced-colors:[background:Mark] forced-colors:text-[MarkText]",\r
  open: "mt-7 mb-0 text-[color:var(--crb-muted)] text-[15px] leading-[1.6]",\r
  sr: "sr-only",\r
};\r
\r
const WORKPLACE: Record<Workplace, string> = { remote: 'Remote', hybrid: 'Hybrid', onsite: 'On-site' };\r
const fold = (s: string) => s.toLocaleLowerCase('en');\r
\r
/** Splits text into plain parts and <mark> parts for every search term. */\r
function highlight(text: string, terms: string[], cls: string): ReactNode {\r
  if (!terms.length) return text;\r
  const low = fold(text);\r
  const hits: [number, number][] = [];\r
  for (const t of terms) {\r
    let i = low.indexOf(t);\r
    while (t && i !== -1) {\r
      hits.push([i, i + t.length]);\r
      i = low.indexOf(t, i + t.length);\r
    }\r
  }\r
  if (!hits.length) return text;\r
  hits.sort((a, b) => a[0] - b[0]);\r
  const merged: [number, number][] = [];\r
  for (const h of hits) {\r
    const last = merged[merged.length - 1];\r
    if (last && h[0] <= last[1]) last[1] = Math.max(last[1], h[1]);\r
    else merged.push([h[0], h[1]]);\r
  }\r
  const out: ReactNode[] = [];\r
  let at = 0;\r
  merged.forEach(([a, b], k) => {\r
    if (a > at) out.push(text.slice(at, a));\r
    out.push(\r
      <mark key={k} className={cls}>\r
        {text.slice(a, b)}\r
      </mark>,\r
    );\r
    at = b;\r
  });\r
  if (at < text.length) out.push(text.slice(at));\r
  return out;\r
}\r
\r
function Icon({ name }: { name: 'pin' | Workplace | 'clock' | 'coin' | 'search' | 'arrow' }) {\r
  const p = { viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;\r
  switch (name) {\r
    case 'pin':\r
      return (\r
        <svg {...p}>\r
          <path d="M8 14.5s4.8-4.3 4.8-8a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8 4.8 8z" />\r
          <circle cx="8" cy="6.4" r="1.7" />\r
        </svg>\r
      );\r
    case 'remote':\r
      return (\r
        <svg {...p}>\r
          <circle cx="8" cy="8" r="6.2" />\r
          <path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.6 3.8 2.6 6.2S9.8 12.5 8 14.2C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.8z" />\r
        </svg>\r
      );\r
    case 'hybrid':\r
      return (\r
        <svg {...p}>\r
          <path d="M1.8 7.4 6 3.8l4.2 3.6V13H1.8z" />\r
          <path d="M10.2 13h4V5.6h-4M12 8h.01M12 10.4h.01" />\r
        </svg>\r
      );\r
    case 'onsite':\r
      return (\r
        <svg {...p}>\r
          <path d="M3 14V2.5h7V14M10 6h3v8M1.5 14h13M5.5 5h2M5.5 8h2M5.5 11h2" />\r
        </svg>\r
      );\r
    case 'clock':\r
      return (\r
        <svg {...p}>\r
          <circle cx="8" cy="8" r="6.2" />\r
          <path d="M8 4.6V8l2.3 1.6" />\r
        </svg>\r
      );\r
    case 'coin':\r
      return (\r
        <svg {...p}>\r
          <ellipse cx="8" cy="5" rx="5.5" ry="2.4" />\r
          <path d="M2.5 5v6c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V5M2.5 8c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4" />\r
        </svg>\r
      );\r
    case 'search':\r
      return (\r
        <svg {...p} width={18} height={18}>\r
          <circle cx="7" cy="7" r="4.8" />\r
          <path d="m10.6 10.6 3.6 3.6" />\r
        </svg>\r
      );\r
    default:\r
      return (\r
        <svg {...p}>\r
          <path d="M3 8h10M9 4l4 4-4 4" />\r
        </svg>\r
      );\r
  }\r
}\r
\r
/* ---------- Sample data: an invented company and roles, not real openings ---------- */\r
const SAMPLE_TEAMS: CareersTeam[] = [\r
  { name: 'Engineering', blurb: 'Builds the product and the platform under it.' },\r
  { name: 'Design', blurb: 'Shapes how the product looks, reads and feels.' },\r
  { name: 'Customer', blurb: 'Helps customers succeed from day one.' },\r
  { name: 'Operations', blurb: 'Keeps the company running smoothly.' },\r
];\r
const SAMPLE_ROLES: CareersRole[] = [\r
  { id: 'fe', title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€70k–€85k', summary: 'Own the web app end to end, from component library to performance budgets.', responsibilities: ['Build features in React and TypeScript', 'Raise the bar on accessibility and speed', 'Review code and mentor two engineers'], href: '#apply-fe' },\r
  { id: 'be', title: 'Backend Engineer, Payments', team: 'Engineering', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', salary: '€65k–€80k', summary: 'Design the services that move money safely and on time.', responsibilities: ['Build and run payment services', 'Work with finance on reconciliation', 'Take part in a calm on-call rotation'], href: '#apply-be' },\r
  { id: 'sre', title: 'Site Reliability Engineer', team: 'Engineering', location: 'Berlin', workplace: 'onsite', type: 'Full-time', summary: 'Keep the platform fast and boring in the best way.', responsibilities: ['Improve monitoring and alerting', 'Automate deploys and recovery'], href: '#apply-sre' },\r
  { id: 'pd', title: 'Product Designer', team: 'Design', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€55k–€68k', summary: 'Turn rough problems into clear, tested flows.', responsibilities: ['Run quick research with customers', 'Design flows, prototypes and final screens', 'Grow the design system with engineering'], href: '#apply-pd' },\r
  { id: 'cd', title: 'Content Designer', team: 'Design', location: 'Anywhere in Europe', workplace: 'remote', type: 'Part-time', summary: 'Write the words in the product so people never feel lost.', href: '#apply-cd' },\r
  { id: 'cs', title: 'Customer Success Manager', team: 'Customer', location: 'Berlin', workplace: 'hybrid', type: 'Full-time', summary: 'Look after a group of customers and help them get more from the product.', responsibilities: ['Onboard new customers', 'Spot problems early and fix them with the team'], href: '#apply-cs' },\r
  { id: 'sup', title: 'Support Specialist (German speaking)', team: 'Customer', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', href: '#apply-sup' },\r
  { id: 'ops', title: 'People Operations Lead', team: 'Operations', location: 'Lisbon', workplace: 'onsite', type: 'Full-time', summary: 'Make hiring, onboarding and growth feel human.', href: '#apply-ops' },\r
];\r
\r
const NO_TEAMS: CareersTeam[] = [];\r
\r
export default function CareersBoard({\r
  title = 'Come build with us',\r
  eyebrow,\r
  description,\r
  note,\r
  roles = SAMPLE_ROLES,\r
  teams,\r
  openApplicationHref,\r
  applyLabel = 'Apply for this role',\r
  height,\r
  theme = 'dark',\r
  accent = '#22B07D',\r
  decoration = 'default',\r
  className = '',\r
}: CareersBoardProps) {\r
  const uid = useId();\r
  const sample = roles === SAMPLE_ROLES;\r
  const shownNote = note ?? (sample ? 'Sample data' : '');\r
  const kicker = eyebrow ?? (sample ? 'Careers at Fernbrook' : 'Careers');\r
  const desc = description ?? (sample ? 'Fernbrook is an invented company and these roles are sample data. Search by role or team, or narrow by place.' : '');\r
  const teamDefs = teams ?? (sample ? SAMPLE_TEAMS : NO_TEAMS);\r
  const openHref = openApplicationHref ?? (sample ? '#open-application' : undefined);\r
\r
  const [query, setQuery] = useState('');\r
  const [teamSel, setTeamSel] = useState<string[]>([]);\r
  const [placeSel, setPlaceSel] = useState<string[]>([]);\r
  const [remoteOnly, setRemoteOnly] = useState(false);\r
  const [announce, setAnnounce] = useState('');\r
  const [tick, setTick] = useState(0);\r
  const touched = useRef(false);\r
  const flip = useRef(false);\r
\r
  const teamList = useMemo(() => {\r
    const list: CareersTeam[] = teamDefs.filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i);\r
    for (const r of roles) if (!list.some((t) => t.name === r.team)) list.push({ name: r.team });\r
    return list.filter((t) => roles.some((r) => r.team === t.name));\r
  }, [teamDefs, roles]);\r
  const places = useMemo(() => [...new Set(roles.map((r) => r.location))], [roles]);\r
  const hasRemote = roles.some((r) => r.workplace === 'remote');\r
\r
  const terms = useMemo(\r
    () =>\r
      fold(query)\r
        .split(/\\s+/)\r
        .filter(Boolean)\r
        .filter((t, i, a) => a.indexOf(t) === i),\r
    [query],\r
  );\r
  const matches = useMemo(\r
    () =>\r
      roles.filter((r) => {\r
        if (teamSel.length && !teamSel.includes(r.team)) return false;\r
        if (placeSel.length && !placeSel.includes(r.location)) return false;\r
        if (remoteOnly && r.workplace !== 'remote') return false;\r
        const hay = fold(r.title + ' ' + r.team);\r
        return terms.every((t) => hay.includes(t));\r
      }),\r
    [roles, teamSel, placeSel, remoteOnly, terms],\r
  );\r
  const filtered = terms.length > 0 || teamSel.length > 0 || placeSel.length > 0 || remoteOnly;\r
  const countText = matches.length + (matches.length === 1 ? ' role' : ' roles') + (filtered ? ' match' + (matches.length === 1 ? 'es' : '') : '');\r
\r
  // Announce the count politely, once typing and clicking settle.\r
  useEffect(() => {\r
    if (!touched.current) return;\r
    const id = window.setTimeout(() => {\r
      flip.current = !flip.current;\r
      setAnnounce(countText + (filtered ? ', out of ' + roles.length + '.' : '.') + (flip.current ? '\\u00a0' : ''));\r
    }, 600);\r
    return () => window.clearTimeout(id);\r
  }, [countText, filtered, roles.length, tick]);\r
\r
  const change = (fn: () => void) => {\r
    touched.current = true;\r
    setTick((t) => t + 1);\r
    fn();\r
  };\r
  const clearAll = () =>\r
    change(() => {\r
      setQuery('');\r
      setTeamSel([]);\r
      setPlaceSel([]);\r
      setRemoteOnly(false);\r
    });\r
  const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);\r
\r
  const vars = { '--crb-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const titleId = uid + '-t';\r
  const searchId = uid + '-q';\r
  const groups = teamList.map((t) => ({ team: t, list: matches.filter((r) => r.team === t.name) })).filter((g) => g.list.length > 0);\r
\r
  return (\r
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className={C.head}>\r
        <div className={C.intro}>\r
          <div className={C.kicker}>\r
            {kicker && <span className={C.eyebrow}>{kicker}</span>}\r
            {shownNote && <span className={C.note}>{shownNote}</span>}\r
          </div>\r
          <h2 id={titleId} className={C.title}>\r
            {title}\r
          </h2>\r
          {desc && <p className={C.text}>{desc}</p>}\r
        </div>\r
        <p className={C.total}>\r
          <strong className={C.totalNum}>{roles.length}</strong>\r
          <span className={C.totalText}>\r
            {(roles.length === 1 ? 'open role' : 'open roles') + (teamList.length ? ' in ' + teamList.length + (teamList.length === 1 ? ' team' : ' teams') : '')}\r
          </span>\r
        </p>\r
      </header>\r
\r
      {roles.length === 0 ? (\r
        <div className={C.none}>\r
          <p className={C.noneTitle}>No open roles right now.</p>\r
          <p className={C.noneText}>New roles are posted here first. Check back soon.</p>\r
          {openHref && (\r
            <a className={C.apply} href={openHref}>\r
              Send an open application\r
              <Icon name="arrow" />\r
            </a>\r
          )}\r
        </div>\r
      ) : (\r
        <>\r
          <div className={C.panel}>\r
            <div className={C.search}>\r
              <label htmlFor={searchId} className={C.label}>\r
                Search roles\r
              </label>\r
              <div className={C.field}>\r
                <Icon name="search" />\r
                <input\r
                  id={searchId}\r
                  className={C.input}\r
                  type="search"\r
                  value={query}\r
                  placeholder="Try “design” or “engineer”"\r
                  autoComplete="off"\r
                  spellCheck={false}\r
                  onChange={(e) => {\r
                    const v = e.currentTarget.value;\r
                    change(() => setQuery(v));\r
                  }}\r
                />\r
              </div>\r
            </div>\r
            {teamList.length > 1 && (\r
              <div className={C.group} role="group" aria-labelledby={uid + '-gt'}>\r
                <span id={uid + '-gt'} className={C.label}>\r
                  Team\r
                </span>\r
                <div className={C.chips}>\r
                  {teamList.map((t) => (\r
                    <button key={t.name} type="button" className={C.chip} aria-pressed={teamSel.includes(t.name)} onClick={() => change(() => setTeamSel(toggleIn(teamSel, t.name)))}>\r
                      {t.name}\r
                      <span className={C.chipN} aria-hidden="true">\r
                        {roles.filter((r) => r.team === t.name).length}\r
                      </span>\r
                    </button>\r
                  ))}\r
                </div>\r
              </div>\r
            )}\r
            {places.length > 1 && (\r
              <div className={C.group} role="group" aria-labelledby={uid + '-gl'}>\r
                <span id={uid + '-gl'} className={C.label}>\r
                  Location\r
                </span>\r
                <div className={C.chips}>\r
                  {places.map((p) => (\r
                    <button key={p} type="button" className={C.chip} aria-pressed={placeSel.includes(p)} onClick={() => change(() => setPlaceSel(toggleIn(placeSel, p)))}>\r
                      <Icon name="pin" />\r
                      {p}\r
                    </button>\r
                  ))}\r
                </div>\r
              </div>\r
            )}\r
            {hasRemote && (\r
              <label className={C.switch}>\r
                <input\r
                  className={C.check}\r
                  type="checkbox"\r
                  checked={remoteOnly}\r
                  onChange={(e) => {\r
                    const v = e.currentTarget.checked;\r
                    change(() => setRemoteOnly(v));\r
                  }}\r
                />\r
                <span className={C.track} aria-hidden="true">\r
                  <span className={C.thumb} />\r
                </span>\r
                Remote only\r
              </label>\r
            )}\r
          </div>\r
\r
          <div className={C.status}>\r
            <p className={C.count}>{filtered ? 'Showing ' + matches.length + ' of ' + roles.length + (roles.length === 1 ? ' role' : ' roles') : 'Showing all ' + roles.length + (roles.length === 1 ? ' role' : ' roles')}</p>\r
            {filtered && (\r
              <button type="button" className={C.clear} onClick={clearAll}>\r
                Clear filters\r
              </button>\r
            )}\r
          </div>\r
\r
          {groups.length === 0 ? (\r
            <div className={C.none}>\r
              <p className={C.noneTitle}>{terms.length ? 'No roles match “' + query.trim() + '”' + (teamSel.length || placeSel.length || remoteOnly ? ' with these filters.' : '.') : 'No roles match these filters.'}</p>\r
              <p className={C.noneText}>Try fewer words or clear the filters to see every role.</p>\r
              <div className={C.noneActions}>\r
                <button type="button" className={C.clear} onClick={clearAll}>\r
                  Clear search and filters\r
                </button>\r
                {openHref && (\r
                  <a className={C.linkAction} href={openHref}>\r
                    Send an open application\r
                  </a>\r
                )}\r
              </div>\r
            </div>\r
          ) : (\r
            <div className={C.groups}>\r
              {groups.map(({ team, list }) => {\r
                return (\r
                  <div key={team.name} className={C.team}>\r
                    <div className={C.spine}>\r
                      <h3 className={C.teamName}>\r
                        {highlight(team.name, terms, C.mark)}\r
                      </h3>\r
                      <p className={C.teamN}>{list.length + (list.length === 1 ? ' role' : ' roles')}</p>\r
                      {team.blurb && <p className={C.teamBlurb}>{team.blurb}</p>}\r
                    </div>\r
                    <ul className={C.roles}>\r
                      {list.map((r) => (\r
                        <li key={r.id} className={C.item}>\r
                          <details className={C.role}>\r
                            <summary className={C.sum}>\r
                              <span className={C.sumMain}>\r
                                <span className={C.roleTitle}>{highlight(r.title, terms, C.mark)}</span>\r
                                <span className={C.facts}>\r
                                  <span className={C.fact}>\r
                                    <Icon name="pin" />\r
                                    {r.location}\r
                                  </span>\r
                                  {r.workplace && (\r
                                    <span className={C.fact} data-workplace={r.workplace}>\r
                                      <Icon name={r.workplace} />\r
                                      {WORKPLACE[r.workplace]}\r
                                    </span>\r
                                  )}\r
                                  {r.type && (\r
                                    <span className={C.fact}>\r
                                      <Icon name="clock" />\r
                                      {r.type}\r
                                    </span>\r
                                  )}\r
                                  {r.salary && (\r
                                    <span className={C.fact}>\r
                                      <Icon name="coin" />\r
                                      {r.salary}\r
                                    </span>\r
                                  )}\r
                                </span>\r
                              </span>\r
                              <span className={C.plus} aria-hidden="true" />\r
                            </summary>\r
                            <div className={C.detail}>\r
                              {r.summary && <p className={C.summary}>{r.summary}</p>}\r
                              {r.responsibilities && r.responsibilities.length > 0 && (\r
                                <>\r
                                  <p className={C.sub}>What you’ll do</p>\r
                                  <ul className={C.duties}>\r
                                    {r.responsibilities.map((d, k) => (\r
                                      <li key={k}>{d}</li>\r
                                    ))}\r
                                  </ul>\r
                                </>\r
                              )}\r
                              {r.href ? (\r
                                <a className={C.apply} href={r.href}>\r
                                  {applyLabel}\r
                                  <span className={C.sr}>{': ' + r.title}</span>\r
                                  <Icon name="arrow" />\r
                                </a>\r
                              ) : (\r
                                <p className={C.soon}>Applications open soon.</p>\r
                              )}\r
                            </div>\r
                          </details>\r
                        </li>\r
                      ))}\r
                    </ul>\r
                  </div>\r
                );\r
              })}\r
            </div>\r
          )}\r
          {openHref && groups.length > 0 && (\r
            <p className={C.open}>\r
              Don’t see your role?{' '}\r
              <a className={C.link} href={openHref}>\r
                Send an open application\r
              </a>\r
            </p>\r
          )}\r
        </>\r
      )}\r
      <p className={C.sr} role="status" aria-live="polite">\r
        {announce}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};