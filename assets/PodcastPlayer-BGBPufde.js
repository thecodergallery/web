var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type SyntheticEvent } from 'react';

export interface PodcastChapter {
  /** Start time in seconds. */
  start: number;
  title: string;
}

export interface PodcastTranscriptLine {
  /** Start time in seconds. */
  start: number;
  speaker?: string;
  text: string;
}

/**
 * PodcastPlayer — an episode section around a native <audio>: a big copper
 * waveform drawn from peak data that fills as it plays, skip back 15 / forward
 * 30, playback speed, chapters, and a transcript that lights up line by line
 * and follows along inside its own box. Works without audio: chapters and
 * transcript stay readable and seekable. One player plays at a time across the
 * page. Zero dependencies besides React.
 */
export interface PodcastPlayerProps {
  /** Small label above the show name. */
  eyebrow?: string;
  /** Name of the show. */
  show?: string;
  /** Episode label, e.g. 'Episode 18'. Also printed on the drawn cover. */
  episode?: string;
  /** Episode title (names the section landmark). */
  title?: string;
  /** Hosts and guests line. */
  people?: string;
  /** Short episode description. */
  description?: string;
  /** Display date, e.g. 'March 4, 2026' (plain text, so server and client match). */
  date?: string;
  /** Cover image. Without one the cover is drawn with CSS. */
  cover?: string;
  /** Audio file. Without one the player says so and the rest still works. */
  src?: string;
  /** Length in seconds, used until the audio's own length is known (and when there is no audio). */
  duration?: number;
  /** Waveform peaks, 0–1, any length (downsampled to bars). Defaults to sample peaks. */
  peaks?: number[];
  chapters?: PodcastChapter[];
  transcript?: PodcastTranscriptLine[];
  /** Playback speeds offered. */
  speeds?: number[];
  /** Shown in place of the player controls when there is no src. */
  unavailableText?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  className?: string;
}

/** Deterministic, speech-like sample peaks (no Math.random), computed once. */
function samplePeaks(n: number, seed: number): number[] {
  let s = seed >>> 0;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const phrase = 0.55 + 0.45 * Math.sin(i / 9.5) * Math.sin(i / 23 + 1.3);
    const pause = i % 37 < 3 ? 0.18 : 1;
    out.push(Math.max(0.04, Math.min(1, (0.25 + 0.75 * rnd()) * Math.abs(phrase) * pause)));
  }
  return out;
}

const SAMPLE_PEAKS = samplePeaks(640, 18);

/** Sample chapters: an invented episode. */
const SAMPLE_CHAPTERS: PodcastChapter[] = [
  { start: 0, title: 'Cold open: the kettle test' },
  { start: 185, title: 'Why mornings decide the day' },
  { start: 640, title: 'Designing a shop for slow browsing' },
  { start: 1210, title: 'What we got wrong the first year' },
  { start: 1795, title: 'Listener question: pricing the small jobs' },
  { start: 2290, title: 'One thing to try this week' },
];

