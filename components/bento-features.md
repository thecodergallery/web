# Bento Features

A bento grid of feature cards, each with a small live demo that plays while you point at it.

Bento Features is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/bento-features
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/bento-features.json
npx shadcn@latest add https://codergallery.com/r/bento-features-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: bento-features-soft-ts-tw.

## Usage

```jsx
import BentoFeatures from './BentoFeatures';

<BentoFeatures
  features={[
    { title: 'Find anything', text: 'Search every doc at once.', demo: 'search' },
    { title: 'Live numbers', span: 2, demo: <strong>98%</strong> },
    { title: 'Keyboard first', demo: 'keys' },
    { title: 'Edit together', demo: 'sync' },
    { title: 'Always on', demo: 'status' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The button that plays or stops all the demos. It makes them reachable by touch and keyboard. |
| columns | number \| 'auto' | 'auto' | At 760px and up, auto uses three equal columns for six or more cards and the original bento layout otherwise. Explicit spans are capped to fit. One column below 620px. |
| numbered | boolean | false | Prefix titles with the card number. |
| features[].span | number | 4 then 2 | Desktop span from 1 to 6. Capped at two on tablets and one on phones. |
| features[].demo | ReactNode \| BentoDemo | — | Use a built-in demo name or supply custom content. |
| eyebrow | string | 'Features' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| features | { title, text?, span?, demo? }[] | 5 cards | The cards, first one largest. demo is 'search', 'chart', 'keys', 'sync' or 'status'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
