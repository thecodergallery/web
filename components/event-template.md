# Event & Conference Website

A whole site for a two-day conference, with its own sections: divider tabs down the right edge like a printed programme, a festival-poster lineup whose names open a speaker badge, a live countdown and early-bird bar, speakers by topic, the agenda as a rooms-by-time board with a time slider, ticket tiers with a team discount and a receipt, a venue plan you can pick rooms on, sponsors by tier, a question index and a save-the-date ticket stub with Add to calendar.

Event & Conference Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/event-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/event-template.json
npx shadcn@latest add https://codergallery.com/r/event-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import EventTemplate from './EventTemplate';

// The whole page. Change the speakers, sessions, prices and words inside EventTemplate.jsx to fit your event.
export default function Home() {
  return <EventTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Offset' | Event name in the tabs, the hero masthead, the copy and the ticket stub. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Warm paper, or charcoal. |
| accent | string | '#C73E1D' | One accent colour for the Tickets tab, buttons, the time line and highlights. Text on it turns dark or light by itself. |
| currency | string | '€' | Currency sign shown before every price. |
| fonts | boolean | true | Load Anybody, Instrument Sans and Martian Mono from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element, used for the current tab. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
