var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './ScrollTimeline.css';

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
      <div className="scroll-timeline__inner">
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