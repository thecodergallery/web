import type { UiStyle } from '@/registry';

/** The three UI styles as the site describes them. */
export const UI_STYLE_INFO: { id: UiStyle; name: string; hint: string }[] = [
  { id: 'mechanical', name: 'Mechanical', hint: 'Solid edges, keys that press' },
  { id: 'glass', name: 'Glass', hint: 'See-through layers over a picture' },
  { id: 'soft', name: 'Soft', hint: 'Gentle shadows, buttons that squash' },
];
