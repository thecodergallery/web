# Lens Reveal

A round lens that follows your cursor, finger or arrow keys over one picture and shows a second one underneath, with optional zoom.

Lens Reveal is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/lens-reveal
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/lens-reveal.json
npx shadcn@latest add https://codergallery.com/r/lens-reveal-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: lens-reveal-soft-ts-tw.

## Usage

```jsx
import LensReveal from './LensReveal';

<LensReveal
  base={{ src: '/before.jpg', alt: 'The kitchen before the renovation', label: 'Before' }}
  reveal={{ src: '/after.jpg', alt: 'The same kitchen after the renovation', label: 'After' }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| base | LensLayer | sample day scene | The picture on top: { src, alt, label? }. The built-in pictures are drawn sample art. |
| reveal | LensLayer | sample night scene | The picture seen through the lens, same framing as base: { src, alt, label? }. Both alt texts are read to screen readers. |
| size | number | 200 | Lens diameter in px. Capped at 60% of the picture width. |
| minSize | number | 96 | Smallest size the size control allows. |
| maxSize | number | 360 | Largest size the size control allows. |
| sizeControl | boolean | true | Show − / + buttons under the picture. The + and − keys resize either way. |
| magnify | number | 1.2 | Zoom inside the lens. 1 is none. |
| startX | number | 62 | Where the lens starts, 0–100 across. |
| startY | number | 40 | Where the lens starts, 0–100 down. |
| ratio | string | '3 / 2' | Aspect ratio of the picture box (no layout shift). |
| label | string | the two labels | Accessible name of the picture. |
| hint | string | how-to line | Help text under the picture, also its accessible description. Empty hides it. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
