import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Boxes, Terminal } from 'lucide-react';
import { courseIndex, lessonCount } from '@/lib/learn';
import { registry } from '@/registry';
import { useSeo } from '@/lib/useSeo';
import { INSTAGRAM } from '@/components/site/SiteNav';

type Post = { id: number; link: string; title: { rendered: string } };

/** Instagram link-in-bio page (the bio links to codergallery.com/links). */
export default function Links() {
  useSeo(
    'CoderGallery links: free components, lessons and posts',
    'Everything from @codergallery in one place: free animated React components, JavaScript, React and TypeScript lessons, the playground and the latest blog posts.',
    '/links',
  );
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    fetch('/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,title')
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => Array.isArray(d) && setPosts(d))
      .catch(() => {});
  }, []);
  const decode = (s: string) => Object.assign(document.createElement('textarea'), { innerHTML: s }).value;

  const row = 'card-spot flex items-center gap-4 p-4';
  return (
    <div className="container max-w-lg pb-10 pt-28 sm:pt-32">
      <p className="text-center text-sm text-fg-2">Built by Saifullah Khan · @codergallery</p>
      <h1 className="display mt-3 text-center text-4xl">
        Learn it. <span className="text-brand-gradient">Ship it.</span>
      </h1>

      <div className="mt-8 space-y-3">
        <Link to="/components" className={row}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-[hsl(var(--primary-foreground))]">
            <Boxes size={20} />
          </span>
          <span className="flex-1">
            <span className="block font-semibold">Free React components</span>
            <span className="text-sm text-fg-2">{registry.length} animated, copy-paste, zero dependencies</span>
          </span>
          <ArrowRight size={18} className="text-fg-3" />
        </Link>
        {courseIndex.map((c) => (
          <Link key={c.slug} to={`/learn/${c.slug}`} className={row}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-mono text-xs font-semibold text-[#0C1014]" style={{ background: c.color }}>
              {c.lang.toUpperCase()}
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{c.title} course</span>
              <span className="text-sm text-fg-2">
                {lessonCount(c)} free lessons · no sign-up
              </span>
            </span>
            <ArrowRight size={18} className="text-fg-3" />
          </Link>
        ))}
        <Link to="/playground" className={row}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-raised">
            <Terminal size={20} />
          </span>
          <span className="flex-1">
            <span className="block font-semibold">Playground</span>
            <span className="text-sm text-fg-2">Run JS, React and TypeScript in your browser</span>
          </span>
          <ArrowRight size={18} className="text-fg-3" />
        </Link>
      </div>

      {posts.length > 0 && (
        <>
          <div className="mono-label mt-10 flex items-center gap-2 text-fg-3">
            <BookOpen size={14} /> Latest posts
          </div>
          <div className="mt-3 space-y-2">
            {posts.map((p) => (
              <a key={p.id} href={p.link} className="flex items-center justify-between gap-3 rounded-xl border border-line-subtle px-4 py-3 text-[15px] transition hover:border-brand/40 hover:bg-raised">
                <span>{decode(p.title.rendered)}</span>
                <ArrowRight size={16} className="shrink-0 text-fg-3" />
              </a>
            ))}
            <a href="/blog/" className="block px-1 pt-1 text-sm text-brand">
              All posts
            </a>
          </div>
        </>
      )}

      <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn-primary mt-10 w-full">
        Follow @codergallery on Instagram <ArrowUpRight size={16} />
      </a>
    </div>
  );
}
