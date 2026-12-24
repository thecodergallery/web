# Morphing Modal Cards

Open a landscape print in a spring-animated dialog, then watch it fold back into the grid.

Morphing Modal Cards is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/morphing-modal-cards
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/morphing-modal-cards.json
npx shadcn@latest add https://codergallery.com/r/morphing-modal-cards-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: morphing-modal-cards-soft-ts-tw.

## Usage

```jsx
import MorphingModalCards from './MorphingModalCards';

<MorphingModalCards />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | ModalCard[] | Three prints | Each card takes a title, image URL, label and description. The description accepts React content. |
| radius | number | 16 | Corner radius in pixels. |
| blur | number | 10 | Backdrop blur in pixels. |
| duration | number | 460 | Animation time in milliseconds. Respects reduced motion. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
