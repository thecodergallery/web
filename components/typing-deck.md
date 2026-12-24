# Typing Deck

A message field with a mechanical keyboard that types by itself. Click the field and the keys follow your own typing; the on-screen keys work too.

Typing Deck is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/typing-deck
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/typing-deck.json
npx shadcn@latest add https://codergallery.com/r/typing-deck-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: typing-deck-soft-ts-tw.

## Usage

```jsx
import TypingDeck from './TypingDeck';

<TypingDeck />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| label | string | 'Message' | Label of the text field. |
| lines | string[] | 3 sample lines | Lines the deck types by itself, one after another. |
| layout | 'qwerty' \| 'qwertz' \| 'azerty' | 'qwerty' | Keyboard layout. |
| speed | number | 1 | 1 is about 10 characters a second. |
| paused | boolean | false | Holds the typing. |
| showCount | boolean | true | Shows the key counter. |
| sendLabel | string | 'Send' | Text on the send key. |
| placeholder | string | 'Your turn…' | Shown once a visitor takes over. |
| onKey | (key: string) => void | — | Called on every key, from the demo or a visitor. |
| onSend | (text: string) => void | — | Called when a visitor sends their line. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
