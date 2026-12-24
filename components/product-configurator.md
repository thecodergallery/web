# Product Configurator

Pick colour, material and size in native radio groups: a drawn product preview recolours and resizes while the price and summary update.

Product Configurator is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/product-configurator
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/product-configurator.json
npx shadcn@latest add https://codergallery.com/r/product-configurator-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: product-configurator-soft-ts-tw.

## Usage

```jsx
import ProductConfigurator, { priceFor } from './ProductConfigurator';

<ProductConfigurator
  name="Field lamp"
  basePrice={149}
  groups={[
    { id: 'shade', label: 'Shade colour', display: 'swatch', options: [
      { id: 'moss', name: 'Moss', swatch: '#6f7f5a', look: { shade: '#6f7f5a' } },
      { id: 'sand', name: 'Sand', swatch: '#d9c7a3', price: 10, look: { shade: '#d9c7a3' } },
    ] },
    { id: 'size', label: 'Size', display: 'size', options: [
      { id: 'm', name: 'Medium', detail: '42 cm tall', look: { scale: 0.87 } },
      { id: 'l', name: 'Large', detail: '55 cm tall', price: 60, soldOut: true, reason: 'Back in April', look: { scale: 1 } },
    ] },
  ]}
  onAddToCart={(selection, price) => cart.add({ sku: 'field-lamp', selection, total: price.total })}
/>

// The same maths without the UI:
// priceFor({ shade: 'sand', size: 'm' }, groups, 149) -> { total: 159, lines: [...], complete: true, missing: [], unavailable: [] }
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Sample product' with the sample groups | Pill above the name. Empty hides it. |
| name | string | 'Halden table lamp' | Product name (also names the section landmark). |
| text | string | — | Paragraph under the name. |
| basePrice | number | 189 | Price before options. |
| groups | ConfigGroup[] | sample shade, material, size | { id, label, display?: 'swatch' \| 'tile' \| 'size', options: { id, name, price?, swatch?, detail?, soldOut?, reason?, look? }[] }. Each group is a native fieldset/legend radio group; names are always shown, never colour alone. soldOut options stay visible, disabled, with the reason linked by aria-describedby. look = { shade?, base?, trim?, finish?: 'matte' \| 'wood' \| 'metal' \| 'stone', scale? } drives the drawn lamp. The built-in groups are sample prices. |
| defaultSelection | Record<string, string> | middle size with the sample | Starting option id per group; sold-out or unknown ids fall back to the first in-stock option. |
| currency | string | 'USD' | ISO 4217 code. |
| locale | string | 'en-US' | Fixed locale for prices, so server and client print the same text. |
| note | string | sample-prices note with the sample | Small print under the button. Empty hides it. |
| addLabel | string | 'Add to cart' | Button text (the total is appended). |
| onChange | (selection, price) => void | — | Called on every change with the selection and the priceFor() result. |
| onAddToCart | (selection, price) => void \| Promise | — | Called by the button. Return a promise for an "Adding…" state; a rejection shows an error. Without it the demo says no cart is connected. |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'none' | none removes the corner wash and the wall glow. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
