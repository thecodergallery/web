import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface Post {
  id: number;
  link: string;
  date: string;
  title: { rendered: string };
}

/** Latest WordPress posts from /blog (homepage only). Hidden if the blog can't be reached (e.g. local dev). */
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
    <section className="gallery-width hm-section" aria-labelledby="posts-title">
      <div className="hm-head">
        <h2 id="posts-title" className="hm-title">Fresh reads. <span className="hm-quiet">Short, honest and code-first.</span></h2>
        <a href="/blog/" className="alt-action">All posts <ArrowRight size={16} className="hm-arrow" /></a>
      </div>
      <ul className="row-list row-posts">
        {posts.map((p) => (
          <li key={p.id}>
            <a href={p.link}>
              <span><strong>{decode(p.title.rendered)}</strong><small>{new Date(p.date).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}</small></span>
              <i aria-hidden="true"><ArrowUpRight size={22} /></i>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
