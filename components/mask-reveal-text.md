# Mask Reveal Text

Large text that surfaces through a sweeping band of light as it scrolls into view, readable at every moment and in every theme.

Mask Reveal Text is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/mask-reveal-text
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/mask-reveal-text.json
npx shadcn@latest add https://codergallery.com/r/mask-reveal-text-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: mask-reveal-text-soft-ts-tw.

## Usage

```jsx
import MaskRevealText from './MaskRevealText';

<MaskRevealText
  as="h2"
  text="Your headline here"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Every line surfaces through a slow band of light as it scrolls into view.' | The text. Real, selectable text. |
| as | 'h1' … 'h6' \| 'p' | 'h2' | Element to render. |
| mode | 'once' \| 'loop' | 'once' | 'once' reveals when it comes into view. 'loop' reveals and hides again while on screen, with a pause button. |
| duration | number | 1800 | Length of one sweep in ms. |
| delay | number | 120 | Wait before the first sweep, in ms. |
| hold | number | 2200 | Loop mode: how long the text rests between sweeps, in ms. |
| threshold | number | 0.35 | How much must be visible before it starts (0–1). |
| size | string | fluid, 2rem–5.25rem | CSS font-size. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
