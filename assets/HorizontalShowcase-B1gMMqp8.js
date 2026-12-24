var e=`import { useEffect, useId, useRef, type CSSProperties, type RefObject, useState } from 'react';

// Scoped styles, container queries and motion.
const styles = \`.cg-hs {
  --hs-accent: var(--cg-accent, var(--hs-accent-prop, #ff5a1f));
  --hs-focus: var(--cg-focus, var(--hs-fg));
  --hs-vh: var(--hs-vh-prop, var(--hs-vh-js, 100svh));
  --hs-pad: max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100cqi - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  --hs-gap: clamp(16px, 2.2cqi, 32px);
  --hs-card: clamp(260px, 32cqi, 420px);
  position: relative;
  box-sizing: border-box;
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container: hs / inline-size;
  isolation: isolate;
  color: var(--hs-fg);
  background:
    radial-gradient(70% 50% at 100% 0%, var(--hs-glow), transparent 70%),
    linear-gradient(180deg, transparent 60%, var(--hs-glow-2)),
    var(--hs-bg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-hs[data-theme='dark'] {
  --hs-bg: var(--cg-bg, #0b0b0c);
  --hs-fg: var(--cg-fg, #f4f4f5);
  --hs-muted: var(--cg-muted, #a3a3ab);
  --hs-card-bg: var(--cg-card, #232328);
  --hs-card-fg: var(--cg-card-fg, var(--hs-fg));
  --hs-line: var(--cg-border, #2f2f35);
  --hs-strong: color-mix(in oklab, var(--hs-accent) 88%, #fff);
  --hs-glow: color-mix(in oklab, var(--hs-accent) 13%, transparent);
  --hs-glow-2: color-mix(in oklab, var(--hs-accent) 6%, transparent);
  --hs-ph-a: color-mix(in oklab, var(--hs-accent) 34%, var(--hs-card-bg));
  --hs-ph-b: color-mix(in oklab, var(--hs-accent) 6%, var(--hs-card-bg));
}
.cg-hs[data-theme='light'] {
  --hs-bg: var(--cg-bg, #f0f0ef);
  --hs-fg: var(--cg-fg, #101011);
  --hs-muted: var(--cg-muted, #57575c);
  --hs-card-bg: var(--cg-card, #ffffff);
  --hs-card-fg: var(--cg-card-fg, var(--hs-fg));
  --hs-line: var(--cg-border, #d2d2d1);
  --hs-strong: color-mix(in oklab, var(--hs-accent) 32%, #1b1916);
  --hs-glow: color-mix(in oklab, var(--hs-accent) 30%, transparent);
  --hs-glow-2: color-mix(in oklab, var(--hs-accent) 14%, transparent);
  --hs-ph-a: color-mix(in oklab, var(--hs-accent) 72%, #fff);
  --hs-ph-b: color-mix(in oklab, var(--hs-accent) 22%, #fff);
}
.cg-hs[data-decoration='none'] {
  background: var(--hs-bg);
}

/* Header: headline on the left, text, link and progress on the right. */
.cg-hs__head {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px 48px;
  align-items: end;
  padding: clamp(48px, 7cqi, 96px) var(--hs-pad) clamp(24px, 3cqi, 40px);
}
.cg-hs__intro,
.cg-hs__aside {
  min-width: 0;
}
.cg-hs__eyebrow {
  margin: 0 0 14px;
  color: var(--hs-strong);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-hs__title {
  max-width: 18ch;
  margin: 0;
  color: var(--hs-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 560;
  letter-spacing: -0.03em;
  line-height: 1.02;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-hs__text {
  max-width: 46ch;
  margin: 0;
  color: var(--hs-muted);
  font-size: clamp(15px, 1.5cqi, 17px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.cg-hs__all {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  margin-top: 14px;
  padding: 0 16px;
  border-bottom: 1px solid var(--hs-strong);
  color: var(--hs-fg);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.cg-hs__arrow {
  flex: none;
  color: var(--hs-strong);
  transition: transform 0.25s ease;
}
.cg-hs__all:hover .cg-hs__arrow {
  transform: translateX(3px);
}
.cg-hs__all:focus-visible {
  outline: 2px solid var(--hs-focus);
  outline-offset: 3px;
}
.cg-hs__progress {
  display: none;
  align-items: center;
  gap: 14px;
  margin-top: 18px;
  color: var(--hs-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.cg-hs__count {
  flex: none;
  color: var(--hs-fg);
}
.cg-hs__bar {
  position: relative;
  flex: 1 1 auto;
  min-width: 48px;
  max-width: 220px;
  height: 2px;
  overflow: hidden;
  background: var(--hs-line);
}
.cg-hs__fill {
  position: absolute;
  inset: 0;
  background: var(--hs-strong);
  transform: scaleX(var(--hs-p, 0));
  transform-origin: 0 50%;
}
.cg-hs__cue {
  flex: none;
}

/* Stacked layout: the default, for narrow containers and reduced motion. */
.cg-hs__reel {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: var(--hs-gap);
  margin: 0;
  padding: 0 var(--hs-pad) clamp(48px, 7cqi, 96px);
  list-style: none;
}
.cg-hs__item {
  position: relative;
  min-width: 0;
}
.cg-hs__card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--hs-line);
  border-radius: 6px;
  background: var(--hs-card-bg);
  color: var(--hs-card-fg);
  text-decoration: none;
}
a.cg-hs__card:focus-visible {
  outline: 2px solid var(--hs-focus);
  outline-offset: 3px;
}
.cg-hs__media {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--hs-ph-b);
}
.cg-hs__shift {
  position: absolute;
  inset: 0;
}
.cg-hs__img,
.cg-hs__ph {
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-hs__img {
  object-fit: cover;
}
.cg-hs__ph {
  position: relative;
  background:
    radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, var(--hs-accent) 24%, transparent), transparent 60%),
    linear-gradient(calc(150deg + var(--i, 0) * 41deg), var(--hs-ph-a), var(--hs-ph-b) 78%);
}
.cg-hs[data-decoration='none'] .cg-hs__ph {
  background: var(--hs-ph-b);
}
.cg-hs__num {
  position: absolute;
  bottom: 12px;
  left: 18px;
  color: var(--hs-card-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(56px, 7cqi, 96px);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.05em;
  line-height: 1;
}
a.cg-hs__card:hover .cg-hs__img,
a.cg-hs__card:hover .cg-hs__ph,
a.cg-hs__card:focus-visible .cg-hs__img,
a.cg-hs__card:focus-visible .cg-hs__ph {
  transform: scale(1.05);
}
.cg-hs__cap {
  position: relative;
  display: grid;
  gap: 6px;
  padding: 16px 52px 18px 18px;
  border-top: 1px solid var(--hs-line);
}
.cg-hs__meta {
  color: var(--hs-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-hs__name {
  margin: 0;
  color: var(--hs-card-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(19px, 2cqi, 24px);
  font-weight: 560;
  letter-spacing: -0.015em;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.cg-hs__go {
  position: absolute;
  top: 16px;
  right: 16px;
  color: var(--hs-strong);
  transition: transform 0.25s ease;
}
a.cg-hs__card:hover .cg-hs__go,
a.cg-hs__card:focus-visible .cg-hs__go {
  transform: translate(2px, -2px);
}
.cg-hs__empty {
  margin: 0;
  padding: 0 var(--hs-pad) clamp(48px, 7cqi, 96px);
  color: var(--hs-muted);
  font-size: 15px;
  line-height: 1.6;
}

@container hs (min-width: 768px) {
  .cg-hs__head {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  }
}

/* Reel layout: wide containers with motion allowed. The pinned view stays while the reel travels. */
@media (prefers-reduced-motion: no-preference) {
  @container hs (min-width: 768px) {
    .cg-hs__track {
      --hs-run: max(0px, calc(var(--hs-pad) * 2 + var(--hs-n, 0) * var(--hs-card) + (var(--hs-n, 0) - 1) * var(--hs-gap) - 100cqi));
      height: calc(var(--hs-vh) + var(--hs-run));
    }
    .cg-hs__pin {
      position: sticky;
      top: 0;
      display: grid;
      grid-template-rows: auto minmax(0, 1fr);
      grid-template-columns: minmax(0, 1fr);
      height: var(--hs-vh);
      overflow: hidden;
      overflow: clip;
    }
    /* Before the script runs (or without it), the reel can still be scrolled sideways by hand. */
    .cg-hs__pin:not([data-ready]) {
      overflow-x: auto;
    }
    .cg-hs__head {
      padding-top: clamp(32px, 5cqi, 72px);
    }
    .cg-hs__progress {
      display: flex;
    }
    .cg-hs__reel {
      display: flex;
      align-items: center;
      width: max-content;
      min-height: 0;
      padding-top: 4px;
      padding-bottom: clamp(24px, 4cqi, 56px);
      transform: translate3d(calc(var(--hs-p, 0) * var(--hs-run) * -1), 0, 0);
      will-change: transform;
    }
    .cg-hs__item {
      flex: none;
      width: var(--hs-card);
      height: min(100%, calc(var(--hs-card) * 1.35));
    }
    .cg-hs__media {
      aspect-ratio: auto;
      min-height: 40%;
    }
    /* Images drift a little against the reel. */
    .cg-hs__shift {
      inset: 0 -8%;
      transform: translate3d(clamp(-6%, calc((var(--hs-p, 0) - var(--hs-at, 0)) * -9%), 6%), 0, 0);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-hs__img,
  .cg-hs__ph,
  .cg-hs__go,
  .cg-hs__arrow {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-hs {
    background: Canvas;
    color: CanvasText;
  }
  .cg-hs__eyebrow,
  .cg-hs__title,
  .cg-hs__text,
  .cg-hs__progress,
  .cg-hs__count,
  .cg-hs__meta,
  .cg-hs__name,
  .cg-hs__num,
  .cg-hs__empty {
    color: CanvasText;
  }
  .cg-hs__all,
  .cg-hs__arrow {
    border-color: LinkText;
    color: LinkText;
  }
  .cg-hs__bar {
    background: GrayText;
  }
  .cg-hs__fill {
    background: CanvasText;
  }
  .cg-hs__card {
    border-color: CanvasText;
    background: Canvas;
  }
  .cg-hs__go {
    color: LinkText;
  }
  .cg-hs__ph {
    background: Canvas;
  }
  .cg-hs__cap {
    border-top-color: CanvasText;
  }
}

.cg-hs[data-format] .cg-hs__pin{--hs-card:min(68cqi,940px)}
.cg-hs[data-format=portrait] .cg-hs__pin{--hs-card:min(35cqi,500px)}
.cg-hs[data-format] .cg-hs__media{isolation:isolate;box-shadow:0 0 50px color-mix(in srgb,var(--hs-accent) calc(var(--strength)*40%),transparent)}
.cg-hs[data-format] .cg-hs__shift{inset:-6% -10%;transform:skewX(var(--slant,0deg)) scale(var(--zoom,1));filter:var(--bend,none)}
.cg-hs[data-format] .cg-hs__media:after{content:'';position:absolute;inset:0;pointer-events:none;background:var(--noise);opacity:calc(.48 * var(--texture));mix-blend-mode:overlay}
.cg-hs[data-format] .cg-hs__card{border-radius:0}
.cg-hs[data-format] .cg-hs__title{font-weight:500;letter-spacing:-.07em}
.cg-hs[data-format] .cg-hs__img{transition:transform .85s cubic-bezier(0.3,1.5,0.5,1)}
@container hs (max-width:767px){.cg-hs[data-format=portrait] .cg-hs__media{aspect-ratio:4/5}}
@media(prefers-reduced-motion:reduce){.cg-hs[data-format] .cg-hs__img{transform:none!important;transition:none}}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='horizontal-showcase'] {
  --m-a: var(--hs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='horizontal-showcase'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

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

/**
 * HorizontalShowcase — a section where scrolling down the page slides a reel
 * of project cards sideways. The section pins while its reel travels, so the
 * page scroll itself drives it: no wheel hijacking, and keyboard scrolling
 * and Tab both work. On narrow containers (under 768px) and with reduced
 * motion it is a plain stacked list. Zero dependencies.
 */
export interface ShowcaseProject {
  /** Project name (h3). */
  title: string;
  /** Short category line, e.g. "Brand identity". */
  tag?: string;
  /** Year or date shown next to the tag. */
  year?: string | number;
  /** Image URL. Without it the card shows a layered illustration. */
  image?: string;
  /** Alt text of the image. Leave empty when the title already says it all. */
  imageAlt?: string;
  /** Makes the whole card a link. */
  href?: string;
}

export interface HorizontalShowcaseProps {
  /** Small line above the headline. */
  eyebrow?: string;
  /** The headline (h2). Also names the section. */
  title?: string;
  /** Paragraph next to the headline. */
  text?: string;
  /** The cards. The built-in ones are sample data. */
  projects?: ShowcaseProject[];
  /** Text of the link to all work. Empty hides it. */
  allLabel?: string;
  /** Where the link to all work goes. */
  allHref?: string;
  /** Small cue next to the progress bar while the reel is pinned. */
  scrollHint?: string;
  /** Shown when there are no projects. */
  emptyText?: string;
  /** Height of the pinned view, e.g. '100svh' (default) or '80vh'. */
  height?: string;
  /** Scrolling element, when the page scrolls inside a box instead of the window. Found by itself when left out. */
  scrollContainer?: RefObject<HTMLElement | null>;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  mode?: 'wide' | 'portrait';
  secondary?: string;
  split?: number;
  speed?: number;
  intensity?: number;
  response?: number;
  glow?: number;
  grain?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const SAMPLE_PROJECTS: ShowcaseProject[] = [
  { title: 'Northlight Ceramics', tag: 'Sample · Brand and shop', year: 2026, href: '#' },
  { title: 'Field Notes Journal', tag: 'Sample · Editorial site', year: 2026, href: '#' },
  { title: 'Harbour & Pine', tag: 'Sample · Restaurant', year: 2025, href: '#' },
  { title: 'Kinetic Type Studio', tag: 'Sample · Portfolio', year: 2025, href: '#' },
  { title: 'Atlas Running Club', tag: 'Sample · Community app', year: 2025, href: '#' },
  { title: 'Lumen Dental', tag: 'Sample · Clinic website', year: 2024, href: '#' },
];

const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));

function findScroller(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const oy = getComputedStyle(node).overflowY;
    // overflow-x: hidden alone also computes overflow-y to auto: only count boxes that really scroll.
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1)
      return node;
    node = node.parentElement;
  }
  return null;
}

export default function HorizontalShowcase({
  eyebrow = 'Selected work (sample)',
  title = 'Selected work.',
  text = 'Scroll to explore the collection.',
  projects = SAMPLE_PROJECTS,
  allLabel = 'All projects',
  allHref = '#',
  scrollHint = 'Scroll',
  emptyText = 'No projects yet.',
  height,
  scrollContainer,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  mode = 'wide',
  secondary = '#23ccef',
  split = 9,
  speed = 1,
  intensity = 1,
  response = 1,
  glow = 0.6,
  grain = 0.25,
  id,
  className = '',
}: HorizontalShowcaseProps) {
  const uid = useId();
  const filterId = 'bend' + uid.replace(/[^a-z0-9]/gi, '');
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLUListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const n = projects.length;

  // Scroll progress -> one CSS variable, written at most once per frame.
  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const pin = pinRef.current;
    const reel = reelRef.current;
    if (!root || !track || !pin || !reel) return;
    const box = scrollContainer?.current ?? findScroller(root);
    const target: HTMLElement | Window = box ?? window;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reelMode = false;
    let run = 0;
    let raf = 0;
    let onScreen = true;
    let shownIndex = -1;

    const map = root.querySelector('feImage');
    const bend = root.querySelector('feDisplacementMap');
    const offsets = root.querySelectorAll('feOffset');
    // A narrow red-channel parabola bends the middle more than the edges.
    const strip = document.createElement('canvas');
    strip.width = 1;
    strip.height = 128;
    const pen = strip.getContext('2d')!;
    for (let k = 0; k < 128; k++) {
      pen.fillStyle = 'rgb(' + Math.round(255 * (1 - (k / 64 - 1) ** 2)) + ',128,0)';
      pen.fillRect(0, k, 1, 1);
    }
    map?.setAttribute('href', strip.toDataURL());
    strip.width = 128;
    for (let j = 0; j < 16384; j++) {
      pen.fillStyle = Math.random() < 0.5 ? 'white' : 'black';
      pen.fillRect(j % 128, Math.floor(j / 128), 1, 1);
    }
    root.style.setProperty('--noise', 'url(' + strip.toDataURL() + ')');
    let last = performance.now(),
      prev = box?.scrollTop ?? window.scrollY,
      velocity = 0,
      impulse = 0,
      pointer = 0;
    const aim = (e: PointerEvent) => {
      pointer = (e.clientX / window.innerWidth - 0.5) * response * 0.52;
      queue();
    };
    const leave = () => {
      pointer = 0;
      queue();
    };
    root.addEventListener('pointermove', aim);
    root.addEventListener('pointerleave', leave);
    const viewTop = () => (box ? box.getBoundingClientRect().top : 0);
    const update = () => {
      raf = 0;
      let p = 0;
      if (reelMode && run > 0) {
        const top = track.getBoundingClientRect().top - viewTop();
        p = Math.min(1, Math.max(0, -top / run));
      }

      const now = performance.now(),
        elapsed = Math.min(2, Math.max(0.25, (now - last) * 0.06));
      last = now;
      const scroll = box?.scrollTop ?? window.scrollY;
      const goal = motion.matches ? 0 : Math.tanh((scroll - prev) / (34 * elapsed) + pointer);
      const scrollChanged = prev !== scroll;
      prev = scroll;
      const step = Math.min(1.5, elapsed * speed);
      impulse = (impulse + (goal - velocity) * 0.14 * step) * Math.pow(0.55, step);
      velocity += impulse * step;
      if (motion.matches || Math.abs(goal - velocity) + Math.abs(impulse) < 0.001) {
        velocity = goal;
        impulse = 0;
      } else queue();
      if (scrollChanged && !motion.matches) queue();
      const strength = velocity * intensity;
      root.style.setProperty('--slant', -5 * strength + 'deg');
      root.style.setProperty('--zoom', String(1 + 0.08 * Math.abs(strength)));
      root.style.setProperty('--bend', Math.abs(strength) > 0.002 ? 'url(#' + filterId + ')' : 'none');
      bend?.setAttribute('scale', String(strength * 48));
      offsets.forEach((o, j) => o.setAttribute('dx', String((j ? 1 : -1) * strength * split)));
      root.style.setProperty('--hs-p', p.toFixed(4));
      const i = n > 1 ? Math.round(p * (n - 1)) : 0;
      if (i !== shownIndex && countRef.current) {
        shownIndex = i;
        countRef.current.textContent = pad2(i + 1) + ' / ' + pad2(n);
      }
    };
    const queue = () => {
      if (!raf && onScreen) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      if (box) root.style.setProperty('--hs-vh-js', box.clientHeight + 'px');
      // The layout is decided in CSS (container width, reduced motion); read it back.
      reelMode = getComputedStyle(pin).position === 'sticky';
      if (reelMode) {
        run = Math.max(0, Math.round(reel.scrollWidth - pin.clientWidth));
        track.style.setProperty('--hs-run', run + 'px');
      } else {
        run = 0;
        track.style.removeProperty('--hs-run');
      }
      root.setAttribute('data-mode', reelMode ? 'reel' : 'stack');
      queue();
    };

    // Tab onto a card that is off to the side: scroll the page to where the reel shows it.
    const onFocus = (e: FocusEvent) => {
      if (!reelMode || run <= 0 || !(e.target instanceof Element)) return;
      const li = e.target.closest('li');
      if (!li || li.parentElement !== reel) return;
      pin.scrollLeft = 0;
      // Already fully in view (inside the pinned view and the viewport): leave the page where it is.
      const r = li.getBoundingClientRect();
      const v = pin.getBoundingClientRect();
      const vt = viewTop();
      const vh = box ? box.clientHeight : window.innerHeight;
      if (r.left >= v.left - 1 && r.right <= v.right + 1 && r.top >= vt - 1 && r.bottom <= vt + vh + 1) return;
      const top = track.getBoundingClientRect().top - vt;
      const want = Math.min(1, Math.max(0, (li.offsetLeft + li.offsetWidth / 2 - pin.clientWidth / 2) / run));
      const current = box ? box.scrollTop : window.scrollY;
      const y = current + top + want * run;
      if (box) box.scrollTo({ top: y, behavior: 'instant' });
      else window.scrollTo({ top: y, behavior: 'instant' });
      update();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(reel);
    if (box) ro.observe(box);
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      onScreen = !!e && e.isIntersecting;
      if (onScreen) queue();
    });
    io.observe(track);
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    root.addEventListener('focusin', onFocus);
    // Until now the pinned view could be scrolled sideways by hand (works without JS); from here the page scroll drives it.
    pin.setAttribute('data-ready', '');
    pin.scrollLeft = 0;
    measure();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      root.removeEventListener('pointermove', aim);
      root.removeEventListener('pointerleave', leave);
      ro.disconnect();
      io.disconnect();
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
      root.removeEventListener('focusin', onFocus);
      root.removeAttribute('data-mode');
      pin.removeAttribute('data-ready');
      root.style.removeProperty('--hs-p');
      root.style.removeProperty('--hs-vh-js');
      track.style.removeProperty('--hs-run');
    };
  }, [scrollContainer, n, intensity, speed, response, split, filterId, mode]);

  const titleId = uid + '-title';
  const vars = {
    '--texture': grain,
    '--strength': glow,
    '--second': secondary,
    '--hs-accent-prop': accent,
    '--hs-n': n,
    '--hs-vh-prop': height,
  } as CSSProperties;

  const head = (
    <header className="cg-hs__head">
      <div className="cg-hs__intro">
        {eyebrow ? <p className="cg-hs__eyebrow">{eyebrow}</p> : null}
        <h2 id={titleId} className="cg-hs__title">
          {title}
        </h2>
      </div>
      <div className="cg-hs__aside">
        {text ? <p data-m="pill" className="cg-hs__text">{text}</p> : null}
        {allLabel ? (
          <a data-m="key" className="cg-hs__all" href={allHref}>
            <span>{allLabel}</span>
            <svg
              className="cg-hs__arrow"
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
        ) : null}
        {n > 1 ? (
          <div className="cg-hs__progress" aria-hidden="true">
            <span ref={countRef} className="cg-hs__count"><MechDrum text={String('01 / ' + pad2(n))} /></span>
            <span data-m="gauge" className="cg-hs__bar">
              <span className="cg-hs__fill" />
            </span>
            <span className="cg-hs__cue">{scrollHint}</span>
          </div>
        ) : null}
      </div>
    </header>
  );

  return (
    <section id={id} data-mech="horizontal-showcase" data-format={mode}
      ref={rootRef}
      className={'cg-hs ' + className}
      data-theme={theme}
      data-decoration={decoration}
      style={vars}
      aria-labelledby={titleId}
    >
      <style>{styles}</style>
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feImage preserveAspectRatio="none" result="map" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              xChannelSelector="R"
              yChannelSelector="G"
              scale="0"
              result="curved"
            />
            <feColorMatrix in="curved" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
            <feOffset result="red" />
            <feColorMatrix in="curved" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
            <feOffset result="cyan" />
            <feBlend in="red" in2="cyan" mode="screen" />
          </filter>
        </defs>
      </svg>
      {n === 0 ? (
        <div className="cg-hs__static">
          {head}
          <p className="cg-hs__empty">{emptyText}</p>
        </div>
      ) : (
        <div ref={trackRef} className="cg-hs__track">
          <div data-m="scene" ref={pinRef} className="cg-hs__pin">
            {head}
            <ul ref={reelRef} className="cg-hs__reel">
              {projects.map((p, i) => {
                const meta = [p.tag, p.year].filter((x) => x !== undefined && x !== '').join(' · ');
                const body = (
                  <>
                    <div className="cg-hs__media">
                      <div className="cg-hs__shift">
                        {p.image ? (
                          <img
                            className="cg-hs__img"
                            src={p.image}
                            alt={p.imageAlt ?? ''}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <svg
                            viewBox="0 0 800 520"
                            preserveAspectRatio="xMidYMid slice"
                            className="cg-hs__img"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id={filterId + 'foil' + i} x2="100%" y2="35%">
                                <stop stopColor="#100f12" />
                                <stop offset=".24" stopColor={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />
                                <stop offset=".49" stopColor="#fff1df" />
                                <stop offset=".59" stopColor={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />
                                <stop offset="1" stopColor="#121014" />
                              </linearGradient>
                            </defs>
                            <rect width="800" height="520" fill={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />
                            <g transform={'translate(400 260) rotate(' + (-32 + i * 29) + ')'}>
                              {Array.from({ length: 74 }, (_, k) => {
                                const t = k / 73,
                                  rad = 92 + 65 * Math.sin(t * 6.28 + i) + 40 * Math.cos(t * 9 + i);
                                return (
                                  <ellipse
                                    key={k}
                                    cx={+(Math.sin(t * 6.28 + i) * 62).toFixed(2)}
                                    cy={210 - t * 420}
                                    rx={+Math.max(42, rad + 44).toFixed(2)}
                                    ry={45 + i * 6}
                                    transform={'rotate(' + i * 35 * t + ')'}
                                    stroke="#161316"
                                    strokeWidth="2"
                                    fill={'url(#' + filterId + 'foil' + i + ')'}
                                  />
                                );
                              })}
                            </g>
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="cg-hs__cap">
                      {meta ? <span className="cg-hs__meta">{meta}</span> : null}
                      <h3 className="cg-hs__name">{p.title}</h3>
                      {p.href ? (
                        <svg
                          className="cg-hs__go"
                          viewBox="0 0 20 20"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d="M6 14 14 6M7 6h7v7" />
                        </svg>
                      ) : null}
                    </div>
                  </>
                );
                const itemVars = { '--i': i, '--hs-at': n > 1 ? i / (n - 1) : 0 } as CSSProperties;
                return (
                  <li key={i} className="cg-hs__item" style={itemVars}>
                    {p.href ? (
                      <a data-m="slab" className="cg-hs__card" href={p.href}>
                        {body}
                      </a>
                    ) : (
                      <div data-m="slab" className="cg-hs__card">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

`;export{e as default};