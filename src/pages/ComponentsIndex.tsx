import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Terminal, ArrowDownAZ, Heart, LayoutList, Search, X } from 'lucide-react';
import { useLibrary } from '@/components/gallery/useLibrary';
import { searchComponents } from '@/lib/componentSearch';
import { categories, registry } from '@/registry';
import { ComponentCard } from '@/components/gallery/ComponentCard';
import { useSeo } from '@/lib/useSeo';
import { useFavorites } from '@/lib/favorites';

// Give the full library an opening selection across all six categories.
const picks = [
  'kinetic-knot',
  'silk-current',
  'elastic-letters',
  'departure-board-hero',
  'card-stack',
  'tactile-keys',
  'scramble-text',
  'agency-template',
  'tilt-card',
  'terminal-hero',
  'wave-lines',
  'velocity-marquee',
];
const highlights = picks.flatMap((slug) => registry.filter((r) => r.slug === slug));
const collection = [...highlights, ...registry.filter((r) => !picks.includes(r.slug))];

export default function ComponentsIndex() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('category') ?? '';
  const category = categories.includes(requested) ? requested : 'All';
  const q = params.get('q') ?? '';
  const saved = params.get('saved') === '1';
  const sort = params.get('sort') ?? 'featured';
  const { toggle, isFav } = useFavorites();
  const { openBrowse } = useLibrary();
  useSeo(
    `${registry.length} free animated React components | CoderGallery`,
    'Browse and customize React components, sections and page templates. Copy the source or install with one command.',
    '/components',
  );

  const base = sort === 'az' ? [...registry].sort((a, b) => a.name.localeCompare(b.name)) : sort === 'new' ? [...registry.filter((r) => r.isNew), ...registry.filter((r) => !r.isNew)] : category === 'All' ? collection : registry;
  const list = searchComponents(
    base.filter((r) => (category === 'All' || r.category === category) && (!saved || isFav(r.slug))),
    q,
  );
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All' || (key === 'sort' && value === 'featured')) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  return (
    <div className="library-page">
      <div className="lib-crumbs">
        <span>Components</span>
        <span aria-hidden="true">/</span>
        <span className="text-[color:var(--h-ink)]">{category === 'All' ? 'All' : category}</span>
        <button type="button" onClick={openBrowse} className="lib-browse ml-auto lg:!hidden">
          <LayoutList size={14} /> Browse
        </button>
      </div>
      <div className="library-head">
        <div>
          <h1>
            Component <em>library</em>
          </h1>
          <p className="muted mt-3 max-w-xl text-[15.5px] leading-relaxed">
            {registry.length} animated React components, sections and full page templates. Customise them live, then copy the code or install with one command.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 lg:hidden">
          <Link className="lib-pill" to="/components/introduction"><BookOpen size={15} /> Introduction</Link>
          <Link className="lib-pill" to="/components/installation"><Terminal size={15} /> Installation</Link>
        </div>
      </div>
      <div className="library-bar">
        <div className="library-tools">
          <label className="relative">
            <Search size={16} className="muted pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={q} onChange={(e) => update('q', e.target.value)} placeholder="Search components" aria-label="Search components" />
            {q && (
              <button onClick={() => update('q', '')} aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </label>
          <label className="library-sort">
            <ArrowDownAZ size={15} className="muted pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
            <select value={sort} onChange={(e) => update('sort', e.target.value)} aria-label="Sort components">
              <option value="featured">Featured</option>
              <option value="new">Newest</option>
              <option value="az">A to Z</option>
            </select>
          </label>
          <button aria-pressed={saved} onClick={() => update('saved', saved ? '' : '1')}>
            <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
            Saved
          </button>
        </div>
        <p className="meta hidden sm:block" aria-live="polite">
          Showing {list.length} of {registry.length}
        </p>
      </div>
      <div className="library-filters" role="group" aria-label="Categories">
        {['All', ...categories].map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => update('category', c)}>
            {c}
            <span>{c === 'All' ? registry.length : registry.filter((r) => r.category === c).length}</span>
          </button>
        ))}
      </div>
      <div className="library-grid">
        {list.map((item) => (
          <ComponentCard key={item.slug} item={item} saved={isFav(item.slug)} onSave={() => toggle(item.slug)} />
        ))}
      </div>
      {!list.length && (
        <div className="py-16 text-center" role="status">
          <p className="muted">
            {saved && !q && category === 'All'
              ? 'Select the heart on a component to save it here.'
              : 'No components match these filters.'}
          </p>
          <button className="h-link mt-3" onClick={() => setParams({}, { replace: true })}>
            Show all components
          </button>
        </div>
      )}
    </div>
  );
}
