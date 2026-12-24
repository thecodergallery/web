var e=`import { useState, useRef, type CSSProperties, type FormEvent, type PointerEvent } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
[data-mech='not-found-page'][data-held] * {
  animation-play-state: paused !important;
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='not-found-page'] {
  --m-a: var(--nf-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='not-found-page'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Seam: the split across a flap tile. */
[data-mech] [data-m~='seam'] {
  position: relative;
}
[data-mech] [data-m~='seam']::after {
  content: '';
  position: absolute;
  z-index: 1;
  inset: calc(50% - 1px) 0 auto;
  height: 2px;
  background: var(--m-ground);
  opacity: 0.55;
  pointer-events: none;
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
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-not-found-page]{--nf-bg:var(--cg-bg, #0b0b0c);--nf-fg:var(--cg-fg, #f4f4f5);--nf-muted:var(--cg-muted, #a3a3ab);--nf-line:var(--cg-border, #2f2f35);--nf-soft:rgba(244, 244, 245,0.06);--nf-x:0;--nf-y:0}
[data-not-found-page][data-theme='light']{--nf-bg:var(--cg-bg, #f0f0ef);--nf-fg:var(--cg-fg, #101011);--nf-muted:var(--cg-muted, #57575c);--nf-line:var(--cg-border, #d2d2d1);--nf-soft:rgba(16,16,17,0.05)}
[data-nf-digit][data-last]{animation-delay:0.12s}
@keyframes not-found-page-rise{from{opacity:0;transform:translateY(0.3em)}}
@keyframes not-found-page-draw{to{stroke-dashoffset:0}}
@keyframes not-found-page-orbit{to{transform:rotate(360deg)}}
[data-nf-search]:focus-within{outline:2px solid var(--cg-focus,var(--nf-fg));outline-offset:2px;border-color:var(--cg-focus,var(--nf-fg))}
[data-nf-input]{font:inherit;font-size:16px}
[data-nf-input]:focus,[data-nf-input]:focus-visible{outline:none}
[data-nf-input]::placeholder{color:var(--nf-muted)}
[data-nf-go]{font:inherit;font-size:14px;font-weight:600}
[data-nf-go]:hover{background:var(--nf-line)}
[data-nf-go]:focus-visible{outline:2px solid var(--cg-focus,var(--nf-fg));outline-offset:2px}
[data-nf-primary],[data-nf-secondary]{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:10px;font-size:15px;font-weight:600;text-decoration:none;transition:transform 0.2s,background 0.2s}
[data-nf-primary] span{transition:transform 0.25s}
[data-nf-primary]:hover span{transform:translateX(-3px)}
[data-nf-secondary]:hover{background:var(--nf-soft)}
[data-nf-primary]:hover,[data-nf-secondary]:hover{transform:translateY(-2px)}
[data-nf-primary]:focus-visible,[data-nf-secondary]:focus-visible{outline:2px solid var(--nf-fg);outline-offset:3px}
[data-nf-link]:hover{text-decoration-color:var(--nf-accent)}
[data-nf-link]:focus-visible{outline:2px solid var(--cg-focus,var(--nf-fg));outline-offset:3px;border-radius:4px}
@media (prefers-reduced-motion:reduce){[data-nf-digit],[data-nf-zero]{transform:none;animation:none;transition:none}[data-nf-o]{animation:none;stroke-dashoffset:0}[data-nf-moon-path]{animation:none}}
[data-not-found-page][data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(ellipse at bottom,#763599,transparent 75%)),var(--cg-decoration, radial-gradient(#ffa1dd66 1px,transparent 1.5px)); background-size: auto,26px 26px;}
/* Key: a solid edge that presses down. */
[data-nf-primary],[data-nf-primary]:hover{border-color:transparent;background:var(--nf-accent);color:var(--cg-on-accent, oklch(from var(--nf-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));box-shadow:0 4px 0 color-mix(in oklab, var(--nf-accent), #000 48%);transform:none}
[data-nf-primary]:hover{background:color-mix(in oklab,var(--nf-accent),#fff 10%)}
[data-nf-primary]:active{box-shadow:0 1px 0 color-mix(in oklab, var(--nf-accent), #000 48%);translate:0 3px}\`;

export interface PageLink {
  label: string;
  href: string;
}

/**
 * NotFoundPage — an animated "page not found" screen. A giant 404 whose zero
 * is a drawn ring with a small moon going round it, leaning gently toward
 * the cursor, then a search box, a way home and a few popular pages. Sizes
 * itself to its own width. Dark or light theme. Zero
 * dependencies.
 */
export interface NotFoundPageProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** The big number. Use 404, 410 or any code whose middle digit is 0. */
  code?: string;
  title?: string;
  text?: string;
  /** Shows a search box. */
  search?: boolean;
  searchPlaceholder?: string;
  /** Where the search box sends people, as ?q=... */
  searchAction?: string;
  /** Gets the search words instead of going to searchAction. */
  onSearch?: (query: string) => void;
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Popular pages shown under the buttons. Empty hides them. */
  links?: PageLink[];
  linksLabel?: string;
  /** Minimum height of the section. */
  height?: string;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the ring, moon and button. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function NotFoundPage({
  code = '404',
  title = 'This page took a wrong turn.',
  text = 'It may have moved, or the link had a typo. Try a search, or head back home.',
  search = true,
  searchPlaceholder = 'Search the site',
  searchAction = '/search',
  onSearch,
  primaryLabel = 'Back to home',
  primaryHref = '/',
  secondaryLabel = 'Contact us',
  secondaryHref = '/contact',
  links = [
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'Help centre', href: '/help' },
    { label: 'Careers', href: '/careers' },
  ],
  linksLabel = 'Popular pages',
  height = '100svh',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: NotFoundPageProps) {
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const [a, , b] = code.split('');

  const lean = (e: PointerEvent<HTMLElement>) => {
    const el = rootRef.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--nf-x', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--nf-y', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const rest = () => {
    rootRef.current?.style.setProperty('--nf-x', '0');
    rootRef.current?.style.setProperty('--nf-y', '0');
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    if (!onSearch) return;
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q');
    onSearch(String(q ?? '').trim());
  };

  return (
    <section id={id} data-mech="not-found-page" data-held={held || undefined}
      ref={rootRef}
      data-not-found-page=""
      className={\`[container-type:inline-size] flex items-center bg-[var(--nf-bg)] text-[color:var(--nf-fg)] overflow-hidden \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--nf-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={rest}
    >
      <style>{STYLES}</style>
      <div className="flex flex-col items-center w-full max-w-[760px] mx-auto p-[clamp(56px,8cqi,96px)_clamp(20px,5cqi,56px)] text-center">
        <p
          className="flex items-center justify-center gap-[0.04em] m-[0_0_clamp(16px,3cqi,28px)] [font-size:clamp(7rem,30cqi,15rem)] font-bold leading-[0.8] tracking-[-0.06em]">
          <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{\`Error \${code}\`}</span>
          <span data-m="seam"
            data-nf-digit=""
            className="inline-block [transform:translate(calc(var(--nf-x)_*_-14px),calc(var(--nf-y)_*_-10px))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] [animation:not-found-page-rise_0.8s_cubic-bezier(0.2,0.8,0.2,1)_backwards]"
            aria-hidden="true"
          >
            {a}
          </span>
          <span
            data-nf-zero=""
            className="inline-block w-[0.7em] h-[0.82em] m-[0_0.02em] [transform:translate(calc(var(--nf-x)_*_18px),calc(var(--nf-y)_*_14px))_rotate(calc(var(--nf-x)_*_6deg))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 140" className="block w-full h-full [overflow:visible]">
              <ellipse className="fill-none [stroke:var(--nf-line)] [stroke-width:1.5] [stroke-dasharray:3_6]" cx="60" cy="70" rx="56" ry="66" />
              <ellipse
                data-nf-o=""
                className="fill-none [stroke:var(--nf-accent)] [stroke-width:16] [stroke-dasharray:260] [stroke-dashoffset:260] [animation:not-found-page-draw_1.1s_0.2s_cubic-bezier(0.6,0,0.2,1)_forwards]"
                cx="60"
                cy="70"
                rx="34"
                ry="46"
              />
              <g data-nf-moon-path="" className="[transform-origin:60px_70px] [animation:not-found-page-orbit_9s_linear_infinite]">
                <circle className="[fill:var(--nf-fg)]" cx="60" cy="4" r="7" />
              </g>
            </svg>
          </span>
          <span data-m="seam"
            data-nf-digit=""
            className="inline-block [transform:translate(calc(var(--nf-x)_*_-14px),calc(var(--nf-y)_*_-10px))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)] [animation:not-found-page-rise_0.8s_cubic-bezier(0.2,0.8,0.2,1)_backwards]"
            data-last=""
            aria-hidden="true"
          >
            {b}
          </span>
        </p>

        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="max-w-[14em] m-0 [font-size:clamp(1.8rem,5cqi,3rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{title}</h1>
        {text && <p className="max-w-[30em] m-[16px_0_0] text-[color:var(--nf-muted)] [font-size:clamp(1rem,1.6cqi,1.125rem)] leading-[1.55]">{text}</p>}

        {search && (
          <form data-m="pane"
            data-nf-search=""
            className="flex items-center gap-[6px] w-full max-w-[460px] mt-[28px] p-[6px_6px_6px_16px] [border:1px_solid_var(--nf-line)] rounded-[10px] [transition:border-color_0.2s]"
            role="search"
            action={searchAction}
            method="get"
            onSubmit={submit}
          >
            <svg
              className="flex-none w-[18px] h-[18px] fill-none [stroke:var(--nf-muted)] [stroke-width:2] [stroke-linecap:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 4 4" />
            </svg>
            <input data-m="well" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              data-nf-input=""
              className="flex-1 min-w-[0] p-[10px_6px] border-0 bg-transparent text-inherit [outline:2px_solid_transparent]"
              type="search"
              name="q"
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
            <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} data-nf-go="" className="flex-none p-[10px_18px] border-0 rounded-[10px] bg-[var(--nf-soft)] text-inherit cursor-pointer" type="submit">
              Search
            </button>
          </form>
        )}

        <div className="flex flex-wrap justify-center gap-[12px] mt-[20px]">
          {primaryLabel && (
            <a data-m="main" data-nf-primary="" href={primaryHref}>
              <span aria-hidden="true">←</span>
              {primaryLabel}
            </a>
          )}
          {secondaryLabel && (
            <a data-m="key" data-nf-secondary="" className="[border:1px_solid_var(--nf-line)] text-inherit" href={secondaryHref}>
              {secondaryLabel}
            </a>
          )}
        </div>

        {links.length > 0 && (
          <nav className="flex flex-col items-center gap-[12px] mt-[clamp(36px,6cqi,56px)]" aria-label={linksLabel}>
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--nf-muted)]">{linksLabel}</span>
            <ul className="flex flex-wrap justify-center gap-[4px_20px] m-0 p-0 list-none">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    data-nf-link=""
                    className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--nf-line)] [text-underline-offset:5px] [transition:text-decoration-color_0.2s]"
                    href={l.href}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 20, zIndex: 2 }} />}
    <style>{mech}</style></section>
  );
}
`;export{e as default};