var e=`import { useState, type CSSProperties, type ReactNode } from 'react';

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
[data-mech='orbit-hero'][data-held] * {
  animation-play-state: paused !important;
}
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='orbit-hero'] {
  --m-a: var(--oh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='orbit-hero'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

// 24px line icons, drawn with the current text colour
const ICONS: Record<string, ReactNode> = {
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  chat: <path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" />,
  calendar: <path d="M4 6h16v14H4zM4 10h16M9 3v5M15 3v5" />,
  card: <path d="M3 6h18v12H3zM3 10h18M7 15h4" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,
  database: <path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />,
  rocket: <path d="M12 3c3 2 5 5.5 5 9l-2 4H9l-2-4c0-3.5 2-7 5-9zM12 9.5v.01M9 16l-2 4M15 16l2 4" />,
  lock: <path d="M6 10h12v10H6zM8.5 10V7a3.5 3.5 0 0 1 7 0v3M12 14v2" />,
  globe: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9S9.5 5.6 12 3z" />,
  code: <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13 5l-2 14" />,
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4" />,
};

export type OrbitItem = string | { label: string; icon?: string };

const STYLES = \`[data-orbit-hero]{--oh-bg:var(--cg-bg, #0b0b0c);--oh-fg:var(--cg-fg, #f4f4f5);--oh-muted:var(--cg-muted, #a3a3ab);--oh-line:var(--cg-border, #2f2f35);--oh-tile:var(--cg-card, #232328)}
[data-orbit-hero][data-theme=light]{--oh-bg:var(--cg-bg, #f0f0ef);--oh-fg:var(--cg-fg, #101011);--oh-muted:var(--cg-muted, #57575c);--oh-line:var(--cg-border, #d2d2d1);--oh-tile:var(--cg-card, #ffffff)}
[data-oh-stage]{--oh-r0:max(250px,28cqi);--oh-gap:max(86px,11cqi);--oh-tile-size:clamp(42px,4.4cqi,56px)}
[data-oh-ring]{--oh-r:var(--oh-r0);--oh-spin:var(--oh-turn);width:calc(var(--oh-r) * 2);height:calc(var(--oh-r) * 2);margin:calc(var(--oh-r) * -1) 0 0 calc(var(--oh-r) * -1);animation:orbit-hero-spin var(--oh-spin) linear infinite}
[data-oh-ring="1"]{--oh-r:calc(var(--oh-r0) + var(--oh-gap));--oh-spin:calc(var(--oh-turn) * 1.5);animation-direction:reverse}
[data-oh-ring="2"]{--oh-r:calc(var(--oh-r0) + var(--oh-gap) * 2);--oh-spin:calc(var(--oh-turn) * 2.2)}
[data-oh-slot]{transform:rotate(var(--oh-a)) translateY(calc(var(--oh-r) * -1)) rotate(calc(var(--oh-a) * -1))}
[data-oh-item]{top:calc(var(--oh-tile-size) / -2);left:calc(var(--oh-tile-size) / -2);width:var(--oh-tile-size);height:var(--oh-tile-size);border-radius:calc(var(--oh-tile-size) * .28);animation:orbit-hero-spin var(--oh-spin) linear infinite reverse;transition:background-color .25s,color .25s,border-color .25s}
[data-oh-ring="1"] [data-oh-item]{animation-direction:normal}
[data-oh-item] b{font-size:calc(var(--oh-tile-size) * .36);font-weight:600}
[data-oh-item]:hover{border-color:var(--oh-accent);background:var(--oh-accent);color: var(--cg-on-accent, oklch(from var(--oh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-oh-item]:hover [data-oh-label]{opacity:1;transform:translate(-50%,0)}
[data-oh-stage]:has([data-oh-item]:hover) :is([data-oh-ring],[data-oh-item]){animation-play-state:paused}
@keyframes orbit-hero-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){[data-oh-ring],[data-oh-item]{animation:none}}
[data-orbit-hero][data-theme='dark'] {--oh-tile: var(--cg-card, #232328); --oh-line: var(--cg-border, #2f2f35); background-image: var(--cg-decoration, radial-gradient(ellipse at 50% 80%,#492ba3,transparent 67%)),var(--cg-decoration, radial-gradient(#bbafff55 1px,transparent 1.4px)); background-size: 100% 100%,39px 39px;}
[data-orbit-hero] [data-oh-item] {box-shadow: none;}\`;

/**
 * OrbitHero — a centred hero whose headline sits inside three slow rings of
 * app icons, like moons around a planet. Each ring turns at its own pace;
 * point at an icon and every ring stops while its name shows. Great for
 * "works with everything you use" pages. Pure CSS motion, sizes itself to
 * its own width. Dark or light theme. Tailwind CSS (v3 or v4).
 * Zero dependencies.
 */
export interface OrbitHeroProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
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
  /** The orbiting icons, inner ring first: 3 on the inner ring, 4 on the middle, the rest outside. A string, or { label, icon }. Icons: doc, mail, chat, calendar, card, chart, database, rocket, lock, globe, code, bell. Without an icon the first letter shows. */
  items?: OrbitItem[];
  /** Seconds for the inner ring to go round once. The outer rings are slower. */
  duration?: number;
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

const RINGS = [3, 4, Infinity]; // icons per ring, inner first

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

export default function OrbitHero({
  eyebrow = '120+ integrations',
  title = 'Plays nicely with everything you use.',
  text = 'Connect your docs, mail, payments and data in a couple of clicks. Your tools keep working, now they work together.',
  primaryLabel = 'Connect your stack',
  primaryHref = '#',
  secondaryLabel = 'Browse integrations',
  secondaryHref = '#',
  items = [
    { label: 'Docs', icon: 'doc' },
    { label: 'Mail', icon: 'mail' },
    { label: 'Payments', icon: 'card' },
    { label: 'Chat', icon: 'chat' },
    { label: 'Calendar', icon: 'calendar' },
    { label: 'Analytics', icon: 'chart' },
    { label: 'Database', icon: 'database' },
    { label: 'Deploys', icon: 'rocket' },
    { label: 'Auth', icon: 'lock' },
    { label: 'Domains', icon: 'globe' },
    { label: 'API', icon: 'code' },
    { label: 'Alerts', icon: 'bell' },
  ],
  duration = 48, // seconds for one turn of the inner ring
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  height = '100svh', // min height of the section
  id,
  className = '',
  showPause = true,
}: OrbitHeroProps) {
  const [held, setHeld] = useState(false);
  // split the icons over the three rings
  const rings: { label: string; icon?: string }[][] = [[], [], []];
  let r = 0;
  for (const it of items) {
    while (r < 2 && rings[r]!.length >= RINGS[r]!) r++;
    rings[r]!.push(typeof it === 'string' ? { label: it } : it);
  }
  const btn =
    'inline-flex h-[50px] items-center rounded-[10px] border px-6 text-[15px] font-medium no-underline transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--oh-fg))]';

  return (
    <section id={id} data-mech="orbit-hero" data-held={held || undefined}
      data-orbit-hero=""
      className={\`relative flex min-h-[var(--oh-h,100svh)] items-center overflow-hidden bg-[var(--oh-bg)] text-[color:var(--oh-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ position: 'relative', fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--oh-accent': \`var(--cg-accent, \${accent})\`, '--oh-h': height, '--oh-turn': \`\${Math.max(4, duration)}s\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-oh-stage className="pointer-events-none absolute inset-0" aria-hidden="true">
        {rings.map((ring, ri) => (
          <div key={ri} data-oh-ring={ri} className="absolute left-1/2 top-1/2 rounded-full border border-[color:var(--oh-line)]">
            {ring.map((it, i) => (
              <div
                key={i}
                data-oh-slot
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{ '--oh-a': \`\${(360 / ring.length) * i + ri * 40}deg\` } as CSSProperties}
              >
                <span data-m="cap"
                  data-oh-item
                  className="pointer-events-auto absolute grid cursor-default place-items-center border border-[color:var(--oh-line)] bg-[var(--oh-tile)] text-[color:var(--oh-fg)]"
                >
                  {it.icon && ICONS[it.icon] ? (
                    <svg
                      className="h-[44%] w-[44%]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {ICONS[it.icon]}
                    </svg>
                  ) : (
                    <b>{it.label.charAt(0)}</b>
                  )}
                  <span
                    data-oh-label
                    className="absolute left-1/2 top-[calc(100%+10px)] -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-[10px] bg-[var(--oh-fg)] px-2.5 py-[5px] text-[13px] font-medium text-[color:var(--oh-bg)] opacity-0 transition-[opacity,transform] duration-200"
                  >
                    {it.label}
                  </span>
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="pointer-events-none relative z-[1] mx-auto flex w-full max-w-[720px] flex-col items-center px-6 py-[clamp(64px,9cqi,120px)] text-center [&>*]:pointer-events-auto">
        {eyebrow && (
          <span data-m="tag" className="inline-flex items-center gap-2.5 rounded-[10px] border border-[color:var(--oh-line)] bg-[var(--oh-bg)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--oh-muted)]">
            <i data-m="lamp" className="h-2 w-2 rounded-full bg-[var(--oh-accent)]" />
            {eyebrow}
          </span>
        )}
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mt-[26px] max-w-[13em] text-[clamp(2.4rem,6.4cqi,4.6rem)] font-semibold leading-none tracking-[-0.04em] [text-wrap:balance]">{title}</h1>
        {text && (
          <p className="mt-[22px] max-w-[32em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--oh-muted)] [text-wrap:balance]">{text}</p>
        )}
        {(primaryLabel || secondaryLabel) && (
          <div className="mt-[34px] flex flex-wrap justify-center gap-3">
            {primaryLabel && (
              <a data-m="main"
                className={\`\${btn} bg-[var(--oh-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--oh-accent)_clamp(0,(0.64_-_l)*1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--oh-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--oh-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--oh-accent),#000_48%)] active:[translate:0_3px]\`}
                href={primaryHref}
              >
                {primaryLabel}
              </a>
            )}
            {secondaryLabel && (
              <a data-m="key" className={\`\${btn} border-[color:var(--oh-line)] bg-[var(--oh-bg)] text-inherit hover:border-[color:var(--oh-fg)]\`} href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        )}
      </div>
      {items.length > 0 && <p style={{ position: 'absolute', width: 1, height: 1, margin: 0, overflow: 'hidden', clipPath: 'inset(50%)' }}>{items.map((it) => (typeof it === 'string' ? it : it.label)).join(', ')}</p>}
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 16, zIndex: 2 }} />}
    <style>{mech}</style></section>
  );
}
`;export{e as default};