import { useSearchParams } from 'react-router-dom';
import { Heart, Search, X } from 'lucide-react';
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
  const category = params.get('category') ?? 'All';
  const q = params.get('q') ?? '';
  const saved = params.get('saved') === '1';
  const { toggle, isFav } = useFavorites();
  useSeo(
    `${registry.length} free animated React components | CoderGallery`,
    'Browse and customize React components, sections and page templates. Copy the source or install with one command.',
    '/components',
  );

  const list = (category === 'All' ? collection : registry).filter(
    (r) =>
      (category === 'All' || r.category === category) &&
      (!saved || isFav(r.slug)) &&
      `${r.name} ${r.tagline} ${r.category}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  return (
    <div className="gallery-width library-page">
      <div className="library-head">
        <h1>
          Component <em>library</em>
        </h1>
        <div className="library-tools">
          <label className="relative">
            <Search size={17} className="muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              value={q}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Search components"
              aria-label="Filter components"
            />
            {q && (
              <button onClick={() => update('q', '')} aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </label>
          <button aria-pressed={saved} onClick={() => update('saved', saved ? '' : '1')}>
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
            Saved
          </button>
        </div>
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
