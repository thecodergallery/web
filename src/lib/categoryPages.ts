import { registry, type RegistryItem } from '@/registry';

/** One landing page per category, so searches such as "react text animations" have a page to land on.
 *  `kind` is the plain name of one item, used in titles, summaries and llms.txt. */
export type CategoryPage = {
  category: string;
  slug: string;
  kind: string;
  heading: string;
  title: string;
  intro: string;
  what: [question: string, answer: string];
};

export const categoryPages: CategoryPage[] = [
  {
    category: 'Sections',
    slug: 'sections',
    kind: 'page section',
    heading: 'React page sections',
    title: 'free React sections: heroes, pricing, FAQ, navbars',
    intro: 'Ready-made React sections for landing pages: heroes, navbars, pricing tables, testimonials, FAQs, calls to action, contact sections, 404 pages and footers. Each one is a single component you can edit.',
    what: ['Which sections do I need for a landing page?', 'A common order is navbar, hero, features, how it works, proof such as stats or testimonials, pricing or booking, FAQ, call to action and footer. CoderGallery has sections for each of these steps.'],
  },
  {
    category: 'Templates',
    slug: 'templates',
    kind: 'website template',
    heading: 'React website templates',
    title: 'free React website templates',
    intro: 'Complete React website templates for agencies, SaaS products, portfolios and local businesses. Open the full-page preview, change the brand and colours, then copy the code into your project.',
    what: ['Can I use these templates for client work?', 'Yes. The templates are free and MIT licensed, so you can use them in personal, commercial and client projects, and change anything in the code.'],
  },
  {
    category: 'Backgrounds',
    slug: 'backgrounds',
    kind: 'animated background',
    heading: 'React animated backgrounds',
    title: 'free animated React backgrounds',
    intro: 'Animated backgrounds for React: gradients, particles, beams, waves, light rays and flow fields. Put one behind a hero, a call to action or a whole page and change the colours with props.',
    what: ['How do I put an animated background behind my content?', 'Install the background, render it inside a container and place your content on top of it. Every component page has a live preview, the full props list and a usage example to copy.'],
  },
  {
    category: 'Text Animations',
    slug: 'text-animations',
    kind: 'text animation',
    heading: 'React text animations',
    title: 'free React text animations',
    intro: 'Text animations for React headings and hero copy: split text, scramble, typewriter, split-flap, rotating words, shiny text and number tickers.',
    what: ['Do I need Framer Motion or GSAP for these text animations?', 'No. CoderGallery text animations have no dependencies besides React, so there is no animation library to add.'],
  },
  {
    category: 'Cards & UI',
    slug: 'cards-ui',
    kind: 'UI component',
    heading: 'React cards and UI components',
    title: 'free React cards and UI components',
    intro: 'Cards and interface components for React: carousel, command palette, modal, color picker, kanban board, toasts, step forms, docks, sidebars and interactive cards.',
    what: ['Can I use these next to shadcn/ui?', 'Yes. The components install with the shadcn CLI and land in your project as plain files, so they can sit next to your shadcn/ui components.'],
  },
  {
    category: 'Scroll & Cursor',
    slug: 'scroll-cursor',
    kind: 'scroll or cursor effect',
    heading: 'React scroll and cursor effects',
    title: 'free React scroll and cursor effects',
    intro: 'Scroll and cursor effects for React: stacked scrolling, zoom reveals, scroll highlights, marquees, magnetic buttons, click sparks and cursor followers.',
    what: ['Do these scroll effects need an extra library?', 'No. CoderGallery scroll and cursor effects have no dependencies besides React.'],
  },
];

const byCategory = new Map(categoryPages.map((p) => [p.category, p]));
export const publishedCategoryPages = categoryPages.filter((p) => registry.some((r) => r.category === p.category));
export const kindOf = (item: RegistryItem) => byCategory.get(item.category)?.kind ?? 'component';
export const categoryPath = (category: string) => {
  const page = byCategory.get(category);
  return page ? `/components/${page.slug}` : `/components?category=${encodeURIComponent(category)}`;
};
export const itemsIn = (category: string) => registry.filter((r) => r.category === category);

/** Questions shown on a category page, and repeated word for word in its structured data. */
export const categoryQuestions = (page: CategoryPage): [string, string][] => [
  page.what,
  ['How do I install one?', 'Run the install command shown on the component page, such as npx shadcn@latest add @codergallery/usage-pricing, or copy the files by hand. The code lands in your project and you own it.'],
  ['Do they support TypeScript and Tailwind CSS?', 'Yes. Every item comes in four versions: JavaScript or TypeScript, each with plain CSS or Tailwind CSS.'],
];

/** One plain sentence or two that say what a component is. Shown on its page and used in llms.txt. */
export const summaryOf = (item: RegistryItem) =>
  `${item.name} is a free ${kindOf(item)} for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.`;

export const relatedTo = (item: RegistryItem) => {
  const all = itemsIn(item.category);
  const at = all.indexOf(item);
  return Array.from({ length: Math.min(6, all.length - 1) }, (_, i) => all[(at + i + 1) % all.length]);
};
