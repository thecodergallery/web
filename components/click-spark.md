# Click Spark

Bursts of sparks wherever you click. Canvas based, idle when nothing moves.

Click Spark is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/click-spark
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/click-spark.json
npx shadcn@latest add https://codergallery.com/r/click-spark-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ClickSpark from './ClickSpark';

<ClickSpark>
  <YourPage />
</ClickSpark>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | The area that sparks when clicked. |
| sparkColor | string | follows --cg-accent | Spark colour. |
| sparkSize | number | 12 | Length of each spark line. |
| sparkRadius | number | 22 | How far sparks travel in px. |
| sparkCount | number | 8 | Sparks per click. |
| duration | number | 450 | Milliseconds per burst. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
