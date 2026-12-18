var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type SyntheticEvent } from 'react';\r
\r
export interface VideoCaptions {\r
  /** WebVTT file. */\r
  src: string;\r
  /** Language of the captions, e.g. 'en'. */\r
  lang?: string;\r
  /** Name in the player's captions menu. */\r
  label?: string;\r
}\r
\r
export interface VideoTestimonial {\r
  name: string;\r
  /** Job, place or anything that says who they are. */\r
  role?: string;\r
  /** The line that stands for the video. Always shown, so the wall works without video. */\r
  quote: string;\r
  /** Full words of the video, shown in the player and under a "Read transcript" toggle. */\r
  transcript?: string;\r
  /** Poster image. Without one the poster is drawn with CSS. */\r
  poster?: string;\r
  /** The video. Without one the poster is a quote card with no play button. */\r
  src?: string;\r
  /** Captions track, shown by default and switched with the captions button. */\r
  captions?: VideoCaptions;\r
  /** Display only, e.g. '1:24'. */\r
  duration?: string;\r
  /** Puts a "Sample" tag on the item. */\r
  sample?: boolean;\r
}\r
\r
/**\r
 * VideoTestimonials — a wall of portrait film frames. Pick one and the frame\r
 * lifts off the wall and grows into a player with its transcript beside it,\r
 * then plays (with sound, because the visitor asked). Captions on by default,\r
 * one video at a time across every instance on the page, Escape flies it back.\r
 * Items without a video show as quote cards. Zero dependencies besides React.\r
 */\r
