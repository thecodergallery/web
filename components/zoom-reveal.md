# Zoom Reveal

Two words part as you scroll and a small window opens up until it fills the screen.

Zoom Reveal is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/zoom-reveal
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/zoom-reveal.json
npx shadcn@latest add https://codergallery.com/r/zoom-reveal-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ZoomReveal from './ZoomReveal';

<ZoomReveal>
  <img src="/hero.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
</ZoomReveal>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | What the window reveals. It fills the screen at the end. |
| left | string | 'Look' | Word to the left of the window. |
| right | string | 'closer.' | Word to the right of the window. |
| length | number | 2.5 | Screens of scrolling the scene takes. |
| startScale | number | 0.28 | 0–1. Size of the window at the start. |
| radius | number | 16 | Corner radius at the start, in px. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
