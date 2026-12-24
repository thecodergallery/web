# Kinetic Knot

A sculptural trefoil built from hundreds of rotating fins. Drag to turn it or use the arrow keys.

Kinetic Knot is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/kinetic-knot
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/kinetic-knot.json
npx shadcn@latest add https://codergallery.com/r/kinetic-knot-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import KineticKnot from './KineticKnot';

<div style={{ height: 480 }}>
  <KineticKnot />
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | follows --cg-accent | Surface colour in hex. |
| folds | number | 216 | Number of fins around the curve. |
| speed | number | 1 | Motion speed. Set to zero to hold the pose. |
| interactive | boolean | true | Enable dragging and arrow keys. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
