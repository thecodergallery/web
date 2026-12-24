# Proximity Type

A big heading whose letters gain weight and width as your cursor or finger comes near, on variable fonts, with a graceful fallback and no reflow.

Proximity Type is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/proximity-type
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/proximity-type.json
npx shadcn@latest add https://codergallery.com/r/proximity-type-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: proximity-type-soft-ts-tw.

## Usage

```jsx
import ProximityType from './ProximityType';

<ProximityType
  as="h1"
  font="'Inter var', system-ui, sans-serif"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Letters lean in when you come close' | The heading. Lines wrap between words, never inside one. |
| as | 'h1' … 'h6' \| 'p' | 'h2' | Element to render. Screen readers read the text once from it. |
| font | string | --cg-font-display, then Inter var, Roboto Flex, Segoe UI Variable, system-ui | CSS font-family. A variable font with a wght axis (and optionally wdth) gives the real effect; a static font switches to a scale, stroke and colour swell automatically. |
| size | string | fluid, 2.25rem–6.5rem | CSS font-size. |
| radius | number | 170 | Reach of the pointer in px. |
| minWeight | number | 320 | Weight of letters at rest (wght axis). |
| maxWeight | number | 860 | Weight of the letter right under the pointer. |
| stretch | number | 112 | Width (wdth axis, %) of the letter under the pointer. 100 turns width off; ignored by fonts without a wdth axis. |
| idle | boolean | false | A slow wave moves through the letters when nobody is pointing. Shows a Pause wave button; off with reduced motion. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
