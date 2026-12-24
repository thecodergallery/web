# Stack Scroll

Cards pin as you scroll and pile up like a deck, each one sliding over the last.

Stack Scroll is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/stack-scroll
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/stack-scroll.json
npx shadcn@latest add https://codergallery.com/r/stack-scroll-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: stack-scroll-soft-ts-tw.

## Usage

```jsx
import StackScroll from './StackScroll';

<StackScroll>
  <article className="card">One</article>
  <article className="card">Two</article>
  <article className="card">Three</article>
</StackScroll>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | The cards. Each child is one card. |
| top | number | 80 | Px from the top where the first card pins. |
| offset | number | 14 | Px each next card pins lower, so the edges peek out. |
| gap | number | 120 | Px of scrolling between cards. |
| scaleStep | number | 0.05 | How much a card shrinks for each card on top of it. |
| dim | number | 0.12 | How much a card darkens for each card on top of it. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
