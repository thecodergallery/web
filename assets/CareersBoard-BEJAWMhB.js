var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';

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
 * politely after you stop typing. Jade accent, zero dependencies
 * besides React.
 */
export interface CareersBoardProps {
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
  decoration?: 'default' | 'none';
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "relative box-border w-full max-w-full min-w-0 @container isolate [interpolate-size:allow-keywords] p-[clamp(20px,4.5vw,56px)] border border-[color:var(--crb-border)] rounded-[28px] bg-[color:var(--crb-bg)] text-[color:var(--crb-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--crb-accent:var(--cg-accent,var(--crb-accent-prop,#22b07d))] [--crb-focus:var(--cg-focus,var(--crb-strong))] [--crb-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--crb-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--crb-motion:1] motion-reduce:[--crb-motion:0] data-[theme=dark]:[--crb-bg:var(--cg-bg,#0f1412)] data-[theme=dark]:[--crb-fg:var(--cg-fg,#e9f3ee)] data-[theme=dark]:[--crb-card:var(--cg-card,#161d1a)] data-[theme=dark]:[--crb-card-fg:var(--cg-card-fg,var(--cg-fg,#e9f3ee))] data-[theme=dark]:[--crb-muted:var(--cg-muted,#9fb2a9)] data-[theme=dark]:[--crb-border:var(--cg-border,#26322d)] data-[theme=dark]:[--crb-control:#7a968a] data-[theme=dark]:[--crb-strong:var(--cg-accent-text,var(--crb-accent))] data-[theme=dark]:[--crb-fill:var(--crb-accent)] data-[theme=dark]:[--crb-on-fill:var(--cg-ink,#0f1412)] data-[theme=dark]:[--crb-mark:color-mix(in_oklab,var(--crb-accent)_35%,var(--crb-card))] data-[theme=dark]:[--crb-shadow:0_24px_50px_-28px_rgb(0_0_0/0.75)] data-[theme=dark]:[--crb-shadow-lift:0_20px_40px_-18px_rgb(0_0_0/0.55),0_0_0_1px_color-mix(in_oklab,var(--crb-accent)_30%,transparent)] data-[theme=light]:[--crb-bg:var(--cg-bg,#f5f8f6)] data-[theme=light]:[--crb-fg:var(--cg-fg,#12201a)] data-[theme=light]:[--crb-card:var(--cg-card,#ffffff)] data-[theme=light]:[--crb-card-fg:var(--cg-card-fg,var(--cg-fg,#12201a))] data-[theme=light]:[--crb-muted:var(--cg-muted,#4f625a)] data-[theme=light]:[--crb-border:var(--cg-border,#d8e3dd)] data-[theme=light]:[--crb-control:#7b9187] data-[theme=light]:[--crb-strong:var(--cg-accent-text,color-mix(in_oklab,var(--crb-accent)_55%,#2a0f26))] data-[theme=light]:[--crb-fill:var(--crb-strong)] data-[theme=light]:[--crb-on-fill:var(--cg-paper,#ffffff)] data-[theme=light]:[--crb-mark:color-mix(in_oklab,var(--crb-accent)_28%,var(--crb-card))] data-[theme=light]:[--crb-shadow:0_20px_44px_-26px_rgb(20_40_30/0.3)] data-[theme=light]:[--crb-shadow-lift:0_18px_36px_-16px_rgb(20_40_30/0.22),0_0_0_1px_color-mix(in_oklab,var(--crb-accent)_24%,transparent)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(60%_380px_at_0%_0%,color-mix(in_oklab,var(--crb-accent)_20%,transparent),transparent_72%),repeating-linear-gradient(115deg,color-mix(in_oklab,var(--crb-accent)_7%,transparent)_0_1px,transparent_1px_16px)] before:[-webkit-mask-image:linear-gradient(to_bottom,#000,transparent_420px)] before:[mask-image:linear-gradient(to_bottom,#000,transparent_420px)] data-[decoration=none]:before:hidden forced-colors:before:hidden",
  head: "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-10 gap-y-5 mb-8 @max-[560px]:grid-cols-[minmax(0,1fr)]",
  intro: "grid gap-3 min-w-0 max-w-[720px]",
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",
  eyebrow: "text-[color:var(--crb-strong)] [font:600_12px/1.3_var(--crb-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere]",
  note: "py-[3px] px-2.5 border border-[color:var(--crb-border)] rounded-full text-[color:var(--crb-muted)] text-[12px] leading-[1.4]",
  title: "m-0 [font-family:var(--crb-display)] text-[length:clamp(34px,6.4cqi,68px)] font-bold leading-none tracking-[-0.035em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[60ch] text-[color:var(--crb-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  total: "grid justify-items-end gap-0.5 m-0 text-right @max-[560px]:flex @max-[560px]:flex-wrap @max-[560px]:items-baseline @max-[560px]:gap-x-2.5 @max-[560px]:gap-y-1 @max-[560px]:text-left",
  totalNum: "text-[color:var(--crb-strong)] [font-family:var(--crb-display)] text-[length:clamp(48px,9cqi,88px)] font-bold leading-[0.95] tracking-[-0.04em] tabular-nums",
  totalText: "text-[color:var(--crb-muted)] text-[14px]",
  none: "grid justify-items-start gap-2.5 mt-4 p-[clamp(20px,4cqi,32px)] border border-dashed border-[color:var(--crb-control)] rounded-[20px]",
  noneTitle: "m-0 [font-family:var(--crb-display)] text-[20px] font-[650] leading-[1.3] [overflow-wrap:anywhere]",
  noneText: "m-0 text-[color:var(--crb-muted)] text-[15px] leading-[1.5]",
  noneActions: "flex flex-wrap items-center gap-x-5 gap-y-1",
  panel: "grid gap-[18px] p-[clamp(16px,2.6cqi,24px)] border border-[color:var(--crb-border)] rounded-[22px] bg-[color:var(--crb-card)] text-[color:var(--crb-card-fg)] [box-shadow:var(--crb-shadow)]",
  search: "grid gap-2",
  label: "text-[color:var(--crb-muted)] [font:600_12px/1.3_var(--crb-mono)] tracking-[0.12em] uppercase",
  field: "relative flex items-center [&>svg]:absolute [&>svg]:left-3.5 [&>svg]:text-[color:var(--crb-muted)] [&>svg]:pointer-events-none",
  input: "box-border w-full min-w-0 min-h-[50px] py-0 pr-4 pl-11 border border-[color:var(--crb-control)] rounded-[14px] bg-[color:var(--crb-bg)] text-[color:var(--crb-fg)] [font-family:inherit] text-[16px] placeholder:text-[color:var(--crb-muted)] placeholder:opacity-100 transition-[border-color,box-shadow] duration-200 motion-reduce:[transition:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] focus-visible:border-[color:var(--crb-accent)] focus-visible:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--crb-accent)_22%,transparent)]",
  group: "grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 @max-[560px]:grid-cols-[minmax(0,1fr)]",
  chips: "flex flex-wrap gap-2 min-w-0",
  chip: "inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-3.5 border border-[color:var(--crb-control)] rounded-xl bg-transparent text-[color:var(--crb-card-fg)] [font-family:inherit] text-[14px] font-semibold leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-200 motion-reduce:[transition:none] [&>svg]:flex-none [&>svg]:text-[color:var(--crb-strong)] hover:border-[color:var(--crb-strong)] aria-pressed:border-[color:var(--crb-fill)] aria-pressed:bg-[color:var(--crb-fill)] aria-pressed:text-[color:var(--crb-on-fill)] aria-pressed:[box-shadow:0_10px_22px_-12px_color-mix(in_oklab,var(--crb-accent)_70%,transparent)] aria-pressed:before:content-['✓'] aria-pressed:before:font-extrabold aria-pressed:[&>svg]:text-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  chipN: "py-px px-[7px] rounded-full bg-[color:color-mix(in_oklab,currentColor_14%,transparent)] [font:600_12px/1.4_var(--crb-mono)] tabular-nums",
  switch: "inline-flex items-center gap-3 justify-self-start min-h-11 text-[14px] font-semibold cursor-pointer",
  check: "peer sr-only",
  track: "relative flex-none box-border w-[46px] h-7 border-[1.5px] border-solid border-[color:var(--crb-control)] rounded-full bg-[color:var(--crb-bg)] transition-[background-color,border-color] duration-[250ms] motion-reduce:[transition:none] [&>span]:[transition:transform_calc(var(--crb-motion,1)*.25s)_cubic-bezier(0.3,1.4,0.5,1),background-color_calc(var(--crb-motion,1)*.25s)] peer-checked:border-[color:var(--crb-fill)] peer-checked:bg-[color:var(--crb-fill)] peer-checked:[&>span]:bg-[color:var(--crb-on-fill)] peer-checked:[&>span]:[transform:translateX(18px)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[color:var(--crb-focus)] forced-colors:[&>span]:[forced-color-adjust:none] forced-colors:[&>span]:bg-[CanvasText] forced-colors:peer-checked:[forced-color-adjust:none] forced-colors:peer-checked:border-[Highlight] forced-colors:peer-checked:bg-[Highlight] forced-colors:peer-checked:[&>span]:bg-[HighlightText]",
  thumb: "absolute top-[3.5px] left-[3.5px] size-[18px] rounded-full bg-[color:var(--crb-muted)]",
  status: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mt-[22px] mb-1.5",
  count: "m-0 text-[color:var(--crb-muted)] [font:500_13px/1.4_var(--crb-mono)]",
  clear: "min-h-11 py-0 px-1 border-0 bg-transparent text-[color:var(--crb-strong)] [font-family:inherit] text-[14px] font-[650] underline underline-offset-[3px] cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",
  groups: "",
  team: "grid grid-cols-[minmax(170px,250px)_minmax(0,1fr)] gap-x-10 gap-y-3.5 py-7 px-0 border-t border-[color:var(--crb-border)] @max-[720px]:grid-cols-[minmax(0,1fr)] @max-[720px]:py-[22px]",
  spine: "sticky top-4 grid self-start gap-1.5 min-w-0 @max-[720px]:static",
  teamName: "m-0 [font-family:var(--crb-display)] text-[26px] font-[650] leading-[1.15] tracking-[-0.02em] [overflow-wrap:anywhere]",
  teamN: "m-0 text-[color:var(--crb-strong)] [font:600_12.5px/1.4_var(--crb-mono)]",
  teamBlurb: "m-0 text-[color:var(--crb-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",
  roles: "grid gap-2.5 min-w-0 m-0 p-0 list-none",
  item: "min-w-0",
  role: "group/role border border-[color:var(--crb-border)] rounded-[18px] bg-[color:var(--crb-card)] text-[color:var(--crb-card-fg)] [box-shadow:var(--crb-shadow)] transition-[border-color,box-shadow,transform] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] hover:[box-shadow:var(--crb-shadow-lift)] hover:-translate-y-[2px] motion-reduce:hover:translate-y-0 open:border-[color:color-mix(in_oklab,var(--crb-accent)_55%,var(--crb-border))] open:[box-shadow:var(--crb-shadow-lift)] [&::details-content]:[block-size:0] [&::details-content]:[overflow-y:clip] [&::details-content]:[transition:block-size_calc(var(--crb-motion,1)*.35s)_cubic-bezier(0.2,0.8,0.2,1),content-visibility_calc(var(--crb-motion,1)*.35s)_allow-discrete] open:[&::details-content]:[block-size:auto]",
  sum: "group/sum grid grid-cols-[minmax(0,1fr)_44px] items-center gap-4 min-h-11 pt-[18px] pb-[18px] pr-[18px] pl-[22px] rounded-[17px] list-none cursor-pointer [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] @max-[560px]:pt-4 @max-[560px]:pb-4 @max-[560px]:pr-3.5 @max-[560px]:pl-4 @max-[560px]:gap-2.5",
  sumMain: "grid gap-2.5 min-w-0",
  roleTitle: "[font-family:var(--crb-display)] text-[19px] font-[640] leading-[1.3] tracking-[-0.01em] [overflow-wrap:anywhere]",
  facts: "flex flex-wrap gap-x-2 gap-y-1.5",
  fact: "inline-flex items-center gap-1.5 max-w-full py-1 px-2.5 rounded-full bg-[color:color-mix(in_oklab,var(--crb-card-fg)_6%,var(--crb-card))] text-[color:var(--crb-muted)] text-[13px] leading-[1.35] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:text-[color:var(--crb-strong)] data-[workplace=remote]:bg-[color:color-mix(in_oklab,var(--crb-accent)_18%,var(--crb-card))] data-[workplace=remote]:text-[color:var(--crb-card-fg)] forced-colors:border forced-colors:border-[CanvasText]",
  plus: "relative block box-border size-11 border border-[color:var(--crb-control)] rounded-full transition-[transform,background-color,color,border-color] duration-[350ms] ease-[cubic-bezier(0.3,1.4,0.5,1)] motion-reduce:[transition:none] before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:w-3.5 before:h-0.5 before:-mt-px before:-ml-[7px] before:rounded-[2px] before:bg-current after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:w-3.5 after:h-0.5 after:-mt-px after:-ml-[7px] after:rounded-[2px] after:bg-current after:[transform:rotate(90deg)] group-hover/sum:border-[color:var(--crb-strong)] group-open/role:border-[color:var(--crb-fill)] group-open/role:bg-[color:var(--crb-fill)] group-open/role:text-[color:var(--crb-on-fill)] group-open/role:[transform:rotate(135deg)] forced-colors:group-open/role:[forced-color-adjust:none] forced-colors:group-open/role:border-[Highlight] forced-colors:group-open/role:bg-[Highlight] forced-colors:group-open/role:text-[HighlightText]",
  detail: "grid justify-items-start gap-3 my-0 mx-[22px] pt-[18px] pb-[22px] px-0 border-t border-dashed border-[color:var(--crb-border)] @max-[560px]:mx-4",
  summary: "m-0 max-w-[65ch] text-[15px] leading-[1.6] [overflow-wrap:anywhere]",
  sub: "mt-1 mb-0 text-[color:var(--crb-muted)] [font:600_12px/1.3_var(--crb-mono)] tracking-[0.12em] uppercase",
  duties: "grid gap-1.5 m-0 pl-5 text-[14.5px] leading-[1.5] [overflow-wrap:anywhere] list-disc marker:text-[color:var(--crb-strong)]",
  apply: "inline-flex items-center gap-2.5 box-border max-w-full min-h-[46px] mt-1.5 py-2.5 px-5 rounded-xl bg-[color:var(--crb-fill)] text-[color:var(--crb-on-fill)] text-[15px] font-[650] leading-[1.25] no-underline [overflow-wrap:anywhere] transition-[transform,box-shadow] duration-200 motion-reduce:[transition:none] hover:-translate-y-px hover:[box-shadow:0_14px_28px_-14px_color-mix(in_oklab,var(--crb-accent)_60%,transparent)] motion-reduce:hover:translate-y-0 [&>svg]:flex-none [&>svg]:[transition:transform_calc(var(--crb-motion,1)*.25s)] hover:[&>svg]:[transform:translateX(3px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
  soon: "m-0 text-[color:var(--crb-muted)] text-[14px] italic",
  link: "text-[color:var(--crb-strong)] font-[650] underline underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",
  linkAction: "inline-flex items-center min-h-11 text-[color:var(--crb-strong)] font-[650] underline underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--crb-focus)]",
  mark: "m-0 py-0 px-px rounded-[4px] [background:linear-gradient(var(--crb-mark),var(--crb-mark))_no-repeat_0_0/100%_100%] text-inherit [-webkit-box-decoration-break:clone] [box-decoration-break:clone] transition-[background-size] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none] starting:[background-size:0%_100%] forced-colors:[forced-color-adjust:none] forced-colors:[background:Mark] forced-colors:text-[MarkText]",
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
  accent = '#22B07D',
  decoration = 'default',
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
  const clearAll = () =>
    change(() => {
      setQuery('');
      setTeamSel([]);
      setPlaceSel([]);
      setRemoteOnly(false);
    });
  const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const vars = { '--crb-accent-prop': accent, minHeight: height } as CSSProperties;
  const titleId = uid + '-t';
  const searchId = uid + '-q';
  const groups = teamList.map((t) => ({ team: t, list: matches.filter((r) => r.team === t.name) })).filter((g) => g.list.length > 0);

