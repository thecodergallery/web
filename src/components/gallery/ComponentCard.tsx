import { Link } from 'react-router-dom';
import type { RegistryItem } from '@/registry';
import { LiveMount } from './LiveMount';

/* Flat gallery tones used to re-light the demos in grids (the stage is always dark). */
export const SAGE = '#B3C7A6';
export const CLAY = '#D98E6E';
const TONE: Record<string, string> = { color: SAGE, spotlightColor: SAGE, sparkColor: SAGE, color1: SAGE, color2: CLAY };
export const toned = (item: RegistryItem) => {
  const v = { ...item.defaults };
  for (const k of Object.keys(TONE)) if (k in v) v[k] = TONE[k];
  return v;
};
export const pad = (n: number) => String(n).padStart(2, '0');

/** A framed work: live thumbnail on a mat, number, name, category, tagline. */
export function ComponentCard({ item, n }: { item: RegistryItem; n: number }) {
  return (
    <Link to={`/components/${item.slug}`} className="work group block">
      <div className="frame">
        <LiveMount className="frame-stage pointer-events-none h-56 sm:h-60">
          {/* Render the demo at 2x size, then scale it down: a true thumbnail of the full preview. */}
          <div className={`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 ${item.fullBleed ? '' : 'flex items-center justify-center'}`}>
            {item.preview(toned(item))}
          </div>
        </LiveMount>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="meta">No. {pad(n)}</span>
          <h3 className="work-title text-[17px] font-medium tracking-tight">{item.name}</h3>
        </div>
        <span className="meta">{item.category}</span>
      </div>
      <p className="muted mt-1.5 line-clamp-1 text-sm">{item.tagline}</p>
    </Link>
  );
}
