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

  const row = 'rule py-5';
  return (
    <div className="container max-w-lg pb-16 pt-28 sm:pt-36">
      <div className="rule flex items-center justify-between pt-4">
        <span className="meta">@codergallery</span>
        <span className="meta">Since 2016</span>
      </div>
      <h1 className="h-page mt-10 !text-5xl">
        Learn it. <em>Ship it.</em>
      </h1>
      <p className="muted mt-4">Everything from the page in one place. Built by Saifullah Khan.</p>

      <ul className="mt-10 [&>li:last-child]:border-b [&>li:last-child]:border-[color:var(--h-line)]">
        <li className={row}>
          <Link to="/components" className="work group flex w-full items-center gap-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)]">
              <Boxes size={19} />
            </span>
            <span className="flex-1">
              <span className="work-title block font-medium">Free React components</span>
              <span className="muted text-sm">{registry.length} animated, copy-paste, zero dependencies</span>
            </span>
            <ArrowRight size={17} className="h-arrow muted" />
          </Link>
        </li>
        {courseIndex.map((c) => (
          <li key={c.slug} className={row}>
            <Link to={`/learn/${c.slug}`} className="work group flex w-full items-center gap-5">
              <span className="meta grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)] !text-[11px] !text-[color:var(--h-ink)]">{c.lang.toUpperCase()}</span>
              <span className="flex-1">
                <span className="work-title block font-medium">{c.title} course</span>
                <span className="muted text-sm">{lessonCount(c)} free lessons · no sign-up</span>
              </span>
              <ArrowRight size={17} className="h-arrow muted" />
            </Link>
          </li>
        ))}
        <li className={row}>
          <Link to="/playground" className="work group flex w-full items-center gap-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--h-line-2)]">
              <Terminal size={19} />
            </span>
            <span className="flex-1">
              <span className="work-title block font-medium">Playground</span>
              <span className="muted text-sm">Run JS, React and TypeScript in your browser</span>
            </span>
            <ArrowRight size={17} className="h-arrow muted" />
          </Link>
        </li>
      </ul>

      {posts.length > 0 && (
        <>
          <div className="meta mt-12 flex items-center gap-2">
            <BookOpen size={13} /> From the journal
          </div>
          <ul className="mt-3">
            {posts.map((p) => (
              <li key={p.id} className="rule">
                <a href={p.link} className="work group flex items-center justify-between gap-3 py-4 text-[15px]">
                  <span className="work-title">{decode(p.title.rendered)}</span>
                  <ArrowRight size={16} className="h-arrow muted shrink-0" />
                </a>
              </li>
            ))}
          </ul>
          <a href="/blog/" className="h-link mt-3 text-sm">
            All posts <ArrowRight size={14} className="h-arrow" />
          </a>
        </>
      )}

      <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="h-btn mt-12 w-full justify-center">
        Follow @codergallery on Instagram <ArrowUpRight size={16} className="h-arrow" />
      </a>
    </div>
  );
}
