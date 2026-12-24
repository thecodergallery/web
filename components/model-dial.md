# Model Dial

A rotary switch for choosing an AI model. Turn the knob, press a name or use the arrow keys, and it clicks from stop to stop while the scores update.

Model Dial is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/model-dial
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/model-dial.json
npx shadcn@latest add https://codergallery.com/r/model-dial-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: model-dial-soft-ts-tw.

## Usage

```jsx
import ModelDial from './ModelDial';

<ModelDial />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| title | string | 'Pick a model' | Heading. |
| text | string | 'Turn the knob…' | Line under the heading. Empty hides it. |
| models | DialModel[] | 6 sample models | { name, note, scores }. Two to eight stops. scores holds up to three numbers from 0 to 10. |
| value | string | — | Picked model by name, when you control it. |
| defaultValue | string | first model | Model that starts picked. |
| onChange | (name: string) => void | — | Called when the dial lands on another model. |
| cycle | number | 4 | Seconds between automatic turns, until someone touches the dial. 0 turns it off. |
| paused | boolean | false | Stops the automatic turns. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
