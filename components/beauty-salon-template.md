# Beauty Salon Website

A whole site for a calm, high-end salon and spa, with its own sections: a navbar with a live open-now note, an editorial hero in arched frames that shows the next free chair, a treatment menu with Hair, Skin, Nails and Spa tabs and prices, a before-and-after slider, a booking desk with artist, day and time slots, the artists, rituals and membership, a lookbook, guest reviews and a gift card you set the amount of.

Beauty Salon Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/beauty-salon-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/beauty-salon-template.json
npx shadcn@latest add https://codergallery.com/r/beauty-salon-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import BeautySalonTemplate from './BeautySalonTemplate';

// The whole page. Change the words, prices and photos inside BeautySalonTemplate.jsx to fit your salon.
export default function Home() {
  return <BeautySalonTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Aurelle' | Salon name in the navbar, the hero ring, the gift card, the map and the big footer wordmark. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Warm ivory, or deep espresso. The booking summary, featured ritual and footer keep their dark panels. |
| accent | string | '#C98B7E' | One accent colour for buttons, the slider handle, highlights and the gift card glow. Text on it turns dark or light by itself. |
| currency | string | '$' | Currency sign shown before every price. |
| fonts | boolean | true | Load Cormorant Garamond and Jost from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
