# Typewriter

Types a phrase, holds it, deletes it and types the next, with a blinking caret.

Typewriter is a free text animation for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/typewriter
- Category: Text Animations

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/typewriter.json
npx shadcn@latest add https://codergallery.com/r/typewriter-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: typewriter-soft-ts-tw.

## Usage

```jsx
import Typewriter from './Typewriter';

<h1>
  Code that{' '}
  <Typewriter
    phrases={["feels alive.","ships today.","looks hand-made."]}
  />
</h1>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| paused | boolean | false | Stops the motion. Connect it to a pause button of your own. |
| phrases | string[] | ['Hello, world.', …] | Phrases to type, in order. |
| typeSpeed | number | 70 | Milliseconds per letter while typing (with a little human jitter). |
| deleteSpeed | number | 35 | Milliseconds per letter while deleting. |
| pause | number | 1600 | Milliseconds a finished phrase stays. |
| loop | boolean | true | Start again after the last phrase. |
| caret | 'bar' \| 'block' \| 'underscore' | 'bar' | Caret style. It blinks only while waiting. |
| as | string | 'span' | HTML tag to render. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
