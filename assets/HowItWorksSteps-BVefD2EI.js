var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='how-it-works-steps'] {
  --m-a: var(--hw-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='how-it-works-steps'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
[data-mech='how-it-works-steps'] [data-on] [data-m~='key'] {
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

const STYLES = \`[data-how-it-works]{--hw-bg:var(--cg-bg, #0b0b0c);--hw-fg:var(--cg-fg, #f4f4f5);--hw-muted:var(--cg-muted, #a3a3ab);--hw-line:var(--cg-border, #2f2f35);--hw-card:var(--cg-card, #232328)}
[data-how-it-works][data-theme='light']{--hw-bg:var(--cg-bg, #f0f0ef);--hw-fg:var(--cg-fg, #101011);--hw-muted:var(--cg-muted, #57575c);--hw-line:var(--cg-border, #d2d2d1);--hw-card:var(--cg-card, #ffffff)}
[data-hw-list]{--hw-p:0}
[data-hw-step][data-on] [data-hw-node]{border-color:var(--hw-accent);background:var(--hw-accent);color: var(--cg-on-accent, oklch(from var(--hw-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));transform:scale(1.06)}
[data-hw-step][data-on] [data-hw-num]{opacity:0;transform:scale(0.6)}
[data-hw-step][data-on] [data-hw-check]{stroke-dashoffset:0}
[data-hw-step][data-on] [data-hw-card]{opacity:1;transform:none}
[data-hw-step]:hover [data-hw-card]{border-color:var(--hw-accent)}
[data-hw-button]:hover{transform:translateY(-2px)}
[data-hw-button]:focus-visible{outline:2px solid var(--hw-fg);outline-offset:3px}
@container (min-width:760px){[data-hw-list]{grid-template-columns:repeat(var(--hw-n),minmax(0,1fr));gap:20px}[data-hw-track]{top:23px;bottom:auto;left:24px;right:calc(100% / var(--hw-n) - 24px);width:auto;height:2px}[data-hw-fill]{transform:scaleX(var(--hw-p));transform-origin:left}[data-hw-step]{grid-template-columns:minmax(0,1fr);gap:24px}[data-hw-card]{height:100%;transition-delay:calc(var(--hw-i) * 60ms)}}
@media (prefers-reduced-motion:reduce){[data-hw-node],[data-hw-card],[data-hw-num],[data-hw-check]{transition:none}}\`;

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
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
    <section id={id} data-mech="how-it-works-steps"
      data-how-it-works=""
      className={\`[container-type:inline-size] bg-[var(--hw-bg)] text-[color:var(--hw-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--hw-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header className="flex flex-col items-start gap-[16px] max-w-[720px] mb-[clamp(40px,6cqi,72px)]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--hw-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[32em] m-0 text-[color:var(--hw-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>

        <ol ref={listRef} data-hw-list="" className="relative grid gap-[28px] m-0 p-0 list-none" style={{ '--hw-n': steps.length } as CSSProperties}>
          <li
            data-hw-track=""
            className="absolute top-[24px] bottom-[24px] left-[23px] w-[2px] rounded-[2px] bg-[var(--hw-line)] overflow-hidden"
            aria-hidden="true"
          >
            <span data-hw-fill="" className="absolute inset-0 bg-[var(--hw-accent)] [transform:scaleY(var(--hw-p))] [transform-origin:top]" />
          </li>
          {steps.map((s, i) => (
            <li
              key={i}
              data-hw-step=""
              className="relative grid grid-cols-[48px_minmax(0,1fr)] gap-[20px] items-start"
              data-on={i < lit || undefined}
              style={{ '--hw-i': i } as CSSProperties}
            >
              <div data-m="key node"
                data-hw-node=""
                className="relative z-[1] grid place-items-center w-[48px] h-[48px] [border:1px_solid_var(--hw-line)] rounded-full bg-[var(--hw-bg)] text-[color:var(--hw-muted)] [transition:background_0.4s,border-color_0.4s,color_0.4s,transform_0.4s_cubic-bezier(0.3,1.5,0.5,1)]"
              >
                <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-hw-num="" className="[font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:13px] font-semibold [transition:opacity_0.3s,transform_0.3s]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <svg
                  data-hw-check=""
                  className="absolute w-[22px] h-[22px] fill-none stroke-current [stroke-width:2.4] [stroke-linecap:round] [stroke-linejoin:round] [stroke-dasharray:20] [stroke-dashoffset:20] [transition:stroke-dashoffset_0.45s_0.15s]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M6 12.5l4 4 8-9" />
                </svg>
              </div>
              <div data-m="slab"
                data-hw-card=""
                className="flex flex-col gap-[10px] p-[22px] [border:1px_solid_var(--hw-line)] rounded-[16px] bg-[var(--hw-card)] opacity-[0.85] [transform:translateY(10px)] [transition:opacity_0.5s,transform_0.5s_cubic-bezier(0.2,0.8,0.2,1),border-color_0.5s]"
              >
                <div className="flex items-center justify-between gap-[12px] min-h-[28px]">
                  {s.icon && ICONS[s.icon] && (
                    <svg
                      className="w-[26px] h-[26px] fill-none [stroke:var(--hw-accent)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d={ICONS[s.icon]} />
                    </svg>
                  )}
                  {s.detail && (
                    <span data-m="tag" style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="p-[5px_10px] [border:1px_solid_var(--hw-line)] rounded-[10px] text-[color:var(--hw-muted)] [font-size:13px] whitespace-nowrap">
                      {s.detail}
                    </span>
                  )}
                </div>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-[4px_0_0] [font-size:20px] font-semibold leading-[1.2] tracking-[-0.02em]">{s.title}</h3>
                {s.text && <p className="m-0 text-[color:var(--hw-muted)] [font-size:15px] leading-[1.55]">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>

        {buttonLabel && (
          <div className="flex justify-center mt-[clamp(36px,5cqi,56px)]">
            <a data-m="main"
              data-hw-button=""
              className="inline-flex items-center gap-[10px] p-[14px_24px] rounded-[10px] [font-size:15px] font-semibold no-underline [transition:transform_0.2s] bg-[var(--hw-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--hw-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--hw-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--hw-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--hw-accent),#000_48%)] active:[translate:0_3px]"
              href={buttonHref}
            >
              {buttonLabel}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        )}
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};