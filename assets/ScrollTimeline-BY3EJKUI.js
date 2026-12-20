var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

const STYLES = \`[data-scroll-timeline]{--st-bg:var(--cg-bg, #0a0a0a);--st-fg:var(--cg-fg, #f5f5f5);--st-muted:var(--cg-muted, #a3a3a3);--st-line:var(--cg-border, #262626);--st-card:var(--cg-card, #0a0a0a)}
[data-scroll-timeline][data-theme=light]{--st-bg:var(--cg-bg, #ffffff);--st-fg:var(--cg-fg, #0a0a0a);--st-muted:var(--cg-muted, #525252);--st-line:var(--cg-border, #e5e5e5);--st-card:var(--cg-card, #ffffff)}
[data-st-list]{--st-x:11px;--st-p:0}
[data-st-fill]{transform:scaleY(var(--st-p));transform-origin:top}
[data-st-entry]{box-sizing:border-box;padding-left:calc(var(--st-x) + 28px)}
[data-st-dot]{transition:background-color .35s,border-color .35s,transform .35s cubic-bezier(.3,.7,.4,1.5)}
[data-st-entry][data-on] [data-st-dot]{border-color:var(--st-accent);background:var(--st-accent);transform:scale(1.2)}
[data-st-card]{opacity:1;transform:translateY(10px);transition:opacity .5s,transform .6s cubic-bezier(.3,.7,.2,1),border-color .4s}
[data-st-entry][data-on] [data-st-card]{opacity:1;transform:none}
[data-st-entry]:last-child[data-on] [data-st-card]{border-color:var(--st-accent)}
[data-st-entry][data-on] [data-st-date]{color:var(--cg-accent-text,color-mix(in srgb,var(--st-fg) 68%,var(--st-accent)))}
@container (min-width:760px){[data-st-list]{--st-x:50%}[data-st-entry]{width:50%;padding:0 44px 0 0}[data-st-entry][data-side=right]{margin-left:50%;padding:0 0 0 44px}[data-st-dot]{left:100%}[data-st-entry][data-side=right] [data-st-dot]{left:0}[data-st-entry][data-side=left] [data-st-card]{text-align:right}}
@media (prefers-reduced-motion:reduce){[data-st-card],[data-st-dot]{transition:none}}\`;

export type TimelineEntry = { date: string; title: string; text?: string };

/**
 * ScrollTimeline — a roadmap, changelog or "how it works" section. A line
 * draws itself down the page as you scroll and lights up each step as it
 * reaches it. Steps sit on both sides of the line on wide screens and on
 * one side on phones (it sizes itself to its own width). Dark or light
 * theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
    { date: 'Jan 2026', title: 'The first sketch', text: 'Three of us, one spare room and a whiteboard full of arrows.' },
    { date: 'Apr 2026', title: 'Private beta', text: 'Forty teams tried it. They broke everything, and we fixed it.' },
    { date: 'Jul 2026', title: 'Public launch', text: 'Opened the doors. Ten thousand people signed up in the first week.' },
    { date: 'Oct 2026', title: 'Teams and roles', text: 'Shared workspaces, permissions and an audit log for bigger companies.' },
    { date: 'Next', title: 'Offline mode', text: 'Work on a plane, sync when you land. Coming early next year.' },
  ],
  scrollContainer,
  theme = 'dark', // 'dark' | 'light'
  accent = '#2563EB',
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
      const box = !(scroller instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : scroller.getBoundingClientRect();
      const r = list.getBoundingClientRect();
      // The trigger is a percentage of the scroll viewport.
      const tip = box.top + box.height * trigger / 100 - r.top;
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
      data-scroll-timeline=""
      className={\`bg-[var(--st-bg)] text-[color:var(--st-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--st-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto max-w-[1080px] px-[clamp(20px,5cqi,56px)] py-[clamp(64px,9cqi,120px)]">
        <header className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="inline-flex items-center gap-2.5 [font-size:14px] font-medium text-[color:var(--st-muted)] before:content-[''] before:flex-none before:size-2 before:rounded-[2px] before:bg-[var(--st-accent)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-[18px] text-[clamp(2rem,5cqi,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">{title}</h2>
          {text && <p className="mt-4 text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--st-muted)]">{text}</p>}
        </header>
        <ol ref={listRef} data-st-list className="relative m-0 mt-[clamp(48px,7cqi,88px)] grid list-none gap-[clamp(28px,4cqi,44px)] p-0">
          <li style={{visibility:showProgress?"visible":"hidden"}} className="absolute bottom-0 left-[var(--st-x)] top-0 -ml-px w-0.5 rounded-sm bg-[var(--st-line)]" aria-hidden="true">
            <i data-st-fill className="absolute inset-0 rounded-sm bg-[var(--st-accent)]" />
          </li>
          {entries.map((e, i) => (
            <li key={i} data-st-entry className="relative" data-on={i < lit || undefined} data-side={i % 2 ? 'right' : 'left'}>
              <span
                data-st-dot
                className="absolute left-[var(--st-x)] top-[26px] -ml-[7px] -mt-[7px] h-3.5 w-3.5 rounded-full border-2 border-[color:var(--st-line)] bg-[var(--st-bg)]"
                aria-hidden="true"
              />
              <div data-st-card className="rounded-[10px] border border-[color:var(--st-line)] bg-[var(--st-card)] px-6 pb-[22px] pt-5">
                {showDates && (<time style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-st-date className="font-mono text-xs uppercase tracking-[0.08em] text-[color:var(--st-muted)]">
                  {e.date}
                </time>)}
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-2 text-xl font-semibold tracking-[-0.015em]">{e.title}</h3>
                {showDetails && e.text && <p className="mt-2 text-[15px] leading-[1.55] text-[color:var(--st-muted)]">{e.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
`;export{e as default};