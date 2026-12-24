# Scroll Timeline

A roadmap or changelog whose line draws itself as you scroll, lighting up each step it reaches.

Scroll Timeline is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/scroll-timeline
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/scroll-timeline.json
npx shadcn@latest add https://codergallery.com/r/scroll-timeline-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: scroll-timeline-soft-ts-tw.

## Usage

```jsx
import ScrollTimeline from './ScrollTimeline';

<ScrollTimeline />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| trigger | number | 60 | Reveal position (%). |
| showDates | boolean | true | Show dates. |
| showDetails | boolean | true | Milestone descriptions. |
| reverse | boolean | false | Newest first. |
| showProgress | boolean | true | Progress line. |
| eyebrow | string | 'Roadmap' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| entries | { date, title, text? }[] | 5 steps | The steps, top to bottom. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
