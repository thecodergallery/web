var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type SyntheticEvent } from 'react';\r
\r
export interface PodcastChapter {\r
  /** Start time in seconds. */\r
  start: number;\r
  title: string;\r
}\r
\r
export interface PodcastTranscriptLine {\r
  /** Start time in seconds. */\r
  start: number;\r
  speaker?: string;\r
  text: string;\r
}\r
\r
/**\r
 * PodcastPlayer — an episode section around a native <audio>: a big copper\r
 * waveform drawn from peak data that fills as it plays, skip back 15 / forward\r
 * 30, playback speed, chapters, and a transcript that lights up line by line\r
 * and follows along inside its own box. Works without audio: chapters and\r
 * transcript stay readable and seekable. One player plays at a time across the\r
 * page. Zero dependencies besides React.\r
 */\r
export interface PodcastPlayerProps {\r
  /** Small label above the show name. */\r
  eyebrow?: string;\r
  /** Name of the show. */\r
  show?: string;\r
  /** Episode label, e.g. 'Episode 18'. Also printed on the drawn cover. */\r
  episode?: string;\r
  /** Episode title (names the section landmark). */\r
  title?: string;\r
  /** Hosts and guests line. */\r
  people?: string;\r
  /** Short episode description. */\r
  description?: string;\r
  /** Display date, e.g. 'March 4, 2026' (plain text, so server and client match). */\r
  date?: string;\r
  /** Cover image. Without one the cover is drawn with CSS. */\r
  cover?: string;\r
  /** Audio file. Without one the player says so and the rest still works. */\r
  src?: string;\r
  /** Length in seconds, used until the audio's own length is known (and when there is no audio). */\r
  duration?: number;\r
  /** Waveform peaks, 0–1, any length (downsampled to bars). Defaults to sample peaks. */\r
  peaks?: number[];\r
  chapters?: PodcastChapter[];\r
  transcript?: PodcastTranscriptLine[];\r
  /** Playback speeds offered. */\r
  speeds?: number[];\r
  /** Shown in place of the player controls when there is no src. */\r
  unavailableText?: string;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Deterministic, speech-like sample peaks (no Math.random), computed once. */\r
function samplePeaks(n: number, seed: number): number[] {\r
  let s = seed >>> 0;\r
  const rnd = () => {\r
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;\r
    return s / 4294967296;\r
  };\r
  const out: number[] = [];\r
  for (let i = 0; i < n; i++) {\r
    const phrase = 0.55 + 0.45 * Math.sin(i / 9.5) * Math.sin(i / 23 + 1.3);\r
    const pause = i % 37 < 3 ? 0.18 : 1;\r
    out.push(Math.max(0.04, Math.min(1, (0.25 + 0.75 * rnd()) * Math.abs(phrase) * pause)));\r
  }\r
  return out;\r
}\r
\r
const SAMPLE_PEAKS = samplePeaks(640, 18);\r
\r
/** Sample chapters: an invented episode. */\r
const SAMPLE_CHAPTERS: PodcastChapter[] = [\r
  { start: 0, title: 'Cold open: the kettle test' },\r
  { start: 185, title: 'Why mornings decide the day' },\r
  { start: 640, title: 'Designing a shop for slow browsing' },\r
  { start: 1210, title: 'What we got wrong the first year' },\r
  { start: 1795, title: 'Listener question: pricing the small jobs' },\r
  { start: 2290, title: 'One thing to try this week' },\r
];\r
\r
/** Sample transcript: invented people and words. */\r
const SAMPLE_TRANSCRIPT: PodcastTranscriptLine[] = [\r
  { start: 0, speaker: 'Mara', text: 'Welcome back to Field Notes on Making. Before we start, I have to tell you about the kettle test.' },\r
  { start: 42, speaker: 'Oren', text: 'Is this the one where you time how long people stay in the shop while the kettle boils?' },\r
  { start: 96, speaker: 'Mara', text: 'Exactly that. If they are still looking around when it clicks off, the shop is working.' },\r
  { start: 185, speaker: 'Mara', text: 'So, mornings. Most of our customers come in before nine, and they are in no hurry at all.' },\r
  { start: 318, speaker: 'Oren', text: 'Which changes everything about the layout. You are designing for wandering, not for finding.' },\r
  { start: 470, speaker: 'Mara', text: 'Right. The first shelf is the one with no prices on it, just things to pick up and hold.' },\r
  { start: 640, speaker: 'Oren', text: 'Let us talk about the website, because it does the same job before anyone walks through the door.' },\r
  { start: 812, speaker: 'Mara', text: 'The site has one long page, slow photos, and the opening hours in big type at the very top.' },\r
  { start: 1010, speaker: 'Oren', text: 'And it loads in under a second on the bus, which is where people actually look at it.' },\r
  { start: 1210, speaker: 'Mara', text: 'What did we get wrong? We opened at ten for a whole year because that is what shops do.' },\r
  { start: 1460, speaker: 'Oren', text: 'Meanwhile the street was full of people at eight with nowhere to go.' },\r
  { start: 1795, speaker: 'Mara', text: 'A listener asks how to price the small repair jobs. My answer: never below the time it takes to say yes.' },\r
  { start: 2040, speaker: 'Oren', text: 'Put a floor on it and say so on the page. People respect a clear number.' },\r
  { start: 2290, speaker: 'Mara', text: 'One thing to try this week: open thirty minutes earlier and count who comes in.' },\r
  { start: 2410, speaker: 'Oren', text: 'And tell us what happens. That is it from us, see you next week.' },\r
];\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/pp relative isolate overflow-clip grid content-center box-border w-full py-[clamp(48px,8vw,112px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--pp-bg)] text-[color:var(--pp-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--pp-accent:var(--cg-accent,var(--pp-accent-prop,#f08a50))] [--pp-on-accent:var(--cg-accent-text,var(--cg-ink,#1c0d05))] [--pp-ease:cubic-bezier(0.2,0.8,0.2,1)] [--pp-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--pp-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--pp-art:#1a120c] [--pp-art-fg:#f6ede4] data-[theme=dark]:[--pp-bg:var(--cg-bg,#14100d)] data-[theme=dark]:[--pp-fg:var(--cg-fg,#f6ede4)] data-[theme=dark]:[--pp-muted:var(--cg-muted,#b9a898)] data-[theme=dark]:[--pp-card:var(--cg-card,#1d1712)] data-[theme=dark]:[--pp-card-fg:var(--cg-card-fg,var(--pp-fg))] data-[theme=dark]:[--pp-border:var(--cg-border,#3a2e25)] data-[theme=dark]:[--pp-mark:var(--pp-accent)] data-[theme=dark]:[--pp-played:var(--pp-accent)] data-[theme=dark]:[--pp-bar:color-mix(in_oklab,var(--pp-card-fg)_38%,var(--pp-card))] data-[theme=dark]:[--pp-focus:var(--cg-focus,var(--pp-accent))] data-[theme=light]:[--pp-bg:var(--cg-bg,#fbf6f1)] data-[theme=light]:[--pp-fg:var(--cg-fg,#24170e)] data-[theme=light]:[--pp-muted:var(--cg-muted,#6d5b4d)] data-[theme=light]:[--pp-card:var(--cg-card,#ffffff)] data-[theme=light]:[--pp-card-fg:var(--cg-card-fg,var(--pp-fg))] data-[theme=light]:[--pp-border:var(--cg-border,#e8dacd)] data-[theme=light]:[--pp-mark:color-mix(in_oklab,var(--pp-accent)_58%,#000)] data-[theme=light]:[--pp-played:color-mix(in_oklab,var(--pp-accent)_78%,#000)] data-[theme=light]:[--pp-bar:color-mix(in_oklab,var(--pp-card-fg)_24%,var(--pp-card))] data-[theme=light]:[--pp-focus:var(--cg-focus,var(--pp-mark))] [&_*]:box-border",\r
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(55%_45%_at_78%_58%,color-mix(in_oklab,var(--pp-accent)_16%,transparent),transparent_70%),radial-gradient(35%_30%_at_6%_8%,color-mix(in_oklab,var(--pp-accent)_10%,transparent),transparent_70%)] group-data-[decoration=none]/pp:hidden forced-colors:hidden",\r
  inner: "@container w-full max-w-[1180px] mx-auto",\r
  head: "grid gap-y-6 gap-x-10 mb-[clamp(28px,4cqi,48px)] @min-[640px]:grid-cols-[clamp(150px,22cqi,230px)_minmax(0,1fr)] @min-[640px]:items-end",\r
  cover: "relative w-[min(100%,230px)] aspect-square overflow-clip rounded-[22px] bg-[color:var(--pp-art)] @container @min-[640px]:w-full [box-shadow:0_2px_4px_rgb(0_0_0/0.35),0_30px_54px_-26px_rgb(0_0_0/0.65),0_12px_24px_-16px_color-mix(in_oklab,var(--pp-accent)_45%,transparent)] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText] forced-colors:[box-shadow:none]",\r
  img: "absolute inset-0 w-full h-full object-cover",\r
  art: "absolute inset-0 flex flex-col justify-between p-[11cqi] text-[color:var(--pp-art-fg)] [background:radial-gradient(90%_90%_at_0%_100%,color-mix(in_oklab,var(--pp-accent)_55%,var(--pp-art)),var(--pp-art)_72%)] group-data-[decoration=none]/pp:[background:color-mix(in_oklab,var(--pp-accent)_22%,var(--pp-art))] after:content-[''] after:absolute after:inset-0 after:[background:linear-gradient(125deg,color-mix(in_oklab,white_22%,transparent)_0%,transparent_36%)] after:[mix-blend-mode:overlay] after:pointer-events-none before:content-[''] before:absolute before:inset-0 before:[box-shadow:inset_0_0_0_1px_color-mix(in_oklab,white_10%,transparent),inset_0_-40px_50px_-30px_rgb(0_0_0/0.55)] before:pointer-events-none forced-colors:before:hidden forced-colors:after:hidden",\r
  rings: "absolute inset-0 opacity-55 [background:repeating-radial-gradient(circle_at_0%_100%,transparent_0_9cqi,color-mix(in_oklab,var(--pp-accent)_45%,transparent)_9cqi_calc(9cqi_+_1.5px))] group-data-[decoration=none]/pp:hidden forced-colors:hidden",\r
  artShow: "relative [font:600_8cqi/1.15_var(--pp-mono)] tracking-[0.08em] uppercase [overflow-wrap:anywhere]",\r
  artEp: "relative self-end max-w-full [font-family:var(--pp-display)] text-[length:17cqi] font-extrabold leading-[0.9] tracking-[-0.04em] text-right [overflow-wrap:anywhere]",\r
  intro: "min-w-0",\r
  kicker: "flex flex-wrap items-center gap-y-2 gap-x-3.5 mt-0 mx-0 mb-4",\r
  eyebrow: "py-1 px-2.5 border border-dashed border-[color:var(--pp-mark)] rounded-full text-[color:var(--pp-fg)] [font:600_12px/1.3_var(--pp-mono)] tracking-[0.12em] uppercase [overflow-wrap:anywhere] forced-colors:border-[CanvasText]",\r
  show: "text-[color:var(--pp-muted)] [font:600_13px/1.3_var(--pp-mono)] tracking-[0.1em] uppercase [overflow-wrap:anywhere]",\r
  title: "m-0 max-w-[20ch] [font-family:var(--pp-display)] text-[length:clamp(34px,6.2cqi,74px)] font-bold leading-none tracking-[-0.035em] [text-wrap:balance] [overflow-wrap:anywhere]",\r
  meta: "flex flex-wrap gap-y-1 gap-x-0 mt-[18px] mb-0 mx-0 text-[color:var(--pp-muted)] [font:500_14px/1.4_var(--pp-mono)] [&>span+span]:before:content-['·'] [&>span+span]:before:mx-2.5 [&>span+span]:before:text-[color:var(--pp-mark)]",\r
  people: "mt-2.5 mb-0 mx-0 text-[16px] font-semibold [overflow-wrap:anywhere]",\r
  desc: "max-w-[62ch] mt-2.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",\r
  deck: "relative grid gap-[18px] p-[clamp(18px,3cqi,32px)] border border-solid border-[color:var(--pp-border)] rounded-[28px] bg-[color:var(--pp-card)] text-[color:var(--pp-card-fg)] [box-shadow:0_2px_5px_rgb(0_0_0/0.3),0_50px_110px_-56px_rgb(0_0_0/0.78),inset_0_1px_0_color-mix(in_oklab,white_7%,transparent)] forced-colors:border-[CanvasText]",\r
  top: "flex items-center gap-[18px] min-w-0",\r
  play: "grid place-items-center flex-none w-[72px] h-[72px] p-0 border-0 rounded-full [background:radial-gradient(circle_at_32%_26%,color-mix(in_oklab,white_32%,var(--pp-accent)),var(--pp-accent)_68%)] text-[color:var(--pp-on-accent)] cursor-pointer [box-shadow:0_0_0_0_color-mix(in_oklab,var(--pp-accent)_30%,transparent),0_2px_4px_rgb(0_0_0/0.3),0_16px_30px_-14px_color-mix(in_oklab,var(--pp-accent)_65%,transparent),inset_0_1px_0_color-mix(in_oklab,white_30%,transparent)] [transition:transform_.25s_var(--pp-ease),box-shadow_.4s_ease] motion-safe:enabled:hover:[transform:scale(1.06)_translateY(-1px)] group-data-[playing]/pp:[box-shadow:0_0_0_9px_color-mix(in_oklab,var(--pp-accent)_24%,transparent),0_2px_4px_rgb(0_0_0/0.3),0_16px_30px_-14px_color-mix(in_oklab,var(--pp-accent)_65%,transparent),inset_0_1px_0_color-mix(in_oklab,white_30%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-[color:var(--pp-focus)] disabled:[background:color-mix(in_oklab,var(--pp-card-fg)_14%,var(--pp-card))] disabled:text-[color:var(--pp-muted)] disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",\r
  now: "grid gap-1 min-w-0",\r
  onair: "block m-0 text-[color:var(--pp-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",\r
  dot: "inline-block w-[9px] h-[9px] mr-2 border-[1.5px] border-solid border-[color:var(--pp-muted)] rounded-full align-[1px] [transition:background-color_.3s_ease,border-color_.3s_ease] group-data-[playing]/pp:border-[color:var(--pp-accent)] group-data-[playing]/pp:bg-[color:var(--pp-accent)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:group-data-[playing]/pp:border-[CanvasText] forced-colors:group-data-[playing]/pp:bg-[CanvasText]",\r
  chapNow: "text-[color:var(--pp-card-fg)]",\r
  clock: "m-0 [font-family:var(--pp-mono)] tabular-nums [overflow-wrap:anywhere]",\r
  cur: "text-[length:clamp(24px,4cqi,34px)] font-semibold tracking-[-0.02em]",\r
  of: "text-[color:var(--pp-muted)] text-[15px]",\r
  wave: "group/w relative h-[clamp(92px,15cqi,160px)] mt-[26px] overflow-x-clip [overflow-clip-margin:12px] rounded-[14px] [background:linear-gradient(180deg,color-mix(in_oklab,var(--pp-card-fg)_7%,var(--pp-card)),color-mix(in_oklab,var(--pp-card-fg)_2.5%,var(--pp-card)))] [box-shadow:inset_0_2px_10px_rgb(0_0_0/0.3),inset_0_-1px_0_color-mix(in_oklab,white_7%,transparent)] [touch-action:pan-y] has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-offset-8 has-[input:focus-visible]:outline-[color:var(--pp-focus)] forced-colors:[background:Canvas] forced-colors:[box-shadow:none] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",\r
  layerBase: "absolute inset-0 pointer-events-none [fill:var(--pp-bar)] forced-colors:[fill:GrayText]",\r
  layerPlayed: "absolute inset-0 pointer-events-none [fill:var(--pp-played)] [clip-path:inset(0_calc((1_-_var(--pp-p,0))*100%)_0_0)] [filter:drop-shadow(0_0_7px_color-mix(in_oklab,var(--pp-played)_65%,transparent))] forced-colors:[fill:Highlight] forced-colors:[filter:none]",\r
  svg: "block w-full h-full forced-colors:[forced-color-adjust:none]",\r
  tick: "absolute -top-2.5 -bottom-2.5 w-0.5 -ml-px rounded-[1px] bg-[color-mix(in_oklab,var(--pp-card-fg)_55%,var(--pp-card))] pointer-events-none forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",\r
  headLine: "absolute -top-3.5 -bottom-3.5 left-0 w-full pointer-events-none [transform:translateX(calc(var(--pp-p,0)*100%))] before:content-[''] before:absolute before:top-0 before:bottom-0 before:-left-[1.5px] before:w-[3px] before:rounded-[2px] before:bg-[color:var(--pp-card-fg)] after:content-[''] after:absolute after:-top-[5px] after:-left-[7px] after:w-3.5 after:h-3.5 after:rounded-full after:bg-[color:var(--pp-card-fg)] after:[box-shadow:0_0_0_3px_var(--pp-card),0_3px_8px_rgb(0_0_0/0.4),0_0_0_6px_color-mix(in_oklab,var(--pp-accent)_30%,transparent)] forced-colors:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:after:bg-[CanvasText] forced-colors:after:[box-shadow:0_0_0_3px_Canvas]",\r
  ghost: "absolute -top-3.5 -bottom-3.5 left-0 w-full pointer-events-none [transform:translateX(calc(var(--pp-h,0)*100%))] opacity-0 [transition:opacity_.15s_ease] group-data-[hover]/w:opacity-100 motion-reduce:[transition:none] before:content-[''] before:absolute before:top-3.5 before:bottom-3.5 before:-left-px before:w-0.5 before:bg-[color-mix(in_oklab,var(--pp-card-fg)_70%,transparent)]",\r
  ghostTime: "absolute bottom-[calc(100%_-_6px)] left-0 py-[3px] px-2 rounded-md bg-[color:var(--pp-card-fg)] text-[color:var(--pp-card)] [font:600_12px/1.3_var(--pp-mono)] whitespace-nowrap [transform:translateX(calc(var(--pp-h,0)*-100%))] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",\r
  seek: "absolute inset-0 w-full h-full m-0 opacity-0 cursor-pointer [touch-action:pan-y] disabled:cursor-default",\r
  controls: "flex flex-wrap items-center gap-2.5",\r
  btn: "inline-flex items-center justify-center gap-1.5 min-w-11 min-h-11 py-0 px-4 border border-solid border-[color:color-mix(in_oklab,var(--pp-card-fg)_46%,var(--pp-card))] rounded-full bg-transparent text-[color:var(--pp-card-fg)] [font:inherit] text-[14px] font-[650] tabular-nums cursor-pointer [box-shadow:0_1px_2px_rgb(0_0_0/0.18)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] enabled:hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] enabled:hover:[box-shadow:0_8px_18px_-12px_rgb(0_0_0/0.5)] motion-safe:enabled:hover:-translate-y-px focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",\r
  speed: "inline-flex items-center gap-2.5 ml-auto",\r
  speedLabel: "text-[color:var(--pp-muted)] text-[14px]",\r
  select: "inline-flex items-center justify-center min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:color-mix(in_oklab,var(--pp-card-fg)_46%,var(--pp-card))] rounded-full bg-[color:var(--pp-card)] text-[color:var(--pp-card-fg)] [font:inherit] text-[14px] font-[650] tabular-nums cursor-pointer appearance-auto [box-shadow:0_1px_2px_rgb(0_0_0/0.18)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] enabled:hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] enabled:hover:[box-shadow:0_8px_18px_-12px_rgb(0_0_0/0.5)] motion-safe:enabled:hover:-translate-y-px focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",\r
  note: "flex items-start gap-2.5 m-0 py-3 px-3.5 border border-solid border-[color:var(--pp-mark)] rounded-[14px] text-[15px] leading-[1.5] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-0.5 [&>svg]:text-[color:var(--pp-mark)] forced-colors:border-[CanvasText]",\r
  below: "grid gap-y-8 gap-x-10 mt-[clamp(28px,4cqi,44px)] @min-[760px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] @min-[760px]:items-start",\r
  chapters: "min-w-0",\r
  transcript: "min-w-0",\r
  h3: "m-0 text-[color:var(--pp-muted)] [font:600_12px/1.3_var(--pp-mono)] tracking-[0.16em] uppercase",\r
  h3Chap: "m-0 mb-3 text-[color:var(--pp-muted)] [font:600_12px/1.3_var(--pp-mono)] tracking-[0.16em] uppercase",\r
  chapList: "max-h-[30rem] m-0 pt-0 pr-1 pb-0 pl-0 overflow-auto [contain:inline-size] list-none border-t border-solid border-[color:var(--pp-border)]",\r
  chap: "group/c relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3.5 w-full min-h-[52px] pt-3 pr-2.5 pb-3 pl-4 border-0 border-b border-solid border-[color:var(--pp-border)] bg-transparent text-[color:var(--pp-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.2s_ease] hover:bg-[color-mix(in_oklab,var(--pp-fg)_5%,transparent)] aria-[current=true]:bg-[color-mix(in_oklab,var(--pp-accent)_9%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-[color:var(--pp-focus)] before:content-[''] before:absolute before:left-0 before:top-2.5 before:bottom-2.5 before:w-[3px] before:rounded-[2px] before:bg-[color:var(--pp-mark)] before:[transform:scaleY(0)] before:[transition:transform_.3s_var(--pp-ease)] aria-[current=true]:before:[transform:scaleY(1)] motion-reduce:[transition:none] motion-reduce:before:[transition:none] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:aria-[current=true]:outline-2 forced-colors:aria-[current=true]:outline-solid forced-colors:aria-[current=true]:-outline-offset-2 forced-colors:aria-[current=true]:outline-[Highlight]",\r
  chapN: "inline-grid place-items-center w-[26px] h-[26px] rounded-full bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] text-[color:var(--pp-muted)] [font:600_12px/1.3_var(--pp-mono)] [transition:background-color_.25s_ease,color_.25s_ease,box-shadow_.25s_ease] group-aria-[current=true]/c:bg-[color:var(--pp-accent)] group-aria-[current=true]/c:text-[color:var(--pp-on-accent)] group-aria-[current=true]/c:[box-shadow:0_6px_14px_-8px_color-mix(in_oklab,var(--pp-accent)_70%,transparent)] motion-reduce:[transition:none] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] forced-colors:bg-[Canvas] forced-colors:group-aria-[current=true]/c:bg-[Highlight] forced-colors:group-aria-[current=true]/c:text-[HighlightText]",\r
  chapTitle: "text-[15px] leading-[1.4] [overflow-wrap:anywhere] group-aria-[current=true]/c:font-bold",\r
  chapTime: "text-[color:var(--pp-muted)] [font:500_13px/1.3_var(--pp-mono)] tabular-nums",\r
  trHead: "flex flex-wrap items-center justify-between gap-y-2 gap-x-4 mb-3",\r
  follow: "group/f inline-flex items-center justify-center gap-2.5 min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:color-mix(in_oklab,var(--pp-card-fg)_46%,var(--pp-card))] rounded-full bg-transparent text-[color:var(--pp-card-fg)] [font:inherit] text-[14px] font-[650] cursor-pointer [box-shadow:0_1px_2px_rgb(0_0_0/0.18)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] hover:[box-shadow:0_8px_18px_-12px_rgb(0_0_0/0.5)] motion-safe:hover:-translate-y-px focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText]",\r
  followBox: "relative flex-none w-4 h-4 border-[1.5px] border-solid border-current rounded-[4px] group-aria-pressed/f:border-[color:var(--pp-mark)] group-aria-pressed/f:bg-[color:var(--pp-mark)] group-aria-pressed/f:after:content-[''] group-aria-pressed/f:after:absolute group-aria-pressed/f:after:left-1 group-aria-pressed/f:after:top-[0.5px] group-aria-pressed/f:after:w-[5px] group-aria-pressed/f:after:h-[9px] group-aria-pressed/f:after:border-solid group-aria-pressed/f:after:border-[color:var(--pp-card)] group-aria-pressed/f:after:[border-width:0_2px_2px_0] group-aria-pressed/f:after:[transform:rotate(45deg)] forced-colors:[forced-color-adjust:none] forced-colors:border-[ButtonText] forced-colors:group-aria-pressed/f:border-[ButtonText] forced-colors:group-aria-pressed/f:bg-[ButtonText] forced-colors:group-aria-pressed/f:after:border-[ButtonFace]",\r
  box: "relative max-h-[clamp(280px,52vh,460px)] overflow-auto [contain:inline-size] border border-solid border-[color:var(--pp-border)] rounded-[20px] bg-[color:var(--pp-card)] text-[color:var(--pp-card-fg)] [box-shadow:0_2px_4px_rgb(0_0_0/0.22),0_30px_60px_-36px_rgb(0_0_0/0.6)] forced-colors:border-[CanvasText]",\r
  lines: "m-0 p-2 list-none",\r
  line: "group/l",\r
  lineBtn: "group/lb relative grid grid-cols-[4.2em_minmax(0,1fr)] gap-3.5 w-full min-h-11 py-3 px-3.5 border-0 rounded-[14px] bg-transparent text-[color:var(--pp-card-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.25s_ease,color_.25s_ease] group-data-[state=past]/l:text-[color:color-mix(in_oklab,var(--pp-card-fg)_72%,var(--pp-card))] hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_6%,var(--pp-card))] aria-[current=true]:bg-[color-mix(in_oklab,var(--pp-accent)_16%,var(--pp-card))] aria-[current=true]:text-[color:var(--pp-card-fg)] aria-[current=true]:hover:bg-[color-mix(in_oklab,var(--pp-accent)_20%,var(--pp-card))] aria-[current=true]:before:content-[''] aria-[current=true]:before:absolute aria-[current=true]:before:left-0 aria-[current=true]:before:top-3 aria-[current=true]:before:bottom-3 aria-[current=true]:before:w-[3px] aria-[current=true]:before:rounded-[2px] aria-[current=true]:before:bg-[color:var(--pp-mark)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-[color:var(--pp-focus)] motion-reduce:[transition:none] forced-colors:before:[forced-color-adjust:none] forced-colors:aria-[current=true]:before:bg-[CanvasText] forced-colors:aria-[current=true]:outline-2 forced-colors:aria-[current=true]:outline-solid forced-colors:aria-[current=true]:-outline-offset-2 forced-colors:aria-[current=true]:outline-[Highlight]",\r
  lineTime: "pt-0.5 text-[color:var(--pp-muted)] [font:500_13px/1.4_var(--pp-mono)] tabular-nums group-aria-[current=true]/lb:text-[color:var(--pp-card-fg)] group-aria-[current=true]/lb:font-bold",\r
  lineBody: "grid gap-0.5 min-w-0",\r
  speaker: "inline-block py-0.5 px-[9px] rounded-full bg-[color-mix(in_oklab,var(--pp-accent)_16%,transparent)] text-[color:var(--pp-mark)] text-[12px] font-bold tracking-[0.02em] [overflow-wrap:anywhere] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]",\r
  lineText: "text-[16px] leading-[1.55] [overflow-wrap:anywhere]",\r
  hint: "mt-2.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[13px] leading-[1.45]",\r
  empty: "m-0 py-6 px-[18px] border border-dashed border-[color:var(--pp-border)] rounded-2xl text-[color:var(--pp-muted)] text-[15px]",\r
  sr: "sr-only",\r
};\r
\r
const PLAY_EVENT = 'cg-podcast-player:play';\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const MAX_BARS = 112;\r
\r
const clock = (sec: number) => {\r
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));\r
  const h = Math.floor(t / 3600);\r
  const m = Math.floor((t % 3600) / 60);\r
  const s = t % 60;\r
  return (h > 0 ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');\r
};\r
const spoken = (sec: number) => {\r
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));\r
  const h = Math.floor(t / 3600);\r
  const m = Math.floor((t % 3600) / 60);\r
  const s = t % 60;\r
  const parts: string[] = [];\r
  if (h) parts.push(h + (h === 1 ? ' hour' : ' hours'));\r
  if (m) parts.push(m + (m === 1 ? ' minute' : ' minutes'));\r
  if (s || parts.length === 0) parts.push(s + (s === 1 ? ' second' : ' seconds'));\r
  return parts.join(' ');\r
};\r
/** Index of the last item that starts at or before t (items sorted by start), -1 if none. */\r
const activeIndex = (items: { start: number }[], t: number) => {\r
  let at = -1;\r
  for (let i = 0; i < items.length; i++) {\r
    if ((items[i]?.start ?? Infinity) <= t + 0.001) at = i;\r
    else break;\r
  }\r
  return at;\r
};\r
/** Downsample to at most \`max\` bars by taking each bucket's peak, then normalise to 0–1. */\r
const toBars = (peaks: number[], max: number) => {\r
  const clean = peaks.map((p) => (Number.isFinite(p) ? Math.max(0, Math.abs(p)) : 0));\r
  const n = Math.min(clean.length, max);\r
  const out: number[] = [];\r
  for (let i = 0; i < n; i++) {\r
    const a = Math.floor((i * clean.length) / n);\r
    const b = Math.max(a + 1, Math.floor(((i + 1) * clean.length) / n));\r
    let v = 0;\r
    for (let j = a; j < b; j++) v = Math.max(v, clean[j] ?? 0);\r
    out.push(v);\r
  }\r
  const top = Math.max(...out, 0);\r
  return top > 0 ? out.map((v) => v / top) : out;\r
};\r
\r
const ICON = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;\r
\r
export default function PodcastPlayer({\r
  eyebrow = 'Sample episode',\r
  show = 'Field Notes on Making',\r
  episode = 'Episode 18',\r
  title = 'Designing for slow mornings',\r
  people = 'Mara Quint and Oren Vale (sample hosts)',\r
  description = 'Why the first hour of the day shapes a small shop, its website and its prices. An invented episode to show the player: no real audio is attached.',\r
  date = 'March 4, 2026',\r
  cover,\r
  src,\r
  duration,\r
  peaks = SAMPLE_PEAKS,\r
  chapters = SAMPLE_CHAPTERS,\r
  transcript = SAMPLE_TRANSCRIPT,\r
  speeds = [0.75, 1, 1.25, 1.5, 1.75, 2],\r
  unavailableText = 'Audio not available in this sample. Chapters and transcript still work: pick one to move through the episode.',\r
  height,\r
  theme = 'dark',\r
  accent = '#F08A50',\r
  decoration = 'default',\r
  className = '',\r
}: PodcastPlayerProps) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const seekId = uid + '-seek';\r
  const speedId = uid + '-speed';\r
  const noteId = uid + '-note';\r
  const trId = uid + '-tr';\r
