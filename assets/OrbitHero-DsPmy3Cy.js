var e=`import { type CSSProperties, type ReactNode } from 'react';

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

const STYLES = \`[data-orbit-hero]{--oh-bg:var(--cg-bg, #0c0924);--oh-fg:var(--cg-fg, #ffffff);--oh-muted:var(--cg-muted, rgba(236,232,223,.64));--oh-line:var(--cg-border, rgba(236,232,223,.12));--oh-tile:var(--cg-card, #1c1c19)}
[data-orbit-hero][data-theme=light]{--oh-bg:var(--cg-bg, #f4f1ea);--oh-fg:var(--cg-fg, #121210);--oh-muted:var(--cg-muted, rgba(18,18,16,.64));--oh-line:var(--cg-border, rgba(18,18,16,.12));--oh-tile:var(--cg-card, #fbfaf6)}
[data-oh-stage]{--oh-r0:max(250px,28cqi);--oh-gap:max(86px,11cqi);--oh-tile-size:clamp(42px,4.4cqi,56px)}
[data-oh-ring]{--oh-r:var(--oh-r0);--oh-spin:var(--oh-turn);width:calc(var(--oh-r) * 2);height:calc(var(--oh-r) * 2);margin:calc(var(--oh-r) * -1) 0 0 calc(var(--oh-r) * -1);animation:orbit-hero-spin var(--oh-spin) linear infinite}
[data-oh-ring="1"]{--oh-r:calc(var(--oh-r0) + var(--oh-gap));--oh-spin:calc(var(--oh-turn) * 1.5);animation-direction:reverse}
[data-oh-ring="2"]{--oh-r:calc(var(--oh-r0) + var(--oh-gap) * 2);--oh-spin:calc(var(--oh-turn) * 2.2)}
[data-oh-slot]{transform:rotate(var(--oh-a)) translateY(calc(var(--oh-r) * -1)) rotate(calc(var(--oh-a) * -1))}
[data-oh-item]{top:calc(var(--oh-tile-size) / -2);left:calc(var(--oh-tile-size) / -2);width:var(--oh-tile-size);height:var(--oh-tile-size);border-radius:calc(var(--oh-tile-size) * .28);animation:orbit-hero-spin var(--oh-spin) linear infinite reverse;transition:background-color .25s,color .25s,border-color .25s}
[data-oh-ring="1"] [data-oh-item]{animation-direction:normal}
[data-oh-item] b{font-size:calc(var(--oh-tile-size) * .36);font-weight:600}
[data-oh-item]:hover{border-color:var(--oh-accent);background:var(--oh-accent);color:var(--cg-ink, #121210)}
[data-oh-item]:hover [data-oh-label]{opacity:1;transform:translate(-50%,0)}
[data-oh-stage]:has([data-oh-item]:hover) :is([data-oh-ring],[data-oh-item]){animation-play-state:paused}
@keyframes orbit-hero-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){[data-oh-ring],[data-oh-item]{animation:none}}
[data-orbit-hero][data-theme='dark'] {--oh-tile: var(--cg-card, #272046); --oh-line: var(--cg-border, #ab92ff4a); background-image: var(--cg-decoration, radial-gradient(ellipse at 50% 80%,#492ba3,transparent 67%)),var(--cg-decoration, radial-gradient(#bbafff55 1px,transparent 1.4px)); background-size: 100% 100%,39px 39px;}
[data-orbit-hero] [data-oh-item] {box-shadow: 0 0 28px #8869ff33;}\`;

/**
 * OrbitHero — a centred hero whose headline sits inside three slow rings of
 * app icons, like moons around a planet. Each ring turns at its own pace;
 * point at an icon and every ring stops while its name shows. Great for
 * "works with everything you use" pages. Pure CSS motion, sizes itself to
 * its own width. Dark or light theme. Tailwind CSS (v3 or v4).
 * Zero dependencies.
 */
export interface OrbitHeroProps {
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
  className?: string;
}

const RINGS = [3, 4, Infinity]; // icons per ring, inner first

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
  decoration = 'default',
  accent = '#B398FF',
  height = '100svh', // min height of the section
  className = '',
}: OrbitHeroProps) {
  // split the icons over the three rings
  const rings: { label: string; icon?: string }[][] = [[], [], []];
  let r = 0;
  for (const it of items) {
    while (r < 2 && rings[r]!.length >= RINGS[r]!) r++;
    rings[r]!.push(typeof it === 'string' ? { label: it } : it);
  }
  const btn =
    'inline-flex h-[50px] items-center rounded-full border px-6 text-[15px] font-medium no-underline transition-colors focus-visible:transition-none duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--cg-focus,var(--oh-fg))]';

  return (
    <section
      data-orbit-hero=""
      className={\`relative flex min-h-[var(--oh-h,100svh)] items-center overflow-hidden bg-[var(--oh-bg)] text-[color:var(--oh-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--oh-accent': \`var(--cg-accent, \${accent})\`, '--oh-h': height, '--oh-turn': \`\${Math.max(4, duration)}s\` } as CSSProperties}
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
                <span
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
                    className="absolute left-1/2 top-[calc(100%+10px)] -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-full bg-[var(--oh-fg)] px-2.5 py-[5px] text-xs font-medium text-[color:var(--oh-bg)] opacity-0 transition-[opacity,transform] duration-200"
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
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--oh-line)] bg-[var(--oh-bg)] py-1.5 pl-2.5 pr-3.5 text-[13px] leading-[1.4] text-[color:var(--oh-muted)]">
            <i className="h-2 w-2 rounded-full bg-[var(--oh-accent)]" />
            {eyebrow}
          </span>
        )}
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-[26px] max-w-[13em] text-[clamp(2.4rem,6.4cqi,4.6rem)] font-semibold leading-none tracking-[-0.04em] [text-wrap:balance]">{title}</h1>
        {text && (
          <p className="mt-[22px] max-w-[32em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--oh-muted)] [text-wrap:balance]">{text}</p>
        )}
        {(primaryLabel || secondaryLabel) && (
          <div className="mt-[34px] flex flex-wrap justify-center gap-3">
            {primaryLabel && (
              <a
                className={\`\${btn} border-transparent bg-[var(--oh-fg)] text-[color:var(--oh-bg)] hover:bg-[var(--oh-accent)] hover:text-[var(--cg-ink,#121210)]\`}
                href={primaryHref}
              >
                {primaryLabel}
              </a>
            )}
            {secondaryLabel && (
              <a className={\`\${btn} border-[color:var(--oh-line)] bg-[var(--oh-bg)] text-inherit hover:border-[color:var(--oh-fg)]\`} href={secondaryHref}>
                {secondaryLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
`;export{e as default};