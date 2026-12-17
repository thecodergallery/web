var e=`import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';\r
\r
export type BentoDemo = 'search' | 'chart' | 'keys' | 'sync' | 'status';\r
export type BentoFeature = { title: string; text?: string; demo?: BentoDemo | import('react').ReactNode; span?: number };\r
\r
const STYLES = \`@container (min-width:620px){[data-bf-span]{grid-column:span min(2,var(--bf-span)) !important}}\r
@container (min-width:760px){[data-bf-span]{grid-column:span var(--bf-span) !important}}\r
[data-bento-features]{--bf-bg:var(--cg-bg, #071821);--bf-fg:var(--cg-fg, #f1faff);--bf-muted:var(--cg-muted, rgba(236,232,223,.62));--bf-line:var(--cg-border, rgba(236,232,223,.12));--bf-card:var(--cg-card, #1a1a17);--bf-screen:#22221e;--bf-soft:rgba(236,232,223,.16)}\r
[data-bento-features][data-theme=light]{--bf-bg:var(--cg-bg, #f4f1ea);--bf-fg:var(--cg-fg, #121210);--bf-muted:var(--cg-muted, rgba(18,18,16,.62));--bf-line:var(--cg-border, rgba(18,18,16,.1));--bf-card:var(--cg-card, #fbfaf6);--bf-screen:var(--cg-paper, #ece8df);--bf-soft:rgba(18,18,16,.14)}\r
@container (min-width:620px){[data-bf-grid]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-bf-card][data-wide]{grid-column:span 2}}\r
@container (min-width:760px){[data-bf-grid]{grid-template-columns:repeat(6,minmax(0,1fr))}[data-bf-card]{grid-column:span 2}[data-bf-card][data-wide]{grid-column:span 4}}\r
@container (min-width: 760px) {\r
  [data-bf-columns] {\r
    grid-template-columns: repeat(var(--bf-columns), minmax(0, 1fr));\r
  }\r
  [data-bf-columns] > article {\r
    grid-column: span min(var(--bf-columns), var(--bf-span, 1)) !important;\r
  }\r
}\r
\r
[data-bf-card][data-play]{border-color:var(--bf-soft)}\r
[data-bf-screen] *{animation-play-state:paused!important}\r
[data-bf-card][data-play] [data-bf-screen] *{animation-play-state:running!important}\r
[data-bf-typed]{animation:bento-features-type 4.2s steps(19,end) infinite}\r
[data-bf-result]{animation:bento-features-result 4.2s calc(var(--bf-i) * .08s) infinite}\r
[data-bf-bar]{animation:bento-features-grow 3.2s calc(var(--bf-i) * .09s) cubic-bezier(.3,.7,.2,1) infinite}\r
[data-bf-palette]{animation:bento-features-palette 3.6s infinite}\r
[data-bf-cap]{--bf-cap:var(--bf-fg);box-shadow:0 4px 0 color-mix(in srgb,var(--bf-cap) 55%,#000);animation:bento-features-press 3.6s infinite}\r
[data-bf-cap][data-tone=accent]{--bf-cap:var(--bf-accent);animation-delay:.12s}\r
[data-bf-cursor]{--bf-tag:var(--bf-accent);animation:bento-features-a 5s ease-in-out infinite}\r
[data-bf-cursor][data-who=b]{--bf-tag:var(--bf-fg);animation-name:bento-features-b}\r
[data-bf-ping]{animation:bento-features-ping 1.8s infinite}\r
[data-bf-tick]{animation:bento-features-scan 2.4s calc(var(--bf-i) * .05s) ease-in-out infinite}\r
@keyframes bento-features-type{0%,8%{width:100%}18%{width:0}56%,100%{width:100%}}\r
@keyframes bento-features-result{0%,8%{opacity:1;transform:none}14%,58%{opacity:0;transform:translateY(6px)}66%,100%{opacity:1;transform:none}}\r
@keyframes bento-features-grow{0%,100%{transform:none}30%{transform:scaleY(.18)}62%{transform:none}}\r
@keyframes bento-features-palette{0%,12%{opacity:1;transform:none}22%,40%{opacity:0;transform:translateY(6px) scale(.97)}50%,100%{opacity:1;transform:none}}\r
@keyframes bento-features-press{0%,30%,48%,100%{transform:none;box-shadow:0 4px 0 color-mix(in srgb,var(--bf-cap) 55%,#000)}36%,42%{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--bf-cap) 55%,#000)}}\r
@keyframes bento-features-a{0%,100%{transform:none}35%{transform:translate(70px,40px)}65%{transform:translate(20px,60px)}}\r
@keyframes bento-features-b{0%,100%{transform:none}40%{transform:translate(-90px,-30px)}70%{transform:translate(-40px,10px)}}\r
@keyframes bento-features-ping{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--bf-accent) 70%,transparent)}70%,100%{box-shadow:0 0 0 9px transparent}}\r
@keyframes bento-features-scan{0%,60%,100%{transform:none}30%{transform:scaleY(.55)}}\r
@media (prefers-reduced-motion:reduce){[data-bf-screen] *{animation:none!important}}\r
[data-bento-features][data-theme='dark'] {--bf-card: var(--cg-card, #102632); background-image: var(--cg-decoration, radial-gradient(ellipse at top right,#144656,transparent 65%));}\`;\r
\r
const BARS = [38, 62, 46, 80, 56, 92, 70];\r
const soft = 'border border-[color:var(--bf-soft)] bg-[var(--bf-card)]';\r
const arrow = (\r
  <svg className="h-3.5 w-3.5 fill-[var(--bf-tag)]" viewBox="0 0 16 16">\r
    <path d="M2 1l11 6-5 1.5L6 14z" />\r
  </svg>\r
);\r
\r
// the small live scenes; each one plays only while its card is "on"\r
function Demo({ kind }: { kind?: BentoDemo }): ReactNode {\r
  switch (kind) {\r
    case 'search':\r
      return (\r
        <div className="grid w-[min(320px,86%)] gap-2">\r
          <div className={\`flex h-10 items-center gap-2.5 rounded-[10px] px-3.5 \${soft}\`}>\r
            <svg\r
              className="h-[15px] w-[15px] flex-none text-[color:var(--bf-muted)]"\r
              viewBox="0 0 24 24"\r
              fill="none"\r
              stroke="currentColor"\r
              strokeWidth="2"\r
              strokeLinecap="round"\r
            >\r
              <circle cx="11" cy="11" r="6" />\r
              <path d="M20 20l-4.5-4.5" />\r
            </svg>\r
            <span\r
              data-bf-typed\r
              className="relative overflow-hidden whitespace-nowrap after:absolute after:bottom-0.5 after:right-0 after:top-0.5 after:w-0.5 after:bg-[var(--bf-accent)] after:content-['']"\r
            >\r
              invoices from march\r
            </span>\r
          </div>\r
          {['Invoice 0142 · Mar 3', 'Invoice 0157 · Mar 18', 'Invoice 0163 · Mar 29'].map((r, i) => (\r
            <div\r
              key={r}\r
              data-bf-result\r
              className={\`flex h-[30px] items-center gap-2.5 rounded-lg px-3 \${i === 0 ? 'bg-[var(--bf-soft)] text-[color:var(--bf-fg)]' : 'text-[color:var(--bf-muted)]'}\`}\r
              style={{ '--bf-i': i } as CSSProperties}\r
            >\r
              <i className="h-1.5 w-1.5 rounded-full bg-[var(--bf-accent)]" />\r
              {r}\r
            </div>\r
          ))}\r
        </div>\r
      );\r
    case 'chart':\r
      return (\r
        <div className="flex h-[130px] w-[min(300px,80%)] items-end gap-2.5 border-b border-[color:var(--bf-soft)]">\r
          {BARS.map((h, i) => (\r
            <i\r
              key={i}\r
              data-bf-bar\r
              className={\`h-[var(--bf-h)] flex-1 origin-bottom rounded-[6px_6px_2px_2px] \${i === 5 ? 'bg-[var(--bf-accent)]' : 'bg-[var(--bf-soft)]'}\`}\r
              style={{ '--bf-h': \`\${h}%\`, '--bf-i': i } as CSSProperties}\r
            />\r
          ))}\r
        </div>\r
      );\r
    case 'keys':\r
      return (\r
        <div className="grid justify-items-center gap-4">\r
          <div\r
            data-bf-palette\r
            className={\`grid w-[200px] rounded-xl p-1.5 \${soft} [&>span]:rounded-[7px] [&>span]:px-2.5 [&>span]:py-1.5 [&>span]:text-[color:var(--bf-muted)]\`}\r
          >\r
            <span className="bg-[var(--bf-soft)] !text-[color:var(--bf-fg)]">Go to settings</span>\r
            <span>New project</span>\r
            <span>Invite people</span>\r
          </div>\r
          <div className="flex gap-2">\r
            <kbd\r
              data-bf-cap\r
              className="grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[var(--bf-fg)] font-[inherit] text-base font-semibold text-[color:var(--bf-bg)]"\r
            >\r
              ⌘\r
            </kbd>\r
            <kbd\r
              data-bf-cap\r
              data-tone="accent"\r
              className="grid h-[42px] w-[42px] place-items-center rounded-[10px] bg-[var(--bf-accent)] font-[inherit] text-base font-semibold text-[var(--cg-ink,#121210)]"\r
            >\r
              K\r
            </kbd>\r
          </div>\r
        </div>\r
      );\r
    case 'sync':\r
      return (\r
        <div className="relative w-[min(280px,82%)]">\r
          <div className={\`grid gap-3 rounded-xl p-5 \${soft} [&>i]:h-2 [&>i]:rounded [&>i]:bg-[var(--bf-soft)]\`}>\r
            <i style={{ width: '72%' }} />\r
            <i style={{ width: '90%' }} />\r
            <i style={{ width: '58%' }} />\r
            <i style={{ width: '80%' }} />\r
          </div>\r
          <span data-bf-cursor data-who="a" className="absolute left-[30%] top-[18px] flex items-start gap-0.5 whitespace-nowrap">\r
            {arrow}\r
            <b className="mt-2.5 rounded-md bg-[var(--bf-tag)] px-[7px] py-[3px] text-[11px] font-semibold leading-[1.2] text-[var(--cg-ink,#121210)]">Ana</b>\r
          </span>\r
          <span data-bf-cursor data-who="b" className="absolute left-[62%] top-[70px] flex items-start gap-0.5 whitespace-nowrap">\r
            {arrow}\r
            <b className="mt-2.5 rounded-md bg-[var(--bf-tag)] px-[7px] py-[3px] text-[11px] font-semibold leading-[1.2] text-[color:var(--bf-bg)]">Sam</b>\r
          </span>\r
        </div>\r
      );\r
    case 'status':\r
      return (\r
        <div className="grid w-[min(300px,84%)] gap-3.5">\r
          <div className="flex items-center gap-2.5 font-medium">\r
            <i data-bf-ping className="h-2 w-2 rounded-full bg-[var(--bf-accent)]" />\r
            All systems normal\r
          </div>\r
          <div className="flex h-[34px] gap-[3px]">\r
            {Array.from({ length: 30 }, (_, i) => (\r
              <i\r
                key={i}\r
                data-bf-tick\r
                className={\`flex-1 origin-bottom rounded-sm \${i === 19 ? 'bg-[#d9a441]' : 'bg-[var(--bf-accent)]'}\`}\r
                style={{ '--bf-i': i } as CSSProperties}\r
              />\r
            ))}\r
          </div>\r
          <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-[11px] text-[color:var(--bf-muted)]">99.98% uptime · last 30 days</span>\r
        </div>\r
      );\r
    default:\r
      return null;\r
  }\r
}\r
\r
/**\r
 * BentoFeatures — a features section laid out as a bento grid. Every card\r
 * carries a small live demo (search that types, a chart that grows, a\r
 * command palette, two cursors editing, an uptime bar) that plays while\r
 * you point at the card, or while it is on screen on touch devices. Sizes\r
 * itself to its own width. Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface BentoFeaturesProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The cards, in order. The first is wide. demo: 'search' | 'chart' | 'keys' | 'sync' | 'status'. */\r
  columns?: number | 'auto';\r
  numbered?: boolean;\r
  features?: BentoFeature[];\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function BentoFeatures({\r
  eyebrow = 'Features',\r
  title = 'Everything your team needs, nothing it doesn’t.',\r
  text = 'Fast where it counts and quiet everywhere else. Point at a card to see it work.',\r
  columns = 'auto',\r
  numbered = false,\r
  features = [\r
    { title: 'Find anything in a keystroke', text: 'Search across every doc, invoice and message, typo-proof and instant.', demo: 'search' },\r
    { title: 'Numbers that explain themselves', text: 'Live charts on every page, no spreadsheet required.', demo: 'chart' },\r
    { title: 'Keyboard first', text: 'Press ⌘K and go anywhere.', demo: 'keys' },\r
    { title: 'Edit together', text: 'See who is where, in real time.', demo: 'sync' },\r
    { title: 'Always on', text: 'Status you can check at a glance.', demo: 'status' },\r
  ],\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#45DEF5',\r
  className = '',\r
}: BentoFeaturesProps) {\r
  const desktop = columns === 'auto'\r
    ? (features.length >= 6 ? 3 : undefined)\r
    : Math.max(1, Math.floor(columns) || 1);\r
  const rootRef = useRef<HTMLElement>(null);\r
  const [hovered, setHovered] = useState(-1);\r
  const [touchOn, setTouchOn] = useState(false); // no hover on this device: play while on screen\r
\r
  useEffect(() => {\r
    const root = rootRef.current;\r
    if (!root || !window.matchMedia('(hover: none)').matches) return;\r
    const io = new IntersectionObserver(([e]) => setTouchOn(e!.isIntersecting), { threshold: 0.2 });\r
    io.observe(root);\r
    return () => io.disconnect();\r
  }, []);\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      data-bento-features=""\r
      className={\`bg-[var(--bf-bg)] text-[color:var(--bf-fg)] [container-type:inline-size] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bf-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5cqi,56px)] py-[clamp(64px,9cqi,120px)]">\r
        <header className="max-w-[640px]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--bf-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mt-[18px] text-[clamp(2rem,5cqi,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">{title}</h2>\r
          {text && <p className="mt-[18px] text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--bf-muted)]">{text}</p>}\r
        </header>\r
        <div data-bf-columns={desktop} style={{ '--bf-columns': desktop } as CSSProperties} data-bf-grid className="mt-[clamp(36px,5cqi,56px)] grid gap-3.5">\r
          {features.map((f, i) => (\r
            <article\r
              key={i}\r
              data-bf-card\r
              className="flex flex-col rounded-[22px] border border-[color:var(--bf-line)] bg-[var(--bf-card)] px-3.5 pb-[22px] pt-3.5 transition-[border-color] duration-[250ms]"\r
              data-wide={i === 0 || undefined}\r
              data-bf-span={f.span || undefined}\r
              style={f.span ? { '--bf-span': Math.max(1, Math.min(6, Math.floor(f.span))) } as CSSProperties : undefined}\r
              data-play={touchOn || hovered === i || undefined}\r
              onPointerEnter={(e) => e.pointerType !== 'touch' && setHovered(i)}\r
              onPointerLeave={() => setHovered((h) => (h === i ? -1 : h))}\r
            >\r
              {typeof f.demo === 'string' && ['search','chart','keys','sync','status'].includes(f.demo) ? (\r
                <div\r
                  data-bf-screen\r
                  className="relative grid h-[190px] place-items-center overflow-hidden rounded-[14px] bg-[var(--bf-screen)] text-[13px]"\r
                  aria-hidden="true"\r
                >\r
                  <Demo kind={f.demo as BentoDemo} />\r
                </div>\r
              ) : f.demo}\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mx-2 mt-5 text-lg font-semibold tracking-[-0.01em]">{numbered && String(i+1).padStart(2,'0') + ' '}{f.title}</h3>\r
              {f.text && <p className="mx-2 mt-2 text-[15px] leading-normal text-[color:var(--bf-muted)]">{f.text}</p>}\r
            </article>\r
          ))}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};