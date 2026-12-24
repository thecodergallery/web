var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='careers-board'] {
  --m-a: var(--crb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='careers-board'][data-theme='light'] {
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
/* Lever: a square block thrown across a slot. */
[data-mech] [data-m~='lever'] {
  border-radius: 8px;
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.35);
}
[data-mech] [data-m~='knob'] {
  border-radius: 5px;
  box-shadow: 0 2px 0 rgb(0 0 0 / 0.4);
  transition: transform 0.28s var(--m-snap), translate 0.28s var(--m-snap), left 0.28s var(--m-snap), background-color 0.2s;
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
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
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

export type Workplace = 'remote' | 'hybrid' | 'onsite';

export interface CareersRole {
  id: string;
  title: string;
  /** Team name; roles are grouped by it. */
  team: string;
  /** City or region, e.g. 'Lisbon' or 'Anywhere in Europe'. */
  location: string;
  workplace?: Workplace;
  /** e.g. 'Full-time', 'Contract'. */
  type?: string;
  /** Shown as written, e.g. '€70k–€85k'. */
  salary?: string;
  summary?: string;
  /** Bullet points under "What you'll do". */
  responsibilities?: string[];
  /** Where Apply goes. Without it the role says applications open soon. */
  href?: string;
}

export interface CareersTeam {
  name: string;
  /** One line about the team, shown next to its roles. */
  blurb?: string;
}

/**
 * CareersBoard — an open-roles section: a search box, team and location
 * chips and a remote-only switch, roles grouped under a team spine, and
 * native disclosure rows with the details and an apply link. Search
 * matches are swiped with a highlighter; the result count is announced
 * politely after you stop typing. Flat black and white with one accent, zero dependencies
 * besides React.
 */
export interface CareersBoardProps {
  /** Hint inside the search field. */
  searchPlaceholder?: string;
  title?: string;
  /** Small label above the title. Defaults to the sample company, or 'Careers'. Empty hides it. */
  eyebrow?: string;
  description?: string;
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample roles. */
  note?: string;
  roles?: CareersRole[];
  /** Team order and blurbs. Teams used by roles but not listed are added after. */
  teams?: CareersTeam[];
  /** Link for people who don't see a fitting role. */
  openApplicationHref?: string;
  /** Text of each role's apply link. */
  applyLabel?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated Has no effect: the board no longer draws a decorative background. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "relative box-border w-full max-w-full min-w-0 @container isolate [interpolate-size:allow-keywords] [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] bg-[color:var(--crb-bg)] text-[color:var(--crb-fg)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--crb-accent:var(--cg-accent,var(--crb-accent-prop,#ff5a1f))] [--crb-strong:var(--cg-accent-text,color-mix(in_oklab,var(--crb-accent)_78%,var(--crb-fg)))] [--crb-focus:var(--cg-focus,var(--crb-fg))] [--crb-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--crb-motion:1] motion-reduce:[--crb-motion:0] data-[theme=dark]:[--crb-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--crb-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--crb-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--crb-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--crb-control:#5e5e5e] data-[theme=dark]:[--crb-hover:rgb(255_255_255/0.03)] data-[theme=dark]:[--crb-mark:color-mix(in_oklab,var(--crb-accent)_34%,transparent)] data-[theme=light]:[--crb-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--crb-fg:var(--cg-fg,#101011)] data-[theme=light]:[--crb-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--crb-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--crb-control:#8f8f8f] data-[theme=light]:[--crb-hover:rgb(0_0_0/0.025)] data-[theme=light]:[--crb-mark:color-mix(in_oklab,var(--crb-accent)_22%,transparent)]",
  head: "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-12 gap-y-5 mb-10 @max-[560px]:grid-cols-[minmax(0,1fr)]",
  intro: "grid gap-3.5 min-w-0 max-w-[720px]",
  kicker: "flex flex-wrap items-center gap-x-3.5 gap-y-2",
  eyebrow: "inline-flex items-center gap-2.5 text-[color:var(--crb-muted)] text-[14px] font-medium leading-[1.3] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:size-1.5 before:rounded-full before:bg-[color:var(--crb-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  note: "py-0.5 px-2 border border-[color:var(--crb-border)] rounded-[6px] text-[color:var(--crb-muted)] text-[13px] font-medium leading-[1.5]",
  title: "m-0 [font-family:var(--crb-display)] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold leading-[1.08] tracking-[-0.03em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[58ch] text-[color:var(--crb-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  total: "grid justify-items-end gap-1 m-0 text-right @max-[560px]:flex @max-[560px]:flex-wrap @max-[560px]:items-baseline @max-[560px]:gap-x-2.5 @max-[560px]:gap-y-1 @max-[560px]:text-left",
  totalNum: "text-[color:var(--crb-fg)] [font-family:var(--crb-display)] text-[length:clamp(40px,6cqi,60px)] font-semibold leading-none tracking-[-0.04em] tabular-nums",
  totalText: "text-[color:var(--crb-muted)] text-[13px] leading-[1.4]",
  none: "grid justify-items-start gap-2.5 mt-4 p-[clamp(20px,4cqi,32px)] border border-dashed border-[color:var(--crb-control)] rounded-[10px]",
  noneTitle: "m-0 [font-family:var(--crb-display)] text-[20px] font-semibold leading-[1.3] [overflow-wrap:anywhere]",
  noneText: "m-0 text-[color:var(--crb-muted)] text-[15px] leading-[1.5]",
  noneActions: "flex flex-wrap items-center gap-x-5 gap-y-1",
  panel: "grid gap-[18px] pt-6 pb-2 px-0 border-t border-[color:var(--crb-border)]",
  search: "grid gap-2",
  label: "text-[color:var(--crb-muted)] text-[13px] font-medium leading-[1.3]",
  field: "relative flex items-center [&>svg]:absolute [&>svg]:left-[13px] [&>svg]:text-[color:var(--crb-muted)] [&>svg]:pointer-events-none",
  input: "box-border w-full min-w-0 min-h-11 py-0 pr-3.5 pl-10 border border-[color:var(--crb-control)] rounded-[10px] bg-transparent text-[color:var(--crb-fg)] [font-family:inherit] text-[16px] placeholder:text-[color:var(--crb-muted)] placeholder:opacity-100 transition-[border-color] duration-150 motion-reduce:[transition:none] hover:border-[color:var(--crb-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] focus-visible:border-[color:var(--crb-fg)]",
  group: "grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 @max-[560px]:grid-cols-[minmax(0,1fr)]",
  chips: "flex flex-wrap gap-2 min-w-0",
  chip: "group/chip inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-3.5 border border-[color:var(--crb-control)] rounded-[10px] bg-transparent text-[color:var(--crb-fg)] [font-family:inherit] text-[13.5px] font-medium leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-150 motion-reduce:[transition:none] [&>svg]:flex-none [&>svg]:text-[color:var(--crb-muted)] hover:border-[color:var(--crb-fg)] aria-pressed:border-[color:var(--crb-fg)] aria-pressed:bg-[color:var(--crb-fg)] aria-pressed:text-[color:var(--crb-bg)] aria-pressed:before:content-['✓'] aria-pressed:before:font-bold aria-pressed:[&>svg]:text-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  chipN: "text-[color:var(--crb-muted)] text-[13px] tabular-nums group-aria-pressed/chip:text-current group-aria-pressed/chip:opacity-70",
  switch: "inline-flex items-center gap-3 justify-self-start min-h-11 text-[14px] font-medium cursor-pointer",
  check: "peer sr-only",
  track: "relative flex-none box-border w-10 h-6 border border-solid border-[color:var(--crb-control)] rounded-full bg-transparent transition-[background-color,border-color] duration-200 motion-reduce:[transition:none] [&>span]:[transition:transform_calc(var(--crb-motion,1)*.2s)_cubic-bezier(0.2,0.8,0.2,1),background-color_calc(var(--crb-motion,1)*.2s)] peer-checked:border-[color:var(--crb-accent)] peer-checked:bg-[color:var(--crb-accent)] peer-checked:[&>span]:bg-white peer-checked:[&>span]:[transform:translateX(16px)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--crb-focus)] forced-colors:[&>span]:[forced-color-adjust:none] forced-colors:[&>span]:bg-[CanvasText] forced-colors:peer-checked:[forced-color-adjust:none] forced-colors:peer-checked:border-[Highlight] forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:[&>span]:bg-[HighlightText]",
  thumb: "absolute top-[3px] left-[3px] size-4 rounded-full bg-[color:var(--crb-muted)]",
  status: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mt-4 mb-2",
  count: "m-0 text-[color:var(--crb-muted)] text-[13px] leading-[1.4] tabular-nums",
  clear: "min-h-11 py-0 px-1 border-0 bg-transparent text-[color:var(--crb-fg)] [font-family:inherit] text-[14px] font-medium underline decoration-[color:var(--crb-control)] underline-offset-4 hover:decoration-[color:var(--crb-fg)] cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",
  groups: "",
  team: "grid grid-cols-[minmax(170px,250px)_minmax(0,1fr)] gap-x-12 gap-y-3.5 py-8 px-0 border-t border-[color:var(--crb-border)] @max-[720px]:grid-cols-[minmax(0,1fr)] @max-[720px]:py-6",
  spine: "sticky top-4 grid self-start gap-1.5 min-w-0 @max-[720px]:static",
  teamName: "m-0 [font-family:var(--crb-display)] text-[18px] font-semibold leading-[1.3] tracking-[-0.015em] [overflow-wrap:anywhere]",
  teamN: "m-0 text-[color:var(--crb-muted)] text-[13px] leading-[1.4]",
  teamBlurb: "m-0 text-[color:var(--crb-muted)] text-[14px] leading-[1.55] [overflow-wrap:anywhere]",
  roles: "grid gap-0 min-w-0 m-0 p-0 list-none",
  item: "min-w-0 border-b border-[color:var(--crb-border)]",
  role: "group/role relative text-[color:var(--crb-fg)] transition-[background-color] duration-150 motion-reduce:[transition:none] hover:bg-[color:var(--crb-hover)] before:content-[''] before:absolute before:-top-px before:-bottom-px before:left-0 before:w-0.5 before:bg-[color:var(--crb-accent)] before:[transform:scaleY(0)] before:origin-top before:[transition:transform_calc(var(--crb-motion,1)*.3s)_cubic-bezier(0.2,0.8,0.2,1)] open:before:[transform:scaleY(1)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] [&::details-content]:[block-size:0] [&::details-content]:[overflow-y:clip] [&::details-content]:[transition:block-size_calc(var(--crb-motion,1)*.3s)_cubic-bezier(0.2,0.8,0.2,1),content-visibility_calc(var(--crb-motion,1)*.3s)_allow-discrete] open:[&::details-content]:[block-size:auto]",
  sum: "group/sum grid grid-cols-[minmax(0,1fr)_36px] items-center gap-4 min-h-11 pt-5 pb-5 pr-2 pl-[18px] list-none cursor-pointer [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] @max-[560px]:pt-4 @max-[560px]:pb-4 @max-[560px]:pr-1 @max-[560px]:pl-3.5 @max-[560px]:gap-2.5",
  sumMain: "grid gap-2 min-w-0",
  roleTitle: "[font-family:var(--crb-display)] text-[16px] font-[550] leading-[1.35] tracking-[-0.01em] [overflow-wrap:anywhere]",
  facts: "flex flex-wrap gap-x-[18px] gap-y-1",
  fact: "inline-flex items-center gap-1.5 max-w-full text-[color:var(--crb-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:text-[color:var(--crb-muted)] data-[workplace=remote]:text-[color:var(--crb-fg)] data-[workplace=remote]:[&>svg]:text-[color:var(--crb-accent)]",
  plus: "relative block box-border size-9 border border-[color:var(--crb-control)] rounded-full transition-[transform,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:w-3 before:h-[1.5px] before:-mt-[0.75px] before:-ml-1.5 before:bg-current after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:w-3 after:h-[1.5px] after:-mt-[0.75px] after:-ml-1.5 after:bg-current after:[transform:rotate(90deg)] group-hover/sum:border-[color:var(--crb-fg)] group-open/role:border-[color:var(--crb-fg)] group-open/role:bg-[color:var(--crb-fg)] group-open/role:text-[color:var(--crb-bg)] group-open/role:[transform:rotate(45deg)] forced-colors:group-open/role:[forced-color-adjust:none] forced-colors:group-open/role:border-[Highlight] forced-colors:group-open/role:bg-[Highlight] forced-colors:group-open/role:text-[HighlightText]",
  detail: "grid justify-items-start gap-3 mt-0 mb-0 ml-[18px] mr-2 pt-1 pb-[26px] px-0 @max-[560px]:ml-3.5 @max-[560px]:mr-1",
  summary: "m-0 max-w-[65ch] text-[15px] leading-[1.65] [overflow-wrap:anywhere]",
  sub: "mt-1.5 mb-0 text-[color:var(--crb-muted)] text-[13px] font-medium leading-[1.3]",
  duties: "grid gap-1.5 m-0 pl-[18px] text-[14.5px] leading-[1.55] [overflow-wrap:anywhere] [list-style:square] marker:text-[color:var(--crb-accent)]",
  apply: "inline-flex items-center gap-2.5 box-border max-w-full min-h-11 mt-2 py-2.5 px-[18px] rounded-[10px] text-[14.5px] font-semibold leading-[1.25] no-underline [overflow-wrap:anywhere] transition-opacity duration-150 motion-reduce:[transition:none] [&>svg]:flex-none [&>svg]:[transition:transform_calc(var(--crb-motion,1)*.2s)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] bg-[var(--crb-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--crb-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--crb-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--crb-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--crb-accent),#000_48%)] active:[translate:0_3px]",
  soon: "m-0 text-[color:var(--crb-muted)] text-[14px]",
  link: "text-[color:var(--crb-fg)] font-medium underline decoration-[color:var(--crb-control)] underline-offset-4 hover:decoration-[color:var(--crb-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",
  linkAction: "inline-flex items-center min-h-11 text-[color:var(--crb-fg)] font-medium underline decoration-[color:var(--crb-control)] underline-offset-4 hover:decoration-[color:var(--crb-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",
  mark: "m-0 py-0 px-px rounded-[2px] [background:linear-gradient(var(--crb-mark),var(--crb-mark))_no-repeat_0_0/100%_100%] text-inherit [-webkit-box-decoration-break:clone] [box-decoration-break:clone] transition-[background-size] duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] starting:[background-size:0%_100%] forced-colors:[forced-color-adjust:none] forced-colors:[background:Mark] forced-colors:text-[MarkText]",
  open: "mt-7 mb-0 text-[color:var(--crb-muted)] text-[15px] leading-[1.6]",
  sr: "sr-only",
};

const WORKPLACE: Record<Workplace, string> = { remote: 'Remote', hybrid: 'Hybrid', onsite: 'On-site' };
const fold = (s: string) => s.toLocaleLowerCase('en');

/** Splits text into plain parts and <mark> parts for every search term. */
function highlight(text: string, terms: string[], cls: string): ReactNode {
  if (!terms.length) return text;
  const low = fold(text);
  const hits: [number, number][] = [];
  for (const t of terms) {
    let i = low.indexOf(t);
    while (t && i !== -1) {
      hits.push([i, i + t.length]);
      i = low.indexOf(t, i + t.length);
    }
  }
  if (!hits.length) return text;
  hits.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const h of hits) {
    const last = merged[merged.length - 1];
    if (last && h[0] <= last[1]) last[1] = Math.max(last[1], h[1]);
    else merged.push([h[0], h[1]]);
  }
  const out: ReactNode[] = [];
  let at = 0;
  merged.forEach(([a, b], k) => {
    if (a > at) out.push(text.slice(at, a));
    out.push(
      <mark key={k} className={cls}>
        {text.slice(a, b)}
      </mark>,
    );
    at = b;
  });
  if (at < text.length) out.push(text.slice(at));
  return out;
}

function Icon({ name }: { name: 'pin' | Workplace | 'clock' | 'coin' | 'search' | 'arrow' }) {
  const p = { viewBox: '0 0 16 16', width: 15, height: 15, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
  switch (name) {
    case 'pin':
      return (
        <svg {...p}>
          <path d="M8 14.5s4.8-4.3 4.8-8a4.8 4.8 0 0 0-9.6 0c0 3.7 4.8 8 4.8 8z" />
          <circle cx="8" cy="6.4" r="1.7" />
        </svg>
      );
    case 'remote':
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.2" />
          <path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.6 3.8 2.6 6.2S9.8 12.5 8 14.2C6.2 12.5 5.4 10.4 5.4 8S6.2 3.5 8 1.8z" />
        </svg>
      );
    case 'hybrid':
      return (
        <svg {...p}>
          <path d="M1.8 7.4 6 3.8l4.2 3.6V13H1.8z" />
          <path d="M10.2 13h4V5.6h-4M12 8h.01M12 10.4h.01" />
        </svg>
      );
    case 'onsite':
      return (
        <svg {...p}>
          <path d="M3 14V2.5h7V14M10 6h3v8M1.5 14h13M5.5 5h2M5.5 8h2M5.5 11h2" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...p}>
          <circle cx="8" cy="8" r="6.2" />
          <path d="M8 4.6V8l2.3 1.6" />
        </svg>
      );
    case 'coin':
      return (
        <svg {...p}>
          <ellipse cx="8" cy="5" rx="5.5" ry="2.4" />
          <path d="M2.5 5v6c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4V5M2.5 8c0 1.3 2.5 2.4 5.5 2.4s5.5-1.1 5.5-2.4" />
        </svg>
      );
    case 'search':
      return (
        <svg {...p} width={18} height={18}>
          <circle cx="7" cy="7" r="4.8" />
          <path d="m10.6 10.6 3.6 3.6" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      );
  }
}

