# Strip Recorder

An area chart on recorder paper. Slide the needle and every reading rolls to that moment; press a reading to lift its line off the chart.

Strip Recorder is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/strip-recorder
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/strip-recorder.json
npx shadcn@latest add https://codergallery.com/r/strip-recorder-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: strip-recorder-soft-ts-tw.

## Usage

```jsx
import StripRecorder from './StripRecorder';

<StripRecorder />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'Response time' | Heading. |
| text | string | 'Last 30 minutes' | Line under the heading. Empty hides it. |
| series | RecorderSeries[] | 3 sample lines | { name, values }. One to four lines. The first uses the accent. |
| labels | string[] | sample times | One label per value. |
| prefix | string | '' | Printed before every number, such as $. |
| unit | string | 'ms' | Printed after every number. |
| decimals | number | 0 | Decimal places. |
| shape | 'line' \| 'step' | 'line' | Straight lines or steps. |
| fill | boolean | true | Fills the space under each line. |
| showChange | boolean | true | Shows the change since the first reading. |
| defaultIndex | number | last reading | Where the needle starts. |
| height | number | 260 | Height of the chart in px. |
| onIndexChange | (index: number) => void | — | Called when the needle moves. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
