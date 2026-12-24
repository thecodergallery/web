# Product Tour

A guided tour over an app screen: a rose-gold spotlight cut-out glides between steps while a non-modal popover explains each one, with Next, Back, Skip, a step counter and Esc to leave.

Product Tour is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/product-tour
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/product-tour.json
npx shadcn@latest add https://codergallery.com/r/product-tour-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: product-tour-soft-ts-tw.

## Usage

```jsx
import ProductTour from './ProductTour';

const steps = [
  { target: 'search', title: 'Find anything', body: 'Search reports, people and settings.' },
  { target: 'create', title: 'Start a report', body: 'Blank or from a template.', placement: 'left' },
  { target: 'chart', title: 'Spot the trend', body: 'Weekly sign-ups for the range you pick.' },
];

<ProductTour
  steps={steps}
  onFinish={(completed) => localStorage.setItem('tour-done', String(completed))}
>
  {/* your screen: any elements with matching data-tour keys */}
  <AppScreen />
</ProductTour>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| steps | TourStep[] | 5 sample steps | { target, title, body, placement? }. target is a key that matches a data-tour="…" attribute inside the tour's screen (looked up inside the component only). placement: auto \| top \| bottom \| left \| right, used on containers 560 px and wider; narrower ones place the popover below (or above). A key with no match centres the popover. The built-in steps are sample data. |
| children | ReactNode | sample dashboard | Your own screen. Mark the spots with data-tour="key". The built-in screen is a made-up dashboard labelled as sample. |
| autoStart | boolean | false | Start the tour after the first paint. Focus stays where the visitor is; Esc still ends it. |
| onStepChange | (index: number, step: TourStep) => void | — | Called each time a step opens. |
| onFinish | (completed: boolean) => void | — | Called when the tour ends: true after Finish on the last step, false after Skip or Esc. |
| eyebrow | string | 'Product tour' | Small label above the heading. |
| title | string | 'Take the two-minute tour' | Heading; also names the region. |
| text | string | 'A few quick stops around the screen below.' | Line under the heading. |
| note | string | 'Sample app' | Pill next to the eyebrow. Empty hides it. |
| startLabel | string | 'Start tour' | Text of the button that starts the tour. |
| emptyText | string | 'No tour steps yet.' | Shown instead of the Start button when steps is empty. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'none' | Set to none to hide the accent outline around the highlighted step. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
