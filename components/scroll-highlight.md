# Scroll Highlight

A paragraph that lights up word by word as you scroll through it.

Scroll Highlight is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/scroll-highlight
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/scroll-highlight.json
npx shadcn@latest add https://codergallery.com/r/scroll-highlight-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ScrollHighlight from './ScrollHighlight';

<ScrollHighlight
  text="Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason."
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Great interfaces…' | The paragraph. |
| dimOpacity | number | 0.15 | Opacity of words not yet reached. |
| start | number | 0.85 | Where it starts, as a fraction of the viewport. |
| end | number | 0.35 | Where it finishes. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| as | string | 'p' | HTML tag to render. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
