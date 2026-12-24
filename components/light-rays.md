# Light Rays

Soft volumetric shafts of light that sway slowly from a source while dust drifts through the beams, built from gradients with no WebGL.

Light Rays is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/light-rays
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/light-rays.json
npx shadcn@latest add https://codergallery.com/r/light-rays-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: light-rays-soft-ts-tw.

## Usage

```jsx
import LightRays from './LightRays';

<LightRays>
  <h2>First light on something new</h2>
  <p>Your supporting line goes here.</p>
</LightRays>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| source | 'top' \| 'top-left' \| 'top-right' \| 'heading' | 'top' | Where the light comes from. heading puts it behind the middle of the content, with rays all around. |
| rays | number | 9 | Number of rays, 1 to 24. They are spread over 3 overlapping layers (2 when the section is narrower than 640 px). |
| intensity | number | 1 | Brightness of the rays, 0 to 2. |
| spread | number | 84 (top), 66 (corners), 360 (heading) | Width of the fan of rays in degrees. |
| speed | number | 1 | Sway and drift speed. 0 holds everything still. |
| motes | number | 1 | Amount of dust motes (they scale with the area): 0 none, 2 twice as many. |
| defaultPaused | boolean | false | Start paused. A 44 px pause button (aria-pressed) sits in the bottom-right corner. |
| scrim | boolean | true | Soft radial wash of the base colour behind the content so text stays readable over the brightest rays. |
| height | number \| string | 560 | Minimum height (px or any CSS length). |
| pauseLabel | string | 'Pause background animation' | Accessible name of the pause button. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'default' | none removes the source glow and the sky gradient. |
| children | ReactNode | — | Content shown on top. Defaults to a sample heading and line of text; pass null for the effect alone. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
