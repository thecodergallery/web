# Silk Current

Two flowing ribbons of light that bend toward your pointer.

Silk Current is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/silk-current
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/silk-current.json
npx shadcn@latest add https://codergallery.com/r/silk-current-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import SilkCurrent from './SilkCurrent';

<div style={{ height: 420 }}>
  <SilkCurrent />
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | follows --cg-accent | Main ribbon colour. |
| highlight | string | follows --cg-accent | Colour of the crossing strands. |
| background | string | follows --cg-bg | Base colour beneath the ribbons. |
| speed | number | 1 | Animation speed. Zero freezes the ribbons. |
| spread | number | 1 | Distance between light strands. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
