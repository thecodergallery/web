# Liquid Gradient

A flowing, film-grain gradient painted on the GPU. Follows the cursor like liquid.

Liquid Gradient is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/liquid-gradient
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/liquid-gradient.json
npx shadcn@latest add https://codergallery.com/r/liquid-gradient-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import LiquidGradient from './LiquidGradient';

<section style={{ height: '100vh' }}>
  <LiquidGradient
    colors={['#FF5A1F', '#B3360B', '#FFC400']}
    background="#0B0B0C"
    speed={1}
    grain={0.08}
  >
    <h1>Your hero</h1>
  </LiquidGradient>
</section>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| colors | string[] | follows --cg-accent | Three hex colours that flow together. They win over the page palette. |
| background | string | follows --cg-bg | Base colour under the light. |
| speed | number | 1 | Flow speed multiplier. |
| grain | number | 0.08 | Film grain amount (0–0.25). |
| interactive | boolean | true | Drift gently toward the cursor. |
| children | ReactNode | — | Content shown on top. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
