# Case Study Showcase

Project cards with a screenshot, services and results that count up. On wide screens they stack as you scroll.

Case Study Showcase is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/case-study-showcase
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/case-study-showcase.json
npx shadcn@latest add https://codergallery.com/r/case-study-showcase-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: case-study-showcase-soft-ts-tw.

## Usage

```jsx
import CaseStudyShowcase from './CaseStudyShowcase';

<CaseStudyShowcase
  cases={[
    {
      client: 'Harbour Dental',
      title: 'A calmer site that books itself.',
      tags: ['Web design', 'Booking flow'],
      results: [{ value: 212, suffix: '%', label: 'More online bookings' }],
      image: '/work/harbour.png',
      color: '#9BB8B0',
      href: '/work/harbour-dental',
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Selected work' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph beside the heading. |
| cases | CaseStudy[] | 3 projects | { client, title, summary?, tags?, results?, image?, imageAlt?, color?, url?, href? }. results are { value, label, prefix?, suffix?, decimals? } and count up. |
| readLabel | string | 'Read the case study' | Link text on each card that has an href. |
| allLabel | string | 'All work' | Link beside the heading. Empty hides it. |
| allHref | string | '#' | Where that link goes. |
| stack | boolean | true | Cards stack on top of each other as you scroll, on wide screens. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
