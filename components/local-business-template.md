# Local Business Website

A whole site for a neighbourhood business, shown as a wood-fired restaurant with real photos: a live open-now bar, a headline with photos set inside the words, a spinning Book a table badge, dish marquees, a menu that shows each dish as you hover, a sideways night timeline, reviews, a photo wall, a booking card tied to the opening hours and a drawn map.

Local Business Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/local-business-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/local-business-template.json
npx shadcn@latest add https://codergallery.com/r/local-business-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import LocalBusinessTemplate from './LocalBusinessTemplate';

// The whole page. Change the words inside LocalBusinessTemplate.jsx to fit your business.
export default function Home() {
  return <LocalBusinessTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Olive & Ash' | Name shown in the navbar and the big footer wordmark. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme for every section. |
| accent | string | '#C3CE6C' | One accent colour for every section. Text on it turns dark or light by itself. |
| fonts | boolean | true | Load Fraunces, DM Sans and DM Mono from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
