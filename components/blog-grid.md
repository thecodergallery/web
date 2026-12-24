# Blog Grid

Your newest article as a large card and the rest in a grid, with category pills that filter in a staggered fade.

Blog Grid is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/blog-grid
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/blog-grid.json
npx shadcn@latest add https://codergallery.com/r/blog-grid-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: blog-grid-soft-ts-tw.

## Usage

```jsx
import BlogGrid from './BlogGrid';

<BlogGrid
  posts={[
    { title: 'Why your hero is too long', category: 'Design', date: 'Dec 11, 2026', readTime: '7 min', image: '/blog/hero.jpg', href: '/blog/hero' },
    { title: 'Five checkout fixes', category: 'Growth', date: 'Dec 4, 2026', href: '/blog/checkout' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Journal' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| posts | Post[] | 7 articles | { title, excerpt?, category?, date?, readTime?, author?, image?, color?, href? }, newest first. |
| filters | boolean | true | Show a pill for each category. |
| feature | boolean | true | Show the first article as a large card. |
| allLabel | string | 'All articles' | Link beside the heading. Empty hides it. |
| allHref | string | '#' | Where that link goes. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
