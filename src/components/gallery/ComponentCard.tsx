import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { RegistryItem } from '@/registry';
import { LiveMount } from './LiveMount';

/** The values a demo starts with. Each component keeps its own colours (no shared tint). */
export const toned = (item: RegistryItem) => ({ ...item.defaults });
export const pad = (n: number) => String(n).padStart(2, '0');

/** A live demo, mounted only while on screen. Sections and templates render at 2x and scale down, like a page thumbnail. */
export function LivePreview({ item, zoom = 0.5 }: { item: RegistryItem; zoom?: number }) {
  const inv = `${100 / zoom}%`;
  return (
    <LiveMount className="pointer-events-none absolute inset-0" aria-hidden inert>
      <div
        className={`absolute left-0 top-0 origin-top-left ${item.fullBleed ? '' : 'flex items-center justify-center'}`}
        style={{ width: inv, height: inv, transform: `scale(${zoom})` }}
      >
        {item.preview(toned(item))}
      </div>
    </LiveMount>
  );
}

/** A card in the gallery: live thumbnail, name, category, tagline. One overlay link, so demo links never nest. */
export function ComponentCard({ item, n }: { item: RegistryItem; n: number }) {
  return (
    <div className="work group relative">
      <div className="tile h-56 sm:h-60">
        <LivePreview item={item} zoom={item.section || item.category === 'Templates' ? 0.5 : 0.7} />
        <span className="tile-go" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      </div>
      <div aria-hidden="true">
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h3 className="work-title text-[16px] font-medium tracking-tight">{item.name}</h3>
            {item.isNew && <span className="rounded-full border border-[color:var(--h-line-2)] px-2 py-0.5 text-[11px] font-medium">New</span>}
          </div>
          <span className="meta">
            {item.category} · {pad(n)}
          </span>
        </div>
        <p className="muted mt-1.5 line-clamp-1 text-sm">{item.tagline}</p>
      </div>
      <Link to={`/components/${item.slug}`} className="tile-link rounded-[18px]" aria-label={`${item.name}, ${item.category}: ${item.tagline}`} />
    </div>
  );
}
