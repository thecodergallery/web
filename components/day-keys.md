# Day Keys

A calendar heatmap where every day is a small key: the busier the day, the taller and brighter it stands. Walk through the year with the arrow keys.

Day Keys is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/day-keys
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/day-keys.json
npx shadcn@latest add https://codergallery.com/r/day-keys-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: day-keys-soft-ts-tw.

## Usage

```jsx
import DayKeys from './DayKeys';

<DayKeys />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'A year of commits' | Heading. |
| year | number | 2026 | The year to show. |
| data | Record<string, number> | sample data | Amount per day, as { '2026-03-14': 5 }. |
| units | [string, string] | ['commit', 'commits'] | Singular and plural word for the amounts. |
| steps | [number, number, number] | from the data | Highest amount of the first three levels. Anything above is the fourth. |
| weekStart | 'monday' \| 'sunday' | 'monday' | First row of the calendar. |
| defaultDay | string | best day | Day that starts picked, as '2026-03-14'. |
| showStats | boolean | true | Shows the longest run and the best day. |
| onPick | (day: string, amount: number) => void | — | Called when a visitor picks a day. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
