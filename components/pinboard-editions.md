# Pinboard Editions

Fan out a pinned set of prints and rotate the stack with a swipe.

Pinboard Editions is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/pinboard-editions
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/pinboard-editions.json
npx shadcn@latest add https://codergallery.com/r/pinboard-editions-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: pinboard-editions-soft-ts-tw.

## Usage

```jsx
import PinboardEditions from './PinboardEditions';

<PinboardEditions />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| theme | 'light' \| 'dark' | 'dark' | Theme for the gallery. |
| accent | string | '#FF5A1F' | Accent for the gallery. |
| title | string | Field notes | Heading for the gallery. |
| spread | number | 16 | Fan spread for the gallery. |
| size | number | 100 | Scale (%) for the gallery. |
| radius | number | 4 | Corner radius for the gallery. |
| speed | number | 550 | Motion (ms) for the gallery. |
| showLabels | boolean | true | Captions for the gallery. |
| showControls | boolean | true | Navigation for the gallery. |
| autoPlay | boolean | false | Autoplay for the gallery. |
| interval | number | 4 | Interval (s) for the gallery. |
| expanded | boolean | true | Start open for the gallery. |
| items | PrintItem[] | Nine prints | { title, src?, alt? }. Replace the artwork with your image URLs. alt says what the picture shows. |
| className | string | — | Extra classes on the root. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
