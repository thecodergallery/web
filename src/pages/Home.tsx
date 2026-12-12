import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { registry, type RegistryItem } from '@/registry';
import ParticleField from '@/registry/components/ParticleField.jsx';
import { LiveMount } from '@/components/gallery/LiveMount';
import { Reveal } from '@/components/site/Reveal';
import { LatestPosts } from '@/components/site/LatestPosts';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { useSeo } from '@/lib/useSeo';
import { courseIndex, lessonCount } from '@/lib/learn';

/* Flat gallery tones used to re-light the demos on this page (the stage is always dark). */
const SAGE = '#B3C7A6';
const CLAY = '#D98E6E';
const TONE: Record<string, string> = { color: SAGE, spotlightColor: SAGE, sparkColor: SAGE, color1: SAGE, color2: CLAY };
const toned = (item: RegistryItem) => {
  const v = { ...item.defaults };
  for (const k of Object.keys(TONE)) if (k in v) v[k] = TONE[k];
  return v;
};

const FEATURED = ['split-text', 'border-beam', 'grid-beams', 'scramble-text', 'spotlight-card', 'dock'];
const pad = (n: number) => String(n).padStart(2, '0');

function Work({ item, n }: { item: RegistryItem; n: number }) {
  return (
    <Link to={`/components/${item.slug}`} className="work group block">
      <div className="frame">
        <LiveMount className="frame-stage pointer-events-none h-56 sm:h-60">
          <div className={`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 ${item.fullBleed ? '' : 'flex items-center justify-center'}`}>
            {item.preview(toned(item))}
          </div>
        </LiveMount>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="meta">No. {pad(n)}</span>
          <h3 className="work-title text-[17px] font-medium tracking-tight">{item.name}</h3>
        </div>
        <span className="meta">{item.category}</span>
      </div>
      <p className="muted mt-1.5 line-clamp-1 text-sm">{item.tagline}</p>
    </Link>
  );
}

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, lessons and a playground',
    `${registry.length} free, copy-paste animated React components, beginner JavaScript, React and TypeScript lessons, and an in-browser playground. From @codergallery.`,
    '/',
  );
  const works = FEATURED.map((s) => registry.find((r) => r.slug === s)).filter(Boolean) as RegistryItem[];
  const numberOf = (slug: string) => registry.findIndex((r) => r.slug === slug) + 1;
  const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
  const hero = registry.find((r) => r.slug === 'particle-field');

  return (
    <div className="cg-home">
      {/* Hero */}
      <section className="container pb-20 pt-32 sm:pt-40">
        <Reveal>
          <div className="rule flex items-center justify-between pt-4">
            <span className="meta">CoderGallery · Since 2016</span>
            <span className="meta hidden sm:inline">Collection 01 · {registry.length} works</span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-end gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Reveal i={1}>
              <h1 className="h-display">
                Motion, <em>hand-tuned</em> for React.
              </h1>
            </Reveal>
            <Reveal i={2}>
              <p className="muted mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed">
                A small, curated collection of animated components. One file each, no dependencies, free to copy. Tweak them live, install with one command, or hand them to your AI editor.
              </p>
            </Reveal>
            <Reveal i={3}>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link to="/components" className="h-btn">
                  Browse the collection <ArrowRight size={16} className="h-arrow" />
                </Link>
                <Link to="/playground" className="h-link">
                  Open the playground <ArrowRight size={15} className="h-arrow" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal i={2}>
            <Link to="/components/particle-field" className="work group block">
              <div className="frame">
                <div className="frame-stage h-[340px] sm:h-[420px]">
                  <ParticleField count={70} color={SAGE} linkDistance={120} speed={0.35} mouseRadius={140}>
                    <div className="flex h-full items-end p-5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">Live · move your cursor</span>
                    </div>
                  </ParticleField>
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="meta">No. {pad(numberOf('particle-field'))}</span>
                  <span className="work-title text-[17px] font-medium tracking-tight">{hero?.name ?? 'Particle Field'}</span>
                </div>
                <span className="meta inline-flex items-center gap-1.5">
                  Get the code <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Figures */}
      <section className="container">
        <Reveal>
          <dl className="rule-2 grid grid-cols-2 md:grid-cols-4">
            {[
              [String(registry.length), 'Components'],
              ['0', 'Dependencies'],
              [String(lessons), 'Lessons'],
              ['138K', 'On Instagram'],
            ].map(([n, label], i) => (
              <div key={label} className={`py-7 ${i ? 'md:border-l md:border-[color:var(--h-line)] md:pl-7' : ''} ${i % 2 ? 'border-l border-[color:var(--h-line)] pl-6 md:pl-7' : ''}`}>
                <dt className="meta">{label}</dt>
                <dd className="serif mt-2 text-5xl leading-none">{n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* The collection */}
      <section className="container py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <span className="meta">Selected works</span>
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
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((item, i) => (
            <Reveal key={item.slug} i={i % 3}>
              <Work item={item} n={numberOf(item.slug)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="container pb-24">
        <div className="rule-2 grid grid-cols-1 gap-10 pt-12 md:grid-cols-3 md:gap-8">
          {[
            ['I', 'Copy, paste, done', 'Each component is one JSX file and one CSS file. Nothing to install, nothing to configure.'],
            ['II', 'Ready for AI editors', 'Copy a ready-made prompt into Cursor, Claude or Lovable and it adds the component for you.'],
            ['III', 'Quiet, deliberate motion', 'Tuned for 60fps, idle when nothing moves, and every piece respects reduced-motion settings.'],
          ].map(([n, title, text], i) => (
            <Reveal key={n} i={i}>
              <span className="serif text-3xl italic" style={{ color: 'var(--h-accent)' }}>
                {n}.
              </span>
              <h3 className="mt-3 text-lg font-medium tracking-tight">{title}</h3>
              <p className="muted mt-2 max-w-sm text-[15px] leading-relaxed">{text}</p>
            </Reveal>
          ))}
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
