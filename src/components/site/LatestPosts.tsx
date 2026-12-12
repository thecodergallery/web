import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Post {
  id: number;
  link: string;
  date: string;
  title: { rendered: string };
}

/** Latest WordPress posts from /blog. Hidden if the blog can't be reached (e.g. local dev). */
export function LatestPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  useEffect(() => {
    fetch('/blog/wp-json/wp/v2/posts?per_page=3&_fields=id,link,date,title')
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
    <section className="container py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mono-label text-brand">From the blog</div>
          <h2 className="h-section mt-3">Fresh reads.</h2>
        </div>
        <a href="/blog/" className="btn-secondary">
          All posts <ArrowRight size={16} className="btn-arrow" />
        </a>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {posts.map((p) => (
          <a key={p.id} href={p.link} className="card-spot block p-6">
            <div className="font-mono text-xs text-fg-3">{new Date(p.date).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
            <h3 className="mt-3 text-lg font-semibold leading-snug">{decode(p.title.rendered)}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