export interface VideoTestimonialsProps {\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The testimonials. Defaults to sample items with no video. */\r
  items?: VideoTestimonial[];\r
  /** Shown when items is empty. */\r
  emptyText?: string;\r
  /** Minimum height of the section, e.g. '100svh'. */\r
  height?: string;\r
  theme?: 'dark' | 'light';\r
  accent?: string;\r
  decoration?: 'default' | 'none';\r
  className?: string;\r
}\r
\r
/** Sample items: invented people, no real video. Replace them with your own. */\r
const SAMPLE_ITEMS: VideoTestimonial[] = [\r
  {\r
    name: 'Ilse Marquardt',\r
    role: 'Runs a two-chair barber shop',\r
    quote: 'Saturday bookings stopped slipping through the cracks the week the new site went live.',\r
    transcript: 'We used to take bookings by phone between cuts, and we lost a few every Saturday. Now people book themselves at night, and the chair is full by Friday. I did not expect a website to change my weekend.',\r
    duration: '0:48',\r
    sample: true,\r
  },\r
  {\r
    name: 'Tomasz Aberley',\r
    role: 'Owner, a corner bakery',\r
    quote: 'People find the opening hours now instead of ringing us at six in the morning.',\r
    duration: '0:36',\r
    sample: true,\r
  },\r
  {\r
    name: 'Noor Calloway',\r
    role: 'Physiotherapist',\r
    quote: 'Patients arrive knowing what to bring. That alone saves me ten minutes a visit.',\r
    transcript: 'The new pages explain the first visit step by step. People turn up with their referral letter and comfortable clothes, so we start on time and nobody feels rushed.',\r
    duration: '1:05',\r
    sample: true,\r
  },\r
  {\r
    name: 'Bastian Okoro',\r
    role: 'Wedding photographer',\r
    quote: 'The gallery loads fast on a phone, which is where couples look at it.',\r
    duration: '0:52',\r
    sample: true,\r
  },\r
  {\r
    name: 'Freya Lindqvist',\r
    role: 'Language school director',\r
    quote: 'Enquiries doubled, and they are better enquiries: people already know the level they need.',\r
    transcript: 'The level test on the site does the first conversation for us. When someone writes in, they already know whether they need the beginner or the evening course.',\r
    duration: '1:12',\r
    sample: true,\r
  },\r
  {\r
    name: 'Matteo Reyes-Whitfield',\r
    role: 'Family-run hardware store',\r
    quote: 'My father said it looks like us. That was the whole brief.',\r
    duration: '0:29',\r
    sample: true,\r
  },\r
];\r
\r
/** Every class is written out in full so Tailwind finds it. */\r
const C = {\r
  root: "group/vt relative isolate overflow-clip grid content-center box-border w-full py-[clamp(48px,8vw,112px)] px-[clamp(16px,5vw,64px)] bg-[color:var(--vt-bg)] text-[color:var(--vt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] text-left [--vt-accent:var(--cg-accent,var(--vt-accent-prop,#f26be8))] [--vt-on-accent:var(--cg-accent-text,var(--cg-ink,#1d0a1b))] [--vt-film:#0d080e] [--vt-film-fg:#f8eef6] [--vt-film-muted:#bfaebd] [--vt-ease:cubic-bezier(0.2,0.8,0.2,1)] [--vt-display:var(--cg-font-display,var(--cg-font-body,ui-sans-serif,system-ui,sans-serif))] [--vt-mono:var(--cg-font-mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--vt-bg:var(--cg-bg,#0f0a10)] data-[theme=dark]:[--vt-fg:var(--cg-fg,#f8eef6)] data-[theme=dark]:[--vt-muted:var(--cg-muted,#b7a3b3)] data-[theme=dark]:[--vt-card:var(--cg-card,#1a121b)] data-[theme=dark]:[--vt-card-fg:var(--cg-card-fg,var(--vt-fg))] data-[theme=dark]:[--vt-border:var(--cg-border,#3b2a3a)] data-[theme=dark]:[--vt-mark:var(--vt-accent)] data-[theme=dark]:[--vt-focus:var(--cg-focus,var(--vt-accent))] data-[theme=dark]:[--vt-shadow:0_50px_120px_-40px_rgb(0_0_0/0.8)] data-[theme=light]:[--vt-bg:var(--cg-bg,#fbf6f9)] data-[theme=light]:[--vt-fg:var(--cg-fg,#1f1020)] data-[theme=light]:[--vt-muted:var(--cg-muted,#6c5869)] data-[theme=light]:[--vt-card:var(--cg-card,#ffffff)] data-[theme=light]:[--vt-card-fg:var(--cg-card-fg,var(--vt-fg))] data-[theme=light]:[--vt-border:var(--cg-border,#ead8e6)] data-[theme=light]:[--vt-mark:color-mix(in_oklab,var(--vt-accent)_55%,#000)] data-[theme=light]:[--vt-focus:var(--cg-focus,var(--vt-mark))] data-[theme=light]:[--vt-shadow:0_50px_120px_-50px_rgb(40_10_36/0.45)] [&_*]:box-border",\r
  glow: "absolute inset-0 -z-10 pointer-events-none [background:radial-gradient(48%_40%_at_88%_0%,color-mix(in_oklab,var(--vt-accent)_18%,transparent),transparent_70%),radial-gradient(40%_36%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_10%,transparent),transparent_70%)] group-data-[decoration=none]/vt:hidden forced-colors:hidden",\r
  inner: "@container w-full max-w-[1240px] mx-auto",\r
  head: "grid gap-6 mb-[clamp(32px,5cqi,64px)] @min-[760px]:grid-cols-[minmax(0,1fr)_auto] @min-[760px]:items-end",\r
  intro: "min-w-0",\r
  eyebrow: "inline-flex items-center gap-2.5 m-0 mb-[18px] text-[color:var(--vt-muted)] [font:600_12px/1.3_var(--vt-mono)] tracking-[0.16em] uppercase [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-[9px] before:h-[9px] before:rounded-full before:bg-[color:var(--vt-mark)] before:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--vt-accent)_22%,transparent)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",\r
  title: "m-0 max-w-[16ch] [font-family:var(--vt-display)] text-[length:clamp(34px,6.4cqi,78px)] font-bold leading-none tracking-[-0.035em] [text-wrap:balance] [overflow-wrap:anywhere]",\r
  text: "max-w-[52ch] mt-5 mb-0 mx-0 text-[color:var(--vt-muted)] text-[length:clamp(16px,2cqi,18px)] leading-[1.6] [overflow-wrap:anywhere]",\r
  count: "grid gap-1 m-0 pl-4 border-l-2 border-[color:var(--vt-mark)] forced-colors:border-[CanvasText]",\r
  countN: "[font-family:var(--vt-display)] text-[24px] font-[650] tracking-[-0.02em]",\r
  countV: "text-[color:var(--vt-muted)] text-[14px]",\r
  wall: "grid grid-cols-[repeat(auto-fill,minmax(min(100%,228px),1fr))] gap-y-10 gap-x-[clamp(16px,2.4cqi,28px)] m-0 p-0 list-none @min-[520px]:gap-y-14 @min-[520px]:pb-8",\r
  item: "min-w-0 @min-[520px]:even:[transform:translateY(32px)]",\r
  tile: "grid gap-4 min-w-0",\r
  poster: "relative block w-full aspect-[4/5] m-0 p-0 overflow-clip @container border border-solid rounded-[18px] [font:inherit] text-left [transition:transform_.45s_var(--vt-ease),opacity_.2s_ease] motion-reduce:[transition:none]",\r
  posterBtn: "group/p [--vt-chip-bg:var(--vt-film)] [--vt-chip-fg:var(--vt-film-fg)] [--vt-perf:rgb(255_255_255/0.16)] border-transparent bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] cursor-pointer motion-safe:hover:[transform:translateY(-4px)] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-[color:var(--vt-focus)] data-[lifted]:opacity-0 forced-colors:border-[ButtonText]",\r
  card: "[--vt-chip-bg:color-mix(in_oklab,var(--vt-card-fg)_8%,var(--vt-card))] [--vt-chip-fg:var(--vt-card-fg)] [--vt-perf:color-mix(in_oklab,var(--vt-card-fg)_14%,transparent)] flex flex-col justify-end pt-16 px-6 pb-[26px] border-[color:var(--vt-border)] [background:radial-gradient(80%_60%_at_100%_0%,color-mix(in_oklab,var(--vt-accent)_14%,transparent),transparent_70%),var(--vt-card)] data-[tone='1']:[background:radial-gradient(80%_60%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_12%,transparent),transparent_70%),var(--vt-card)] data-[tone='3']:[background:radial-gradient(80%_60%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_12%,transparent),transparent_70%),var(--vt-card)] group-data-[decoration=none]/vt:[background:var(--vt-card)]! text-[color:var(--vt-card-fg)] forced-colors:border-[CanvasText]",\r
  art: "absolute inset-0 block [background:radial-gradient(110%_75%_at_18%_8%,color-mix(in_oklab,var(--vt-accent)_62%,transparent),transparent_62%),linear-gradient(165deg,color-mix(in_oklab,var(--vt-accent)_30%,#1b0c1c),var(--vt-film)_78%)] data-[tone='1']:[background:radial-gradient(90%_70%_at_92%_88%,color-mix(in_oklab,var(--vt-accent)_58%,transparent),transparent_66%),linear-gradient(200deg,#2a1230,var(--vt-film)_80%)] data-[tone='2']:[background:radial-gradient(70%_50%_at_50%_34%,color-mix(in_oklab,var(--vt-accent)_45%,#ffe3c4),transparent_72%),linear-gradient(180deg,#1c0e1d,var(--vt-film))] data-[tone='3']:[background:linear-gradient(120deg,transparent_38%,color-mix(in_oklab,var(--vt-accent)_40%,transparent)_50%,transparent_62%),linear-gradient(160deg,#301633,var(--vt-film)_70%)] data-[tone='4']:[background:radial-gradient(120%_60%_at_0%_100%,color-mix(in_oklab,var(--vt-accent)_52%,#ffb38a),transparent_60%),linear-gradient(20deg,#24102a,var(--vt-film)_72%)] group-data-[decoration=none]/vt:[background:color-mix(in_oklab,var(--vt-accent)_16%,var(--vt-film))]! [transition:transform_.7s_var(--vt-ease)] motion-safe:group-hover/p:[transform:scale(1.05)] motion-reduce:[transition:none]",\r
  img: "absolute inset-0 w-full h-full object-cover",\r
  mono: "absolute left-[9%] top-[16%] text-transparent [font-family:var(--vt-display)] text-[length:44cqi] font-extrabold leading-[0.9] tracking-[-0.06em] [-webkit-text-stroke:1.5px_rgb(255_255_255/0.5)] whitespace-nowrap forced-colors:hidden",\r
  perf: "absolute inset-0 pointer-events-none [background-image:repeating-linear-gradient(to_bottom,var(--vt-perf)_0_7px,transparent_7px_16px),repeating-linear-gradient(to_bottom,var(--vt-perf)_0_7px,transparent_7px_16px)] [background-size:5px_100%,5px_100%] [background-position:6px_0,calc(100%_-_6px)_0] bg-no-repeat group-data-[decoration=none]/vt:hidden forced-colors:hidden",\r
  tags: "absolute top-3.5 left-5 right-5 flex flex-wrap justify-between gap-1.5",\r
  pt: "before:content-[attr(data-t)]",\r
  code: "py-1 px-2 rounded-md bg-[color:var(--vt-chip-bg)] text-[color:var(--vt-chip-fg)] [font:600_11px/1.3_var(--vt-mono)] tracking-[0.12em] uppercase",\r
  tag: "py-1 px-2 rounded-md border border-dashed border-[color:var(--vt-mark)] bg-[color:var(--vt-chip-bg)] text-[color:var(--vt-chip-fg)] [font:600_11px/1.3_var(--vt-mono)] tracking-[0.12em] uppercase forced-colors:border-[CanvasText]",\r
  play: "absolute left-5 right-5 bottom-[18px] flex flex-wrap items-center gap-2.5",\r
  disc: "grid place-items-center flex-none w-[52px] h-[52px] rounded-full bg-[color:var(--vt-accent)] text-[color:var(--vt-on-accent)] [box-shadow:0_0_0_6px_color-mix(in_oklab,var(--vt-accent)_24%,transparent)] [transition:transform_.35s_var(--vt-ease)] motion-safe:group-hover/p:[transform:scale(1.08)] motion-reduce:[transition:none] [&>svg]:ml-[3px] forced-colors:border-2 forced-colors:border-solid forced-colors:border-[ButtonText]",\r
  playText: "py-1.5 px-2.5 rounded-lg bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] text-[14px] font-[650]",\r
  dur: "text-[color:var(--vt-film-muted)] font-medium",\r
  mark: "block h-[0.5em] text-[color:var(--vt-mark)] [font-family:Georgia,'Times_New_Roman',serif] text-[88px] leading-[0.9]",\r
  cardQuote: "mt-3 mb-0 mx-0 [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[length:clamp(18px,8cqi,22px)] [&>p]:font-[550] [&>p]:leading-[1.35] [&>p]:tracking-[-0.01em] [&>p]:[overflow-wrap:anywhere]",\r
  meta: "grid gap-1 min-w-0 py-0 px-1",\r
  quote: "mt-0 mb-2 mx-0 [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[17px] [&>p]:leading-[1.45] [&>p]:[overflow-wrap:anywhere]",\r
  name: "flex items-baseline gap-2.5 m-0 text-[15px] font-[650] [overflow-wrap:anywhere] before:content-[''] before:flex-none before:w-[18px] before:h-0.5 before:self-center before:bg-[color:var(--vt-mark)] forced-colors:before:[forced-color-adjust:none] forced-colors:before:bg-[CanvasText]",\r
  role: "m-0 text-[color:var(--vt-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",\r
  roleMeta: "m-0 pl-7 text-[color:var(--vt-muted)] text-[14px] leading-[1.45] [overflow-wrap:anywhere]",\r
  details: "group/d mt-1",\r
  summary: "inline-flex items-center gap-2 min-h-11 py-0 px-1 rounded-lg text-[14px] font-semibold underline decoration-[color:var(--vt-mark)] decoration-2 underline-offset-[5px] list-none cursor-pointer [&::-webkit-details-marker]:hidden after:content-['+'] after:[font-family:var(--vt-mono)] after:[transition:transform_.25s_var(--vt-ease)] group-open/d:after:[transform:rotate(45deg)] motion-reduce:after:[transition:none] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vt-focus)]",\r
  transcriptText: "mt-1 mb-0 mx-0 text-[color:var(--vt-muted)] text-[15px] leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]",\r
  transcriptAside: "mt-1 mb-0 mx-0 text-[color:var(--vt-muted)] text-[16px] leading-[1.6] whitespace-pre-line [overflow-wrap:anywhere]",\r
  empty: "m-0 py-12 px-6 border border-dashed border-[color:var(--vt-border)] rounded-[18px] text-[color:var(--vt-muted)] text-center",\r
  dialog: "fixed inset-0 w-full h-full max-w-none max-h-none m-0 p-[clamp(12px,3vw,40px)] overflow-auto overscroll-contain border-0 bg-transparent text-[color:var(--vt-fg)] [font-family:var(--cg-font-body,ui-sans-serif,system-ui,sans-serif)] open:grid open:place-items-center backdrop:bg-transparent",\r
  scrim: "fixed inset-0 bg-[rgb(10_5_11/0.84)] [backdrop-filter:blur(6px)] forced-colors:[backdrop-filter:none]",\r
  panel: "relative isolate grid grid-cols-[minmax(0,1fr)] gap-y-[18px] gap-x-8 w-[min(1080px,100%)] p-[clamp(14px,2.4vw,28px)] text-[color:var(--vt-card-fg)] min-[820px]:grid-cols-[auto_minmax(0,1fr)]",\r
  sheet: "absolute inset-0 -z-10 border border-[color:var(--vt-border)] rounded-[26px] bg-[color:var(--vt-card)] [box-shadow:var(--vt-shadow)] forced-colors:border-[CanvasText]",\r
  bar: "flex flex-wrap items-center justify-between gap-y-2 gap-x-4 min-[820px]:col-span-full",\r
  barCode: "[--vt-chip-bg:transparent] [--vt-chip-fg:var(--vt-card-fg)] inline-flex items-center gap-2.5 text-[color:var(--vt-muted)] [font:600_12px/1.3_var(--vt-mono)] tracking-[0.14em]",\r
  btn: "inline-flex items-center justify-center gap-2 min-w-11 min-h-11 py-0 px-4 border border-[color:color-mix(in_oklab,var(--vt-card-fg)_46%,var(--vt-card))] rounded-full bg-transparent text-[color:var(--vt-card-fg)] [font:inherit] text-[14px] font-semibold cursor-pointer [transition:background-color_.2s_ease,border-color_.2s_ease] hover:bg-[color-mix(in_oklab,var(--vt-card-fg)_8%,var(--vt-card))] focus-visible:outline-[3px] focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vt-focus)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:[transition:none] forced-colors:border-[ButtonText]",\r
  cc: "aria-pressed:border-[color:var(--vt-accent)] aria-pressed:bg-[color:var(--vt-accent)] aria-pressed:text-[color:var(--vt-on-accent)] forced-colors:aria-pressed:border-[3px]",\r
  ccIcon: "py-px px-1 border-[1.5px] border-solid border-current rounded-[4px] [font:700_10px/1.2_var(--vt-mono)]",\r
  stage: "group/st relative justify-self-center w-[min(100%,520px,calc((100dvh_-_160px)*0.8))] min-w-[min(100%,240px)] aspect-[4/5] overflow-clip @container rounded-[18px] bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] origin-top-left min-[820px]:w-[min(460px,44vw,calc((100dvh_-_160px)*0.8))]",\r
  video: "absolute inset-0 w-full h-full object-contain bg-transparent group-data-[ready]/st:bg-[color:var(--vt-film)]",\r
  error: "absolute left-3.5 right-3.5 bottom-3.5 m-0 py-3 px-3.5 border border-[color:var(--vt-accent)] rounded-xl bg-[color:var(--vt-film)] text-[color:var(--vt-film-fg)] text-[15px] leading-[1.45] forced-colors:border-[CanvasText]",\r
  aside: "grid content-start gap-2.5 min-w-0",\r
  dName: "m-0 [font-family:var(--vt-display)] text-[length:clamp(26px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]",\r
  dQuote: "mt-2.5 mb-0 mx-0 pl-4 border-l-[3px] border-[color:var(--vt-mark)] forced-colors:border-[CanvasText] [&>p]:m-0 [&>p]:[font-family:var(--vt-display)] [&>p]:text-[length:clamp(19px,2vw,24px)] [&>p]:leading-[1.35] [&>p]:[overflow-wrap:anywhere]",\r
  tools: "flex flex-wrap items-center gap-2 mt-2",\r
  nav: "inline-flex flex-wrap gap-2",\r
  note: "flex-[1_1_16em] m-0 text-[color:var(--vt-muted)] text-[14px] leading-[1.45]",\r
  transcript: "mt-2 pt-3.5 border-t border-[color:var(--vt-border)]",\r
  label: "m-0 text-[color:var(--vt-muted)] [font:600_11px/1.3_var(--vt-mono)] tracking-[0.14em] uppercase",\r
  sr: "sr-only",\r
};\r
\r
const PLAY_EVENT = 'cg-video-testimonials:play';\r
const MOTION = '(prefers-reduced-motion: reduce)';\r
const EASE = 'cubic-bezier(.2,.8,.2,1)';\r
const reducedNow = () => window.matchMedia(MOTION).matches;\r
const frameCode = (i: number) => 'VT-' + String(i + 1).padStart(2, '0');\r
const initials = (name: string) =>\r
  name\r
    .trim()\r
    .split(/\\s+/)\r
    .filter(Boolean)\r
    .slice(0, 2)\r
    .map((w) => (Array.from(w)[0] ?? '').toUpperCase())\r
    .join('');\r
