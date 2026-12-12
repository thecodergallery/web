import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { categories, registry } from '@/registry';
import { ComponentCard } from '@/components/gallery/ComponentCard';
import { useSeo } from '@/lib/useSeo';

export default function ComponentsIndex() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'All';
  const q = params.get('q') ?? '';
  useSeo(
    `${registry.length} free animated React components | CoderGallery`,
    'Copy-paste animated React components: backgrounds, text animations, cards and cursor effects. Zero dependencies, live controls, one-command install.',
    '/components',
  );

  const list = useMemo(
    () =>
      registry.filter(
        (r) =>
          (category === 'All' || r.category === category) &&
          (!q || `${r.name} ${r.tagline} ${r.category}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [category, q],
  );

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  return (
    <div className="container pb-10 pt-36">
      <div className="mono-label text-brand">Components</div>
      <h1 className="display mt-3 text-5xl sm:text-6xl">
        Copy. Paste. <span className="text-brand-gradient">Move.</span>
      </h1>
      <p className="lede mt-4 max-w-2xl">
        {registry.length} animated React components with zero dependencies. Open one to tweak it live, then copy the code, run the install command, or copy a prompt for your AI editor.
      </p>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categories">
          {['All', ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={category === c}
              onClick={() => update('category', c)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                category === c ? 'border-transparent bg-brand-gradient font-medium text-[hsl(var(--primary-foreground))]' : 'border-line-strong text-fg-2 hover:text-foreground'
              }`}
            >
              {c}
              <span className="ml-1.5 opacity-60">{c === 'All' ? registry.length : registry.filter((r) => r.category === c).length}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-3" />
          <input
            value={q}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Search components"
            className="w-full rounded-full border border-line-strong bg-card py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-fg-3 focus:border-brand"
          />
        </label>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <ComponentCard key={item.slug} item={item} />
        ))}
      </div>
      {!list.length && <p className="mt-16 text-center text-fg-2">No components match “{q}”.</p>}
    </div>
  );
}
