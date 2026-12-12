import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { RegistryItem } from '@/registry';
import { LiveMount } from './LiveMount';

export function ComponentCard({ item }: { item: RegistryItem }) {
  return (
    <Link to={`/components/${item.slug}`} className="card-spot group block">
      <LiveMount className="stage pointer-events-none relative h-52 overflow-hidden rounded-t-[13px]">
        {/* Render the demo at 2x size, then scale it down: a true thumbnail of the full preview. */}
        <div className={`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 ${item.fullBleed ? '' : 'flex items-center justify-center'}`}>
          {item.preview(item.defaults)}
        </div>
      </LiveMount>
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[17px] font-semibold">{item.name}</h3>
            {item.isNew && <span className="rounded-full bg-brand-tint px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-brand">New</span>}
          </div>
          <p className="mt-1 line-clamp-2 text-sm text-fg-2">{item.tagline}</p>
        </div>
        <ArrowUpRight size={18} className="mt-1 text-fg-3 transition group-hover:text-brand" />
      </div>
    </Link>
  );
}
