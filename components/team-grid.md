# Team Grid

People cards with bold initials or portraits. Filter by team and the cards glide to their new places.

Team Grid is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/team-grid
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/team-grid.json
npx shadcn@latest add https://codergallery.com/r/team-grid-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: team-grid-soft-ts-tw.

## Usage

```jsx
import TeamGrid from './TeamGrid';

<TeamGrid
  people={[
    { name: 'Maya Okafor', role: 'Founder, design', team: 'Design', photo: '/team/maya.jpg' },
    { name: 'Theo Lindqvist', role: 'Head of engineering', team: 'Engineering' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Team' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| people | Person[] | 7 people | { name, role, team?, photo?, href? }. Without a photo the card shows initials on a flat colour. |
| filters | boolean | true | Show filter pills for each team. |
| hiringLabel | string | "We're hiring" | Title of the last card. Empty hides it. |
| hiringText | string | — | Line under the hiring title. |
| hiringHref | string | '#' | Where the hiring card goes. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
