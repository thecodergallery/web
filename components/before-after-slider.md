# Before and After Slider

Drag a handle to wipe between an old site and its redesign. It sweeps once by itself when it comes into view.

Before and After Slider is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/before-after-slider
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/before-after-slider.json
npx shadcn@latest add https://codergallery.com/r/before-after-slider-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: before-after-slider-soft-ts-tw.

## Usage

```jsx
import BeforeAfterSlider from './BeforeAfterSlider';

<BeforeAfterSlider
  before="/work/harbour-old.png"
  after="/work/harbour-new.png"
  changes={['Online booking in two taps', 'Loads in 1.4s instead of 6.8s']}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Before and after' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| before | string | — | Screenshot of the old site. Without it a dated page is drawn. |
| after | string | — | Screenshot of the new site. Without it the redesign is drawn. |
| beforeLabel | string | 'Before' | Label on the old side. |
| afterLabel | string | 'After' | Label on the new side. |
| start | number | 50 | Where the handle starts, 0 to 100. |
| intro | boolean | true | Sweep the handle once when the section comes into view. |
| changes | string[] | 3 lines | What changed, shown under the frame. Empty hides the list. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
