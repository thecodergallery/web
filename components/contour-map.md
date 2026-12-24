# Contour Map

A slowly shifting topographic map in contour lines. The cursor raises a hill under it.

Contour Map is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/contour-map
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/contour-map.json
npx shadcn@latest add https://codergallery.com/r/contour-map-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ContourMap from './ContourMap';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <ContourMap
    color="#FF5A1F"
    levels={14}
    detail={12}
    speed={1}
    lineWidth={1}
    radius={180}
    indexEvery={5}>
    <h1>Your hero</h1>
  </ContourMap>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | follows --cg-accent | Line colour. Without a page accent it follows your text colour, so it works in light and dark mode. |
| levels | number | 14 | How many contour lines. |
| detail | number | 12 | Px between samples. Lower is smoother but costs more. |
| speed | number | 1 | How fast the land shifts. 0 holds still. |
| lineWidth | number | 1 | Line width in px. |
| radius | number | 180 | Size of the hill the cursor raises, in px. 0 turns it off. |
| indexEvery | number | 5 | Every Nth line is drawn bolder, like the index lines on a map. 0 turns it off. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
