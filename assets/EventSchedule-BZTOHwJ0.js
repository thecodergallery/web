var e=`import { useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';\r
\r
export interface ScheduleTrack {\r
  id: string;\r
  name: string;\r
}\r
\r
export interface ScheduleSpeaker {\r
  name: string;\r
  /** Job title or company, shown after the name. */\r
  role?: string;\r
}\r
\r
export interface ScheduleSession {\r
  id: string;\r
  title: string;\r
  /** ISO date-time with an offset, e.g. '2027-06-08T09:30:00Z'. */\r
  start: string;\r
  /** ISO date-time. Without it the session has no length and never clashes. */\r
  end?: string;\r
  /** Id of one of the tracks. */\r
  track?: string;\r
  room?: string;\r
  speakers?: ScheduleSpeaker[];\r
  description?: string;\r
  /** 'break' rows (coffee, lunch) can't be starred and hide while a filter is on. */\r
  kind?: 'session' | 'break';\r
}\r
\r
export interface ScheduleDay {\r
  /** 'YYYY-MM-DD' in the schedule's time zone. */\r
  date: string;\r
  /** Short name under the date, e.g. 'Workshops'. */\r
  label?: string;\r
}\r
\r
/**\r
 * EventSchedule — a conference agenda section: ticket-stub day tabs, track\r
 * filters, time slots with parallel sessions, and a star on every session\r
 * that punches its ticket and adds it to "My schedule". Starred sessions\r
 * that overlap say so. Times come from props and are printed with a fixed\r
 * time zone and locale; the "now" line only appears when you pass \`now\`.\r
 * Ultramarine accent, zero dependencies besides React.\r
 */\r
export interface EventScheduleProps {\r
  title?: string;\r
  /** Small label above the title. Defaults to the sample event's name, or 'Schedule'. Empty hides it. */\r
  eyebrow?: string;\r
  description?: string;\r
  /** Pill by the eyebrow, e.g. 'Sample data'. Defaults to that with the sample sessions. */\r
  note?: string;\r
  sessions?: ScheduleSession[];\r
  /** Track names and order. Tracks used by sessions but not listed here are added by id. */\r
  tracks?: ScheduleTrack[];\r
  /** Days to show as tabs, in order. Defaults to the days that have sessions. */\r
  days?: ScheduleDay[];\r
  /** Time zone used to print times and split sessions into days. */\r
  timeZone?: string;\r
  /** Fixed locale for dates and times, so server and client print the same text. */\r
  locale?: string;\r
  /** ISO date-time treated as "now": draws the now line and marks sessions on now. Never read from the clock. */\r
  now?: string;\r
  /** Starred session ids (controlled). */\r
  starred?: string[];\r
  /** Starred session ids at first render (uncontrolled). */\r
  defaultStarred?: string[];\r
  /** Called with the new list of starred ids and the change. */\r
  onStarChange?: (starred: string[], change: { id: string; starred: boolean }) => void;\r
  /** 'YYYY-MM-DD' of the tab to open first. Defaults to the day of \`now\`, else the first day. */\r
  defaultDay?: string;\r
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
  root: "relative box-border w-full max-w-full min-w-0 @container isolate p-[clamp(20px,4.5vw,56px)] border border-[color:var(--evs-border)] rounded-[28px] bg-[color:var(--evs-bg)] text-[color:var(--evs-fg)] text-left [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [--evs-accent:var(--cg-accent,var(--evs-accent-prop,#7c86ff))] [--evs-focus:var(--cg-focus,var(--evs-strong))] [--evs-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--evs-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--evs-tone:var(--evs-accent)] [--evs-glow:color-mix(in_oklab,var(--evs-accent)_70%,transparent)] [--evs-motion:1] motion-reduce:[--evs-motion:0] data-[decoration=none]:[--evs-glow:transparent] data-[theme=dark]:[--evs-bg:var(--cg-bg,#0d0e1a)] data-[theme=dark]:[--evs-fg:var(--cg-fg,#eceefe)] data-[theme=dark]:[--evs-card:var(--cg-card,#151730)] data-[theme=dark]:[--evs-card-fg:var(--cg-card-fg,var(--cg-fg,#eceefe))] data-[theme=dark]:[--evs-muted:var(--cg-muted,#a3a8c9)] data-[theme=dark]:[--evs-border:var(--cg-border,#262a4a)] data-[theme=dark]:[--evs-control:#6c72aa] data-[theme=dark]:[--evs-strong:var(--cg-accent-text,var(--evs-accent))] data-[theme=dark]:[--evs-fill:var(--evs-accent)] data-[theme=dark]:[--evs-on-fill:var(--cg-ink,#0d0e1a)] data-[theme=dark]:[--evs-warn:#f7c948] data-[theme=dark]:[--evs-t0:var(--evs-accent)] data-[theme=dark]:[--evs-t1:#f7c948] data-[theme=dark]:[--evs-t2:#5fd4c4] data-[theme=dark]:[--evs-t3:#ff8a9a] data-[theme=dark]:[--evs-t4:#b7e36b] data-[theme=dark]:[--evs-t5:#d9a6ff] data-[theme=light]:[--evs-bg:var(--cg-bg,#f7f7fc)] data-[theme=light]:[--evs-fg:var(--cg-fg,#14162b)] data-[theme=light]:[--evs-card:var(--cg-card,#ffffff)] data-[theme=light]:[--evs-card-fg:var(--cg-card-fg,var(--cg-fg,#14162b))] data-[theme=light]:[--evs-muted:var(--cg-muted,#55597a)] data-[theme=light]:[--evs-border:var(--cg-border,#dcdff0)] data-[theme=light]:[--evs-control:#7d82aa] data-[theme=light]:[--evs-strong:var(--cg-accent-text,color-mix(in_oklab,var(--evs-accent)_60%,#10125a))] data-[theme=light]:[--evs-fill:var(--evs-strong)] data-[theme=light]:[--evs-on-fill:var(--cg-paper,#ffffff)] data-[theme=light]:[--evs-warn:#8a6100] data-[theme=light]:[--evs-t0:var(--evs-strong)] data-[theme=light]:[--evs-t1:#8a6100] data-[theme=light]:[--evs-t2:#0f7c6e] data-[theme=light]:[--evs-t3:#c2334d] data-[theme=light]:[--evs-t4:#4f7a12] data-[theme=light]:[--evs-t5:#8a3fc4] [&_[data-tone='0']]:[--evs-tone:var(--evs-t0)] [&_[data-tone='1']]:[--evs-tone:var(--evs-t1)] [&_[data-tone='2']]:[--evs-tone:var(--evs-t2)] [&_[data-tone='3']]:[--evs-tone:var(--evs-t3)] [&_[data-tone='4']]:[--evs-tone:var(--evs-t4)] [&_[data-tone='5']]:[--evs-tone:var(--evs-t5)] before:content-[''] before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:pointer-events-none before:[background:radial-gradient(55%_360px_at_100%_0%,color-mix(in_oklab,var(--evs-accent)_24%,transparent),transparent_70%),radial-gradient(40%_260px_at_0%_100%,color-mix(in_oklab,var(--evs-accent)_10%,transparent),transparent_70%)] data-[decoration=none]:before:hidden forced-colors:before:hidden",\r
  head: "grid gap-3 max-w-[760px] mb-7",\r
  kicker: "flex flex-wrap items-center gap-x-3 gap-y-2",\r
  eyebrow: "text-[color:var(--evs-strong)] [font:600_12px/1.3_var(--evs-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere]",\r
  note: "py-[3px] px-2.5 border border-[color:var(--evs-border)] rounded-full text-[color:var(--evs-muted)] text-[12px] leading-[1.4]",\r
  title: "m-0 [font-family:var(--evs-display)] text-[length:clamp(32px,6.2cqi,64px)] font-bold leading-[1.02] tracking-[-0.03em] [overflow-wrap:anywhere]",\r
  text: "m-0 max-w-[60ch] text-[color:var(--evs-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",\r
  days: "flex gap-2.5 -mx-1 mt-0 mb-[18px] pt-1.5 px-1 pb-2.5 overflow-x-auto [contain:inline-size] [scrollbar-width:thin]",\r
  day: "group/day flex-none min-w-24 min-h-11 p-0 border-0 rounded-[14px] bg-transparent text-[color:var(--evs-card-fg)] [font-family:inherit] cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",\r
  ticket: "grid justify-items-start gap-px h-full box-border pt-3 pb-3 pl-[18px] pr-5 rounded-[14px] bg-[color:var(--evs-tbg,var(--evs-card))] [box-shadow:inset_0_-3px_0_var(--evs-border)] text-left [transform:translateY(calc(var(--evs-lift,0)*var(--evs-motion,1)*-3px))] [-webkit-mask:radial-gradient(circle_7px_at_0_50%,#0000_96%,#000)_left/51%_100%_no-repeat,radial-gradient(circle_7px_at_100%_50%,#0000_96%,#000)_right/51%_100%_no-repeat] [mask:radial-gradient(circle_7px_at_0_50%,#0000_96%,#000)_left/51%_100%_no-repeat,radial-gradient(circle_7px_at_100%_50%,#0000_96%,#000)_right/51%_100%_no-repeat] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.2,0.9,0.2,1)] motion-reduce:[transition:none] group-hover/day:[--evs-tbg:color-mix(in_oklab,var(--evs-accent)_14%,var(--evs-card))] group-aria-selected/day:[--evs-lift:1] group-aria-selected/day:shadow-none group-aria-selected/day:bg-[color:var(--evs-fill)] group-aria-selected/day:text-[color:var(--evs-on-fill)] forced-colors:[-webkit-mask:none] forced-colors:[mask:none] forced-colors:border forced-colors:border-[CanvasText] forced-colors:group-aria-selected/day:[forced-color-adjust:none] forced-colors:group-aria-selected/day:bg-[Highlight] forced-colors:group-aria-selected/day:text-[HighlightText] forced-colors:group-aria-selected/day:border-[Highlight]",\r
  wd: "[font:600_12px/1.3_var(--evs-mono)] tracking-[0.12em] uppercase",\r
  dn: "[font-family:var(--evs-display)] text-[34px] font-bold leading-none tracking-[-0.03em] tabular-nums",\r
  mo: "text-[13px] font-semibold",\r
  dl: "mt-1 text-[color:var(--evs-muted)] text-[12px] group-aria-selected/day:text-inherit",\r
  dstar: "text-[color:var(--evs-strong)] [font:600_11.5px/1.3_var(--evs-mono)] group-aria-selected/day:text-inherit",\r
  tools: "flex flex-wrap items-center justify-between gap-x-4 gap-y-3 mb-6 pb-5 border-b border-[color:var(--evs-border)]",\r
  chips: "flex flex-wrap gap-2 min-w-0",\r
  chip: "group/chip inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-4 border border-[color:var(--evs-control)] rounded-full bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[14px] font-semibold leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-200 motion-reduce:[transition:none] hover:border-[color:var(--evs-strong)] aria-pressed:border-[color:var(--evs-fill)] aria-pressed:bg-[color:var(--evs-fill)] aria-pressed:text-[color:var(--evs-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",\r
  glyph: "flex-none text-[color:var(--evs-tone)] group-aria-pressed/chip:text-current forced-colors:text-[CanvasText] forced-colors:group-aria-pressed/chip:text-[HighlightText]",\r
  mine: "group/mine inline-flex items-center gap-2 box-border min-h-11 max-w-full py-0 px-4 border border-[color:var(--evs-control)] rounded-full bg-transparent text-[color:var(--evs-fg)] [font-family:inherit] text-[14px] font-semibold leading-[1.2] text-left [overflow-wrap:anywhere] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-200 motion-reduce:[transition:none] hover:border-[color:var(--evs-strong)] aria-pressed:border-[color:var(--evs-fill)] aria-pressed:bg-[color:var(--evs-fill)] aria-pressed:text-[color:var(--evs-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] @max-[560px]:w-full @max-[560px]:justify-center forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",\r
  mineStar: "flex-none size-[18px]",\r
  saveStar: "[transform:rotate(calc(var(--evs-spin,0)*var(--evs-motion,1)*144deg))] transition-transform duration-500 ease-[cubic-bezier(0.3,1.5,0.5,1)] motion-reduce:[transition:none] group-aria-pressed/save:[--evs-spin:1]",\r
  starPath: "fill-transparent stroke-current [stroke-width:1.8] transition-[fill] duration-200 motion-reduce:[transition:none] group-aria-pressed/save:fill-current group-aria-pressed/mine:fill-current",\r
  count: "inline-grid place-items-center min-w-6 h-6 py-0 px-1.5 box-border rounded-full bg-[color:color-mix(in_oklab,currentColor_16%,transparent)] [font:700_12.5px/1_var(--evs-mono)] tabular-nums",\r
  panel: "min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)]",\r
  dayhead: "flex flex-wrap items-baseline gap-x-3.5 gap-y-1 mt-0 mb-1.5 [font-family:var(--evs-display)] text-[22px] font-[650] leading-[1.25] tracking-[-0.01em]",\r
  dayheadCount: "text-[color:var(--evs-muted)] [font:500_13px/1.4_var(--evs-mono)] tracking-normal",\r
  slots: "m-0 p-0 list-none",\r
  slotWrap: "group/slot",\r
  slot: "grid grid-cols-[96px_minmax(0,1fr)] gap-5 py-[18px] px-0 border-t border-[color:var(--evs-border)] group-first/slot:border-t-0 @max-[560px]:grid-cols-[minmax(0,1fr)] @max-[560px]:gap-3",\r
  at: "grid content-start gap-1 m-0 pt-1 @max-[560px]:flex @max-[560px]:flex-wrap @max-[560px]:items-baseline @max-[560px]:gap-x-2.5 @max-[560px]:gap-y-1 @max-[560px]:pt-0",\r
  atTime: "[font-family:var(--evs-display)] text-[26px] font-[650] leading-none tracking-[-0.02em] tabular-nums @max-[560px]:text-[22px]",\r
  atCount: "text-[color:var(--evs-muted)] [font:500_12px/1.3_var(--evs-mono)]",\r
  list: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3 m-0 p-0 list-none min-w-0",\r
  session: "group/s relative grid grid-cols-[minmax(0,1fr)_80px] min-w-0 overflow-clip border border-[color:var(--evs-border)] border-l-4 border-l-[color:var(--evs-tone)] rounded-2xl bg-[color:var(--evs-card)] text-[color:var(--evs-card-fg)] transition-[border-color,box-shadow] duration-[250ms] motion-reduce:[transition:none] data-[starred]:border-[color:color-mix(in_oklab,var(--evs-accent)_60%,var(--evs-border))] data-[starred]:border-l-[color:var(--evs-tone)] data-[starred]:[box-shadow:0_14px_34px_-22px_var(--evs-glow)] data-[live]:outline-2 data-[live]:outline-offset-1 data-[live]:outline-[color:var(--evs-fill)] @max-[560px]:grid-cols-[minmax(0,1fr)_72px]",\r
  body: "grid content-start gap-[9px] min-w-0 pt-4 pb-4 pl-[18px] pr-4 @max-[560px]:pt-3.5 @max-[560px]:pb-3.5 @max-[560px]:pl-3.5 @max-[560px]:pr-3",\r
  meta: "flex flex-wrap items-center gap-x-3 gap-y-1.5 m-0 text-[color:var(--evs-muted)] [font:500_12.5px/1.4_var(--evs-mono)]",\r
  track: "inline-flex items-center gap-1.5 text-[color:var(--evs-card-fg)] [font:650_12.5px/1.3_var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] [overflow-wrap:anywhere]",\r
  when: "",\r
  room: "[overflow-wrap:anywhere]",\r
  live: "inline-flex items-center gap-1.5 py-0.5 px-[9px] rounded-full bg-[color:var(--evs-fill)] text-[color:var(--evs-on-fill)] [font:700_11px/1.4_var(--evs-mono)] tracking-[0.08em] uppercase before:content-[''] before:size-1.5 before:rounded-full before:bg-current forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",\r
  ended: "inline-flex items-center gap-1.5 py-0.5 px-[9px] rounded-full border border-dashed border-[color:var(--evs-muted)] [font:700_11px/1.4_var(--evs-mono)] tracking-[0.08em] uppercase",\r
  name: "m-0 [font-family:var(--evs-display)] text-[17.5px] font-[640] leading-[1.3] tracking-[-0.01em] [overflow-wrap:anywhere] [text-wrap:pretty]",\r
  people: "flex flex-wrap gap-x-4 gap-y-2 mt-0.5 mb-0 p-0 list-none",\r
  person: "inline-flex items-center gap-[9px] min-w-0 text-[13.5px] leading-[1.3] [overflow-wrap:anywhere]",\r
  personText: "grid min-w-0",\r
  personName: "font-semibold",\r
  avatar: "grid flex-none place-items-center size-[30px] box-border border border-[color:color-mix(in_oklab,var(--evs-tone)_55%,var(--evs-card))] rounded-full bg-[color:color-mix(in_oklab,var(--evs-tone)_20%,var(--evs-card))] [font:700_11px/1_var(--evs-mono)] uppercase",\r
  role: "text-[color:var(--evs-muted)] text-[12px]",\r
  desc: "m-0 text-[color:var(--evs-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",\r
  clash: "flex items-start gap-2 mt-0.5 mb-0 py-2 px-2.5 border border-[color:color-mix(in_oklab,var(--evs-warn)_55%,var(--evs-border))] rounded-[10px] bg-[color:color-mix(in_oklab,var(--evs-warn)_12%,var(--evs-card))] text-[13px] leading-[1.4] [overflow-wrap:anywhere] [&_svg]:flex-none [&_svg]:mt-px [&_svg]:text-[color:var(--evs-warn)] forced-colors:[&_svg]:text-[CanvasText]",\r
  stub: "relative grid grid-rows-[auto_1fr] justify-items-center items-end gap-2 pt-3.5 px-2 pb-3 border-l-2 border-dashed border-[color:color-mix(in_oklab,var(--evs-muted)_45%,var(--evs-card))] bg-[color:color-mix(in_oklab,var(--evs-card-fg)_3%,var(--evs-card))] transition-[background-color] duration-300 motion-reduce:[transition:none] group-data-[starred]/s:bg-[color:color-mix(in_oklab,var(--evs-accent)_15%,var(--evs-card))] before:content-[''] before:absolute before:-left-2.5 before:-top-[9px] before:size-4 before:box-border before:border before:border-[color:var(--evs-border)] before:rounded-full before:bg-[color:var(--evs-bg)] after:content-[''] after:absolute after:-left-2.5 after:-bottom-[9px] after:size-4 after:box-border after:border after:border-[color:var(--evs-border)] after:rounded-full after:bg-[color:var(--evs-bg)] forced-colors:before:hidden forced-colors:after:hidden",\r
  dur: "self-start text-[color:var(--evs-muted)] [font:500_11.5px/1.3_var(--evs-mono)] text-center",\r
  save: "group/save relative grid justify-items-center content-center gap-[3px] box-border w-[60px] min-h-16 pt-2 pb-1.5 px-0 border border-[color:var(--evs-control)] rounded-[14px] bg-[color:var(--evs-card)] text-[color:var(--evs-card-fg)] [font-family:inherit] text-[12px] font-[650] cursor-pointer [-webkit-tap-highlight-color:transparent] transition-[background-color,color,border-color] duration-[250ms] motion-reduce:[transition:none] hover:border-[color:var(--evs-strong)] aria-pressed:border-[color:var(--evs-fill)] aria-pressed:bg-[color:var(--evs-fill)] aria-pressed:text-[color:var(--evs-on-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--evs-focus)] forced-colors:aria-pressed:[forced-color-adjust:none] forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:aria-pressed:border-[Highlight]",\r
  hole: "absolute top-1.5 right-1.5 size-[11px] box-border border-[1.5px] border-dashed border-[color:color-mix(in_oklab,var(--evs-muted)_70%,transparent)] rounded-full [transform:scale(0.8)] transition-transform duration-[400ms] ease-[cubic-bezier(0.3,1.8,0.5,1)] motion-reduce:[transition:none] group-aria-pressed/save:border-solid group-aria-pressed/save:border-[color:color-mix(in_oklab,var(--evs-on-fill)_45%,transparent)] group-aria-pressed/save:bg-[color:var(--evs-bg)] group-aria-pressed/save:[box-shadow:inset_0_1px_2px_rgb(0_0_0/0.45)] group-aria-pressed/save:[transform:scale(1)] forced-colors:border-[CanvasText]",\r
  chad: "absolute inset-0 rounded-full bg-transparent group-aria-pressed/save:bg-[color:var(--evs-card)] group-aria-pressed/save:opacity-0 group-aria-pressed/save:[transform:translate(4px,34px)_rotate(150deg)_scale(0.9)] group-aria-pressed/save:[transition:transform_calc(var(--evs-motion,1)*0.65s)_cubic-bezier(0.45,0,0.85,0.5),opacity_calc(var(--evs-motion,1)*0.65s)_ease-in] forced-colors:hidden",\r
  saveText: "leading-[1.2]",\r
  break: "flex col-span-full items-center gap-3.5 min-h-11 text-[color:var(--evs-muted)]",\r
  breakRule: "flex-[1_1_12px] min-w-3 border-t border-dashed border-[color:var(--evs-control)]",\r
  breakText: "flex flex-wrap justify-center gap-x-2.5 gap-y-0.5 min-w-0 text-center [overflow-wrap:anywhere]",\r
  breakName: "text-[color:var(--evs-fg)] text-[14px] font-semibold",\r
  breakWhen: "[font:500_12.5px/1.5_var(--evs-mono)]",\r
  now: "flex items-center gap-2.5 m-0 py-2 px-0",\r
  nowTag: "inline-flex flex-none gap-1.5 py-1 px-[11px] rounded-full bg-[color:var(--evs-fill)] text-[color:var(--evs-on-fill)] [font:700_12px/1.3_var(--evs-mono)] tracking-[0.06em] uppercase forced-colors:[forced-color-adjust:none] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",\r
  nowLine: "flex-1 h-0.5 rounded-[2px] [background:linear-gradient(90deg,var(--evs-fill),color-mix(in_oklab,var(--evs-fill)_0%,transparent))] forced-colors:[background:CanvasText]",\r
  empty: "m-0 text-[color:var(--evs-muted)] text-[15px] leading-[1.55]",\r
  none: "grid justify-items-start gap-3.5 mt-3.5 p-6 border border-dashed border-[color:var(--evs-control)] rounded-2xl",\r
  noneText: "m-0 text-[color:var(--evs-muted)] text-[15px] leading-[1.55]",\r
  tz: "mt-5 mb-0 text-[color:var(--evs-muted)] text-[12.5px] leading-[1.4]",\r
  sr: "sr-only",\r
};\r
\r
const TONES = 6;\r
const MIN = 60_000;\r
\r
const parseTime = (s: string | undefined) => {\r
  const t = s ? Date.parse(s) : NaN;\r
  return Number.isFinite(t) ? t : null;\r
};\r
function parseDay(s: string | undefined): number | null {\r
  const m = s ? /^(\\d{4})-(\\d{2})-(\\d{2})/.exec(s) : null;\r
  if (!m) return null;\r
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));\r
  return Number.isFinite(t) ? t : null;\r
}\r
function zone(tz: string) {\r
  try {\r
    new Intl.DateTimeFormat('en-US', { timeZone: tz });\r
    return tz;\r
  } catch {\r
    return 'UTC';\r
  }\r
}\r
function lang(l: string) {\r
  try {\r
    new Intl.DateTimeFormat(l);\r
    return l;\r
  } catch {\r
    return 'en-GB';\r
  }\r
}\r
const duration = (mins: number) => (mins < 60 ? mins + ' min' : Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + (mins % 60) + ' min' : ''));\r
\r
/** A small shape per track, so tracks never rely on colour alone. */\r
function Glyph({ tone }: { tone: number }) {\r
  const p = { viewBox: '0 0 12 12', width: 12, height: 12, 'aria-hidden': true, className: C.glyph } as const;\r
  switch (tone % TONES) {\r
    case 0:\r
      return (\r
        <svg {...p}>\r
          <circle cx="6" cy="6" r="4.5" fill="currentColor" />\r
        </svg>\r
      );\r
    case 1:\r
      return (\r
        <svg {...p}>\r
          <rect x="2" y="2" width="8" height="8" rx="1" fill="currentColor" />\r
        </svg>\r
      );\r
    case 2:\r
      return (\r
        <svg {...p}>\r
          <path d="M6 1 11 6 6 11 1 6z" fill="currentColor" />\r
        </svg>\r
      );\r
    case 3:\r
      return (\r
        <svg {...p}>\r
          <path d="M6 1.5 11 10.5H1z" fill="currentColor" />\r
        </svg>\r
      );\r
    case 4:\r
      return (\r
        <svg {...p}>\r
          <circle cx="6" cy="6" r="3.8" fill="none" stroke="currentColor" strokeWidth="2" />\r
        </svg>\r
      );\r
    default:\r
      return (\r
        <svg {...p}>\r
          <path d="M4.5 1h3v3.5H11v3H7.5V11h-3V7.5H1v-3h3.5z" fill="currentColor" />\r
        </svg>\r
      );\r
  }\r
}\r
\r
function Star({ c }: { c: string }) {\r
  return (\r
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={c}>\r
      <path className={C.starPath} d="m12 3.2 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" strokeLinejoin="round" />\r
    </svg>\r
  );\r
}\r
\r
/* ---------- Sample data: an invented event, invented people, not a real programme ---------- */\r
const SAMPLE_TRACKS: ScheduleTrack[] = [\r
  { id: 'main', name: 'Main stage' },\r
  { id: 'build', name: 'Build' },\r
  { id: 'design', name: 'Design' },\r
  { id: 'lab', name: 'Hands-on lab' },\r
];\r
const SAMPLE_DAYS: ScheduleDay[] = [\r
  { date: '2027-06-08', label: 'Talks' },\r
  { date: '2027-06-09', label: 'Talks' },\r
  { date: '2027-06-10', label: 'Workshops' },\r
];\r
const at = (d: string, h: string) => d + 'T' + h + ':00Z';\r
const D1 = '2027-06-08';\r
const D2 = '2027-06-09';\r
const D3 = '2027-06-10';\r
const SAMPLE_SESSIONS: ScheduleSession[] = [\r
  { id: 'd1-doors', title: 'Doors open and coffee', start: at(D1, '08:30'), end: at(D1, '09:15'), room: 'Foyer', kind: 'break' },\r
  { id: 'd1-key', title: 'Opening keynote: the next ten years of the web platform', start: at(D1, '09:15'), end: at(D1, '10:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }], description: 'Where browsers, tooling and teams are heading, and what to learn first.' },\r
  { id: 'd1-rsc', title: 'Server components without the mystery', start: at(D1, '10:15'), end: at(D1, '11:00'), track: 'build', room: 'Room 2', speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }] },\r
  { id: 'd1-type', title: 'Type that holds a page together', start: at(D1, '10:15'), end: at(D1, '11:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }] },\r
  { id: 'd1-lab-a11y', title: 'Lab: test a form with a screen reader', start: at(D1, '10:15'), end: at(D1, '11:45'), track: 'lab', room: 'Lab', speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }] },\r
  { id: 'd1-perf', title: 'Fast by default: budgets that teams keep', start: at(D1, '11:15'), end: at(D1, '12:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Priya Raman', role: 'Sample speaker' }] },\r
  { id: 'd1-motion', title: 'Motion with manners', start: at(D1, '11:15'), end: at(D1, '12:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Leo Martins', role: 'Sample speaker' }], description: 'Animation that helps, and how to switch it off for people who need it off.' },\r
  { id: 'd1-lunch', title: 'Lunch', start: at(D1, '12:00'), end: at(D1, '13:00'), room: 'Terrace', kind: 'break' },\r
  { id: 'd1-edge', title: 'Edge functions in practice', start: at(D1, '13:00'), end: at(D1, '13:45'), track: 'build', room: 'Room 2', speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }] },\r
  { id: 'd1-panel', title: 'Panel: shipping design systems in small teams', start: at(D1, '13:00'), end: at(D1, '14:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }, { name: 'Tomás Rey', role: 'Sample speaker' }, { name: 'Mira Kovač', role: 'Sample speaker' }] },\r
  { id: 'd1-close', title: 'Lightning talks', start: at(D1, '14:15'), end: at(D1, '15:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Open call', role: 'Five-minute talks' }] },\r
  { id: 'd2-key', title: 'Morning keynote: building for slow networks', start: at(D2, '09:15'), end: at(D2, '10:00'), track: 'main', room: 'Hall A', speakers: [{ name: 'Yusuf Demir', role: 'Sample speaker' }] },\r
  { id: 'd2-css', title: 'Modern CSS: container queries in real layouts', start: at(D2, '10:15'), end: at(D2, '11:00'), track: 'build', room: 'Room 2', speakers: [{ name: 'Hana Sato', role: 'Sample speaker' }] },\r
  { id: 'd2-research', title: 'Research on a shoestring', start: at(D2, '10:15'), end: at(D2, '11:00'), track: 'design', room: 'Room 3', speakers: [{ name: 'Jonas Feld', role: 'Sample speaker' }] },\r
  { id: 'd2-break', title: 'Coffee break', start: at(D2, '11:00'), end: at(D2, '11:30'), room: 'Foyer', kind: 'break' },\r
  { id: 'd2-ai', title: 'Pairing with AI without losing the plot', start: at(D2, '11:30'), end: at(D2, '12:15'), track: 'main', room: 'Hall A', speakers: [{ name: 'Mateo Lindqvist', role: 'Sample speaker' }] },\r
  { id: 'd2-lab', title: 'Lab: build an accessible date picker', start: at(D2, '11:30'), end: at(D2, '13:00'), track: 'lab', room: 'Lab', speakers: [{ name: 'Kwame Asante', role: 'Sample speaker' }] },\r
  { id: 'd2-close', title: 'Closing talk and thanks', start: at(D2, '15:00'), end: at(D2, '15:45'), track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo', role: 'Sample speaker' }] },\r
  { id: 'd3-ws1', title: 'Workshop: design tokens from scratch', start: at(D3, '09:30'), end: at(D3, '12:30'), track: 'lab', room: 'Studio 1', speakers: [{ name: 'Ines Duarte', role: 'Sample speaker' }] },\r
  { id: 'd3-ws2', title: 'Workshop: testing React apps the useful way', start: at(D3, '09:30'), end: at(D3, '12:30'), track: 'lab', room: 'Studio 2', speakers: [{ name: 'Sofia Brandt', role: 'Sample speaker' }] },\r
];\r
\r
const NO_TRACKS: ScheduleTrack[] = [];\r
\r
interface Item {\r
  s: ScheduleSession;\r
  t0: number;\r
  t1: number | null;\r
  day: string;\r
  tone: number;\r
  track: string;\r
  isBreak: boolean;\r
}\r
\r
export default function EventSchedule({\r
  title = 'Programme',\r
  eyebrow,\r
  description,\r
  note,\r
  sessions = SAMPLE_SESSIONS,\r
  tracks,\r
  days,\r
  timeZone = 'UTC',\r
  locale = 'en-GB',\r
  now,\r
  starred,\r
  defaultStarred,\r
  onStarChange,\r
  defaultDay,\r
  height,\r
  theme = 'dark',\r
  accent = '#7C86FF',\r
  decoration = 'default',\r
  className = '',\r
}: EventScheduleProps) {\r
  const uid = useId();\r
  const sample = sessions === SAMPLE_SESSIONS;\r
  const shownNote = note ?? (sample ? 'Sample data' : '');\r
  const kicker = eyebrow ?? (sample ? 'Northlight Dev Summit' : 'Schedule');\r
  const desc = description ?? (sample ? 'Three days of talks and workshops. Names, talks and times are invented for this demo.' : '');\r
  const trackDefs = tracks ?? (sample ? SAMPLE_TRACKS : NO_TRACKS);\r
  const dayDefs = days ?? (sample ? SAMPLE_DAYS : undefined);\r
\r
  const fmt = useMemo(() => {\r
    const tz = zone(timeZone);\r
    const loc = lang(locale);\r
    const time = new Intl.DateTimeFormat(loc, { timeZone: tz, hour: '2-digit', minute: '2-digit' });\r
    const keyParts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' });\r
    const wd = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'short' });\r
    const dn = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', day: 'numeric' });\r
    const mo = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', month: 'short' });\r
    const long = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });\r
    const one = (f: Intl.DateTimeFormat, key: string) => {\r
      const t = parseDay(key);\r
      return t === null ? key : f.format(t);\r
    };\r
    return {\r
      time: (t: number) => time.format(t),\r
      key: (t: number) => {\r
        const parts = keyParts.formatToParts(t);\r
        const get = (type: string) => parts.find((x) => x.type === type)?.value ?? '';\r
        return get('year') + '-' + get('month') + '-' + get('day');\r
      },\r
      weekday: (key: string) => one(wd, key),\r
      dayNum: (key: string) => one(dn, key),\r
      month: (key: string) => one(mo, key),\r
      long: (key: string) => one(long, key),\r
    };\r
  }, [locale, timeZone]);\r
\r
  // Tracks: listed ones first, then any id a session uses that isn't listed.\r
  const trackList = useMemo(() => {\r
    const list: ScheduleTrack[] = trackDefs.filter((t, i, a) => a.findIndex((x) => x.id === t.id) === i);\r
    for (const s of sessions) if (s.track && !list.some((t) => t.id === s.track)) list.push({ id: s.track, name: s.track });\r
    return list;\r
  }, [trackDefs, sessions]);\r
\r
  const items = useMemo(() => {\r
    const out: Item[] = [];\r
    sessions.forEach((s) => {\r
      const t0 = parseTime(s.start);\r
      if (t0 === null) return;\r
      const e = parseTime(s.end);\r
      const ti = s.track ? trackList.findIndex((t) => t.id === s.track) : -1;\r
      out.push({ s, t0, t1: e !== null && e > t0 ? e : null, day: fmt.key(t0), tone: Math.max(0, ti) % TONES, track: ti >= 0 ? (trackList[ti]?.name ?? '') : '', isBreak: s.kind === 'break' });\r
    });\r
    return out.sort((a, b) => a.t0 - b.t0 || (a.isBreak ? 1 : 0) - (b.isBreak ? 1 : 0));\r
  }, [sessions, trackList, fmt]);\r
\r
  const dayList = useMemo<ScheduleDay[]>(() => {\r
    if (dayDefs) return dayDefs.filter((d, i, a) => parseDay(d.date) !== null && a.findIndex((x) => x.date === d.date) === i);\r
    return [...new Set(items.map((i) => i.day))].sort().map((date) => ({ date }));\r
  }, [dayDefs, items]);\r
\r
  const nowT = parseTime(now);\r
  const nowDay = nowT === null ? null : fmt.key(nowT);\r
  const firstDay = dayList.find((d) => d.date === defaultDay)?.date ?? dayList.find((d) => d.date === nowDay)?.date ?? dayList[0]?.date ?? '';\r
  const [picked, setPicked] = useState<string | null>(null);\r
  const active = picked !== null && dayList.some((d) => d.date === picked) ? picked : firstDay;\r
  const activeIndex = Math.max(0, dayList.findIndex((d) => d.date === active));\r
\r
  const [inner, setInner] = useState<string[]>(() => defaultStarred ?? []);\r
  const starList = starred ?? inner;\r
  const starSet = useMemo(() => new Set(starList), [starList]);\r
  const [filter, setFilter] = useState<string[]>([]);\r
  const [mine, setMine] = useState(false);\r
  const [msg, setMsg] = useState('');\r
  const flip = useRef(false);\r
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
\r
  const say = (text: string) => {\r
    flip.current = !flip.current;\r
    setMsg(text + (flip.current ? '\\u00a0' : ''));\r
  };\r
\r
  const starrable = (i: Item) => !i.isBreak;\r
  const myCount = items.filter((i) => starrable(i) && starSet.has(i.s.id)).length;\r
\r
  const toggle = (i: Item) => {\r
    const on = !starSet.has(i.s.id);\r
    const next = on ? [...starList.filter((x) => x !== i.s.id), i.s.id] : starList.filter((x) => x !== i.s.id);\r
    if (starred === undefined) setInner(next);\r
    onStarChange?.(next, { id: i.s.id, starred: on });\r
    const count = items.filter((x) => starrable(x) && next.includes(x.s.id)).length;\r
    say((on ? 'Added ' : 'Removed ') + i.s.title + (on ? ' to' : ' from') + ' My schedule. ' + count + (count === 1 ? ' session' : ' sessions') + ' starred.');\r
  };\r
\r
  const visible = (i: Item) => {\r
    if (i.isBreak) return !mine && filter.length === 0;\r
    if (mine && !starSet.has(i.s.id)) return false;\r
    if (filter.length && !filter.includes(i.s.track ?? '')) return false;\r
    return true;\r
  };\r
\r
  // Starred sessions that overlap another starred session.\r
  const clashes = useMemo(() => {\r
    const m = new Map<string, string[]>();\r
    const mineItems = items.filter((i) => !i.isBreak && i.t1 !== null && starSet.has(i.s.id));\r
    for (const a of mineItems)\r
      for (const b of mineItems) {\r
        if (a === b || a.t1 === null || b.t1 === null) continue;\r
        if (a.t0 < b.t1 && b.t0 < a.t1) m.set(a.s.id, [...(m.get(a.s.id) ?? []), b.s.title]);\r
      }\r
    return m;\r
  }, [items, starSet]);\r
\r
  const dayItems = items.filter((i) => i.day === active);\r
  const shown = dayItems.filter(visible);\r
  const slots: { t0: number; list: Item[] }[] = [];\r
  for (const i of shown) {\r
    const last = slots[slots.length - 1];\r
    if (last && last.t0 === i.t0) last.list.push(i);\r
    else slots.push({ t0: i.t0, list: [i] });\r
  }\r
  const nowAt = nowT !== null && nowDay === active && slots.length > 0 ? slots.findIndex((s) => s.t0 > nowT) : -2;\r
  const nowIndex = nowAt === -1 ? slots.length : nowAt;\r
\r
  const setFilterTo = (next: string[], m = mine) => {\r
    setFilter(next);\r
    const n = dayItems.filter((i) => {\r
      if (i.isBreak) return false;\r
      if (m && !starSet.has(i.s.id)) return false;\r
      return !next.length || next.includes(i.s.track ?? '');\r
    }).length;\r
    say(n + (n === 1 ? ' session' : ' sessions') + ' shown on ' + fmt.long(active) + '.');\r
  };\r
  const pickDay = (i: number, focus: boolean) => {\r
    const d = dayList[i];\r
    if (!d) return;\r
    setPicked(d.date);\r
    if (focus) tabRefs.current[i]?.focus();\r
  };\r
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {\r
    const n = dayList.length;\r
    let next = -1;\r
    if (e.key === 'ArrowRight') next = (activeIndex + 1) % n;\r
    else if (e.key === 'ArrowLeft') next = (activeIndex - 1 + n) % n;\r
    else if (e.key === 'Home') next = 0;\r
    else if (e.key === 'End') next = n - 1;\r
    if (next < 0 || !n) return;\r
    e.preventDefault();\r
    pickDay(next, true);\r
  };\r
\r
  const vars = { '--evs-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const titleId = uid + '-t';\r
  const usedTracks = trackList.filter((t) => items.some((i) => i.s.track === t.id));\r
  const realCount = dayItems.filter((i) => !i.isBreak).length;\r
\r
  const sessionRow = (i: Item) => {\r
    const on = starSet.has(i.s.id);\r
    const live = nowT !== null && i.t0 <= nowT && (i.t1 === null ? false : nowT < i.t1);\r
    const past = nowT !== null && i.t1 !== null && i.t1 <= nowT;\r
    const mins = i.t1 === null ? null : Math.round((i.t1 - i.t0) / MIN);\r
    const when = fmt.time(i.t0) + (i.t1 !== null ? '–' + fmt.time(i.t1) : '');\r
    const hId = uid + '-s-' + i.s.id;\r
    if (i.isBreak)\r
      return (\r
        <li key={i.s.id} className={C.break}>\r
          <span className={C.breakRule} aria-hidden="true" />\r
          <span className={C.breakText}>\r
            <strong className={C.breakName}>{i.s.title}</strong>\r
            <span className={C.breakWhen}>\r
              <time dateTime={i.s.start}>{when}</time>\r
              {i.s.room ? ' · ' + i.s.room : ''}\r
            </span>\r
          </span>\r
          <span className={C.breakRule} aria-hidden="true" />\r
        </li>\r
      );\r
    const clash = clashes.get(i.s.id);\r
    return (\r
      <li key={i.s.id} className={C.session} data-tone={i.tone} data-starred={on || undefined} data-live={live || undefined} data-past={past || undefined}>\r
        <div className={C.body}>\r
          <p className={C.meta}>\r
            {i.track && (\r
              <span className={C.track}>\r
                <Glyph tone={i.tone} />\r
                {i.track}\r
              </span>\r
            )}\r
            <time className={C.when} dateTime={i.s.start}>\r
              {when}\r
            </time>\r
            {i.s.room && <span className={C.room}>{i.s.room}</span>}\r
            {live && <span className={C.live}>On now</span>}\r
            {past && <span className={C.ended}>Ended</span>}\r
          </p>\r
          <h4 id={hId} className={C.name}>\r
            {i.s.title}\r
          </h4>\r
          {i.s.speakers && i.s.speakers.length > 0 && (\r
            <ul className={C.people} aria-label="Speakers">\r
              {i.s.speakers.map((p, k) => (\r
                <li key={k} className={C.person}>\r
                  <span className={C.avatar} aria-hidden="true">\r
                    {p.name\r
                      .split(/\\s+/)\r
                      .slice(0, 2)\r
                      .map((w) => w.charAt(0))\r
                      .join('')}\r
                  </span>\r
                  <span className={C.personText}>\r
                    <strong className={C.personName}>{p.name}</strong>\r
                    {p.role && <span className={C.role}>{p.role}</span>}\r
                  </span>\r
                </li>\r
              ))}\r
            </ul>\r
          )}\r
          {i.s.description && <p className={C.desc}>{i.s.description}</p>}\r
          {clash && on && (\r
            <p className={C.clash}>\r
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">\r
                <path d="M8 1.8 15 14H1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />\r
                <path d="M8 6.2v3.6M8 11.6v.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />\r
              </svg>\r
              <span>{'Overlaps with ' + clash.map((t) => '“' + t + '”').join(', ')}</span>\r
            </p>\r
          )}\r
        </div>\r
        <div className={C.stub}>\r
          <span className={C.dur} aria-hidden="true">\r
            {mins === null ? '·' : duration(mins)}\r
          </span>\r
          <button type="button" className={C.save} aria-pressed={on} onClick={() => toggle(i)}>\r
            <span className={C.hole} aria-hidden="true">\r
              <span className={C.chad} />\r
            </span>\r
            <Star c={C.saveStar} />\r
            <span className={C.saveText}>\r
              Save<span className={C.sr}>{' ' + i.s.title}</span>\r
            </span>\r
          </button>\r
        </div>\r
      </li>\r
    );\r
  };\r
\r
  return (\r
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>\r
      <header className={C.head}>\r
        <div className={C.kicker}>\r
          {kicker && <span className={C.eyebrow}>{kicker}</span>}\r
          {shownNote && <span className={C.note}>{shownNote}</span>}\r
        </div>\r
        <h2 id={titleId} className={C.title}>\r
          {title}\r
        </h2>\r
        {desc && <p className={C.text}>{desc}</p>}\r
      </header>\r
\r
      {dayList.length === 0 ? (\r
        <p className={C.empty}>The programme will be announced soon.</p>\r
      ) : (\r
        <>\r
          <div className={C.days} role="tablist" aria-label={title + ': days'} onKeyDown={onTabKey}>\r
            {dayList.map((d, i) => {\r
              const sel = d.date === active;\r
              const n = items.filter((x) => x.day === d.date && !x.isBreak && starSet.has(x.s.id)).length;\r
              return (\r
                <button\r
                  key={d.date}\r
                  ref={(el) => {\r
                    tabRefs.current[i] = el;\r
                  }}\r
                  id={uid + '-tab' + i}\r
                  type="button"\r
                  role="tab"\r
                  className={C.day}\r
                  aria-selected={sel}\r
                  aria-controls={uid + '-panel' + i}\r
                  tabIndex={sel ? 0 : -1}\r
                  onClick={() => pickDay(i, false)}\r
                >\r
                  <span className={C.ticket}>\r
                    <span className={C.wd}>{fmt.weekday(d.date)}</span>\r
                    <span className={C.dn}>{fmt.dayNum(d.date)}</span>\r
                    <span className={C.mo}>{fmt.month(d.date)}</span>\r
                    {d.label && <span className={C.dl}>{d.label}</span>}\r
                    {n > 0 && <span className={C.dstar}>{'★ ' + n + ' starred'}</span>}\r
                  </span>\r
                </button>\r
              );\r
            })}\r
          </div>\r
\r
          <div className={C.tools}>\r
            {usedTracks.length > 0 && (\r
              <div className={C.chips} role="group" aria-label="Filter by track">\r
                <button type="button" className={C.chip} aria-pressed={filter.length === 0} onClick={() => setFilterTo([])}>\r
                  All tracks\r
                </button>\r
                {usedTracks.map((t) => {\r
                  const tone = trackList.indexOf(t) % TONES;\r
                  const on = filter.includes(t.id);\r
                  return (\r
                    <button key={t.id} type="button" className={C.chip} data-tone={tone} aria-pressed={on} onClick={() => setFilterTo(on ? filter.filter((x) => x !== t.id) : [...filter, t.id])}>\r
                      <Glyph tone={tone} />\r
                      {t.name}\r
                    </button>\r
                  );\r
                })}\r
              </div>\r
            )}\r
            <button\r
              type="button"\r
              className={C.mine}\r
              aria-pressed={mine}\r
              onClick={() => {\r
                setMine(!mine);\r
                setFilterTo(filter, !mine);\r
              }}\r
            >\r
              <Star c={C.mineStar} />\r
              My schedule\r
              <span className={C.count}>{myCount}</span>\r
            </button>\r
          </div>\r
\r
          {dayList.map((d, i) => (\r
            <div key={d.date} id={uid + '-panel' + i} role="tabpanel" aria-labelledby={uid + '-tab' + i} className={C.panel} hidden={d.date !== active} tabIndex={d.date === active && shown.every((x) => x.isBreak) ? 0 : undefined}>\r
              {d.date === active && (\r
                <>\r
                  <h3 className={C.dayhead}>\r
                    {fmt.long(d.date)}\r
                    <span className={C.dayheadCount}>{(mine || filter.length ? shown.filter((x) => !x.isBreak).length + ' of ' : '') + realCount + (realCount === 1 ? ' session' : ' sessions')}</span>\r
                  </h3>\r
                  {slots.length === 0 ? (\r
                    <div className={C.none}>\r
                      <p className={C.noneText}>{realCount === 0 ? 'No sessions on this day yet.' : mine ? 'Nothing starred on this day yet. Use Save on a session to add it to My schedule.' : 'No sessions in the chosen tracks on this day.'}</p>\r
                      {realCount > 0 && (mine || filter.length > 0) && (\r
                        <button\r
                          type="button"\r
                          className={C.chip}\r
                          onClick={() => {\r
                            setMine(false);\r
                            setFilterTo([], false);\r
                          }}\r
                        >\r
                          Show all sessions\r
                        </button>\r
                      )}\r
                    </div>\r
                  ) : (\r
                    <ol className={C.slots}>\r
                      {slots.map((slot, k) => (\r
                        <li key={slot.t0} className={C.slotWrap}>\r
                          {k === nowIndex && nowT !== null && <NowLine time={fmt.time(nowT)} iso={now ?? ''} />}\r
                          <div className={C.slot}>\r
                            <p className={C.at}>\r
                              <time className={C.atTime} dateTime={slot.list[0]?.s.start}>{fmt.time(slot.t0)}</time>\r
                              {slot.list.filter((x) => !x.isBreak).length > 1 && <span className={C.atCount}>{slot.list.filter((x) => !x.isBreak).length + ' at once'}</span>}\r
                            </p>\r
                            <ul className={C.list}>{slot.list.map(sessionRow)}</ul>\r
                          </div>\r
                        </li>\r
                      ))}\r
                      {nowIndex === slots.length && nowT !== null && (\r
                        <li className={C.slotWrap}>\r
                          <NowLine time={fmt.time(nowT)} iso={now ?? ''} />\r
                        </li>\r
                      )}\r
                    </ol>\r
                  )}\r
                </>\r
              )}\r
            </div>\r
          ))}\r
          <p className={C.tz}>{'Times shown in ' + zone(timeZone).replace(/_/g, ' ') + '.'}</p>\r
        </>\r
      )}\r
      <p className={C.sr} role="status" aria-live="polite">\r
        {msg}\r
      </p>\r
    </section>\r
  );\r
}\r
\r
function NowLine({ time, iso }: { time: string; iso: string }) {\r
  return (\r
    <p className={C.now}>\r
      <span className={C.nowTag}>\r
        Now <time dateTime={iso}>{time}</time>\r
      </span>\r
      <span className={C.nowLine} aria-hidden="true" />\r
    </p>\r
  );\r
}\r
`;export{e as default};