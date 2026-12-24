# Careers Board

An open-roles section: search with highlighter matches, team and location chips, a remote-only switch, roles grouped by team with native expandable details and an apply link.

Careers Board is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/careers-board
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/careers-board.json
npx shadcn@latest add https://codergallery.com/r/careers-board-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: careers-board-soft-ts-tw.

## Usage

```jsx
import CareersBoard from './CareersBoard';

<CareersBoard
  teams={[{ name: 'Engineering', blurb: 'Builds the product.' }]}
  roles={[
    { id: 'fe', title: 'Frontend Engineer', team: 'Engineering', location: 'Berlin', workplace: 'hybrid', type: 'Full-time', summary: 'Own the web app.', responsibilities: ['Build features in React'], href: '/jobs/frontend' },
    { id: 'pd', title: 'Product Designer', team: 'Design', location: 'Remote', workplace: 'remote', href: '/jobs/designer' },
  ]}
  openApplicationHref="/jobs/open"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| searchPlaceholder | string | 'Search roles' | Hint inside the search field. |
| title | string | 'Come build with us' | The heading (also names the section landmark). |
| eyebrow | string | sample company, else 'Careers' | Small label above the heading. Empty string hides it. |
| description | string | a sample line with the sample roles | Line under the heading. |
| note | string | 'Sample data' with the sample roles | Pill next to the eyebrow. Empty hides it. |
| roles | CareersRole[] | 8 sample roles | { id, title, team, location, workplace?: 'remote' \| 'hybrid' \| 'onsite', type?, salary?, summary?, responsibilities?: string[], href? }. Without href the role says applications open soon. |
| teams | CareersTeam[] | 4 sample teams | { name, blurb? } for team order and the line beside each team. Teams used by roles but not listed are added after. |
| openApplicationHref | string | — | Link for people who see no fitting role (shown under the list, in the no-results state and when there are no roles). |
| applyLabel | string | 'Apply for this role' | Text of each role's apply link (the role title is added for screen readers). |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
