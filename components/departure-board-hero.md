# Departure Board Hero

A hero with a giant split-flap headline that flips through your words, under a live departures clock.

Departure Board Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/departure-board-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/departure-board-hero.json
npx shadcn@latest add https://codergallery.com/r/departure-board-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: departure-board-hero-soft-ts-tw.

## Usage

```jsx
import DepartureBoardHero from './DepartureBoardHero';

<DepartureBoardHero
  words={['SHIP', 'LAUNCH', 'GROW', 'SCALE']}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| lead | string | 'Your team is cleared to' | The line above the board. |
| words | string[] | ['SHIP', 'LAUNCH', 'GROW', 'SCALE'] | Words the board flips through. |
| board | string | 'Departures' | Label at the top left. |
| status | string | 'On time' | Status next to the live clock. |
| text | string | — | The paragraph under the board. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '#' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '#' | Second button link. |
| interval | number | 2600 | Ms a word stays after it lands. |
| stepMs | number | 55 | Ms per flip. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| height | string | '100svh' | Minimum height of the section. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
