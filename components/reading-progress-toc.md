# Reading Progress TOC

An article layout with a sticky table of contents that highlights the section you are reading, ticks off the ones you passed and fills a progress ring as you go.

Reading Progress TOC is a free scroll or cursor effect for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/reading-progress-toc
- Category: Scroll & Cursor

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/reading-progress-toc.json
npx shadcn@latest add https://codergallery.com/r/reading-progress-toc-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: reading-progress-toc-soft-ts-tw.

## Usage

```jsx
import ReadingProgressToc from './ReadingProgressToc';

{/* Sticky needs every ancestor up to the scrolling element to have overflow visible
    (overflow: hidden on a wrapper stops the contents from sticking; use overflow: clip). */}
<ReadingProgressToc
  sections={[
    { heading: 'Getting started', paragraphs: ['First paragraph…', 'Second paragraph…'] },
    { heading: 'Configuration in depth', label: 'Configuration', paragraphs: ['…'] },
    { key: 'faq', heading: 'Frequently asked questions', content: <MyFaq /> },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Sample text' | Small line above the title. |
| title | string | 'Designing pages people finish reading' | Article title (h2). Also names the article and the contents navigation. |
| intro | string | sample line | Lead paragraph under the title. Empty hides it. |
| sections | TocSection[] | sample article | Each { heading, key?, label?, paragraphs?: string[], content?: ReactNode }. key (or the heading) becomes the anchor, prefixed with an id from useId so two articles never clash; duplicates get -2, -3. label is a shorter name for the contents. The built-in six sections are sample text. |
| tocTitle | string | 'On this page' | Heading of the contents, and the label of the folded bar on narrow layouts. |
| progress | 'ring' \| 'bar' | 'ring' | How reading progress shows beside the contents on wide layouts. Narrow layouts always show a thin bar under the folded contents. |
| stickyTop | number | 16 | Gap in px between the top of the screen (or scrolling box) and the sticky contents. Raise it under a fixed header. |
| emptyText | string | 'Nothing to read here yet.' | Shown when sections is empty (the contents are hidden then). |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
