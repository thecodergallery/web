var e=`import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='product-reveal-hero'] {
  --m-a: var(--rh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='product-reveal-hero'][data-theme='light'] {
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
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const BARS = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 83, 96];

/** A flat stand-in for your product screenshot. Pass children to use your own. */
function MockApp() {
  return (
    <div className="flex h-full text-sm">
      <aside data-rh-side className="hidden w-[220px] flex-col gap-1 border-r border-[color:var(--rh-line)] px-4 py-6">
        <i className="mb-[22px] ml-2.5 h-7 w-7 rounded-[10px] bg-[var(--rh-accent)]" />
        {['Overview', 'Projects', 'Customers', 'Reports', 'Settings'].map((x, i) => (
          <span data-m="row" key={x} data-rh-nav className="rounded-[10px] px-3 py-[9px] text-[color:var(--rh-muted)]" data-on={i === 0 || undefined}>
            {x}
          </span>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-[18px] p-[clamp(18px,3cqi,32px)]">
        <div className="flex items-center gap-3.5 text-lg">
          <strong>Overview</strong>
          <span className="ml-auto max-w-[280px] flex-1 rounded-[10px] bg-[var(--rh-panel)] px-3.5 py-[9px] text-[13px] text-[color:var(--rh-muted)]">Search</span>
          <i className="h-[34px] w-[34px] flex-none rounded-full bg-[#c9c9cc]" />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3.5">
          {[
            ['Revenue', '$48,210', '+12%'],
            ['Active users', '3,904', '+8%'],
            ['Churn', '1.2%', '−0.4%'],
          ].map(([k, v, d]) => (
            <div data-m="slab" key={k} className="flex flex-col gap-1.5 rounded-[16px] bg-[var(--rh-panel)] p-[18px] [&>span]:text-[13px] [&>span]:text-[color:var(--rh-muted)] [&>strong]:text-[28px] [&>strong]:font-semibold [&>strong]:tracking-[-0.03em] [&>em]:text-[13px] [&>em]:not-italic [&>em]:text-[color:var(--rh-muted)]">
              <span>{k}</span>
              <strong>{v}</strong>
              <em>{d} this month</em>
            </div>
          ))}
        </div>
        <div data-rh-chart className="flex min-h-[120px] flex-1 items-end gap-[2%] rounded-[16px] bg-[var(--rh-panel)] p-[22px] [&>i]:flex-1 [&>i]:rounded-[6px_6px_2px_2px] [&>i]:bg-[var(--rh-line)]">
          {BARS.map((b, i) => (
            <i key={i} style={{ height: \`\${b}%\` }} data-on={i === BARS.length - 1 || undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}

const STYLES = \`[data-reveal-hero]{--rh-bg:var(--cg-bg, #0b0b0c);--rh-fg:var(--cg-fg, #f4f4f5);--rh-muted:var(--cg-muted, #a3a3ab);--rh-line:var(--cg-border, #2f2f35);--rh-surface:#1b1b1f;--rh-panel:var(--cg-card, #232328)}
[data-reveal-hero][data-theme=light]{--rh-bg:var(--cg-bg, #f0f0ef);--rh-fg:var(--cg-fg, #101011);--rh-muted:var(--cg-muted, #57575c);--rh-line:var(--cg-border, #d2d2d1);--rh-surface:#fff;--rh-panel:var(--cg-card, #ffffff)}
[data-rh-stage]{--rh-x:7%;--rh-y:62%;--rh-s:.86;--rh-r:20px;--rh-fade:1;--rh-lift:0px}
[data-rh-frame]{transform:translate(var(--rh-x),var(--rh-y)) scale(var(--rh-s))}
[data-rh-frame]>img,[data-rh-frame]>video{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
@media (max-aspect-ratio: 1/1) {
  [data-rh-frame] > img,
  [data-rh-frame] > video {
    object-fit: contain;
    object-position: 50% 30%;
  }
}
@container (min-width:720px){[data-rh-side]{display:flex}}
[data-rh-nav][data-on]{background:var(--rh-panel);color:var(--rh-fg)}
[data-rh-chart]>i[data-on]{background:var(--rh-accent)}
[data-reveal-hero] {background-image: var(--cg-decoration, radial-gradient(ellipse 70% 410px at 50% 490px,var(--rh-accent),transparent));}\`;

/**
 * ProductRevealHero — a scroll scene for a product launch. The headline
 * sits above a small, framed screenshot of your product; as you scroll,
 * the headline steps back and the screenshot grows until it fills the
 * screen. Works with the page or any scrolling box. Dark or light theme,
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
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
    <section id={id} data-mech="product-reveal-hero" ref={outerRef} data-reveal-hero="" className={\`relative h-[300svh] bg-[var(--rh-bg)] text-[color:var(--rh-fg)] \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--rh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>
      <div data-m="scene" ref={stageRef} data-rh-stage className="sticky top-0 h-[100svh] overflow-hidden [container-type:inline-size]">
        <style>{STYLES}</style>
        <div ref={copyRef} className="relative mx-auto flex max-w-[900px] translate-y-[var(--rh-lift)] flex-col items-center px-[clamp(20px,6cqi,48px)] pt-[clamp(48px,8cqi,104px)] text-center opacity-[var(--rh-fade)]">
          {eyebrow && (
            <span data-m="tag" className="inline-flex items-center gap-2.5 rounded-[10px] border border-[color:var(--rh-line)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--rh-muted)]">
              <i data-m="lamp" className="h-2 w-2 rounded-full bg-[var(--rh-accent)]" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mb-0 mt-[22px] text-[clamp(2.25rem,6.6cqi,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] [text-wrap:balance]">{title}</h1>
          {text && <p className="mb-0 mt-[18px] max-w-[30em] text-[clamp(1rem,1.6cqi,1.125rem)] leading-[1.55] text-[color:var(--rh-muted)] [text-wrap:balance]">{text}</p>}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {primaryLabel && (
              <a data-m="main" className="group inline-flex h-12 items-center gap-2.5 rounded-[10px] px-[22px] text-[15px] font-medium no-underline transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--rh-fg))] bg-[var(--rh-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--rh-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--rh-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--rh-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--rh-accent),#000_48%)] active:[translate:0_3px]" href={primaryHref}>
                {primaryLabel}
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="inline-flex h-12 items-center rounded-[10px] border border-[color:var(--rh-line)] px-[22px] text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--rh-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--rh-fg))]" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
        <div data-m="pane" data-rh-frame className="absolute left-0 top-0 h-full w-full origin-top-left overflow-hidden rounded-[var(--rh-r)] border border-[color:var(--rh-line)] bg-[var(--rh-surface)] [container-type:inline-size] [will-change:transform]">{children ?? <MockApp />}</div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};