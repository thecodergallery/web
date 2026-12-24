# Travel Agency Website

A whole site for an independent travel agency, with its own sections: a route rail down the left edge whose stops fill in as you scroll, a hero of tall destination photos that widen to show the best months and starting price beside a Where, When, Who search, trip cards with style filters, a day-by-day plan with a drawn route, a 12-month best-time grid, a trip cost builder, the planners, a traveller journal, a step-by-step enquiry and a postcard footer.

Travel Agency Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/travel-agency-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/travel-agency-template.json
npx shadcn@latest add https://codergallery.com/r/travel-agency-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import TravelAgencyTemplate from './TravelAgencyTemplate';

// The whole page. Change the trips, prices and photos inside TravelAgencyTemplate.jsx to fit your agency.
export default function Home() {
  return <TravelAgencyTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Meridian' | Agency name in the top line, the postcard, its stamp and postmark, and the legal line. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Warm chalk paper, or deep night ink. |
| accent | string | '#1E6B66' | One accent colour for the route rail, the drawn route, selected states and buttons. Text on it turns dark or light by itself. |
| currency | string | '$' | Currency sign shown before every price. |
| fonts | boolean | true | Load Newsreader, Schibsted Grotesk and Spline Sans Mono from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. The route rail follows it. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
