import type { RegistryItem } from '@/registry';

export const toned = (item: RegistryItem) => ({ ...item.defaults });
export const pad = (n: number) => String(n).padStart(2, '0');