\r
  const lines = useMemo(() => transcript.filter((l) => l.text.trim() !== '').slice().sort((a, b) => a.start - b.start), [transcript]);\r
  const chaps = useMemo(() => chapters.filter((c) => c.title.trim() !== '').slice().sort((a, b) => a.start - b.start), [chapters]);\r
  const bars = useMemo(() => toBars(peaks, MAX_BARS), [peaks]);\r
  const speedList = speeds.length ? speeds : [1];\r
\r
  const [time, setTime] = useState(0);\r
  const [playing, setPlaying] = useState(false);\r
  const [rate, setRate] = useState(speedList.includes(1) ? 1 : speedList[0] ?? 1);\r
  // Media facts are stored with the src they belong to, so a new src starts clean without an effect.\r
  const [media, setMedia] = useState<{ src: string; dur: number } | null>(null);\r
  const [failedSrc, setFailedSrc] = useState<string | null>(null);\r
  const [follow, setFollow] = useState(true);\r
  const [rover, setRover] = useState(0);\r
  const [reduced, setReduced] = useState(false);\r
\r
  const rootRef = useRef<HTMLElement>(null);\r
  const audioRef = useRef<HTMLAudioElement>(null);\r
  const waveRef = useRef<HTMLDivElement>(null);\r
  const ghostTextRef = useRef<HTMLSpanElement>(null);\r
  const boxRef = useRef<HTMLDivElement>(null);\r
  const listRef = useRef<HTMLOListElement>(null);\r
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const engaged = useRef(false);\r
\r
  const hasSrc = !!src;\r
  const failed = hasSrc && failedSrc === src;\r
  const hasAudio = hasSrc && !failed;\r
  const lastStart = Math.max(lines[lines.length - 1]?.start ?? 0, chaps[chaps.length - 1]?.start ?? 0);\r
  const fallbackDur = duration && duration > 0 ? duration : lastStart > 0 ? lastStart + 60 : 0;\r
  const dur = media && media.src === src && media.dur > 0 ? media.dur : fallbackDur;\r
  const at = Math.min(time, dur || time);\r
  const lineAt = activeIndex(lines, at);\r
  const chapAt = activeIndex(chaps, at);\r
  const roverAt = Math.min(rover, Math.max(0, lines.length - 1));\r
