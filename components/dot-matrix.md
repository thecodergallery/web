# Dot Matrix

A halftone dot grid that breathes in slow waves and swells around the cursor.

Dot Matrix is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/dot-matrix
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/dot-matrix.json
npx shadcn@latest add https://codergallery.com/r/dot-matrix-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import DotMatrix from './DotMatrix';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <DotMatrix
    color="#FF5A1F"
    gap={15}
    dotSize={2.5}
    radius={150}
    speed={1}
    wave>
    <h1>Your hero</h1>
  </DotMatrix>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | follows --cg-accent | Dot colour. Without a page accent it follows your text colour, so it works in light and dark mode. |
| gap | number | 22 | Space between dots in px. |
| dotSize | number | 1.4 | Resting dot radius in px. |
| radius | number | 150 | Cursor reach in px. 0 turns it off. |
| wave | boolean | true | A slow ripple breathing out from the centre. |
| speed | number | 1 | Wave speed multiplier. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
