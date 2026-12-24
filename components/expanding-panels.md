# Expanding Panels

A row of panels: the active one opens wide, the rest fold into slim spines.

Expanding Panels is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/expanding-panels
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/expanding-panels.json
npx shadcn@latest add https://codergallery.com/r/expanding-panels-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: expanding-panels-soft-ts-tw.

## Usage

```jsx
import ExpandingPanels from './ExpandingPanels';

const items = [
  { title: 'Backgrounds', subtitle: 'Canvas and CSS backdrops.', color: '#ECE8DF', textColor: '#121210' },
  { title: 'Text', subtitle: 'Headlines that move.', color: '#B3C7A6', textColor: '#121210' },
  { title: 'Cards', subtitle: 'Decks, tilts and panels.', color: '#D98E6E', textColor: '#121210' },
];

<ExpandingPanels items={items} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | { title, subtitle?, content?, color?, textColor?, image? }[] | [] | The panels. Give each a flat colour or an image. |
| defaultIndex | number | 0 | Panel open at first. |
| trigger | 'hover' \| 'click' | 'hover' | What opens a panel. Focus always does. |
| height | number | 380 | Height in px. |
| gap | number | 8 | Space between panels in px. |
| duration | number | 700 | Milliseconds to open. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
