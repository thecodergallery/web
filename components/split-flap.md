# Split Flap

An airport departure board. Each tile flips through the alphabet to land on its letter.

Split Flap is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/split-flap
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/split-flap.json
npx shadcn@latest add https://codergallery.com/r/split-flap-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: split-flap-soft-ts-tw.

## Usage

```jsx
import SplitFlap from './SplitFlap';

<div style={{ fontSize: 56 }}>
  <SplitFlap
    words={["TOKYO","PARIS","SEOUL"]}
    interval={3200}
    stepMs={60}
    tileColor="#1D1D21"
    textColor="#F4F4F5"
  />
</div>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| paused | boolean | false | Stops the board from outside. |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| words | string[] | ['DEPARTING', 'ON TIME', 'BOARDING'] | The words to show, in turn. Letters, digits and . , : ! ? - & / flip; anything else snaps. |
| interval | number | 3200 | Ms a word stays after its tiles land. |
| stepMs | number | 60 | Ms per flip of a tile. |
| length | number | 0 | Number of tiles. 0 fits the longest word. |
| tileColor | string | follows --cg-card | Tile colour. |
| textColor | string | follows --cg-fg | Letter colour. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
