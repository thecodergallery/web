# Spotlight Card

A card with a soft glow and border light that follow your cursor.

Spotlight Card is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/spotlight-card
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/spotlight-card.json
npx shadcn@latest add https://codergallery.com/r/spotlight-card-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: spotlight-card-soft-ts-tw.

## Usage

```jsx
import SpotlightCard from './SpotlightCard';

<SpotlightCard spotlightColor="#FF5A1F38" size={380}>
  <h3>Move your cursor</h3>
  <p>The glow follows your pointer.</p>
</SpotlightCard>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | Card content. |
| spotlightColor | string | --cg-accent at 22% | Any CSS colour. Use some transparency for a softer glow. |
| size | number | 380 | Diameter of the glow in px. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
