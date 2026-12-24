var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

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
[data-mech='scroll-timeline'] {
  --m-a: var(--st-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='scroll-timeline'][data-theme='light'] {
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
[data-mech='scroll-timeline'] [data-on] [data-m~='key'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.scroll-timeline {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--st-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.scroll-timeline[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.scroll-timeline * {
  box-sizing: border-box;
}
.scroll-timeline :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.scroll-timeline :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.scroll-timeline :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.scroll-timeline__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.scroll-timeline h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.scroll-timeline header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.scroll-timeline__eyebrow,
.scroll-timeline .fs-imprint,
.scroll-timeline header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 600 13px/1.4 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  margin-bottom: 20px;
}
.scroll-timeline__eyebrow:before,
.scroll-timeline .fs-imprint:before,
.scroll-timeline header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.scroll-timeline__inner {
  display: grid;
  grid-template-columns: 38% 1fr;
  gap: 7cqw;
}
.scroll-timeline__head {
  position: sticky;
  top: 36px;
  align-self: start;
}
.scroll-timeline__count {
  font: bold 48px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  margin-top: 32px;
}
.scroll-timeline__count small {
  font: 16px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  color: var(--muted);
}
.scroll-timeline__list {
  position: relative;
  list-style: none;
}
.scroll-timeline__rail {
  position: absolute;
  left: 19px;
  inset-block: 0;
  width: 2px;
  background: var(--line);
}
.scroll-timeline__rail i {
  display: block;
  height: 100%;
  background: var(--a);
  transform-origin: top;
  transform: scaleY(var(--st-p, 0));
}
.scroll-timeline__entry {
  position: relative;
  display: flex;
  gap: 2.5cqw;
  min-height: 225px;
}
.scroll-timeline__dot {
  display: grid;
  place-items: center;
  flex: 0 0 40px;
  height: 40px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 100%;
  font: 14px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.scroll-timeline__entry[data-on] .scroll-timeline__dot {
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  border-color: transparent;
}
.scroll-timeline__card {
  flex: 1;
  padding: 10px 0 38px;
  border-top: 1px solid var(--line);
}
.scroll-timeline__date {
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.scroll-timeline__entry-text {
  color: var(--muted);
}
.scroll-timeline .scroll-timeline__entry-title {
  font-size: clamp(23px, 3cqw, 40px);
  line-height: 1.1;
  letter-spacing: -0.045em;
  margin: 14px 0;
}
@container (max-width:680px) {
  .scroll-timeline__inner {
    display: block;
  }
  .scroll-timeline__head {
    position: static;
    margin-bottom: 40px;
  }
  .scroll-timeline__count {
    font-size: 28px;
  }
}
\`;

export type TimelineEntry = { date: string; title: string; text?: string };

/**
 * ScrollTimeline — a roadmap, changelog or "how it works" section. A line
 * draws itself down the page as you scroll and lights up each step as it
 * reaches it. Steps sit on both sides of the line on wide screens and on
 * one side on phones (it sizes itself to its own width). Dark or light
 * theme, flat colours. Zero dependencies.
 */
export interface ScrollTimelineProps {
  trigger?: number;
  showDates?: boolean;
  showDetails?: boolean;
  reverse?: boolean;
  showProgress?: boolean;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The steps, top to bottom: { date, title, text }. */
  entries?: TimelineEntry[];
  /** Optional scrolling element; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function ScrollTimeline({
  eyebrow = 'Roadmap',
  title = 'From first idea to a product people love.',
  text = 'Where we have been, and where we are going next.',
  entries = [
    {
      date: 'Jan 2026',
      title: 'The first sketch',
      text: 'Three of us, one spare room and a whiteboard full of arrows.',
    },
    {
      date: 'Apr 2026',
      title: 'Private beta',
      text: 'Forty teams tried it. They broke everything, and we fixed it.',
    },
    {
      date: 'Jul 2026',
      title: 'Public launch',
      text: 'Opened the doors. Ten thousand people signed up in the first week.',
    },
    {
      date: 'Oct 2026',
      title: 'Teams and roles',
      text: 'Shared workspaces, permissions and an audit log for bigger companies.',
    },
    {
      date: 'Next',
      title: 'Offline mode',
      text: 'Work on a plane, sync when you land. Coming early next year.',
    },
  ],
  scrollContainer,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  trigger = 60,
  showDates = true,
  showDetails = true,
  reverse = false,
  showProgress = true,
  id,
  className = '',
}: ScrollTimelineProps) {
  if (reverse) entries = [...entries].reverse();
  const listRef = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0); // steps the line has reached

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const scroller: HTMLElement | Window = scrollContainer?.current || window;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = !(scroller instanceof HTMLElement)
        ? { top: 0, height: window.innerHeight }
        : scroller.getBoundingClientRect();
      const r = list.getBoundingClientRect();
      // The trigger is a percentage of the scroll viewport.
      const tip = box.top + (box.height * trigger) / 100 - r.top;
      const p = Math.min(1, Math.max(0, tip / r.height));
      list.style.setProperty('--st-p', p.toFixed(4));
      const dots = list.querySelectorAll<HTMLElement>('[data-st-dot]');
      let n = 0;
      dots.forEach((d) => {
        const dr = d.getBoundingClientRect();
        if (dr.top + dr.height / 2 - r.top <= tip) n++;
      });
      setLit(n);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, entries.length, trigger, reverse, showDates, showDetails, showProgress]);

  return (
    <section id={id} data-mech="scroll-timeline"
      className={\`scroll-timeline \${className}\`}
      data-theme={theme}
      style={
        {
          fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--st-accent': \`var(--cg-accent, \${accent})\`,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div className="scroll-timeline__inner relative mx-auto w-full">
        <header className="scroll-timeline__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              className="scroll-timeline__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
            className="scroll-timeline__title"
          >
            {title}
          </h2>
          {text && <p className="scroll-timeline__text">{text}</p>}
          {showProgress && (
            <div className="scroll-timeline__count">
              <MechDrum text={String(String(lit).padStart(2, '0'))} /> <small>/ {String(entries.length).padStart(2, '0')}</small>
            </div>
          )}
        </header>
        <ol ref={listRef} className="scroll-timeline__list">
          <li data-m="rail-y"
            style={{ visibility: showProgress ? 'visible' : 'hidden' }}
            className="scroll-timeline__rail"
            aria-hidden="true"
          >
            <i />
          </li>
          {entries.map((e, i) => (
            <li
              key={i}
              className="scroll-timeline__entry"
              data-on={i < lit || undefined}
              data-side={i % 2 ? 'right' : 'left'}
            >
              <span data-m="key" className="scroll-timeline__dot" data-st-dot aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div data-m="pane" className="scroll-timeline__card">
                {showDates && (
                  <time
                    style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                    className="scroll-timeline__date"
                  >
                    {e.date}
                  </time>
                )}
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
                  className="scroll-timeline__entry-title"
                >
                  {e.title}
                </h3>
                {showDetails && e.text && <p className="scroll-timeline__entry-text">{e.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};