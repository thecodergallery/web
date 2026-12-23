import type { RegistryItem } from '@/registry';

const aliases: Record<string, string> = {
  'sign-in-panel': 'login log in signin signup sign up authentication register password',
  'faq-stack': 'accordion collapsible questions answers',
  'morphing-navbar': 'navigation nav bar header menu',
  'keycap-cta': 'button keyboard call to action',
  'contour-cta': 'button call to action',
  'tactile-keys': 'buttons keyboard shortcuts',
  'odometer-pricing': 'prices plans subscription',
  'booking-widget': 'calendar appointment scheduler',
  'logo-marquee': 'infinite slider carousel',
  'testimonial-columns': 'reviews social proof',
  'contact-section': 'form message',
  'newsletter-signup': 'email subscribe form',
  'local-business-template': 'restaurant cafe bistro',
  'law-firm-template': 'lawyer attorney legal',
  'dental-clinic-template': 'dentist healthcare',
  'relay-board': 'ai agents workflow orchestration graph',
  'patch-bay': 'ai integrations tools connectors beam',
  'crew-dispatch': 'ai agents team prompt',
  'model-dial': 'ai model picker selector orbit',
  'typing-deck': 'ai prompt keyboard chat',
  'quiz-deck': 'test questions exam',
  'flip-dot-weather': 'forecast dither',
  'strip-recorder': 'area line chart graph',
  'piston-bars': 'bar chart graph stacked',
  'tick-dial': 'pie donut chart graph progress rings',
  'day-keys': 'heatmap calendar chart contributions activity',
};

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function searchComponents(items: RegistryItem[], query: string) {
  const term = normalize(query);
  if (!term) return items;
  const words = term.split(' ');
  const score = (item: RegistryItem) => {
    const title = normalize(item.name);
    if (title === term) return 4;
    if (title.includes(term)) return 3;
    const keywords = normalize(`${title} ${item.category} ${aliases[item.slug] ?? ''}`);
    if (words.every((word) => keywords.includes(word))) return 2;
    const description = normalize(item.tagline);
    return words.every((word) => keywords.includes(word) || description.includes(word)) ? 1 : 0;
  };
  return items.map((item) => ({ item, rank: score(item) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .map(({ item }) => item);
}
