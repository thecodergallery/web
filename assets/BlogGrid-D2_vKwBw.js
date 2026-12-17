var e=`import { useState, type CSSProperties } from 'react';\r
import './BlogGrid.css';\r
\r
export interface Post {\r
  title: string;\r
  excerpt?: string;\r
  category?: string;\r
  date?: string;\r
  /** Such as 6 min. */\r
  readTime?: string;\r
  author?: string;\r
  /** Cover picture. Without it the card draws a flat cover in \`color\`. */\r
  image?: string;\r
  color?: string;\r
  href?: string;\r
}\r
\r
/**\r
 * BlogGrid — a blog section. Your newest article as a large feature card,\r
 * the rest in a grid, and category pills that filter the list with a short\r
 * staggered fade. Covers can be your own pictures or drawn flat covers with\r
 * a bold shape per post. Sizes itself to its own width. Dark or light theme,\r
 * flat colours. Zero dependencies.\r
 */\r
export interface BlogGridProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The articles, newest first: { title, excerpt?, category?, date?, readTime?, author?, image?, color?, href? }. */\r
  posts?: Post[];\r
  /** Show category pills. */\r
  filters?: boolean;\r
  /** Show the first article as a large card. */\r
  feature?: boolean;\r
  /** Link beside the heading. Empty hides it. */\r
  allLabel?: string;\r
  allHref?: string;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the pills and links. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const TONES = ['#D98E6E', '#8FA3B8', '#D9C27A', '#A99BC4', '#9BB8B0', '#C9B8A6'];\r
const SHAPES = ['circle', 'arch', 'stripes', 'grid', 'half'] as const;\r
const initials = (name: string) =>\r
  name\r
    .split(/\\s+/)\r
    .filter(Boolean)\r
    .slice(0, 2)\r
    .map((w) => w[0]!.toUpperCase())\r
    .join('');\r
\r
function Cover({ post, index }: { post: Post; index: number }) {\r
  if (post.image) return <img className="blog-grid__image" src={post.image} alt="" loading="lazy" />;\r
  return (\r
    <div className="blog-grid__art" data-shape={SHAPES[index % SHAPES.length]} aria-hidden="true">\r
      <i />\r
      <i />\r
      <i />\r
      <b>{(post.category ?? post.title).charAt(0)}</b>\r
    </div>\r
  );\r
}\r
\r
export default function BlogGrid({\r
  eyebrow = 'Journal',\r
  title = 'Notes from the studio.',\r
  text = 'Short, practical pieces on design, code and running a small team.',\r
  posts = [\r
    {\r
      title: 'The hero section is too long. Here’s how to cut it.',\r
      excerpt: 'Most visitors decide in a few seconds. We tested twelve hero layouts and kept the three that worked.',\r
      category: 'Design',\r
      date: 'Dec 11, 2026',\r
      readTime: '7 min',\r
      author: 'Maya Okafor',\r
      href: '#',\r
    },\r
    { title: 'Five checkout fixes that pay for themselves', category: 'Growth', date: 'Dec 4, 2026', readTime: '5 min', author: 'Theo Lindqvist', href: '#' },\r
    { title: 'Motion that helps instead of shows off', category: 'Design', date: 'Nov 27, 2026', readTime: '6 min', author: 'Priya Raman', href: '#' },\r
    { title: 'Shipping a design system with two people', category: 'Engineering', date: 'Nov 20, 2026', readTime: '9 min', author: 'Theo Lindqvist', href: '#' },\r
    { title: 'How we price fixed-scope projects', category: 'Studio', date: 'Nov 13, 2026', readTime: '4 min', author: 'Maya Okafor', href: '#' },\r
    { title: 'Container queries changed how we build sections', category: 'Engineering', date: 'Nov 6, 2026', readTime: '8 min', author: 'Leo Hart', href: '#' },\r
    { title: 'What a good brief looks like', category: 'Studio', date: 'Oct 30, 2026', readTime: '5 min', author: 'Priya Raman', href: '#' },\r
  ],\r
  filters = true,\r
  feature = true,\r
  allLabel = 'All articles',\r
  allHref = '#',\r
  theme = 'light', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#ADCEAF',\r
  className = '',\r
}: BlogGridProps) {\r
  const cats = Array.from(new Set(posts.map((p) => p.category).filter((c): c is string => Boolean(c))));\r
  const [cat, setCat] = useState('All');\r
  const shown = posts\r
    .map((p, i) => ({ p, i }))\r
    .filter(({ p }) => cat === 'All' || p.category === cat);\r
  const [first, ...rest] = shown;\r
  const big = feature && first ? first : null;\r
  const grid = big ? rest : shown;\r
\r
  const meta = (p: Post) => (\r
    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="blog-grid__meta">\r
      {p.category && <span className="blog-grid__cat">{p.category}</span>}\r
      {p.date && <span>{p.date}</span>}\r
      {p.readTime && <span>{p.readTime}</span>}\r
    </span>\r
  );\r
\r
  return (\r
    <section className={\`blog-grid \${className}\`} data-theme={theme} style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}>\r
      <div className="blog-grid__inner">\r
        <header className="blog-grid__head">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="blog-grid__eyebrow">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="blog-grid__title">{title}</h2>\r
            {text && <p className="blog-grid__text">{text}</p>}\r
          </div>\r
          {allLabel && (\r
            <a className="blog-grid__all" href={allHref}>\r
              {allLabel}\r
              <span aria-hidden="true">→</span>\r
            </a>\r
          )}\r
        </header>\r
\r
        {filters && cats.length > 1 && (\r
          <div className="blog-grid__filters" role="group" aria-label="Filter by category">\r
            {['All', ...cats].map((c) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} key={c} type="button" className="blog-grid__pill" aria-pressed={c === cat} onClick={() => setCat(c)}>\r
                {c}\r
              </button>\r
            ))}\r
          </div>\r
        )}\r
\r
        <div className="blog-grid__body" key={cat}>\r
          {big && (\r
            <a className="blog-grid__feature" href={big.p.href ?? '#'} style={{ '--t': big.p.color ?? TONES[big.i % TONES.length], '--n': 0 } as CSSProperties}>\r
              <div className="blog-grid__cover">\r
                <Cover post={big.p} index={big.i} />\r
              </div>\r
              <div className="blog-grid__feature-body">\r
                {meta(big.p)}\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="blog-grid__feature-title">{big.p.title}</h3>\r
                {big.p.excerpt && <p className="blog-grid__excerpt">{big.p.excerpt}</p>}\r
                {big.p.author && (\r
                  <span className="blog-grid__author">\r
                    <i>{initials(big.p.author)}</i>\r
                    {big.p.author}\r
                  </span>\r
                )}\r
              </div>\r
            </a>\r
          )}\r
          {grid.length > 0 && (\r
            <ul className="blog-grid__list">\r
              {grid.map(({ p, i }, k) => (\r
                <li key={i} className="blog-grid__item" style={{ '--t': p.color ?? TONES[i % TONES.length], '--n': k + 1 } as CSSProperties}>\r
                  <a className="blog-grid__card" href={p.href ?? '#'}>\r
                    <div className="blog-grid__cover">\r
                      <Cover post={p} index={i} />\r
                    </div>\r
                    {meta(p)}\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="blog-grid__card-title">{p.title}</h3>\r
                    <span className="blog-grid__read">\r
                      Read\r
                      <span aria-hidden="true">→</span>\r
                    </span>\r
                  </a>\r
                </li>\r
              ))}\r
            </ul>\r
          )}\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};