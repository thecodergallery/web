import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Bot, Code2, Layers, LayoutTemplate, MousePointer2, SlidersHorizontal, Sparkles, Terminal, Type, Wand2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { aiPrompt, installCommand, registry, type RegistryItem } from '@/registry';
import { LivePreview } from '@/components/gallery/ComponentCard';
import { CopyButton } from '@/components/gallery/CopyButton';
import { Reveal } from '@/components/site/Reveal';
import { LatestPosts } from '@/components/site/LatestPosts';
import { InstagramProof } from '@/components/site/InstagramProof';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { useSeo } from '@/lib/useSeo';
import { courseIndex, lessonCount } from '@/lib/learn';

const get = (slug: string) => registry.find((r) => r.slug === slug) as RegistryItem;
const count = (cat: string) => registry.filter((r) => r.category === cat).length;

/* Hero wall: the range in one look. [slug, grid classes, zoom] */
const WALL: [string, string, number][] = [
  ['orbit-hero', 'sm:col-span-2 lg:col-span-7 lg:row-span-2 h-[420px] lg:h-auto', 0.5],
  ['departure-board-hero', 'lg:col-span-5 h-[260px]', 0.42],
  ['particle-field', 'lg:col-span-5 h-[260px]', 1],
  ['keycap-cta', 'lg:col-span-4 h-[260px]', 0.42],
  ['grid-beams', 'lg:col-span-4 h-[260px]', 1],
  ['bento-features', 'lg:col-span-4 h-[260px]', 0.36],
];

const CATS: { name: string; slug: string; icon: ReactNode; blurb: string; zoom: number }[] = [
  { name: 'Sections', slug: 'terminal-hero', icon: <Layers size={16} />, blurb: 'Heroes, pricing, FAQs, footers. Whole blocks, ready to drop in.', zoom: 0.4 },
  { name: 'Templates', slug: 'saas-template', icon: <LayoutTemplate size={16} />, blurb: 'Full landing pages built from unique sections.', zoom: 0.4 },
  { name: 'Backgrounds', slug: 'aurora', icon: <Sparkles size={16} />, blurb: 'Canvas and CSS backdrops for hero sections.', zoom: 1 },
  { name: 'Text Animations', slug: 'rotating-text', icon: <Type size={16} />, blurb: 'Headlines that split, roll, scramble and type.', zoom: 0.8 },
  { name: 'Cards & UI', slug: 'border-beam', icon: <Code2 size={16} />, blurb: 'Spotlights, tilts, docks and beams of light.', zoom: 0.8 },
  { name: 'Scroll & Cursor', slug: 'velocity-marquee', icon: <MousePointer2 size={16} />, blurb: 'Small pointer and scroll details people remember.', zoom: 0.8 },
];

const TEMPLATES = ['saas-template', 'agency-template', 'portfolio-template'];
const TOOLS = ['Cursor', 'Claude Code', 'Lovable', 'Codex', 'shadcn CLI', 'v0', 'Windsurf', 'Bolt'];

