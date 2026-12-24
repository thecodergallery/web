# Product Reveal Hero

A launch hero: scroll and your product screenshot grows from under the headline until it fills the screen.

Product Reveal Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/product-reveal-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/product-reveal-hero.json
npx shadcn@latest add https://codergallery.com/r/product-reveal-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: product-reveal-hero-soft-ts-tw.

## Usage

```jsx
import ProductRevealHero from './ProductRevealHero';

<ProductRevealHero>
  <img src="/screenshot.png" alt="The app's dashboard" />
</ProductRevealHero>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | sample dashboard | Your screenshot or product UI. An <img> fills the frame. |
| eyebrow | string | 'New: Reports 2.0' | Small pill above the headline. |
| title | string | — | The headline. |
| text | string | — | The paragraph under the headline. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '#' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '#' | Second button link. |
| length | number | 2 | Screens of scrolling the reveal takes. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
