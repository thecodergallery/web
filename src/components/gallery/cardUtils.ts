import type { RegistryItem } from '@/registry';

import { ACCENTS, recolor } from '@/lib/accent';

/** A component's starting settings in the visitor's accent. Templates keep the colours they were designed in. */
export const toned = (item: RegistryItem, accent: string = ACCENTS[0].value) =>
  item.category === 'Templates' ? { ...item.defaults } : { ...recolor(item.defaults, ACCENTS[0].value, accent) };
export const pad = (n: number) => String(n).padStart(2, '0');
