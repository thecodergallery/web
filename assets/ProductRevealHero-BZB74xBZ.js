var e=`import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import './ProductRevealHero.css';

const BARS = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 83, 96];

/** A flat stand-in for your product screenshot. Pass children to use your own. */
function MockApp() {
  return (
    <div className="reveal-hero__app">
      <aside className="reveal-hero__side">
        <i className="reveal-hero__logo" />
        {['Overview', 'Projects', 'Customers', 'Reports', 'Settings'].map((x, i) => (
          <span data-m="row" key={x} className="reveal-hero__nav" data-on={i === 0 || undefined}>
            {x}
          </span>
        ))}
      </aside>
      <div className="reveal-hero__main">
        <div className="reveal-hero__top">
          <strong>Overview</strong>
          <span className="reveal-hero__search">Search</span>
          <i className="reveal-hero__avatar" />
        </div>
        <div className="reveal-hero__stats">
          {[
            ['Revenue', '$48,210', '+12%'],
            ['Active users', '3,904', '+8%'],
            ['Churn', '1.2%', '−0.4%'],
          ].map(([k, v, d]) => (
            <div data-m="slab" key={k} className="reveal-hero__stat">
              <span>{k}</span>
              <strong>{v}</strong>
              <em>{d} this month</em>
            </div>
          ))}
        </div>
        <div className="reveal-hero__chart">
          {BARS.map((b, i) => (
            <i key={i} style={{ height: \`\${b}%\` }} data-on={i === BARS.length - 1 || undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * ProductRevealHero — a scroll scene for a product launch. The headline
 * sits above a small, framed screenshot of your product; as you scroll,
 * the headline steps back and the screenshot grows until it fills the
 * screen. Works with the page or any scrolling box. Dark or light theme,
 * flat colours. Zero dependencies.
 */
export interface ProductRevealHeroProps {
  /** Your screenshot or product UI. An img fills the frame. A sample dashboard by default. */
  children?: ReactNode;
  /** Small pill above the headline. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Screens of scrolling the reveal takes. */
  length?: number;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function ProductRevealHero({
  children = null, // your screenshot or product UI; a sample dashboard by default
  eyebrow = 'New: Reports 2.0',
  title = 'Every number, finally in one place.',
  text = 'Connect your tools once and watch your business update itself, live.',
  primaryLabel = 'Try it free',
  primaryHref = '#',
  secondaryLabel = 'Book a demo',
  secondaryHref = '#',
  length = 2, // screens of scrolling the reveal takes
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  scrollContainer, // optional ref to a scrolling element
  id,
  className = '',
}: ProductRevealHeroProps) {
  const outerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const lenRef = useRef(length);
  const refresh = useRef<(() => void) | null>(null);
  useEffect(() => {
    lenRef.current = length;
  });

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const copy = copyRef.current;
    if (!outer || !stage || !copy) return undefined;
    const box = scrollContainer?.current ?? null;
    const target = box ?? window;
    let raf = 0;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    // The headline has faded once the product is open. If the keyboard comes back to its links, so does the headline.
    const back = () => {
      if (Number(stage.style.getPropertyValue('--rh-fade')) > 0.5) return;
      target.scrollBy({ top: outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0), behavior: 'instant' });
    };
    copy.addEventListener('focusin', back);
    still.addEventListener('change', () => queue());

    const update = () => {
      raf = 0;
      const vh = box ? box.clientHeight : window.innerHeight;
      const H = still.matches ? vh * 1.35 : Math.max(vh, vh * (1 + lenRef.current));
      if (Math.abs(outer.offsetHeight - H) > 1) outer.style.height = \`\${H}px\`;
      stage.style.height = \`\${still.matches ? H : vh}px\`;
      const W = stage.clientWidth;
      const top = outer.getBoundingClientRect().top - (box ? box.getBoundingClientRect().top : 0);
      const raw = still.matches ? 0 : Math.min(1, Math.max(0, -top / Math.max(1, H - vh)));
      const p = raw * raw * (3 - 2 * raw);
      // where the frame starts: just under the headline, inset from the sides
      const start = Math.min(copy.offsetTop + copy.offsetHeight + Math.min(56, vh * 0.06), vh * 0.8);
      const x0 = Math.max(16, (W - Math.min(W * 0.86, 1080)) / 2);
      const x = x0 * (1 - p);
      const s = (W - 2 * x) / Math.max(1, W);
      stage.style.setProperty('--rh-x', \`\${x}px\`);
      stage.style.setProperty('--rh-y', \`\${start * (1 - p)}px\`);
      stage.style.setProperty('--rh-s', s.toFixed(4));
      stage.style.setProperty('--rh-r', \`\${(18 * (1 - p)) / s}px\`);
      stage.style.setProperty('--rh-fade', Math.max(0, 1 - p * 1.8).toFixed(3));
      stage.style.setProperty('--rh-lift', \`\${-p * 64}px\`);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    refresh.current = queue;
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const ro = new ResizeObserver(queue);
    ro.observe(stage);
    ro.observe(copy);
    return () => {
      cancelAnimationFrame(raf);
      refresh.current = null;
      copy.removeEventListener('focusin', back);
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ro.disconnect();
    };
  }, [scrollContainer]);

  useEffect(() => {
    refresh.current?.();
  }, [length]);

  return (
    <section id={id} data-mech="product-reveal-hero" ref={outerRef} className={\`reveal-hero \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div data-m="scene" ref={stageRef} className="reveal-hero__stage">
        <div ref={copyRef} className="reveal-hero__copy">
          {eyebrow && (
            <span data-m="tag" className="reveal-hero__eyebrow">
              <i data-m="lamp" className="reveal-hero__dot" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="reveal-hero__title">{title}</h1>
          {text && <p className="reveal-hero__text">{text}</p>}
          <div className="reveal-hero__actions">
            {primaryLabel && (
              <a data-m="main" className="reveal-hero__btn reveal-hero__btn--primary" href={primaryHref}>
                {primaryLabel}
                <span className="reveal-hero__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="reveal-hero__btn reveal-hero__btn--ghost" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
        <div data-m="pane" className="reveal-hero__frame">{children ?? <MockApp />}</div>
      </div>
    </section>
  );
}
`;export{e as default};