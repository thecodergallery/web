# Horizontal Showcase

Scrolling down the page slides a reel of project cards sideways; on phones and with reduced motion it is a plain stacked list.

Horizontal Showcase is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/horizontal-showcase
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/horizontal-showcase.json
npx shadcn@latest add https://codergallery.com/r/horizontal-showcase-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: horizontal-showcase-soft-ts-tw.

## Usage

```jsx
import HorizontalShowcase from './HorizontalShowcase';

{/* Sticky needs every ancestor up to the scrolling element to have overflow visible:
    overflow: hidden on a wrapper stops the reel from pinning (use overflow: clip instead). */}
<HorizontalShowcase
  mode="wide"
  secondary="#23ccef"
  projects={[
    { title: 'Your project', tag: 'Brand identity', year: 2026, image: '/work/one.jpg', href: '/work/one' },
    { title: 'Another project', tag: 'Website', year: 2025, href: '/work/two' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| mode | wide \| portrait | wide | Visual arrangement. |
| secondary | string | #23ccef | Second effect colour (hex). |
| split | number | 9 | Maximum colour separation in pixels. |
| speed | number | 1 | Motion speed. |
| intensity | number | 1 | Scroll distortion. |
| response | number | 1 | Pointer influence. |
| glow | number | 0.6 | Light strength. |
| grain | number | 0.25 | Texture opacity. |
| eyebrow | string | 'Selected work (sample)' | Small line above the headline. |
| title | string | 'Selected work.' | The headline (h2). Also names the section. |
| text | string | — | Paragraph next to the headline. |
| projects | ShowcaseProject[] | sample set | Cards: { title, tag?, year?, image?, imageAlt?, href? }. Without an image a card shows a numbered gradient; with href the whole card is a link. The built-in six are sample data. |
| allLabel | string | 'All projects' | Text of the link to all work. Empty hides it. |
| allHref | string | '#' | Where that link goes. |
| scrollHint | string | 'Scroll' | Small cue next to the progress bar while the reel is pinned. |
| emptyText | string | 'No projects yet.' | Shown when there are no projects. |
| height | string | '100svh' | Height of the pinned view, e.g. '80vh'. Inside a scrolling box it defaults to the box's height. |
| scrollContainer | RefObject<HTMLElement> | found by itself | The scrolling element, when the page scrolls inside a box. Left out, the nearest scrolling ancestor (or the window) is used. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
