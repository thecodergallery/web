# Stats Band

Four big figures that count up when the section scrolls into view, each over a row of ticks that light up as it climbs.

Stats Band is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/stats-band
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/stats-band.json
npx shadcn@latest add https://codergallery.com/r/stats-band-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: stats-band-soft-ts-tw.

## Usage

```jsx
import StatsBand from './StatsBand';

<StatsBand />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| animate | boolean | true | Count up. |
| showLabels | boolean | true | Metric labels. |
| showTicks | boolean | true | Tick marks. |
| metricCount | number | 4 | Metrics shown. |
| firstLabel | string | Teams shipping every week | First metric label. |
| firstValue | number | 4200 | First metric value. |
| eyebrow | string | 'By the numbers' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph beside the heading. |
| stats | Stat[] | 4 figures | { value, label, prefix?, suffix?, decimals?, grouping?, fill? }. grouping: false leaves out the thousands separator, for years. fill (0 to 1) is how much of the tick bar lights up. |
| duration | number | 1800 | Length of the count, in milliseconds. |
| ticks | number | 24 | Ticks under each number. 0 hides them. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
