# Aurora

Soft, slowly drifting colour light for hero sections. Pure CSS, zero JavaScript cost.

Aurora is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/aurora
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/aurora.json
npx shadcn@latest add https://codergallery.com/r/aurora-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import Aurora from './Aurora';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <Aurora colors={['#FF5A1F', '#B3360B', '#FFC400']} speed={1} blur={66} opacity={0.9}>
    <h1>Your hero</h1>
  </Aurora>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| colors | string[] | follows --cg-accent | Up to three colours. They win over the page palette. |
| speed | number | 1 | Drift speed multiplier. |
| blur | number | 80 | Blur radius in px. |
| opacity | number | 0.4 | Strength of the light. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
