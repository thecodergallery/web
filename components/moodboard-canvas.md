# Moodboard Canvas

A big board of pinned art, notes, swatches and type you pan by dragging or with the arrow keys, with zoom buttons and a mini-map, and it never takes over the mouse wheel.

Moodboard Canvas is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/moodboard-canvas
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/moodboard-canvas.json
npx shadcn@latest add https://codergallery.com/r/moodboard-canvas-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: moodboard-canvas-soft-ts-tw.

## Usage

```jsx
import MoodboardCanvas from './MoodboardCanvas';

<MoodboardCanvas
  cards={[
    { kind: 'art', art: 'waves', tone: '#4F8A9A', title: 'Tidal lines', text: 'Calm rhythm' },
    { kind: 'note', title: 'Brief', text: 'Warm, tactile, sunlit.' },
    { kind: 'swatch', title: 'Clay', text: '#C8643B', tone: '#C8643B' },
    { kind: 'type', title: 'Display type', x: 560, y: 80 },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'Spring campaign moodboard' | Board name (h2). Also names the section and the board. |
| note | string | 'Sample board' | Small pill next to the title. Empty hides it. |
| cards | MoodboardCard[] | sample board | Each { title, kind?: 'art' \| 'note' \| 'swatch' \| 'type', text?, image?, art?: 'arches' \| 'waves' \| 'sun' \| 'dots' \| 'bloom' \| 'stripes', tone?, id?, x?, y?, w?, h?, rotate? }. image shows a picture instead of the drawn art, which is SVG in the tone colour; cards without x and y are laid out in a loose masonry. The built-in 14 cards are a sample board. |
| height | number | 520 | Height of the board view in px (capped at 80svh). |
| minZoom | number | 0.25 | Smallest zoom. |
| maxZoom | number | 2.5 | Largest zoom. |
| emptyText | string | 'This board is empty. Pin some cards to get started.' | Shown when cards is empty. |
| help | string | how-to line | Line under the board explaining the controls. Empty hides it visually; it still describes the board to screen readers. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
