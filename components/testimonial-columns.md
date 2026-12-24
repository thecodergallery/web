# Testimonial Columns

A featured quote with vinyl artwork and scrolling reviews. Pause each column independently.

Testimonial Columns is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/testimonial-columns
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/testimonial-columns.json
npx shadcn@latest add https://codergallery.com/r/testimonial-columns-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: testimonial-columns-soft-ts-tw.

## Usage

```jsx
import TestimonialColumns from './TestimonialColumns';

<TestimonialColumns
  columns={3} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| featuredIndex | number | 1 | Featured review. |
| direction | alternate \| up \| down | alternate | Scroll direction. |
| startPaused | boolean | false | Start paused. |
| showRoles | boolean | true | Show roles. |
| showPortrait | boolean | true | Featured review. |
| columns | number | 2 | Maximum moving columns, limited by the available width. |
| eyebrow | string | 'Studio journals' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | 'Field recordings from our artists' | Optional paragraph under the heading. |
| testimonials | { quote, name, role? }[] | 7 quotes | Dealt out over the columns. Six or more look best. |
| duration | number | 40 | Seconds for one loop of the first column. The others move at their own pace. |
| wallHeight | number | 620 | Height of the moving wall in pixels. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
