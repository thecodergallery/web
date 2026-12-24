var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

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
/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='bento-features'] {
  --m-a: var(--bf-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='bento-features'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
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

export type BentoDemo = 'search' | 'chart' | 'keys' | 'sync' | 'status';
export type BentoFeature = { title: string; text?: string; demo?: BentoDemo | import('react').ReactNode; span?: number };

const STYLES = \`@container (min-width:620px){[data-bf-span]{grid-column:span min(2,var(--bf-span)) !important}}
@container (min-width:760px){[data-bf-span]{grid-column:span var(--bf-span) !important}}
[data-bento-features]{--bf-bg:var(--cg-bg, #0b0b0c);--bf-fg:var(--cg-fg, #f4f4f5);--bf-muted:var(--cg-muted, #a3a3ab);--bf-line:var(--cg-border, #2f2f35);--bf-card:var(--cg-card, #232328);--bf-screen:#22221e;--bf-soft:rgba(244, 244, 245,.16)}
[data-bento-features][data-theme=light]{--bf-bg:var(--cg-bg, #f0f0ef);--bf-fg:var(--cg-fg, #101011);--bf-muted:var(--cg-muted, #57575c);--bf-line:var(--cg-border, #d2d2d1);--bf-card:var(--cg-card, #ffffff);--bf-screen:var(--cg-paper, #f4f4f5);--bf-soft:rgba(16,16,17,.14)}
@container (min-width:620px){[data-bf-grid]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-bf-card][data-wide]{grid-column:span 2}}
@container (min-width:760px){[data-bf-grid]{grid-template-columns:repeat(6,minmax(0,1fr))}[data-bf-card]{grid-column:span 2}[data-bf-card][data-wide]{grid-column:span 4}}
@container (min-width: 760px) {
  [data-bf-columns] {
    grid-template-columns: repeat(var(--bf-columns), minmax(0, 1fr));
  }
  [data-bf-columns] > article {
    grid-column: span min(var(--bf-columns), var(--bf-span, 1)) !important;
  }
}

[data-bf-card][data-play]{border-color:var(--bf-soft)}
[data-bf-screen] *{animation-play-state:paused!important}
[data-bf-card][data-play] [data-bf-screen] *{animation-play-state:running!important}
[data-bf-typed]{animation:bento-features-type 4.2s steps(19,end) infinite}
[data-bf-result]{animation:bento-features-result 4.2s calc(var(--bf-i) * .08s) infinite}
[data-bf-bar]{animation:bento-features-grow 3.2s calc(var(--bf-i) * .09s) cubic-bezier(0.2,0.8,0.2,1) infinite}
[data-bf-palette]{animation:bento-features-palette 3.6s infinite}
[data-bf-cap]{--bf-cap:var(--bf-fg);box-shadow:0 4px 0 color-mix(in srgb,var(--bf-cap) 55%,#000);animation:bento-features-press 3.6s infinite}
[data-bf-cap][data-tone=accent]{--bf-cap:var(--bf-accent);animation-delay:.12s}
[data-bf-cursor]{--bf-tag:var(--bf-accent);animation:bento-features-a 5s ease-in-out infinite}
[data-bf-cursor][data-who=b]{--bf-tag:var(--bf-fg);animation-name:bento-features-b}
[data-bf-ping]{animation:bento-features-ping 1.8s infinite}
[data-bf-tick]{animation:bento-features-scan 2.4s calc(var(--bf-i) * .05s) ease-in-out infinite}
@keyframes bento-features-type{0%,8%{width:100%}18%{width:0}56%,100%{width:100%}}
@keyframes bento-features-result{0%,8%{opacity:1;transform:none}14%,58%{opacity:0;transform:translateY(6px)}66%,100%{opacity:1;transform:none}}
@keyframes bento-features-grow{0%,100%{transform:none}30%{transform:scaleY(.18)}62%{transform:none}}
@keyframes bento-features-palette{0%,12%{opacity:1;transform:none}22%,40%{opacity:0;transform:translateY(6px) scale(.97)}50%,100%{opacity:1;transform:none}}
@keyframes bento-features-press{0%,30%,48%,100%{transform:none;box-shadow:0 4px 0 color-mix(in srgb,var(--bf-cap) 55%,#000)}36%,42%{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--bf-cap) 55%,#000)}}
@keyframes bento-features-a{0%,100%{transform:none}35%{transform:translate(70px,40px)}65%{transform:translate(20px,60px)}}
@keyframes bento-features-b{0%,100%{transform:none}40%{transform:translate(-90px,-30px)}70%{transform:translate(-40px,10px)}}
@keyframes bento-features-ping{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--bf-accent) 70%,transparent)}70%,100%{box-shadow:0 0 0 9px transparent}}
@keyframes bento-features-scan{0%,60%,100%{transform:none}30%{transform:scaleY(.55)}}
@media (prefers-reduced-motion:reduce){[data-bf-screen] *{animation:none!important}}
[data-bento-features][data-theme='dark'] {--bf-card: var(--cg-card, #232328); background-image: var(--cg-decoration, radial-gradient(ellipse at top right,#144656,transparent 65%));}\`;

const BARS = [38, 62, 46, 80, 56, 92, 70];
const soft = 'border border-[color:var(--bf-soft)] bg-[var(--bf-card)]';
const arrow = (
  <svg className="h-3.5 w-3.5 fill-[var(--bf-tag)]" viewBox="0 0 16 16">
    <path d="M2 1l11 6-5 1.5L6 14z" />
  </svg>
);

// the small live scenes; each one plays only while its card is "on"
function Demo({ kind }: { kind?: BentoDemo }): ReactNode {
  switch (kind) {
    case 'search':
      return (
        <div className="grid w-[min(320px,86%)] gap-2">
          <div data-m="well" className={\`flex h-10 items-center gap-2.5 rounded-[10px] px-3.5 \${soft}\`}>
            <svg
              className="h-[15px] w-[15px] flex-none text-[color:var(--bf-muted)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="6" />
              <path d="M20 20l-4.5-4.5" />
            </svg>
            <span
              data-bf-typed
              className="relative overflow-hidden whitespace-nowrap after:absolute after:bottom-0.5 after:right-0 after:top-0.5 after:w-0.5 after:bg-[var(--bf-accent)] after:content-['']"
            >
              invoices from march
            </span>
          </div>
          {['Invoice 0142 · Mar 3', 'Invoice 0157 · Mar 18', 'Invoice 0163 · Mar 29'].map((r, i) => (
            <div
              key={r}
              data-bf-result
              className={\`flex h-[30px] items-center gap-2.5 rounded-[10px] px-3 \${i === 0 ? 'bg-[var(--bf-soft)] text-[color:var(--bf-fg)]' : 'text-[color:var(--bf-muted)]'}\`}
              style={{ '--bf-i': i } as CSSProperties}
            >
              <i className="h-1.5 w-1.5 rounded-full bg-[var(--bf-accent)]" />
              {r}
            </div>
          ))}
        </div>
      );
    case 'chart':
      return (
        <div className="flex h-[130px] w-[min(300px,80%)] items-end gap-2.5 border-b border-[color:var(--bf-soft)]">
          {BARS.map((h, i) => (
            <i
              key={i}
              data-bf-bar
              className={\`h-[var(--bf-h)] flex-1 origin-bottom rounded-[6px_6px_2px_2px] \${i === 5 ? 'bg-[var(--bf-accent)]' : 'bg-[var(--bf-soft)]'}\`}
              style={{ '--bf-h': \`\${h}%\`, '--bf-i': i } as CSSProperties}
            />
          ))}
        </div>
      );
    case 'keys':
      return (
        <div className="grid justify-items-center gap-4">
          <div
            data-bf-palette
            className={\`grid w-[200px] rounded-[10px] p-1.5 \${soft} [&>span]:rounded-[6px] [&>span]:px-2.5 [&>span]:py-1.5 [&>span]:text-[color:var(--bf-muted)]\`}
          >
            <span className="bg-[var(--bf-soft)] !text-[color:var(--bf-fg)]">Go to settings</span>
            <span>New project</span>
            <span>Invite people</span>
          </div>
          <div className="flex gap-2">
            <kbd data-m="cap"
              data-bf-cap
              className="grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[var(--bf-fg)] font-[inherit] text-base font-semibold text-[color:var(--bf-bg)]"
            >
              ⌘
            </kbd>
            <kbd data-m="cap"
              data-bf-cap
              data-tone="accent"
              className="grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[var(--bf-accent)] font-[inherit] text-base font-semibold text-[color:var(--cg-on-accent,oklch(from_var(--bf-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))]"
            >
              K
            </kbd>
          </div>
        </div>
      );
    case 'sync':
      return (
        <div className="relative w-[min(280px,82%)]">
          <div className={\`grid gap-3 rounded-[10px] p-5 \${soft} [&>i]:h-2 [&>i]:rounded [&>i]:bg-[var(--bf-soft)]\`}>
            <i style={{ width: '72%' }} />
            <i style={{ width: '90%' }} />
            <i style={{ width: '58%' }} />
            <i style={{ width: '80%' }} />
          </div>
          <span data-bf-cursor data-who="a" className="absolute left-[30%] top-[18px] flex items-start gap-0.5 whitespace-nowrap">
            {arrow}
            <b className="mt-2.5 rounded-[6px] bg-[var(--bf-tag)] px-[7px] py-[3px] text-[13px] font-semibold leading-[1.2] text-[color:var(--cg-on-accent,oklch(from_var(--bf-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))]">Ana</b>
          </span>
          <span data-bf-cursor data-who="b" className="absolute left-[62%] top-[70px] flex items-start gap-0.5 whitespace-nowrap">
            {arrow}
            <b className="mt-2.5 rounded-[6px] bg-[var(--bf-tag)] px-[7px] py-[3px] text-[13px] font-semibold leading-[1.2] text-[color:var(--bf-bg)]">Sam</b>
          </span>
        </div>
      );
    case 'status':
      return (
        <div className="grid w-[min(300px,84%)] gap-3.5">
          <div className="flex items-center gap-2.5 font-medium">
            <i data-bf-ping className="h-2 w-2 rounded-full bg-[var(--bf-accent)]" />
            All systems normal
          </div>
          <div className="flex h-[34px] gap-[3px]">
            {Array.from({ length: 30 }, (_, i) => (
              <i
                key={i}
                data-bf-tick
                className={\`flex-1 origin-bottom rounded-[2px] \${i === 19 ? 'bg-[#d9a441]' : 'bg-[var(--bf-accent)]'}\`}
                style={{ '--bf-i': i } as CSSProperties}
              />
            ))}
          </div>
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] text-[13px] text-[color:var(--bf-muted)]">99.98% uptime · last 30 days</span>
        </div>
      );
    default:
      return null;
  }
}

/**
 * BentoFeatures — a features section laid out as a bento grid. Every card
 * carries a small live demo (search that types, a chart that grows, a
 * command palette, two cursors editing, an uptime bar) that plays while
 * you point at the card, or by itself on touch devices. A button plays or stops them all. Sizes
 * itself to its own width. Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface BentoFeaturesProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The cards, in order. The first is wide. demo: 'search' | 'chart' | 'keys' | 'sync' | 'status'. */
  columns?: number | 'auto';
  numbered?: boolean;
  features?: BentoFeature[];
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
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

export default function BentoFeatures({
  eyebrow = 'Features',
  title = 'Everything your team needs, nothing it doesn’t.',
  text = 'Fast where it counts and quiet everywhere else. Point at a card to see it work.',
  columns = 'auto',
  numbered = false,
  features = [
    { title: 'Find anything in a keystroke', text: 'Search across every doc, invoice and message, typo-proof and instant.', demo: 'search' },
    { title: 'Numbers that explain themselves', text: 'Live charts on every page, no spreadsheet required.', demo: 'chart' },
    { title: 'Keyboard first', text: 'Press ⌘K and go anywhere.', demo: 'keys' },
    { title: 'Edit together', text: 'See who is where, in real time.', demo: 'sync' },
    { title: 'Always on', text: 'Status you can check at a glance.', demo: 'status' },
  ],
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: BentoFeaturesProps) {
  const desktop = columns === 'auto'
    ? (features.length >= 6 ? 3 : undefined)
    : Math.max(1, Math.floor(columns) || 1);
  const rootRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(-1);
  const [touch, setTouch] = useState(false); // no pointer to hover with: the demos start by themselves
  const [seen, setSeen] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null); // what the visitor asked for with the button
  const playing = choice ?? touch;
  const hasDemo = features.some((f) => typeof f.demo === 'string');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    setTouch(window.matchMedia('(hover: none)').matches);
    const io = new IntersectionObserver(([e]) => setSeen(e!.isIntersecting));
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} data-mech="bento-features"
      ref={rootRef}
      data-bento-features=""
      className={\`bg-[var(--bf-bg)] text-[color:var(--bf-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bf-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto max-w-[var(--cg-section-max,1240px)] px-[var(--cg-section-x,clamp(20px,5cqi,56px))] py-[var(--cg-section-y,clamp(64px,9cqi,120px))]">
        <header className="max-w-[640px]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="text-[13px] text-[color:var(--bf-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mt-[18px] [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">{title}</h2>
          {text && <p className="mt-[18px] text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--bf-muted)]">{text}</p>}
          {showPause && hasDemo && <PauseButton held={!playing} onToggle={() => setChoice(!playing)} style={{ marginTop: 18 }} />}
        </header>
        <div data-bf-columns={desktop} style={{ '--bf-columns': desktop } as CSSProperties} data-bf-grid className="mt-[clamp(36px,5cqi,56px)] grid gap-3.5">
          {features.map((f, i) => (
            <article data-m="slab"
              key={i}
              data-bf-card
              className="flex flex-col rounded-[16px] border border-[color:var(--bf-line)] bg-[var(--bf-card)] px-3.5 pb-[22px] pt-3.5 transition-[border-color] duration-[250ms]"
              data-wide={i === 0 || undefined}
              data-bf-span={f.span || undefined}
              style={f.span ? { '--bf-span': Math.max(1, Math.min(6, Math.floor(f.span))) } as CSSProperties : undefined}
              data-play={(playing && seen) || hovered === i || undefined}
              onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(i)}
              onPointerLeave={() => setHovered((h) => (h === i ? -1 : h))}
            >
              {typeof f.demo === 'string' && ['search','chart','keys','sync','status'].includes(f.demo) ? (
                <div
                  data-bf-screen
                  className="relative grid h-[190px] place-items-center overflow-hidden rounded-[16px] bg-[var(--bf-screen)] text-[13px]"
                  aria-hidden="true"
                >
                  <Demo kind={f.demo as BentoDemo} />
                </div>
              ) : f.demo}
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="mx-2 mt-5 text-lg font-semibold tracking-[-0.01em]">{numbered && String(i+1).padStart(2,'0') + ' '}{f.title}</h3>
              {f.text && <p className="mx-2 mt-2 text-[15px] leading-normal text-[color:var(--bf-muted)]">{f.text}</p>}
            </article>
          ))}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};