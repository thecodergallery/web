# Grid Beams

A blueprint grid with beams of light racing along its lines. Pure CSS.

Grid Beams is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/grid-beams
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/grid-beams.json
npx shadcn@latest add https://codergallery.com/r/grid-beams-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: grid-beams-soft-ts-tw.

## Usage

```jsx
import GridBeams from './GridBeams';

<section style={{ height: 600 }}>
  <GridBeams>
    <h1>Your hero</h1>
  </GridBeams>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| cellSize | number | 48 | Grid cell size in px. |
| beamCount | number | 8 | How many beams are running. |
| color | string | follows --cg-accent | Beam colour. |
| lineColor | string | follows --cg-border | Grid line colour. |
| speed | number | 1 | Speed multiplier. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
