import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { courseIndex, lessonCount } from '@/lib/learn';
import { registry } from '@/registry';
import { itemsIn } from '@/lib/categoryPages';
import { useSeo } from '@/lib/useSeo';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { PageHeader } from '@/components/site/PageHeader';

type Post = { id: number; link: string; title: { rendered: string } };

const Row = ({ to, href, title, note }: { to?: string; href?: string; title: ReactNode; note?: string }) => {
  const inner = <><span><strong>{title}</strong>{note && <small>{note}</small>}</span><i aria-hidden="true"><ArrowUpRight size={19} /></i></>;
  return <li>{to ? <Link to={to}>{inner}</Link> : <a href={href}>{inner}</a>}</li>;
};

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
  return (
    <div className="container is-narrow pg pg-links">
      <PageHeader title="Learn it." quiet="Ship it." lede="Everything from @codergallery in one place." />
      <ul className="row-list mt-10">
        <Row to="/components" title="React components" note={`${registry.length} free, animated, ready to copy`} />
        <Row to="/components/templates" title="Website templates" note={`${itemsIn('Templates').length} complete sites`} />
        <Row to="/ai" title="MCP server for AI" note="Claude Code, Cursor, Codex and more" />
        {courseIndex.map((c) => <Row key={c.slug} to={`/learn/${c.slug}`} title={`Learn ${c.title}`} note={`${lessonCount(c)} free lessons`} />)}
        <Row to="/playground" title="Playground" note="Run JavaScript, React and TypeScript" />
      </ul>
      {posts.length > 0 && (
        <>
          <h2 className="mt-12 text-xl font-semibold tracking-tight">Latest posts</h2>
          <ul className="row-list mt-4">{posts.map((p) => <Row key={p.id} href={p.link} title={decode(p.title.rendered)} />)}</ul>
        </>
      )}
      <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="main-action mt-10 w-full">Follow @codergallery <ArrowUpRight size={16} /></a>
    </div>
  );
}
