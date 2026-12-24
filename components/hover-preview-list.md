# Hover Preview List

A big typographic list of projects where pointing at a row floats its image beside the cursor, keyboard focus shows it too, and touch screens get the images inline.

Hover Preview List is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/hover-preview-list
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/hover-preview-list.json
npx shadcn@latest add https://codergallery.com/r/hover-preview-list-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: hover-preview-list-soft-ts-tw.

## Usage

```jsx
import HoverPreviewList from './HoverPreviewList';

<HoverPreviewList
  items={[
    { title: 'Spring campaign', meta: 'Branding · 2026', href: '/work/spring', image: '/work/spring.jpg' },
    { title: 'Booking flow', meta: 'Product · 2025', href: '/work/booking', image: '/work/booking.jpg' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| items | HoverPreviewItem[] | 6 sample projects | { title, href?, meta?, image? }. With href the row is a link, without it a button (use onSelect). image is shown floating on hover/focus and inline on touch screens. The built-in items and artwork are sample data. |
| eyebrow | string | 'Selected work · sample data' | Small line above the heading. Empty hides it. |
| heading | string | 'Recent projects' | Heading above the list (h2). Empty hides it. |
| previewWidth | number | 300 | Width of the floating preview in px (4:3). Never more than 62% of the screen. |
| lag | number | 0.5 | How far the preview trails the cursor: 0 none, 1 heavy. Ignored with reduced motion. |
| emptyText | string | 'No projects to show yet.' | Shown when items is empty. |
| onSelect | (item, index) => void | — | Called when a row is chosen. Links still navigate. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