\r
  const exactTime = () => {\r
    const a = audioRef.current;\r
    return a && hasAudio && Number.isFinite(a.currentTime) ? a.currentTime : time;\r
  };\r
  const paint = (t: number) => {\r
    rootRef.current?.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, Math.max(0, t / dur)) : 0));\r
  };\r
\r
  // Reduced motion, live.\r
  useEffect(() => {\r
    const mq = window.matchMedia(MOTION);\r
    const on = () => setReduced(mq.matches);\r
    on();\r
    mq.addEventListener('change', on);\r
    return () => mq.removeEventListener('change', on);\r
  }, []);\r
\r
  // One player at a time across every instance on the page.\r
  useEffect(() => {\r
    const onOther = (e: Event) => {\r
      const other: unknown = e instanceof CustomEvent ? e.detail : null;\r
      const own = audioRef.current;\r
      if (own && other !== own && !own.paused) own.pause();\r
    };\r
    window.addEventListener(PLAY_EVENT, onOther);\r
    return () => window.removeEventListener(PLAY_EVENT, onOther);\r
  }, []);\r
\r
  // Keep the waveform fill in step when time or length change (paused, seeking, no audio).\r
  useLayoutEffect(() => {\r
    paint(exactTime());\r
  });\r
\r
  // While playing: move the fill every frame through a CSS variable (never setState per frame).\r
  // Runs only when on screen, the tab is visible and motion is allowed.\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    const audio = audioRef.current;\r
    if (!playing || reduced || !root || !audio) return undefined;\r
    let raf = 0;\r
    let onScreen = true;\r
    const tick = () => {\r
      root.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, audio.currentTime / dur) : 0));\r
      raf = requestAnimationFrame(tick);\r
    };\r
    const stop = () => {\r
      cancelAnimationFrame(raf);\r
      raf = 0;\r
    };\r
    const start = () => {\r
      if (!raf && onScreen && document.visibilityState === 'visible') raf = requestAnimationFrame(tick);\r
    };\r
    const io = new IntersectionObserver((entries) => {\r
      onScreen = entries.some((e) => e.isIntersecting);\r
      if (onScreen) start();\r
      else stop();\r
    });\r
    io.observe(root);\r
    const onVis = () => (document.visibilityState === 'visible' ? start() : stop());\r
    document.addEventListener('visibilitychange', onVis);\r
    start();\r
    return () => {\r
      stop();\r
      io.disconnect();\r
      document.removeEventListener('visibilitychange', onVis);\r
    };\r
  }, [playing, reduced, dur]);\r
