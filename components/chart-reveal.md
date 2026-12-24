# Chart Reveal

An SVG area, line or bar chart that draws itself in when it scrolls into view, with a scrub cursor for mouse, touch and keyboard and a hidden data table for screen readers.

Chart Reveal is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/chart-reveal
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/chart-reveal.json
npx shadcn@latest add https://codergallery.com/r/chart-reveal-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: chart-reveal-soft-ts-tw.

## Usage

```jsx
import ChartReveal from './ChartReveal';

<ChartReveal
  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
  series={[
    { name: 'Orders', values: [120, 180, 150, 210, 260] },
    { name: 'Returns', values: [12, 20, 9, 15, 18] },
  ]}
  note="Source: your shop"
  format={(v) => v.toLocaleString('en-US')}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| radius | number | 16 | Corner radius in pixels. |
| showLegend | boolean | true | Legend. |
| showGrid | boolean | true | Grid lines. |
| seriesCount | number | 3 | Series limit. |
| labels | string[] | sample months | One label per point, along the bottom. |
| series | ChartSeries[] | sample data | Up to 3 series: { name, values: number[] }. Each series has its own line style and marker shape (solid + circle, dashed + square, dotted + diamond; bars: solid, hatched, outlined), so they never differ by colour alone. The built-in data is labelled "Sample data". |
| type | 'area' \| 'line' \| 'bar' | 'area' | Area adds a flat tint below the first series. |
| title | string | 'Monthly readers' | Chart title; also the caption of the data table. |
| note | string | 'Sample data' with the sample, else — | Small pill next to the title, e.g. a source. |
| format | (value: number) => string | compact en-US (9.4K) | Formats every value: axis, readout, live region and table. |
| height | number | 240 | Plot height in px (min 120). Width follows the container. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
