var e=`import { useState } from 'react';
import './BlogGrid.css';

/**
 * BlogGrid — a blog section. Your newest article as a large feature card,
 * the rest in a grid, and category pills that filter the list with a short
 * staggered fade. Covers can be your own pictures or drawn flat covers with
 * a bold shape per post. Sizes itself to its own width. Dark or light theme,
 * flat colours. Zero dependencies.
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
  if (post.image) return <img className="blog-grid__image" src={post.image} alt="" loading="lazy" />;
  return (
    <div data-m="flap" className="blog-grid__art" data-shape={SHAPES[index % SHAPES.length]} aria-hidden="true">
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
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
      className="blog-grid__meta"
    >
      {p.category && <span className="blog-grid__cat">{p.category}</span>}
      {p.date && <span>{p.date}</span>}
      {p.readTime && <span>{p.readTime}</span>}
    </span>
  );

  return (
    <section
      id={id}
      data-mech="blog-grid"
      className={\`blog-grid \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--bl-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <div className="blog-grid__inner">
        <header className="blog-grid__head">
          <div>
            {eyebrow && (
              <span
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                className="blog-grid__eyebrow"
              >
                {eyebrow}
              </span>
            )}
            <h2
              style={{
                fontFamily:
                  'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
              }}
              className="blog-grid__title"
            >
              {title}
            </h2>
            {text && <p className="blog-grid__text">{text}</p>}
          </div>
          {allLabel && (
            <a data-m="note" className="blog-grid__all" href={allHref}>
              {allLabel}
              <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        {filters && cats.length > 1 && (
          <div className="blog-grid__filters" role="group" aria-label="Filter by category">
            {['All', ...cats].map((c) => (
              <button
                data-m="key"
                style={{
                  fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                }}
                key={c}
                type="button"
                className="blog-grid__pill"
                aria-pressed={c === cat}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <div className="blog-grid__body" key={cat}>
          {big && (
            <a
              data-m="slab"
              className="blog-grid__feature"
              href={big.p.href ?? '#'}
              style={{ '--t': big.p.color ?? TONES[big.i % TONES.length], '--n': 0 }}
            >
              <div data-m="cover" className="blog-grid__cover">
                <Cover post={big.p} index={big.i} />
              </div>
              <div className="blog-grid__feature-body">
                {meta(big.p)}
                <h3
                  style={{
                    fontFamily:
                      'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                  }}
                  className="blog-grid__feature-title"
                >
                  {big.p.title}
                </h3>
                {big.p.excerpt && <p className="blog-grid__excerpt">{big.p.excerpt}</p>}
                {big.p.author && (
                  <span className="blog-grid__author">
                    <i>{initials(big.p.author)}</i>
                    {big.p.author}
                  </span>
                )}
              </div>
            </a>
          )}
          {grid.length > 0 && (
            <ul className="blog-grid__list">
              {grid.map(({ p, i }, k) => (
                <li
                  key={i}
                  className="blog-grid__item"
                  style={{ '--t': p.color ?? TONES[i % TONES.length], '--n': k + 1 }}
                >
                  <a data-m="slab" className="blog-grid__card" href={p.href ?? '#'}>
                    <div data-m="cover" className="blog-grid__cover">
                      <Cover post={p} index={i} />
                    </div>
                    {meta(p)}
                    <h3
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      className="blog-grid__card-title"
                    >
                      {p.title}
                    </h3>
                    <span className="blog-grid__read">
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
    </section>
  );
}
`;export{e as default};