\r
  // Speed applies to the element (and survives a new src).\r
  useEffect(() => {\r
    const a = audioRef.current;\r
    if (!a) return;\r
    a.defaultPlaybackRate = rate;\r
    a.playbackRate = rate;\r
  }, [rate, src]);\r
\r
  // The transcript follows the current line inside its own box only (never scrolls the page).\r
  useEffect(() => {\r
    const box = boxRef.current;\r
    const li = lineAt >= 0 ? lineRefs.current[lineAt]?.parentElement : null;\r
    if (!follow || !engaged.current || !box || !li) return;\r
    const top = Math.max(0, li.offsetTop - box.clientHeight * 0.28);\r
    if (Math.abs(box.scrollTop - top) < 2) return;\r
    if (typeof box.scrollTo === 'function') box.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });\r
    else box.scrollTop = top;\r
  }, [lineAt, follow, reduced]);\r
\r
  // Keyboard entry point of the transcript tracks the current line while focus is elsewhere.\r
  useEffect(() => {\r
    if (lineAt < 0) return;\r
    if (listRef.current?.contains(document.activeElement)) return;\r
    setRover(lineAt);\r
  }, [lineAt]);\r
\r
  // Stop the media when the component goes away.\r
  useEffect(() => {\r
    const a = audioRef.current;\r
    return () => a?.pause();\r
  }, []);\r
