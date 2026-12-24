# Kanban Board

Columns of paper cards you can drag with mouse, touch or pen, or pick up and move with the keyboard, with every move announced to screen readers.

Kanban Board is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/kanban-board
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/kanban-board.json
npx shadcn@latest add https://codergallery.com/r/kanban-board-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: kanban-board-soft-ts-tw.

## Usage

```jsx
import { useState } from 'react';
import KanbanBoard from './KanbanBoard';

export function Board() {
  const [columns, setColumns] = useState([
    { id: 'todo', title: 'To do', cards: [{ id: 'a', title: 'Write docs', tag: 'Docs' }] },
    { id: 'doing', title: 'Doing', cards: [] },
    { id: 'done', title: 'Done', cards: [] },
  ]);
  return (
    <KanbanBoard
      columns={columns}
      onChange={setColumns}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| radius | number | 16 | Corner radius in pixels. |
| showNotes | boolean | true | Card notes. |
| showTags | boolean | true | Card tags. |
| columns | KanbanColumn[] | — | Controlled columns: { id, title, cards: { id, title, note?, tag? }[] }. Use with onChange. |
| defaultColumns | KanbanColumn[] | sample cards | Starting columns when uncontrolled. The built-in cards are labelled "Sample cards". |
| onChange | (columns: KanbanColumn[]) => void | — | Called with the new columns after a card is dropped in a new place. |
| title | string | 'Sprint board' with the sample, else 'Board' | Board name, also the name of the board group. |
| note | string | 'Sample cards' with the sample, else — | Small pill next to the title. |
| listHeight | number | 460 | Maximum height of a column list in px; more cards scroll inside the column. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