/** Sample transcript: invented people and words. */
const SAMPLE_TRANSCRIPT: PodcastTranscriptLine[] = [
  { start: 0, speaker: 'Mara', text: 'Welcome back to Field Notes on Making. Before we start, I have to tell you about the kettle test.' },
  { start: 42, speaker: 'Oren', text: 'Is this the one where you time how long people stay in the shop while the kettle boils?' },
  { start: 96, speaker: 'Mara', text: 'Exactly that. If they are still looking around when it clicks off, the shop is working.' },
  { start: 185, speaker: 'Mara', text: 'So, mornings. Most of our customers come in before nine, and they are in no hurry at all.' },
  { start: 318, speaker: 'Oren', text: 'Which changes everything about the layout. You are designing for wandering, not for finding.' },
  { start: 470, speaker: 'Mara', text: 'Right. The first shelf is the one with no prices on it, just things to pick up and hold.' },
  { start: 640, speaker: 'Oren', text: 'Let us talk about the website, because it does the same job before anyone walks through the door.' },
  { start: 812, speaker: 'Mara', text: 'The site has one long page, slow photos, and the opening hours in big type at the very top.' },
  { start: 1010, speaker: 'Oren', text: 'And it loads in under a second on the bus, which is where people actually look at it.' },
  { start: 1210, speaker: 'Mara', text: 'What did we get wrong? We opened at ten for a whole year because that is what shops do.' },
  { start: 1460, speaker: 'Oren', text: 'Meanwhile the street was full of people at eight with nowhere to go.' },
  { start: 1795, speaker: 'Mara', text: 'A listener asks how to price the small repair jobs. My answer: never below the time it takes to say yes.' },
  { start: 2040, speaker: 'Oren', text: 'Put a floor on it and say so on the page. People respect a clear number.' },
  { start: 2290, speaker: 'Mara', text: 'One thing to try this week: open thirty minutes earlier and count who comes in.' },
  { start: 2410, speaker: 'Oren', text: 'And tell us what happens. That is it from us, see you next week.' },
];

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/pp relative isolate overflow-clip grid content-center box-border w-full py-[clamp(48px,8vw,112px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--pp-bg)] text-[color:var(--pp-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--pp-accent:var(--cg-accent,var(--pp-accent-prop,#f08a50))] [--pp-on-accent:var(--cg-accent-text,var(--cg-ink,#1c0d05))] [--pp-ease:cubic-bezier(0.2,0.8,0.2,1)] [--pp-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--pp-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--pp-art:#1a120c] [--pp-art-fg:#f6ede4] data-[theme=dark]:[--pp-bg:var(--cg-bg,#14100d)] data-[theme=dark]:[--pp-fg:var(--cg-fg,#f6ede4)] data-[theme=dark]:[--pp-muted:var(--cg-muted,#b9a898)] data-[theme=dark]:[--pp-card:var(--cg-card,#1d1712)] data-[theme=dark]:[--pp-card-fg:var(--cg-card-fg,var(--pp-fg))] data-[theme=dark]:[--pp-border:var(--cg-border,#3a2e25)] data-[theme=dark]:[--pp-mark:var(--pp-accent)] data-[theme=dark]:[--pp-played:var(--pp-accent)] data-[theme=dark]:[--pp-bar:color-mix(in_oklab,var(--pp-card-fg)_38%,var(--pp-card))] data-[theme=dark]:[--pp-focus:var(--cg-focus,var(--pp-accent))] data-[theme=light]:[--pp-bg:var(--cg-bg,#fbf6f1)] data-[theme=light]:[--pp-fg:var(--cg-fg,#24170e)] data-[theme=light]:[--pp-muted:var(--cg-muted,#6d5b4d)] data-[theme=light]:[--pp-card:var(--cg-card,#ffffff)] data-[theme=light]:[--pp-card-fg:var(--cg-card-fg,var(--pp-fg))] data-[theme=light]:[--pp-border:var(--cg-border,#e8dacd)] data-[theme=light]:[--pp-mark:color-mix(in_oklab,var(--pp-accent)_58%,#000)] data-[theme=light]:[--pp-played:color-mix(in_oklab,var(--pp-accent)_78%,#000)] data-[theme=light]:[--pp-bar:color-mix(in_oklab,var(--pp-card-fg)_24%,var(--pp-card))] data-[theme=light]:[--pp-focus:var(--cg-focus,var(--pp-mark))] [&_*]:box-border",
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(55%_45%_at_78%_58%,color-mix(in_oklab,var(--pp-accent)_16%,transparent),transparent_70%),radial-gradient(35%_30%_at_6%_8%,color-mix(in_oklab,var(--pp-accent)_10%,transparent),transparent_70%)] group-data-[decoration=none]/pp:hidden forced-colors:hidden",
  inner: "@container w-full max-w-[1180px] mx-auto",
  head: "grid gap-y-6 gap-x-10 mb-[clamp(28px,4cqi,48px)] @min-[640px]:grid-cols-[clamp(150px,22cqi,230px)_minmax(0,1fr)] @min-[640px]:items-end",
  cover: "relative w-[min(100%,230px)] aspect-square overflow-clip rounded-[22px] bg-[color:var(--pp-art)] @container @min-[640px]:w-full [box-shadow:0_2px_4px_rgb(0_0_0/0.35),0_30px_54px_-26px_rgb(0_0_0/0.65),0_12px_24px_-16px_color-mix(in_oklab,var(--pp-accent)_45%,transparent)] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText] forced-colors:[box-shadow:none]",
  img: "absolute inset-0 w-full h-full object-cover",
  art: "absolute inset-0 flex flex-col justify-between p-[11cqi] text-[color:var(--pp-art-fg)] [background:radial-gradient(90%_90%_at_0%_100%,color-mix(in_oklab,var(--pp-accent)_55%,var(--pp-art)),var(--pp-art)_72%)] group-data-[decoration=none]/pp:[background:color-mix(in_oklab,var(--pp-accent)_22%,var(--pp-art))] after:content-[''] after:absolute after:inset-0 after:[background:linear-gradient(125deg,color-mix(in_oklab,white_22%,transparent)_0%,transparent_36%)] after:[mix-blend-mode:overlay] after:pointer-events-none before:content-[''] before:absolute before:inset-0 before:[box-shadow:inset_0_0_0_1px_color-mix(in_oklab,white_10%,transparent),inset_0_-40px_50px_-30px_rgb(0_0_0/0.55)] before:pointer-events-none forced-colors:before:hidden forced-colors:after:hidden",
  rings: "absolute inset-0 opacity-55 [background:repeating-radial-gradient(circle_at_0%_100%,transparent_0_9cqi,color-mix(in_oklab,var(--pp-accent)_45%,transparent)_9cqi_calc(9cqi_+_1.5px))] group-data-[decoration=none]/pp:hidden forced-colors:hidden",
  artShow: "relative [font:600_8cqi/1.15_var(--pp-mono)] tracking-[0.08em] uppercase [overflow-wrap:anywhere]",
  artEp: "relative self-end max-w-full [font-family:var(--pp-display)] text-[length:17cqi] font-extrabold leading-[0.9] tracking-[-0.04em] text-right [overflow-wrap:anywhere]",
  intro: "min-w-0",
  kicker: "flex flex-wrap items-center gap-y-2 gap-x-3.5 mt-0 mx-0 mb-4",
  eyebrow: "py-1 px-2.5 border border-dashed border-[color:var(--pp-mark)] rounded-full text-[color:var(--pp-fg)] [font:600_12px/1.3_var(--pp-mono)] tracking-[0.12em] uppercase [overflow-wrap:anywhere] forced-colors:border-[CanvasText]",
  show: "text-[color:var(--pp-muted)] [font:600_13px/1.3_var(--pp-mono)] tracking-[0.1em] uppercase [overflow-wrap:anywhere]",
  title: "m-0 max-w-[20ch] [font-family:var(--pp-display)] text-[length:clamp(34px,6.2cqi,74px)] font-bold leading-none tracking-[-0.035em] [text-wrap:balance] [overflow-wrap:anywhere]",
  meta: "flex flex-wrap gap-y-1 gap-x-0 mt-[18px] mb-0 mx-0 text-[color:var(--pp-muted)] [font:500_14px/1.4_var(--pp-mono)] [&>span+span]:before:content-['·'] [&>span+span]:before:mx-2.5 [&>span+span]:before:text-[color:var(--pp-mark)]",
  people: "mt-2.5 mb-0 mx-0 text-[16px] font-semibold [overflow-wrap:anywhere]",
  desc: "max-w-[62ch] mt-2.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  deck: "relative grid gap-[18px] p-[clamp(18px,3cqi,32px)] border border-solid border-[color:var(--pp-border)] rounded-[28px] bg-[color:var(--pp-card)] text-[color:var(--pp-card-fg)] [box-shadow:0_2px_5px_rgb(0_0_0/0.3),0_50px_110px_-56px_rgb(0_0_0/0.78),inset_0_1px_0_color-mix(in_oklab,white_7%,transparent)] forced-colors:border-[CanvasText]",
  top: "flex items-center gap-[18px] min-w-0",
  play: "grid place-items-center flex-none w-[72px] h-[72px] p-0 border-0 rounded-full [background:radial-gradient(circle_at_32%_26%,color-mix(in_oklab,white_32%,var(--pp-accent)),var(--pp-accent)_68%)] text-[color:var(--pp-on-accent)] cursor-pointer [box-shadow:0_0_0_0_color-mix(in_oklab,var(--pp-accent)_30%,transparent),0_2px_4px_rgb(0_0_0/0.3),0_16px_30px_-14px_color-mix(in_oklab,var(--pp-accent)_65%,transparent),inset_0_1px_0_color-mix(in_oklab,white_30%,transparent)] [transition:transform_.25s_var(--pp-ease),box-shadow_.4s_ease] motion-safe:enabled:hover:[transform:scale(1.06)_translateY(-1px)] group-data-[playing]/pp:[box-shadow:0_0_0_9px_color-mix(in_oklab,var(--pp-accent)_24%,transparent),0_2px_4px_rgb(0_0_0/0.3),0_16px_30px_-14px_color-mix(in_oklab,var(--pp-accent)_65%,transparent),inset_0_1px_0_color-mix(in_oklab,white_30%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-[color:var(--pp-focus)] disabled:[background:color-mix(in_oklab,var(--pp-card-fg)_14%,var(--pp-card))] disabled:text-[color:var(--pp-muted)] disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",
  now: "grid gap-1 min-w-0",
  onair: "block m-0 text-[color:var(--pp-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  dot: "inline-block w-[9px] h-[9px] mr-2 border-[1.5px] border-solid border-[color:var(--pp-muted)] rounded-full align-[1px] [transition:background-color_.3s_ease,border-color_.3s_ease] group-data-[playing]/pp:border-[color:var(--pp-accent)] group-data-[playing]/pp:bg-[color:var(--pp-accent)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:group-data-[playing]/pp:border-[CanvasText] forced-colors:group-data-[playing]/pp:bg-[CanvasText]",
  chapNow: "text-[color:var(--pp-card-fg)]",
  clock: "m-0 [font-family:var(--pp-mono)] tabular-nums [overflow-wrap:anywhere]",
  cur: "text-[length:clamp(24px,4cqi,34px)] font-semibold tracking-[-0.02em]",
  of: "text-[color:var(--pp-muted)] text-[15px]",
  wave: "group/w relative h-[clamp(92px,15cqi,160px)] mt-[26px] overflow-x-clip [overflow-clip-margin:12px] rounded-[14px] [background:linear-gradient(180deg,color-mix(in_oklab,var(--pp-card-fg)_7%,var(--pp-card)),color-mix(in_oklab,var(--pp-card-fg)_2.5%,var(--pp-card)))] [box-shadow:inset_0_2px_10px_rgb(0_0_0/0.3),inset_0_-1px_0_color-mix(in_oklab,white_7%,transparent)] [touch-action:pan-y] has-[input:focus-visible]:outline-[3px] has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-offset-8 has-[input:focus-visible]:outline-[color:var(--pp-focus)] forced-colors:[background:Canvas] forced-colors:[box-shadow:none] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
  layerBase: "absolute inset-0 pointer-events-none [fill:var(--pp-bar)] forced-colors:[fill:GrayText]",
  layerPlayed: "absolute inset-0 pointer-events-none [fill:var(--pp-played)] [clip-path:inset(0_calc((1_-_var(--pp-p,0))*100%)_0_0)] [filter:drop-shadow(0_0_7px_color-mix(in_oklab,var(--pp-played)_65%,transparent))] forced-colors:[fill:Highlight] forced-colors:[filter:none]",
  svg: "block w-full h-full forced-colors:[forced-color-adjust:none]",
  tick: "absolute -top-2.5 -bottom-2.5 w-0.5 -ml-px rounded-[1px] bg-[color-mix(in_oklab,var(--pp-card-fg)_55%,var(--pp-card))] pointer-events-none forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  headLine: "absolute -top-3.5 -bottom-3.5 left-0 w-full pointer-events-none [transform:translateX(calc(var(--pp-p,0)*100%))] before:content-[''] before:absolute before:top-0 before:bottom-0 before:-left-[1.5px] before:w-[3px] before:rounded-[2px] before:bg-[color:var(--pp-card-fg)] after:content-[''] after:absolute after:-top-[5px] after:-left-[7px] after:w-3.5 after:h-3.5 after:rounded-full after:bg-[color:var(--pp-card-fg)] after:[box-shadow:0_0_0_3px_var(--pp-card),0_3px_8px_rgb(0_0_0/0.4),0_0_0_6px_color-mix(in_oklab,var(--pp-accent)_30%,transparent)] forced-colors:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:after:bg-[CanvasText] forced-colors:after:[box-shadow:0_0_0_3px_Canvas]",
  ghost: "absolute -top-3.5 -bottom-3.5 left-0 w-full pointer-events-none [transform:translateX(calc(var(--pp-h,0)*100%))] opacity-0 [transition:opacity_.15s_ease] group-data-[hover]/w:opacity-100 motion-reduce:[transition:none] before:content-[''] before:absolute before:top-3.5 before:bottom-3.5 before:-left-px before:w-0.5 before:bg-[color-mix(in_oklab,var(--pp-card-fg)_70%,transparent)]",
  ghostTime: "absolute bottom-[calc(100%_-_6px)] left-0 py-[3px] px-2 rounded-md bg-[color:var(--pp-card-fg)] text-[color:var(--pp-card)] [font:600_12px/1.3_var(--pp-mono)] whitespace-nowrap [transform:translateX(calc(var(--pp-h,0)*-100%))] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
  seek: "absolute inset-0 w-full h-full m-0 opacity-0 cursor-pointer [touch-action:pan-y] disabled:cursor-default",
  controls: "flex flex-wrap items-center gap-2.5",
  btn: "inline-flex items-center justify-center gap-1.5 min-w-11 min-h-11 py-0 px-4 border border-solid border-[color:color-mix(in_oklab,var(--pp-card-fg)_46%,var(--pp-card))] rounded-full bg-transparent text-[color:var(--pp-card-fg)] [font:inherit] text-[14px] font-[650] tabular-nums cursor-pointer [box-shadow:0_1px_2px_rgb(0_0_0/0.18)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] enabled:hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] enabled:hover:[box-shadow:0_8px_18px_-12px_rgb(0_0_0/0.5)] motion-safe:enabled:hover:-translate-y-px focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  speed: "inline-flex items-center gap-2.5 ml-auto",
  speedLabel: "text-[color:var(--pp-muted)] text-[14px]",
  select: "inline-flex items-center justify-center min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:color-mix(in_oklab,var(--pp-card-fg)_46%,var(--pp-card))] rounded-full bg-[color:var(--pp-card)] text-[color:var(--pp-card-fg)] [font:inherit] text-[14px] font-[650] tabular-nums cursor-pointer appearance-auto [box-shadow:0_1px_2px_rgb(0_0_0/0.18)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] enabled:hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] enabled:hover:[box-shadow:0_8px_18px_-12px_rgb(0_0_0/0.5)] motion-safe:enabled:hover:-translate-y-px focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  note: "flex items-start gap-2.5 m-0 py-3 px-3.5 border border-solid border-[color:var(--pp-mark)] rounded-[14px] text-[15px] leading-[1.5] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-0.5 [&>svg]:text-[color:var(--pp-mark)] forced-colors:border-[CanvasText]",
  below: "grid gap-y-8 gap-x-10 mt-[clamp(28px,4cqi,44px)] @min-[760px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] @min-[760px]:items-start",
  chapters: "min-w-0",
  transcript: "min-w-0",
  h3: "m-0 text-[color:var(--pp-muted)] [font:600_12px/1.3_var(--pp-mono)] tracking-[0.16em] uppercase",
  h3Chap: "m-0 mb-3 text-[color:var(--pp-muted)] [font:600_12px/1.3_var(--pp-mono)] tracking-[0.16em] uppercase",
  chapList: "max-h-[30rem] m-0 pt-0 pr-1 pb-0 pl-0 overflow-auto [contain:inline-size] list-none border-t border-solid border-[color:var(--pp-border)]",
  chap: "group/c relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3.5 w-full min-h-[52px] pt-3 pr-2.5 pb-3 pl-4 border-0 border-b border-solid border-[color:var(--pp-border)] bg-transparent text-[color:var(--pp-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.2s_ease] hover:bg-[color-mix(in_oklab,var(--pp-fg)_5%,transparent)] aria-[current=true]:bg-[color-mix(in_oklab,var(--pp-accent)_9%,transparent)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-[color:var(--pp-focus)] before:content-[''] before:absolute before:left-0 before:top-2.5 before:bottom-2.5 before:w-[3px] before:rounded-[2px] before:bg-[color:var(--pp-mark)] before:[transform:scaleY(0)] before:[transition:transform_.3s_var(--pp-ease)] aria-[current=true]:before:[transform:scaleY(1)] motion-reduce:[transition:none] motion-reduce:before:[transition:none] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:aria-[current=true]:outline-2 forced-colors:aria-[current=true]:outline-solid forced-colors:aria-[current=true]:-outline-offset-2 forced-colors:aria-[current=true]:outline-[Highlight]",
  chapN: "inline-grid place-items-center w-[26px] h-[26px] rounded-full bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] text-[color:var(--pp-muted)] [font:600_12px/1.3_var(--pp-mono)] [transition:background-color_.25s_ease,color_.25s_ease,box-shadow_.25s_ease] group-aria-[current=true]/c:bg-[color:var(--pp-accent)] group-aria-[current=true]/c:text-[color:var(--pp-on-accent)] group-aria-[current=true]/c:[box-shadow:0_6px_14px_-8px_color-mix(in_oklab,var(--pp-accent)_70%,transparent)] motion-reduce:[transition:none] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] forced-colors:bg-[Canvas] forced-colors:group-aria-[current=true]/c:bg-[Highlight] forced-colors:group-aria-[current=true]/c:text-[HighlightText]",
  chapTitle: "text-[15px] leading-[1.4] [overflow-wrap:anywhere] group-aria-[current=true]/c:font-bold",
  chapTime: "text-[color:var(--pp-muted)] [font:500_13px/1.3_var(--pp-mono)] tabular-nums",
  trHead: "flex flex-wrap items-center justify-between gap-y-2 gap-x-4 mb-3",
  follow: "group/f inline-flex items-center justify-center gap-2.5 min-w-11 min-h-11 py-0 px-3.5 border border-solid border-[color:color-mix(in_oklab,var(--pp-card-fg)_46%,var(--pp-card))] rounded-full bg-transparent text-[color:var(--pp-card-fg)] [font:inherit] text-[14px] font-[650] cursor-pointer [box-shadow:0_1px_2px_rgb(0_0_0/0.18)] [transition:background-color_.2s_ease,border-color_.2s_ease,box-shadow_.2s_ease,transform_.2s_ease] hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_8%,var(--pp-card))] hover:[box-shadow:0_8px_18px_-12px_rgb(0_0_0/0.5)] motion-safe:hover:-translate-y-px focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  followBox: "relative flex-none w-4 h-4 border-[1.5px] border-solid border-current rounded-[4px] group-aria-pressed/f:border-[color:var(--pp-mark)] group-aria-pressed/f:bg-[color:var(--pp-mark)] group-aria-pressed/f:after:content-[''] group-aria-pressed/f:after:absolute group-aria-pressed/f:after:left-1 group-aria-pressed/f:after:top-[0.5px] group-aria-pressed/f:after:w-[5px] group-aria-pressed/f:after:h-[9px] group-aria-pressed/f:after:border-solid group-aria-pressed/f:after:border-[color:var(--pp-card)] group-aria-pressed/f:after:[border-width:0_2px_2px_0] group-aria-pressed/f:after:[transform:rotate(45deg)] forced-colors:[forced-color-adjust:none] forced-colors:border-[ButtonText] forced-colors:group-aria-pressed/f:border-[ButtonText] forced-colors:group-aria-pressed/f:bg-[ButtonText] forced-colors:group-aria-pressed/f:after:border-[ButtonFace]",
  box: "relative max-h-[clamp(280px,52vh,460px)] overflow-auto [contain:inline-size] border border-solid border-[color:var(--pp-border)] rounded-[20px] bg-[color:var(--pp-card)] text-[color:var(--pp-card-fg)] [box-shadow:0_2px_4px_rgb(0_0_0/0.22),0_30px_60px_-36px_rgb(0_0_0/0.6)] forced-colors:border-[CanvasText]",
  lines: "m-0 p-2 list-none",
  line: "group/l",
  lineBtn: "group/lb relative grid grid-cols-[4.2em_minmax(0,1fr)] gap-3.5 w-full min-h-11 py-3 px-3.5 border-0 rounded-[14px] bg-transparent text-[color:var(--pp-card-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.25s_ease,color_.25s_ease] group-data-[state=past]/l:text-[color:color-mix(in_oklab,var(--pp-card-fg)_72%,var(--pp-card))] hover:bg-[color-mix(in_oklab,var(--pp-card-fg)_6%,var(--pp-card))] aria-[current=true]:bg-[color-mix(in_oklab,var(--pp-accent)_16%,var(--pp-card))] aria-[current=true]:text-[color:var(--pp-card-fg)] aria-[current=true]:hover:bg-[color-mix(in_oklab,var(--pp-accent)_20%,var(--pp-card))] aria-[current=true]:before:content-[''] aria-[current=true]:before:absolute aria-[current=true]:before:left-0 aria-[current=true]:before:top-3 aria-[current=true]:before:bottom-3 aria-[current=true]:before:w-[3px] aria-[current=true]:before:rounded-[2px] aria-[current=true]:before:bg-[color:var(--pp-mark)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-[color:var(--pp-focus)] motion-reduce:[transition:none] forced-colors:before:[forced-color-adjust:none] forced-colors:aria-[current=true]:before:bg-[CanvasText] forced-colors:aria-[current=true]:outline-2 forced-colors:aria-[current=true]:outline-solid forced-colors:aria-[current=true]:-outline-offset-2 forced-colors:aria-[current=true]:outline-[Highlight]",
  lineTime: "pt-0.5 text-[color:var(--pp-muted)] [font:500_13px/1.4_var(--pp-mono)] tabular-nums group-aria-[current=true]/lb:text-[color:var(--pp-card-fg)] group-aria-[current=true]/lb:font-bold",
  lineBody: "grid gap-0.5 min-w-0",
  speaker: "inline-block py-0.5 px-[9px] rounded-full bg-[color-mix(in_oklab,var(--pp-accent)_16%,transparent)] text-[color:var(--pp-mark)] text-[12px] font-bold tracking-[0.02em] [overflow-wrap:anywhere] forced-colors:border forced-colors:border-solid forced-colors:border-[ButtonText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]",
  lineText: "text-[16px] leading-[1.55] [overflow-wrap:anywhere]",
  hint: "mt-2.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[13px] leading-[1.45]",
  empty: "m-0 py-6 px-[18px] border border-dashed border-[color:var(--pp-border)] rounded-2xl text-[color:var(--pp-muted)] text-[15px]",
  sr: "sr-only",
};

const PLAY_EVENT = 'cg-podcast-player:play';
const MOTION = '(prefers-reduced-motion: reduce)';
const MAX_BARS = 112;

const clock = (sec: number) => {
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return (h > 0 ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0');
};
const spoken = (sec: number) => {
  const t = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const parts: string[] = [];
  if (h) parts.push(h + (h === 1 ? ' hour' : ' hours'));
  if (m) parts.push(m + (m === 1 ? ' minute' : ' minutes'));
  if (s || parts.length === 0) parts.push(s + (s === 1 ? ' second' : ' seconds'));
  return parts.join(' ');
};
/** Index of the last item that starts at or before t (items sorted by start), -1 if none. */
const activeIndex = (items: { start: number }[], t: number) => {
  let at = -1;
  for (let i = 0; i < items.length; i++) {
    if ((items[i]?.start ?? Infinity) <= t + 0.001) at = i;
    else break;
  }
  return at;
};
/** Downsample to at most \`max\` bars by taking each bucket's peak, then normalise to 0–1. */
const toBars = (peaks: number[], max: number) => {
  const clean = peaks.map((p) => (Number.isFinite(p) ? Math.max(0, Math.abs(p)) : 0));
  const n = Math.min(clean.length, max);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.floor((i * clean.length) / n);
    const b = Math.max(a + 1, Math.floor(((i + 1) * clean.length) / n));
    let v = 0;
    for (let j = a; j < b; j++) v = Math.max(v, clean[j] ?? 0);
    out.push(v);
  }
  const top = Math.max(...out, 0);
  return top > 0 ? out.map((v) => v / top) : out;
};

const ICON = { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export default function PodcastPlayer({
  eyebrow = 'Sample episode',
  show = 'Field Notes on Making',
  episode = 'Episode 18',
  title = 'Designing for slow mornings',
  people = 'Mara Quint and Oren Vale (sample hosts)',
  description = 'Why the first hour of the day shapes a small shop, its website and its prices. An invented episode to show the player: no real audio is attached.',
  date = 'March 4, 2026',
  cover,
  src,
  duration,
  peaks = SAMPLE_PEAKS,
  chapters = SAMPLE_CHAPTERS,
  transcript = SAMPLE_TRANSCRIPT,
  speeds = [0.75, 1, 1.25, 1.5, 1.75, 2],
  unavailableText = 'Audio not available in this sample. Chapters and transcript still work: pick one to move through the episode.',
  height,
  theme = 'dark',
  accent = '#F08A50',
  decoration = 'default',
  className = '',
}: PodcastPlayerProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const seekId = uid + '-seek';
  const speedId = uid + '-speed';
  const noteId = uid + '-note';
  const trId = uid + '-tr';

  const lines = useMemo(() => transcript.filter((l) => l.text.trim() !== '').slice().sort((a, b) => a.start - b.start), [transcript]);
  const chaps = useMemo(() => chapters.filter((c) => c.title.trim() !== '').slice().sort((a, b) => a.start - b.start), [chapters]);
  const bars = useMemo(() => toBars(peaks, MAX_BARS), [peaks]);
  const speedList = speeds.length ? speeds : [1];

  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(speedList.includes(1) ? 1 : speedList[0] ?? 1);
  // Media facts are stored with the src they belong to, so a new src starts clean without an effect.
  const [media, setMedia] = useState<{ src: string; dur: number } | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [follow, setFollow] = useState(true);
  const [rover, setRover] = useState(0);
  const [reduced, setReduced] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const ghostTextRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const engaged = useRef(false);

  const hasSrc = !!src;
  const failed = hasSrc && failedSrc === src;
  const hasAudio = hasSrc && !failed;
  const lastStart = Math.max(lines[lines.length - 1]?.start ?? 0, chaps[chaps.length - 1]?.start ?? 0);
  const fallbackDur = duration && duration > 0 ? duration : lastStart > 0 ? lastStart + 60 : 0;
  const dur = media && media.src === src && media.dur > 0 ? media.dur : fallbackDur;
  const at = Math.min(time, dur || time);
  const lineAt = activeIndex(lines, at);
  const chapAt = activeIndex(chaps, at);
  const roverAt = Math.min(rover, Math.max(0, lines.length - 1));

  const exactTime = () => {
    const a = audioRef.current;
    return a && hasAudio && Number.isFinite(a.currentTime) ? a.currentTime : time;
  };
  const paint = (t: number) => {
    rootRef.current?.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, Math.max(0, t / dur)) : 0));
  };

  // Reduced motion, live.
  useEffect(() => {
    const mq = window.matchMedia(MOTION);
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // One player at a time across every instance on the page.
  useEffect(() => {
    const onOther = (e: Event) => {
      const other: unknown = e instanceof CustomEvent ? e.detail : null;
      const own = audioRef.current;
      if (own && other !== own && !own.paused) own.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, []);

  // Keep the waveform fill in step when time or length change (paused, seeking, no audio).
  useLayoutEffect(() => {
    paint(exactTime());
  });

  // While playing: move the fill every frame through a CSS variable (never setState per frame).
  // Runs only when on screen, the tab is visible and motion is allowed.
  useEffect(() => {
    const root = rootRef.current;
    const audio = audioRef.current;
    if (!playing || reduced || !root || !audio) return undefined;
    let raf = 0;
    let onScreen = true;
    const tick = () => {
      root.style.setProperty('--pp-p', String(dur > 0 ? Math.min(1, audio.currentTime / dur) : 0));
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const start = () => {
      if (!raf && onScreen && document.visibilityState === 'visible') raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      if (onScreen) start();
      else stop();
    });
    io.observe(root);
    const onVis = () => (document.visibilityState === 'visible' ? start() : stop());
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [playing, reduced, dur]);

  // Speed applies to the element (and survives a new src).
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
  }, [rate, src]);

  // The transcript follows the current line inside its own box only (never scrolls the page).
  useEffect(() => {
    const box = boxRef.current;
    const li = lineAt >= 0 ? lineRefs.current[lineAt]?.parentElement : null;
    if (!follow || !engaged.current || !box || !li) return;
    const top = Math.max(0, li.offsetTop - box.clientHeight * 0.28);
    if (Math.abs(box.scrollTop - top) < 2) return;
    if (typeof box.scrollTo === 'function') box.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    else box.scrollTop = top;
  }, [lineAt, follow, reduced]);

  // Keyboard entry point of the transcript tracks the current line while focus is elsewhere.
  useEffect(() => {
    if (lineAt < 0) return;
    if (listRef.current?.contains(document.activeElement)) return;
    setRover(lineAt);
  }, [lineAt]);

  // Stop the media when the component goes away.
  useEffect(() => {
    const a = audioRef.current;
    return () => a?.pause();
  }, []);

  const seek = (to: number) => {
    const t = Math.max(0, dur > 0 ? Math.min(dur, to) : to);
    engaged.current = true;
    const a = audioRef.current;
    if (a && hasAudio) {
      try {
        a.currentTime = t;
      } catch {
        // Not seekable yet: the position still moves on screen.
      }
    }
    setTime(t);
    paint(t);
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a || !hasAudio) return;
    engaged.current = true;
    if (a.paused) {
      if (dur > 0 && a.currentTime >= dur - 0.25) a.currentTime = 0;
      a.play().catch(() => {});
    } else a.pause();
  };

  const onTimeUpdate = (e: SyntheticEvent<HTMLAudioElement>) => {
    const t = e.currentTarget.currentTime;
    // The label and the transcript need whole seconds: render at most once a second.
    if (Math.floor(t) !== Math.floor(time)) setTime(t);
    if (reduced || !playing) paint(t);
  };
  const onMeta = (e: SyntheticEvent<HTMLAudioElement>) => {
    const d = e.currentTarget.duration;
    if (src && Number.isFinite(d) && d > 0) setMedia({ src, dur: d });
  };
  const onPlay = (e: SyntheticEvent<HTMLAudioElement>) => {
    setPlaying(true);
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));
  };

  const onSeekKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -30, PageUp: 30 };
    let to: number | null = null;
    const step = steps[e.key];
    if (step !== undefined) to = exactTime() + step;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = dur;
    if (to === null) return;
    e.preventDefault();
    seek(to);
  };

  // Hover preview on the waveform (mouse and pen): CSS variable and text through refs, no re-render.
  const onWaveMove = (e: PointerEvent<HTMLDivElement>) => {
    const w = waveRef.current;
    if (!w || e.pointerType === 'touch' || dur <= 0) return;
    const r = w.getBoundingClientRect();
    const f = r.width > 0 ? Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) : 0;
    w.style.setProperty('--pp-h', String(f));
    w.setAttribute('data-hover', '');
    if (ghostTextRef.current) ghostTextRef.current.textContent = clock(f * dur);
  };
  const onWaveLeave = () => {
    waveRef.current?.removeAttribute('data-hover');
  };

  const stopFollowing = () => {
    if (follow) setFollow(false);
  };
  const reveal = (el: HTMLElement | null | undefined) => {
    const box = boxRef.current;
    if (!box || !el) return;
    if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - 8;
    else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8;
  };
  const onLinesKey = (e: KeyboardEvent<HTMLOListElement>) => {
    const n = lines.length;
    if (!n) return;
    const di = e.target instanceof HTMLElement ? e.target.getAttribute('data-i') : null;
    const cur = di ? Number(di) : roverAt;
    let next = -1;
    if (e.key === 'ArrowDown') next = Math.min(n - 1, cur + 1);
    else if (e.key === 'ArrowUp') next = Math.max(0, cur - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    stopFollowing();
    setRover(next);
    const b = lineRefs.current[next];
    b?.focus({ preventScroll: true });
    reveal(b?.parentElement);
  };
  const pickLine = (i: number) => {
    const l = lines[i];
    if (!l) return;
    setRover(i);
    setFollow(true);
    seek(l.start);
  };
  const pickChapter = (c: PodcastChapter) => {
    setFollow(true);
    seek(c.start);
  };

  const vars = { '--pp-accent-prop': accent, minHeight: height } as CSSProperties;
  const nowChapter = chapAt >= 0 ? chaps[chapAt] : undefined;
  const W = Math.max(1, bars.length) * 4;
  const barRects = bars.map((v, i) => {
    const h = 6 + v * 88;
    return <rect key={i} x={i * 4 + 0.7} y={50 - h / 2} width={2.6} height={h} rx={1.3} />;
  });
  const wave = (
    <svg className={C.svg} viewBox={'0 0 ' + W + ' 100'} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {bars.length ? barRects : <rect x={0} y={49} width={W} height={2} />}
    </svg>
  );

  return (
    <section ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-playing={playing || undefined} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : show || 'Podcast episode'}>
      <div className={C.glow} aria-hidden="true" />
      <div className={C.inner}>
        <header className={C.head}>
          <div className={C.cover} aria-hidden={cover ? undefined : true}>
            {cover ? (
              <img className={C.img} src={cover} alt={show ? 'Cover of ' + show : ''} loading="lazy" decoding="async" />
            ) : (
              <span className={C.art}>
                <span className={C.rings} />
                <span className={C.artShow}>{show}</span>
                <span className={C.artEp}>{episode}</span>
              </span>
            )}
          </div>
          <div className={C.intro}>
            <p className={C.kicker}>
              {eyebrow && <span className={C.eyebrow}>{eyebrow}</span>}
              {show && <span className={C.show}>{show}</span>}
            </p>
            {title && (
              <h2 id={titleId} className={C.title}>
                {title}
              </h2>
            )}
            <p className={C.meta}>
              {episode && <span>{episode}</span>}
              {date && <span>{date}</span>}
              {dur > 0 && <span>{clock(dur)}</span>}
            </p>
            {people && <p className={C.people}>{people}</p>}
            {description && <p className={C.desc}>{description}</p>}
          </div>
        </header>

        <div className={C.deck}>
          {hasSrc && (
            <audio
              ref={audioRef}
              src={src}
              preload="metadata"
              onPlay={onPlay}
              onPause={() => setPlaying(false)}
              onEnded={(e) => {
                setPlaying(false);
                setTime(e.currentTarget.currentTime);
              }}
              onTimeUpdate={onTimeUpdate}
              onSeeked={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={onMeta}
              onDurationChange={onMeta}
              onError={() => {
                setPlaying(false);
                setFailedSrc(src ?? null);
              }}
            />
          )}
          <div className={C.top}>
            <button type="button" className={C.play} onClick={toggle} disabled={!hasAudio} aria-describedby={hasAudio ? undefined : noteId}>
              {playing ? (
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                  <path d="M8 4.8v14.4L19.2 12z" fill="currentColor" />
                </svg>
              )}
              <span className={C.sr}>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <div className={C.now}>
              <p className={C.onair}>
                <span className={C.dot} aria-hidden="true" />
                {playing ? 'Playing' : hasAudio ? 'Paused' : failed ? 'Audio failed to load' : 'No audio'}
                {nowChapter && (
                  <span className={C.chapNow}>
                    {' '}
                    · Chapter {chapAt + 1}: {nowChapter.title}
                  </span>
                )}
              </p>
              <p className={C.clock}>
                <span className={C.cur}>{clock(at)}</span>
                <span className={C.of}> / {clock(dur)}</span>
              </p>
            </div>
          </div>

          <div ref={waveRef} className={C.wave} onPointerMove={onWaveMove} onPointerLeave={onWaveLeave}>
            <div className={C.layerBase}>{wave}</div>
            <div className={C.layerPlayed}>{wave}</div>
            {dur > 0 &&
              chaps.map((c, i) =>
                c.start > 0 && c.start < dur ? <span key={i} className={C.tick} style={{ left: (c.start / dur) * 100 + '%' }} aria-hidden="true" /> : null,
              )}
            <span className={C.headLine} aria-hidden="true" />
            <span className={C.ghost} aria-hidden="true">
              <span ref={ghostTextRef} className={C.ghostTime} />
            </span>
            <label htmlFor={seekId} className={C.sr}>
              Position in episode
            </label>
            <input
              id={seekId}
              className={C.seek}
              type="range"
              min={0}
              max={dur > 0 ? dur : 1}
              step="any"
              value={dur > 0 ? at : 0}
              disabled={dur <= 0}
              aria-valuetext={spoken(at) + ' of ' + spoken(dur)}
              onChange={(e) => seek(Number(e.target.value))}
              onKeyDown={onSeekKey}
            />
          </div>

          <div className={C.controls}>
            <button type="button" className={C.btn} onClick={() => seek(exactTime() - 15)} disabled={dur <= 0} aria-label="Back 15 seconds">
              <svg {...ICON}>
                <path d="M4 12a8 8 0 1 0 2.6-5.9" />
                <path d="M4 3.5V8h4.5" />
              </svg>
              <span aria-hidden="true">15</span>
            </button>
            <button type="button" className={C.btn} onClick={() => seek(exactTime() + 30)} disabled={dur <= 0} aria-label="Forward 30 seconds">
              <span aria-hidden="true">30</span>
              <svg {...ICON}>
                <path d="M20 12a8 8 0 1 1-2.6-5.9" />
                <path d="M20 3.5V8h-4.5" />
              </svg>
            </button>
            <span className={C.speed}>
              <label htmlFor={speedId} className={C.speedLabel}>
                Speed
              </label>
              <select id={speedId} className={C.select} value={rate} onChange={(e) => setRate(Number(e.target.value))} disabled={!hasAudio}>
                {speedList.map((s) => (
                  <option key={s} value={s}>
                    {s + '×'}
                  </option>
                ))}
              </select>
            </span>
          </div>

          {!hasAudio && (
            <p id={noteId} className={C.note} role="status">
              <svg {...ICON} width={18} height={18}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16.5v.01" />
              </svg>
              {failed ? 'This episode could not be loaded. Chapters and transcript still work.' : unavailableText}
            </p>
          )}
        </div>

        <div className={C.below}>
          <div className={C.chapters}>
            <h3 className={C.h3Chap}>Chapters</h3>
            {chaps.length === 0 ? (
              <p className={C.empty}>No chapters for this episode.</p>
            ) : (
              <ol className={C.chapList}>
                {chaps.map((c, i) => (
                  <li key={i}>
                    <button type="button" className={C.chap} aria-current={i === chapAt ? 'true' : undefined} onClick={() => pickChapter(c)}>
                      <span className={C.chapN} aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className={C.chapTitle}>{c.title}</span>
                      <span className={C.chapTime}>{clock(c.start)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className={C.transcript}>
            <div className={C.trHead}>
              <h3 id={trId} className={C.h3}>
                Transcript
              </h3>
              {lines.length > 0 && (
                <button type="button" className={C.follow} aria-pressed={follow} onClick={() => setFollow((f) => !f)}>
                  <span className={C.followBox} aria-hidden="true" />
                  Follow playback
                </button>
              )}
            </div>
            {lines.length === 0 ? (
              <p className={C.empty}>No transcript for this episode.</p>
            ) : (
              <div
                ref={boxRef}
                className={C.box}
                onWheel={stopFollowing}
                onTouchMove={stopFollowing}
                onPointerDown={(e) => {
                  if (e.target === e.currentTarget) stopFollowing();
                }}
              >
                <ol ref={listRef} className={C.lines} aria-labelledby={trId} onKeyDown={onLinesKey}>
                  {lines.map((l, i) => (
                    <li key={i} className={C.line} data-state={i === lineAt ? 'now' : i < lineAt ? 'past' : undefined}>
                      <button
                        type="button"
                        ref={(el) => {
                          lineRefs.current[i] = el;
                        }}
                        data-i={i}
                        tabIndex={i === roverAt ? 0 : -1}
                        className={C.lineBtn}
                        aria-current={i === lineAt ? 'true' : undefined}
                        onClick={() => pickLine(i)}
                      >
                        <span className={C.lineTime}>{clock(l.start)}</span>
                        <span className={C.lineBody}>
                          {l.speaker && <span className={C.speaker}>{l.speaker}</span>}
                          <span className={C.lineText}>{l.text}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {lines.length > 0 && <p className={C.hint}>Up and Down arrows move through the lines. Enter jumps there.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};