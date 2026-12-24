var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type SyntheticEvent } from 'react';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='podcast-player'] {
  --m-a: var(--pp-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='podcast-player'][data-theme='light'] {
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
/* Wheel: rows turn away at the top and bottom, like a drum. */
@supports (animation-timeline: view()) {
  [data-mech] [data-m~='wheel'] {
    animation: m-wheel linear both;
    animation-timeline: view();
  }
}
@keyframes m-wheel {
  from {
    transform: perspective(700px) rotateX(-58deg);
    transform-origin: top;
  }
  16%,
  84% {
    transform: none;
  }
  to {
    transform: perspective(700px) rotateX(58deg);
    transform-origin: bottom;
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
[data-mech='podcast-player'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='podcast-player'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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
 * PodcastPlayer — an episode section around a native <audio>: a big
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
  /** @deprecated Has no effect: the player no longer draws a glow or cover rings. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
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
  root: "group/pp relative isolate overflow-clip grid content-center box-border w-full [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] bg-[color:var(--pp-bg)] text-[color:var(--pp-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--pp-accent:var(--cg-accent,var(--pp-accent-prop,#ff5a1f))] [--pp-ease:cubic-bezier(0.2,0.8,0.2,1)] [--pp-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--pp-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--pp-focus:var(--cg-focus,var(--pp-fg))] data-[theme=dark]:[--pp-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--pp-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--pp-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--pp-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--pp-control:#5e5e5e] data-[theme=dark]:[--pp-bar:#4a4a4a] data-[theme=dark]:[--pp-tint:rgb(255_255_255/0.04)] data-[theme=dark]:[--pp-art:#171717] data-[theme=light]:[--pp-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--pp-fg:var(--cg-fg,#101011)] data-[theme=light]:[--pp-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--pp-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--pp-control:#8f8f8f] data-[theme=light]:[--pp-bar:#c4c4c4] data-[theme=light]:[--pp-tint:rgb(0_0_0/0.035)] data-[theme=light]:[--pp-art:#f5f5f5] [&_*]:box-border",
  inner: "@container w-full max-w-none mx-auto",
  head: "grid gap-y-6 gap-x-10 mb-[clamp(28px,4cqi,40px)] @min-[640px]:grid-cols-[clamp(140px,20cqi,200px)_minmax(0,1fr)] @min-[640px]:items-end",
  cover: "relative w-[min(100%,200px)] aspect-square overflow-clip border border-solid border-[color:var(--pp-border)] rounded-[10px] bg-[color:var(--pp-art)] @container @min-[640px]:w-full forced-colors:border-[CanvasText]",
  img: "absolute inset-0 w-full h-full object-cover",
  art: "absolute inset-0 flex flex-col justify-between p-[10cqi] text-[color:var(--pp-fg)] before:content-[''] before:absolute before:top-[10cqi] before:right-[10cqi] before:w-[7cqi] before:h-[7cqi] before:bg-[color:var(--pp-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  artShow: "relative pr-[12cqi] text-[color:var(--pp-muted)] text-[length:7.5cqi] font-medium leading-[1.25] [overflow-wrap:anywhere]",
  artEp: "relative self-end max-w-full [font-family:var(--pp-display)] text-[length:15cqi] font-semibold leading-[0.95] tracking-[-0.04em] text-right [overflow-wrap:anywhere]",
  intro: "min-w-0",
  kicker: "flex flex-wrap items-center gap-y-2 gap-x-3 mt-0 mx-0 mb-3.5",
  eyebrow: "py-0.5 px-2 border border-solid border-[color:var(--pp-border)] rounded-[6px] text-[color:var(--pp-muted)] text-[13px] font-medium leading-[1.5] [overflow-wrap:anywhere] forced-colors:border-[CanvasText]",
  show: "text-[color:var(--pp-muted)] text-[14px] font-medium leading-[1.3] [overflow-wrap:anywhere]",
  title: "m-0 max-w-[22ch] [font-family:var(--pp-display)] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] [overflow-wrap:anywhere]",
  meta: "flex flex-wrap gap-y-1 gap-x-0 mt-3.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[14px] leading-[1.4] tabular-nums [&>span+span]:before:content-['·'] [&>span+span]:before:mx-2",
  people: "mt-3 mb-0 mx-0 text-[15px] font-medium [overflow-wrap:anywhere]",
  desc: "max-w-[62ch] mt-1.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[15px] leading-[1.6] [overflow-wrap:anywhere]",
  deck: "relative grid gap-5 p-[clamp(18px,3cqi,28px)] border border-solid border-[color:var(--pp-border)] rounded-[10px] text-[color:var(--pp-fg)] forced-colors:border-[CanvasText]",
  top: "flex items-center gap-4 min-w-0",
  play: "grid place-items-center flex-none size-14 p-0 border-0 rounded-full bg-[color:var(--pp-fg)] text-[color:var(--pp-bg)] cursor-pointer [transition:opacity_.15s_ease] enabled:hover:opacity-[0.86] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--pp-focus)] disabled:border disabled:border-solid disabled:border-[color:var(--pp-control)] disabled:bg-transparent disabled:text-[color:var(--pp-muted)] disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",
  now: "grid gap-0.5 min-w-0",
  onair: "block m-0 text-[color:var(--pp-muted)] text-[13px] leading-[1.45] [overflow-wrap:anywhere]",
  dot: "inline-block size-[7px] mr-2 border border-solid border-[color:var(--pp-muted)] rounded-full align-[1px] [transition:background-color_.2s_ease,border-color_.2s_ease] group-data-[playing]/pp:border-[color:var(--pp-accent)] group-data-[playing]/pp:bg-[color:var(--pp-accent)] motion-reduce:[transition:none] forced-colors:[forced-color-adjust:none] forced-colors:group-data-[playing]/pp:border-[CanvasText] forced-colors:group-data-[playing]/pp:bg-[CanvasText]",
  chapNow: "text-[color:var(--pp-fg)]",
  clock: "m-0 tabular-nums [overflow-wrap:anywhere]",
  cur: "text-[length:clamp(22px,3.4cqi,28px)] font-semibold tracking-[-0.02em]",
  of: "text-[color:var(--pp-muted)] text-[14px]",
  wave: "group/w relative h-[clamp(80px,13cqi,132px)] mt-[18px] overflow-x-clip [overflow-clip-margin:12px] [touch-action:pan-y] has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-offset-8 has-[input:focus-visible]:outline-[color:var(--pp-focus)] has-[input:focus-visible]:rounded-[6px]",
  layerBase: "absolute inset-0 pointer-events-none [fill:var(--pp-bar)] forced-colors:[fill:GrayText]",
  layerPlayed: "absolute inset-0 pointer-events-none [fill:var(--pp-accent)] [clip-path:inset(0_calc((1_-_var(--pp-p,0))*100%)_0_0)] forced-colors:[fill:Highlight]",
  svg: "block w-full h-full forced-colors:[forced-color-adjust:none]",
  tick: "absolute -top-2 -bottom-2 w-px -ml-[0.5px] bg-[color:var(--pp-control)] pointer-events-none forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText]",
  headLine: "absolute -top-3 -bottom-3 left-0 w-full pointer-events-none [transform:translateX(calc(var(--pp-p,0)*100%))] before:content-[''] before:absolute before:top-0 before:bottom-0 before:-left-px before:w-0.5 before:bg-[color:var(--pp-fg)] after:content-[''] after:absolute after:-top-1 after:-left-[5px] after:size-2.5 after:rounded-full after:bg-[color:var(--pp-fg)] after:[box-shadow:0_0_0_2px_var(--pp-bg)] forced-colors:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:after:bg-[CanvasText] forced-colors:after:[box-shadow:0_0_0_2px_Canvas]",
  ghost: "absolute -top-3 -bottom-3 left-0 w-full pointer-events-none [transform:translateX(calc(var(--pp-h,0)*100%))] opacity-0 [transition:opacity_.15s_ease] group-data-[hover]/w:opacity-100 motion-reduce:[transition:none] before:content-[''] before:absolute before:top-3 before:bottom-3 before:-left-[0.5px] before:w-px before:bg-[color:var(--pp-muted)]",
  ghostTime: "absolute bottom-[calc(100%_-_4px)] left-0 py-0.5 px-[7px] rounded-[6px] bg-[color:var(--pp-fg)] text-[color:var(--pp-bg)] text-[13px] font-medium leading-[1.4] tabular-nums whitespace-nowrap [transform:translateX(calc(var(--pp-h,0)*-100%))] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
  seek: "absolute inset-0 w-full h-full m-0 opacity-0 cursor-pointer [touch-action:pan-y] disabled:cursor-default",
  controls: "flex flex-wrap items-center gap-2",
  btn: "inline-flex items-center justify-center gap-1.5 min-w-11 min-h-10 py-0 px-3.5 border border-solid border-[color:var(--pp-control)] rounded-[10px] bg-transparent text-[color:var(--pp-fg)] [font:inherit] text-[13.5px] font-medium tabular-nums cursor-pointer [transition:background-color_.15s_ease,border-color_.15s_ease] enabled:hover:border-[color:var(--pp-fg)] enabled:hover:bg-[color:var(--pp-tint)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  speed: "inline-flex items-center gap-2.5 ml-auto",
  speedLabel: "text-[color:var(--pp-muted)] text-[13px]",
  select: "inline-flex items-center justify-center min-w-11 min-h-10 py-0 px-2.5 border border-solid border-[color:var(--pp-control)] rounded-[10px] bg-[color:var(--pp-bg)] text-[color:var(--pp-fg)] [font:inherit] text-[13.5px] font-medium tabular-nums cursor-pointer appearance-auto [transition:background-color_.15s_ease,border-color_.15s_ease] enabled:hover:border-[color:var(--pp-fg)] enabled:hover:bg-[color:var(--pp-tint)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  note: "flex items-start gap-2.5 m-0 py-3 px-3.5 rounded-[10px] bg-[color:var(--pp-tint)] text-[color:var(--pp-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere] [&>svg]:flex-none [&>svg]:mt-0.5 [&>svg]:text-[color:var(--pp-muted)] forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]",
  below: "grid gap-y-8 gap-x-12 mt-[clamp(28px,4cqi,40px)] @min-[760px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] @min-[760px]:items-start",
  chapters: "min-w-0",
  transcript: "min-w-0",
  h3: "m-0 text-[color:var(--pp-fg)] text-[14px] font-semibold leading-[1.3]",
  h3Chap: "m-0 mb-3 text-[color:var(--pp-fg)] text-[14px] font-semibold leading-[1.3]",
  chapList: "max-h-[30rem] m-0 pt-0 pr-1 pb-0 pl-0 overflow-auto [contain:inline-size] list-none border-t border-solid border-[color:var(--pp-border)]",
  chap: "group/c relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3.5 w-full min-h-12 pt-3 pr-2 pb-3 pl-3.5 border-0 border-b border-solid border-[color:var(--pp-border)] bg-transparent text-[color:var(--pp-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.15s_ease] hover:bg-[color:var(--pp-tint)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] before:content-[''] before:absolute before:left-0 before:-top-px before:-bottom-px before:w-0.5 before:bg-[color:var(--pp-accent)] before:[transform:scaleY(0)] before:[transition:transform_.3s_var(--pp-ease)] aria-[current=true]:before:[transform:scaleY(1)] motion-reduce:[transition:none] motion-reduce:before:[transition:none] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText] forced-colors:aria-[current=true]:outline-2 forced-colors:aria-[current=true]:outline-solid forced-colors:aria-[current=true]:-outline-offset-2 forced-colors:aria-[current=true]:outline-[Highlight]",
  chapN: "text-[color:var(--pp-muted)] [font:500_13px/1.3_var(--pp-mono)] tabular-nums group-aria-[current=true]/c:text-[color:var(--pp-fg)]",
  chapTitle: "text-[14.5px] leading-[1.4] [overflow-wrap:anywhere] group-aria-[current=true]/c:font-semibold",
  chapTime: "text-[color:var(--pp-muted)] text-[13px] leading-[1.3] tabular-nums",
  trHead: "flex flex-wrap items-center justify-between gap-y-2 gap-x-4 mb-3",
  follow: "group/f inline-flex items-center justify-center gap-2 min-w-11 min-h-9 py-0 px-3 border border-solid border-[color:var(--pp-control)] rounded-[10px] bg-transparent text-[color:var(--pp-fg)] [font:inherit] text-[13.5px] font-medium cursor-pointer [transition:background-color_.15s_ease,border-color_.15s_ease] hover:border-[color:var(--pp-fg)] hover:bg-[color:var(--pp-tint)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  followBox: "relative flex-none size-3.5 border border-solid border-[color:var(--pp-control)] rounded-[3px] group-aria-pressed/f:border-[color:var(--pp-fg)] group-aria-pressed/f:bg-[color:var(--pp-fg)] group-aria-pressed/f:after:content-[''] group-aria-pressed/f:after:absolute group-aria-pressed/f:after:left-[3.5px] group-aria-pressed/f:after:top-[0.5px] group-aria-pressed/f:after:w-1 group-aria-pressed/f:after:h-2 group-aria-pressed/f:after:border-solid group-aria-pressed/f:after:border-[color:var(--pp-bg)] group-aria-pressed/f:after:[border-width:0_1.5px_1.5px_0] group-aria-pressed/f:after:[transform:rotate(45deg)] forced-colors:[forced-color-adjust:none] forced-colors:border-[ButtonText] forced-colors:group-aria-pressed/f:border-[ButtonText] forced-colors:group-aria-pressed/f:bg-[ButtonText] forced-colors:group-aria-pressed/f:after:border-[ButtonFace]",
  box: "relative max-h-[clamp(280px,52vh,440px)] overflow-auto [contain:inline-size] border border-solid border-[color:var(--pp-border)] rounded-[10px] text-[color:var(--pp-fg)] forced-colors:border-[CanvasText]",
  lines: "m-0 p-1.5 list-none",
  line: "group/l",
  lineBtn: "group/lb relative grid grid-cols-[4em_minmax(0,1fr)] gap-3 w-full min-h-11 py-2.5 px-3 border-0 rounded-[10px] bg-transparent text-[color:var(--pp-fg)] [font:inherit] text-left cursor-pointer [transition:background-color_.15s_ease,color_.15s_ease] group-data-[state=past]/l:text-[color:var(--pp-muted)] hover:bg-[color:var(--pp-tint)] aria-[current=true]:bg-[color:var(--pp-tint)] aria-[current=true]:text-[color:var(--pp-fg)] aria-[current=true]:before:content-[''] aria-[current=true]:before:absolute aria-[current=true]:before:left-0 aria-[current=true]:before:top-2.5 aria-[current=true]:before:bottom-2.5 aria-[current=true]:before:w-0.5 aria-[current=true]:before:bg-[color:var(--pp-accent)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--pp-focus)] motion-reduce:[transition:none] forced-colors:before:[forced-color-adjust:none] forced-colors:aria-[current=true]:before:bg-[CanvasText] forced-colors:aria-[current=true]:outline-2 forced-colors:aria-[current=true]:outline-solid forced-colors:aria-[current=true]:-outline-offset-2 forced-colors:aria-[current=true]:outline-[Highlight]",
  lineTime: "pt-0.5 text-[color:var(--pp-muted)] text-[13px] leading-[1.5] tabular-nums group-aria-[current=true]/lb:text-[color:var(--pp-fg)]",
  lineBody: "grid gap-0.5 min-w-0",
  speaker: "inline-block text-inherit text-[13px] font-semibold [overflow-wrap:anywhere]",
  lineText: "text-[15px] leading-[1.55] [overflow-wrap:anywhere]",
  hint: "mt-2.5 mb-0 mx-0 text-[color:var(--pp-muted)] text-[13px] leading-[1.45]",
  empty: "m-0 py-6 px-[18px] border border-dashed border-[color:var(--pp-control)] rounded-[10px] text-[color:var(--pp-muted)] text-[15px]",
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
  accent = '#FF5A1F',
  id,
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
    const h = +(6 + v * 88).toFixed(2); // rounded, so server and browser agree
    return <rect key={i} x={i * 4 + 0.7} y={+(50 - h / 2).toFixed(2)} width={2.6} height={h} rx={1.3} />;
  });
  const wave = (
    <svg className={C.svg} viewBox={'0 0 ' + W + ' 100'} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {bars.length ? barRects : <rect x={0} y={49} width={W} height={2} />}
    </svg>
  );

  return (
    <section id={id} data-mech="podcast-player" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-playing={playing || undefined} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : show || 'Podcast episode'}>
      <div className={C.inner}>
        <header className={C.head}>
          <div className={C.cover} aria-hidden={cover ? undefined : true}>
            {cover ? (
              <img className={C.img} src={cover} alt={show ? 'Cover of ' + show : ''} loading="lazy" decoding="async" />
            ) : (
              <span className={C.art}>
                <span className={C.artShow}>{show}</span>
                <span className={C.artEp}>{episode}</span>
              </span>
            )}
          </div>
          <div className={C.intro}>
            <p className={C.kicker}>
              {eyebrow && <span data-m="tag" className={C.eyebrow}>{eyebrow}</span>}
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

        <div data-m="pane" className={C.deck}>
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
            <button data-m="key main" data-main="" type="button" className={C.play} onClick={toggle} disabled={!hasAudio} aria-describedby={hasAudio ? undefined : noteId}>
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
                <span className={C.cur}><MechDrum text={String(clock(at))} /></span>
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
            <button data-m="key" type="button" className={C.btn} onClick={() => seek(exactTime() - 15)} disabled={dur <= 0} aria-label="Back 15 seconds">
              <svg {...ICON}>
                <path d="M4 12a8 8 0 1 0 2.6-5.9" />
                <path d="M4 3.5V8h4.5" />
              </svg>
              <span aria-hidden="true">15</span>
            </button>
            <button data-m="key" type="button" className={C.btn} onClick={() => seek(exactTime() + 30)} disabled={dur <= 0} aria-label="Forward 30 seconds">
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
              <select data-m="key" id={speedId} className={C.select} value={rate} onChange={(e) => setRate(Number(e.target.value))} disabled={!hasAudio}>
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
          <div data-m="pane" className={C.chapters}>
            <h3 className={C.h3Chap}>Chapters</h3>
            {chaps.length === 0 ? (
              <p className={C.empty}>No chapters for this episode.</p>
            ) : (
              <ol className={C.chapList}>
                {chaps.map((c, i) => (
                  <li key={i}>
                    <button type="button" className={C.chap} aria-current={i === chapAt ? 'true' : undefined} onClick={() => pickChapter(c)}>
                      <span data-m="cap" className={C.chapN} aria-hidden="true">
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

          <div data-m="pane" className={C.transcript}>
            <div className={C.trHead}>
              <h3 id={trId} className={C.h3}>
                Transcript
              </h3>
              {lines.length > 0 && (
                <button data-m="key" type="button" className={C.follow} aria-pressed={follow} onClick={() => setFollow((f) => !f)}>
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
                    <li data-m="wheel" key={i} className={C.line} data-state={i === lineAt ? 'now' : i < lineAt ? 'past' : undefined}>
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
    <style>{mech}</style></section>
  );
}
`;export{e as default};