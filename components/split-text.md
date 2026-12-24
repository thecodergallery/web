# Split Text

Letters rise into place, one by one, as the heading scrolls into view.

Split Text is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/split-text
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/split-text.json
npx shadcn@latest add https://codergallery.com/r/split-text-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import SplitText from './SplitText';

<SplitText
  as="h1"
  text="Piece by piece."
  className="hero-title"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Hello, CoderGallery!' | The text to animate. |
| splitBy | 'chars' \| 'words' | 'chars' | Animate each letter or each word. |
| from | 'bottom' \| 'top' \| 'blur' | 'bottom' | Where each piece animates in from. |
| delay | number | 35 | Milliseconds between each piece. |
| duration | number | 700 | Milliseconds each piece takes. |
| threshold | number | 0.2 | How much must be visible before it plays (0–1). |
| as | string | 'p' | HTML tag to render, e.g. 'h1'. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
