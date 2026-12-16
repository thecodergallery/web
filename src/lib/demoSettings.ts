import type { RegistryItem } from '@/registry';

// Share only the controls available on the homepage, including on a direct visit.
export function demoSettings(item: RegistryItem, params: URLSearchParams) {
  const values = { ...item.defaults };
  const color = params.get('color') ?? '';
  const validColor = /^#[0-9a-f]{6}$/i.test(color);
  if (item.slug === 'kinetic-knot') {
    if (validColor) values.color = color;
    const speed = params.get('speed');
    if (speed === '0' || speed === '0.85') values.speed = Number(speed);
  }
  if (item.slug === 'split-flap') {
    const word = params.get('word')?.trim().slice(0, 8);
    if (word) {
      values.words = [word];
      values.stepMs = 30;
    }
    if (validColor) values.textColor = color;
  }
  return values;
}
