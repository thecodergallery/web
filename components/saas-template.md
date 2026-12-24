# SaaS Landing Page

An editorial landing page for a software product, with its own sections: a big serif hero over a live flow canvas, a manifesto that lights up as you scroll, a pinned three-step story, a working feature grid, a live run counter, pricing with a usage slider, quotes, FAQ and a crosshair call to action.

SaaS Landing Page is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/saas-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/saas-template.json
npx shadcn@latest add https://codergallery.com/r/saas-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import SaasTemplate from './SaasTemplate';

// The whole page. Change the words inside SaasTemplate.jsx to fit your business.
export default function Home() {
  return <SaasTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Northwind' | Name shown in the navbar, the copy and the big footer wordmark. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme for every section. |
| accent | string | '#C8F25A' | One accent colour for buttons, live dots and highlights. Text on it turns dark or light by itself. |
| loadFonts | boolean | true | Loads Instrument Serif, Geist and Geist Mono from Google Fonts. Set false if your site already loads them. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
