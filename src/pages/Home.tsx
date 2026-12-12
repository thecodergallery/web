import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, Copy, Sparkles, Terminal, Wand2 } from 'lucide-react';
import { registry } from '@/registry';
import LiquidGradient from '@/registry/components/LiquidGradient.jsx';
import { ComponentCard } from '@/components/gallery/ComponentCard';
import { Reveal } from '@/components/site/Reveal';
import { useSeo } from '@/lib/useSeo';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { LatestPosts } from '@/components/site/LatestPosts';

export default function Home() {
  useSeo(
    'CoderGallery: free animated React components, lessons and a playground',
    `${registry.length} free, copy-paste animated React components, beginner JavaScript, React and TypeScript lessons, and an in-browser playground. From @codergallery.`,
    '/',
  );
  const featured = registry.filter((r) => r.slug !== 'liquid-gradient').slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <div className="grid-mask absolute inset-0" aria-hidden="true" />
        <div className="mesh-blob mesh-a left-[8%] top-10 h-80 w-80" aria-hidden="true" />
        <div className="mesh-blob mesh-b right-[6%] top-32 h-96 w-96" aria-hidden="true" />
        <div className="container relative text-center">
          <Reveal>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="chip chip-dot">
              @codergallery · 138K developers on Instagram
            </a>
          </Reveal>
          <Reveal i={1}>
            <h1 className="display h-hero mx-auto mt-7 max-w-5xl">
              Animated React components, <span className="text-brand-gradient">free.</span>
            </h1>
          </Reveal>
          <Reveal i={2}>
            <p className="lede mx-auto mt-6 max-w-2xl">
              Copy-paste components with zero dependencies. Tweak them live, install with one command, or hand them to your AI editor as a ready-made prompt.
            </p>
          </Reveal>
          <Reveal i={3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link to="/components" className="btn-primary">
                Browse {registry.length} components <ArrowRight size={17} className="btn-arrow" />
              </Link>
              <Link to="/playground" className="btn-secondary">
                <Terminal size={16} /> Open the playground
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Live showcase */}
        <Reveal i={4} className="container relative mt-16">
          <div className="panel overflow-hidden p-2">
            <div className="stage relative h-[360px] overflow-hidden rounded-[18px] sm:h-[440px]">
              <LiquidGradient>
                <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">Live component · Liquid Gradient</span>
                  <div className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">Move your cursor.</div>
                  <Link to="/components/liquid-gradient" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-white/20">
                    Get the code <ArrowRight size={15} />
                  </Link>
                </div>
              </LiquidGradient>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Why */}
      <section className="container py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Copy, title: 'Copy, paste, done', text: 'Each component is one JSX file and one CSS file. No libraries to install, no config to learn.' },
            { icon: Wand2, title: 'Made for AI editors', text: 'Copy a ready-made prompt and paste it into Cursor, Claude or Lovable. It adds the component for you.' },
            { icon: Sparkles, title: 'Motion with taste', text: 'Designed by a motion designer, tuned for 60fps, and every component respects reduced-motion settings.' },
          ].map((f, i) => (
            <Reveal key={f.title} i={i}>
              <div className="card-spot h-full p-6">
                <f.icon size={22} className="text-brand" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-fg-2">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured components */}
      <section className="container py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mono-label text-brand">The library</div>
            <h2 className="h-section mt-3">
              Start with a <span className="text-brand-gradient">favourite.</span>
            </h2>
          </div>
          <Link to="/components" className="btn-secondary">
            See all {registry.length} <ArrowRight size={16} className="btn-arrow" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item, i) => (
            <Reveal key={item.slug} i={i % 3}>
              <ComponentCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Learn + Playground */}
      <section className="container py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Link to="/learn" className="card-spot group block h-full p-8">
              <BookOpen size={24} className="text-brand" />
              <h3 className="mt-5 text-2xl font-semibold">Fill the gaps</h3>
              <p className="mt-2 max-w-md text-fg-2">
                Short JavaScript, React and TypeScript lessons with code you can run. No account, no sign-up, just read and try.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-medium text-brand">
                Start learning <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
          <Reveal i={1}>
            <Link to="/playground" className="card-spot group block h-full p-8">
              <Code2 size={24} className="text-brand" />
              <h3 className="mt-5 text-2xl font-semibold">Test it in the browser</h3>
              <p className="mt-2 max-w-md text-fg-2">
                Write JavaScript, React or TypeScript and see the result instantly. Nothing to install, nothing to set up.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 font-medium text-brand">
                Open the playground <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <LatestPosts />

      {/* Instagram CTA */}
      <section className="container py-16">
        <Reveal>
          <div className="panel relative overflow-hidden px-8 py-14 text-center">
            <div className="mesh-blob mesh-a -left-10 top-0 h-64 w-64" aria-hidden="true" />
            <div className="mesh-blob mesh-b -right-10 bottom-0 h-64 w-64" aria-hidden="true" />
            <h2 className="h-section relative">
              New components <span className="text-brand-gradient">every week.</span>
            </h2>
            <p className="lede relative mx-auto mt-4 max-w-xl">Each drop goes out on Instagram first, with the code here. Follow along so you don't miss one.</p>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn-primary relative mt-8">
              Follow @codergallery <ArrowRight size={17} className="btn-arrow" />
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
