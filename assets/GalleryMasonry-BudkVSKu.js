var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-gallery-masonry]{--gm-bg:var(--cg-bg, #121210);--gm-fg:var(--cg-fg, #ece8df);--gm-muted:var(--cg-muted, rgba(236,232,223,0.62));--gm-line:var(--cg-border, rgba(236,232,223,0.14));--gm-card:var(--cg-card, #1b1b18);--gm-soft:rgba(236,232,223,0.06)}\r
[data-gallery-masonry][data-theme='light']{--gm-bg:var(--cg-bg, #f4f2ef);--gm-fg:var(--cg-fg, #151515);--gm-muted:var(--cg-muted, rgba(18,18,16,0.62));--gm-line:var(--cg-border, rgba(18,18,16,0.12));--gm-card:var(--cg-card, #ffffff);--gm-soft:rgba(18,18,16,0.05)}\r
[data-gm-filter]{font:inherit;font-size:14px}\r
[data-gm-filter]:hover{color:var(--gm-fg)}\r
[data-gm-filter][data-on]{border-color:var(--gm-accent);background:var(--gm-accent);color:var(--cg-ink, #121210)}\r
[data-gm-filter]:focus-visible{outline:2px solid var(--cg-focus,var(--gm-fg));outline-offset:2px}\r
[data-gm-item]{animation:gallery-masonry-in 0.55s cubic-bezier(0.2,0.8,0.2,1) backwards;animation-delay:calc(var(--gm-i) * 50ms)}\r
@keyframes gallery-masonry-in{from{opacity:0;transform:translateY(16px) scale(0.98)}to{opacity:1;transform:none}}\r
[data-gm-tile]:focus-visible{outline:2px solid var(--cg-focus,var(--gm-fg));outline-offset:3px}\r
[data-gm-art],[data-gm-img]{display:block;width:100%;height:100%;object-fit:cover;transition:transform 0.7s cubic-bezier(0.2,0.8,0.2,1)}\r
[data-gm-tile]:hover [data-gm-art],[data-gm-tile]:hover [data-gm-img]{transform:scale(1.05)}\r
[data-gm-tile]:hover [data-gm-caption],[data-gm-tile]:focus-visible [data-gm-caption]{opacity:1;transform:none}\r
[data-gm-dialog]::backdrop{background:rgba(10,10,9,0.82)}\r
[data-gm-dialog][open]{animation:gallery-masonry-pop 0.35s cubic-bezier(0.2,0.8,0.2,1)}\r
@keyframes gallery-masonry-pop{from{opacity:0;transform:scale(0.96)}to{opacity:1;transform:none}}\r
@keyframes gallery-masonry-fade{from{opacity:0}to{opacity:1}}\r
[data-gm-nav]{font:inherit;font-size:15px}\r
[data-gm-nav]:hover{background:var(--gm-soft)}\r
[data-gm-nav]:focus-visible{outline:2px solid var(--cg-focus,var(--gm-fg));outline-offset:2px}\r
@container (min-width:760px){[data-gm-grid]{column-count:var(--gm-desktop);column-gap:18px}[data-gm-item]{margin-bottom:18px}[data-gm-head]{flex-direction:row;align-items:flex-end;justify-content:space-between}[data-gm-filters]{justify-content:flex-end}}\r
@media (prefers-reduced-motion:reduce){[data-gm-item],[data-gm-dialog][open],[data-gm-view]{animation:none}[data-gm-art],[data-gm-img],[data-gm-caption]{transition:none}}\`;\r
\r
export interface GalleryImage {\r
  /** Image URL. Without one, a flat colour artwork stands in. */\r
  src?: string;\r
  alt?: string;\r
  title: string;\r
  meta?: string;\r
  cta?: { label: string; href: string };\r
  category?: string;\r
  /** Height divided by width, such as 1.25 for a tall picture. Used for the stand-in artwork and to hold space while images load. */\r
  ratio?: number;\r
  /** Background colour of the stand-in artwork. */\r
  color?: string;\r
}\r
\r
/**\r
 * GalleryMasonry — a portfolio or photo gallery section. Pictures of any\r
 * shape fall into a masonry grid, category pills filter them with a soft\r
 * staggered fade, and a click opens the picture full size with arrows and\r
 * keyboard keys to move through them. Sizes itself to its own width. Dark or\r
 * light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface GalleryMasonryProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The pictures: { src?, alt?, title, category?, ratio?, color? }. */\r
  columns?: { desktop?: number; mobile?: number };\r
  ctaStyle?: 'link' | 'button';\r
  captionStyle?: 'box' | 'plain';\r
  captions?: 'hover' | 'always';\r
  images?: GalleryImage[];\r
  /** Shows category pills made from the pictures' categories. */\r
  filters?: boolean;\r
  /** Label of the pill that shows everything. */\r
  allLabel?: string;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the pills and focus rings. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const PALETTE = ['#B3C7A6', '#D98E6E', '#ECE8DF', '#8FA3B8', '#D9C27A', '#A99BC4', '#2A2A26'];\r
\r
/** A flat stand-in artwork, so the gallery looks finished before you add photos. */\r
function Art({ i, ratio, color }: { i: number; ratio: number; color?: string }) {\r
  const w = 300;\r
  const h = Math.round(w * ratio);\r
  const bg = color || PALETTE[i % PALETTE.length];\r
  const dark = bg === '#2A2A26';\r
  const ink = dark ? '#ECE8DF' : '#121210';\r
  const alt = PALETTE[(i + 3) % PALETTE.length];\r
  const kind = i % 4;\r
  return (\r
    <svg data-gm-art="" viewBox={\`0 0 \${w} \${h}\`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">\r
      <rect width={w} height={h} fill={bg} />\r
      {kind === 0 && (\r
        <>\r
          <circle cx={w * 0.68} cy={h * 0.34} r={w * 0.17} fill={alt === bg ? ink : alt} />\r
          <path d={\`M0 \${h * 0.72} Q \${w * 0.3} \${h * 0.55} \${w * 0.55} \${h * 0.7} T \${w} \${h * 0.64} V \${h} H 0 Z\`} fill={ink} opacity="0.85" />\r
        </>\r
      )}\r
      {kind === 1 &&\r
        [0, 1, 2].map((k) => (\r
          <path\r
            key={k}\r
            d={\`M\${w * (0.18 + k * 0.24)} \${h} V \${h * 0.5} a \${w * 0.1} \${w * 0.1} 0 0 1 \${w * 0.2} 0 V \${h}\`}\r
            fill={k === 1 ? alt : 'none'}\r
            stroke={ink}\r
            strokeWidth="3"\r
            opacity={k === 1 ? 1 : 0.7}\r
          />\r
        ))}\r
      {kind === 2 &&\r
        Array.from({ length: 6 }, (_, k) => (\r
          <rect key={k} x={0} y={(h / 6) * k} width={w} height={h / 12} fill={k % 2 ? alt : ink} opacity={k % 2 ? 1 : 0.12} />\r
        ))}\r
      {kind === 2 && <circle cx={w / 2} cy={h / 2} r={w * 0.22} fill={bg} stroke={ink} strokeWidth="3" />}\r
      {kind === 3 &&\r
        Array.from({ length: 16 }, (_, k) => (\r
          <circle\r
            key={k}\r
            cx={w * (0.2 + (k % 4) * 0.2)}\r
            cy={h * 0.5 + (Math.floor(k / 4) - 1.5) * w * 0.2}\r
            r={w * 0.06}\r
            fill={k === 5 || k === 10 ? alt : ink}\r
            opacity={k === 5 || k === 10 ? 1 : 0.75}\r
          />\r
        ))}\r
    </svg>\r
  );\r
}\r
\r
export default function GalleryMasonry({\r
  eyebrow = 'Our work',\r
  title = 'Spaces we have built.',\r
  text = 'A few of our favourite projects from the last two years. Click any picture to see it bigger.',\r
  columns = {},\r
  ctaStyle = 'link',\r
  captionStyle = 'box',\r
  captions = 'hover',\r
  images = [\r
    { title: 'Oak kitchen with island', category: 'Kitchens', ratio: 1.3 },\r
    { title: 'Garden room and deck', category: 'Outdoor', ratio: 0.8 },\r
    { title: 'Open-plan living room', category: 'Living', ratio: 1 },\r
    { title: 'Two-tone galley kitchen', category: 'Kitchens', ratio: 0.75 },\r
    { title: 'Reading nook', category: 'Living', ratio: 1.4 },\r
    { title: 'Stone patio and fire pit', category: 'Outdoor', ratio: 1.1 },\r
    { title: 'Walk-in pantry', category: 'Kitchens', ratio: 1 },\r
    { title: 'Sunroom extension', category: 'Living', ratio: 0.85 },\r
    { title: 'Covered porch', category: 'Outdoor', ratio: 1.25 },\r
    { title: 'Family kitchen refit', category: 'Kitchens', ratio: 0.9 },\r
  ],\r
  filters = true,\r
  allLabel = 'All',\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#DDB7AF',\r
  className = '',\r
}: GalleryMasonryProps) {\r
  const [filter, setFilter] = useState<string | null>(null);\r
  const [open, setOpen] = useState<number | null>(null);\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
\r
  const cats = Array.from(new Set(images.map((im) => im.category).filter(Boolean))) as string[];\r
  const shown = images.map((im, i) => ({ im, i })).filter(({ im }) => !filter || im.category === filter);\r
  const pos = open === null ? -1 : shown.findIndex((s) => s.i === open);\r
\r
  // <dialog> opens in the browser's top layer, above everything on the page\r
  useEffect(() => {\r
    const d = dialogRef.current;\r
    if (!d) return;\r
    if (open !== null && !d.open) d.showModal();\r
    if (open === null && d.open) d.close();\r
  }, [open]);\r
\r
  const step = (by: number) => {\r
    if (pos < 0 || !shown.length) return;\r
    setOpen(shown[(pos + by + shown.length) % shown.length]!.i);\r
  };\r
\r
  const current = open !== null ? images[open] : null;\r
\r
  return (\r
    <section\r
      data-gallery-masonry=""\r
      className={\`[container-type:inline-size] bg-[var(--gm-bg)] text-[color:var(--gm-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--gm-mobile': Math.max(1, Math.floor(columns.mobile || 2)), '--gm-desktop': Math.max(1, Math.floor(columns.desktop || 3)), '--gm-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header data-gm-head="" className="flex flex-col gap-[24px] mb-[clamp(32px,5cqi,56px)]">\r
          <div className="flex flex-col items-start gap-[16px] max-w-[640px]">\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--gm-muted)]">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
            {text && <p className="max-w-[30em] m-0 text-[color:var(--gm-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
          </div>\r
          {filters && cats.length > 1 && (\r
            <div data-gm-filters="" className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter pictures">\r
              {[null, ...cats].map((c) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={c ?? 'all'}\r
                  type="button"\r
                  data-gm-filter=""\r
                  className="inline-flex items-center gap-[8px] p-[8px_14px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-[color:var(--gm-muted)] cursor-pointer [transition:color_0.2s,background_0.2s,border-color_0.2s]"\r
                  aria-pressed={filter === c}\r
                  data-on={filter === c || undefined}\r
                  onClick={() => setFilter(c)}\r
                >\r
                  {c ?? allLabel}\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:11px] opacity-[0.7]">{c ? images.filter((im) => im.category === c).length : images.length}</span>\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </header>\r
\r
        <ul data-gm-grid="" className="m-0 p-0 list-none [column-count:var(--gm-mobile)] [column-gap:14px]" key={filter ?? 'all'}>\r
          {shown.map(({ im, i }, k) => (\r
            <li key={i} data-gm-item="" className="mb-[14px] [break-inside:avoid]" style={{ '--gm-i': k } as CSSProperties}>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-gm-tile=""\r
                className="relative block w-full p-0 border-0 rounded-[18px] bg-[var(--gm-card)] text-[var(--cg-paper,#ece8df)] [font:inherit] text-left [cursor:zoom-in] overflow-hidden"\r
                aria-label={\`Open \${im.title}\`}\r
                onClick={() => setOpen(i)}\r
              >\r
                <span className="block w-full overflow-hidden" style={{ aspectRatio: \`1 / \${im.ratio ?? 1}\` }}>\r
                  {im.src ? <img data-gm-img="" src={im.src} alt={im.alt ?? im.title} loading="lazy" /> : <Art i={i} ratio={im.ratio ?? 1} color={im.color} />}\r
                </span>\r
                <span\r
                  data-gm-caption="" style={{\r
                    ...(captions === 'always' && { opacity: 1, transform: 'none' }),\r
                    ...(captionStyle === 'plain' && {\r
                      background: 'transparent', padding: 4, textShadow: '0 1px 5px #000',\r
                    }),\r
                  }}\r
                  className="absolute left-[10px] right-[10px] bottom-[10px] flex flex-col gap-[2px] p-[12px_14px] rounded-[12px] bg-[var(--cg-ink,#121210)] opacity-[0] [transform:translateY(12px)] [transition:opacity_0.3s,transform_0.35s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                >\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[font-size:15px] font-semibold">{im.title}</span>\r
                  {im.meta && <span>{im.meta}</span>}\r
                  {im.category && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[color:rgba(236,232,223,0.6)] font-mono [font-size:11px] tracking-[0.08em] uppercase">{im.category}</span>}\r
                </span>\r
              </button>\r
              {im.cta && (\r
                <a href={im.cta.href} style={ctaStyle === 'button' ? {\r
                  display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 10,\r
                  border: '1px solid currentColor', borderRadius: 999, padding: '8px 16px',\r
                  color: 'var(--gm-accent)', textDecoration: 'none',\r
                } : { display: 'inline-block', paddingBlock: 8, color: 'inherit', textDecoration: 'underline' }}>\r
                  {im.cta.label}\r
                  {ctaStyle === 'button' && <span aria-hidden="true">→</span>}\r
                </a>\r
              )}\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
\r
      <dialog\r
        ref={dialogRef}\r
        data-gm-dialog=""\r
        className="w-[min(1000px,100vw_-_32px)] max-w-[none] [max-height:calc(100vh_-_32px)] p-0 [border:1px_solid_var(--gm-line)] rounded-[24px] bg-[var(--gm-card)] text-[color:var(--gm-fg)] overflow-hidden"\r
        aria-label={current?.title}\r
        onClose={() => setOpen(null)}\r
        onClick={(e) => {\r
          if (e.target === e.currentTarget) setOpen(null);\r
        }}\r
        onKeyDown={(e) => {\r
          if (e.key === 'ArrowRight') step(1);\r
          if (e.key === 'ArrowLeft') step(-1);\r
        }}\r
      >\r
        {current && open !== null && (\r
          <div data-gm-view="" className="flex flex-col [animation:gallery-masonry-fade_0.3s]" key={open}>\r
            <div className="w-full [max-height:calc(100vh_-_140px)] overflow-hidden" style={{ aspectRatio: \`1 / \${current.ratio ?? 1}\` }}>\r
              {current.src ? (\r
                <img data-gm-img="" src={current.src} alt={current.alt ?? current.title} />\r
              ) : (\r
                <Art i={open} ratio={current.ratio ?? 1} color={current.color} />\r
              )}\r
            </div>\r
            <div className="flex items-center justify-between gap-[16px] p-[16px_20px]">\r
              <div>\r
                <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:17px] font-semibold">{current.title}</p>\r
                <p className="m-[2px_0_0] text-[color:var(--gm-muted)] [font-size:13px]">\r
                  {current.category && \`\${current.category} · \`}\r
                  {pos + 1} of {shown.length}\r
                </p>\r
              </div>\r
              <div className="flex gap-[8px]">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-gm-nav=""\r
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s]"\r
                  aria-label="Previous picture"\r
                  onClick={() => step(-1)}\r
                >\r
                  ←\r
                </button>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-gm-nav=""\r
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s]"\r
                  aria-label="Next picture"\r
                  onClick={() => step(1)}\r
                >\r
                  →\r
                </button>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-gm-nav=""\r
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s]"\r
                  aria-label="Close"\r
                  onClick={() => setOpen(null)}\r
                >\r
                  ✕\r
                </button>\r
              </div>\r
            </div>\r
          </div>\r
        )}\r
      </dialog>\r
    </section>\r
  );\r
}\r
`;export{e as default};