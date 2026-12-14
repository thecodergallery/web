import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '@/lib/theme';
import { GitHubStars } from './GitHubStars';

export const NAV = [
  { label: 'Components', to: '/components' },
  { label: 'Learn', to: '/learn' },
  { label: 'Playground', to: '/playground' },
  { label: 'Use with AI', to: '/ai' },
  { label: 'Blog', to: '/blog/', external: true },
];

export const INSTAGRAM = 'https://instagram.com/codergallery';

function ThemeToggle() {
  const { dark, toggle } = useTheme();
  return (
    <button onClick={toggle} className="grid h-9 w-9 place-items-center rounded-full text-fg-2 transition hover:bg-raised hover:text-foreground" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] transition lg:px-3.5 ${isActive ? 'bg-[color:var(--h-sunk)] text-foreground' : 'text-fg-2 hover:text-foreground'}`;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <nav className="glass-nav mx-auto flex h-14 max-w-[1160px] items-center justify-between rounded-full pl-5 pr-2" aria-label="Main">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          {NAV.map((n) =>
            n.external ? (
              <a key={n.to} href={n.to} className="whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] text-fg-2 transition hover:text-foreground lg:px-3.5">
                {n.label}
              </a>
            ) : (
              <NavLink key={n.to} to={n.to} className={linkCls}>
                {n.label}
              </NavLink>
            ),
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <GitHubStars />
          <ThemeToggle />
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn-primary hidden !min-h-[40px] !px-4 !py-2 !text-[14px] lg:inline-flex">
            Follow @codergallery
          </a>
          <button className="grid h-10 w-10 place-items-center rounded-full md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Open menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="glass-nav mx-auto mt-2 max-w-[1160px] rounded-3xl p-3 md:hidden">
          {NAV.map((n) =>
            n.external ? (
              <a key={n.to} href={n.to} className="block rounded-2xl px-4 py-3 text-lg">
                {n.label}
              </a>
            ) : (
              <NavLink key={n.to} to={n.to} className="block rounded-2xl px-4 py-3 text-lg">
                {n.label}
              </NavLink>
            ),
          )}
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="btn-primary mt-2 w-full">
            Follow @codergallery
          </a>
        </div>
      )}
    </header>
  );
}
