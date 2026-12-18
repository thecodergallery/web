var e=`import { useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-blog-grid]{--bl-bg:var(--cg-bg, #121210);--bl-fg:var(--cg-fg, #ece8df);--bl-muted:var(--cg-muted, rgba(236,232,223,0.62));--bl-line:var(--cg-border, rgba(236,232,223,0.14));--bl-card:var(--cg-card, #1b1b18)}\r
[data-blog-grid][data-theme='light']{--bl-bg:var(--cg-bg, #f9f6ef);--bl-fg:var(--cg-fg, #1d261f);--bl-muted:var(--cg-muted, rgba(18,18,16,0.62));--bl-line:var(--cg-border, rgba(18,18,16,0.12));--bl-card:var(--cg-card, #ffffff)}\r
[data-bl-all] span{transition:transform 0.25s}\r
[data-bl-all]:hover span{transform:translateX(5px)}\r
[data-bl-pill]{font:inherit;font-size:14px}\r
[data-bl-pill]:hover{border-color:var(--bl-accent)}\r
[data-bl-pill][aria-pressed='true']{border-color:var(--bl-accent);background:var(--bl-accent);color:var(--cg-ink, #121210)}\r
[data-bl-pill]:focus-visible{outline:2px solid var(--bl-fg);outline-offset:2px}\r
[data-bl-feature],[data-bl-item]{animation:blog-grid-in 0.5s cubic-bezier(0.2,0.8,0.2,1) both;animation-delay:calc(var(--n) * 60ms)}\r
@keyframes blog-grid-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\r
[data-bl-author] i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--t);color:var(--cg-ink, #121210);font-size:11px;font-style:normal;font-weight:700}\r
[data-bl-feature]:hover [data-bl-art],[data-bl-card]:hover [data-bl-art],[data-bl-feature]:hover [data-bl-image],[data-bl-card]:hover [data-bl-image]{transform:scale(1.05)}\r
[data-bl-art] b{position:absolute;left:7%;bottom:2%;color:var(--cg-ink, #121210);font-size:clamp(64px,14cqi,150px);font-weight:700;line-height:1;letter-spacing:-0.06em;opacity:0.85}\r
[data-bl-art] i{position:absolute;background:var(--cg-ink, #121210);opacity:0.12}\r
[data-bl-art][data-shape='circle'] i:nth-child(1){width:56%;aspect-ratio:1;right:-10%;top:-18%;border-radius:50%}\r
[data-bl-art][data-shape='circle'] i:nth-child(2){width:22%;aspect-ratio:1;right:30%;bottom:14%;border-radius:50%;opacity:0.2}\r
[data-bl-art][data-shape='arch'] i:nth-child(1){width:40%;height:80%;right:10%;bottom:0;border-radius:999px 999px 0 0}\r
[data-bl-art][data-shape='arch'] i:nth-child(2){width:20%;height:46%;right:20%;bottom:0;border-radius:999px 999px 0 0;opacity:0.2}\r
[data-bl-art][data-shape='stripes'] i{left:0;right:0;height:9%}\r
[data-bl-art][data-shape='stripes'] i:nth-child(1){top:14%}\r
[data-bl-art][data-shape='stripes'] i:nth-child(2){top:32%}\r
[data-bl-art][data-shape='stripes'] i:nth-child(3){top:50%}\r
[data-bl-art][data-shape='grid'] i{width:18%;aspect-ratio:1;border-radius:22%}\r
[data-bl-art][data-shape='grid'] i:nth-child(1){right:8%;top:12%}\r
[data-bl-art][data-shape='grid'] i:nth-child(2){right:30%;top:12%;opacity:0.2}\r
[data-bl-art][data-shape='grid'] i:nth-child(3){right:8%;top:46%;opacity:0.2}\r
[data-bl-art][data-shape='half'] i:nth-child(1){width:70%;aspect-ratio:1;right:-20%;bottom:-35%;border-radius:50%}\r
[data-bl-art][data-shape='half'] i:nth-child(2){width:46%;aspect-ratio:1;right:-8%;bottom:-23%;border-radius:50%;opacity:0.18}\r
[data-bl-cat]::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--t)}\r
[data-bl-card]:hover [data-bl-card-title]{background-size:100% 1px}\r
[data-bl-read] span{transition:transform 0.25s}\r
[data-bl-card]:hover [data-bl-read] span{transform:translateX(5px)}\r
[data-bl-feature]:focus-visible,[data-bl-card]:focus-visible{outline:2px solid var(--cg-focus,var(--bl-fg));outline-offset:4px;border-radius:18px}\r
@container (min-width:640px){[data-bl-list]{grid-template-columns:repeat(2,minmax(0,1fr))}}\r
@container (min-width:900px){[data-bl-feature]{grid-template-columns:minmax(0,1.15fr) minmax(0,0.85fr)}[data-bl-list]{grid-template-columns:repeat(3,minmax(0,1fr))}}\r
@media (prefers-reduced-motion:reduce){[data-bl-feature],[data-bl-item]{animation:none}[data-bl-art],[data-bl-image],[data-bl-card-title]{transition:none}}\r
[data-blog-grid] h2, [data-blog-grid] h3 {font-family: Georgia,serif; font-weight: 500; line-height: 1.05;}\r
[data-blog-grid] h2 {letter-spacing: -.055em;}\`;\r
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
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.\r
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
  if (post.image)\r
    return (\r
      <img\r
        data-bl-image=""\r
        className="block w-full h-full object-cover [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"\r
        src={post.image}\r
        alt=""\r
        loading="lazy"\r
      />\r
    );\r
  return (\r
    <div\r
      data-bl-art=""\r
      className="absolute inset-0 [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"\r
      data-shape={SHAPES[index % SHAPES.length]}\r
      aria-hidden="true"\r
    >\r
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
    {\r
      title: 'Shipping a design system with two people',\r
      category: 'Engineering',\r
      date: 'Nov 20, 2026',\r
      readTime: '9 min',\r
      author: 'Theo Lindqvist',\r
      href: '#',\r
    },\r
    { title: 'How we price fixed-scope projects', category: 'Studio', date: 'Nov 13, 2026', readTime: '4 min', author: 'Maya Okafor', href: '#' },\r
    {\r
      title: 'Container queries changed how we build sections',\r
      category: 'Engineering',\r
      date: 'Nov 6, 2026',\r
      readTime: '8 min',\r
      author: 'Leo Hart',\r
      href: '#',\r
    },\r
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
  const shown = posts.map((p, i) => ({ p, i })).filter(({ p }) => cat === 'All' || p.category === cat);\r
  const [first, ...rest] = shown;\r
  const big = feature && first ? first : null;\r
  const grid = big ? rest : shown;\r
\r
  const meta = (p: Post) => (\r
    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="flex flex-wrap items-center gap-[6px_14px] font-mono [font-size:11px] tracking-[0.1em] uppercase text-[color:var(--bl-muted)]">\r
      {p.category && (\r
        <span data-bl-cat="" className="inline-flex items-center gap-[7px] text-[color:var(--bl-fg)]">\r
          {p.category}\r
        </span>\r
      )}\r
      {p.date && <span>{p.date}</span>}\r
      {p.readTime && <span>{p.readTime}</span>}\r
    </span>\r
  );\r
\r
  return (\r
    <section\r
      data-blog-grid=""\r
      className={\`[container-type:inline-size] bg-[var(--bl-bg)] text-[color:var(--bl-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bl-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-wrap items-end justify-between gap-[20px] mb-[28px]">\r
          <div>\r
            {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--bl-muted)]">{eyebrow}</span>}\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="max-w-[12em] m-[18px_0_0] [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>\r
            {text && <p className="max-w-[28em] m-[16px_0_0] text-[color:var(--bl-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
          </div>\r
          {allLabel && (\r
            <a\r
              data-bl-all=""\r
              className="inline-flex items-center gap-[10px] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--bl-fg)_68%,var(--bl-accent)))] [font-size:15px] font-semibold no-underline"\r
              href={allHref}\r
            >\r
              {allLabel}\r
              <span aria-hidden="true">→</span>\r
            </a>\r
          )}\r
        </header>\r
\r
        {filters && cats.length > 1 && (\r
          <div className="flex flex-wrap gap-[8px] mb-[clamp(24px,3cqi,36px)]" role="group" aria-label="Filter by category">\r
            {['All', ...cats].map((c) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={c}\r
                type="button"\r
                data-bl-pill=""\r
                className="p-[8px_16px] [border:1px_solid_var(--bl-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"\r
                aria-pressed={c === cat}\r
                onClick={() => setCat(c)}\r
              >\r
                {c}\r
              </button>\r
            ))}\r
          </div>\r
        )}\r
\r
        <div className="grid gap-[clamp(20px,3cqi,32px)]" key={cat}>\r
          {big && (\r
            <a\r
              data-bl-feature=""\r
              className="grid gap-[clamp(20px,3cqi,40px)] p-[clamp(14px,2cqi,20px)] [border:1px_solid_var(--bl-line)] rounded-[28px] bg-[var(--bl-card)] text-inherit no-underline"\r
              href={big.p.href ?? '#'}\r
              style={{ '--t': big.p.color ?? TONES[big.i % TONES.length], '--n': 0 } as CSSProperties}\r
            >\r
              <div className="relative aspect-[16/10] rounded-[18px] bg-[var(--t)] overflow-hidden">\r
                <Cover post={big.p} index={big.i} />\r
              </div>\r
              <div className="flex flex-col justify-center gap-[16px] p-[4px_6px_10px]">\r
                {meta(big.p)}\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(1.6rem,3.6cqi,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{big.p.title}</h3>\r
                {big.p.excerpt && <p className="max-w-[32em] m-0 text-[color:var(--bl-muted)] [font-size:16px] leading-[1.55]">{big.p.excerpt}</p>}\r
                {big.p.author && (\r
                  <span data-bl-author="" className="flex items-center gap-[10px] [font-size:14px]">\r
                    <i>{initials(big.p.author)}</i>\r
                    {big.p.author}\r
                  </span>\r
                )}\r
              </div>\r
            </a>\r
          )}\r
          {grid.length > 0 && (\r
            <ul data-bl-list="" className="grid grid-cols-[minmax(0,1fr)] gap-[clamp(20px,3cqi,32px)] m-0 p-0 list-none">\r
              {grid.map(({ p, i }, k) => (\r
                <li key={i} data-bl-item="" style={{ '--t': p.color ?? TONES[i % TONES.length], '--n': k + 1 } as CSSProperties}>\r
                  <a data-bl-card="" className="flex flex-col gap-[14px] h-full text-inherit no-underline" href={p.href ?? '#'}>\r
                    <div className="relative aspect-[16/10] rounded-[18px] bg-[var(--t)] overflow-hidden">\r
                      <Cover post={p} index={i} />\r
                    </div>\r
                    {meta(p)}\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                      data-bl-card-title=""\r
                      className="m-0 [font-size:20px] font-semibold leading-[1.25] tracking-[-0.02em] [background-image:var(--cg-decoration, linear-gradient(currentColor,currentColor))] [background-repeat:no-repeat] [background-position:0_100%] [background-size:0_1px] [transition:background-size_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"\r
                    >\r
                      {p.title}\r
                    </h3>\r
                    <span data-bl-read="" className="inline-flex items-center gap-[8px] mt-[auto] text-[color:var(--cg-accent-text,color-mix(in_srgb,var(--bl-fg)_68%,var(--bl-accent)))] [font-size:14px] font-semibold">\r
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