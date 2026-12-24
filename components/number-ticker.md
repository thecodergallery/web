# Number Ticker

An odometer: every digit rolls into place on its own reel when it comes into view.

Number Ticker is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/number-ticker
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/number-ticker.json
npx shadcn@latest add https://codergallery.com/r/number-ticker-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: number-ticker-soft-ts-tw.

## Usage

```jsx
import NumberTicker from './NumberTicker';

<NumberTicker
  value={138000}
  decimals={0}
  prefix=""
  suffix="+"
  separator=","
  duration={1600}
  stagger={70}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | number | 12480 | The number to show. Change it and the reels roll again. |
| decimals | number | 0 | Digits after the decimal point. |
| prefix | string | '' | Shown before the number, e.g. '$'. |
| suffix | string | '' | Shown after the number, e.g. '+' or '%'. |
| separator | string | ',' | Thousands separator. |
| duration | number | 1600 | Milliseconds each reel rolls. |
| stagger | number | 70 | Milliseconds between reels, from the right. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