\r
  const seek = (to: number) => {\r
    const t = Math.max(0, dur > 0 ? Math.min(dur, to) : to);\r
    engaged.current = true;\r
    const a = audioRef.current;\r
    if (a && hasAudio) {\r
      try {\r
        a.currentTime = t;\r
      } catch {\r
        // Not seekable yet: the position still moves on screen.\r
      }\r
    }\r
    setTime(t);\r
    paint(t);\r
  };\r
\r
  const toggle = () => {\r
    const a = audioRef.current;\r
    if (!a || !hasAudio) return;\r
    engaged.current = true;\r
    if (a.paused) {\r
      if (dur > 0 && a.currentTime >= dur - 0.25) a.currentTime = 0;\r
      a.play().catch(() => {});\r
    } else a.pause();\r
  };\r
\r
  const onTimeUpdate = (e: SyntheticEvent<HTMLAudioElement>) => {\r
    const t = e.currentTarget.currentTime;\r
    // The label and the transcript need whole seconds: render at most once a second.\r
    if (Math.floor(t) !== Math.floor(time)) setTime(t);\r
    if (reduced || !playing) paint(t);\r
  };\r
  const onMeta = (e: SyntheticEvent<HTMLAudioElement>) => {\r
    const d = e.currentTarget.duration;\r
    if (src && Number.isFinite(d) && d > 0) setMedia({ src, dur: d });\r
  };\r
  const onPlay = (e: SyntheticEvent<HTMLAudioElement>) => {\r
    setPlaying(true);\r
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));\r
  };\r
