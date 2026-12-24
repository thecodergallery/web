# Rotating Text

Cycles through words with a staggered letter roll and a smooth width change.

Rotating Text is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/rotating-text
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/rotating-text.json
npx shadcn@latest add https://codergallery.com/r/rotating-text-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import RotatingText from './RotatingText';

<h1>
  We build{' '}
  <RotatingText
    words={["websites","products","brands","experiences"]}
    interval={2200}
    stagger={30}
  />
</h1>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| paused | boolean | false | Stops the motion. Connect it to a pause button of your own. |
| words | string[] | ['websites','products','brands'] | Words to cycle through. |
| interval | number | 2200 | Milliseconds each word stays. |
| stagger | number | 30 | Milliseconds between letters. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
