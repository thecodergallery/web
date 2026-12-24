# Wave Lines

Layered contour lines that roll like a calm sea and bend away from the cursor.

Wave Lines is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/wave-lines
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/wave-lines.json
npx shadcn@latest add https://codergallery.com/r/wave-lines-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import WaveLines from './WaveLines';

<section style={{ height: 600, background: '#0B0B0C' }}>
  <WaveLines
    color="#FF5A1F"
    lines={56}
    amplitude={34}
    speed={1}
    lineWidth={1.8}
    radius={160}>
    <h1>Your hero</h1>
  </WaveLines>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | follows --cg-accent | Line colour. Without a page accent it follows your text colour, so it works in light and dark mode. |
| lines | number | 22 | Number of lines. |
| amplitude | number | 18 | Height of the swell in px. |
| speed | number | 1 | Speed multiplier. |
| lineWidth | number | 1 | Stroke width in px. |
| radius | number | 160 | Cursor reach in px. 0 turns it off. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
