# Tick Dial

A pie chart made of ticks. Pick a part and its ticks click outwards while the middle rolls to its share. Also works as a set of progress rings.

Tick Dial is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/tick-dial
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/tick-dial.json
npx shadcn@latest add https://codergallery.com/r/tick-dial-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: tick-dial-soft-ts-tw.

## Usage

```jsx
import TickDial from './TickDial';

<TickDial />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'Where the traffic comes from' | Heading. |
| text | string | 'Share of 48,200 visits' | Line under the heading. Empty hides it. |
| items | TickItem[] | 5 sample sources | { name, value }. Up to eight. For meters, each value is a percentage. |
| variant | 'share' \| 'meters' | 'share' | One ring split into parts, or one ring for every item. |
| prefix | string | '' | Printed before each value. |
| unit | string | '' | Printed after each value. |
| ticks | number | 90 | Ticks in a full ring. |
| defaultIndex | number | 0 | Part that starts picked. |
| onPick | (item: TickItem, index: number) => void | — | Called when a visitor picks a part. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