\r
  const onSeekKey = (e: KeyboardEvent<HTMLInputElement>) => {\r
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 };\r
    let to: number | null = null;\r
    const step = steps[e.key];\r
    if (step !== undefined) to = exactTime() + step;\r
    else if (e.key === 'Home') to = 0;\r
    else if (e.key === 'End') to = dur;\r
    if (to === null) return;\r
    e.preventDefault();\r
    seek(to);\r
  };\r
\r
  // Hover preview on the waveform (mouse and pen): CSS variable and text through refs, no re-render.\r
  const onWaveMove = (e: PointerEvent<HTMLDivElement>) => {\r
    const w = waveRef.current;\r
    if (!w || e.pointerType === 'touch' || dur <= 0) return;\r
    const r = w.getBoundingClientRect();\r
    const f = r.width > 0 ? Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) : 0;\r
    w.style.setProperty('--pp-h', String(f));\r
    w.setAttribute('data-hover', '');\r
    if (ghostTextRef.current) ghostTextRef.current.textContent = clock(f * dur);\r
  };\r
  const onWaveLeave = () => {\r
    waveRef.current?.removeAttribute('data-hover');\r
  };\r
\r
  const stopFollowing = () => {\r
    if (follow) setFollow(false);\r
  };\r
  const reveal = (el: HTMLElement | null | undefined) => {\r
    const box = boxRef.current;\r
    if (!box || !el) return;\r
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 8;\r
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8;\r
  };\r
  const onLinesKey = (e: KeyboardEvent<HTMLOListElement>) => {\r
    const n = lines.length;\r
    if (!n) return;\r
    const di = e.target instanceof HTMLElement ? e.target.getAttribute('data-i') : null;\r
    const cur = di ? Number(di) : roverAt;\r
    let next = -1;\r
    if (e.key === 'ArrowDown') next = Math.min(n - 1, cur + 1);\r
    else if (e.key === 'ArrowUp') next = Math.max(0, cur - 1);\r
    else if (e.key === 'Home') next = 0;\r
    else if (e.key === 'End') next = n - 1;\r
    if (next < 0) return;\r
    e.preventDefault();\r
    stopFollowing();\r
    setRover(next);\r
    const b = lineRefs.current[next];\r
    b?.focus({ preventScroll: true });\r
    reveal(b?.parentElement);\r
  };\r
  const pickLine = (i: number) => {\r
    const l = lines[i];\r
    if (!l) return;\r
    setRover(i);\r
    setFollow(true);\r
    seek(l.start);\r
  };\r
  const pickChapter = (c: PodcastChapter) => {\r
    setFollow(true);\r
    seek(c.start);\r
  };\r
