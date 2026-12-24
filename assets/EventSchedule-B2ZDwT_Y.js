var e=`import { useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='event-schedule'] {
  --m-a: var(--evs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='event-schedule'][data-theme='light'] {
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
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
[data-mech='event-schedule'] [data-m~='key'][aria-selected='true'] * {
  border-color: transparent;
  background: transparent;
  color: inherit;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface ScheduleTrack {
  id: string;
  name: string;
}

export interface ScheduleSpeaker {
  name: string;
  /** Job title or company, shown after the name. */
  role?: string;
}

export interface ScheduleSession {
  id: string;
  title: string;
  /** ISO date-time with an offset, e.g. '2027-06-08T09:30:00Z'. */
  start: string;
  /** ISO date-time. Without it the session has no length and never clashes. */
  end?: string;
  /** Id of one of the tracks. */
  track?: string;
  room?: string;
  speakers?: ScheduleSpeaker[];
  description?: string;
  /** 'break' rows (coffee, lunch) can't be starred and hide while a filter is on. */
  kind?: 'session' | 'break';
}

export interface ScheduleDay {
  /** 'YYYY-MM-DD' in the schedule's time zone. */
  date: string;
  /** Short name under the date, e.g. 'Workshops'. */
  label?: string;
}

/**
 * EventSchedule — a conference agenda section: a flat timeline to jump to a
 * time, day tabs, track filters, time slots with parallel sessions, and a
 * star on every session that adds it to "My schedule". Starred sessions
 * that overlap say so. Times come from props and are printed with a fixed
 * time zone and locale; the "now" line only appears when you pass \`now\`
 * (the sample data uses a fixed sample time).
 * Black and white with one accent, zero dependencies besides React.
 */
export interface EventScheduleProps {
  title?: string;
  /** Small label above the title. Defaults to the sample event's name, or 'Schedule'. Empty hides it. */
  eyebrow?: string;
  description?: string;
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample sessions. */
  note?: string;
  sessions?: ScheduleSession[];
  /** Track names and order. Tracks used by sessions but not listed here are added by id. */
  tracks?: ScheduleTrack[];
  /** Days to show as tabs, in order. Defaults to the days that have sessions. */
  days?: ScheduleDay[];
  /** Time zone used to print times and split sessions into days. */
  timeZone?: string;
  /** Fixed locale for dates and times, so server and client print the same text. */
  locale?: string;
  /** ISO date-time treated as "now": draws the now line and marks sessions on now. Never read from the clock. */
  now?: string;
  /** Starred session ids (controlled). */
  starred?: string[];
  /** Starred session ids at first render (uncontrolled). */
  defaultStarred?: string[];
  /** Called with the new list of starred ids and the change. */
  onStarChange?: (starred: string[], change: { id: string; starred: boolean }) => void;
  /** 'YYYY-MM-DD' of the tab to open first. Defaults to the day of \`now\`, else the first day. */
  defaultDay?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated No longer has any effect. */
  decoration?: 'default' | 'none';
  /** @deprecated The animated timeline was replaced by a flat one; these no longer have any effect. */
  mode?: 'wave' | 'pulse';
  /** @deprecated No longer has any effect. */
  secondary?: string;
  /** @deprecated No longer has any effect. */
  strands?: number;
  /** @deprecated No longer has any effect. */
  speed?: number;
  /** @deprecated No longer has any effect. */
  intensity?: number;
  /** @deprecated No longer has any effect. */
  response?: number;
  /** @deprecated No longer has any effect. */
  glow?: number;
  /** @deprecated No longer has any effect. */
  grain?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/evs relative box-border w-full max-w-full min-w-0 @container isolate [interpolate-size:allow-keywords] [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] bg-[color:var(--evs-bg)] text-[color:var(--evs-fg)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--evs-accent:var(--cg-accent,var(--evs-accent-prop,#ff5a1f))] [--evs-strong:var(--cg-accent-text,color-mix(in_oklab,var(--evs-accent)_78%,var(--evs-fg)))] [--evs-focus:var(--cg-focus,var(--evs-fg))] [--evs-on-accent:var(--cg-paper,#f4f4f5)] [--evs-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--evs-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--evs-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--evs-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--evs-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--evs-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--evs-control:#5e5e5e] data-[theme=dark]:[--evs-hover:rgb(255_255_255/0.04)] data-[theme=dark]:[--evs-warn:#d4a72c] data-[theme=light]:[--evs-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--evs-fg:var(--cg-fg,#101011)] data-[theme=light]:[--evs-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--evs-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--evs-control:#8f8f8f] data-[theme=light]:[--evs-hover:rgb(0_0_0/0.03)] data-[theme=light]:[--evs-warn:#946800] [&_*]:box-border",
  head: "grid gap-3.5 max-w-[760px] mb-8",
  kicker: "flex flex-wrap items-center gap-x-3.5 gap-y-2",
  eyebrow: "inline-flex items-center gap-2.5 text-[color:var(--evs-muted)] text-[14px] font-medium leading-[1.3] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[color:var(--evs-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  note: "py-[3px] px-2.5 border border-[color:var(--evs-border)] rounded-[10px] text-[color:var(--evs-muted)] text-[13px] leading-[1.4]",
  title: "m-0 [font-family:var(--evs-display)] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold leading-[1.04] tracking-[-0.035em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[60ch] text-[color:var(--evs-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  signal: "mb-1 overflow-x-auto [scrollbar-width:thin] [&[hidden]]:hidden",
  stops: "flex border-b border-[color:var(--evs-border)]",
  stop: "group/stop grid flex-[1_1_0] justify-items-center content-end gap-2 min-w-0 min-h-[72px] pt-0 px-0.5 pb-2.5 border-0 rounded-t-[6px] bg-transparent text-[color:var(--evs-muted)] [font-family:inherit] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[color,background-color] duration-150 motion-reduce:transition-none hover:bg-[color:var(--evs-hover)] hover:text-[color:var(--evs-fg)] data-[on]:bg-[color:var(--evs-hover)] data-[on]:text-[color:var(--evs-fg)] data-[current]:text-[color:var(--evs-fg)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  tick: "w-0.5 h-[calc(8px+var(--evs-n,1)*6px)] rounded-[1px] bg-[color:var(--evs-control)] group-data-[on]/stop:bg-[color:var(--evs-fg)] group-data-[current]/stop:w-1 group-data-[current]/stop:bg-[color:var(--evs-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  stopTime: "[font:500_13px/1_var(--evs-mono)] tabular-nums whitespace-nowrap @max-[560px]:group-[:nth-child(even):not([data-current]):not([data-on])]/stop:invisible",
  readout: "min-h-[1.6em] mt-3 mb-7 mx-0 text-[color:var(--evs-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere] [&_strong]:mr-2 [&_strong]:text-[color:var(--evs-fg)] [&_strong]:font-semibold",
  days: "flex gap-2 -mx-0.5 mt-0 mb-[18px] pt-0.5 px-0.5 pb-2 overflow-x-auto [contain:inline-size] [scrollbar-width:thin]",
  day: "group/day flex-none min-w-24 min-h-11 p-0 border-0 rounded-[10px] bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  ticket: "grid justify-items-start gap-px h-full pt-3 pb-3 pl-3.5 pr-[18px] border border-[color:var(--evs-border)] rounded-[10px] text-left transition-[background-color,border-color,color] duration-150 motion-reduce:transition-none group-hover/day:border-[color:var(--evs-control)] group-aria-selected/day:border-[color:var(--evs-fg)] group-aria-selected/day:bg-[color:var(--evs-fg)] group-aria-selected/day:text-[color:var(--evs-bg)] forced-colors:group-aria-selected/day:[forced-color-adjust:none] forced-colors:group-aria-selected/day:bg-[Highlight] forced-colors:group-aria-selected/day:text-[HighlightText] forced-colors:group-aria-selected/day:border-[Highlight]",
  wd: "text-[13px] font-medium leading-[1.3]",
  dn: "[font-family:var(--evs-display)] text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums",
  mo: "text-[13px] font-medium",
  dl: "mt-1 text-[color:var(--evs-muted)] text-[13px] group-aria-selected/day:text-inherit",
  dstar: "text-[color:var(--evs-strong)] [font:500_13px/1.3_var(--evs-mono)] group-aria-selected/day:text-inherit",
  tools: "flex flex-wrap items-center justify-between gap-x-4 gap-y-3 mb-6 pb-5 border-b border-[color:var(--evs-border)]",
  chips: "flex flex-wrap gap-2 min-w-0",
  chip: "group/chip inline-flex items-center gap-2 max-w-full min-h-10 py-0 px-3.5 border border-[color:var(--evs-control)] rounded-[10px] bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[14px] font-medium leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-150 motion-reduce:transition-none hover:border-[color:var(--evs-fg)] aria-pressed:border-[color:var(--evs-fg)] aria-pressed:bg-[color:var(--evs-fg)] aria-pressed:text-[color:var(--evs-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  mine: "group/mine inline-flex items-center gap-2 max-w-full min-h-10 py-0 px-3.5 border border-[color:var(--evs-control)] rounded-[10px] bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[14px] font-medium leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-150 motion-reduce:transition-none hover:border-[color:var(--evs-fg)] aria-pressed:border-[color:var(--evs-fg)] aria-pressed:bg-[color:var(--evs-fg)] aria-pressed:text-[color:var(--evs-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] @max-[560px]:w-full @max-[560px]:justify-center forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  glyph: "flex-none text-current",
  mineStar: "flex-none size-4 [&_path]:fill-transparent [&_path]:stroke-current [&_path]:[stroke-width:1.8] group-aria-pressed/mine:[&_path]:fill-current",
  saveStar: "size-5 [&_path]:fill-transparent [&_path]:stroke-current [&_path]:[stroke-width:1.8] [&_path]:transition-[fill] [&_path]:duration-150 group-aria-pressed/save:text-[color:var(--evs-accent)] group-aria-pressed/save:[&_path]:fill-current",
  count: "inline-grid place-items-center min-w-[22px] h-[22px] py-0 px-1.5 rounded-[10px] bg-[color:color-mix(in_oklab,currentColor_14%,transparent)] [font:600_13px/1_var(--evs-mono)] tabular-nums",
  panel: "min-w-0 rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  dayhead: "flex flex-wrap items-baseline gap-x-3.5 gap-y-1 mt-0 mb-1.5 [font-family:var(--evs-display)] text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] [&_span]:text-[color:var(--evs-muted)] [&_span]:[font:500_13px/1.4_var(--evs-mono)] [&_span]:tracking-normal",
  slots: "m-0 p-0 list-none",
  slotWrap: "group/slot rounded-[10px] scroll-m-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  slot: "grid grid-cols-[88px_minmax(0,1fr)] gap-5 py-[18px] px-0 border-t border-[color:var(--evs-border)] group-first/slot:border-t-0 @max-[560px]:grid-cols-[minmax(0,1fr)] @max-[560px]:gap-3",
  at: "grid content-start gap-1 m-0 pt-0.5 [&_time]:[font-family:var(--evs-display)] [&_time]:text-[22px] [&_time]:font-semibold [&_time]:leading-none [&_time]:tracking-[-0.02em] [&_time]:tabular-nums [&_span]:text-[color:var(--evs-muted)] [&_span]:[font:500_13px/1.3_var(--evs-mono)] @max-[560px]:flex @max-[560px]:flex-wrap @max-[560px]:items-baseline @max-[560px]:gap-x-2.5 @max-[560px]:gap-y-1 @max-[560px]:pt-0 @max-[560px]:[&_time]:text-[20px]",
  list: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3 min-w-0 m-0 p-0 list-none",
  session: "only:col-span-full only:max-w-[640px] group/s relative grid grid-cols-[minmax(0,1fr)_76px] min-w-0 overflow-clip border border-[color:var(--evs-border)] rounded-[10px] bg-[color:var(--evs-bg)] transition-[border-color] duration-200 motion-reduce:transition-none data-[starred]:border-[color:var(--evs-control)] data-[starred]:[box-shadow:inset_2px_0_0_var(--evs-accent)] data-[live]:border-[color:var(--evs-fg)] @max-[560px]:grid-cols-[minmax(0,1fr)_70px] forced-colors:data-[starred]:outline-2 forced-colors:data-[starred]:outline-[Highlight] forced-colors:data-[starred]:-outline-offset-2",
  body: "grid content-start gap-2 min-w-0 pt-4 pr-4 pb-3.5 pl-[18px] @max-[560px]:pt-3.5 @max-[560px]:pr-3 @max-[560px]:pb-3 @max-[560px]:pl-3.5",
  meta: "flex flex-wrap items-center gap-x-3 gap-y-1.5 m-0 text-[color:var(--evs-muted)] [font:500_13px/1.4_var(--evs-mono)]",
  track: "inline-flex items-center gap-1.5 text-[color:var(--evs-fg)] [font:600_13px/1.3_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [overflow-wrap:anywhere]",
  when: "",
  room: "[overflow-wrap:anywhere]",
  live: "inline-flex items-center gap-1.5 py-0.5 px-2 rounded-full bg-[color:var(--evs-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--evs-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [font:600_13px/1.4_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] before:content-[''] before:size-1.5 before:rounded-full before:bg-current forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
  ended: "inline-flex items-center gap-1.5 py-0.5 px-2 rounded-[10px] border border-[color:var(--evs-border)] [font:600_13px/1.4_var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)]",
  name: "m-0 [font-family:var(--evs-display)] text-[17px] font-semibold leading-[1.3] tracking-[-0.01em] [overflow-wrap:anywhere] [text-wrap:pretty] group-data-[past]/s:text-[color:var(--evs-muted)]",
  expand: "justify-self-start min-h-8 py-1 px-0 border-0 rounded bg-transparent text-[color:var(--evs-muted)] [font-family:inherit] text-[14px] leading-[1.4] text-left [overflow-wrap:anywhere] cursor-pointer hover:text-[color:var(--evs-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  more: "grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none aria-[hidden=false]:grid-rows-[1fr] [&>div]:grid [&>div]:gap-2.5 [&>div]:min-h-0 [&>div]:overflow-hidden",
  people: "flex flex-wrap gap-x-4 gap-y-2 mt-0.5 mb-0 p-0 list-none [&>li]:inline-flex [&>li]:items-center [&>li]:gap-[9px] [&>li]:min-w-0 [&>li]:text-[13.5px] [&>li]:leading-[1.3] [&>li]:[overflow-wrap:anywhere] [&>li>span:last-child]:grid [&>li>span:last-child]:min-w-0",
  avatar: "grid flex-none place-items-center size-7 border border-[color:var(--evs-border)] rounded-full bg-[color:var(--evs-hover)] [font:600_13px/1_var(--evs-mono)] ",
  role: "text-[color:var(--evs-muted)] text-[13px]",
  desc: "m-0 text-[color:var(--evs-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",
  clash: "flex items-start gap-2 mt-0.5 mb-0 py-2 px-2.5 border border-[color:var(--evs-border)] rounded-[10px] text-[13px] leading-[1.4] [overflow-wrap:anywhere] [&_svg]:flex-none [&_svg]:mt-px [&_svg]:text-[color:var(--evs-warn)]",
  stub: "grid grid-rows-[auto_1fr] justify-items-center items-end gap-2 pt-3.5 px-2 pb-3 border-l border-[color:var(--evs-border)]",
  dur: "self-start text-[color:var(--evs-muted)] [font:500_13px/1.3_var(--evs-mono)] text-center",
  save: "group/save grid justify-items-center content-center gap-[3px] w-[58px] min-h-[60px] pt-2 pb-1.5 px-0 border border-[color:var(--evs-control)] rounded-[10px] bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[13px] font-medium cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-150 motion-reduce:transition-none hover:border-[color:var(--evs-fg)] aria-pressed:border-[color:var(--evs-fg)] aria-pressed:bg-[color:var(--evs-fg)] aria-pressed:text-[color:var(--evs-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  hole: "hidden",
  chad: "hidden",
  saveText: "leading-[1.2]",
  break: "flex col-span-full items-center gap-3.5 min-h-11 text-[color:var(--evs-muted)]",
  breakRule: "flex-[1_1_12px] min-w-3 border-t border-[color:var(--evs-border)]",
  breakText: "flex flex-wrap justify-center gap-x-2.5 gap-y-0.5 min-w-0 text-center [overflow-wrap:anywhere] [&_strong]:text-[color:var(--evs-fg)] [&_strong]:text-[14px] [&_strong]:font-semibold [&>span]:[font:500_13px/1.5_var(--evs-mono)]",
  now: "flex items-center gap-2.5 m-0 py-2 px-0",
  nowTag: "inline-flex flex-none gap-1.5 py-[3px] px-2.5 rounded-[10px] bg-[color:var(--evs-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--evs-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] [font:600_13px/1.3_var(--evs-mono)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
  nowLine: "flex-1 h-px bg-[color:var(--evs-accent)] forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  empty: "m-0 text-[color:var(--evs-muted)] text-[15px] leading-[1.55]",
  none: "grid justify-items-start gap-3.5 mt-3.5 p-6 border border-[color:var(--evs-border)] rounded-[10px] [&_p]:m-0 [&_p]:text-[color:var(--evs-muted)] [&_p]:text-[15px] [&_p]:leading-[1.55]",
  tz: "mt-5 mb-0 text-[color:var(--evs-muted)] text-[13px] leading-[1.4]",
  sr: "sr-only",
};

const TONES = 6;
const MIN = 60_000;

const parseTime = (s: string | undefined) => {
  const t = s ? Date.parse(s) : NaN;
  return Number.isFinite(t) ? t : null;
};
function parseDay(s: string | undefined): number | null {
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isFinite(t) ? t : null;
}
function zone(tz: string) {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return tz;
  } catch {
    return 'UTC';
  }
}
function lang(l: string) {
  try {
    new Intl.DateTimeFormat(l);
    return l;
  } catch {
    return 'en-GB';
  }
}
const duration = (mins: number) =>
  mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : '');

/** A small shape per track, so tracks never rely on colour alone. */
function Glyph({ tone }: { tone: number }) {
  const p = { viewBox: '0 0 12 12', width: 12, height: 12, 'aria-hidden': true, className: C.glyph } as const;
  switch (tone % TONES) {
    case 0:
      return (
        <svg {...p}>
          <circle cx="6" cy="6" r="4.5" fill="currentColor" />
        </svg>
      );
    case 1:
      return (
        <svg {...p}>
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" />
        </svg>
      );
    case 2:
      return (
        <svg {...p}>
          <path d="M6 1 11 6 6 11 1 6z" fill="currentColor" />
        </svg>
      );
    case 3:
      return (
        <svg {...p}>
          <path d="M6 1.5 11 10.5H1z" fill="currentColor" />
        </svg>
      );
    case 4:
      return (
        <svg {...p}>
          <circle cx="6" cy="6" r="3.8" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z" fill="currentColor" />
        </svg>
      );
  }
}

function Star({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={c}>
      <path d="m12 3.2 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Sample data: an invented event, invented people, not a real programme ---------- */
const SAMPLE_TRACKS: ScheduleTrack[] = [
  { id: 'main', name: 'Main stage' },
  { id: 'build', name: 'Build' },
  { id: 'design', name: 'Design' },
  { id: 'lab', name: 'Hands-on lab' },
];
const SAMPLE_DAYS: ScheduleDay[] = [
  { date: '2027-06-08', label: 'Talks' },
  { date: '2027-06-09', label: 'Talks' },
  { date: '2027-06-10', label: 'Workshops' },
];
const at = (d: string, h: string) => d + 'T' + h + ':00Z';
const D1 = '2027-06-08';
const D2 = '2027-06-09';
const D3 = '2027-06-10';
const SAMPLE_SESSIONS: ScheduleSession[] = [
  {
    id: 'd1-doors',
    title: 'Doors open and coffee',
    start: at(D1, '08:30'),
    end: at(D1, '09:15'),
    room: 'Foyer',
    kind: 'break',
  },
  {
    id: 'd1-key',
    title: 'Opening keynote: the next ten years of the web platform',
    start: at(D1, '09:15'),
    end: at(D1, '10:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }],
    description: 'Where browsers, tooling and teams are heading, and what to learn first.',
  },
  {
    id: 'd1-rsc',
    title: 'Server components without the mystery',
    start: at(D1, '10:15'),
    end: at(D1, '11:00'),
    track: 'build',
    room: 'Room 2',
    speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }],
  },
  {
    id: 'd1-type',
    title: 'Type that holds a page together',
    start: at(D1, '10:15'),
    end: at(D1, '11:00'),
    track: 'design',
    room: 'Room 3',
    speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }],
  },
  {
    id: 'd1-lab-a11y',
    title: 'Lab: test a form with a screen reader',
    start: at(D1, '10:15'),
    end: at(D1, '11:45'),
    track: 'lab',
    room: 'Lab',
    speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }],
  },
  {
    id: 'd1-perf',
    title: 'Fast by default: budgets that teams keep',
    start: at(D1, '11:15'),
    end: at(D1, '12:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Priya Raman', role: 'Sample speaker' }],
  },
  {
    id: 'd1-motion',
    title: 'Motion with manners',
    start: at(D1, '11:15'),
    end: at(D1, '12:00'),
    track: 'design',
    room: 'Room 3',
    speakers: [{ name: 'Leo Martins', role: 'Sample speaker' }],
    description: 'Animation that helps, and how to switch it off for people who need it off.',
  },
  { id: 'd1-lunch', title: 'Lunch', start: at(D1, '12:00'), end: at(D1, '13:00'), room: 'Terrace', kind: 'break' },
  {
    id: 'd1-edge',
    title: 'Edge functions in practice',
    start: at(D1, '13:00'),
    end: at(D1, '13:45'),
    track: 'build',
    room: 'Room 2',
    speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }],
  },
  {
    id: 'd1-panel',
    title: 'Panel: shipping design systems in small teams',
    start: at(D1, '13:00'),
    end: at(D1, '14:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [
      { name: 'Ines Duarte', role: 'Sample speaker' },
      { name: 'Tomás Rey', role: 'Sample speaker' },
      { name: 'Mira Kovač', role: 'Sample speaker' },
    ],
  },
  {
    id: 'd1-close',
    title: 'Lightning talks',
    start: at(D1, '14:15'),
    end: at(D1, '15:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Open call', role: 'Five-minute talks' }],
  },
  {
    id: 'd2-key',
    title: 'Morning keynote: building for slow networks',
    start: at(D2, '09:15'),
    end: at(D2, '10:00'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Yusuf Demir', role: 'Sample speaker' }],
  },
  {
    id: 'd2-css',
    title: 'Modern CSS: container queries in real layouts',
    start: at(D2, '10:15'),
    end: at(D2, '11:00'),
    track: 'build',
    room: 'Room 2',
    speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }],
  },
  {
    id: 'd2-research',
    title: 'Research on a shoestring',
    start: at(D2, '10:15'),
    end: at(D2, '11:00'),
    track: 'design',
    room: 'Room 3',
    speakers: [{ name: 'Jonas Feld', role: 'Sample speaker' }],
  },
  { id: 'd2-break', title: 'Coffee break', start: at(D2, '11:00'), end: at(D2, '11:30'), room: 'Foyer', kind: 'break' },
  {
    id: 'd2-ai',
    title: 'Pairing with AI without losing the plot',
    start: at(D2, '11:30'),
    end: at(D2, '12:15'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }],
  },
  {
    id: 'd2-lab',
    title: 'Lab: build an accessible date picker',
    start: at(D2, '11:30'),
    end: at(D2, '13:00'),
    track: 'lab',
    room: 'Lab',
    speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }],
  },
  {
    id: 'd2-close',
    title: 'Closing talk and thanks',
    start: at(D2, '15:00'),
    end: at(D2, '15:45'),
    track: 'main',
    room: 'Hall A',
    speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }],
  },
  {
    id: 'd3-ws1',
    title: 'Workshop: design tokens from scratch',
    start: at(D3, '09:30'),
    end: at(D3, '12:30'),
    track: 'lab',
    room: 'Studio 1',
    speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }],
  },
  {
    id: 'd3-ws2',
    title: 'Workshop: testing React apps the useful way',
    start: at(D3, '09:30'),
    end: at(D3, '12:30'),
    track: 'lab',
    room: 'Studio 2',
    speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }],
  },
];

const NO_TRACKS: ScheduleTrack[] = [];

interface Item {
  s: ScheduleSession;
  t0: number;
  t1: number | null;
  day: string;
  tone: number;
  track: string;
  isBreak: boolean;
}

export default function EventSchedule({
  title = 'Programme',
  eyebrow,
  description,
  note,
  sessions = SAMPLE_SESSIONS,
  tracks,
  days,
  timeZone = 'UTC',
  locale = 'en-GB',
  now,
  starred,
  defaultStarred,
  onStarChange,
  defaultDay,
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: EventScheduleProps) {
  const uid = useId();
  const sample = sessions === SAMPLE_SESSIONS;
  const shownNote = note ?? (sample ? 'Sample data' : '');
  const kicker = eyebrow ?? (sample ? 'Northlight Dev Summit' : 'Schedule');
  const desc = description ?? (sample ? 'Explore the lineup. Star talks to build your day.' : '');
  const trackDefs = tracks ?? (sample ? SAMPLE_TRACKS : NO_TRACKS);
  const dayDefs = days ?? (sample ? SAMPLE_DAYS : undefined);

  const fmt = useMemo(() => {
    const tz = zone(timeZone);
    const loc = lang(locale);
    const time = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit' });
    const keyParts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const wd = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'short' });
    const dn = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', day: 'numeric' });
    const mo = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', month: 'short' });
    const long = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
    const one = (f: Intl.DateTimeFormat, key: string) => {
      const t = parseDay(key);
      return t === null ? key : f.format(t);
    };
    return {
      time: (t: number) => time.format(t),
      key: (t: number) => {
        const parts = keyParts.formatToParts(t);
        const get = (type: string) => parts.find((x) => x.type === type)?.value ?? '';
        return get('year') + '-' + get('month') + '-' + get('day');
      },
      weekday: (key: string) => one(wd, key),
      dayNum: (key: string) => one(dn, key),
      month: (key: string) => one(mo, key),
      long: (key: string) => one(long, key),
    };
  }, [locale, timeZone]);

  // Tracks: listed ones first, then any id a session uses that isn't listed.
  const trackList = useMemo(() => {
    const list: ScheduleTrack[] = trackDefs.filter((t, i, a) => a.findIndex((x) => x.id === t.id) === i);
    for (const s of sessions)
      if (s.track && !list.some((t) => t.id === s.track)) list.push({ id: s.track, name: s.track });
    return list;
  }, [trackDefs, sessions]);

  const items = useMemo(() => {
    const out: Item[] = [];
    sessions.forEach((s) => {
      const t0 = parseTime(s.start);
      if (t0 === null) return;
      const e = parseTime(s.end);
      const ti = s.track ? trackList.findIndex((t) => t.id === s.track) : -1;
      out.push({
        s,
        t0,
        t1: e !== null && e > t0 ? e : null,
        day: fmt.key(t0),
        tone: Math.max(0, ti) % TONES,
        track: ti >= 0 ? (trackList[ti]?.name ?? '') : '',
        isBreak: s.kind === 'break',
      });
    });
    return out.sort((a, b) => a.t0 - b.t0 || (a.isBreak ? 1 : 0) - (b.isBreak ? 1 : 0));
  }, [sessions, trackList, fmt]);

  const dayList = useMemo<ScheduleDay[]>(() => {
    if (dayDefs)
      return dayDefs.filter((d, i, a) => parseDay(d.date) !== null && a.findIndex((x) => x.date === d.date) === i);
    return [...new Set(items.map((i) => i.day))].sort().map((date) => ({ date }));
  }, [dayDefs, items]);

  const displayNow = now ?? (sample ? at(D1, '09:35') : undefined);
  const nowT = parseTime(displayNow);
  const nowDay = nowT === null ? null : fmt.key(nowT);
  const firstDay =
    dayList.find((d) => d.date === defaultDay)?.date ??
    dayList.find((d) => d.date === nowDay)?.date ??
    dayList[0]?.date ??
    '';
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked !== null && dayList.some((d) => d.date === picked) ? picked : firstDay;
  const activeIndex = Math.max(
    0,
    dayList.findIndex((d) => d.date === active),
  );

  const [inner, setInner] = useState<string[]>(() => defaultStarred ?? []);
  const starList = starred ?? inner;
  const starSet = useMemo(() => new Set(starList), [starList]);
  const [filter, setFilter] = useState<string[]>([]);
  const [mine, setMine] = useState(false);
  const [msg, setMsg] = useState('');
  const flip = useRef(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const say = (text: string) => {
    flip.current = !flip.current;
    setMsg(text + (flip.current ? '\\u00a0' : ''));
  };

  const starrable = (i: Item) => !i.isBreak;
  const myCount = items.filter((i) => starrable(i) && starSet.has(i.s.id)).length;

  const toggle = (i: Item, from?: HTMLElement) => {
    const on = !starSet.has(i.s.id);
    if (mine && !on && from) {
      // This row leaves the list: carry on with the row after it, or with the My schedule button.
      const all = Array.from(from.closest('section')?.querySelectorAll<HTMLElement>('[data-evs-save]') ?? []);
      const next = all[all.indexOf(from) + 1] ?? all[all.indexOf(from) - 1] ?? from.closest('section')?.querySelector<HTMLElement>('[data-evs-mine]');
      next?.focus({ preventScroll: true });
    }
    const next = on ? [...starList.filter((x) => x !== i.s.id), i.s.id] : starList.filter((x) => x !== i.s.id);
    if (starred === undefined) setInner(next);
    onStarChange?.(next, { id: i.s.id, starred: on });
    const count = items.filter((x) => starrable(x) && next.includes(x.s.id)).length;
    say(
      (on ? 'Added ' : 'Removed ') +
        i.s.title +
        (on ? ' to' : ' from') +
        ' My schedule. ' +
        count +
        (count === 1 ? ' session' : ' sessions') +
        ' starred.',
    );
  };

  const visible = (i: Item) => {
    if (i.isBreak) return !mine && filter.length === 0;
    if (mine && !starSet.has(i.s.id)) return false;
    if (filter.length && !filter.includes(i.s.track ?? '')) return false;
    return true;
  };

  // Starred sessions that overlap another starred session.
  const clashes = useMemo(() => {
    const m = new Map<string, string[]>();
    const mineItems = items.filter((i) => !i.isBreak && i.t1 !== null && starSet.has(i.s.id));
    for (const a of mineItems)
      for (const b of mineItems) {
        if (a === b || a.t1 === null || b.t1 === null) continue;
        if (a.t0 < b.t1 && b.t0 < a.t1) m.set(a.s.id, [...(m.get(a.s.id) ?? []), b.s.title]);
      }
    return m;
  }, [items, starSet]);

  const dayItems = items.filter((i) => i.day === active);
  const shown = dayItems.filter(visible);
  const slots: { t0: number; list: Item[] }[] = [];
  for (const i of shown) {
    const last = slots[slots.length - 1];
    if (last && last.t0 === i.t0) last.list.push(i);
    else slots.push({ t0: i.t0, list: [i] });
  }
  const nowAt = nowT !== null && nowDay === active && slots.length > 0 ? slots.findIndex((s) => s.t0 > nowT) : -2;
  const nowIndex = nowAt === -1 ? slots.length : nowAt;

  const setFilterTo = (next: string[], m = mine) => {
    setFilter(next);
    const n = dayItems.filter((i) => {
      if (i.isBreak) return false;
      if (m && !starSet.has(i.s.id)) return false;
      return !next.length || next.includes(i.s.track ?? '');
    }).length;
    say(n + (n === 1 ? ' session' : ' sessions') + ' shown on ' + fmt.long(active) + '.');
  };
  const pickDay = (i: number, focus: boolean) => {
    const d = dayList[i];
    if (!d) return;
    setPicked(d.date);
    if (focus) tabRefs.current[i]?.focus();
  };
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = dayList.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % n;
    else if (e.key === 'ArrowLeft') next = (activeIndex - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0 || !n) return;
    e.preventDefault();
    pickDay(next, true);
  };

  const [expanded, setExpanded] = useState<string[]>([]);
  const [inspect, setInspect] = useState<number | null>(null);
  const current = slots.findIndex((slot) =>
    slot.list.some((item) => nowT !== null && item.t0 <= nowT && item.t1 !== null && item.t1 > nowT),
  );
  const highlight = inspect === null ? current : slots.findIndex((slot) => slot.t0 === inspect);
  const summary = slots[highlight];
  const size = slots.length;
  const jump = (index: number) => {
    const el = document.getElementById(uid + '-slot-' + index);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
  };

  const vars = { '--evs-accent-prop': accent, minHeight: height } as CSSProperties;
  const titleId = uid + '-t';
  const usedTracks = trackList.filter((t) => items.some((i) => i.s.track === t.id));
  const realCount = dayItems.filter((i) => !i.isBreak).length;

  const sessionRow = (i: Item) => {
    const on = starSet.has(i.s.id);
    const live = nowT !== null && i.t0 <= nowT && (i.t1 === null ? false : nowT < i.t1);
    const past = nowT !== null && i.t1 !== null && i.t1 <= nowT;
    const mins = i.t1 === null ? null : Math.round((i.t1 - i.t0) / MIN);
    const when = fmt.time(i.t0) + (i.t1 !== null ? '–' + fmt.time(i.t1) : '');
    const hId = uid + '-s-' + i.s.id;
    if (i.isBreak)
      return (
        <li key={i.s.id} className={C.break}>
          <span className={C.breakRule} aria-hidden="true" />
          <span className={C.breakText}>
            <strong>{i.s.title}</strong>
            <span>
              <time dateTime={i.s.start}>{when}</time>
              {i.s.room ? ' · ' + i.s.room : ''}
            </span>
          </span>
          <span className={C.breakRule} aria-hidden="true" />
        </li>
      );
    const clash = clashes.get(i.s.id);
    return (
      <li data-m="slab"
        key={i.s.id}
        className={C.session}
        data-tone={i.tone}
        data-starred={on || undefined}
        data-live={live || undefined}
        data-past={past || undefined}
      >
        <div className={C.body}>
          <p className={C.meta}>
            {i.track && (
              <span className={C.track}>
                <Glyph tone={i.tone} />
                {i.track}
              </span>
            )}
            <time className={C.when} dateTime={i.s.start}>
              {when}
            </time>
            {i.s.room && <span className={C.room}>{i.s.room}</span>}
            {live && <span className={C.live}>On now</span>}
            {past && <span className={C.ended}>Ended</span>}
          </p>
          <h4 id={hId} className={C.name}>
            {i.s.title}
          </h4>
          {(i.s.description || !!i.s.speakers?.length) && (
            <button data-m="key"
              type="button"
              className={C.expand}
              aria-expanded={expanded.includes(i.s.id)}
              aria-controls={hId + '-details'}
              onClick={() =>
                setExpanded((old) => (old.includes(i.s.id) ? old.filter((id) => id !== i.s.id) : [...old, i.s.id]))
              }
            >
              {expanded.includes(i.s.id)
                ? 'Hide details −'
                : (i.s.speakers?.map((p) => p.name).join(', ') || 'Session details') + ' +'}
            </button>
          )}
          <div data-m="hatch" className={C.more} id={hId + '-details'} aria-hidden={!expanded.includes(i.s.id)}>
            <div>
              {i.s.speakers && i.s.speakers.length > 0 && (
                <ul className={C.people} aria-label="Speakers">
                  {i.s.speakers.map((p, k) => (
                    <li key={k}>
                      <span className={C.avatar} aria-hidden="true">
                        {p.name
                          .split(/\\s+/)
                          .filter((w) => /^[\\p{L}\\p{N}]/u.test(w))
                          .slice(0, 2)
                          .map((w) => w.charAt(0))
                          .join('')}
                      </span>
                      <span>
                        <strong>{p.name}</strong>
                        {p.role && <span className={C.role}>{p.role}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {i.s.description && <p className={C.desc}>{i.s.description}</p>}
            </div>
          </div>
          {clash && on && (
            <p className={C.clash}>
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                <path d="M8 1.8 15 14H1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8 6.2v3.6M8 11.6v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span>{'Overlaps with ' + clash.map((t) => '“' + t + '”').join(', ')}</span>
            </p>
          )}
        </div>
        <div className={C.stub}>
          <span className={C.dur} aria-hidden="true">
            {mins === null ? '·' : duration(mins)}
          </span>
          <button type="button" className={C.save} aria-pressed={on} data-evs-save="" onClick={(e) => toggle(i, e.currentTarget)}>
            <span className={C.hole} aria-hidden="true">
              <span className={C.chad} />
            </span>
            <Star c={C.saveStar} />
            <span className={C.saveText}>
              Save<span className={C.sr}>{' ' + i.s.title}</span>
            </span>
          </button>
        </div>
      </li>
    );
  };

  return (
    <section id={anchor} data-mech="event-schedule"
      className={C.root + ' ' + className}
      data-theme={theme}
      style={vars}
      aria-labelledby={titleId}
    >
      <header className={C.head}>
        <div className={C.kicker}>
          {kicker && <span className={C.eyebrow}>{kicker}</span>}
          {shownNote && <span data-m="tag" className={C.note}>{shownNote}</span>}
        </div>
        <h2 id={titleId} className={C.title}>
          {title}
        </h2>
        {desc && <p className={C.text}>{desc}</p>}
      </header>
      <div className={C.signal} hidden={!size}>
        <div
          className={C.stops}
          role="group"
          aria-label="Jump to a time"
          style={{ minWidth: Math.min(size * 56, 3600) }}
        >
          {slots.map((slot, index) => (
            <button
              type="button"
              className={C.stop}
              key={slot.t0}
              aria-label={fmt.time(slot.t0) + ' ' + slot.list.map((x) => x.s.title).join(', ')}
              data-current={index === current || undefined}
              data-on={index === highlight || undefined}
              style={{ '--evs-n': Math.min(5, slot.list.length) } as CSSProperties}
              onFocus={() => setInspect(slot.t0)}
              onBlur={() => setInspect(null)}
              onPointerEnter={() => setInspect(slot.t0)}
              onPointerLeave={() => setInspect(null)}
              onClick={() => jump(index)}
            >
              <span className={C.tick} aria-hidden="true" />
              <span className={C.stopTime}>{fmt.time(slot.t0)}</span>
            </button>
          ))}
        </div>
      </div>
      {size > 0 && (
        <p className={C.readout}>
          {summary ? (
            <>
              <strong>
                {highlight === current ? 'On now' : 'Jump to'} · {fmt.time(summary.t0)}
              </strong>{' '}
              {summary.list.map((x) => x.s.title).join(' / ')}
            </>
          ) : (
            'Choose a time to jump to a session'
          )}
        </p>
      )}
      {dayList.length === 0 ? (
        <p className={C.empty}>The programme will be announced soon.</p>
      ) : (
        <>
          <div className={C.days} role="tablist" aria-label={title + ': days'} onKeyDown={onTabKey}>
            {dayList.map((d, i) => {
              const sel = d.date === active;
              const n = items.filter((x) => x.day === d.date && !x.isBreak && starSet.has(x.s.id)).length;
              return (
                <button data-m="key"
                  key={d.date}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  id={uid + '-tab' + i}
                  type="button"
                  role="tab"
                  className={C.day}
                  aria-selected={sel}
                  aria-controls={uid + '-panel' + i}
                  tabIndex={sel ? 0 : -1}
                  onClick={() => pickDay(i, false)}
                >
                  <span className={C.ticket}>
                    <span className={C.wd}>{fmt.weekday(d.date)}</span>
                    <span className={C.dn}>{fmt.dayNum(d.date)}</span>
                    <span className={C.mo}>{fmt.month(d.date)}</span>
                    {d.label && <span className={C.dl}>{d.label}</span>}
                    {n > 0 && <span className={C.dstar}>{'★ ' + n + ' starred'}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <div className={C.tools}>
            {usedTracks.length > 0 && (
              <div className={C.chips} role="group" aria-label="Filter by track">
                <button data-m="key"
                  type="button"
                  className={C.chip}
                  aria-pressed={filter.length === 0}
                  onClick={() => setFilterTo([])}
                >
                  All tracks
                </button>
                {usedTracks.map((t) => {
                  const tone = trackList.indexOf(t) % TONES;
                  const on = filter.includes(t.id);
                  return (
                    <button data-m="key"
                      key={t.id}
                      type="button"
                      className={C.chip}
                      data-tone={tone}
                      aria-pressed={on}
                      onClick={() => setFilterTo(on ? filter.filter((x) => x !== t.id) : [...filter, t.id])}
                    >
                      <Glyph tone={tone} />
                      {t.name}
                    </button>
                  );
                })}
              </div>
            )}
            <button data-m="key"
              type="button"
              className={C.mine}
              aria-pressed={mine}
              data-evs-mine=""
              onClick={() => {
                if (!mine && !dayItems.some((x) => starSet.has(x.s.id))) {
                  const first = items.find((x) => starSet.has(x.s.id));
                  if (first) setPicked(first.day);
                }
                setMine(!mine);
                setFilterTo(filter, !mine);
              }}
            >
              <Star c={C.mineStar} />
              My schedule
              <span className={C.count}>{myCount}</span>
            </button>
          </div>

          {dayList.map((d, i) => (
            <div data-m="pane"
              key={d.date}
              id={uid + '-panel' + i}
              role="tabpanel"
              aria-labelledby={uid + '-tab' + i}
              className={C.panel}
              hidden={d.date !== active}
              tabIndex={d.date === active && shown.every((x) => x.isBreak) ? 0 : undefined}
            >
              {d.date === active && (
                <>
                  <h3 className={C.dayhead}>
                    {fmt.long(d.date)}
                    <span>
                      {(mine || filter.length ? shown.filter((x) => !x.isBreak).length + ' of ' : '') +
                        realCount +
                        (realCount === 1 ? ' session' : ' sessions')}
                    </span>
                  </h3>
                  {slots.length === 0 ? (
                    <div className={C.none}>
                      <p>
                        {realCount === 0
                          ? 'No sessions on this day yet.'
                          : mine
                            ? 'Nothing starred on this day yet. Use Save on a session to add it to My schedule.'
                            : 'No sessions in the chosen tracks on this day.'}
                      </p>
                      {realCount > 0 && (mine || filter.length > 0) && (
                        <button data-m="key"
                          type="button"
                          className={C.chip}
                          onClick={(e) => {
                            e.currentTarget.closest('section')?.querySelector<HTMLElement>('[data-evs-mine]')?.focus({ preventScroll: true });
                            setMine(false);
                            setFilterTo([], false);
                          }}
                        >
                          Show all sessions
                        </button>
                      )}
                    </div>
                  ) : (
                    <ol className={C.slots}>
                      {slots.map((slot, k) => (
                        <li id={uid + '-slot-' + k} tabIndex={-1} key={slot.t0} className={C.slotWrap}>
                          {k === nowIndex && nowT !== null && <NowLine time={fmt.time(nowT)} iso={displayNow ?? ''} />}
                          <div className={C.slot}>
                            <p className={C.at}>
                              <time dateTime={slot.list[0]?.s.start}>{fmt.time(slot.t0)}</time>
                              {slot.list.filter((x) => !x.isBreak).length > 1 && (
                                <span>{slot.list.filter((x) => !x.isBreak).length + ' at once'}</span>
                              )}
                            </p>
                            <ul className={C.list}>{slot.list.map(sessionRow)}</ul>
                          </div>
                        </li>
                      ))}
                      {nowIndex === slots.length && nowT !== null && (
                        <li className={C.slotWrap}>
                          <NowLine time={fmt.time(nowT)} iso={displayNow ?? ''} />
                        </li>
                      )}
                    </ol>
                  )}
                </>
              )}
            </div>
          ))}
          <p data-m="pill" className={C.tz}>{'Times shown in ' + zone(timeZone).replace(/_/g, ' ') + '.'}</p>
        </>
      )}
      <p className={C.sr} role="status" aria-live="polite">
        {msg}
      </p>
    <style>{mech}</style></section>
  );
}

function NowLine({ time, iso }: { time: string; iso: string }) {
  return (
    <p className={C.now}>
      <span className={C.nowTag}>
        Now <time dateTime={iso}>{time}</time>
      </span>
      <span className={C.nowLine} aria-hidden="true" />
    </p>
  );
}
`;export{e as default};