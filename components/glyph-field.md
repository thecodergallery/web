# Glyph Field

A living field of ASCII characters. Waves drift through it and a click sends a ripple.

Glyph Field is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/glyph-field
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/glyph-field.json
npx shadcn@latest add https://codergallery.com/r/glyph-field-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import GlyphField from './GlyphField';

<section style={{ height: 600, background: '#091b1a' }}>
  <GlyphField
    color="#89ff96"
    chars=" .:-=+*#%@"
    cellSize={14}
    speed={1}
    radius={140}
    ripple>
    <h1>Your hero</h1>
  </GlyphField>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| color | string | 'currentColor' | Glyph colour. The default follows your text colour, so it works in light and dark mode. |
| chars | string | ' .:-=+*#%@' | The characters, from lightest to densest. A space leaves the cell empty. |
| cellSize | number | 14 | Size of each character cell in px. |
| speed | number | 1 | Wave speed multiplier. 0 holds still. |
| radius | number | 140 | Cursor reach in px. 0 turns it off. |
| ripple | boolean | true | A click sends a ring rippling through the field. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display and --cg-font-body on an ancestor. |
