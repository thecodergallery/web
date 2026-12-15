import { ArrowUpRight } from 'lucide-react';
import type { RegistryItem } from '@/registry';

type Props = {
  item: RegistryItem;
  values?: Record<string, unknown>;
  className?: string;
};

export function TemplatePreviewLink({ item, values, className = '' }: Props) {
  if (!item.previewProject) return null;

  const url = new URL(`https://${item.previewProject}.vercel.app/`);
  for (const key of ['brand', 'theme', 'accent']) {
    const value = values?.[key];
    if (typeof value === 'string' && value !== item.defaults[key]) url.searchParams.set(key, value);
  }

  return (
    <a
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Full-page preview of ${item.name} (opens in a new tab)`}
      className={`inline-flex items-center justify-center gap-1.5 ${className}`}
    >
      Full-page preview <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}
