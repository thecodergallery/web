var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import './HowItWorksSteps.css';

export interface Step {
  title: string;
  text?: string;
  /** Small label on the step, such as Day 1 or 15 min. */
  detail?: string;
  /** One of: chat, pen, code, rocket, check, calendar, search, heart. */
  icon?: string;
}

/**
 * HowItWorksSteps — a "how it works" section. Numbered steps sit in a row,
 * joined by a line that draws itself as you scroll, and each step lights up
 * as the line reaches it. On phones the steps stack and the line runs down
 * the side (it sizes itself to its own width). Dark or light theme, flat
 * colours. Zero dependencies.
 */
export interface HowItWorksStepsProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The steps, in order: { title, text?, detail?, icon? }. */
  steps?: Step[];
  /** Button under the steps. Empty hides it. */
  buttonLabel?: string;
  buttonHref?: string;
  /** Optional scrolling element; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the line, numbers and button. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const ICONS: Record<string, string> = {
  chat: 'M4 5h16v11H9l-5 4z M8 10h8 M8 13h5',
  pen: 'M4 20l4-1 11-11-3-3L5 16z M14 7l3 3',
  code: 'M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 5l-3 14',
  rocket: 'M12 3c4 2 6 6 5 11l-2 3H9l-2-3C6 9 8 5 12 3z M12 9.5v.01 M9 17l-3 4 M15 17l3 4',
  check: 'M5 12.5l4.5 4.5L19 7',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M16 16l4 4',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
};

export default function HowItWorksSteps({
  eyebrow = 'How it works',
  title = 'From first call to launch in four steps.',
  text = 'No long contracts and no surprises. You always know what happens next and when.',
  steps = [
    { title: 'Tell us your goals', text: 'A 20 minute call about your business, your customers and what is not working today.', detail: 'Day 1', icon: 'chat' },
    { title: 'See the plan', text: 'A clear page plan and fixed price, so you can say yes with no guesswork.', detail: 'Day 3', icon: 'pen' },
    { title: 'We build it', text: 'Weekly previews you can click through. Ask for changes as we go.', detail: 'Weeks 1 to 3', icon: 'code' },
    { title: 'Go live', text: 'We launch, check every page on every screen and show you how to edit it.', detail: 'Week 4', icon: 'rocket' },
  ],
  buttonLabel = 'Book your first call',
  buttonHref = '#',
  scrollContainer,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
}: HowItWorksStepsProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState(0); // steps the line has reached

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const scroller: HTMLElement | Window = scrollContainer?.current || window;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = !(scroller instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : scroller.getBoundingClientRect();
      const r = list.getBoundingClientRect();
      // the line starts when the list's top passes 85% of the view and is full when it reaches 35%
      const start = box.top + box.height * 0.85;
      const end = box.top + box.height * 0.35;
      const p = still ? 1 : Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      list.style.setProperty('--hw-p', p.toFixed(4));
      const n = steps.length;
      // node i sits at i / (n - 1) along the line
      setLit(p < 0.02 ? 0 : n < 2 ? n : Math.min(n, Math.floor(p * (n - 1) + 1.0001)));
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
  }, [scrollContainer, steps.length]);

  return (
    <section id={id} data-mech="how-it-works-steps" className={\`how-it-works \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--hw-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div className="how-it-works__inner">
        <header className="how-it-works__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="how-it-works__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="how-it-works__title">{title}</h2>
          {text && <p className="how-it-works__text">{text}</p>}
        </header>

        <ol ref={listRef} className="how-it-works__list" style={{ '--hw-n': steps.length } as CSSProperties}>
          <li className="how-it-works__track" aria-hidden="true">
            <span className="how-it-works__fill" />
          </li>
          {steps.map((s, i) => (
            <li key={i} className="how-it-works__step" data-on={i < lit || undefined} style={{ '--hw-i': i } as CSSProperties}>
              <div data-m="key node" className="how-it-works__node">
                <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="how-it-works__num">{String(i + 1).padStart(2, '0')}</span>
                <svg className="how-it-works__check" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 12.5l4 4 8-9" />
                </svg>
              </div>
              <div data-m="slab" className="how-it-works__card">
                <div className="how-it-works__card-top">
                  {s.icon && ICONS[s.icon] && (
                    <svg className="how-it-works__icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={ICONS[s.icon]} />
                    </svg>
                  )}
                  {s.detail && <span data-m="tag" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="how-it-works__detail">{s.detail}</span>}
                </div>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="how-it-works__step-title">{s.title}</h3>
                {s.text && <p className="how-it-works__step-text">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>

        {buttonLabel && (
          <div className="how-it-works__foot">
            <a data-m="main" className="how-it-works__button" href={buttonHref}>
              {buttonLabel}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
`;export{e as default};