# Restaurant Menu

A menu with sliding category tabs, vegetarian, vegan and gluten free filters, and dotted lines to each price.

Restaurant Menu is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/restaurant-menu
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/restaurant-menu.json
npx shadcn@latest add https://codergallery.com/r/restaurant-menu-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: restaurant-menu-soft-ts-tw.

## Usage

```jsx
import RestaurantMenu from './RestaurantMenu';

<RestaurantMenu
  categories={[
    {
      name: 'Starters',
      items: [
        { name: 'Grilled halloumi', description: 'Honey, thyme, lemon', price: '$14', tags: ['v', 'gf'] },
        { name: 'Chili prawns', description: 'Garlic butter, sourdough', price: '$18', tags: ['spicy'], featured: true },
      ],
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'The menu' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| categories | MenuCategory[] | 4 sections | { name, note?, items: [{ name, description?, price, tags?, featured? }] }. Tags: v, vg, gf, spicy. |
| filters | boolean | true | Shows the vegetarian, vegan and gluten free filters. |
| note | string | — | Small line under the menu. Empty hides it. |
| buttonLabel | string | 'Book a table' | Button beside that line. Empty hides it. |
| buttonHref | string | '#' | Where the button goes. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for the tab marker, chef's picks and button. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
