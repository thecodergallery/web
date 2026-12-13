import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search, X } from 'lucide-react';
import { categories, registry } from '@/registry';
import { useFavorites } from '@/lib/favorites';

/** Every component, grouped by room, with search (press "/") and the visitor's favourites on top. */
export function ComponentSidebar({ current, onNavigate, autoFocus = false }: { current: string; onNavigate?: () => void; autoFocus?: boolean }) {
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const { favs } = useFavorites();

  useEffect(() => {
    if (autoFocus) input.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [autoFocus]);

  const match = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (slug: string) => {
      if (!s) return true;
      const r = registry.find((x) => x.slug === slug)!;
      return `${r.name} ${r.tagline} ${r.category}`.toLowerCase().includes(s);
    };
  }, [q]);

  const groups = [
    ...(favs.length ? [{ title: 'Favourites', items: favs.filter((s) => registry.some((r) => r.slug === s)) }] : []),
    ...categories.map((c) => ({ title: c, items: registry.filter((r) => r.category === c).map((r) => r.slug) })),
  ]
    .map((g) => ({ ...g, items: g.items.filter(match) }))
    .filter((g) => g.items.length);

  return (
    <nav aria-label="All components" className="text-[14px]">
      <label className="relative block">
        <Search size={15} className="muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && (setQ(''), e.currentTarget.blur())}
          placeholder="Search"
          aria-label="Search components"
          className="field-h py-2 pl-9 pr-9 text-[13.5px]"
        />
        {q ? (
          <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="muted absolute right-3 top-1/2 -translate-y-1/2 hover:text-[color:var(--h-ink)]">
            <X size={14} />
          </button>
        ) : (
          <kbd className="kbd-h pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 lg:inline-grid" aria-hidden="true">
            /
          </kbd>
        )}
      </label>

      <div className="mt-6 space-y-6">
        {groups.map((g) => (
          <div key={g.title}>
            <div className="meta mb-2 flex items-center gap-1.5">
              {g.title === 'Favourites' && <Heart size={11} className="fill-current" />}
              {g.title}
            </div>
            <ul>
              {g.items.map((slug) => {
                const r = registry.find((x) => x.slug === slug)!;
                const on = slug === current;
                return (
                  <li key={`${g.title}-${slug}`}>
                    <Link
                      to={`/components/${slug}`}
                      onClick={onNavigate}
                      aria-current={on ? 'page' : undefined}
                      className={`side-link flex items-center justify-between gap-2 py-1.5 pl-3 ${on ? 'is-on' : ''}`}
                    >
                      <span className="truncate">{r.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {!groups.length && <p className="muted text-[13px]">Nothing matches “{q}”.</p>}
      </div>
    </nav>
  );
}
