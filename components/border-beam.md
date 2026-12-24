# Border Beam

A card whose border carries a travelling beam of light.

Border Beam is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/border-beam
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/border-beam.json
npx shadcn@latest add https://codergallery.com/r/border-beam-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: border-beam-soft-ts-tw.

## Usage

```jsx
import BorderBeam from './BorderBeam';

<BorderBeam colors={['#FF5A1F', '#FFC400']} duration={4} borderWidth={1.5} radius={20}>
  <div style={{ padding: 28 }}>Your content</div>
</BorderBeam>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| paused | boolean | false | Stops the beam. |
| children | ReactNode | — | Card content. |
| colors | string[] | follows --cg-accent | One or two beam colours. They win over the page palette. |
| theme | 'dark' \| 'light' | 'dark' | Colours of the card. The page palette wins when it is set. |
| duration | number | 4 | Seconds per lap. |
| borderWidth | number | 1.5 | Border width in px. |
| radius | number | 16 | Corner radius in px. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
