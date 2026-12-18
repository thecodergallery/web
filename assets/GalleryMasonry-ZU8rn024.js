var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
import './GalleryMasonry.css';\r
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
 * light theme, flat colours. Zero dependencies.\r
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
    <svg className="gallery-masonry__art" viewBox={\`0 0 \${w} \${h}\`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">\r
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
          <circle key={k} cx={w * (0.2 + (k % 4) * 0.2)} cy={h * 0.5 + (Math.floor(k / 4) - 1.5) * w * 0.2} r={w * 0.06} fill={k === 5 || k === 10 ? alt : ink} opacity={k === 5 || k === 10 ? 1 : 0.75} />\r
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
    <section className={\`gallery-masonry \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--gm-mobile': Math.max(1, Math.floor(columns.mobile || 2)), '--gm-desktop': Math.max(1, Math.floor(columns.desktop || 3)), '--gm-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="gallery-masonry__inner">\r
        <header className="gallery-masonry__head">\r
          <div className="gallery-masonry__intro">\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="gallery-masonry__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="gallery-masonry__title">{title}</h2>\r
            {text && <p className="gallery-masonry__text">{text}</p>}\r
          </div>\r
          {filters && cats.length > 1 && (\r
            <div className="gallery-masonry__filters" role="group" aria-label="Filter pictures">\r
              {[null, ...cats].map((c) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={c ?? 'all'}\r
                  type="button"\r
                  className="gallery-masonry__filter"\r
                  aria-pressed={filter === c}\r
                  data-on={filter === c || undefined}\r
                  onClick={() => setFilter(c)}\r
                >\r
                  {c ?? allLabel}\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="gallery-masonry__count">{c ? images.filter((im) => im.category === c).length : images.length}</span>\r
                </button>\r
              ))}\r
            </div>\r
          )}\r
        </header>\r
\r
        <ul className="gallery-masonry__grid" key={filter ?? 'all'}>\r
          {shown.map(({ im, i }, k) => (\r
            <li key={i} className="gallery-masonry__item" style={{ '--gm-i': k } as CSSProperties}>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="gallery-masonry__tile" aria-label={\`Open \${im.title}\`} onClick={() => setOpen(i)}>\r
                <span className="gallery-masonry__frame" style={{ aspectRatio: \`1 / \${im.ratio ?? 1}\` }}>\r
                  {im.src ? <img className="gallery-masonry__img" src={im.src} alt={im.alt ?? im.title} loading="lazy" /> : <Art i={i} ratio={im.ratio ?? 1} color={im.color} />}\r
                </span>\r
                <span className="gallery-masonry__caption" style={{\r
                    ...(captions === 'always' && { opacity: 1, transform: 'none' }),\r
                    ...(captionStyle === 'plain' && {\r
                      background: 'transparent', padding: 4, textShadow: '0 1px 5px #000',\r
                    }),\r
                  }}>\r
                  <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="gallery-masonry__caption-title">{im.title}</span>\r
                  {im.meta && <span>{im.meta}</span>}\r
                  {im.category && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="gallery-masonry__caption-cat">{im.category}</span>}\r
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
        className="gallery-masonry__dialog"\r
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
          <div className="gallery-masonry__view" key={open}>\r
            <div className="gallery-masonry__big" style={{ aspectRatio: \`1 / \${current.ratio ?? 1}\` }}>\r
              {current.src ? <img className="gallery-masonry__img" src={current.src} alt={current.alt ?? current.title} /> : <Art i={open} ratio={current.ratio ?? 1} color={current.color} />}\r
            </div>\r
            <div className="gallery-masonry__bar">\r
              <div>\r
                <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="gallery-masonry__view-title">{current.title}</p>\r
                <p className="gallery-masonry__view-meta">\r
                  {current.category && \`\${current.category} · \`}\r
                  {pos + 1} of {shown.length}\r
                </p>\r
              </div>\r
              <div className="gallery-masonry__controls">\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="gallery-masonry__nav" aria-label="Previous picture" onClick={() => step(-1)}>\r
                  ←\r
                </button>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="gallery-masonry__nav" aria-label="Next picture" onClick={() => step(1)}>\r
                  →\r
                </button>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="gallery-masonry__nav" aria-label="Close" onClick={() => setOpen(null)}>\r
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