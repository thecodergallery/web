var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';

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
[data-mech='reading-progress-toc'] {
  --m-a: var(--rpt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='reading-progress-toc'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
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
[data-mech='reading-progress-toc'] [data-m~='row'][aria-current] [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface TocSection {
  /** Stable key for the section's anchor (#…-key). Made from the heading when left out. */
  key?: string;
  /** Section heading (h3). */
  heading: string;
  /** Shorter label for the table of contents. Defaults to the heading. */
  label?: string;
  /** Body text, one string per paragraph. */
  paragraphs?: string[];
  /** Any extra content after the paragraphs. */
  content?: ReactNode;
}

/**
 * ReadingProgressToc — an article layout with a sticky table of contents.
 * The section in view is highlighted (IntersectionObserver scrollspy), sections
 * already passed are ticked off, and an ochre ring or bar shows how far you
 * have read. Links are real anchors. On narrow containers the contents fold
 * into a disclosure button that stays at the top. Zero dependencies.
 */
export interface ReadingProgressTocProps {
  /** Small line above the title. */
  eyebrow?: string;
  /** Article title (h2). Also names the article and the contents. */
  title?: string;
  /** Lead paragraph under the title. */
  intro?: string;
  /** The sections. The built-in ones are sample text. */
  sections?: TocSection[];
  /** Heading of the table of contents. */
  tocTitle?: string;
  /** How reading progress is shown next to the contents on wide layouts. */
  progress?: 'ring' | 'bar';
  /** Gap in px between the top of the screen (or scrolling box) and the sticky contents. */
  stickyTop?: number;
  /** Shown when there are no sections. */
  emptyText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/rpt @container relative box-border block w-full min-w-0 isolate rounded-[16px] bg-[color:var(--rpt-bg)] text-[color:var(--rpt-fg)] [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] text-left [--rpt-accent:var(--cg-accent,var(--rpt-accent-prop,#ff5a1f))] [--rpt-focus:var(--cg-focus,var(--rpt-strong))] [--rpt-top:var(--rpt-top-prop,16px)] [--rpt-mono:var(--cg-font-mono,Geist_Mono_Variable,Geist_Mono,ui-monospace,SFMono-Regular,Menlo,monospace)] data-[theme=dark]:[--rpt-bg:var(--cg-bg,#0b0b0c)] data-[theme=dark]:[--rpt-fg:var(--cg-fg,#f4f4f5)] data-[theme=dark]:[--rpt-body:color-mix(in_srgb,var(--rpt-fg)_84%,var(--rpt-bg))] data-[theme=dark]:[--rpt-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--rpt-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--rpt-card:var(--cg-card,#232328)] data-[theme=dark]:[--rpt-strong:var(--rpt-accent)] data-[theme=dark]:[--rpt-on-strong:var(--cg-ink,#101011)] data-[theme=dark]:[--rpt-track:color-mix(in_srgb,var(--rpt-fg)_14%,var(--rpt-bg))] data-[theme=dark]:[--rpt-glow:color-mix(in_srgb,var(--rpt-accent)_22%,transparent)] data-[theme=dark]:[--rpt-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--rpt-bg:var(--cg-bg,#f0f0ef)] data-[theme=light]:[--rpt-fg:var(--cg-fg,#101011)] data-[theme=light]:[--rpt-body:color-mix(in_srgb,var(--rpt-fg)_88%,var(--rpt-bg))] data-[theme=light]:[--rpt-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--rpt-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--rpt-card:var(--cg-card,#ffffff)] data-[theme=light]:[--rpt-strong:color-mix(in_srgb,var(--rpt-accent)_40%,var(--rpt-fg))] data-[theme=light]:[--rpt-on-strong:var(--cg-paper,#f4f4f5)] data-[theme=light]:[--rpt-track:color-mix(in_srgb,var(--rpt-fg)_12%,var(--rpt-bg))] data-[theme=light]:[--rpt-glow:color-mix(in_srgb,var(--rpt-accent)_26%,transparent)] data-[theme=light]:[--rpt-shadow:0_6px_0_rgb(0_0_0_/_0.32)]",
  deco: "absolute inset-0 -z-1 rounded-[inherit] overflow-hidden pointer-events-none forced-colors:hidden before:content-[''] before:absolute before:-top-[160px] before:-left-[120px] before:w-[520px] before:h-[420px] before:max-w-[120%] before:[background:radial-gradient(closest-side,var(--rpt-glow),transparent)] after:content-[''] after:absolute after:-right-[140px] after:-bottom-[160px] after:w-[420px] after:h-[360px] after:max-w-full after:[background:radial-gradient(closest-side,color-mix(in_srgb,var(--rpt-accent)_10%,transparent),transparent)]",
  layout: "box-border block py-[var(--cg-section-y,clamp(16px,4cqi,56px))] px-[var(--cg-section-x,max(clamp(20px,5vw,56px),calc((100%-1128px)/2)))] @min-[760px]:grid @min-[760px]:grid-cols-[minmax(190px,260px)_minmax(0,1fr)] @min-[760px]:gap-[clamp(32px,5cqi,72px)] @min-[760px]:data-[empty]:grid-cols-[minmax(0,1fr)]",
  toc: "group/toc sticky top-[var(--rpt-top)] z-[2] mt-0 mx-0 mb-7 @min-[760px]:self-start @min-[760px]:m-0",
  toggle: "relative box-border grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 w-full min-h-[60px] pt-2.5 pr-3.5 pb-[13px] pl-4 overflow-hidden border border-solid border-[color:color-mix(in_srgb,var(--rpt-fg)_22%,var(--rpt-card))] rounded-[16px] bg-[color:var(--rpt-card)] text-[color:var(--rpt-fg)] [box-shadow:var(--rpt-shadow)] [font:inherit] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--rpt-focus)] @min-[760px]:hidden forced-colors:border-[ButtonText]",
  toggleText: "grid gap-0.5 min-w-0",
  toggleLabel: "text-[color:var(--rpt-muted)] [font:600_13px/1.3_var(--rpt-mono)] ",
  toggleNow: "overflow-hidden text-[15px] font-semibold leading-[1.3] text-ellipsis whitespace-nowrap",
  togglePos: "text-[color:var(--rpt-strong)] [font:600_13px/1_var(--rpt-mono)] tabular-nums",
  chev: "text-[color:var(--rpt-muted)] [transition:transform_.25s_ease] group-data-[open]/toc:[transform:rotate(180deg)] motion-reduce:[transition:none]",
  barToggle: "absolute left-0 right-0 bottom-0 block h-[3px] overflow-hidden bg-[color:var(--rpt-track)] forced-colors:bg-[GrayText]",
  barWide: "relative hidden h-[3px] mt-0 mx-0 mb-[18px] overflow-hidden rounded-[3px] bg-[color:var(--rpt-track)] @min-[760px]:block forced-colors:bg-[GrayText]",
  fill: "absolute inset-0 bg-[color:var(--rpt-strong)] [transform:scaleX(var(--rpt-p,0))] origin-[0_50%] forced-colors:bg-[Highlight]",
  panel: "[--rpt-panel:var(--rpt-card)] absolute top-full left-0 right-0 box-border hidden mt-2 pt-2 pr-2.5 pb-2 pl-1.5 border border-solid border-[color:var(--rpt-border)] rounded-[16px] bg-[color:var(--rpt-panel)] [box-shadow:var(--rpt-shadow)] group-data-[open]/toc:block forced-colors:border-[ButtonText] @min-[760px]:[--rpt-panel:var(--rpt-bg)] @min-[760px]:static @min-[760px]:block @min-[760px]:m-0 @min-[760px]:p-0 @min-[760px]:border-0 @min-[760px]:bg-transparent @min-[760px]:[box-shadow:none]",
  head: "hidden items-center justify-between gap-3 mt-0 mx-0 mb-3.5 @min-[760px]:flex",
  tocTitle: "m-0 text-[color:var(--rpt-muted)] [font:600_13px/1.3_var(--rpt-mono)] [overflow-wrap:anywhere]",
  meter: "relative inline-grid flex-none place-items-center min-w-11 min-h-11",
  ring: "[grid-area:1/1] [transform:rotate(-90deg)]",
  ringTrack: "fill-none [stroke-width:3] stroke-[color:var(--rpt-track)] forced-colors:stroke-[GrayText]",
  ringArc: "fill-none [stroke-width:3] stroke-[color:var(--rpt-strong)] [stroke-linecap:round] [stroke-dasharray:100] [stroke-dashoffset:calc(100_-_var(--rpt-p,0)_*_100)] forced-colors:stroke-[Highlight]",
  pct: "[grid-area:1/1] text-[color:var(--rpt-fg)] [font:600_13px/1_var(--rpt-mono)] tabular-nums",
  list: "relative box-border grid max-h-[min(60svh,440px)] m-0 p-0 overflow-y-auto [contain:inline-size] list-none [scrollbar-width:thin] @min-[760px]:max-h-[max(180px,calc(100svh_-_var(--rpt-top)_*_2_-_96px))]",
  item: "group/item relative min-w-0 before:content-[''] before:absolute before:top-0 before:bottom-0 before:left-[15px] before:w-0.5 before:bg-[color:var(--rpt-track)] before:[transition:background-color_.3s_ease] first:before:top-[18px] last:before:bottom-[calc(100%_-_26px)] data-[state=read]:before:bg-[color:var(--rpt-strong)] data-[state=active]:before:[background:linear-gradient(var(--rpt-strong)_50%,var(--rpt-track)_50%)] motion-reduce:before:[transition:none] forced-colors:before:bg-[GrayText] forced-colors:data-[state=read]:before:bg-[Highlight] forced-colors:data-[state=active]:before:[background:Highlight]",
  link: "group/link relative box-border grid grid-cols-[32px_minmax(0,1fr)] items-start gap-2.5 min-h-11 pt-[11px] pr-2.5 pb-[11px] pl-0 rounded-[10px] text-[color:var(--rpt-muted)] text-[14.5px] leading-[1.4] no-underline [transition:color_.2s_ease] hover:text-[color:var(--rpt-fg)] aria-[current=location]:text-[color:var(--rpt-fg)] aria-[current=location]:font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--rpt-focus)] motion-reduce:[transition:none] forced-colors:aria-[current=location]:[forced-color-adjust:none] forced-colors:aria-[current=location]:bg-[Highlight] forced-colors:aria-[current=location]:text-[HighlightText]",
  num: "justify-self-center min-w-[26px] py-[3px] px-0 rounded-[6px] bg-[color:var(--rpt-panel)] text-[color:var(--rpt-muted)] [font:600_13px/1.2_var(--rpt-mono)] tabular-nums text-center [transition:background-color_.25s_ease,color_.25s_ease] group-data-[state=read]/item:text-[color:var(--rpt-strong)] group-aria-[current=location]/link:bg-[color:var(--rpt-strong)] group-aria-[current=location]/link:text-[color:var(--rpt-on-strong)] motion-reduce:[transition:none] forced-colors:group-aria-[current=location]/link:[forced-color-adjust:none] forced-colors:group-aria-[current=location]/link:bg-[HighlightText] forced-colors:group-aria-[current=location]/link:text-[Highlight]",
  label: "min-w-0 [overflow-wrap:anywhere]",
  article: "min-w-0 max-w-[70ch]",
  header: "pb-[clamp(8px,2cqi,16px)]",
  eyebrow: "mt-0 mx-0 mb-3.5 text-[color:var(--rpt-strong)] [font:600_13px/1.4_var(--rpt-mono)] [overflow-wrap:anywhere]",
  title: "m-0 text-[color:var(--rpt-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(30px,5.4cqi,54px)] font-[560] tracking-[-0.03em] leading-[1.05] [text-wrap:balance] [overflow-wrap:anywhere]",
  intro: "mt-[18px] mx-0 mb-0 text-[color:var(--rpt-muted)] text-[length:clamp(16px,1.9cqi,19px)] leading-[1.6] [text-wrap:pretty] [overflow-wrap:anywhere]",
  section: "mt-[clamp(28px,4cqi,44px)] pt-[clamp(24px,3.4cqi,36px)] border-t border-solid border-[color:var(--rpt-border)] scroll-mt-[calc(var(--rpt-top)_+_84px)] @min-[760px]:scroll-mt-[calc(var(--rpt-top)_+_8px)]",
  h: "grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-3.5 mt-0 mx-0 mb-3.5 text-[color:var(--rpt-fg)] [font-family:var(--cg-font-display,var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif))] text-[length:clamp(21px,2.8cqi,28px)] font-[560] tracking-[-0.015em] leading-[1.2]",
  hNum: "text-[color:var(--rpt-strong)] [font:600_13px/1_var(--rpt-mono)] tracking-[0.04em]",
  hText: "min-w-0 [overflow-wrap:anywhere] [text-wrap:balance]",
  p: "mt-0 mx-0 mb-[1em] text-[color:var(--rpt-body)] text-[17px] leading-[1.75] [text-wrap:pretty] [overflow-wrap:anywhere]",
  empty: "mt-7 mx-0 mb-0 p-5 border border-dashed border-[color:var(--rpt-border)] rounded-[16px] text-[color:var(--rpt-muted)] text-[15px] [overflow-wrap:anywhere]",
};

const SAMPLE_SECTIONS: TocSection[] = [
  {
    heading: 'Why long pages still matter',
    label: 'Why long pages matter',
    paragraphs: [
      'Sample text. Some ideas need room. A pricing change, a research summary or a guide to a tricky setup rarely fits on a card, and squeezing it into one usually hides the part people came for.',
      'A long page is not a problem in itself. The problem is getting lost in it: not knowing how much is left, where the part you need starts, or how to get back to it later.',
    ],
  },
  {
    heading: 'Give readers a map before the journey',
    label: 'A map before the journey',
    paragraphs: [
      'Sample text. A table of contents works like the map at a trailhead. Before anyone commits, it shows the shape of the route, how many stops there are and which ones can be skipped.',
      'Keep the labels short and concrete. A reader scanning the list should be able to guess what each section answers without opening it.',
      'Number the stops. Numbers make it easy to say "see part four" in a message and they quietly tell people how far along they are.',
    ],
  },
  {
    heading: 'Show where they are, not just where they could go',
    label: 'Show where they are',
    paragraphs: [
      'Sample text. A map with a "you are here" marker is far more useful than one without. Highlighting the section in view turns the contents from a list of links into a sense of place.',
      'The marker should move calmly. Jumping back and forth between two headings while someone reads the last lines of a section feels nervous, so the active section changes only once a heading reaches the upper part of the view.',
    ],
  },
  {
    heading: 'Progress is a promise about effort',
    label: 'Progress and effort',
    paragraphs: [
      'Sample text. A small ring that fills as you read answers the question every reader asks at some point: is it worth finishing? Seeing that most of the way is behind you is a gentle push to keep going.',
      'Measure progress through the article only, not the whole page. Footers, comments and related links are not part of the reading.',
    ],
  },
  {
    heading: 'Small screens need a folded map',
    label: 'Folded maps on small screens',
    paragraphs: [
      'Sample text. On a phone there is no room for a column beside the text. The contents fold into a single bar that stays at the top, showing the current section and a thin progress line.',
      'Opening it shows the full list. Choosing a section closes it again, so the text is never hidden for longer than it takes to pick a destination.',
    ],
  },
  {
    heading: 'Links that behave like links',
    label: 'Links that behave like links',
    paragraphs: [
      'Sample text. Every entry is an ordinary link to an anchor on the page. It can be opened, copied and shared, the browser remembers it in its history, and it works before any script has loaded.',
      'That is the quiet test for any reading aid: take the clever parts away and the page should still make sense.',
    ],
  },
];

const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));

function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/, '');
}

/** Unique, URL-friendly keys for the sections, in order. */
function sectionKeys(sections: TocSection[]): string[] {
  const used = new Set<string>();
  return sections.map((s, i) => {
    const base = slug(s.key ?? s.heading) || 'section-' + (i + 1);
    let key = base;
    for (let n = 2; used.has(key); n++) key = base + '-' + n;
    used.add(key);
    return key;
  });
}

function findScroller(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const oy = getComputedStyle(node).overflowY;
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) return node;
    node = node.parentElement;
  }
  return null;
}

