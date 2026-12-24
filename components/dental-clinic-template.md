# Dental Clinic Website

A whole site for a calm modern dental studio, with its own sections: a photo hero that opens to full width, a treatment finder, a pinned studio tour, a live shade guide, honest fees, reviews, a day and time booking picker and live hours.

Dental Clinic Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/dental-clinic-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/dental-clinic-template.json
npx shadcn@latest add https://codergallery.com/r/dental-clinic-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import DentalClinicTemplate from './DentalClinicTemplate';

// The whole page. Change the words inside DentalClinicTemplate.jsx to fit your clinic.
export default function Home() {
  return <DentalClinicTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Porcelain' | Clinic name in the navbar, the booking note and the big footer wordmark. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Porcelain white, or deep navy. |
| accent | string | '#2B4BD8' | One accent colour for buttons, the smile line and the plan card. |
| fonts | boolean | true | Load Funnel Display and Funnel Sans from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
