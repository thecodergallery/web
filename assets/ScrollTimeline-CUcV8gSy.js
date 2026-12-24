var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './ScrollTimeline.css';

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
      <div className="scroll-timeline__inner">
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
    </section>
  );
}
`;export{e as default};