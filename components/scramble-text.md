# Scramble Text

Text that decrypts itself out of random glyphs, on scroll, on hover, or both.

Scramble Text is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/scramble-text
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/scramble-text.json
npx shadcn@latest add https://codergallery.com/r/scramble-text-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ScrambleText from './ScrambleText';

<ScrambleText
  as="h1"
  text="DECODE"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Decrypting the future' | Final text. |
| trigger | 'view' \| 'hover' \| 'both' | 'both' | What starts the effect. |
| speed | number | 30 | Milliseconds per frame. |
| scramble | number | 6 | Random frames before each letter settles. |
| characters | string | '!<>-_\\/[]{}…' | Glyphs used while scrambling. |
| as | string | 'span' | HTML tag to render. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
