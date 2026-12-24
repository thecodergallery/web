# Flow Field

Thousands of fine streaks drifting along a smooth curl-noise current, leaving soft trails and parting around your pointer.

Flow Field is a free animated background for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/flow-field
- Category: Backgrounds

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/flow-field.json
npx shadcn@latest add https://codergallery.com/r/flow-field-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: flow-field-soft-ts-tw.

## Usage

```jsx
import FlowField from './FlowField';

<FlowField>
  <h2>Let your ideas find their current</h2>
  <p>Your supporting line goes here.</p>
</FlowField>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| density | number | 16 | Particles per 10,000 px² of area. The count follows the size of the section and is recalculated on resize (existing streaks keep flowing). |
| maxParticles | number | 4000 | Upper limit, whatever the size. The lower limit is 60. |
| speed | number | 1 | Flow speed. 0 shows the still frame. |
| fieldScale | number | 1 | Size of the swirls: higher = wider, calmer curves. |
| trail | number | 0.6 | How long the trails linger, 0 (short) to 1 (long). |
| interactive | boolean | true | The stream parts and curls around the pointer (mouse, pen, touch while pressed). The page still scrolls on touch. |
| defaultPaused | boolean | false | Start paused. A 44 px pause button (aria-pressed) sits in the bottom-right corner. |
| seed | number | 11 | Same seed, same field and same still frame. |
| scrim | boolean | true | Soft radial wash of the base colour behind the content so text stays readable over the busiest streaks. |
| height | number \| string | 520 | Minimum height (px or any CSS length). |
| pauseLabel | string | 'Pause background animation' | Accessible name of the pause button. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'default' | none removes the corner glows. |
| children | ReactNode | — | Content shown on top. Defaults to a sample heading and line of text; pass null for the effect alone. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
