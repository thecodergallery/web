import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';
import type { RegistryItem } from '@/registry';
import { LiveMount } from './LiveMount';
import { TemplatePreviewLink } from './TemplatePreviewLink';

import { toned } from './cardUtils';
import { useAccent } from '@/lib/accent';

function PreviewContent({ item, zoom }: { item: RegistryItem; zoom: number }) {
  const accent = useAccent().value;
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(zoom);
  useEffect(() => {
    const box = stage.current!;
    if (!item.section) return;
    // A consistent desktop layout, even when the gallery changes column count.
    const resize = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width > 0) setScale(width / 1120);
    });
    resize.observe(box);
    return () => resize.disconnect();
  }, [item.section]);
  const inv = `${100 / scale}%`;
  return (
    <div className="absolute inset-0" ref={stage} data-tone={item.transparentPreview ? String(toned(item).theme ?? '') || undefined : undefined}>
      <div
        className={`absolute left-0 top-0 origin-top-left ${item.fullBleed ? '' : 'flex items-center justify-center'}`}
        style={{ width: inv, height: inv, transform: `scale(${scale})` }}
      >
        {item.preview(toned(item, accent))}
      </div>
    </div>
  );
}

// Vite fingerprints the URLs so a refreshed screenshot bypasses the year-long image cache.
const thumbnails = import.meta.glob<string>('/src/assets/templates/*.webp', { eager: true, import: 'default' });

export function CardPreview({ item, zoom = 0.7 }: { item: RegistryItem; zoom?: number }) {
  const thumbnail = thumbnails[`/src/assets/templates/${item.slug}.webp`];
  if (thumbnail) {
    return (
      <img className="template-thumbnail" src={thumbnail} alt="" width="1368" height="900" loading="lazy" decoding="async" />
    );
  }

  return (
    <LiveMount className="pointer-events-none absolute inset-0" aria-hidden inert>
      <PreviewContent key={item.slug} item={item} zoom={zoom} />
    </LiveMount>
  );
}

export function ComponentCard({ item, saved, onSave }: { item: RegistryItem; saved: boolean; onSave: () => void }) {
  return (
    <article className="showpiece library-card group">
      <div className="tile">
        <CardPreview item={item} zoom={item.section ? 0.34 : 0.72} />
        <span className="tile-go" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      </div>
      <h3>{item.name}</h3>
      <Link
        to={`/components/${item.slug}`}
        className="tile-link"
        aria-label={`${item.name}, ${item.category}. ${item.tagline}`}
      />
      {item.previewProject ? (
        <TemplatePreviewLink item={item} className="h-link relative z-[4] min-h-7 text-[13px]" />
      ) : (
        <p>{item.category}</p>
      )}
      <button className="nav-icon" onClick={onSave} aria-pressed={saved} aria-label={`Save ${item.name}`}>
        <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
      </button>
    </article>
  );
}