/* ---------- Sample data: an invented company and roles, not real openings ---------- */
const SAMPLE_TEAMS: CareersTeam[] = [
  { name: 'Engineering', blurb: 'Builds the product and the platform under it.' },
  { name: 'Design', blurb: 'Shapes how the product looks, reads and feels.' },
  { name: 'Customer', blurb: 'Helps customers succeed from day one.' },
  { name: 'Operations', blurb: 'Keeps the company running smoothly.' },
];
const SAMPLE_ROLES: CareersRole[] = [
  { id: 'fe', title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€70k–€85k', summary: 'Own the web app end to end, from component library to performance budgets.', responsibilities: ['Build features in React and TypeScript', 'Raise the bar on accessibility and speed', 'Review code and mentor two engineers'], href: '#apply-fe' },
  { id: 'be', title: 'Backend Engineer, Payments', team: 'Engineering', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', salary: '€65k–€80k', summary: 'Design the services that move money safely and on time.', responsibilities: ['Build and run payment services', 'Work with finance on reconciliation', 'Take part in a calm on-call rotation'], href: '#apply-be' },
  { id: 'sre', title: 'Site Reliability Engineer', team: 'Engineering', location: 'Berlin', workplace: 'onsite', type: 'Full-time', summary: 'Keep the platform fast and boring in the best way.', responsibilities: ['Improve monitoring and alerting', 'Automate deploys and recovery'], href: '#apply-sre' },
  { id: 'pd', title: 'Product Designer', team: 'Design', location: 'Lisbon', workplace: 'hybrid', type: 'Full-time', salary: '€55k–€68k', summary: 'Turn rough problems into clear, tested flows.', responsibilities: ['Run quick research with customers', 'Design flows, prototypes and final screens', 'Grow the design system with engineering'], href: '#apply-pd' },
  { id: 'cd', title: 'Content Designer', team: 'Design', location: 'Anywhere in Europe', workplace: 'remote', type: 'Part-time', summary: 'Write the words in the product so people never feel lost.', href: '#apply-cd' },
  { id: 'cs', title: 'Customer Success Manager', team: 'Customer', location: 'Berlin', workplace: 'hybrid', type: 'Full-time', summary: 'Look after a group of customers and help them get more from the product.', responsibilities: ['Onboard new customers', 'Spot problems early and fix them with the team'], href: '#apply-cs' },
  { id: 'sup', title: 'Support Specialist (German speaking)', team: 'Customer', location: 'Anywhere in Europe', workplace: 'remote', type: 'Full-time', href: '#apply-sup' },
  { id: 'ops', title: 'People Operations Lead', team: 'Operations', location: 'Lisbon', workplace: 'onsite', type: 'Full-time', summary: 'Make hiring, onboarding and growth feel human.', href: '#apply-ops' },
];

const NO_TEAMS: CareersTeam[] = [];

export default function CareersBoard({
  searchPlaceholder = 'Search roles',
  title = 'Come build with us',
  eyebrow,
  description,
  note,
  roles = SAMPLE_ROLES,
  teams,
  openApplicationHref,
  applyLabel = 'Apply for this role',
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: CareersBoardProps) {
  const uid = useId();
  const sample = roles === SAMPLE_ROLES;
  const shownNote = note ?? (sample ? 'Sample data' : '');
  const kicker = eyebrow ?? (sample ? 'Careers at Fernbrook' : 'Careers');
  const desc = description ?? (sample ? 'Fernbrook is an invented company and these roles are sample data. Search by role or team, or narrow by place.' : '');
  const teamDefs = teams ?? (sample ? SAMPLE_TEAMS : NO_TEAMS);
  const openHref = openApplicationHref ?? (sample ? '#open-application' : undefined);

  const [query, setQuery] = useState('');
  const [teamSel, setTeamSel] = useState<string[]>([]);
  const [placeSel, setPlaceSel] = useState<string[]>([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [announce, setAnnounce] = useState('');
  const [tick, setTick] = useState(0);
  const touched = useRef(false);
  const flip = useRef(false);

  const teamList = useMemo(() => {
    const list: CareersTeam[] = teamDefs.filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i);
    for (const r of roles) if (!list.some((t) => t.name === r.team)) list.push({ name: r.team });
    return list.filter((t) => roles.some((r) => r.team === t.name));
  }, [teamDefs, roles]);
  const places = useMemo(() => [...new Set(roles.map((r) => r.location))], [roles]);
  const hasRemote = roles.some((r) => r.workplace === 'remote');

  const terms = useMemo(
    () =>
      fold(query)
        .split(/\\s+/)
        .filter(Boolean)
        .filter((t, i, a) => a.indexOf(t) === i),
    [query],
  );
  const matches = useMemo(
    () =>
      roles.filter((r) => {
        if (teamSel.length && !teamSel.includes(r.team)) return false;
        if (placeSel.length && !placeSel.includes(r.location)) return false;
        if (remoteOnly && r.workplace !== 'remote') return false;
        const hay = fold(r.title + ' ' + r.team);
        return terms.every((t) => hay.includes(t));
      }),
    [roles, teamSel, placeSel, remoteOnly, terms],
  );
  const filtered = terms.length > 0 || teamSel.length > 0 || placeSel.length > 0 || remoteOnly;
  const countText = matches.length + (matches.length === 1 ? ' role' : ' roles') + (filtered ? ' match' + (matches.length === 1 ? 'es' : '') : '');

  // Announce the count politely, once typing and clicking settle.
  useEffect(() => {
    if (!touched.current) return;
    const id = window.setTimeout(() => {
      flip.current = !flip.current;
      setAnnounce(countText + (filtered ? ', out of ' + roles.length + '.' : '.') + (flip.current ? '\\u00a0' : ''));
    }, 600);
    return () => window.clearTimeout(id);
  }, [countText, filtered, roles.length, tick]);

  const change = (fn: () => void) => {
    touched.current = true;
    setTick((t) => t + 1);
    fn();
  };
  const clearAll = () => {
    // The clear button disappears, so carry on from the search field.
    document.getElementById(searchId)?.focus();
    change(() => {
      setQuery('');
      setTeamSel([]);
      setPlaceSel([]);
      setRemoteOnly(false);
    });
  };
  const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const vars = { '--crb-accent-prop': accent, minHeight: height } as CSSProperties;
  const titleId = uid + '-t';
  const searchId = uid + '-q';
  const groups = teamList.map((t) => ({ team: t, list: matches.filter((r) => r.team === t.name) })).filter((g) => g.list.length > 0);

  return (
    <section id={anchor} data-mech="careers-board" className={C.root + ' ' + className} data-theme={theme} style={vars} aria-labelledby={titleId}>
      <header className={C.head}>
        <div className={C.intro}>
          <div className={C.kicker}>
            {kicker && <span className={C.eyebrow}>{kicker}</span>}
            {shownNote && <span data-m="tag" className={C.note}>{shownNote}</span>}
          </div>
          <h2 id={titleId} className={C.title}>
            {title}
          </h2>
          {desc && <p className={C.text}>{desc}</p>}
        </div>
        <p className={C.total}>
          <strong className={C.totalNum}>{roles.length}</strong>
          <span className={C.totalText}>
            {(roles.length === 1 ? 'open role' : 'open roles') + (teamList.length ? ' in ' + teamList.length + (teamList.length === 1 ? ' team' : ' teams') : '')}
          </span>
        </p>
      </header>

      {roles.length === 0 ? (
        <div className={C.none}>
          <p className={C.noneTitle}>No open roles right now.</p>
          <p className={C.noneText}>New roles are posted here first. Check back soon.</p>
          {openHref && (
            <a data-m="main" className={C.apply} href={openHref}>
              Send an open application
              <Icon name="arrow" />
            </a>
          )}
        </div>
      ) : (
        <>
          <div data-m="pane" className={C.panel}>
            <div className={C.search}>
              <label htmlFor={searchId} className={C.label}>
                Search roles
              </label>
              <div className={C.field}>
                <Icon name="search" />
                <input data-m="well"
                  id={searchId}
                  className={C.input}
                  type="search"
                  value={query}
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(e) => {
                    const v = e.currentTarget.value;
                    change(() => setQuery(v));
                  }}
                />
              </div>
            </div>
            {teamList.length > 1 && (
              <div className={C.group} role="group" aria-labelledby={uid + '-gt'}>
                <span id={uid + '-gt'} className={C.label}>
                  Team
                </span>
                <div className={C.chips}>
                  {teamList.map((t) => (
                    <button data-m="key" key={t.name} type="button" className={C.chip} aria-pressed={teamSel.includes(t.name)} onClick={() => change(() => setTeamSel(toggleIn(teamSel, t.name)))}>
                      {t.name}
                      <span className={C.chipN} aria-hidden="true">
                        {roles.filter((r) => r.team === t.name).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {places.length > 1 && (
              <div className={C.group} role="group" aria-labelledby={uid + '-gl'}>
                <span id={uid + '-gl'} className={C.label}>
                  Location
                </span>
                <div className={C.chips}>
                  {places.map((p) => (
                    <button data-m="key" key={p} type="button" className={C.chip} aria-pressed={placeSel.includes(p)} onClick={() => change(() => setPlaceSel(toggleIn(placeSel, p)))}>
                      <Icon name="pin" />
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {hasRemote && (
              <label className={C.switch}>
                <input
                  className={C.check}
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => {
                    const v = e.currentTarget.checked;
                    change(() => setRemoteOnly(v));
                  }}
                />
                <span data-m="lever" className={C.track} aria-hidden="true">
                  <span data-m="knob" className={C.thumb} />
                </span>
                Remote only
              </label>
            )}
          </div>

          <div className={C.status}>
            <p className={C.count}>{filtered ? 'Showing ' + matches.length + ' of ' + roles.length + (roles.length === 1 ? ' role' : ' roles') : 'Showing all ' + roles.length + (roles.length === 1 ? ' role' : ' roles')}</p>
            {filtered && (
              <button data-m="key" type="button" className={C.clear} onClick={clearAll}>
                Clear filters
              </button>
            )}
          </div>

          {groups.length === 0 ? (
            <div className={C.none}>
              <p className={C.noneTitle}>{terms.length ? 'No roles match “' + query.trim() + '”' + (teamSel.length || placeSel.length || remoteOnly ? ' with these filters.' : '.') : 'No roles match these filters.'}</p>
              <p className={C.noneText}>Try fewer words or clear the filters to see every role.</p>
              <div className={C.noneActions}>
                <button data-m="key" type="button" className={C.clear} onClick={clearAll}>
                  Clear search and filters
                </button>
                {openHref && (
                  <a className={C.linkAction} href={openHref}>
                    Send an open application
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div data-m="pane" className={C.groups}>
              {groups.map(({ team, list }) => {
                return (
                  <div key={team.name} className={C.team}>
                    <div className={C.spine}>
                      <h3 className={C.teamName}>
                        {highlight(team.name, terms, C.mark)}
                      </h3>
                      <p className={C.teamN}>{list.length + (list.length === 1 ? ' role' : ' roles')}</p>
                      {team.blurb && <p className={C.teamBlurb}>{team.blurb}</p>}
                    </div>
                    <ul className={C.roles}>
                      {list.map((r) => (
                        <li key={r.id} className={C.item}>
                          <details className={C.role}>
                            <summary className={C.sum}>
                              <span className={C.sumMain}>
                                <span className={C.roleTitle}>{highlight(r.title, terms, C.mark)}</span>
                                <span className={C.facts}>
                                  <span className={C.fact}>
                                    <Icon name="pin" />
                                    {r.location}
                                  </span>
                                  {r.workplace && (
                                    <span className={C.fact} data-workplace={r.workplace}>
                                      <Icon name={r.workplace} />
                                      {WORKPLACE[r.workplace]}
                                    </span>
                                  )}
                                  {r.type && (
                                    <span className={C.fact}>
                                      <Icon name="clock" />
                                      {r.type}
                                    </span>
                                  )}
                                  {r.salary && (
                                    <span className={C.fact}>
                                      <Icon name="coin" />
                                      {r.salary}
                                    </span>
                                  )}
                                </span>
                              </span>
                              <span data-m="cap" className={C.plus} aria-hidden="true" />
                            </summary>
                            <div data-m="hatch" className={C.detail}>
                              {r.summary && <p className={C.summary}>{r.summary}</p>}
                              {r.responsibilities && r.responsibilities.length > 0 && (
                                <>
                                  <p className={C.sub}>What you’ll do</p>
                                  <ul className={C.duties}>
                                    {r.responsibilities.map((d, k) => (
                                      <li key={k}>{d}</li>
                                    ))}
                                  </ul>
                                </>
                              )}
                              {r.href ? (
                                <a data-m="main" className={C.apply} href={r.href}>
                                  {applyLabel}
                                  <span className={C.sr}>{': ' + r.title}</span>
                                  <Icon name="arrow" />
                                </a>
                              ) : (
                                <p className={C.soon}>Applications open soon.</p>
                              )}
                            </div>
                          </details>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
          {openHref && groups.length > 0 && (
            <p data-m="pill" className={C.open}>
              Don’t see your role?{' '}
              <a className={C.link} href={openHref}>
                Send an open application
              </a>
            </p>
          )}
        </>
      )}
      <p className={C.sr} role="status" aria-live="polite">
        {announce}
      </p>
    <style>{mech}</style></section>
  );
}
`;export{e as default};