  return (
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
      <header className={C.head}>
        <div className={C.intro}>
          <div className={C.kicker}>
            {kicker && <span className={C.eyebrow}>{kicker}</span>}
            {shownNote && <span className={C.note}>{shownNote}</span>}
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
            <a className={C.apply} href={openHref}>
              Send an open application
              <Icon name="arrow" />
            </a>
          )}
        </div>
      ) : (
        <>
          <div className={C.panel}>
            <div className={C.search}>
              <label htmlFor={searchId} className={C.label}>
                Search roles
              </label>
              <div className={C.field}>
                <Icon name="search" />
                <input
                  id={searchId}
                  className={C.input}
                  type="search"
                  value={query}
                  placeholder="Try “design” or “engineer”"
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
                    <button key={t.name} type="button" className={C.chip} aria-pressed={teamSel.includes(t.name)} onClick={() => change(() => setTeamSel(toggleIn(teamSel, t.name)))}>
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
                    <button key={p} type="button" className={C.chip} aria-pressed={placeSel.includes(p)} onClick={() => change(() => setPlaceSel(toggleIn(placeSel, p)))}>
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
                <span className={C.track} aria-hidden="true">
                  <span className={C.thumb} />
                </span>
                Remote only
              </label>
            )}
          </div>

          <div className={C.status}>
            <p className={C.count}>{filtered ? 'Showing ' + matches.length + ' of ' + roles.length + (roles.length === 1 ? ' role' : ' roles') : 'Showing all ' + roles.length + (roles.length === 1 ? ' role' : ' roles')}</p>
            {filtered && (
              <button type="button" className={C.clear} onClick={clearAll}>
                Clear filters
              </button>
            )}
          </div>

          {groups.length === 0 ? (
            <div className={C.none}>
              <p className={C.noneTitle}>{terms.length ? 'No roles match “' + query.trim() + '”' + (teamSel.length || placeSel.length || remoteOnly ? ' with these filters.' : '.') : 'No roles match these filters.'}</p>
              <p className={C.noneText}>Try fewer words or clear the filters to see every role.</p>
              <div className={C.noneActions}>
                <button type="button" className={C.clear} onClick={clearAll}>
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
            <div className={C.groups}>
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
                              <span className={C.plus} aria-hidden="true" />
                            </summary>
                            <div className={C.detail}>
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
                                <a className={C.apply} href={r.href}>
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
            <p className={C.open}>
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
    </section>
  );
}
`;export{e as default};