var e=`import { useEffect, useRef, useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='gallery-masonry'] {
  --m-a: var(--gm-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='gallery-masonry'][data-theme='light'] {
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-gallery-masonry]{--gm-bg:var(--cg-bg, #0b0b0c);--gm-fg:var(--cg-fg, #f4f4f5);--gm-muted:var(--cg-muted, #a3a3ab);--gm-line:var(--cg-border, #2f2f35);--gm-card:var(--cg-card, #232328);--gm-soft:rgba(244, 244, 245,0.06)}
[data-gallery-masonry][data-theme='light']{--gm-bg:var(--cg-bg, #f0f0ef);--gm-fg:var(--cg-fg, #101011);--gm-muted:var(--cg-muted, #57575c);--gm-line:var(--cg-border, #d2d2d1);--gm-card:var(--cg-card, #ffffff);--gm-soft:rgba(16,16,17,0.05)}
[data-gm-filter]{font:inherit;font-size:14px}
[data-gm-filter]:hover{color:var(--gm-fg)}
[data-gm-filter][data-on]{border-color:var(--gm-accent);background:var(--gm-accent);color: var(--cg-on-accent, oklch(from var(--gm-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-gm-filter]:focus-visible{outline:2px solid var(--cg-focus,var(--gm-fg));outline-offset:2px}
[data-gm-item]{animation:gallery-masonry-in 0.55s cubic-bezier(0.2,0.8,0.2,1) backwards;animation-delay:calc(var(--gm-i) * 50ms)}
@keyframes gallery-masonry-in{from{opacity:0;transform:translateY(16px) scale(0.98)}to{opacity:1;transform:none}}
[data-gm-tile]:focus-visible{outline:2px solid var(--cg-focus,var(--gm-fg));outline-offset:3px}
[data-gm-art],[data-gm-img]{display:block;width:100%;height:100%;object-fit:cover;transition:transform 0.7s cubic-bezier(0.2,0.8,0.2,1)}
[data-gm-tile]:hover [data-gm-art],[data-gm-tile]:hover [data-gm-img]{transform:scale(1.05)}
[data-gm-tile]:hover [data-gm-caption],[data-gm-tile]:focus-visible [data-gm-caption]{opacity:1;transform:none}
[data-gm-dialog]::backdrop{background:rgba(10,10,9,0.82)}
[data-gm-dialog][open]{animation:gallery-masonry-pop 0.35s cubic-bezier(0.2,0.8,0.2,1)}
@keyframes gallery-masonry-pop{from{opacity:0;transform:scale(0.96)}to{opacity:1;transform:none}}
@keyframes gallery-masonry-fade{from{opacity:0}to{opacity:1}}
[data-gm-nav]{font:inherit;font-size:15px}
[data-gm-nav]:hover{background:var(--gm-soft)}
[data-gm-nav]:focus-visible{outline:2px solid var(--cg-focus,var(--gm-fg));outline-offset:2px}
@container (min-width:760px){[data-gm-grid]{column-count:var(--gm-desktop);column-gap:18px}[data-gm-item]{margin-bottom:18px}[data-gm-head]{flex-direction:row;align-items:flex-end;justify-content:space-between}[data-gm-filters]{justify-content:flex-end}}
@media (prefers-reduced-motion:reduce){[data-gm-item],[data-gm-dialog][open],[data-gm-view]{animation:none}[data-gm-art],[data-gm-img],[data-gm-caption]{transition:none}}\`;

/**
 * GalleryMasonry — a portfolio or photo gallery section. Pictures of any
 * shape fall into a masonry grid, category pills filter them with a soft
 * staggered fade, and a click opens the picture full size with arrows and
 * keyboard keys to move through them. Sizes itself to its own width. Dark or
 * light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const PALETTE = ['#c9c9cc', '#c9c9cc', '#f4f4f5', '#a9a9b0', '#e4e4e2', '#8f8f98', '#2a2a2f'];

/** The shape of a picture's frame. A photo without a ratio keeps its own shape; 4:3 holds its place while it loads. */
const frameOf = (im) => (im.src && !im.ratio ? undefined : { aspectRatio: \`1 / \${im.ratio ?? 1}\` });
const photoOf = (im) => (im.ratio ? undefined : { height: 'auto', aspectRatio: 'auto 4 / 3' });

/** A flat stand-in artwork, so the gallery looks finished before you add photos. */
function Art({ i, ratio, color }) {
  const w = 300;
  const h = Math.round(w * ratio);
  const bg = color || PALETTE[i % PALETTE.length];
  const dark = bg === '#2a2a2f';
  const ink = dark ? '#f4f4f5' : '#101011';
  const alt = PALETTE[(i + 3) % PALETTE.length];
  const kind = i % 4;
  return (
    <svg data-gm-art="" viewBox={\`0 0 \${w} \${h}\`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width={w} height={h} fill={bg} />
      {kind === 0 && (
        <>
          <circle cx={w * 0.68} cy={h * 0.34} r={w * 0.17} fill={alt === bg ? ink : alt} />
          <path
            d={\`M0 \${h * 0.72} Q \${w * 0.3} \${h * 0.55} \${w * 0.55} \${h * 0.7} T \${w} \${h * 0.64} V \${h} H 0 Z\`}
            fill={ink}
            opacity="0.85"
          />
        </>
      )}
      {kind === 1 &&
        [0, 1, 2].map((k) => (
          <path
            key={k}
            d={\`M\${w * (0.18 + k * 0.24)} \${h} V \${h * 0.5} a \${w * 0.1} \${w * 0.1} 0 0 1 \${w * 0.2} 0 V \${h}\`}
            fill={k === 1 ? alt : 'none'}
            stroke={ink}
            strokeWidth="3"
            opacity={k === 1 ? 1 : 0.7}
          />
        ))}
      {kind === 2 &&
        Array.from({ length: 6 }, (_, k) => (
          <rect
            key={k}
            x={0}
            y={(h / 6) * k}
            width={w}
            height={h / 12}
            fill={k % 2 ? alt : ink}
            opacity={k % 2 ? 1 : 0.12}
          />
        ))}
      {kind === 2 && <circle cx={w / 2} cy={h / 2} r={w * 0.22} fill={bg} stroke={ink} strokeWidth="3" />}
      {kind === 3 &&
        Array.from({ length: 16 }, (_, k) => (
          <circle
            key={k}
            cx={w * (0.2 + (k % 4) * 0.2)}
            cy={h * 0.5 + (Math.floor(k / 4) - 1.5) * w * 0.2}
            r={w * 0.06}
            fill={k === 5 || k === 10 ? alt : ink}
            opacity={k === 5 || k === 10 ? 1 : 0.75}
          />
        ))}
    </svg>
  );
}

/** @param {Record<string, any>} props */
export default function GalleryMasonry({
  eyebrow = 'Our work',
  title = 'Spaces we have built.',
  text = 'A few of our favourite projects from the last two years. Click any picture to see it bigger.',
  columns = {},
  ctaStyle = 'link',
  captionStyle = 'box',
  captions = 'hover',
  images = [
    { title: 'Oak kitchen with island', category: 'Kitchens', ratio: 1.3 },
    { title: 'Garden room and deck', category: 'Outdoor', ratio: 0.8 },
    { title: 'Open-plan living room', category: 'Living', ratio: 1 },
    { title: 'Two-tone galley kitchen', category: 'Kitchens', ratio: 0.75 },
    { title: 'Reading nook', category: 'Living', ratio: 1.4 },
    { title: 'Stone patio and fire pit', category: 'Outdoor', ratio: 1.1 },
    { title: 'Walk-in pantry', category: 'Kitchens', ratio: 1 },
    { title: 'Sunroom extension', category: 'Living', ratio: 0.85 },
    { title: 'Covered porch', category: 'Outdoor', ratio: 1.25 },
    { title: 'Family kitchen refit', category: 'Kitchens', ratio: 0.9 },
  ],
  filters = true,
  allLabel = 'All',
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
}) {
  const [filter, setFilter] = useState(null);
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);

  const cats = Array.from(new Set(images.map((im) => im.category).filter(Boolean)));
  const shown = images.map((im, i) => ({ im, i })).filter(({ im }) => !filter || im.category === filter);
  const pos = open === null ? -1 : shown.findIndex((s) => s.i === open);

  // <dialog> opens in the browser's top layer, above everything on the page
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
    if (open === null) return;
    // The page behind stays put while a picture is open.
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    return () => {
      page.style.overflow = before;
    };
  }, [open]);

  const step = (by) => {
    if (pos < 0 || !shown.length) return;
    setOpen(shown[(pos + by + shown.length) % shown.length].i);
  };

  const current = open !== null ? images[open] : null;

  return (
    <section
      id={id}
      data-mech="gallery-masonry"
      data-gallery-masonry=""
      className={\`[container-type:inline-size] bg-[var(--gm-bg)] text-[color:var(--gm-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--gm-mobile': Math.max(1, Math.floor(columns.mobile || 2)),
        '--gm-desktop': Math.max(1, Math.floor(columns.desktop || 3)),
        '--gm-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div
        key={open}
        className="[animation:gallery-masonry-fade_0.3s] motion-reduce:[animation:none] max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]"
      >
        <header data-gm-head="" className="flex flex-col gap-[24px] mb-[clamp(32px,5cqi,56px)]">
          <div className="flex flex-col items-start gap-[16px] max-w-[640px]">
            {eyebrow && (
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="[font-size:13px] text-[color:var(--gm-muted)]"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              className="m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]"
            >
              {title}
            </h2>
            {text && (
              <p className="max-w-[30em] m-0 text-[color:var(--gm-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">
                {text}
              </p>
            )}
          </div>
          {filters && cats.length > 1 && (
            <div data-gm-filters="" className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter pictures">
              {[null, ...cats].map((c) => (
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  key={c ?? 'all'}
                  type="button"
                  data-gm-filter=""
                  className="inline-flex items-center gap-[8px] p-[8px_14px] [border:1px_solid_var(--gm-line)] rounded-[10px] bg-transparent text-[color:var(--gm-muted)] cursor-pointer [transition:color_0.2s,background_0.2s,border-color_0.2s]"
                  aria-pressed={filter === c}
                  data-on={filter === c || undefined}
                  onClick={() => setFilter(c)}
                >
                  {c ?? allLabel}
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="[font-family:var(--cg-font-mono,var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace))] [font-size:13px] opacity-[0.9]"
                  >
                    {c ? images.filter((im) => im.category === c).length : images.length}
                  </span>
                </button>
              ))}
            </div>
          )}
        </header>

        <ul
          data-gm-grid=""
          className="m-0 p-0 list-none [column-count:var(--gm-mobile)] [column-gap:14px]"
          key={filter ?? 'all'}
        >
          {shown.map(({ im, i }, k) => (
            <li key={i} data-gm-item="" className="mb-[14px] [break-inside:avoid]" style={{ '--gm-i': k }}>
              <button
                data-m="slab"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                type="button"
                data-gm-tile=""
                className="relative block w-full p-0 border-0 rounded-[16px] bg-[var(--gm-card)] text-[var(--cg-paper,#f4f4f5)] [font:inherit] text-left [cursor:zoom-in] overflow-hidden"
                aria-label={\`Open \${im.title}\`}
                onClick={() => setOpen(i)}
              >
                <span className="block w-full overflow-hidden" style={frameOf(im)}>
                  {im.src ? (
                    <img data-gm-img="" src={im.src} alt={im.alt ?? im.title} style={photoOf(im)} loading="lazy" />
                  ) : (
                    <Art i={i} ratio={im.ratio ?? 1} color={im.color} />
                  )}
                </span>
                <span
                  data-gm-caption=""
                  style={{
                    ...(captions === 'always' && { opacity: 1, transform: 'none' }),
                    ...(captionStyle === 'plain' && {
                      inset: 'auto 0 0',
                      maxHeight: '100%',
                      borderRadius: 0,
                      padding: 'clamp(18px, 5cqi, 56px) clamp(10px, 2.4cqi, 16px) clamp(8px, 2cqi, 14px)',
                      background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.78) 60%)',
                    }),
                  }}
                  className="absolute left-[clamp(6px,1.6cqi,10px)] right-[clamp(6px,1.6cqi,10px)] bottom-[clamp(6px,1.6cqi,10px)] box-border [max-height:calc(100%_-_12px)] overflow-hidden flex flex-col [&>*]:flex-none gap-[2px] p-[clamp(7px,2cqi,12px)_clamp(9px,2.4cqi,14px)] rounded-[10px] bg-[var(--cg-ink,#101011)] text-[color:var(--cg-paper,#f4f4f5)] opacity-[0] [transform:translateY(12px)] [transition:opacity_0.3s,transform_0.35s_cubic-bezier(0.2,0.8,0.2,1)]"
                >
                  <span
                    style={{
                      fontFamily:
                        'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                    }}
                    className="[font-size:clamp(15px,2.4cqi,17px)] leading-[1.3] font-semibold"
                  >
                    {im.title}
                  </span>
                  {im.meta && <span className="[font-size:13px]">{im.meta}</span>}
                  {im.category && (
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      className="[color:rgba(244,244,245,0.8)] [font-size:13px] "
                    >
                      {im.category}
                    </span>
                  )}
                </span>
              </button>
              {im.cta && (
                <a
                  href={im.cta.href}
                  style={
                    ctaStyle === 'button'
                      ? {
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 10,
                          marginTop: 10,
                          border: '1px solid currentColor',
                          borderRadius: 999,
                          padding: '8px 16px',
                          color: 'var(--gm-accent)',
                          textDecoration: 'none',
                        }
                      : { display: 'inline-block', paddingBlock: 8, color: 'inherit', textDecoration: 'underline' }
                  }
                >
                  {im.cta.label}
                  {ctaStyle === 'button' && <span aria-hidden="true">→</span>}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        data-gm-dialog=""
        className="m-auto w-[min(1000px,100vw_-_32px)] max-w-[none] [max-height:calc(100vh_-_32px)] p-0 [border:1px_solid_var(--gm-line)] rounded-[16px] bg-[var(--gm-card)] text-[color:var(--gm-fg)] overflow-hidden"
        aria-label={current?.title}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        {current && open !== null && (
          <div data-m="drop" data-gm-view="" className="flex flex-col">
            <div className="w-full [max-height:calc(100vh_-_140px)] overflow-hidden" style={frameOf(current)}>
              {current.src ? (
                <img
                  data-gm-img=""
                  src={current.src}
                  alt={current.alt ?? current.title}
                  style={
                    current.ratio
                      ? undefined
                      : { height: 'auto', maxHeight: 'calc(100vh - 140px)', objectFit: 'contain' }
                  }
                />
              ) : (
                <Art i={open} ratio={current.ratio ?? 1} color={current.color} />
              )}
            </div>
            <div className="flex items-center justify-between gap-[16px] p-[16px_20px]">
              <div>
                <p
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  className="m-0 [font-size:17px] font-semibold"
                >
                  {current.title}
                </p>
                <p className="m-[2px_0_0] text-[color:var(--gm-muted)] [font-size:13px]">
                  {current.category && \`\${current.category} · \`}
                  {pos + 1} of {shown.length}
                  {current.meta && \` · \${current.meta}\`}
                </p>
              </div>
              <div className="flex gap-[8px]">
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="button"
                  data-gm-nav=""
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s]"
                  aria-label="Previous picture"
                  onClick={() => step(-1)}
                >
                  ←
                </button>
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="button"
                  data-gm-nav=""
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s]"
                  aria-label="Next picture"
                  onClick={() => step(1)}
                >
                  →
                </button>
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="button"
                  data-gm-nav=""
                  className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--gm-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s]"
                  aria-label="Close"
                  onClick={() => setOpen(null)}
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
      <style>{mech}</style>
    </section>
  );
}
`;export{e as default};