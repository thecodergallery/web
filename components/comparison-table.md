# Comparison Table

Compare products side by side or show only the features where they differ.

Comparison Table is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/comparison-table
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/comparison-table.json
npx shadcn@latest add https://codergallery.com/r/comparison-table-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: comparison-table-soft-ts-tw.

## Usage

```jsx
import ComparisonTable from './ComparisonTable';

<ComparisonTable
  theme={"dark"} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| product | string | Northwind | Product name. |
| competitor | string | Other tools | Alternative. |
| thirdName | string | Spreadsheets | Third column. |
| showThird | boolean | true | Third column visible. |
| showButton | boolean | true | Show button. |
| rowCount | number | 7 | Rows shown. |
| eyebrow | string | 'Compare' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| columns | string[] | 3 columns | Column names. The first one is yours and stands out. |
| rows | { feature, values }[] | 7 rows | One value per column: true shows a tick, false a dash, text shows as is. |
| ctaLabel | string | 'Start free' | Button under your column. Empty hides it. |
| ctaHref | string | '#' | Where the button goes. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
