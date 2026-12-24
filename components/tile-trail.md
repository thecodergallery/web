# Tile Trail

A quiet grid that lights up tile by tile under the cursor and fades back behind it.

Tile Trail is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/tile-trail
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/tile-trail.json
npx shadcn@latest add https://codergallery.com/r/tile-trail-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import TileTrail from './TileTrail';

<section style={{ height: 600 }}>
  <TileTrail>
    <h1>Your hero</h1>
  </TileTrail>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | follows --cg-accent | Tile colour. Without a page accent it follows your text colour. |
| cellSize | number | 32 | Tile size in px. |
| gap | number | 3 | Px between lit tiles. |
| duration | number | 900 | Ms a tile takes to fade out. |
| brush | number | 1 | Tiles lit around the cursor. 1 is just the tile under it. |
| grid | boolean | true | Draw faint grid lines. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
