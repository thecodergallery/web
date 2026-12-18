var e=`import { useSyncExternalStore, useEffect, useRef, useState, type CSSProperties } from 'react';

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
    <span data-dh-tile className="relative inline-block h-[1.22em] w-[0.82em] [perspective:3em]">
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

const STYLES = \`[data-departure-hero]{--dh-bg:var(--cg-bg, #121210);--dh-fg:var(--cg-fg, #ece8df);--dh-muted:var(--cg-muted, rgba(236,232,223,.62));--dh-line:var(--cg-border, rgba(236,232,223,.14));--dh-tile:var(--cg-card, #262622);--dh-tile-text:var(--cg-paper, #ece8df)}
[data-departure-hero][data-theme=light]{--dh-bg:var(--cg-bg, #ffbe37);--dh-fg:var(--cg-fg, #191716);--dh-muted:var(--cg-muted, rgba(18,18,16,.62));--dh-line:var(--cg-border, rgba(18,18,16,.14));--dh-tile:var(--cg-card, #1b1b18);--dh-tile-text:#f4f1ea}
[data-dh-board]{font-size:min(10.5rem,calc((100cqi - clamp(40px,12cqi,144px)) / (var(--dh-size) * 0.9)))}
[data-dh-tile]::after{content:'';position:absolute;left:0;right:0;top:50%;z-index:3;height:2px;margin-top:-1px;background:var(--dh-bg)}
[data-dh-leaf=top]{animation:departure-hero-fall calc(var(--dh-step) / 2) ease-in both}
[data-dh-leaf=bottom]{transform:rotateX(90deg);animation:departure-hero-land calc(var(--dh-step) / 2) ease-out calc(var(--dh-step) / 2) both}
[data-dh-dot]{animation:departure-hero-pulse 2.4s ease-in-out infinite}
@container (min-width:760px){[data-dh-foot]{grid-template-columns:minmax(0,1fr) auto;align-items:end}}
@keyframes departure-hero-fall{from{transform:rotateX(0deg)}to{transform:rotateX(-90deg)}}
@keyframes departure-hero-land{from{transform:rotateX(90deg)}to{transform:rotateX(0deg)}}
@keyframes departure-hero-pulse{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-dh-leaf]{display:none}[data-dh-dot]{animation:none}}
[data-departure-hero][data-theme='light'] {--dh-tile-text: var(--dh-accent); border-block: 12px solid; border-image: var(--cg-decoration, repeating-linear-gradient(125deg,#161718 0 14px,transparent 14px 28px)) 12;}
[data-departure-hero] a {border-radius: 3px; font-family: ui-monospace,monospace;}\`;

/**
 * DepartureBoardHero — a full hero section built around an airport
 * departure board. A huge split-flap headline flips through your words,
 * with a live clock above it and your text and buttons below. Sizes itself
 * to its own width, so it works from phones up. Dark or light theme, flat
 * colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface DepartureBoardHeroProps {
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
  className?: string;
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
  theme = 'light', // 'dark' | 'light'
  decoration = 'default',
  accent = '#FFD553',
  height = '100svh', // min height of the section
  className = '',
}: DepartureBoardHeroProps) {
  const reduced = useSyncExternalStore(watchMotion, readMotion, () => true);
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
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
    if (reduced || !active || list.length < 2) return undefined;
    // the longest a tile can take to land, plus the hold
    const id = setTimeout(() => setIndex((i) => (i + 1) % list.length), CHARSET.length * stepMs + interval);
    return () => clearTimeout(id);
  }, [reduced, active, index, list.length, stepMs, interval]);

  return (
    <section
      ref={ref}
      data-departure-hero="" className={\`relative flex min-h-[var(--dh-h,100svh)] items-center overflow-hidden bg-[var(--dh-bg)] text-[color:var(--dh-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dh-accent': \`var(--cg-accent, \${accent})\`, '--dh-h': height, '--dh-step': \`\${stepMs}ms\`, '--dh-size': size } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto w-full max-w-[1240px] px-[clamp(20px,6cqi,72px)] py-[clamp(56px,8cqi,112px)]">
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex items-center gap-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--dh-muted)]">
          <span>{board}</span>
          <i className="h-px flex-1 bg-[var(--dh-line)]" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <i data-dh-dot className="h-[7px] w-[7px] rounded-full bg-[var(--dh-accent)]" aria-hidden="true" />
            {status}
          </span>
          <span className="min-w-[5ch] text-right text-[color:var(--dh-fg)]">{time || '--:--'}</span>
        </div>

        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-[clamp(36px,6cqi,72px)] font-semibold">
          <span className="block text-[clamp(1.375rem,3.6cqi,2.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[color:var(--dh-muted)]">{lead}</span>
          <span className="sr-only" aria-live="polite">
            {word.toLowerCase()}
          </span>
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-dh-board className="mt-[0.22em] inline-flex gap-[0.08em] font-mono leading-none" aria-hidden="true">
            {Array.from(shown).map((c, i) => (
              <Flap key={i} target={c} stepMs={stepMs} />
            ))}
          </span>
        </h1>

        <div data-dh-foot className="mt-[clamp(36px,6cqi,64px)] grid gap-7 border-t border-[color:var(--dh-line)] pt-7">
          {text && <p className="m-0 max-w-[32em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--dh-muted)]">{text}</p>}
          <div className="flex flex-wrap gap-3">
            {primaryLabel && (
              <a className="group inline-flex h-[50px] items-center gap-2.5 rounded-full bg-[var(--dh-accent)] px-6 text-[15px] font-medium text-[var(--cg-ink,#121210)] no-underline transition-colors focus-visible:transition-none duration-200 hover:bg-[var(--dh-fg)] hover:text-[color:var(--dh-bg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--dh-fg))]" href={primaryHref}>
                {primaryLabel}
                <span className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            {secondaryLabel && (
              <a className="inline-flex h-[50px] items-center rounded-full border border-[color:var(--dh-line)] px-6 text-[15px] font-medium text-[color:inherit] no-underline transition-colors focus-visible:transition-none duration-200 hover:border-[color:var(--dh-fg)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--dh-fg))]" href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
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