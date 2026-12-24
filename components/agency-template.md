# Agency Website

A whole editorial site for a design studio, with real photos: a live-clock navbar, a hero photo that opens to the edges as you scroll, a statement that lights up word by word, a case grid with a View cursor, services with a crossfading photo, the team, quotes and a full-width wordmark footer.

Agency Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/agency-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/agency-template.json
npx shadcn@latest add https://codergallery.com/r/agency-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import AgencyTemplate from './AgencyTemplate';

// The whole page. Change the words inside AgencyTemplate.jsx to fit your business.
export default function Home() {
  return <AgencyTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Studio Atlas' | Name shown in the navbar and the big footer wordmark. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Colour theme for every section. |
| accent | string | '#DC6B46' | One accent colour for every section. |
| fonts | boolean | true | Load Instrument Serif and Inter Tight from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
