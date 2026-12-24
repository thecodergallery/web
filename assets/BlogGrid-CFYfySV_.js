var e=`import { useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='blog-grid'] {
  --m-a: var(--bl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='blog-grid'][data-theme='light'] {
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
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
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

const STYLES = \`[data-blog-grid]{--bl-bg:var(--cg-bg, #0b0b0c);--bl-fg:var(--cg-fg, #f4f4f5);--bl-muted:var(--cg-muted, #a3a3ab);--bl-line:var(--cg-border, #2f2f35);--bl-card:var(--cg-card, #232328)}
[data-blog-grid][data-theme='light']{--bl-bg:var(--cg-bg, #f0f0ef);--bl-fg:var(--cg-fg, #101011);--bl-muted:var(--cg-muted, #57575c);--bl-line:var(--cg-border, #d2d2d1);--bl-card:var(--cg-card, #ffffff)}
[data-bl-all] span{transition:transform 0.25s}
[data-bl-all]:hover span{transform:translateX(5px)}
[data-bl-pill]{font:inherit;font-size:14px}
[data-bl-pill]:hover{border-color:var(--bl-accent)}
[data-bl-pill][aria-pressed='true']{border-color:var(--bl-accent);background:var(--bl-accent);color: var(--cg-on-accent, oklch(from var(--bl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0))}
[data-bl-pill]:focus-visible{outline:2px solid var(--bl-fg);outline-offset:2px}
[data-bl-feature],[data-bl-item]{animation:blog-grid-in 0.5s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(var(--n) * 60ms)}
@keyframes blog-grid-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
[data-bl-author] i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--t);color:var(--cg-ink, #101011);font-size:13px;font-style:normal;font-weight:700}
[data-bl-feature]:hover [data-bl-art],[data-bl-card]:hover [data-bl-art],[data-bl-feature]:hover [data-bl-image],[data-bl-card]:hover [data-bl-image]{transform:scale(1.05)}
[data-bl-art] b{position:absolute;left:7%;bottom:2%;color:var(--cg-ink, #101011);font-size:clamp(64px,14cqi,150px);font-weight:700;line-height:1;letter-spacing:-0.06em;opacity:0.85}
[data-bl-art] i{position:absolute;background:var(--cg-ink, #101011);opacity:0.12}
[data-bl-art][data-shape='circle'] i:nth-child(1){width:56%;aspect-ratio:1;right:-10%;top:-18%;border-radius:50%}
[data-bl-art][data-shape='circle'] i:nth-child(2){width:22%;aspect-ratio:1;right:30%;bottom:14%;border-radius:50%;opacity:0.2}
[data-bl-art][data-shape='arch'] i:nth-child(1){width:40%;height:80%;right:10%;bottom:0;border-radius:999px 999px 0 0}
[data-bl-art][data-shape='arch'] i:nth-child(2){width:20%;height:46%;right:20%;bottom:0;border-radius:10px 10px 0 0;opacity:0.2}
[data-bl-art][data-shape='stripes'] i{left:0;right:0;height:9%}
[data-bl-art][data-shape='stripes'] i:nth-child(1){top:14%}
[data-bl-art][data-shape='stripes'] i:nth-child(2){top:32%}
[data-bl-art][data-shape='stripes'] i:nth-child(3){top:50%}
[data-bl-art][data-shape='grid'] i{width:18%;aspect-ratio:1;border-radius:22%}
[data-bl-art][data-shape='grid'] i:nth-child(1){right:8%;top:12%}
[data-bl-art][data-shape='grid'] i:nth-child(2){right:30%;top:12%;opacity:0.2}
[data-bl-art][data-shape='grid'] i:nth-child(3){right:8%;top:46%;opacity:0.2}
[data-bl-art][data-shape='half'] i:nth-child(1){width:70%;aspect-ratio:1;right:-20%;bottom:-35%;border-radius:50%}
[data-bl-art][data-shape='half'] i:nth-child(2){width:46%;aspect-ratio:1;right:-8%;bottom:-23%;border-radius:50%;opacity:0.18}
[data-bl-cat]::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--t)}
[data-bl-card]:hover [data-bl-card-title]{background-size:100% 1px}
[data-bl-read] span{transition:transform 0.25s}
[data-bl-card]:hover [data-bl-read] span{transform:translateX(5px)}
[data-bl-feature]:focus-visible,[data-bl-card]:focus-visible{outline:2px solid var(--cg-focus,var(--bl-fg));outline-offset:4px;border-radius:18px}
@container (min-width:640px){[data-bl-list]{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (min-width:900px){[data-bl-feature]{grid-template-columns:minmax(0,1.15fr) minmax(0,0.85fr)}[data-bl-list]{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){[data-bl-feature],[data-bl-item]{animation:none}[data-bl-art],[data-bl-image],[data-bl-card-title]{transition:none}}
[data-blog-grid] h2, [data-blog-grid] h3 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 600; line-height: 1.05;}
[data-blog-grid] h2 {letter-spacing: -.055em;}\`;

/**
 * BlogGrid — a blog section. Your newest article as a large feature card,
 * the rest in a grid, and category pills that filter the list with a short
 * staggered fade. Covers can be your own pictures or drawn flat covers with
 * a bold shape per post. Sizes itself to its own width. Dark or light theme,
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const TONES = ['#c9c9cc', '#a9a9b0', '#e4e4e2', '#8f8f98', '#b7b7bd', '#d6d6d3'];
const SHAPES = ['circle', 'arch', 'stripes', 'grid', 'half'];
const initials = (name) =>
  name
    .split(/\\s+/)
    .filter((w) => /^[\\p{L}\\p{N}]/u.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

function Cover({ post, index }) {
  if (post.image)
    return (
      <img
        data-bl-image=""
        className="block w-full h-full object-cover [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
        src={post.image}
        alt=""
        loading="lazy"
      />
    );
  return (
    <div
      data-m="flap"
      data-bl-art=""
      className="absolute inset-0 [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
      data-shape={SHAPES[index % SHAPES.length]}
      aria-hidden="true"
    >
      <i />
      <i />
      <i />
      <b>{(post.category ?? post.title).charAt(0)}</b>
    </div>
  );
}

/** @param {Record<string, any>} props */
export default function BlogGrid({
  eyebrow = 'Journal',
  title = 'Notes from the studio.',
  text = 'Short, practical pieces on design, code and running a small team.',
  posts = [
    {
      title: 'The hero section is too long. Here’s how to cut it.',
      excerpt: 'Most visitors decide in a few seconds. We tested twelve hero layouts and kept the three that worked.',
      category: 'Design',
      date: 'Dec 11, 2026',
      readTime: '7 min',
      author: 'Maya Okafor',
      href: '#',
    },
    {
      title: 'Five checkout fixes that pay for themselves',
      category: 'Growth',
      date: 'Dec 4, 2026',
      readTime: '5 min',
      author: 'Theo Lindqvist',
      href: '#',
    },
    {
      title: 'Motion that helps instead of shows off',
      category: 'Design',
      date: 'Nov 27, 2026',
      readTime: '6 min',
      author: 'Priya Raman',
      href: '#',
    },
    {
      title: 'Shipping a design system with two people',
      category: 'Engineering',
      date: 'Nov 20, 2026',
      readTime: '9 min',
      author: 'Theo Lindqvist',
      href: '#',
    },
    {
      title: 'How we price fixed-scope projects',
      category: 'Studio',
      date: 'Nov 13, 2026',
      readTime: '4 min',
      author: 'Maya Okafor',
      href: '#',
    },
    {
      title: 'Container queries changed how we build sections',
      category: 'Engineering',
      date: 'Nov 6, 2026',
      readTime: '8 min',
      author: 'Leo Hart',
      href: '#',
    },
    {
      title: 'What a good brief looks like',
      category: 'Studio',
      date: 'Oct 30, 2026',
      readTime: '5 min',
      author: 'Priya Raman',
      href: '#',
    },
  ],
  filters = true,
  feature = true,
  allLabel = 'All articles',
  allHref = '#',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
}) {
  const cats = Array.from(new Set(posts.map((p) => p.category).filter((c) => Boolean(c))));
  const [cat, setCat] = useState('All');
  const shown = posts.map((p, i) => ({ p, i })).filter(({ p }) => cat === 'All' || p.category === cat);
  const [first, ...rest] = shown;
  const big = feature && first ? first : null;
  const grid = big ? rest : shown;

  const meta = (p) => (
    <span
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
      className="flex flex-wrap items-center gap-[6px_14px] [font-size:13px] text-[color:var(--bl-muted)]"
    >
      {p.category && (
        <span data-bl-cat="" className="inline-flex items-center gap-[7px] text-[color:var(--bl-fg)]">
          {p.category}
        </span>
      )}
      {p.date && <span>{p.date}</span>}
      {p.readTime && <span>{p.readTime}</span>}
    </span>
  );

  return (
    <section
      id={id}
      data-mech="blog-grid"
      data-blog-grid=""
      className={\`[container-type:inline-size] bg-[var(--bl-bg)] text-[color:var(--bl-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--bl-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header className="flex flex-wrap items-end justify-between gap-[20px] mb-[28px]">
          <div>
            {eyebrow && (
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="[font-size:13px] text-[color:var(--bl-muted)]"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              className="max-w-[12em] m-[18px_0_0] [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-none tracking-[-0.04em]"
            >
              {title}
            </h2>
            {text && (
              <p className="max-w-[28em] m-[16px_0_0] text-[color:var(--bl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">
                {text}
              </p>
            )}
          </div>
          {allLabel && (
            <a
              data-m="note"
              data-bl-all=""
              className="inline-flex items-center gap-[10px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--bl-fg)_68%,var(--bl-accent)))] [font-size:15px] font-semibold no-underline"
              href={allHref}
            >
              {allLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        {filters && cats.length > 1 && (
          <div
            className="flex flex-wrap gap-[8px] mb-[clamp(24px,3cqi,36px)]"
            role="group"
            aria-label="Filter by category"
          >
            {['All', ...cats].map((c) => (
              <button
                data-m="key"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                key={c}
                type="button"
                data-bl-pill=""
                className="p-[8px_16px] [border:1px_solid_var(--bl-line)] rounded-[10px] bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                aria-pressed={c === cat}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-[clamp(20px,3cqi,32px)]" key={cat}>
          {big && (
            <a
              data-m="slab"
              data-bl-feature=""
              className="grid gap-[clamp(20px,3cqi,40px)] p-[clamp(14px,2cqi,20px)] [border:1px_solid_var(--bl-line)] rounded-[16px] bg-[var(--bl-card)] text-inherit no-underline"
              href={big.p.href ?? '#'}
              style={{ '--t': big.p.color ?? TONES[big.i % TONES.length], '--n': 0 }}
            >
              <div data-m="cover" className="relative aspect-[16/10] rounded-[16px] bg-[var(--t)] overflow-hidden">
                <Cover post={big.p} index={big.i} />
              </div>
              <div className="flex flex-col justify-center gap-[16px] p-[4px_6px_10px]">
                {meta(big.p)}
                <h3
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  className="m-0 [font-size:clamp(1.6rem,3.6cqi,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
                >
                  {big.p.title}
                </h3>
                {big.p.excerpt && (
                  <p className="max-w-[32em] m-0 text-[color:var(--bl-muted)] [font-size:16px] leading-[1.55]">
                    {big.p.excerpt}
                  </p>
                )}
                {big.p.author && (
                  <span data-bl-author="" className="flex items-center gap-[10px] [font-size:14px]">
                    <i>{initials(big.p.author)}</i>
                    {big.p.author}
                  </span>
                )}
              </div>
            </a>
          )}
          {grid.length > 0 && (
            <ul
              data-bl-list=""
              className="grid grid-cols-[minmax(0,1fr)] gap-[clamp(20px,3cqi,32px)] m-0 p-0 list-none"
            >
              {grid.map(({ p, i }, k) => (
                <li key={i} data-bl-item="" style={{ '--t': p.color ?? TONES[i % TONES.length], '--n': k + 1 }}>
                  <a
                    data-m="slab"
                    data-bl-card=""
                    className="flex flex-col gap-[14px] h-full text-inherit no-underline"
                    href={p.href ?? '#'}
                  >
                    <div
                      data-m="cover"
                      className="relative aspect-[16/10] rounded-[16px] bg-[var(--t)] overflow-hidden"
                    >
                      <Cover post={p} index={i} />
                    </div>
                    {meta(p)}
                    <h3
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      data-bl-card-title=""
                      className="m-0 [font-size:20px] font-semibold leading-[1.25] tracking-[-0.02em] [background-image:var(--cg-decoration,linear-gradient(currentColor,currentColor))] [background-repeat:no-repeat] [background-position:0_100%] [background-size:0_1px] [transition:background-size_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
                    >
                      {p.title}
                    </h3>
                    <span
                      data-bl-read=""
                      className="inline-flex items-center gap-[8px] mt-[auto] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--bl-fg)_68%,var(--bl-accent)))] [font-size:14px] font-semibold"
                    >
                      Read
                      <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <style>{mech}</style>
    </section>
  );
}
`;export{e as default};