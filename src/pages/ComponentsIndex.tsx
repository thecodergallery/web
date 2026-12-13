import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { categories, registry } from '@/registry';
import { ComponentCard } from '@/components/gallery/ComponentCard';
import { useSeo } from '@/lib/useSeo';
import { PageHeader } from '@/components/site/PageHeader';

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
    <div className="container pb-16 pt-32 sm:pt-40">
      <PageHeader
        eyebrow="The collection"
        aside={`${registry.length} works · ${categories.length} rooms`}
        title={<>Copy. Paste. <em>Move.</em></>}
        lede={`${registry.length} animated React components with zero dependencies. Open one to tweak it live, then copy the code, run the install command, or copy a prompt for your AI editor.`}
      />

      <div className="rule-2 mt-14 flex flex-col gap-4 pt-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categories">
          {['All', ...categories].map((c) => (
            <button key={c} role="tab" aria-selected={category === c} onClick={() => update('category', c)} className="tab-h">
              {c}
              <span className="ml-1.5 opacity-60">{c === 'All' ? registry.length : registry.filter((r) => r.category === c).length}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <Search size={16} className="muted pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
          <input value={q} onChange={(e) => update('q', e.target.value)} placeholder="Search components" aria-label="Search components" className="field-h py-2.5 pl-10 pr-4 text-sm" />
        </label>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <ComponentCard key={item.slug} item={item} n={registry.indexOf(item) + 1} />
        ))}
      </div>
      {!list.length && <p className="muted mt-16 text-center">No components match “{q}”.</p>}
    </div>
  );
}
