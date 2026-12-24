# Contour CTA Banner

A bold call-to-action banner over a slowly shifting topographic map. The cursor raises a hill.

Contour CTA Banner is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/contour-cta
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/contour-cta.json
npx shadcn@latest add https://codergallery.com/r/contour-cta-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: contour-cta-soft-ts-tw.

## Usage

```jsx
import ContourCTA from './ContourCTA';

<ContourCTA />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| eyebrow | string | 'Get started' | Small label above the heading. |
| title | string | 'Ready when you are.' | The heading. |
| text | string | — | The paragraph under the heading. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '#' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '#' | Second button link. |
| levels | number | 14 | Number of contour lines. |
| speed | number | 1 | How fast the map shifts. 0 stops it. |
| theme | 'dark' \| 'light' | 'dark' | Dark: an accent card with ink lines. Light: an ink card with accent lines. |
| accent | string | '#FF5A1F' | Card colour (dark) or line colour (light). |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
