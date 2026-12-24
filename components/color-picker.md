# Color Picker

A saturation area, hue and alpha sliders, hex/rgb/hsl/oklch and presets.

Color Picker is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/color-picker
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/color-picker.json
npx shadcn@latest add https://codergallery.com/r/color-picker-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: color-picker-soft-ts-tw.

## Usage

```jsx
import ColorPicker from './ColorPicker';

<ColorPicker
  defaultValue="#FF5A1F"
  defaultFormat="hex"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | string | — | The colour, in any CSS format. Omit to let it hold its own state. |
| defaultValue | string | '#FF5A1F' | Starting colour, when it holds its own state. |
| onChange | (value: string) => void | — | Called on every change, each step of a drag included, with the colour written in `format`. |
| format | 'hex' \| 'rgb' \| 'hsl' \| 'oklch' | — | How the value is written. Omit to let the format switcher hold it. |
| defaultFormat | 'hex' \| 'rgb' \| 'hsl' \| 'oklch' | 'hex' | Starting format. |
| presets | string[] | 7 swatches | Preset swatches before the picker. |
| showFormat | boolean | true | Hide the format switcher. |
| showEyeDropper | boolean | true | Hide the eyedropper (it only shows in browsers that support it). |
| disabled | boolean | false | Disable every control. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
