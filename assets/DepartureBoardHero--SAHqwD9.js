var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties } from 'react';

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
[data-mech='departure-board-hero'][data-held] [data-m~='lamp'] {
  animation-play-state: paused;
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='departure-board-hero'] {
  --m-a: var(--dh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='departure-board-hero'][data-theme='light'] {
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
/* Rail: evenly spaced notches. */
[data-mech] [data-m~='rail'] {
  background: repeating-linear-gradient(90deg, var(--m-rim) 0 2px, transparent 2px 10px);
}
[data-mech] [data-m~='rail-y'] {
  background: repeating-linear-gradient(var(--m-rim) 0 2px, transparent 2px 10px);
}
[data-mech='departure-board-hero'] [data-m~='rail'] {
  height: 8px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-&/';

const HALF = 'absolute inset-x-0 h-1/2 overflow-hidden bg-[var(--dh-tile)] text-[color:var(--dh-tile-text)] [backface-visibility:hidden]';
const TOP = \`\${HALF} top-0 origin-bottom rounded-t-[0.07em]\`;
const BOTTOM = \`\${HALF} bottom-0 origin-top rounded-b-[0.07em]\`;
const GLYPH = 'absolute inset-x-0 h-[1.22em] whitespace-pre text-center leading-[1.22em]';

/** One split-flap tile. It steps through the alphabet until it shows its target. */
function Flap({ target, stepMs }: { target: string; stepMs: number }) {
  const [cur, setCur] = useState(' ');
  const [prev, setPrev] = useState(' ');
  const [n, setN] = useState(0);

  useEffect(() => {
    if (cur === target) return undefined;
    const id = setTimeout(() => {
      const i = CHARSET.indexOf(cur);
      const jump = i < 0 || CHARSET.indexOf(target) < 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setPrev(cur);
      setCur(jump ? target : CHARSET[(i + 1) % CHARSET.length]!);
      setN((x) => x + 1);
    }, stepMs);
    return () => clearTimeout(id);
  }, [cur, target, stepMs]);

  return (
    <span data-m="node" data-dh-tile className="relative inline-block h-[1.22em] w-[0.82em] [perspective:3em]">
      <span className={TOP}>
        <span className={GLYPH}>{cur}</span>
      </span>
      <span className={BOTTOM}>
        <span className={\`\${GLYPH} -top-[0.61em]\`}>{prev}</span>
      </span>
      {n > 0 && (
        <>
          <span key={\`t\${n}\`} data-dh-leaf="top" className={\`\${TOP} z-[2]\`}>
            <span className={GLYPH}>{prev}</span>
          </span>
          <span key={\`b\${n}\`} data-dh-leaf="bottom" className={\`\${BOTTOM} z-[2]\`}>
            <span className={\`\${GLYPH} -top-[0.61em]\`}>{cur}</span>
          </span>
        </>
      )}
    </span>
  );
}

const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

const STYLES = \`[data-departure-hero]{--dh-bg:var(--cg-bg, #0b0b0c);--dh-fg:var(--cg-fg, #f4f4f5);--dh-muted:var(--cg-muted, #a3a3ab);--dh-line:var(--cg-border, #2f2f35);--dh-tile:var(--cg-card, #232328);--dh-tile-text:var(--cg-paper, #f4f4f5)}
[data-departure-hero][data-theme=light]{--dh-bg:var(--cg-bg, #f0f0ef);--dh-fg:var(--cg-fg, #101011);--dh-muted:var(--cg-muted, #57575c);--dh-line:var(--cg-border, #d2d2d1);--dh-tile:var(--cg-card, #232328);--dh-tile-text:#f0f0ef}
[data-dh-board]{font-size:min(10.5rem,calc((min(100cqi,var(--cg-section-max,1240px)) - 2 * var(--cg-section-x,clamp(20px,5cqi,56px))) / (var(--dh-size) * 0.9)))}
[data-dh-tile]::after{content:'';position:absolute;left:0;right:0;top:50%;z-index:3;height:2px;margin-top:-1px;background:var(--dh-bg)}
[data-dh-leaf=top]{animation:departure-hero-fall calc(var(--dh-step) / 2) ease-in both}
[data-dh-leaf=bottom]{transform:rotateX(90deg);animation:departure-hero-land calc(var(--dh-step) / 2) ease-out calc(var(--dh-step) / 2) both}
[data-dh-dot]{animation:departure-hero-pulse 2.4s ease-in-out infinite}
@container (min-width:760px){[data-dh-foot]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}
@keyframes departure-hero-fall{from{transform:rotateX(0deg)}to{transform:rotateX(-90deg)}}
@keyframes departure-hero-land{from{transform:rotateX(90deg)}to{transform:rotateX(0deg)}}
@keyframes departure-hero-pulse{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-dh-leaf]{display:none}[data-dh-dot]{animation:none}}
[data-departure-hero][data-theme='light'] {--dh-tile-text: var(--dh-accent); }
[data-departure-hero] a {border-radius: 10px;}\`;

/**
 * DepartureBoardHero — a full hero section built around an airport
 * departure board. A huge split-flap headline flips through your words,
 * with a live clock above it and your text and buttons below. Sizes itself
 * to its own width, so it works from phones up. Dark or light theme, flat
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface DepartureBoardHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** The line above the board. */
  lead?: string;
  /** Words the board flips through. */
  words?: string[];
  /** Label at the top left. */
  board?: string;
  /** Status next to the live clock. */
  status?: string;
  text?: string;
  /** Main button text. Empty hides it. */
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button text. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Ms a word stays after it lands. */
  interval?: number;
  /** Ms per flip. */
  stepMs?: number;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Minimum height of the section. */
  height?: string;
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

export default function DepartureBoardHero({
  lead = 'Your team is cleared to',
  words = ['SHIP', 'LAUNCH', 'GROW', 'SCALE'],
  board = 'Departures',
  status = 'On time',
  text = 'Plan, build and release from one calm place. No more chasing updates across six different tools.',
  primaryLabel = 'Start for free',
  primaryHref = '#',
  secondaryLabel = 'See how it works',
  secondaryHref = '#',
  interval = 2600, // ms a word stays after it lands
  stepMs = 55, // ms per flip
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id: anchor,
  className = '',
  showPause = true,
}: DepartureBoardHeroProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [held, setHeld] = useState(false);
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState('');
  const list = words.length ? words.map((w) => String(w).toUpperCase()) : [''];
  const size = Math.max(...list.map((w) => w.length));
  const word = list[index % list.length]!;
  const shown = (active ? word : '').padEnd(size, ' ').slice(0, size);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e!.isIntersecting && setActive(true), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    const tick = () => setTime(clock());
    const first = setTimeout(tick);
    const id = setInterval(tick, 10000);
    return () => {
      io.disconnect();
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (reduced || held || !active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [reduced, held, active, index, list.length, stepMs, interval]);

  return (
    <section id={anchor} data-mech="departure-board-hero" data-held={held || undefined}
      ref={ref}
      data-departure-hero="" className={\`relative flex min-h-[var(--dh-h,100svh)] items-center overflow-hidden bg-[var(--dh-bg)] text-[color:var(--dh-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dh-accent': \`var(--cg-accent, \${accent})\`, '--dh-h': height, '--dh-step': \`\${stepMs}ms\`, '--dh-size': size } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto w-full max-w-[var(--cg-section-max,1240px)] px-[var(--cg-section-x,clamp(20px,5cqi,56px))] py-[clamp(56px,8cqi,112px)]">
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex items-center gap-3.5 text-[13px] text-[color:var(--dh-muted)]">
          <span>{board}</span>
          <i data-m="rail" className="h-px flex-1 bg-[var(--dh-line)]" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <i data-m="lamp" data-dh-dot className="h-[7px] w-[7px] rounded-full bg-[var(--dh-accent)]" aria-hidden="true" />
            {status}
          </span>
          <span className="min-w-[5ch] text-right text-[color:var(--dh-fg)]">{time || '--:--'}</span>
          {showPause && list.length > 1 && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />}
        </div>

        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mb-0 mt-[clamp(36px,6cqi,72px)] font-semibold">
          <span className="block text-[clamp(1.375rem,3.6cqi,2.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[color:var(--dh-muted)]">{lead}</span>
          <span className="sr-only" aria-live="polite">
            {word.toLowerCase()}
          </span>
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-dh-board className="mt-[0.22em] inline-flex gap-[0.08em] [font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] leading-none" aria-hidden="true">
            {Array.from(shown).map((c, i) => (
              <Flap key={i} target={c} stepMs={stepMs} />
            ))}
          </span>
        </h1>

        <div data-dh-foot className="mt-[clamp(36px,6cqi,64px)] grid gap-7 border-t border-[color:var(--dh-line)] pt-7">
          {text && <p className="m-0 max-w-[32em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--dh-muted)]">{text}</p>}
          <div className="flex flex-wrap gap-3">
            {primaryLabel && (
              <a data-m="main" className="group inline-flex h-[50px] items-center gap-2.5 rounded-[10px] px-6 text-[15px] font-medium no-underline transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--dh-fg))] bg-[var(--dh-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--dh-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--dh-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--dh-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--dh-accent),#000_48%)] active:[translate:0_3px]" href={primaryHref}>
                {primaryLabel}
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className="inline-flex h-[50px] items-center rounded-[10px] border border-[color:var(--dh-line)] px-6 text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--dh-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--dh-fg))]" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    <style>{mech}</style></section>
  );
}

const motionQuery = '(prefers-reduced-motion: reduce)';
const readMotion = () => window.matchMedia(motionQuery).matches;
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}
`;export{e as default};