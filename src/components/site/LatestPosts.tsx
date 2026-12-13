import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface Post {
  id: number;
  link: string;
  date: string;
  title: { rendered: string };
}

/** Latest WordPress posts from /blog (homepage only; styled by .cg-home). Hidden if the blog can't be reached (e.g. local dev). */
export function LatestPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    fetch('/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,date,title', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => Array.isArray(d) && setPosts(d))
      .catch(() => {});
  }, []);
  if (!posts.length) return null;
  const decode = (s: string) => {
    const t = document.createElement('textarea');
    t.innerHTML = s;
    return t.value;
  };
  return (
    <section className="container pb-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="meta">From the journal</span>
          <h2 className="h-title mt-4">
            Fresh <em>reads.</em>
          </h2>
        </div>
        <a href="/blog/" className="h-link">
          All posts <ArrowRight size={15} className="h-arrow" />
        </a>
      </div>
      <ul className="mt-12">
        {posts.map((p) => (
          <li key={p.id} className="rule">
            <a href={p.link} className="work group grid items-baseline gap-2 py-6 sm:grid-cols-[10rem_1fr_auto] sm:gap-8">
              <span className="meta">{new Date(p.date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              <h3 className="work-title text-xl font-medium leading-snug tracking-tight">{decode(p.title.rendered)}</h3>
              <ArrowUpRight size={18} className="muted hidden sm:block" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
