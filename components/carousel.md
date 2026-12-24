# Carousel

A swipeable image and content slider with keyboard navigation, autoplay and a slide counter.

Carousel is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/carousel
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/carousel.json
npx shadcn@latest add https://codergallery.com/r/carousel-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: carousel-soft-ts-tw.

## Usage

```jsx
import Carousel from './Carousel';

<Carousel slides={[{src:'/lake.jpg',alt:'Lake at dawn'}, <p>Day two</p>]} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| slides | (ReactNode \| {src, alt?})[] | [] | Strings are image URLs. Wrap text in an element. |
| variant | 'row' \| 'centered' \| 'stacked' | 'row' | row shows one slide, centered lets the neighbours peek in, stacked is a deck of cards. |
| loop | boolean | true | Wrap from the last slide to the first. A stacked deck always loops. |
| draggable | boolean | true | Swipe or drag to change slide. |
| showIndicators | boolean | true | Dots under the slides. Off shows a counter. |
| label | string | 'Slides' | Accessible name. |
| autoplay | boolean | false | Pause on hover or focus. |
| interval | number | 5000 | Milliseconds per slide. |
| theme | dark \| light | 'dark' | Colour scheme. |
| accent | string | '#FF5A1F' | Highlight colour. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
