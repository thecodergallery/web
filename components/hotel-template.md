# Hotel Website

A whole site for a small boutique hotel, with its own sections: a floating concierge card that keeps your stay and opens a lift-style directory, a hero whose headline is the booking form, rooms and suites with drawn floor plans, a two-month calendar with a price on every night, a folio with taxes, what is open in the house right now, extras that add to the total, a walking-minutes guide, guest scores and an arrival guide in the footer.

Hotel Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/hotel-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/hotel-template.json
npx shadcn@latest add https://codergallery.com/r/hotel-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import HotelTemplate from './HotelTemplate';

// The whole page. Change the rooms, prices, photos and words inside HotelTemplate.jsx to fit your hotel.
export default function Home() {
  return <HotelTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Maren' | Hotel name in the concierge card, the hero letterhead, the front desk and the footer. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Linen paper, or night slate. The folio and the footer keep their dark panels. |
| accent | string | '#2F5D4A' | One accent colour for buttons, your chosen nights, the current floor and highlights. Text on it turns dark or light by itself. |
| currency | string | '$' | Currency sign shown before every price. |
| fonts | boolean | true | Load Marcellus and Figtree from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
