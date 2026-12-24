var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='video-testimonials'] {
  --m-a: var(--vt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='video-testimonials'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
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

export interface VideoCaptions {
  /** WebVTT file. */
  src: string;
  /** Language of the captions, e.g. 'en'. */
  lang?: string;
  /** Name in the player's captions menu. */
  label?: string;
}

export interface VideoTestimonial {
  name: string;
  /** Job, place or anything that says who they are. */
  role?: string;
  /** The line that stands for the video. Always shown, so the wall works without video. */
  quote: string;
  /** Full words of the video, shown in the player and under a "Read transcript" toggle. */
  transcript?: string;
  /** Poster image. Without one the poster is drawn with CSS. */
  poster?: string;
  /** The video. Without one the poster is a quote card with no play button. */
  src?: string;
  /** Captions track, shown by default and switched with the captions button. */
  captions?: VideoCaptions;
  /** Display only, e.g. '1:24'. */
  duration?: string;
  /** Puts a "Sample" tag on the item. */
  sample?: boolean;
}

/**
 * VideoTestimonials — a wall of portrait film frames. Pick one and the frame
 * lifts off the wall and grows into a player with its transcript beside it,
 * then plays (with sound, because the visitor asked). Captions on by default,
 * one video at a time across every instance on the page, Escape flies it back.
 * Items without a video show as quote cards. Zero dependencies besides React.
 */
export interface VideoTestimonialsProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The testimonials. Defaults to sample items with no video. */
  items?: VideoTestimonial[];
  /** Shown when items is empty. */
  emptyText?: string;
  /** Minimum height of the section, e.g. '100svh'. */
  height?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  /** @deprecated Has no effect: the section no longer draws a glow or film marks. */
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Sample items: invented people, no real video. Replace them with your own. */
const SAMPLE_ITEMS: VideoTestimonial[] = [
  {
    name: 'Ilse Marquardt',
    role: 'Runs a two-chair barber shop',
    quote: 'Saturday bookings stopped slipping through the cracks the week the new site went live.',
    transcript: 'We used to take bookings by phone between cuts, and we lost a few every Saturday. Now people book themselves at night, and the chair is full by Friday. I did not expect a website to change my weekend.',
    duration: '0:48',
    sample: true,
  },
  {
    name: 'Tomasz Aberley',
    role: 'Owner, a corner bakery',
    quote: 'People find the opening hours now instead of ringing us at six in the morning.',
    duration: '0:36',
    sample: true,
  },
  {
    name: 'Noor Calloway',
    role: 'Physiotherapist',
    quote: 'Patients arrive knowing what to bring. That alone saves me ten minutes a visit.',
    transcript: 'The new pages explain the first visit step by step. People turn up with their referral letter and comfortable clothes, so we start on time and nobody feels rushed.',
    duration: '1:05',
    sample: true,
  },
  {
    name: 'Bastian Okoro',
    role: 'Wedding photographer',
    quote: 'The gallery loads fast on a phone, which is where couples look at it.',
    duration: '0:52',
    sample: true,
  },
  {
    name: 'Freya Lindqvist',
    role: 'Language school director',
    quote: 'Enquiries doubled, and they are better enquiries: people already know the level they need.',
    transcript: 'The level test on the site does the first conversation for us. When someone writes in, they already know whether they need the beginner or the evening course.',
    duration: '1:12',
    sample: true,
  },
  {
    name: 'Matteo Reyes-Whitfield',
    role: 'Family-run hardware store',
    quote: 'My father said it looks like us. That was the whole brief.',
    duration: '0:29',
    sample: true,
  },
];

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/vt relative isolate overflow-clip grid content-center box-border w-full [padding:var(--cg-section-y,clamp(64px,9cqi,120px))_max(var(--cg-section-x,clamp(20px,5cqi,56px)),calc((100%_-_var(--cg-section-max,1240px))_/_2_+_var(--cg-section-x,clamp(20px,5cqi,56px))))] bg-[color:var(--vt-bg)] text-[color:var(--vt-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--vt-accent:var(--cg-accent,var(--vt-accent-prop,#ff5a1f))] [--vt-film:#141414] [--vt-film-fg:#f5f5f5] [--vt-film-muted:#a3a3a3] [--vt-ease:cubic-bezier(0.2,0.8,0.2,1)] [--vt-display:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] [--vt-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] [--vt-card:var(--vt-bg)] [--vt-card-fg:var(--vt-fg)] [--vt-focus:var(--cg-focus,var(--vt-fg))] data-[theme=dark]:[--vt-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--vt-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--vt-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--vt-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--vt-control:#5e5e5e] data-[theme=dark]:[--vt-tint:rgb(255_255_255/0.04)] data-[theme=light]:[--vt-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--vt-fg:var(--cg-fg,#101011)] data-[theme=light]:[--vt-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--vt-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--vt-control:#8f8f8f] data-[theme=light]:[--vt-tint:rgb(0_0_0/0.035)] [&_*]:box-border",
  inner: "@container w-full max-w-[var(--cg-section-max,1240px)] mx-auto",
  head: "grid gap-6 mb-[clamp(28px,4cqi,48px)] @min-[760px]:grid-cols-[minmax(0,1fr)_auto] @min-[760px]:items-end",
  intro: "min-w-0",
  eyebrow: "inline-flex items-center gap-2.5 m-0 mb-3.5 text-[color:var(--vt-muted)] text-[14px] font-medium leading-[1.3] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:size-1.5 before:rounded-full before:bg-[color:var(--vt-accent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  title: "m-0 max-w-[18ch] [font-family:var(--vt-display)] text-[length:var(--cg-title-size,clamp(2.2rem,5.4cqi,3.75rem))] font-semibold leading-[1.06] tracking-[-0.03em] [text-wrap:balance] [overflow-wrap:anywhere]",
  text: "max-w-[56ch] mt-3.5 mb-0 mx-0 text-[color:var(--vt-muted)] text-[16px] leading-[1.6] [overflow-wrap:anywhere]",
  count: "grid gap-1 m-0 pl-4 border-l border-[color:var(--vt-border)] forced-colors:border-[CanvasText]",
  countN: "[font-family:var(--vt-display)] text-[22px] font-semibold tracking-[-0.02em]",
  countV: "text-[color:var(--vt-muted)] text-[14px]",
  wall: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-y-10 gap-x-[clamp(16px,2.4cqi,28px)] m-0 p-0 list-none @min-[520px]:gap-y-12",
  item: "min-w-0",
  tile: "grid gap-4 min-w-0",
  poster: "relative block w-full aspect-[4/5] m-0 p-0 overflow-clip @container border border-solid border-[color:var(--vt-border)] rounded-[10px] [font:inherit] text-left [transition:opacity_.2s_ease] motion-reduce:[transition:none]",
  posterBtn: "group/p [--vt-chip-bg:var(--vt-film)] [--vt-chip-fg:var(--vt-film-muted)] [--vt-chip-line:rgb(255_255_255/0.16)] bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--vt-focus)] data-[lifted]:opacity-0 forced-colors:border-[ButtonText]",
  card: "[--vt-chip-bg:transparent] [--vt-chip-fg:var(--vt-muted)] [--vt-chip-line:var(--vt-border)] flex flex-col justify-end pt-14 px-[22px] pb-6 bg-[color:var(--vt-bg)] text-[color:var(--vt-fg)] forced-colors:border-[CanvasText]",
  art: "absolute inset-0 block bg-[color:var(--vt-film)] data-[tone='1']:bg-[#181818] data-[tone='2']:bg-[#1c1c1c] data-[tone='3']:bg-[#121212] data-[tone='4']:bg-[#1a1a1a] [transition:transform_.6s_var(--vt-ease)] motion-safe:group-hover/p:[transform:scale(1.03)] motion-reduce:[transition:none]",
  img: "absolute inset-0 w-full h-full object-cover",
  mono: "absolute left-[9%] top-[16%] text-transparent [font-family:var(--vt-display)] text-[length:44cqi] font-semibold leading-[0.9] tracking-[-0.06em] [-webkit-text-stroke:1px_rgb(255_255_255/0.28)] whitespace-nowrap forced-colors:hidden",
  tags: "absolute top-3.5 left-4 right-4 flex flex-wrap justify-between gap-1.5",
  pt: "before:content-[attr(data-t)]",
  code: "py-0.5 px-[7px] border border-solid border-[color:var(--vt-chip-line)] rounded-[6px] bg-[color:var(--vt-chip-bg)] text-[color:var(--vt-chip-fg)] [font:500_13px/1.5_var(--vt-mono)] tracking-[0.02em]",
  tag: "py-0.5 px-[7px] border border-solid border-[color:var(--vt-chip-line)] rounded-[6px] bg-[color:var(--vt-chip-bg)] text-[color:var(--vt-chip-fg)] [font:500_13px/1.5_var(--vt-mono)] tracking-[0.02em] forced-colors:border-[CanvasText]",
  play: "absolute left-4 right-4 bottom-4 flex flex-wrap items-center gap-2.5",
  disc: "grid place-items-center flex-none size-12 rounded-full bg-[color:var(--vt-film-fg)] text-[color:var(--vt-film)] [transition:opacity_.15s_ease] group-hover/p:opacity-[0.86] motion-reduce:[transition:none] [&>svg]:ml-[3px] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",
  playText: "py-1 px-2 rounded-[6px] bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] text-[13.5px] font-medium",
  dur: "text-[color:var(--vt-film-muted)] font-medium",
  mark: "block h-[0.5em] text-[color:var(--vt-accent)] [font-family:Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif] text-[72px] leading-[0.9]",
  cardQuote: "mt-3 mb-0 mx-0 [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[length:clamp(17px,7.6cqi,20px)] [&>p]:font-medium [&>p]:leading-[1.35] [&>p]:tracking-[-0.01em] [&>p]:[overflow-wrap:anywhere]",
  meta: "grid gap-1 min-w-0 py-0 px-1",
  quote: "mt-0 mb-2 mx-0 [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[16px] [&>p]:leading-[1.45] [&>p]:[overflow-wrap:anywhere]",
  name: "flex items-baseline gap-2.5 m-0 text-[15px] font-semibold [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-4 before:h-px before:self-center before:bg-[color:var(--vt-control)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  role: "m-0 text-[color:var(--vt-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  roleMeta: "m-0 pl-[26px] text-[color:var(--vt-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  details: "group/d mt-1",
  summary: "inline-flex items-center gap-2 min-h-11 py-0 px-1 rounded-[10px] text-[14px] font-medium underline decoration-[color:var(--vt-control)] decoration-1 underline-offset-4 hover:decoration-[color:var(--vt-fg)] list-none cursor-pointer [&::-webkit-details-marker]:hidden after:content-['+'] after:[font-family:var(--vt-mono)] after:[transition:transform_.25s_var(--vt-ease)] group-open/d:after:[transform:rotate(45deg)] motion-reduce:after:[transition:none] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vt-focus)]",
  transcriptText: "mt-1 mb-0 mx-0 text-[color:var(--vt-muted)] text-[15px] leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]",
  transcriptAside: "mt-1 mb-0 mx-0 text-[color:var(--vt-muted)] text-[16px] leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]",
  empty: "m-0 py-12 px-6 border border-dashed border-[color:var(--vt-control)] rounded-[10px] text-[color:var(--vt-muted)] text-center",
  dialog: "fixed inset-0 w-full h-full max-w-none max-h-none m-0 p-[clamp(12px,3vw,40px)] overflow-auto overscroll-contain border-0 bg-transparent text-[color:var(--vt-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] open:grid open:place-items-center backdrop:bg-transparent",
  scrim: "fixed inset-0 bg-[rgb(0_0_0/0.72)]",
  panel: "relative isolate grid grid-cols-[minmax(0,1fr)] gap-y-[18px] gap-x-8 w-[min(1080px,100%)] p-[clamp(14px,2.4vw,28px)] text-[color:var(--vt-fg)] min-[820px]:grid-cols-[auto_minmax(0,1fr)]",
  sheet: "absolute inset-0 -z-10 border border-[color:var(--vt-border)] rounded-[10px] bg-[color:var(--vt-bg)] forced-colors:border-[CanvasText]",
  bar: "flex flex-wrap items-center justify-between gap-y-2 gap-x-4 min-[820px]:col-span-full",
  barCode: "[--vt-chip-bg:transparent] [--vt-chip-fg:var(--vt-muted)] [--vt-chip-line:var(--vt-border)] inline-flex items-center gap-2.5 text-[color:var(--vt-muted)] [font:500_13px/1.3_var(--vt-mono)] tracking-[0.02em]",
  btn: "inline-flex items-center justify-center gap-2 min-w-11 min-h-10 py-0 px-3.5 border border-[color:var(--vt-control)] rounded-[10px] bg-transparent text-[color:var(--vt-fg)] [font:inherit] text-[13.5px] font-medium cursor-pointer [transition:background-color_.15s_ease,border-color_.15s_ease] hover:border-[color:var(--vt-fg)] hover:bg-[color:var(--vt-tint)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vt-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  cc: "aria-pressed:border-[color:var(--vt-fg)] aria-pressed:bg-[color:var(--vt-fg)] aria-pressed:text-[color:var(--vt-bg)] forced-colors:aria-pressed:border-[3px]",
  ccIcon: "py-px px-1 border-[1.5px] border-solid border-current rounded-[6px] [font:700_10px/1.2_var(--vt-mono)]",
  stage: "group/st relative justify-self-center w-[min(100%,520px,calc((100dvh_-_160px)*0.8))] min-w-[min(100%,240px)] aspect-[4/5] overflow-clip @container rounded-[10px] bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] origin-top-left min-[820px]:w-[min(460px,44vw,calc((100dvh_-_160px)*0.8))]",
  video: "absolute inset-0 w-full h-full object-contain bg-transparent group-data-[ready]/st:bg-[color:var(--vt-film)]",
  error: "absolute left-3.5 right-3.5 bottom-3.5 m-0 py-3 px-3.5 border border-[rgb(255_255_255/0.2)] rounded-[10px] bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] text-[15px] leading-[1.45] forced-colors:border-[CanvasText]",
  aside: "grid content-start gap-2.5 min-w-0",
  dName: "m-0 [font-family:var(--vt-display)] text-[length:clamp(24px,3vw,34px)] font-semibold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]",
  dQuote: "mt-2.5 mb-0 mx-0 pl-4 border-l-2 border-[color:var(--vt-accent)] forced-colors:border-[CanvasText] [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[length:clamp(18px,1.8vw,21px)] [&>p]:leading-[1.35] [&>p]:[overflow-wrap:anywhere]",
  tools: "flex flex-wrap items-center gap-2 mt-2",
  nav: "inline-flex flex-wrap gap-2",
  note: "flex-[1_1_16em] m-0 text-[color:var(--vt-muted)] text-[14px] leading-[1.45]",
  transcript: "mt-2 pt-3.5 border-t border-[color:var(--vt-border)]",
  label: "m-0 text-[color:var(--vt-muted)] text-[13px] font-medium leading-[1.3]",
  sr: "sr-only",
};

const PLAY_EVENT = 'cg-video-testimonials:play';
const MOTION = '(prefers-reduced-motion: reduce)';
const EASE = 'cubic-bezier(0.2,0.8,0.2,1)';
const reducedNow = () => window.matchMedia(MOTION).matches;
const frameCode = (i: number) => 'VT-' + String(i + 1).padStart(2, '0');
const initials = (name: string) =>
  name
    .trim()
    .split(/\\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => (Array.from(w)[0] ?? '').toUpperCase())
    .join('');

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path d="M6 3.8v12.4L16.2 10z" fill="currentColor" />
    </svg>
  );
}

export default function VideoTestimonials({
  eyebrow = 'Sample video testimonials',
  title = 'Heard it from them, not from us.',
  text = 'Short films from the people we work with. Pick one to watch it with captions, or read what they said right here.',
  items = SAMPLE_ITEMS,
  emptyText = 'No testimonials yet.',
  height,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
}: VideoTestimonialsProps) {
  const uid = useId();
  const titleId = uid + '-title';
  const nameId = uid + '-name';
  const list = items.filter((it) => it.name.trim() !== '' || it.quote.trim() !== '');
  const playable = list.flatMap((it, i) => (it.src ? [i] : []));

  const [active, setActive] = useState<number | null>(null);
  const [playToken, setPlayToken] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(true);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posters = useRef(new Map<number, HTMLButtonElement>());
  const fromRect = useRef<DOMRect | null>(null);
  const shown = useRef<number | null>(null);
  const closing = useRef(false);
  const swapping = useRef(false);
  const anims = useRef<Animation[]>([]);

  const item = active !== null ? list[active] : undefined;

  const stopAnims = () => {
    for (const a of anims.current) a.cancel();
    anims.current = [];
  };
  const run = (el: Element | null, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
    if (!el || typeof el.animate !== 'function') return null;
    const a = el.animate(frames, opts);
    anims.current.push(a);
    return a;
  };
  // Transform that puts the stage exactly over a poster's box.
  const toPoster = (stage: HTMLElement, box: DOMRect | null) => {
    const to = stage.getBoundingClientRect();
    if (!box || box.width === 0 || to.width === 0 || to.height === 0) return null;
    return \`translate(\${box.left - to.left}px, \${box.top - to.top}px) scale(\${box.width / to.width}, \${box.height / to.height})\`;
  };

  // One video at a time: across this component and every other instance on the page.
  useEffect(() => {
    const onOther = (e: Event) => {
      const other: unknown = e instanceof CustomEvent ? e.detail : null;
      const own = videoRef.current;
      if (own && other !== own && !own.paused) own.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, []);

  useEffect(() => () => stopAnims(), []);

  // Open the dialog, then fly the stage from the poster (or cross-fade when switching).
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (active === null || !dialog) return;
    shown.current = active;
    if (!dialog.open) {
      closing.current = false;
      dialog.showModal();
      closeRef.current?.focus();
      stopAnims();
      if (reducedNow()) return;
      const stage = stageRef.current;
      const from = stage ? toPoster(stage, fromRect.current) : null;
      if (stage && from) run(stage, [{ transform: from }, { transform: 'none' }], { duration: 560, easing: EASE });
      run(scrimRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
      run(sheetRef.current, [{ opacity: 0, transform: 'scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: 90, easing: EASE, fill: 'backwards' });
      run(asideRef.current, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 180, easing: EASE, fill: 'backwards' });
    } else if (swapping.current) {
      swapping.current = false;
      stopAnims();
      if (reducedNow()) return;
      run(stageRef.current, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
      run(asideRef.current, [{ opacity: 0, transform: 'translateX(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE });
    }
  }, [active]);

  // If the items change under an open player and its item is gone, close it.
  useEffect(() => {
    if (active !== null && !list[active]?.src) dialogRef.current?.close();
  });

  // Play only after the visitor chose a video (playToken changes on their click or key press).
  useEffect(() => {
    if (playToken === 0) return;
    const video = videoRef.current;
    if (!video) return;
    const p = video.play();
    // Blocked or broken: the native controls stay, and onError shows the message.
    p.catch(() => {});
  }, [playToken]);

  // Captions on or off, kept in step with the native captions menu.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const tracks = video.textTracks;
    for (const t of Array.from(tracks)) if (t.kind === 'captions' || t.kind === 'subtitles') t.mode = captionsOn ? 'showing' : 'hidden';
    const sync = () => {
      const t = Array.from(tracks).find((x) => x.kind === 'captions' || x.kind === 'subtitles');
      if (t && t.mode !== 'disabled') setCaptionsOn(t.mode === 'showing');
    };
    tracks.addEventListener('change', sync);
    return () => tracks.removeEventListener('change', sync);
  }, [active, captionsOn]);

  const open = (i: number) => {
    fromRect.current = posters.current.get(i)?.getBoundingClientRect() ?? null;
    setFailed(false);
    setReady(false);
    setActive(i);
    setPlayToken((t) => t + 1);
  };

  const step = (dir: 1 | -1) => {
    if (active === null || playable.length < 2) return;
    const at = playable.indexOf(active);
    const next = playable[(at + dir + playable.length) % playable.length];
    if (next === undefined) return;
    videoRef.current?.pause();
    swapping.current = true;
    setFailed(false);
    setReady(false);
    setActive(next);
    setPlayToken((t) => t + 1);
  };

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;
    closing.current = true;
    videoRef.current?.pause();
    stopAnims();
    const finish = () => {
      if (dialog.open) dialog.close();
    };
    const stage = stageRef.current;
    if (reducedNow() || !stage) return finish();
    const box = shown.current !== null ? posters.current.get(shown.current)?.getBoundingClientRect() ?? null : null;
    const onScreen = box !== null && box.bottom > 0 && box.top < window.innerHeight;
    const target = onScreen ? toPoster(stage, box) : null;
    const fade: KeyframeAnimationOptions = { duration: 300, easing: 'ease-in', fill: 'forwards' };
    run(asideRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });
    run(sheetRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' });
    run(scrimRef.current, [{ opacity: 1 }, { opacity: 0 }], { ...fade, duration: 420 });
    const a = target
      ? run(stage, [{ transform: 'none' }, { transform: target }], { duration: 440, easing: EASE, fill: 'forwards' })
      : run(stage, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.96)' }], fade);
    if (a) a.onfinish = finish;
    else finish();
  };

  // Native close (Escape the browser did not let us animate, or our own close): tidy up, focus the poster.
  const onClose = () => {
    closing.current = false;
    stopAnims();
    videoRef.current?.pause();
    const back = shown.current;
    shown.current = null;
    setActive(null);
    if (back !== null) posters.current.get(back)?.focus();
  };

  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget || e.target === scrimRef.current) requestClose();
  };

  const onPlay = (e: SyntheticEvent<HTMLVideoElement>) => {
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));
  };

  const plural = (n: number, one: string, many: string) => n + ' ' + (n === 1 ? one : many);
  const vars = { '--vt-accent-prop': accent, minHeight: height } as CSSProperties;
  const nextName = active !== null && playable.length > 1 ? list[playable[(playable.indexOf(active) + 1) % playable.length] ?? -1]?.name : undefined;
  const prevName = active !== null && playable.length > 1 ? list[playable[(playable.indexOf(active) - 1 + playable.length) % playable.length] ?? -1]?.name : undefined;

  return (
    <section id={id} data-mech="video-testimonials" className={C.root + ' ' + className} data-theme={theme} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : eyebrow || 'Video testimonials'}>
      <div className={C.inner}>
        <header className={C.head}>
          <div className={C.intro}>
            {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}
            {title && (
              <h2 id={titleId} className={C.title}>
                {title}
              </h2>
            )}
            {text && <p className={C.text}>{text}</p>}
          </div>
          {list.length > 0 && (
            <p className={C.count}>
              <span className={C.countN}>{plural(list.length, 'story', 'stories')}</span>
              <span className={C.countV}>{playable.length > 0 ? plural(playable.length, 'film', 'films') + ', all with transcripts' : 'Read as quotes'}</span>
            </p>
          )}
        </header>

        {list.length === 0 ? (
          <p className={C.empty}>{emptyText}</p>
        ) : (
          <ul className={C.wall} role="list">
            {list.map((it, i) => {
              const tone = String(i % 5);
              const tid = uid + '-t' + i;
              const tags = (
                <>
                  <span data-m="cap" className={C.code + ' ' + C.pt} data-t={frameCode(i)} />
                  {it.sample && <span className={C.tag + ' ' + C.pt} data-t="Sample" />}
                </>
              );
              return (
                <li key={i} className={C.item}>
                  <article data-m="pane" className={C.tile} aria-labelledby={tid}>
                    {it.src ? (
                      <button data-m="slab"
                        type="button"
                        ref={(el) => {
                          if (el) posters.current.set(i, el);
                          else posters.current.delete(i);
                        }}
                        className={C.poster + ' ' + C.posterBtn}
                        data-lifted={active === i || undefined}
                        aria-label={'Play' + (it.duration ? ' · ' + it.duration : '') + ', testimonial from ' + it.name}
                        onClick={() => open(i)}
                      >
                        <span className={C.art} data-tone={tone} aria-hidden="true">
                          {it.poster ? <img className={C.img} src={it.poster} alt="" loading="lazy" decoding="async" /> : <span className={C.mono + ' ' + C.pt} data-t={initials(it.name)} />}
                        </span>
                        <span className={C.tags} aria-hidden="true">
                          {tags}
                        </span>
                        <span className={C.play} aria-hidden="true">
                          <span className={C.disc}>
                            <PlayIcon />
                          </span>
                          <span className={C.playText}>
                            Play{it.duration ? <span className={C.dur}> · {it.duration}</span> : null}
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div data-m="slab" className={C.poster + ' ' + C.card} data-tone={tone}>
                        <span className={C.tags} aria-hidden="true">
                          {tags}
                        </span>
                        <span className={C.mark} aria-hidden="true">
                          “
                        </span>
                        <blockquote className={C.cardQuote}>
                          <p>{it.quote}</p>
                        </blockquote>
                      </div>
                    )}
                    <div className={C.meta}>
                      {it.src && (
                        <blockquote className={C.quote}>
                          <p>“{it.quote}”</p>
                        </blockquote>
                      )}
                      <p id={tid} className={C.name}>
                        {it.name}
                        {it.sample && <span className={C.sr}>, sample</span>}
                      </p>
                      {it.role && <p className={C.roleMeta}>{it.role}</p>}
                      {it.transcript && (
                        <details className={C.details}>
                          <summary className={C.summary}>Read transcript</summary>
                          <p data-m="hatch" className={C.transcriptText}>{it.transcript}</p>
                        </details>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <dialog ref={dialogRef} className={C.dialog} aria-labelledby={nameId} onCancel={(e) => { e.preventDefault(); requestClose(); }} onClose={onClose} onClick={onDialogClick}>
        <div ref={scrimRef} className={C.scrim} />
        {item && active !== null && (
          <div data-m="drop" className={C.panel}>
            <div ref={sheetRef} className={C.sheet} aria-hidden="true" />
            <div className={C.bar}>
              <span className={C.barCode}>
                {frameCode(active)}
                {item.sample && <span className={C.tag}>Sample</span>}
              </span>
              <button data-m="key" ref={closeRef} type="button" className={C.btn} onClick={requestClose}>
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 5l10 10M15 5 5 15" />
                </svg>
                <span>Close</span>
              </button>
            </div>
            <div ref={stageRef} className={C.stage} data-ready={ready || undefined}>
              <span className={C.art} data-tone={String(active % 5)} aria-hidden="true">
                {item.poster ? <img className={C.img} src={item.poster} alt="" /> : <span className={C.mono}>{initials(item.name)}</span>}
              </span>
              {item.src && !failed && (
                <video
                  key={active}
                  ref={videoRef}
                  className={C.video}
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.poster}
                  src={item.src}
                  aria-label={'Testimonial from ' + item.name}
                  onPlay={onPlay}
                  onLoadedData={() => setReady(true)}
                  onError={() => setFailed(true)}
                >
                  {item.captions && <track kind="captions" default src={item.captions.src} srcLang={item.captions.lang ?? 'en'} label={item.captions.label ?? 'Captions'} />}
                </video>
              )}
              {failed && (
                <p className={C.error} role="status">
                  This video could not be loaded. The transcript has every word.
                </p>
              )}
            </div>
            <div ref={asideRef} className={C.aside}>
              <h3 id={nameId} className={C.dName}>
                {item.name}
              </h3>
              {item.role && <p className={C.role}>{item.role}</p>}
              <blockquote className={C.dQuote}>
                <p>“{item.quote}”</p>
              </blockquote>
              <div className={C.tools}>
                {item.captions ? (
                  <button data-m="key" type="button" className={C.btn + ' ' + C.cc} aria-pressed={captionsOn} disabled={failed} onClick={() => setCaptionsOn((c) => !c)}>
                    <span className={C.ccIcon} aria-hidden="true">
                      CC
                    </span>
                    <span>Captions {captionsOn ? 'on' : 'off'}</span>
                  </button>
                ) : (
                  <p className={C.note}>No captions file for this film. The transcript below has every word.</p>
                )}
                {playable.length > 1 && (
                  <span className={C.nav}>
                    <button data-m="key" type="button" className={C.btn} onClick={() => step(-1)}>
                      <span aria-hidden="true">←</span> Previous<span className={C.sr}>: {prevName}</span>
                    </button>
                    <button data-m="key" type="button" className={C.btn} onClick={() => step(1)}>
                      Next<span className={C.sr}>: {nextName}</span> <span aria-hidden="true">→</span>
                    </button>
                  </span>
                )}
              </div>
              <div className={C.transcript}>
                <p className={C.label}>Transcript</p>
                <p data-m="hatch" className={C.transcriptAside}>{item.transcript ?? item.quote}</p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    <style>{mech}</style></section>
  );
}
`;export{e as default};