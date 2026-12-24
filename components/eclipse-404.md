# Eclipse 404

A floating lunar landscape with a drifting satellite.

Eclipse 404 is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/eclipse-404
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/eclipse-404.json
npx shadcn@latest add https://codergallery.com/r/eclipse-404-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: eclipse-404-soft-ts-tw.

## Usage

```jsx
import Eclipse404 from './Eclipse404';

<Eclipse404 />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| theme | 'light' \| 'dark' | 'dark' | Theme for the error page. |
| accent | string | '#FF5A1F' | Accent for the error page. |
| title | string | Beyond the map. | Heading for the error page. |
| message | string |  | Description for the error page. |
| button | string | Back to home | Button text for the error page. |
| href | string | / | Home URL for the error page. |
| scale | number | 100 | Satellite size for the error page. |
| height | number | 620 | Page height for the error page. |
| showCode | boolean | true | Error code for the error page. |
| animate | boolean | true | Motion for the error page. |
| speed | number | 12 | Cycle (s) for the error page. |
| className | string | — | Extra classes on the root. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
