import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '@/lib/theme';
import { searchComponents } from '@/lib/componentSearch';
import { registry } from '@/registry';
import { GitHubStars } from './GitHubStars';
import { AccentSwitch } from './AccentSwitch';

const NAV = [
  { label: 'Components', to: '/components' },
  { label: 'Templates', to: '/components/templates' },
  { label: 'Playground', to: '/playground' },
  { label: 'Learn', to: '/learn' },
  { label: 'Blog', to: '/blog/', external: true },
];
export const INSTAGRAM = 'https://instagram.com/codergallery';

function QuickSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const matches = searchComponents(registry, query).slice(0, 7);
  const show = () => {
    setQuery('');
    dialog.current?.showModal();
  };
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  return (
    <>
      <button
        onClick={show}
        className="find-trigger"
        aria-label="Search components"
        aria-keyshortcuts="Meta+k Control+k"
      >
        <Search size={17} />
        <span>Search</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="quick-search"
        aria-label="Component search"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <form
            className="flex items-center gap-3 border-b p-4"
            onSubmit={(e) => {
              e.preventDefault();
              dialog.current?.close();
              navigate('/components?q=' + encodeURIComponent(query));
            }}
          >
            <Search size={19} />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent outline-none"
              placeholder="Search components…"
              aria-label="Search by name or category"
            />
            <button type="button" aria-label="Close search" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
          </form>
          <div className="p-2" onClick={() => dialog.current?.close()}>
            {!matches.length && <p role="status" className="muted p-3 text-sm">No matches. Try “pricing”, “login” or “backgrounds”.</p>}
            {matches.map((r) => (
              <Link key={r.slug} to={'/components/' + r.slug}>
                {r.name} <span className="muted ml-auto text-xs">{r.category}</span>
                <ChevronRight size={15} />
              </Link>
            ))}
            <Link to={'/components?q=' + encodeURIComponent(query)} className="text-[color:var(--h-accent)]">
              Search the full library <ArrowUpRight size={16} />
            </Link>
            <Link to="/components?saved=1">
              <Heart size={15} /> Saved components
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function SiteNav() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const active =
    pathname === '/components/templates'
      ? '/components/templates'
      : '/' + pathname.split('/')[1];
  const links = NAV.map((n) =>
    n.external ? (
      <a key={n.to} href={n.to}>
        {n.label} <ArrowUpRight size={13} />
      </a>
    ) : (
      <Link key={n.to} to={n.to} aria-current={active === n.to ? 'page' : undefined}>
        {n.label}
      </Link>
    ),
  );
  // Slides one highlight under the link you point at.
  const slide = (e: { currentTarget: HTMLElement; target: EventTarget }) => {
    const a = (e.target as Element).closest('a');
    if (!a) return;
    const box = e.currentTarget.style;
    box.setProperty('--x', `${a.offsetLeft}px`);
    box.setProperty('--w', `${a.offsetWidth}px`);
    box.setProperty('--on', '1');
  };
  const rest = (e: { currentTarget: HTMLElement }) => e.currentTarget.style.setProperty('--on', '0');
  return (
    <header
      className="gallery-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <nav
        className="gallery-width gallery-nav"
        aria-label="Main"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false);
        }}
      >
        <Logo />
        <div className="gallery-links" onPointerOver={slide} onFocus={slide} onPointerLeave={rest} onBlur={rest}>{links}</div>
        <div className="nav-tools">
          <QuickSearch />
          <GitHubStars className="nav-star" />
          <AccentSwitch />
          <button
            onClick={toggle}
            className="nav-icon"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={19} /> : <Moon size={18} />}
          </button>
          <button
            className="nav-icon nav-menu"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <div className="mobile-links">
            {links}
            <Link to="/ai">Use with AI</Link>
            <Link to="/components?saved=1">Saved components</Link>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">
              Follow @codergallery <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
