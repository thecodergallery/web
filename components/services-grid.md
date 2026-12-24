# Services Grid

Service cards with icons, what is included and a from price. A light follows the pointer and the arrow turns to face you.

Services Grid is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/services-grid
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/services-grid.json
npx shadcn@latest add https://codergallery.com/r/services-grid-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: services-grid-soft-ts-tw.

## Usage

```jsx
import ServicesGrid from './ServicesGrid';

<ServicesGrid
  services={[
    { title: 'Check-up and clean', icon: 'tooth', price: '$89', duration: '45 min', includes: ['X-rays included'], featured: true },
    { title: 'Teeth whitening', icon: 'sparkle', price: '$320', duration: '1 hour' },
    { title: 'Invisible braces', icon: 'smile', price: '$2,900', duration: '6 to 12 months' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Services' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| services | Service[] | 6 services | { title, text?, icon?, price?, duration?, includes?, tag?, category?, featured?, href? }. Categories add filter pills. |
| priceLabel | string | 'From' | Word before each price. |
| allLabel | string | 'All' | Label of the first filter pill. |
| linkLabel | string | 'Get a free quote' | Link beside the heading. Empty hides it. |
| linkHref | string | '#' | Where the link goes. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
