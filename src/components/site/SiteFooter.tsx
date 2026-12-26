import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { INSTAGRAM } from './SiteNav';
import { categoryPath } from '@/lib/categoryPages';
import { categories, registry } from '@/registry';

const year = new Date().getFullYear();

export function SiteFooter() {
  const cols = [
    { title: 'Components', links: categories.map((c) => ({ label: c, to: categoryPath(c) })) },
    {
      title: 'Learn',
      links: [
        { label: 'JavaScript', to: '/learn/javascript' },
        { label: 'React', to: '/learn/react' },
        { label: 'TypeScript', to: '/learn/typescript' },
        { label: 'Playground', to: '/playground' },
      ],
    },
    {
      title: 'CoderGallery',
      links: [
        { label: 'About', to: '/about' },
        { label: 'Founder', to: '/founder' },
        { label: 'Press kit', to: '/press' },
        { label: 'Contact', to: '/contact' },
        { label: 'MCP server for AI', to: '/ai' },
        { label: 'Blog', to: '/blog/', external: true },
        { label: 'Instagram', to: INSTAGRAM, external: true },
        { label: 'X', to: 'https://x.com/codergallery', external: true },
      ],
    },
  ];
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-[color:var(--h-line)]">
      <div className="container grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="muted mt-4 max-w-xs text-sm">
            {registry.length} free animated React components, beginner lessons and a playground. Copy, paste, ship.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="meta">{c.title}</div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  {'external' in l && l.external ? (
                    <a href={l.to} className="text-fg-2 transition hover:text-foreground" {...(l.to.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                      {l.label}
                    </a>
                  ) : (
                    <Link to={l.to} className="text-fg-2 transition hover:text-foreground">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container flex flex-col items-start justify-between gap-2 pb-6 text-xs text-fg-3 sm:flex-row">
        <span>© {year} CoderGallery. Components are free to use in personal and commercial projects.</span>
        <span>Built by <Link to="/founder" className="underline underline-offset-4 transition hover:text-foreground">Saifullah Khan</Link></span>
      </div>
      <div className="foot-word" aria-hidden="true">
        {[...'CoderGallery'].map((letter, i) => <span key={i}>{letter}</span>)}
      </div>
    </footer>
  );
}