\r
function PlayIcon() {\r
  return (\r
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">\r
      <path d="M6 3.8v12.4L16.2 10z" fill="currentColor" />\r
    </svg>\r
  );\r
}\r
\r
export default function VideoTestimonials({\r
  eyebrow = 'Sample video testimonials',\r
  title = 'Heard it from them, not from us.',\r
  text = 'Short films from the people we work with. Pick one to watch it with captions, or read what they said right here.',\r
  items = SAMPLE_ITEMS,\r
  emptyText = 'No testimonials yet.',\r
  height,\r
  theme = 'dark',\r
  accent = '#F26BE8',\r
  decoration = 'default',\r
  className = '',\r
}: VideoTestimonialsProps) {\r
  const uid = useId();\r
  const titleId = uid + '-title';\r
  const nameId = uid + '-name';\r
  const list = items.filter((it) => it.name.trim() !== '' || it.quote.trim() !== '');\r
  const playable = list.flatMap((it, i) => (it.src ? [i] : []));\r
\r
  const [active, setActive] = useState<number | null>(null);\r
  const [playToken, setPlayToken] = useState(0);\r
  const [failed, setFailed] = useState(false);\r
  const [ready, setReady] = useState(false);\r
  const [captionsOn, setCaptionsOn] = useState(true);\r
\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const scrimRef = useRef<HTMLDivElement>(null);\r
  const stageRef = useRef<HTMLDivElement>(null);\r
  const asideRef = useRef<HTMLDivElement>(null);\r
  const sheetRef = useRef<HTMLDivElement>(null);\r
  const closeRef = useRef<HTMLButtonElement>(null);\r
  const videoRef = useRef<HTMLVideoElement>(null);\r
  const posters = useRef(new Map<number, HTMLButtonElement>());\r
  const fromRect = useRef<DOMRect | null>(null);\r
  const shown = useRef<number | null>(null);\r
  const closing = useRef(false);\r
  const swapping = useRef(false);\r
  const anims = useRef<Animation[]>([]);\r
\r
  const item = active !== null ? list[active] : undefined;\r
\r
  const stopAnims = () => {\r
    for (const a of anims.current) a.cancel();\r
    anims.current = [];\r
  };\r
  const run = (el: Element | null, frames: Keyframe[], opts: KeyframeAnimationOptions) => {\r
    if (!el || typeof el.animate !== 'function') return null;\r
    const a = el.animate(frames, opts);\r
    anims.current.push(a);\r
    return a;\r
  };\r
  // Transform that puts the stage exactly over a poster's box.\r
  const toPoster = (stage: HTMLElement, box: DOMRect | null) => {\r
    const to = stage.getBoundingClientRect();\r
    if (!box || box.width === 0 || to.width === 0 || to.height === 0) return null;\r
    return \`translate(\${box.left - to.left}px, \${box.top - to.top}px) scale(\${box.width / to.width}, \${box.height / to.height})\`;\r
  };\r
\r
  // One video at a time: across this component and every other instance on the page.\r
  useEffect(() => {\r
    const onOther = (e: Event) => {\r
      const other: unknown = e instanceof CustomEvent ? e.detail : null;\r
      const own = videoRef.current;\r
      if (own && other !== own && !own.paused) own.pause();\r
    };\r
    window.addEventListener(PLAY_EVENT, onOther);\r
    return () => window.removeEventListener(PLAY_EVENT, onOther);\r
  }, []);\r
\r
  useEffect(() => () => stopAnims(), []);\r
\r
  // Open the dialog, then fly the stage from the poster (or cross-fade when switching).\r
  useLayoutEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (active === null || !dialog) return;\r
    shown.current = active;\r
    if (!dialog.open) {\r
      closing.current = false;\r
      dialog.showModal();\r
      closeRef.current?.focus();\r
      stopAnims();\r
      if (reducedNow()) return;\r
      const stage = stageRef.current;\r
      const from = stage ? toPoster(stage, fromRect.current) : null;\r
      if (stage && from) run(stage, [{ transform: from }, { transform: 'none' }], { duration: 560, easing: EASE });\r
      run(scrimRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });\r
      run(sheetRef.current, [{ opacity: 0, transform: 'scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: 90, easing: EASE, fill: 'backwards' });\r
      run(asideRef.current, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 180, easing: EASE, fill: 'backwards' });\r
    } else if (swapping.current) {\r
      swapping.current = false;\r
      stopAnims();\r
      if (reducedNow()) return;\r
      run(stageRef.current, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });\r
      run(asideRef.current, [{ opacity: 0, transform: 'translateX(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: EASE });\r
    }\r
  }, [active]);\r
\r
  // If the items change under an open player and its item is gone, close it.\r
  useEffect(() => {\r
    if (active !== null && !list[active]?.src) dialogRef.current?.close();\r
  });\r
\r
  // Play only after the visitor chose a video (playToken changes on their click or key press).\r
  useEffect(() => {\r
    if (playToken === 0) return;\r
    const video = videoRef.current;\r
    if (!video) return;\r
    const p = video.play();\r
    // Blocked or broken: the native controls stay, and onError shows the message.\r
    p.catch(() => {});\r
  }, [playToken]);\r
\r
  // Captions on or off, kept in step with the native captions menu.\r
  useEffect(() => {\r
    const video = videoRef.current;\r
    if (!video) return undefined;\r
    const tracks = video.textTracks;\r
    for (const t of Array.from(tracks)) if (t.kind === 'captions' || t.kind === 'subtitles') t.mode = captionsOn ? 'showing' : 'hidden';\r
    const sync = () => {\r
      const t = Array.from(tracks).find((x) => x.kind === 'captions' || x.kind === 'subtitles');\r
      if (t && t.mode !== 'disabled') setCaptionsOn(t.mode === 'showing');\r
    };\r
    tracks.addEventListener('change', sync);\r
    return () => tracks.removeEventListener('change', sync);\r
  }, [active, captionsOn]);\r
\r
  const open = (i: number) => {\r
    fromRect.current = posters.current.get(i)?.getBoundingClientRect() ?? null;\r
    setFailed(false);\r
    setReady(false);\r
    setActive(i);\r
    setPlayToken((t) => t + 1);\r
  };\r
\r
  const step = (dir: 1 | -1) => {\r
    if (active === null || playable.length < 2) return;\r
    const at = playable.indexOf(active);\r
    const next = playable[(at + dir + playable.length) % playable.length];\r
    if (next === undefined) return;\r
    videoRef.current?.pause();\r
    swapping.current = true;\r
    setFailed(false);\r
    setReady(false);\r
    setActive(next);\r
    setPlayToken((t) => t + 1);\r
  };\r
\r
  const requestClose = () => {\r
    const dialog = dialogRef.current;\r
    if (!dialog?.open || closing.current) return;\r
    closing.current = true;\r
    videoRef.current?.pause();\r
    stopAnims();\r
    const finish = () => {\r
      if (dialog.open) dialog.close();\r
    };\r
    const stage = stageRef.current;\r
    if (reducedNow() || !stage) return finish();\r
    const box = shown.current !== null ? posters.current.get(shown.current)?.getBoundingClientRect() ?? null : null;\r
    const onScreen = box !== null && box.bottom > 0 && box.top < window.innerHeight;\r
    const target = onScreen ? toPoster(stage, box) : null;\r
    const fade: KeyframeAnimationOptions = { duration: 300, easing: 'ease-in', fill: 'forwards' };\r
    run(asideRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' });\r
    run(sheetRef.current, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' });\r
    run(scrimRef.current, [{ opacity: 1 }, { opacity: 0 }], { ...fade, duration: 420 });\r
    const a = target\r
      ? run(stage, [{ transform: 'none' }, { transform: target }], { duration: 440, easing: EASE, fill: 'forwards' })\r
      : run(stage, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.96)' }], fade);\r
    if (a) a.onfinish = finish;\r
    else finish();\r
  };\r
\r
  // Native close (Escape the browser did not let us animate, or our own close): tidy up, focus the poster.\r
  const onClose = () => {\r
    closing.current = false;\r
    stopAnims();\r
    videoRef.current?.pause();\r
    const back = shown.current;\r
    shown.current = null;\r
    setActive(null);\r
    if (back !== null) posters.current.get(back)?.focus();\r
  };\r
\r
  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {\r
    if (e.target === e.currentTarget || e.target === scrimRef.current) requestClose();\r
  };\r
\r
  const onPlay = (e: SyntheticEvent<HTMLVideoElement>) => {\r
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: e.currentTarget }));\r
  };\r
\r
  const plural = (n: number, one: string, many: string) => n + ' ' + (n === 1 ? one : many);\r
  const vars = { '--vt-accent-prop': accent, minHeight: height } as CSSProperties;\r
  const nextName = active !== null && playable.length > 1 ? list[playable[(playable.indexOf(active) + 1) % playable.length] ?? -1]?.name : undefined;\r
  const prevName = active !== null && playable.length > 1 ? list[playable[(playable.indexOf(active) - 1 + playable.length) % playable.length] ?? -1]?.name : undefined;\r
\r
  return (\r
    <section className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : eyebrow || 'Video testimonials'}>\r
      <div className={C.glow} aria-hidden="true" />\r
      <div className={C.inner}>\r
        <header className={C.head}>\r
          <div className={C.intro}>\r
            {eyebrow && <p className={C.eyebrow}>{eyebrow}</p>}\r
            {title && (\r
              <h2 id={titleId} className={C.title}>\r
                {title}\r
              </h2>\r
            )}\r
            {text && <p className={C.text}>{text}</p>}\r
          </div>\r
          {list.length > 0 && (\r
            <p className={C.count}>\r
              <span className={C.countN}>{plural(list.length, 'story', 'stories')}</span>\r
              <span className={C.countV}>{playable.length > 0 ? plural(playable.length, 'film', 'films') + ', all with transcripts' : 'Read as quotes'}</span>\r
            </p>\r
          )}\r
        </header>\r
\r
        {list.length === 0 ? (\r
          <p className={C.empty}>{emptyText}</p>\r
        ) : (\r
          <ul className={C.wall} role="list">\r
            {list.map((it, i) => {\r
              const tone = String(i % 5);\r
              const tid = uid + '-t' + i;\r
              const tags = (\r
                <>\r
                  <span className={C.code + ' ' + C.pt} data-t={frameCode(i)} />\r
                  {it.sample && <span className={C.tag + ' ' + C.pt} data-t="Sample" />}\r
                </>\r
              );\r
              return (\r
                <li key={i} className={C.item}>\r
                  <article className={C.tile} aria-labelledby={tid}>\r
                    {it.src ? (\r
                      <button\r
                        type="button"\r
                        ref={(el) => {\r
                          if (el) posters.current.set(i, el);\r
                          else posters.current.delete(i);\r
                        }}\r
                        className={C.poster + ' ' + C.posterBtn}\r
                        data-lifted={active === i || undefined}\r
                        aria-label={'Play' + (it.duration ? ' · ' + it.duration : '') + ', testimonial from ' + it.name}\r
                        onClick={() => open(i)}\r
                      >\r
                        <span className={C.art} data-tone={tone} aria-hidden="true">\r
                          {it.poster ? <img className={C.img} src={it.poster} alt="" loading="lazy" decoding="async" /> : <span className={C.mono + ' ' + C.pt} data-t={initials(it.name)} />}\r
                        </span>\r
                        <span className={C.perf} aria-hidden="true" />\r
                        <span className={C.tags} aria-hidden="true">\r
                          {tags}\r
                        </span>\r
                        <span className={C.play} aria-hidden="true">\r
                          <span className={C.disc}>\r
                            <PlayIcon />\r
                          </span>\r
                          <span className={C.playText}>\r
                            Play{it.duration ? <span className={C.dur}> · {it.duration}</span> : null}\r
                          </span>\r
                        </span>\r
                      </button>\r
                    ) : (\r
                      <div className={C.poster + ' ' + C.card} data-tone={tone}>\r
                        <span className={C.perf} aria-hidden="true" />\r
                        <span className={C.tags} aria-hidden="true">\r
                          {tags}\r
                        </span>\r
                        <span className={C.mark} aria-hidden="true">\r
                          “\r
                        </span>\r
                        <blockquote className={C.cardQuote}>\r
                          <p>{it.quote}</p>\r
                        </blockquote>\r
                      </div>\r
                    )}\r
                    <div className={C.meta}>\r
                      {it.src && (\r
                        <blockquote className={C.quote}>\r
                          <p>“{it.quote}”</p>\r
                        </blockquote>\r
                      )}\r
                      <p id={tid} className={C.name}>\r
                        {it.name}\r
                        {it.sample && <span className={C.sr}>, sample</span>}\r
                      </p>\r
                      {it.role && <p className={C.roleMeta}>{it.role}</p>}\r
                      {it.transcript && (\r
                        <details className={C.details}>\r
                          <summary className={C.summary}>Read transcript</summary>\r
                          <p className={C.transcriptText}>{it.transcript}</p>\r
                        </details>\r
                      )}\r
                    </div>\r
                  </article>\r
                </li>\r
              );\r
            })}\r
          </ul>\r
        )}\r
      </div>\r
\r
      <dialog ref={dialogRef} className={C.dialog} aria-labelledby={nameId} onCancel={(e) => { e.preventDefault(); requestClose(); }} onClose={onClose} onClick={onDialogClick}>\r
        <div ref={scrimRef} className={C.scrim} />\r
        {item && active !== null && (\r
          <div className={C.panel}>\r
            <div ref={sheetRef} className={C.sheet} aria-hidden="true" />\r
            <div className={C.bar}>\r
              <span className={C.barCode}>\r
                {frameCode(active)}\r
                {item.sample && <span className={C.tag}>Sample</span>}\r
              </span>\r
              <button ref={closeRef} type="button" className={C.btn} onClick={requestClose}>\r
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">\r
                  <path d="M5 5l10 10M15 5 5 15" />\r
                </svg>\r
                <span>Close</span>\r
              </button>\r
            </div>\r
            <div ref={stageRef} className={C.stage} data-ready={ready || undefined}>\r
              <span className={C.art} data-tone={String(active % 5)} aria-hidden="true">\r
                {item.poster ? <img className={C.img} src={item.poster} alt="" /> : <span className={C.mono}>{initials(item.name)}</span>}\r
              </span>\r
              {item.src && !failed && (\r
                <video\r
                  key={active}\r
                  ref={videoRef}\r
                  className={C.video}\r
                  controls\r
                  playsInline\r
                  preload="metadata"\r
                  poster={item.poster}\r
                  src={item.src}\r
                  aria-label={'Testimonial from ' + item.name}\r
                  onPlay={onPlay}\r
                  onLoadedData={() => setReady(true)}\r
                  onError={() => setFailed(true)}\r
                >\r
                  {item.captions && <track kind="captions" default src={item.captions.src} srcLang={item.captions.lang ?? 'en'} label={item.captions.label ?? 'Captions'} />}\r
                </video>\r
              )}\r
              {failed && (\r
                <p className={C.error} role="status">\r
                  This video could not be loaded. The transcript has every word.\r
                </p>\r
              )}\r
            </div>\r
            <div ref={asideRef} className={C.aside}>\r
              <h3 id={nameId} className={C.dName}>\r
                {item.name}\r
              </h3>\r
              {item.role && <p className={C.role}>{item.role}</p>}\r
              <blockquote className={C.dQuote}>\r
                <p>“{item.quote}”</p>\r
              </blockquote>\r
              <div className={C.tools}>\r
                {item.captions ? (\r
                  <button type="button" className={C.btn + ' ' + C.cc} aria-pressed={captionsOn} disabled={failed} onClick={() => setCaptionsOn((c) => !c)}>\r
                    <span className={C.ccIcon} aria-hidden="true">\r
                      CC\r
                    </span>\r
                    <span>Captions {captionsOn ? 'on' : 'off'}</span>\r
                  </button>\r
                ) : (\r
                  <p className={C.note}>No captions file for this film. The transcript below has every word.</p>\r
                )}\r
                {playable.length > 1 && (\r
                  <span className={C.nav}>\r
                    <button type="button" className={C.btn} onClick={() => step(-1)}>\r
                      <span aria-hidden="true">←</span> Previous<span className={C.sr}>: {prevName}</span>\r
                    </button>\r
                    <button type="button" className={C.btn} onClick={() => step(1)}>\r
                      Next<span className={C.sr}>: {nextName}</span> <span aria-hidden="true">→</span>\r
                    </button>\r
                  </span>\r
                )}\r
              </div>\r
              <div className={C.transcript}>\r
                <p className={C.label}>Transcript</p>\r
                <p className={C.transcriptAside}>{item.transcript ?? item.quote}</p>\r
              </div>\r
            </div>\r
          </div>\r
        )}\r
      </dialog>\r
    </section>\r
  );\r
}\r
`;export{e as default};