# Magnet

Buttons and icons that lean toward the cursor, then spring back.

Magnet is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/magnet
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/magnet.json
npx shadcn@latest add https://codergallery.com/r/magnet-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import Magnet from './Magnet';

<Magnet>
  <button>Hover near me</button>
</Magnet>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | — | Anything: a button, icon, image… |
| strength | number | 0.35 | 0 = no pull, 1 = sticks to the cursor. |
| padding | number | 80 | Extra px around the element that starts the pull. |
| disabled | boolean | false | Turn the effect off. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
