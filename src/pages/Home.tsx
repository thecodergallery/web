import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Bot, SlidersHorizontal, Terminal } from 'lucide-react';
import meta from '@/registry/meta.json';
import { aiPrompt, installCommand, registry, type RegistryItem } from '@/registry';
import { ComponentCard } from '@/components/gallery/ComponentCard';
import { CopyButton } from '@/components/gallery/CopyButton';
import { Exhibition } from '@/components/site/Exhibition';
import { Reveal } from '@/components/site/Reveal';
import { LatestPosts } from '@/components/site/LatestPosts';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { useSeo } from '@/lib/useSeo';
import { courseIndex, lessonCount } from '@/lib/learn';

const FEATURED = ['split-text', 'border-beam', 'grid-beams', 'scramble-text', 'spotlight-card', 'dock'];
const CATEGORIES = ['All', ...(meta.categories as string[])];
const SHORT: Record<string, string> = { 'Text Animations': 'Text', 'Scroll & Cursor': 'Scroll & cursor', 'Cards & UI': 'Cards & UI' };
const DEMO = 'aurora';

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, lessons and a playground',
    `${registry.length} free, copy-paste animated React components, beginner JavaScript, React and TypeScript lessons, and an in-browser playground. From @codergallery.`,
    '/',
  );
  const [cat, setCat] = useState('All');
  const numberOf = (slug: string) => registry.findIndex((r) => r.slug === slug) + 1;
  const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
  const works =
    cat === 'All'
      ? (FEATURED.map((s) => registry.find((r) => r.slug === s)).filter(Boolean) as RegistryItem[])
      : registry.filter((r) => r.category === cat).slice(0, 6);
  const countIn = (c: string) => (c === 'All' ? registry.length : registry.filter((r) => r.category === c).length);
  const demo = registry.find((r) => r.slug === DEMO)!;

  return (
    <div>
      {/* Hero: text is on screen at first paint (CSS entrance, no JS wait) */}
      <section className="container pb-16 pt-32 sm:pt-40">
        <div className="enter rule flex items-center justify-between pt-4">
          <span className="meta">CoderGallery · Since 2016</span>
          <span className="meta hidden sm:inline">Collection 01 · {registry.length} works</span>
        </div>

        <div className="mt-14 grid grid-cols-1 items-end gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <h1 className="enter h-display" style={{ ['--i' as string]: 1 }}>
              Motion, <em>hand-tuned</em> for React.
            </h1>
            <p className="enter muted mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed" style={{ ['--i' as string]: 2 }}>
              A small, curated collection of animated components. One file each, free to copy. Tweak them live, install with one command, or hand them to your AI editor.
            </p>
            <div className="enter mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ ['--i' as string]: 3 }}>
              <Link to="/components" className="h-btn">
                Browse the collection <ArrowRight size={16} className="h-arrow" />
              </Link>
              <Link to="/playground" className="h-link">
                Open the playground <ArrowRight size={15} className="h-arrow" />
              </Link>
            </div>
            <p className="enter meta mt-10 flex flex-wrap items-center gap-x-3 gap-y-2" style={{ ['--i' as string]: 4 }}>
              <span>Works with</span>
              <span className="chip-h">Cursor</span>
              <span className="chip-h">Claude</span>
              <span className="chip-h">Lovable</span>
              <span className="chip-h">shadcn CLI</span>
            </p>
          </div>

          <div className="enter" style={{ ['--i' as string]: 2 }}>
            <Exhibition />
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="container">
        <Reveal>
          <dl className="rule-2 grid grid-cols-2 md:grid-cols-4">
            {[
              [String(registry.length), 'Components'],
              [String(lessons), 'Free lessons'],
              ['138K', 'On Instagram'],
              ['$0', 'Price, forever'],
            ].map(([n, label], i) => (
              <div key={label} className={`py-7 ${i ? 'md:border-l md:border-[color:var(--h-line)] md:pl-7' : ''} ${i % 2 ? 'border-l border-[color:var(--h-line)] pl-6 md:pl-7' : ''}`}>
                <dt className="meta">{label}</dt>
                <dd className="serif mt-2 text-5xl leading-none">{n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* The collection, filterable */}
      <section className="container py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <span className="meta">The collection</span>
            <h2 className="h-title mt-4 max-w-xl">
              Small pieces, <em>made with care.</em>
            </h2>
          </Reveal>
          <Reveal i={1}>
            <Link to="/components" className="h-link">
              See all {registry.length} <ArrowRight size={15} className="h-arrow" />
            </Link>
          </Reveal>
        </div>

        <Reveal i={1}>
          <div className="-mx-1 mt-10 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className="tab-h inline-flex shrink-0 items-center gap-2"
              >
                {SHORT[c] ?? c}
                <span className="font-mono text-[11px] opacity-60">{countIn(c)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
          {works.map((item, i) => (
            <div key={`${cat}-${item.slug}`} className="enter" style={{ ['--i' as string]: i % 3 }}>
              <ComponentCard item={item} n={numberOf(item.slug)} />
            </div>
          ))}
        </div>
      </section>

      {/* How it works: three real ways to use a piece */}
      <section className="container pb-24">
        <Reveal>
          <div className="rule-2 flex flex-wrap items-end justify-between gap-6 pt-12">
            <div>
              <span className="meta">How it works</span>
              <h2 className="h-title mt-4">
                From gallery <em>to your app.</em>
              </h2>
            </div>
            <p className="muted max-w-sm">No package to add and nothing to configure. Each piece is one JSX file and one CSS file, yours to keep.</p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal>
            <Link to={`/components/${demo.slug}`} className="panel-h work group flex h-full flex-col p-7">
              <span className="flex items-center justify-between">
                <span className="serif-num text-3xl">01</span>
                <SlidersHorizontal size={18} className="muted" />
              </span>
              <h3 className="work-title mt-6 text-xl font-medium tracking-tight">Tweak it live</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Colours, speed and text have controls. The code updates as you change them.</p>
              <span className="h-link mt-auto self-start pt-7">
                Try it on {demo.name} <ArrowRight size={15} className="h-arrow" />
              </span>
            </Link>
          </Reveal>
          <Reveal i={1}>
            <div className="panel-h flex h-full flex-col p-7">
              <span className="flex items-center justify-between">
                <span className="serif-num text-3xl">02</span>
                <Terminal size={18} className="muted" />
              </span>
              <h3 className="mt-6 text-xl font-medium tracking-tight">Install in one line</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">The shadcn CLI drops the files straight into your project.</p>
              <div className="code-h mt-auto flex items-center justify-between gap-3 px-4 py-3">
                <code className="truncate">
                  <span className="c">$</span> {installCommand(demo.slug)}
                </code>
                <CopyButton text={installCommand(demo.slug)} className="copy-h" />
              </div>
            </div>
          </Reveal>
          <Reveal i={2}>
            <div className="panel-h flex h-full flex-col p-7">
              <span className="flex items-center justify-between">
                <span className="serif-num text-3xl">03</span>
                <Bot size={18} className="muted" />
              </span>
              <h3 className="mt-6 text-xl font-medium tracking-tight">Or hand it to your AI</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">Copy a ready-made prompt with the full source. Paste it into Cursor, Claude or Lovable.</p>
              <div className="mt-auto pt-7">
                <CopyButton text={aiPrompt(demo)} label={`Copy the ${demo.name} prompt`} icon={<Bot size={15} />} className="h-btn !min-h-[42px] !text-[14px]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Learn + Playground */}
      <section className="container pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="panel-h flex h-full flex-col p-8 sm:p-10">
              <span className="meta">The reading room</span>
              <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
                Learn the <span className="serif italic" style={{ color: 'var(--h-accent)' }}>fundamentals.</span>
              </h2>
              <p className="muted mt-3 max-w-md">Short lessons with code you can run. No account, no sign-up.</p>
              <ul className="mt-8 flex-1">
                {courseIndex.map((c) => (
                  <li key={c.slug} className="rule">
                    <Link to={`/learn/${c.slug}`} className="work group flex items-center justify-between py-4">
                      <span className="work-title font-medium">{c.title}</span>
                      <span className="flex items-center gap-4">
                        <span className="meta">{lessonCount(c)} lessons</span>
                        <ArrowRight size={15} className="h-arrow muted" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal i={1}>
            <Link to="/playground" className="panel-h work group flex h-full flex-col p-8 sm:p-10">
              <span className="meta">The studio</span>
              <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
                Try it in the <span className="serif italic" style={{ color: 'var(--h-accent)' }}>browser.</span>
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

      {/* Instagram */}
      <section className="container pb-8 pt-8">
        <Reveal>
          <div className="rule-2 grid grid-cols-1 items-end gap-8 pt-14 md:grid-cols-[1.4fr_1fr]">
            <h2 className="h-title">
              A new piece <em>every week.</em>
            </h2>
            <div className="md:justify-self-end">
              <p className="muted max-w-sm">Each drop goes out on Instagram first, with the code here. Join 138K developers following along.</p>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="h-btn mt-6">
                Follow @codergallery <ArrowUpRight size={16} className="h-arrow" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
