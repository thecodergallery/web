# Piston Bars

A stacked bar chart of pistons that rise in slots. The best bar starts lit; pick another and its total rolls into the counter.

Piston Bars is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/piston-bars
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/piston-bars.json
npx shadcn@latest add https://codergallery.com/r/piston-bars-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: piston-bars-soft-ts-tw.

## Usage

```jsx
import PistonBars from './PistonBars';

<PistonBars />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'Sign-ups by week' | Heading. |
| bars | PistonBar[] | 10 sample weeks | { label, parts }. Up to 24 bars with one or two parts each, bottom first. |
| parts | string[] | ['Paid', 'Organic'] | Names of the parts, bottom first. |
| unit | string | 'sign-ups' | Word after the big number. |
| variant | 'solid' \| 'blocks' | 'solid' | Solid pistons, or a column of small blocks. |
| goal | number | 300 | Draws a line to beat. 0 hides it. |
| defaultIndex | number | best bar | Bar that starts picked. |
| height | number | 260 | Height of the slots in px. |
| onPick | (bar: PistonBar, index: number) => void | — | Called when a visitor picks a bar. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
