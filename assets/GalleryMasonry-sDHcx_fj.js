var e=`import { useEffect, useRef, useState } from 'react';
import './GalleryMasonry.css';

/**
 * GalleryMasonry — a portfolio or photo gallery section. Pictures of any
 * shape fall into a masonry grid, category pills filter them with a soft
 * staggered fade, and a click opens the picture full size with arrows and
 * keyboard keys to move through them. Sizes itself to its own width. Dark or
 * light theme, flat colours. Zero dependencies.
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
    <svg
      className="gallery-masonry__art"
      viewBox={\`0 0 \${w} \${h}\`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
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
      className={\`gallery-masonry \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--gm-mobile': Math.max(1, Math.floor(columns.mobile || 2)),
        '--gm-desktop': Math.max(1, Math.floor(columns.desktop || 3)),
        '--gm-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="gallery-masonry__inner">
        <header className="gallery-masonry__head">
          <div className="gallery-masonry__intro">
            {eyebrow && (
              <span
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                className="gallery-masonry__eyebrow"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              className="gallery-masonry__title"
            >
              {title}
            </h2>
            {text && <p className="gallery-masonry__text">{text}</p>}
          </div>
          {filters && cats.length > 1 && (
            <div className="gallery-masonry__filters" role="group" aria-label="Filter pictures">
              {[null, ...cats].map((c) => (
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  key={c ?? 'all'}
                  type="button"
                  className="gallery-masonry__filter"
                  aria-pressed={filter === c}
                  data-on={filter === c || undefined}
                  onClick={() => setFilter(c)}
                >
                  {c ?? allLabel}
                  <span
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    className="gallery-masonry__count"
                  >
                    {c ? images.filter((im) => im.category === c).length : images.length}
                  </span>
                </button>
              ))}
            </div>
          )}
        </header>

        <ul className="gallery-masonry__grid" key={filter ?? 'all'}>
          {shown.map(({ im, i }, k) => (
            <li key={i} className="gallery-masonry__item" style={{ '--gm-i': k }}>
              <button
                data-m="slab"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                type="button"
                className="gallery-masonry__tile"
                aria-label={\`Open \${im.title}\`}
                onClick={() => setOpen(i)}
              >
                <span className="gallery-masonry__frame" style={frameOf(im)}>
                  {im.src ? (
                    <img
                      className="gallery-masonry__img"
                      src={im.src}
                      alt={im.alt ?? im.title}
                      style={photoOf(im)}
                      loading="lazy"
                    />
                  ) : (
                    <Art i={i} ratio={im.ratio ?? 1} color={im.color} />
                  )}
                </span>
                <span
                  className="gallery-masonry__caption"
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
                >
                  <span
                    style={{
                      fontFamily:
                        'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                    }}
                    className="gallery-masonry__caption-title"
                  >
                    {im.title}
                  </span>
                  {im.meta && <span>{im.meta}</span>}
                  {im.category && (
                    <span
                      style={{
                        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                      }}
                      className="gallery-masonry__caption-cat"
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
        className="gallery-masonry__dialog"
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
          <div data-m="drop" className="gallery-masonry__view">
            <div className="gallery-masonry__big" key={open} style={frameOf(current)}>
              {current.src ? (
                <img
                  className="gallery-masonry__img"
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
            <div className="gallery-masonry__bar">
              <div>
                <p
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  className="gallery-masonry__view-title"
                >
                  {current.title}
                </p>
                <p className="gallery-masonry__view-meta">
                  {current.category && \`\${current.category} · \`}
                  {pos + 1} of {shown.length}
                  {current.meta && \` · \${current.meta}\`}
                </p>
              </div>
              <div className="gallery-masonry__controls">
                <button
                  data-m="key"
                  style={{
                    fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                  }}
                  type="button"
                  className="gallery-masonry__nav"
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
                  className="gallery-masonry__nav"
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
                  className="gallery-masonry__nav"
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
    </section>
  );
}
`;export{e as default};