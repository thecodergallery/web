var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
const styles = \`.scroll-timeline {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--st-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.scroll-timeline[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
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
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.scroll-timeline h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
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
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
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
  font: bold 48px monospace;
  margin-top: 32px;
}
.scroll-timeline__count small {
  font: 16px monospace;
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
  font: 14px monospace;
}
.scroll-timeline__entry[data-on] .scroll-timeline__dot {
  background: var(--a);
  color: #111;
  border-color: transparent;
}
.scroll-timeline__card {
  flex: 1;
  padding: 10px 0 38px;
  border-top: 1px solid var(--line);
}
.scroll-timeline__date {
  font: 13px monospace;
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
  accent = '#BFACFF',
  trigger = 60,
  showDates = true,
  showDetails = true,
  reverse = false,
  showProgress = true,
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
    <section
      className={\`scroll-timeline \${className}\`}
      data-theme={theme}
      style={
        {
          fontFamily: 'var(--cg-font-body, system-ui, sans-serif)',
          '--st-accent': \`var(--cg-accent, \${accent})\`,
        } as CSSProperties
      }
    >
      <style>{styles}</style>
      <div className="scroll-timeline__inner relative mx-auto w-full">
        <header className="scroll-timeline__head">
          {eyebrow && (
            <span
              style={{ fontFamily: 'var(--cg-font-body, system-ui, sans-serif)' }}
              className="scroll-timeline__eyebrow"
            >
              {eyebrow}
            </span>
          )}
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, system-ui, sans-serif))' }}
            className="scroll-timeline__title"
          >
            {title}
          </h2>
          {text && <p className="scroll-timeline__text">{text}</p>}
          {showProgress && (
            <div className="scroll-timeline__count">
              {String(lit).padStart(2, '0')} <small>/ {String(entries.length).padStart(2, '0')}</small>
            </div>
          )}
        </header>
        <ol ref={listRef} className="scroll-timeline__list">
          <li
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
              <span className="scroll-timeline__dot" data-st-dot aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="scroll-timeline__card">
                {showDates && (
                  <time
                    style={{ fontFamily: 'var(--cg-font-body, system-ui, sans-serif)' }}
                    className="scroll-timeline__date"
                  >
                    {e.date}
                  </time>
                )}
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, system-ui, sans-serif))' }}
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
    </section>
  );
}
`;export{e as default};