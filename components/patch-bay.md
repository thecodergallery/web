# Patch Bay

Integrations as a patch panel: tools plug into your product with cables. Press a tool and its plug pulls out; press again and it goes back in.

Patch Bay is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/patch-bay
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/patch-bay.json
npx shadcn@latest add https://codergallery.com/r/patch-bay-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: patch-bay-soft-ts-tw.

## Usage

```jsx
import PatchBay from './PatchBay';

<PatchBay />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| title | string | 'Everything plugs in' | Heading. |
| text | string | 'Press a tool…' | Line under the heading. Empty hides it. |
| inputs | PatchTool[] | 4 sample tools | { name, off }. Up to five tools that feed your product. off starts it unplugged. |
| outputs | PatchTool[] | 4 sample tools | Up to five tools your product acts on. |
| hub | string | 'Your app' | Name on the unit in the middle. |
| speed | number | 1 | 1 is one signal along each cable every 2.4 seconds. |
| paused | boolean | false | Stops the signals. Cables still plug in and out. |
| onChange | (connected: string[]) => void | — | Called with the names of every tool still plugged in. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
