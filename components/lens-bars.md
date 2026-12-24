# Lens Bars

Explore daily values through a moving lens. Scrub the chart, step through dates with arrow keys or jump to the peak.

Lens Bars is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/lens-bars
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/lens-bars.json
npx shadcn@latest add https://codergallery.com/r/lens-bars-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: lens-bars-soft-ts-tw.

## Usage

```jsx
import LensBars from './LensBars';

<LensBars />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| theme | 'dark' \| 'light' | 'dark' | Color scheme for the component. |
| values | number[] | 365 sample days | Nonnegative values in daily order. |
| startDate | string | 2025-01-01 | First date in YYYY-MM-DD format. |
| title | string | Signups | Chart title. |
| accent | string | #FF5A1F | Bar color. |
| strength | number | 9 | Lens magnification. Set to 1 for a flat view. |
| height | number | 184 | Plot height in pixels. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
