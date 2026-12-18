var e=`import { useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';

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
 * EventSchedule — a conference agenda section: ticket-stub day tabs, track
 * filters, time slots with parallel sessions, and a star on every session
 * that punches its ticket and adds it to "My schedule". Starred sessions
 * that overlap say so. Times come from props and are printed with a fixed
 * time zone and locale; the "now" line only appears when you pass \`now\`.
 * Ultramarine accent, zero dependencies besides React.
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
  decoration?: 'default' | 'none';
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "relative box-border w-full max-w-full min-w-0 @container isolate p-[clamp(20px,4.5vw,56px)] border border-[color:var(--evs-border)] rounded-[28px] bg-[color:var(--evs-bg)] text-[color:var(--evs-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--evs-accent:var(--cg-accent,var(--evs-accent-prop,#7c86ff))] [--evs-focus:var(--cg-focus,var(--evs-strong))] [--evs-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--evs-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--evs-tone:var(--evs-accent)] [--evs-glow:color-mix(in_oklab,var(--evs-accent)_70%,transparent)] [--evs-motion:1] motion-reduce:[--evs-motion:0] data-[decoration=none]:[--evs-glow:transparent] data-[theme=dark]:[--evs-bg:var(--cg-bg,#0d0e1a)] data-[theme=dark]:[--evs-fg:var(--cg-fg,#eceefe)] data-[theme=dark]:[--evs-card:var(--cg-card,#151730)] data-[theme=dark]:[--evs-card-fg:var(--cg-card-fg,var(--cg-fg,#eceefe))] data-[theme=dark]:[--evs-muted:var(--cg-muted,#a3a8c9)] data-[theme=dark]:[--evs-border:var(--cg-border,#262a4a)] data-[theme=dark]:[--evs-control:#6c72aa] data-[theme=dark]:[--evs-strong:var(--cg-accent-text,var(--evs-accent))] data-[theme=dark]:[--evs-fill:var(--evs-accent)] data-[theme=dark]:[--evs-on-fill:var(--cg-ink,#0d0e1a)] data-[theme=dark]:[--evs-warn:#f7c948] data-[theme=dark]:[--evs-t0:var(--evs-accent)] data-[theme=dark]:[--evs-t1:#f7c948] data-[theme=dark]:[--evs-t2:#5fd4c4] data-[theme=dark]:[--evs-t3:#ff8a9a] data-[theme=dark]:[--evs-t4:#b7e36b] data-[theme=dark]:[--evs-t5:#d9a6ff] data-[theme=light]:[--evs-bg:var(--cg-bg,#f7f7fc)] data-[theme=light]:[--evs-fg:var(--cg-fg,#14162b)] data-[theme=light]:[--evs-card:var(--cg-card,#ffffff)] data-[theme=light]:[--evs-card-fg:var(--cg-card-fg,var(--cg-fg,#14162b))] data-[theme=light]:[--evs-muted:var(--cg-muted,#55597a)] data-[theme=light]:[--evs-border:var(--cg-border,#dcdff0)] data-[theme=light]:[--evs-control:#7d82aa] data-[theme=light]:[--evs-strong:var(--cg-accent-text,color-mix(in_oklab,var(--evs-accent)_60%,#10125a))] data-[theme=light]:[--evs-fill:var(--evs-strong)] data-[theme=light]:[--evs-on-fill:var(--cg-paper,#ffffff)] data-[theme=light]:[--evs-warn:#8a6100] data-[theme=light]:[--evs-t0:var(--evs-strong)] data-[theme=light]:[--evs-t1:#8a6100] data-[theme=light]:[--evs-t2:#0f7c6e] data-[theme=light]:[--evs-t3:#c2334d] data-[theme=light]:[--evs-t4:#4f7a12] data-[theme=light]:[--evs-t5:#8a3fc4] [&_[data-tone='0']]:[--evs-tone:var(--evs-t0)] [&_[data-tone='1']]:[--evs-tone:var(--evs-t1)] [&_[data-tone='2']]:[--evs-tone:var(--evs-t2)] [&_[data-tone='3']]:[--evs-tone:var(--evs-t3)] [&_[data-tone='4']]:[--evs-tone:var(--evs-t4)] [&_[data-tone='5']]:[--evs-tone:var(--evs-t5)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(55%_360px_at_100%_0%,color-mix(in_oklab,var(--evs-accent)_24%,transparent),transparent_70%),radial-gradient(40%_260px_at_0%_100%,color-mix(in_oklab,var(--evs-accent)_10%,transparent),transparent_70%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",
  head: "grid gap-3 max-w-[760px] mb-7",
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",
  eyebrow: "text-[color:var(--evs-strong)] [font:600_12px/1.3_var(--evs-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere]",
  note: "py-[3px] px-2.5 border border-[color:var(--evs-border)] rounded-full text-[color:var(--evs-muted)] text-[12px] leading-[1.4]",
  title: "m-0 [font-family:var(--evs-display)] text-[length:clamp(32px,6.2cqi,64px)] font-bold leading-[1.02] tracking-[-0.03em] [overflow-wrap:anywhere]",
  text: "m-0 max-w-[60ch] text-[color:var(--evs-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  days: "flex gap-2.5 -mx-1 mt-0 mb-[18px] pt-1.5 px-1 pb-2.5 overflow-x-auto [contain:inline-size] [scrollbar-width:thin]",
  day: "group/day flex-none min-w-24 min-h-11 p-0 border-0 rounded-[14px] bg-transparent text-[color:var(--evs-card-fg)] [font-family:inherit] cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  ticket: "grid justify-items-start gap-px h-full box-border pt-3 pb-3 pl-[18px] pr-5 rounded-[14px] bg-[color:var(--evs-tbg,var(--evs-card))] [box-shadow:inset_0_-3px_0_var(--evs-border)] text-left [transform:translateY(calc(var(--evs-lift,0)*var(--evs-motion,1)*-3px))] [-webkit-mask:radial-gradient(circle_7px_at_0_50%,#0000_96%,#000)_left/51%_100%_no-repeat,radial-gradient(circle_7px_at_100%_50%,#0000_96%,#000)_right/51%_100%_no-repeat] [mask:radial-gradient(circle_7px_at_0_50%,#0000_96%,#000)_left/51%_100%_no-repeat,radial-gradient(circle_7px_at_100%_50%,#0000_96%,#000)_right/51%_100%_no-repeat] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.2,0.9,0.2,1)] motion-reduce:[transition:none] group-hover/day:[--evs-tbg:color-mix(in_oklab,var(--evs-accent)_14%,var(--evs-card))] group-aria-selected/day:[--evs-lift:1] group-aria-selected/day:shadow-none group-aria-selected/day:bg-[color:var(--evs-fill)] group-aria-selected/day:text-[color:var(--evs-on-fill)] forced-colors:[-webkit-mask:none] forced-colors:[mask:none] forced-colors:border forced-colors:border-[CanvasText] forced-colors:group-aria-selected/day:[forced-color-adjust:none] forced-colors:group-aria-selected/day:bg-[Highlight] forced-colors:group-aria-selected/day:text-[HighlightText] forced-colors:group-aria-selected/day:border-[Highlight]",
  wd: "[font:600_12px/1.3_var(--evs-mono)] tracking-[0.12em] uppercase",
  dn: "[font-family:var(--evs-display)] text-[34px] font-bold leading-none tracking-[-0.03em] tabular-nums",
  mo: "text-[13px] font-semibold",
  dl: "mt-1 text-[color:var(--evs-muted)] text-[12px] group-aria-selected/day:text-inherit",
  dstar: "text-[color:var(--evs-strong)] [font:600_11.5px/1.3_var(--evs-mono)] group-aria-selected/day:text-inherit",
  tools: "flex flex-wrap items-center justify-between gap-x-4 gap-y-3 mb-6 pb-5 border-b border-[color:var(--evs-border)]",
  chips: "flex flex-wrap gap-2 min-w-0",
  chip: "group/chip inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-4 border border-[color:var(--evs-control)] rounded-full bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[14px] font-semibold leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-200 motion-reduce:[transition:none] hover:border-[color:var(--evs-strong)] aria-pressed:border-[color:var(--evs-fill)] aria-pressed:bg-[color:var(--evs-fill)] aria-pressed:text-[color:var(--evs-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  glyph: "flex-none text-[color:var(--evs-tone)] group-aria-pressed/chip:text-current forced-colors:text-[CanvasText] forced-colors:group-aria-pressed/chip:text-[HighlightText]",
  mine: "group/mine inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-4 border border-[color:var(--evs-control)] rounded-full bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[14px] font-semibold leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-200 motion-reduce:[transition:none] hover:border-[color:var(--evs-strong)] aria-pressed:border-[color:var(--evs-fill)] aria-pressed:bg-[color:var(--evs-fill)] aria-pressed:text-[color:var(--evs-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] @max-[560px]:w-full @max-[560px]:justify-center forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  mineStar: "flex-none size-[18px]",
  saveStar: "[transform:rotate(calc(var(--evs-spin,0)*var(--evs-motion,1)*144deg))] transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:[transition:none] group-aria-pressed/save:[--evs-spin:1]",
  starPath: "fill-transparent stroke-current [stroke-width:1.8] transition-[fill] duration-200 motion-reduce:[transition:none] group-aria-pressed/save:fill-current group-aria-pressed/mine:fill-current",
  count: "inline-grid place-items-center min-w-6 h-6 py-0 px-1.5 box-border rounded-full bg-[color:color-mix(in_oklab,currentColor_16%,transparent)] [font:700_12.5px/1_var(--evs-mono)] tabular-nums",
  panel: "min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",
  dayhead: "flex flex-wrap items-baseline gap-x-3.5 gap-y-1 mt-0 mb-1.5 [font-family:var(--evs-display)] text-[22px] font-[650] leading-[1.25] tracking-[-0.01em]",
  dayheadCount: "text-[color:var(--evs-muted)] [font:500_13px/1.4_var(--evs-mono)] tracking-normal",
  slots: "m-0 p-0 list-none",
  slotWrap: "group/slot",
  slot: "grid grid-cols-[96px_minmax(0,1fr)] gap-5 py-[18px] px-0 border-t border-[color:var(--evs-border)] group-first/slot:border-t-0 @max-[560px]:grid-cols-[minmax(0,1fr)] @max-[560px]:gap-3",
  at: "grid content-start gap-1 m-0 pt-1 @max-[560px]:flex @max-[560px]:flex-wrap @max-[560px]:items-baseline @max-[560px]:gap-x-2.5 @max-[560px]:gap-y-1 @max-[560px]:pt-0",
  atTime: "[font-family:var(--evs-display)] text-[26px] font-[650] leading-none tracking-[-0.02em] tabular-nums @max-[560px]:text-[22px]",
  atCount: "text-[color:var(--evs-muted)] [font:500_12px/1.3_var(--evs-mono)]",
  list: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3 m-0 p-0 list-none min-w-0",
  session: "group/s relative grid grid-cols-[minmax(0,1fr)_80px] min-w-0 overflow-clip border border-[color:var(--evs-border)] border-l-4 border-l-[color:var(--evs-tone)] rounded-2xl bg-[color:var(--evs-card)] text-[color:var(--evs-card-fg)] transition-[border-color,box-shadow] duration-[250ms] motion-reduce:[transition:none] data-[starred]:border-[color:color-mix(in_oklab,var(--evs-accent)_60%,var(--evs-border))] data-[starred]:border-l-[color:var(--evs-tone)] data-[starred]:[box-shadow:0_14px_34px_-22px_var(--evs-glow)] data-[live]:outline-2 data-[live]:outline-offset-1 data-[live]:outline-[color:var(--evs-fill)] @max-[560px]:grid-cols-[minmax(0,1fr)_72px]",
  body: "grid content-start gap-[9px] min-w-0 pt-4 pb-4 pl-[18px] pr-4 @max-[560px]:pt-3.5 @max-[560px]:pb-3.5 @max-[560px]:pl-3.5 @max-[560px]:pr-3",
  meta: "flex flex-wrap items-center gap-x-3 gap-y-1.5 m-0 text-[color:var(--evs-muted)] [font:500_12.5px/1.4_var(--evs-mono)]",
  track: "inline-flex items-center gap-1.5 text-[color:var(--evs-card-fg)] [font:650_12.5px/1.3_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [overflow-wrap:anywhere]",
  when: "",
  room: "[overflow-wrap:anywhere]",
  live: "inline-flex items-center gap-1.5 py-0.5 px-[9px] rounded-full bg-[color:var(--evs-fill)] text-[color:var(--evs-on-fill)] [font:700_11px/1.4_var(--evs-mono)] tracking-[0.08em] uppercase before:content-[''] before:size-1.5 before:rounded-full before:bg-current forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
  ended: "inline-flex items-center gap-1.5 py-0.5 px-[9px] rounded-full border border-dashed border-[color:var(--evs-muted)] [font:700_11px/1.4_var(--evs-mono)] tracking-[0.08em] uppercase",
  name: "m-0 [font-family:var(--evs-display)] text-[17.5px] font-[640] leading-[1.3] tracking-[-0.01em] [overflow-wrap:anywhere] [text-wrap:pretty]",
  people: "flex flex-wrap gap-x-4 gap-y-2 mt-0.5 mb-0 p-0 list-none",
  person: "inline-flex items-center gap-[9px] min-w-0 text-[13.5px] leading-[1.3] [overflow-wrap:anywhere]",
  personText: "grid min-w-0",
  personName: "font-semibold",
  avatar: "grid flex-none place-items-center size-[30px] box-border border border-[color:color-mix(in_oklab,var(--evs-tone)_55%,var(--evs-card))] rounded-full bg-[color:color-mix(in_oklab,var(--evs-tone)_20%,var(--evs-card))] [font:700_11px/1_var(--evs-mono)] uppercase",
  role: "text-[color:var(--evs-muted)] text-[12px]",
  desc: "m-0 text-[color:var(--evs-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",
  clash: "flex items-start gap-2 mt-0.5 mb-0 py-2 px-2.5 border border-[color:color-mix(in_oklab,var(--evs-warn)_55%,var(--evs-border))] rounded-[10px] bg-[color:color-mix(in_oklab,var(--evs-warn)_12%,var(--evs-card))] text-[13px] leading-[1.4] [overflow-wrap:anywhere] [&_svg]:flex-none [&_svg]:mt-px [&_svg]:text-[color:var(--evs-warn)] forced-colors:[&_svg]:text-[CanvasText]",
  stub: "relative grid grid-rows-[auto_1fr] justify-items-center items-end gap-2 pt-3.5 px-2 pb-3 border-l-2 border-dashed border-[color:color-mix(in_oklab,var(--evs-muted)_45%,var(--evs-card))] bg-[color:color-mix(in_oklab,var(--evs-card-fg)_3%,var(--evs-card))] transition-[background-color] duration-300 motion-reduce:[transition:none] group-data-[starred]/s:bg-[color:color-mix(in_oklab,var(--evs-accent)_15%,var(--evs-card))] before:content-[''] before:absolute before:-left-2.5 before:-top-[9px] before:size-4 before:box-border before:border before:border-[color:var(--evs-border)] before:rounded-full before:bg-[color:var(--evs-bg)] after:content-[''] after:absolute after:-left-2.5 after:-bottom-[9px] after:size-4 after:box-border after:border after:border-[color:var(--evs-border)] after:rounded-full after:bg-[color:var(--evs-bg)] forced-colors:before:hidden forced-colors:after:hidden",
  dur: "self-start text-[color:var(--evs-muted)] [font:500_11.5px/1.3_var(--evs-mono)] text-center",
  save: "group/save relative grid justify-items-center content-center gap-[3px] box-border w-[60px] min-h-16 pt-2 pb-1.5 px-0 border border-[color:var(--evs-control)] rounded-[14px] bg-[color:var(--evs-card)] text-[color:var(--evs-card-fg)] [font-family:inherit] text-[12px] font-[650] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-[250ms] motion-reduce:[transition:none] hover:border-[color:var(--evs-strong)] aria-pressed:border-[color:var(--evs-fill)] aria-pressed:bg-[color:var(--evs-fill)] aria-pressed:text-[color:var(--evs-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",
  hole: "absolute top-1.5 right-1.5 size-[11px] box-border border-[1.5px] border-dashed border-[color:color-mix(in_oklab,var(--evs-muted)_70%,transparent)] rounded-full [transform:scale(0.8)] transition-transform duration-[400ms] ease-[cubic-bezier(0.3,1.8,0.5,1)] motion-reduce:[transition:none] group-aria-pressed/save:border-solid group-aria-pressed/save:border-[color:color-mix(in_oklab,var(--evs-on-fill)_45%,transparent)] group-aria-pressed/save:bg-[color:var(--evs-bg)] group-aria-pressed/save:[box-shadow:inset_0_1px_2px_rgb(0_0_0/0.45)] group-aria-pressed/save:[transform:scale(1)] forced-colors:border-[CanvasText]",
  chad: "absolute inset-0 rounded-full bg-transparent group-aria-pressed/save:bg-[color:var(--evs-card)] group-aria-pressed/save:opacity-0 group-aria-pressed/save:[transform:translate(4px,34px)_rotate(150deg)_scale(0.9)] group-aria-pressed/save:[transition:transform_calc(var(--evs-motion,1)*0.65s)_cubic-bezier(0.45,0,0.85,0.5),opacity_calc(var(--evs-motion,1)*0.65s)_ease-in] forced-colors:hidden",
  saveText: "leading-[1.2]",
  break: "flex col-span-full items-center gap-3.5 min-h-11 text-[color:var(--evs-muted)]",
  breakRule: "flex-[1_1_12px] min-w-3 border-t border-dashed border-[color:var(--evs-control)]",
  breakText: "flex flex-wrap justify-center gap-x-2.5 gap-y-0.5 min-w-0 text-center [overflow-wrap:anywhere]",
  breakName: "text-[color:var(--evs-fg)] text-[14px] font-semibold",
  breakWhen: "[font:500_12.5px/1.5_var(--evs-mono)]",
  now: "flex items-center gap-2.5 m-0 py-2 px-0",
  nowTag: "inline-flex flex-none gap-1.5 py-1 px-[11px] rounded-full bg-[color:var(--evs-fill)] text-[color:var(--evs-on-fill)] [font:700_12px/1.3_var(--evs-mono)] tracking-[0.06em] uppercase forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
  nowLine: "flex-1 h-0.5 rounded-[2px] [background:linear-gradient(90deg,var(--evs-fill),color-mix(in_oklab,var(--evs-fill)_0%,transparent))] forced-colors:[background:CanvasText]",
  empty: "m-0 text-[color:var(--evs-muted)] text-[15px] leading-[1.55]",
  none: "grid justify-items-start gap-3.5 mt-3.5 p-6 border border-dashed border-[color:var(--evs-control)] rounded-2xl",
  noneText: "m-0 text-[color:var(--evs-muted)] text-[15px] leading-[1.55]",
  tz: "mt-5 mb-0 text-[color:var(--evs-muted)] text-[12.5px] leading-[1.4]",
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
const duration = (mins: number) => (mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : ''));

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
      <path className={C.starPath} d="m12 3.2 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" strokeLinejoin="round" />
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
  { id: 'd1-doors', title: 'Doors open and coffee', start: at(D1, '08:30'), end: at(D1, '09:15'), room: 'Foyer', kind: 'break' },
  { id: 'd1-key', title: 'Opening keynote: the next ten years of the web platform', start: at(D1, '09:15'), end: at(D1, '10:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }], description: 'Where browsers, tooling and teams are heading, and what to learn first.' },
  { id: 'd1-rsc', title: 'Server components without the mystery', start: at(D1, '10:15'), end: at(D1, '11:00'), track: 'build', room: 'Room 2', speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }] },
  { id: 'd1-type', title: 'Type that holds a page together', start: at(D1, '10:15'), end: at(D1, '11:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }] },
  { id: 'd1-lab-a11y', title: 'Lab: test a form with a screen reader', start: at(D1, '10:15'), end: at(D1, '11:45'), track: 'lab', room: 'Lab', speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }] },
  { id: 'd1-perf', title: 'Fast by default: budgets that teams keep', start: at(D1, '11:15'), end: at(D1, '12:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Priya Raman', role: 'Sample speaker' }] },
  { id: 'd1-motion', title: 'Motion with manners', start: at(D1, '11:15'), end: at(D1, '12:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Leo Martins', role: 'Sample speaker' }], description: 'Animation that helps, and how to switch it off for people who need it off.' },
  { id: 'd1-lunch', title: 'Lunch', start: at(D1, '12:00'), end: at(D1, '13:00'), room: 'Terrace', kind: 'break' },
  { id: 'd1-edge', title: 'Edge functions in practice', start: at(D1, '13:00'), end: at(D1, '13:45'), track: 'build', room: 'Room 2', speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }] },
  { id: 'd1-panel', title: 'Panel: shipping design systems in small teams', start: at(D1, '13:00'), end: at(D1, '14:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }, { name: 'Tomás Rey', role: 'Sample speaker' }, { name: 'Mira Kovač', role: 'Sample speaker' }] },
  { id: 'd1-close', title: 'Lightning talks', start: at(D1, '14:15'), end: at(D1, '15:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Open call', role: 'Five-minute talks' }] },
  { id: 'd2-key', title: 'Morning keynote: building for slow networks', start: at(D2, '09:15'), end: at(D2, '10:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Yusuf Demir', role: 'Sample speaker' }] },
  { id: 'd2-css', title: 'Modern CSS: container queries in real layouts', start: at(D2, '10:15'), end: at(D2, '11:00'), track: 'build', room: 'Room 2', speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }] },
  { id: 'd2-research', title: 'Research on a shoestring', start: at(D2, '10:15'), end: at(D2, '11:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Jonas Feld', role: 'Sample speaker' }] },
  { id: 'd2-break', title: 'Coffee break', start: at(D2, '11:00'), end: at(D2, '11:30'), room: 'Foyer', kind: 'break' },
  { id: 'd2-ai', title: 'Pairing with AI without losing the plot', start: at(D2, '11:30'), end: at(D2, '12:15'), track: 'main', room: 'Hall A', speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }] },
  { id: 'd2-lab', title: 'Lab: build an accessible date picker', start: at(D2, '11:30'), end: at(D2, '13:00'), track: 'lab', room: 'Lab', speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }] },
  { id: 'd2-close', title: 'Closing talk and thanks', start: at(D2, '15:00'), end: at(D2, '15:45'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }] },
  { id: 'd3-ws1', title: 'Workshop: design tokens from scratch', start: at(D3, '09:30'), end: at(D3, '12:30'), track: 'lab', room: 'Studio 1', speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }] },
  { id: 'd3-ws2', title: 'Workshop: testing React apps the useful way', start: at(D3, '09:30'), end: at(D3, '12:30'), track: 'lab', room: 'Studio 2', speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }] },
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
  accent = '#7C86FF',
  decoration = 'default',
  className = '',
}: EventScheduleProps) {
  const uid = useId();
  const sample = sessions === SAMPLE_SESSIONS;
  const shownNote = note ?? (sample ? 'Sample data' : '');
  const kicker = eyebrow ?? (sample ? 'Northlight Dev Summit' : 'Schedule');
  const desc = description ?? (sample ? 'Three days of talks and workshops. Names, talks and times are invented for this demo.' : '');
  const trackDefs = tracks ?? (sample ? SAMPLE_TRACKS : NO_TRACKS);
  const dayDefs = days ?? (sample ? SAMPLE_DAYS : undefined);

  const fmt = useMemo(() => {
    const tz = zone(timeZone);
    const loc = lang(locale);
    const time = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit' });
    const keyParts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' });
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
    for (const s of sessions) if (s.track && !list.some((t) => t.id === s.track)) list.push({ id: s.track, name: s.track });
    return list;
  }, [trackDefs, sessions]);

  const items = useMemo(() => {
    const out: Item[] = [];
    sessions.forEach((s) => {
      const t0 = parseTime(s.start);
      if (t0 === null) return;
      const e = parseTime(s.end);
      const ti = s.track ? trackList.findIndex((t) => t.id === s.track) : -1;
      out.push({ s, t0, t1: e !== null && e > t0 ? e : null, day: fmt.key(t0), tone: Math.max(0, ti) % TONES, track: ti >= 0 ? (trackList[ti]?.name ?? '') : '', isBreak: s.kind === 'break' });
    });
    return out.sort((a, b) => a.t0 - b.t0 || (a.isBreak ? 1 : 0) - (b.isBreak ? 1 : 0));
  }, [sessions, trackList, fmt]);

  const dayList = useMemo<ScheduleDay[]>(() => {
    if (dayDefs) return dayDefs.filter((d, i, a) => parseDay(d.date) !== null && a.findIndex((x) => x.date === d.date) === i);
    return [...new Set(items.map((i) => i.day))].sort().map((date) => ({ date }));
  }, [dayDefs, items]);

  const nowT = parseTime(now);
  const nowDay = nowT === null ? null : fmt.key(nowT);
  const firstDay = dayList.find((d) => d.date === defaultDay)?.date ?? dayList.find((d) => d.date === nowDay)?.date ?? dayList[0]?.date ?? '';
  const [picked, setPicked] = useState<string | null>(null);
  const active = picked !== null && dayList.some((d) => d.date === picked) ? picked : firstDay;
  const activeIndex = Math.max(0, dayList.findIndex((d) => d.date === active));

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

  const toggle = (i: Item) => {
    const on = !starSet.has(i.s.id);
    const next = on ? [...starList.filter((x) => x !== i.s.id), i.s.id] : starList.filter((x) => x !== i.s.id);
    if (starred === undefined) setInner(next);
    onStarChange?.(next, { id: i.s.id, starred: on });
    const count = items.filter((x) => starrable(x) && next.includes(x.s.id)).length;
    say((on ? 'Added ' : 'Removed ') + i.s.title + (on ? ' to' : ' from') + ' My schedule. ' + count + (count === 1 ? ' session' : ' sessions') + ' starred.');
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
            <strong className={C.breakName}>{i.s.title}</strong>
            <span className={C.breakWhen}>
              <time dateTime={i.s.start}>{when}</time>
              {i.s.room ? ' · ' + i.s.room : ''}
            </span>
          </span>
          <span className={C.breakRule} aria-hidden="true" />
        </li>
      );
    const clash = clashes.get(i.s.id);
    return (
      <li key={i.s.id} className={C.session} data-tone={i.tone} data-starred={on || undefined} data-live={live || undefined} data-past={past || undefined}>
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
          {i.s.speakers && i.s.speakers.length > 0 && (
            <ul className={C.people} aria-label="Speakers">
              {i.s.speakers.map((p, k) => (
                <li key={k} className={C.person}>
                  <span className={C.avatar} aria-hidden="true">
                    {p.name
                      .split(/\\s+/)
                      .slice(0, 2)
                      .map((w) => w.charAt(0))
                      .join('')}
                  </span>
                  <span className={C.personText}>
                    <strong className={C.personName}>{p.name}</strong>
                    {p.role && <span className={C.role}>{p.role}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {i.s.description && <p className={C.desc}>{i.s.description}</p>}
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
          <button type="button" className={C.save} aria-pressed={on} onClick={() => toggle(i)}>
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
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
      <header className={C.head}>
        <div className={C.kicker}>
          {kicker && <span className={C.eyebrow}>{kicker}</span>}
          {shownNote && <span className={C.note}>{shownNote}</span>}
        </div>
        <h2 id={titleId} className={C.title}>
          {title}
        </h2>
        {desc && <p className={C.text}>{desc}</p>}
      </header>

      {dayList.length === 0 ? (
        <p className={C.empty}>The programme will be announced soon.</p>
      ) : (
        <>
          <div className={C.days} role="tablist" aria-label={title + ': days'} onKeyDown={onTabKey}>
            {dayList.map((d, i) => {
              const sel = d.date === active;
              const n = items.filter((x) => x.day === d.date && !x.isBreak && starSet.has(x.s.id)).length;
              return (
                <button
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
                <button type="button" className={C.chip} aria-pressed={filter.length === 0} onClick={() => setFilterTo([])}>
                  All tracks
                </button>
                {usedTracks.map((t) => {
                  const tone = trackList.indexOf(t) % TONES;
                  const on = filter.includes(t.id);
                  return (
                    <button key={t.id} type="button" className={C.chip} data-tone={tone} aria-pressed={on} onClick={() => setFilterTo(on ? filter.filter((x) => x !== t.id) : [...filter, t.id])}>
                      <Glyph tone={tone} />
                      {t.name}
                    </button>
                  );
                })}
              </div>
            )}
            <button
              type="button"
              className={C.mine}
              aria-pressed={mine}
              onClick={() => {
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
            <div key={d.date} id={uid + '-panel' + i} role="tabpanel" aria-labelledby={uid + '-tab' + i} className={C.panel} hidden={d.date !== active} tabIndex={d.date === active && shown.every((x) => x.isBreak) ? 0 : undefined}>
              {d.date === active && (
                <>
                  <h3 className={C.dayhead}>
                    {fmt.long(d.date)}
                    <span className={C.dayheadCount}>{(mine || filter.length ? shown.filter((x) => !x.isBreak).length + ' of ' : '') + realCount + (realCount === 1 ? ' session' : ' sessions')}</span>
                  </h3>
                  {slots.length === 0 ? (
                    <div className={C.none}>
                      <p className={C.noneText}>{realCount === 0 ? 'No sessions on this day yet.' : mine ? 'Nothing starred on this day yet. Use Save on a session to add it to My schedule.' : 'No sessions in the chosen tracks on this day.'}</p>
                      {realCount > 0 && (mine || filter.length > 0) && (
                        <button
                          type="button"
                          className={C.chip}
                          onClick={() => {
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
                        <li key={slot.t0} className={C.slotWrap}>
                          {k === nowIndex && nowT !== null && <NowLine time={fmt.time(nowT)} iso={now ?? ''} />}
                          <div className={C.slot}>
                            <p className={C.at}>
                              <time className={C.atTime} dateTime={slot.list[0]?.s.start}>{fmt.time(slot.t0)}</time>
                              {slot.list.filter((x) => !x.isBreak).length > 1 && <span className={C.atCount}>{slot.list.filter((x) => !x.isBreak).length + ' at once'}</span>}
                            </p>
                            <ul className={C.list}>{slot.list.map(sessionRow)}</ul>
                          </div>
                        </li>
                      ))}
                      {nowIndex === slots.length && nowT !== null && (
                        <li className={C.slotWrap}>
                          <NowLine time={fmt.time(nowT)} iso={now ?? ''} />
                        </li>
                      )}
                    </ol>
                  )}
                </>
              )}
            </div>
          ))}
          <p className={C.tz}>{'Times shown in ' + zone(timeZone).replace(/_/g, ' ') + '.'}</p>
        </>
      )}
      <p className={C.sr} role="status" aria-live="polite">
        {msg}
      </p>
    </section>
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