export default function ReadingProgressToc({
  eyebrow = 'Sample text',
  title = 'Designing pages people finish reading',
  intro = 'A short sample article to show the contents, the scrollspy and the progress ring. Replace it with your own sections.',
  sections = SAMPLE_SECTIONS,
  tocTitle = 'On this page',
  progress = 'ring',
  stickyTop = 16,
  emptyText = 'Nothing to read here yet.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: ReadingProgressTocProps) {
  const uid = useId();
  const base = 'rpt' + uid.replace(/[^A-Za-z0-9_-]/g, '');
  const keys = useMemo(() => sectionKeys(sections), [sections]);
  const ids = keys.map((k) => base + '-' + k);
  const sig = ids.join('|');
  const n = sections.length;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeRef = useRef(0);
  const current = Math.min(active, Math.max(0, n - 1));

  // Scrollspy and reading progress. Nothing here runs per frame unless the page scrolls while
  // the article is on screen, and then it only reads the scroll offset and writes one CSS variable.
  useEffect(() => {
    const root = rootRef.current;
    const article = articleRef.current;
    if (!root || !article) return;
    const box = findScroller(root);
    const target: HTMLElement | Window = box ?? window;
    const parts = Array.from(article.querySelectorAll<HTMLElement>('[data-rpt-section]'));
    let top = 0;
    let height = 1;
    let viewH = 1;
    let raf = 0;
    let listening = false;
    let lastP = -1;

    const pos = () => (box ? box.scrollTop : window.scrollY);
    const pick = (i: number) => {
      if (i === activeRef.current) return;
      activeRef.current = i;
      setActive(i);
    };
    // Layout is read only here: on resize, when the article comes into view and when a section crosses the spy line.
    const measure = () => {
      const r = article.getBoundingClientRect();
      const offset = box ? box.getBoundingClientRect().top : 0;
      top = r.top - offset + pos();
      height = r.height;
      viewH = box ? box.clientHeight : window.innerHeight;
    };
    // The section under the reading line, 30% down the view. The page's end can stop before the last headings get there,
    // so over the last view of scrolling the line moves down to the bottom.
    const spot = () => {
      const frame = box ? box.getBoundingClientRect().top : 0;
      const scroller = box ?? document.documentElement;
      const left = scroller.scrollHeight - viewH - pos();
      const line = frame + viewH * (0.3 + 0.7 * Math.max(0, 1 - Math.max(0, left) / (viewH * 0.6)));
      let at = 0;
      parts.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= line) at = i;
      });
      return at;
    };
    const write = () => {
      raf = 0;
      // 0 when the article top crosses 40% of the view, 1 when its end reaches the bottom of the view.
      const span = Math.max(1, height - viewH * 0.6);
      const p = Math.min(1, Math.max(0, (pos() + viewH * 0.4 - top) / span));
      if (Math.abs(p - lastP) < 0.0005) return;
      lastP = p;
      root.style.setProperty('--rpt-p', p.toFixed(4));
      if (pctRef.current) pctRef.current.textContent = Math.round(p * 100) + '%';
      // At the very end of a short last stretch the headings cannot reach the reading line: share out what is left.
      if (parts.length) pick(spot());
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) target.addEventListener('scroll', queue, { passive: true });
      else target.removeEventListener('scroll', queue);
    };
    const refresh = () => {
      measure();
      lastP = -1;
      queue();
    };

    const seen = new Map<Element, boolean>();
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target, e.isIntersecting);
        measure();
        if (parts.length) pick(spot());
      },
      { root: box, rootMargin: '-12% 0px -55% 0px', threshold: 0 },
    );
    const vis = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        const on = !!e && e.isIntersecting;
        listen(on);
        if (on) refresh();
      },
      { root: box },
    );
    for (const s of parts) spy.observe(s);
    vis.observe(article);
    const ro = new ResizeObserver(refresh);
    ro.observe(article);
    ro.observe(box ?? document.documentElement);
    window.addEventListener('resize', refresh);
    refresh();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      spy.disconnect();
      vis.disconnect();
      ro.disconnect();
      listen(false);
      window.removeEventListener('resize', refresh);
      root.style.removeProperty('--rpt-p');
    };
  }, [sig]);

  // Keep the active entry visible when the contents list scrolls (many sections).
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollHeight <= list.clientHeight + 1) return;
    const item = list.children[current];
    if (!(item instanceof HTMLElement)) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let y = list.scrollTop;
    if (item.offsetTop < list.scrollTop + 8) y = item.offsetTop - 8;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight - 8) y = item.offsetTop + item.offsetHeight - list.clientHeight + 8;
    if (y !== list.scrollTop) list.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
  }, [current, open]);

  const onNavKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
    }
  };

  const titleId = base + '-title';
  const tocHeadId = base + '-toc';
  const listId = base + '-list';
  const vars = {
    '--rpt-accent-prop': accent,
    '--rpt-top-prop': stickyTop + 'px',
  } as CSSProperties;
  const now = sections[current];

  return (
    <div id={id} data-mech="reading-progress-toc" ref={rootRef} className={C.root + ' ' + className} data-theme={theme} data-decoration={decoration} data-progress={progress} style={vars}>
      {decoration !== 'none' && <div className={C.deco} aria-hidden="true" />}
      <div className={C.layout} data-empty={n === 0 || undefined}>
        {n > 0 && (
          <nav className={C.toc} aria-labelledby={tocHeadId + ' ' + titleId} data-open={open || undefined} onKeyDown={onNavKey}>
            <button data-m="key" ref={toggleRef} type="button" className={C.toggle} aria-expanded={open} aria-controls={listId} onClick={() => setOpen((o) => !o)}>
              <span className={C.toggleText}>
                <span className={C.toggleLabel}>{tocTitle}</span>
                <span className={C.toggleNow}>{now ? now.label ?? now.heading : ''}</span>
              </span>
              <span className={C.togglePos} aria-hidden="true">
                {current + 1}/{n}
              </span>
              <svg className={C.chev} viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="m5 8 5 5 5-5" />
              </svg>
              <span data-m="gauge" className={C.barToggle} aria-hidden="true">
                <span className={C.fill} />
              </span>
            </button>
            <div data-m="pane" id={listId} className={C.panel}>
              <div className={C.head}>
                <p id={tocHeadId} className={C.tocTitle}>
                  {tocTitle}
                </p>
                <span className={C.meter} aria-hidden="true">
                  {progress === 'ring' && (
                    <svg className={C.ring} viewBox="0 0 44 44" width="44" height="44" focusable="false">
                      <circle className={C.ringTrack} cx="22" cy="22" r="18" />
                      <circle className={C.ringArc} cx="22" cy="22" r="18" pathLength={100} />
                    </svg>
                  )}
                  <span ref={pctRef} className={C.pct}><MechDrum text={String("0%")} /></span>
                </span>
              </div>
              {progress === 'bar' && (
                <span data-m="gauge" className={C.barWide} aria-hidden="true">
                  <span className={C.fill} />
                </span>
              )}
              <ol ref={listRef} className={C.list}>
                {sections.map((s, i) => (
                  <li key={ids[i]} className={C.item} data-state={i < current ? 'read' : i === current ? 'active' : undefined}>
                    <a data-m="row"
                      className={C.link}
                      href={'#' + ids[i]}
                      aria-current={i === current ? 'location' : undefined}
                      onClick={() => {
                        setOpen(false);
                        activeRef.current = i;
                        setActive(i);
                      }}
                    >
                      <span data-m="cap" className={C.num} aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                      <span className={C.label}>{s.label ?? s.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
        <article data-m="pane" ref={articleRef} className={C.article} aria-labelledby={titleId}>
          <header className={C.header}>
            {eyebrow ? <p className={C.eyebrow}>{eyebrow}</p> : null}
            <h2 id={titleId} className={C.title}>
              {title}
            </h2>
            {intro ? <p className={C.intro}>{intro}</p> : null}
          </header>
          {n === 0 ? (
            <p className={C.empty}>{emptyText}</p>
          ) : (
            sections.map((s, i) => (
              <section key={ids[i]} id={ids[i]} className={C.section} data-rpt-section="">
                <h3 className={C.h}>
                  <span className={C.hNum} aria-hidden="true">
                    {pad2(i + 1)}
                  </span>
                  <span className={C.hText}>{s.heading}</span>
                </h3>
                {s.paragraphs?.map((p, j) => (
                  <p key={j} className={C.p}>
                    {p}
                  </p>
                ))}
                {s.content}
              </section>
            ))
          )}
        </article>
      </div>
    <style>{mech}</style></div>
  );
}
`;export{e as default};