\r
  const vars = { '--pp-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const nowChapter = chapAt >= 0 ? chaps[chapAt] : undefined;\r
  const W = Math.max(1, bars.length) * 4;\r
  const barRects = bars.map((v, i) => {\r
    const h = 6 + v * 88;\r
    return <rect key={i} x={i * 4 + 0.7} y={50 - h / 2} width={2.6} height={h} rx={1.3} />;\r
  });\r
  const wave = (\r
    <svg className={C.svg} viewBox={'0 0 ' + W + ' 100'} preserveAspectRatio="none" aria-hidden="true" focusable="false">\r
      {bars.length ? barRects : <rect x={0} y={49} width={W} height={2} />}\r
    </svg>\r
  );\r
\r
  return (\r
    <section ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-playing={playing || undefined} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : show || 'Podcast episode'}>\r
      <div className={C.glow} aria-hidden="true" />\r
      <div className={C.inner}>\r
        <header className={C.head}>\r
          <div className={C.cover} aria-hidden={cover ? undefined : true}>\r
            {cover ? (\r
              <img className={C.img} src={cover} alt={show ? 'Cover of ' + show : ''} loading="lazy" decoding="async" />\r
            ) : (\r
              <span className={C.art}>\r
                <span className={C.rings} />\r
                <span className={C.artShow}>{show}</span>\r
                <span className={C.artEp}>{episode}</span>\r
              </span>\r
            )}\r
          </div>\r
          <div className={C.intro}>\r
            <p className={C.kicker}>\r
              {eyebrow && <span className={C.eyebrow}>{eyebrow}</span>}\r
              {show && <span className={C.show}>{show}</span>}\r
            </p>\r
            {title && (\r
              <h2 id={titleId} className={C.title}>\r
                {title}\r
              </h2>\r
            )}\r
            <p className={C.meta}>\r
              {episode && <span>{episode}</span>}\r
              {date && <span>{date}</span>}\r
              {dur > 0 && <span>{clock(dur)}</span>}\r
            </p>\r
            {people && <p className={C.people}>{people}</p>}\r
            {description && <p className={C.desc}>{description}</p>}\r
          </div>\r
        </header>\r
\r
        <div className={C.deck}>\r
          {hasSrc && (\r
            <audio\r
              ref={audioRef}\r
              src={src}\r
              preload="metadata"\r
              onPlay={onPlay}\r
              onPause={() => setPlaying(false)}\r
              onEnded={(e) => {\r
                setPlaying(false);\r
                setTime(e.currentTarget.currentTime);\r
              }}\r
              onTimeUpdate={onTimeUpdate}\r
              onSeeked={(e) => setTime(e.currentTarget.currentTime)}\r
              onLoadedMetadata={onMeta}\r
              onDurationChange={onMeta}\r
              onError={() => {\r
                setPlaying(false);\r
                setFailedSrc(src ?? null);\r
              }}\r
            />\r
          )}\r
          <div className={C.top}>\r
            <button type="button" className={C.play} onClick={toggle} disabled={!hasAudio} aria-describedby={hasAudio ? undefined : noteId}>\r
              {playing ? (\r
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">\r
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />\r
                </svg>\r
              ) : (\r
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">\r
                  <path d="M8 4.8v14.4L19.2 12z" fill="currentColor" />\r
                </svg>\r
              )}\r
              <span className={C.sr}>{playing ? 'Pause' : 'Play'}</span>\r
            </button>\r
            <div className={C.now}>\r
              <p className={C.onair}>\r
                <span className={C.dot} aria-hidden="true" />\r
                {playing ? 'Playing' : hasAudio ? 'Paused' : failed ? 'Audio failed to load' : 'No audio'}\r
                {nowChapter && (\r
                  <span className={C.chapNow}>\r
                    {' '}\r
                    · Chapter {chapAt + 1}: {nowChapter.title}\r
                  </span>\r
                )}\r
              </p>\r
              <p className={C.clock}>\r
                <span className={C.cur}>{clock(at)}</span>\r
                <span className={C.of}> / {clock(dur)}</span>\r
              </p>\r
            </div>\r
          </div>\r
\r
          <div ref={waveRef} className={C.wave} onPointerMove={onWaveMove} onPointerLeave={onWaveLeave}>\r
            <div className={C.layerBase}>{wave}</div>\r
            <div className={C.layerPlayed}>{wave}</div>\r
            {dur > 0 &&\r
              chaps.map((c, i) =>\r
                c.start > 0 && c.start < dur ? <span key={i} className={C.tick} style={{ left: (c.start / dur) * 100 + '%' }} aria-hidden="true" /> : null,\r
              )}\r
            <span className={C.headLine} aria-hidden="true" />\r
            <span className={C.ghost} aria-hidden="true">\r
              <span ref={ghostTextRef} className={C.ghostTime} />\r
            </span>\r
            <label htmlFor={seekId} className={C.sr}>\r
              Position in episode\r
            </label>\r
            <input\r
              id={seekId}\r
              className={C.seek}\r
              type="range"\r
              min={0}\r
              max={dur > 0 ? dur : 1}\r
              step="any"\r
              value={dur > 0 ? at : 0}\r
              disabled={dur <= 0}\r
              aria-valuetext={spoken(at) + ' of ' + spoken(dur)}\r
              onChange={(e) => seek(Number(e.target.value))}\r
              onKeyDown={onSeekKey}\r
            />\r
          </div>\r
\r
          <div className={C.controls}>\r
            <button type="button" className={C.btn} onClick={() => seek(exactTime() - 15)} disabled={dur <= 0} aria-label="Back 15 seconds">\r
              <svg {...ICON}>\r
                <path d="M4 12a8 8 0 1 0 2.6-5.9" />\r
                <path d="M4 3.5V8h4.5" />\r
              </svg>\r
              <span aria-hidden="true">15</span>\r
            </button>\r
            <button type="button" className={C.btn} onClick={() => seek(exactTime() + 30)} disabled={dur <= 0} aria-label="Forward 30 seconds">\r
              <span aria-hidden="true">30</span>\r
              <svg {...ICON}>\r
                <path d="M20 12a8 8 0 1 1-2.6-5.9" />\r
                <path d="M20 3.5V8h-4.5" />\r
              </svg>\r
            </button>\r
            <span className={C.speed}>\r
              <label htmlFor={speedId} className={C.speedLabel}>\r
                Speed\r
              </label>\r
              <select id={speedId} className={C.select} value={rate} onChange={(e) => setRate(Number(e.target.value))} disabled={!hasAudio}>\r
                {speedList.map((s) => (\r
                  <option key={s} value={s}>\r
                    {s + '×'}\r
                  </option>\r
                ))}\r
              </select>\r
            </span>\r
          </div>\r
\r
          {!hasAudio && (\r
            <p id={noteId} className={C.note} role="status">\r
              <svg {...ICON} width={18} height={18}>\r
                <circle cx="12" cy="12" r="9" />\r
                <path d="M12 8v5M12 16.5v.01" />\r
              </svg>\r
              {failed ? 'This episode could not be loaded. Chapters and transcript still work.' : unavailableText}\r
            </p>\r
          )}\r
        </div>\r
\r
        <div className={C.below}>\r
          <div className={C.chapters}>\r
            <h3 className={C.h3Chap}>Chapters</h3>\r
            {chaps.length === 0 ? (\r
              <p className={C.empty}>No chapters for this episode.</p>\r
            ) : (\r
              <ol className={C.chapList}>\r
                {chaps.map((c, i) => (\r
                  <li key={i}>\r
                    <button type="button" className={C.chap} aria-current={i === chapAt ? 'true' : undefined} onClick={() => pickChapter(c)}>\r
                      <span className={C.chapN} aria-hidden="true">\r
                        {String(i + 1).padStart(2, '0')}\r
                      </span>\r
                      <span className={C.chapTitle}>{c.title}</span>\r
                      <span className={C.chapTime}>{clock(c.start)}</span>\r
                    </button>\r
                  </li>\r
                ))}\r
              </ol>\r
            )}\r
          </div>\r
\r
          <div className={C.transcript}>\r
            <div className={C.trHead}>\r
              <h3 id={trId} className={C.h3}>\r
                Transcript\r
              </h3>\r
              {lines.length > 0 && (\r
                <button type="button" className={C.follow} aria-pressed={follow} onClick={() => setFollow((f) => !f)}>\r
                  <span className={C.followBox} aria-hidden="true" />\r
                  Follow playback\r
                </button>\r
              )}\r
            </div>\r
            {lines.length === 0 ? (\r
              <p className={C.empty}>No transcript for this episode.</p>\r
            ) : (\r
              <div\r
                ref={boxRef}\r
                className={C.box}\r
                onWheel={stopFollowing}\r
                onTouchMove={stopFollowing}\r
                onPointerDown={(e) => {\r
                  if (e.target === e.currentTarget) stopFollowing();\r
                }}\r
              >\r
                <ol ref={listRef} className={C.lines} aria-labelledby={trId} onKeyDown={onLinesKey}>\r
                  {lines.map((l, i) => (\r
                    <li key={i} className={C.line} data-state={i === lineAt ? 'now' : i < lineAt ? 'past' : undefined}>\r
                      <button\r
                        type="button"\r
                        ref={(el) => {\r
                          lineRefs.current[i] = el;\r
                        }}\r
                        data-i={i}\r
                        tabIndex={i === roverAt ? 0 : -1}\r
                        className={C.lineBtn}\r
                        aria-current={i === lineAt ? 'true' : undefined}\r
                        onClick={() => pickLine(i)}\r
                      >\r
                        <span className={C.lineTime}>{clock(l.start)}</span>\r
                        <span className={C.lineBody}>\r
                          {l.speaker && <span className={C.speaker}>{l.speaker}</span>}\r
                          <span className={C.lineText}>{l.text}</span>\r
                        </span>\r
                      </button>\r
                    </li>\r
                  ))}\r
                </ol>\r
              </div>\r
            )}\r
            {lines.length > 0 && <p className={C.hint}>Up and Down arrows move through the lines. Enter jumps there.</p>}\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};