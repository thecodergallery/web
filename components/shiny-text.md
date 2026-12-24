# Shiny Text

A light sweep glides across your text, perfect for badges and CTAs.

Shiny Text is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/shiny-text
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/shiny-text.json
npx shadcn@latest add https://codergallery.com/r/shiny-text-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: shiny-text-soft-ts-tw.

## Usage

```jsx
import ShinyText from './ShinyText';

<ShinyText
  text="Silver lining"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| text | string | 'Shiny text' | The text to display. |
| speed | number | 3 | Seconds per sweep. Lower is faster. |
| baseColor | string | follows --cg-fg | Resting text colour. |
| shineColor | string | follows --cg-accent | Colour of the light sweep. |
| disabled | boolean | false | Pause the animation. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
