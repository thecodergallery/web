var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react';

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
  decoration?: 'default' | 'none';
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
  root: "group/vt relative isolate overflow-clip grid content-center box-border w-full py-[clamp(48px,8vw,112px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--vt-bg)] text-[color:var(--vt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--vt-accent:var(--cg-accent,var(--vt-accent-prop,#f26be8))] [--vt-on-accent:var(--cg-accent-text,var(--cg-ink,#1d0a1b))] [--vt-film:#0d080e] [--vt-film-fg:#f8eef6] [--vt-film-muted:#bfaebd] [--vt-ease:cubic-bezier(0.2,0.8,0.2,1)] [--vt-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--vt-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--vt-bg:var(--cg-bg,#0f0a10)] data-[theme=dark]:[--vt-fg:var(--cg-fg,#f8eef6)] data-[theme=dark]:[--vt-muted:var(--cg-muted,#b7a3b3)] data-[theme=dark]:[--vt-card:var(--cg-card,#1a121b)] data-[theme=dark]:[--vt-card-fg:var(--cg-card-fg,var(--vt-fg))] data-[theme=dark]:[--vt-border:var(--cg-border,#3b2a3a)] data-[theme=dark]:[--vt-mark:var(--vt-accent)] data-[theme=dark]:[--vt-focus:var(--cg-focus,var(--vt-accent))] data-[theme=dark]:[--vt-shadow:0_50px_120px_-40px_rgb(0_0_0/0.8)] data-[theme=light]:[--vt-bg:var(--cg-bg,#fbf6f9)] data-[theme=light]:[--vt-fg:var(--cg-fg,#1f1020)] data-[theme=light]:[--vt-muted:var(--cg-muted,#6c5869)] data-[theme=light]:[--vt-card:var(--cg-card,#ffffff)] data-[theme=light]:[--vt-card-fg:var(--cg-card-fg,var(--vt-fg))] data-[theme=light]:[--vt-border:var(--cg-border,#ead8e6)] data-[theme=light]:[--vt-mark:color-mix(in_oklab,var(--vt-accent)_55%,#000)] data-[theme=light]:[--vt-focus:var(--cg-focus,var(--vt-mark))] data-[theme=light]:[--vt-shadow:0_50px_120px_-50px_rgb(40_10_36/0.45)] [&_*]:box-border",
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(48%_40%_at_88%_0%,color-mix(in_oklab,var(--vt-accent)_18%,transparent),transparent_70%),radial-gradient(40%_36%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_10%,transparent),transparent_70%)] group-data-[decoration=none]/vt:hidden forced-colors:hidden",
  inner: "@container w-full max-w-[1240px] mx-auto",
  head: "grid gap-6 mb-[clamp(32px,5cqi,64px)] @min-[760px]:grid-cols-[minmax(0,1fr)_auto] @min-[760px]:items-end",
  intro: "min-w-0",
  eyebrow: "inline-flex items-center gap-2.5 m-0 mb-[18px] text-[color:var(--vt-muted)] [font:600_12px/1.3_var(--vt-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-[9px] before:h-[9px] before:rounded-full before:bg-[color:var(--vt-mark)] before:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--vt-accent)_22%,transparent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  title: "m-0 max-w-[16ch] [font-family:var(--vt-display)] text-[length:clamp(34px,6.4cqi,78px)] font-bold leading-none tracking-[-0.035em] [text-wrap:balance] [overflow-wrap:anywhere]",
  text: "max-w-[52ch] mt-5 mb-0 mx-0 text-[color:var(--vt-muted)] text-[length:clamp(16px,2cqi,18px)] leading-[1.6] [overflow-wrap:anywhere]",
  count: "grid gap-1 m-0 pl-4 border-l-2 border-[color:var(--vt-mark)] forced-colors:border-[CanvasText]",
  countN: "[font-family:var(--vt-display)] text-[24px] font-[650] tracking-[-0.02em]",
  countV: "text-[color:var(--vt-muted)] text-[14px]",
  wall: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-y-10 gap-x-[clamp(16px,2.4cqi,28px)] m-0 p-0 list-none @min-[520px]:gap-y-14 @min-[520px]:pb-8",
  item: "min-w-0 @min-[520px]:even:[transform:translateY(32px)]",
  tile: "grid gap-4 min-w-0",
  poster: "relative block w-full aspect-[4/5] m-0 p-0 overflow-clip @container border border-solid rounded-[18px] [font:inherit] text-left [transition:transform_.45s_var(--vt-ease),opacity_.2s_ease] motion-reduce:[transition:none]",
  posterBtn: "group/p [--vt-chip-bg:var(--vt-film)] [--vt-chip-fg:var(--vt-film-fg)] [--vt-perf:rgb(255_255_255/0.16)] border-transparent bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] cursor-pointer motion-safe:hover:[transform:translateY(-4px)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-[color:var(--vt-focus)] data-[lifted]:opacity-0 forced-colors:border-[ButtonText]",
  card: "[--vt-chip-bg:color-mix(in_oklab,var(--vt-card-fg)_8%,var(--vt-card))] [--vt-chip-fg:var(--vt-card-fg)] [--vt-perf:color-mix(in_oklab,var(--vt-card-fg)_14%,transparent)] flex flex-col justify-end pt-16 px-6 pb-[26px] border-[color:var(--vt-border)] [background:radial-gradient(80%_60%_at_100%_0%,color-mix(in_oklab,var(--vt-accent)_14%,transparent),transparent_70%),var(--vt-card)] data-[tone='1']:[background:radial-gradient(80%_60%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_12%,transparent),transparent_70%),var(--vt-card)] data-[tone='3']:[background:radial-gradient(80%_60%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_12%,transparent),transparent_70%),var(--vt-card)] group-data-[decoration=none]/vt:[background:var(--vt-card)]! text-[color:var(--vt-card-fg)] forced-colors:border-[CanvasText]",
  art: "absolute inset-0 block [background:radial-gradient(110%_75%_at_18%_8%,color-mix(in_oklab,var(--vt-accent)_62%,transparent),transparent_62%),linear-gradient(165deg,color-mix(in_oklab,var(--vt-accent)_30%,#1b0c1c),var(--vt-film)_78%)] data-[tone='1']:[background:radial-gradient(90%_70%_at_92%_88%,color-mix(in_oklab,var(--vt-accent)_58%,transparent),transparent_66%),linear-gradient(200deg,#2a1230,var(--vt-film)_80%)] data-[tone='2']:[background:radial-gradient(70%_50%_at_50%_34%,color-mix(in_oklab,var(--vt-accent)_45%,#ffe3c4),transparent_72%),linear-gradient(180deg,#1c0e1d,var(--vt-film))] data-[tone='3']:[background:linear-gradient(120deg,transparent_38%,color-mix(in_oklab,var(--vt-accent)_40%,transparent)_50%,transparent_62%),linear-gradient(160deg,#301633,var(--vt-film)_70%)] data-[tone='4']:[background:radial-gradient(120%_60%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_52%,#ffb38a),transparent_60%),linear-gradient(20deg,#24102a,var(--vt-film)_72%)] group-data-[decoration=none]/vt:[background:color-mix(in_oklab,var(--vt-accent)_16%,var(--vt-film))]! [transition:transform_.7s_var(--vt-ease)] motion-safe:group-hover/p:[transform:scale(1.05)] motion-reduce:[transition:none]",
  img: "absolute inset-0 w-full h-full object-cover",
  mono: "absolute left-[9%] top-[16%] text-transparent [font-family:var(--vt-display)] text-[length:44cqi] font-extrabold leading-[0.9] tracking-[-0.06em] [-webkit-text-stroke:1.5px_rgb(255_255_255/0.5)] whitespace-nowrap forced-colors:hidden",
  perf: "absolute inset-0 pointer-events-none [background-image:repeating-linear-gradient(to_bottom,var(--vt-perf)_0_7px,transparent_7px_16px),repeating-linear-gradient(to_bottom,var(--vt-perf)_0_7px,transparent_7px_16px)] [background-size:5px_100%,5px_100%] [background-position:6px_0,calc(100%_-_6px)_0] bg-no-repeat group-data-[decoration=none]/vt:hidden forced-colors:hidden",
  tags: "absolute top-3.5 left-5 right-5 flex flex-wrap justify-between gap-1.5",
  pt: "before:content-[attr(data-t)]",
  code: "py-1 px-2 rounded-md bg-[color:var(--vt-chip-bg)] text-[color:var(--vt-chip-fg)] [font:600_11px/1.3_var(--vt-mono)] tracking-[0.12em] uppercase",
  tag: "py-1 px-2 rounded-md border border-dashed border-[color:var(--vt-mark)] bg-[color:var(--vt-chip-bg)] text-[color:var(--vt-chip-fg)] [font:600_11px/1.3_var(--vt-mono)] tracking-[0.12em] uppercase forced-colors:border-[CanvasText]",
  play: "absolute left-5 right-5 bottom-[18px] flex flex-wrap items-center gap-2.5",
  disc: "grid place-items-center flex-none w-[52px] h-[52px] rounded-full bg-[color:var(--vt-accent)] text-[color:var(--vt-on-accent)] [box-shadow:0_0_0_6px_color-mix(in_oklab,var(--vt-accent)_24%,transparent)] [transition:transform_.35s_var(--vt-ease)] motion-safe:group-hover/p:[transform:scale(1.08)] motion-reduce:[transition:none] [&>svg]:ml-[3px] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",
  playText: "py-1.5 px-2.5 rounded-lg bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] text-[14px] font-[650]",
  dur: "text-[color:var(--vt-film-muted)] font-medium",
  mark: "block h-[0.5em] text-[color:var(--vt-mark)] [font-family:Georgia,'Times_New_Roman',serif] text-[88px] leading-[0.9]",
  cardQuote: "mt-3 mb-0 mx-0 [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[length:clamp(18px,8cqi,22px)] [&>p]:font-[550] [&>p]:leading-[1.35] [&>p]:tracking-[-0.01em] [&>p]:[overflow-wrap:anywhere]",
  meta: "grid gap-1 min-w-0 py-0 px-1",
  quote: "mt-0 mb-2 mx-0 [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[17px] [&>p]:leading-[1.45] [&>p]:[overflow-wrap:anywhere]",
  name: "flex items-baseline gap-2.5 m-0 text-[15px] font-[650] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-[18px] before:h-0.5 before:self-center before:bg-[color:var(--vt-mark)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",
  role: "m-0 text-[color:var(--vt-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  roleMeta: "m-0 pl-7 text-[color:var(--vt-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",
  details: "group/d mt-1",
  summary: "inline-flex items-center gap-2 min-h-11 py-0 px-1 rounded-lg text-[14px] font-semibold underline decoration-[color:var(--vt-mark)] decoration-2 underline-offset-[5px] list-none cursor-pointer [&::-webkit-details-marker]:hidden after:content-['+'] after:[font-family:var(--vt-mono)] after:[transition:transform_.25s_var(--vt-ease)] group-open/d:after:[transform:rotate(45deg)] motion-reduce:after:[transition:none] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vt-focus)]",
  transcriptText: "mt-1 mb-0 mx-0 text-[color:var(--vt-muted)] text-[15px] leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]",
  transcriptAside: "mt-1 mb-0 mx-0 text-[color:var(--vt-muted)] text-[16px] leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]",
  empty: "m-0 py-12 px-6 border border-dashed border-[color:var(--vt-border)] rounded-[18px] text-[color:var(--vt-muted)] text-center",
  dialog: "fixed inset-0 w-full h-full max-w-none max-h-none m-0 p-[clamp(12px,3vw,40px)] overflow-auto overscroll-contain border-0 bg-transparent text-[color:var(--vt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] open:grid open:place-items-center backdrop:bg-transparent",
  scrim: "fixed inset-0 bg-[rgb(10_5_11/0.84)] [backdrop-filter:blur(6px)] forced-colors:[backdrop-filter:none]",
  panel: "relative isolate grid grid-cols-[minmax(0,1fr)] gap-y-[18px] gap-x-8 w-[min(1080px,100%)] p-[clamp(14px,2.4vw,28px)] text-[color:var(--vt-card-fg)] min-[820px]:grid-cols-[auto_minmax(0,1fr)]",
  sheet: "absolute inset-0 -z-10 border border-[color:var(--vt-border)] rounded-[26px] bg-[color:var(--vt-card)] [box-shadow:var(--vt-shadow)] forced-colors:border-[CanvasText]",
  bar: "flex flex-wrap items-center justify-between gap-y-2 gap-x-4 min-[820px]:col-span-full",
  barCode: "[--vt-chip-bg:transparent] [--vt-chip-fg:var(--vt-card-fg)] inline-flex items-center gap-2.5 text-[color:var(--vt-muted)] [font:600_12px/1.3_var(--vt-mono)] tracking-[0.14em]",
  btn: "inline-flex items-center justify-center gap-2 min-w-11 min-h-11 py-0 px-4 border border-[color:color-mix(in_oklab,var(--vt-card-fg)_46%,var(--vt-card))] rounded-full bg-transparent text-[color:var(--vt-card-fg)] [font:inherit] text-[14px] font-semibold cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] hover:bg-[color-mix(in_oklab,var(--vt-card-fg)_8%,var(--vt-card))] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vt-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",
  cc: "aria-pressed:border-[color:var(--vt-accent)] aria-pressed:bg-[color:var(--vt-accent)] aria-pressed:text-[color:var(--vt-on-accent)] forced-colors:aria-pressed:border-[3px]",
  ccIcon: "py-px px-1 border-[1.5px] border-solid border-current rounded-[4px] [font:700_10px/1.2_var(--vt-mono)]",
  stage: "group/st relative justify-self-center w-[min(100%,520px,calc((100dvh_-_160px)*0.8))] min-w-[min(100%,240px)] aspect-[4/5] overflow-clip @container rounded-[18px] bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] origin-top-left min-[820px]:w-[min(460px,44vw,calc((100dvh_-_160px)*0.8))]",
  video: "absolute inset-0 w-full h-full object-contain bg-transparent group-data-[ready]/st:bg-[color:var(--vt-film)]",
  error: "absolute left-3.5 right-3.5 bottom-3.5 m-0 py-3 px-3.5 border border-[color:var(--vt-accent)] rounded-xl bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] text-[15px] leading-[1.45] forced-colors:border-[CanvasText]",
  aside: "grid content-start gap-2.5 min-w-0",
  dName: "m-0 [font-family:var(--vt-display)] text-[length:clamp(26px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]",
  dQuote: "mt-2.5 mb-0 mx-0 pl-4 border-l-[3px] border-[color:var(--vt-mark)] forced-colors:border-[CanvasText] [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[length:clamp(19px,2vw,24px)] [&>p]:leading-[1.35] [&>p]:[overflow-wrap:anywhere]",
  tools: "flex flex-wrap items-center gap-2 mt-2",
  nav: "inline-flex flex-wrap gap-2",
  note: "flex-[1_1_16em] m-0 text-[color:var(--vt-muted)] text-[14px] leading-[1.45]",
  transcript: "mt-2 pt-3.5 border-t border-[color:var(--vt-border)]",
  label: "m-0 text-[color:var(--vt-muted)] [font:600_11px/1.3_var(--vt-mono)] tracking-[0.14em] uppercase",
  sr: "sr-only",
};

const PLAY_EVENT = 'cg-video-testimonials:play';
const MOTION = '(prefers-reduced-motion: reduce)';
const EASE = 'cubic-bezier(.2,.8,.2,1)';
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
  accent = '#F26BE8',
  decoration = 'default',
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
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : eyebrow || 'Video testimonials'}>
      <div className={C.glow} aria-hidden="true" />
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
                  <span className={C.code + ' ' + C.pt} data-t={frameCode(i)} />
                  {it.sample && <span className={C.tag + ' ' + C.pt} data-t="Sample" />}
                </>
              );
              return (
                <li key={i} className={C.item}>
                  <article className={C.tile} aria-labelledby={tid}>
                    {it.src ? (
                      <button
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
                        <span className={C.perf} aria-hidden="true" />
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
                      <div className={C.poster + ' ' + C.card} data-tone={tone}>
                        <span className={C.perf} aria-hidden="true" />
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
                          <p className={C.transcriptText}>{it.transcript}</p>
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
          <div className={C.panel}>
            <div ref={sheetRef} className={C.sheet} aria-hidden="true" />
            <div className={C.bar}>
              <span className={C.barCode}>
                {frameCode(active)}
                {item.sample && <span className={C.tag}>Sample</span>}
              </span>
              <button ref={closeRef} type="button" className={C.btn} onClick={requestClose}>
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
                  <button type="button" className={C.btn + ' ' + C.cc} aria-pressed={captionsOn} disabled={failed} onClick={() => setCaptionsOn((c) => !c)}>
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
                    <button type="button" className={C.btn} onClick={() => step(-1)}>
                      <span aria-hidden="true">←</span> Previous<span className={C.sr}>: {prevName}</span>
                    </button>
                    <button type="button" className={C.btn} onClick={() => step(1)}>
                      Next<span className={C.sr}>: {nextName}</span> <span aria-hidden="true">→</span>
                    </button>
                  </span>
                )}
              </div>
              <div className={C.transcript}>
                <p className={C.label}>Transcript</p>
                <p className={C.transcriptAside}>{item.transcript ?? item.quote}</p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
`;export{e as default};