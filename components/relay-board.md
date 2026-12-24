# Relay Board

A lead sends signals down grooves in a board. Each agent it reaches drops in and switches on its tools, and you can hold the signal on any of them.

Relay Board is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/relay-board
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/relay-board.json
npx shadcn@latest add https://codergallery.com/r/relay-board-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: relay-board-soft-ts-tw.

## Usage

```jsx
import RelayBoard from './RelayBoard';

<RelayBoard />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'Weekly report run' | Heading. |
| text | string | 'Pick an agent…' | Line under the heading. Empty hides it. |
| lead | string | 'Lead' | Name of the unit every signal starts from. |
| agents | RelayAgent[] | 4 sample agents | { name, task, tools }. One to five agents with up to three tools each. |
| speed | number | 1 | 1 is one signal every 2.6 seconds. |
| paused | boolean | false | Holds the board where it is. |
| showCount | boolean | true | Shows the signal counter. |
| onSignal | (agent: RelayAgent) => void | — | Called each time an agent gets the signal. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