/** A live component on a dark stage, labelled. The link is an overlay, so the demo's own links never nest inside it. */
function Tile({ item, zoom, className = '' }: { item: RegistryItem; zoom: number; className?: string }) {
  return (
    <div className={`tile group ${className}`}>
      <LivePreview item={item} zoom={zoom} />
      <Link to={`/components/${item.slug}`} className="tile-link" aria-label={`${item.name}, ${item.category}. Open the component`} />
      <span className="tile-label" aria-hidden="true">
        {item.name} <span className="cat">{item.category}</span>
      </span>
      <span className="tile-go" aria-hidden="true">
        <ArrowUpRight size={16} />
      </span>
    </div>
  );
}

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, sections and templates',
    `${registry.length} free, copy-paste animated React components, page sections and full templates. Install with one command or hand them to your AI editor. From @codergallery.`,
    '/',
  );
  const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
  const demo = get('aurora');
  const install = installCommand('orbit-hero');

  return (
    <div id="top">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="container pt-32 text-center sm:pt-40" aria-labelledby="hero-title">
        <Link to="/components?category=Sections" className="enter pill-h">
          {count('Sections')} new page sections, all free
          <span className="tag">See them</span>
        </Link>
        <h1 id="hero-title" className="enter h-display mx-auto mt-8 max-w-5xl" style={{ ['--i' as string]: 1 }}>
          React components that make <br className="hidden md:block" />
          sites <em>feel alive.</em>
        </h1>
        <p className="enter muted mx-auto mt-7 max-w-[36rem] text-[1.0625rem] leading-relaxed" style={{ ['--i' as string]: 2 }}>
          {registry.length} animated components, page sections and full templates. Free to copy, tweak live, install in one line or hand to your AI editor.
        </p>
        <div className="enter mt-9 flex flex-wrap items-center justify-center gap-3" style={{ ['--i' as string]: 3 }}>
          <Link to="/components" className="h-btn">
            Browse components <ArrowRight size={16} className="h-arrow" />
          </Link>
          <Link to="/ai" className="btn-ghost-h">
            <Bot size={16} /> Use with AI
          </Link>
        </div>
        <div className="enter mx-auto mt-6 flex max-w-md items-center justify-between gap-3 rounded-full border border-[color:var(--h-line)] bg-[color:var(--h-surface)] py-1.5 pl-5 pr-1.5" style={{ ['--i' as string]: 4 }}>
          <code className="truncate font-mono text-[12.5px] muted">
            <span aria-hidden="true">$ </span>
            {install}
          </code>
          <CopyButton text={install} srLabel="Copy install command" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[color:var(--h-sunk)] text-[color:var(--h-ink)]" />
        </div>
        <p className="enter mt-6 text-[14px] muted" style={{ ['--i' as string]: 5 }}>
          Made by{' '}
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="font-medium text-[color:var(--h-ink)] underline-offset-4 hover:underline">
            @codergallery
          </a>
          , followed by 138K developers
        </p>
      </section>

      {/* ── Live wall ────────────────────────────────────────── */}
      <section className="container mt-16 sm:mt-20" aria-label="Featured components, live">
        <div className="enter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[260px_260px_260px]" style={{ ['--i' as string]: 4 }}>
          {WALL.map(([slug, cls, zoom]) => (
            <Tile key={slug} item={get(slug)} zoom={zoom} className={cls} />
          ))}
        </div>
      </section>

      {/* ── Works with ───────────────────────────────────────── */}
      <section className="container mt-14" aria-label="Works with">
        <p className="meta text-center">Copy, install or prompt. Works with</p>
        <div className="marquee-wrap relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="marquee-h" aria-label="Tools">
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <li key={i} aria-hidden={i >= TOOLS.length} className="whitespace-nowrap text-xl font-semibold tracking-tight text-[color:var(--h-dim)]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Figures ──────────────────────────────────────────── */}
      <section className="container mt-20">
        <Reveal>
          <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              [String(count('Sections')), 'Page sections'],
              [String(registry.length - count('Sections') - count('Templates')), 'Animated components'],
              [String(count('Templates')), 'Full templates'],
              ['$0', 'Free to copy'],
            ].map(([n, label]) => (
              <div key={label} className="panel-h p-6">
                <dt className="muted text-sm">{label}</dt>
                <dd className="stat-h mt-3">{n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ── Categories ───────────────────────────────────────── */}
      <section className="container py-24" aria-labelledby="cats-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 id="cats-title" className="h-title max-w-xl">
              Everything for the frontend. <em>One place.</em>
            </h2>
          </Reveal>
          <Reveal i={1}>
            <Link to="/components" className="h-link">
              See all {registry.length} <ArrowRight size={15} className="h-arrow" />
            </Link>
          </Reveal>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATS.map((c, i) => (
            <li key={c.name}>
              <Reveal i={i % 3}>
                <div className="cat-card group relative h-full">
                  <Link to={`/components?category=${encodeURIComponent(c.name)}`} className="tile-link" aria-label={`${c.name}: ${count(c.name)} components. ${c.blurb}`} />
                  <div className="tile h-52 !rounded-[13px] !border-0">
                    <LivePreview item={get(c.slug)} zoom={c.zoom} />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-4 pb-4 pt-5" aria-hidden="true">
                    <div>
                      <h3 className="flex items-center gap-2 text-[17px] font-medium tracking-tight">
                        <span className="muted" aria-hidden="true">{c.icon}</span>
                        {c.name}
                      </h3>
                      <p className="muted mt-1.5 text-sm leading-relaxed">{c.blurb}</p>
                    </div>
                    <span className="meta shrink-0 pt-1">{count(c.name)}</span>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Templates ────────────────────────────────────────── */}
      <section className="container pb-24" aria-labelledby="tpl-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 id="tpl-title" className="h-title max-w-2xl">
              Not just effects. <em>Whole pages.</em>
            </h2>
            <p className="muted mt-5 max-w-lg">Full landing pages for SaaS, agencies, portfolios and local businesses. Every template has its own sections, scroll it right here.</p>
          </Reveal>
          <Reveal i={1}>
            <Link to="/components?category=Templates" className="h-link">
              All {count('Templates')} templates <ArrowRight size={15} className="h-arrow" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TEMPLATES.map((slug, i) => {
            const t = get(slug);
            return (
              <Reveal key={slug} i={i}>
                <Tile item={t} zoom={0.36} className="h-[460px]" />
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section className="container pb-24" aria-labelledby="how-title">
        <Reveal>
          <h2 id="how-title" className="h-title max-w-2xl">
            From gallery to your app. <em>In a minute.</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Reveal>
            <Link to={`/components/${demo.slug}`} className="panel-h work group flex h-full flex-col p-7">
              <SlidersHorizontal size={20} aria-hidden="true" />
              <h3 className="work-title mt-8 text-xl font-medium tracking-tight">Tweak it live</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Colours, speed and text have controls. The code updates as you change them.</p>
              <span className="h-link mt-auto self-start pt-8">
                Try it on {demo.name} <ArrowRight size={15} className="h-arrow" />
              </span>
            </Link>
          </Reveal>
          <Reveal i={1}>
            <div className="panel-h flex h-full flex-col p-7">
              <Terminal size={20} aria-hidden="true" />
              <h3 className="mt-8 text-xl font-medium tracking-tight">Install in one line</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">The shadcn CLI drops the files into your project. JavaScript or TypeScript, CSS or Tailwind.</p>
              <div className="code-h mt-auto flex items-center justify-between gap-3 px-4 py-3">
                <code className="truncate">
                  <span className="c">$</span> {installCommand(demo.slug)}
                </code>
                <CopyButton text={installCommand(demo.slug)} srLabel="Copy install command" className="copy-h" />
              </div>
            </div>
          </Reveal>
          <Reveal i={2}>
            <div className="panel-h flex h-full flex-col p-7">
              <Wand2 size={20} aria-hidden="true" />
              <h3 className="mt-8 text-xl font-medium tracking-tight">Or hand it to your AI</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Copy a ready-made prompt with the full source. Paste it into Cursor, Claude or Lovable.</p>
              <div className="mt-auto pt-8">
                <CopyButton text={aiPrompt(demo)} label={`Copy the ${demo.name} prompt`} icon={<Bot size={15} />} className="h-btn !min-h-[42px] !text-[14px]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Learn + Playground ───────────────────────────────── */}
      <section className="container pb-24">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="panel-h flex h-full flex-col p-8 sm:p-10">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Fill the gaps. <span className="text-[color:var(--h-dim)]">{lessons} short lessons.</span>
              </h2>
              <p className="muted mt-3 max-w-md">JavaScript, React and TypeScript with code you can run. No account needed.</p>
              <ul className="mt-8 flex-1">
                {courseIndex.map((c) => (
                  <li key={c.slug} className="rule">
                    <Link to={`/learn/${c.slug}`} className="work group flex items-center justify-between py-4">
                      <span className="work-title font-medium">{c.title}</span>
                      <span className="flex items-center gap-4">
                        <span className="meta">{lessonCount(c)} lessons</span>
                        <ArrowRight size={15} className="h-arrow muted" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal i={1}>
            <Link to="/playground" className="panel-h work group flex h-full flex-col p-8 sm:p-10">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Try it. <span className="text-[color:var(--h-dim)]">Right in the browser.</span>
              </h2>
              <p className="muted mt-3 max-w-md">Write JavaScript, React or TypeScript and see the result instantly.</p>
              <pre className="code-h mt-8 flex-1 overflow-hidden p-5" aria-hidden="true">
                <span className="c">{'// counter.jsx'}</span>
                {'\n'}
                <span className="k">function</span> <span className="t">Counter</span>() {'{'}
                {'\n  '}
                <span className="k">const</span> [n, setN] = useState(<span className="t">0</span>);
                {'\n  '}
                <span className="k">return</span> {'<'}button onClick={'{'}() =&gt; setN(n + <span className="t">1</span>){'}'}{'>'}
                {'\n    '}clicked {'{'}n{'}'} times
                {'\n  '}
                {'</'}button{'>'};
                {'\n}'}
              </pre>
              <span className="h-link mt-7 self-start">
                Open the playground <ArrowRight size={15} className="h-arrow" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <LatestPosts />

      <InstagramProof />

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <section className="container pb-24 pt-8" aria-labelledby="end-title">
        <Reveal>
          <div className="cta-band grid grid-cols-1 items-center gap-8 overflow-hidden p-8 sm:p-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 id="end-title" className="h-title">
                Your next landing page <em>starts here.</em>
              </h2>
              <p className="muted mt-5 max-w-md">Pick a hero, a pricing table and a footer. Customise the copy. Ship it tonight.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/components" className="h-btn">
                  Browse components <ArrowRight size={16} className="h-arrow" />
                </Link>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn-ghost-h">
                  Follow @codergallery
                </a>
              </div>
            </div>
            <Tile item={get('glyph-hero')} zoom={0.42} className="h-[300px]" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
