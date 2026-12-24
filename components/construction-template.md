# Construction Website

A whole site for a general contractor, drawn like a set of building plans: a navbar with a live elevation readout, a hero on a structural grid, services that open up, filtered projects with a drawing title block, a tower that rises floor by floor as you scroll, a drawing-to-built slider, a live safety record and a quote sheet that prices the job as you choose.

Construction Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/construction-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/construction-template.json
npx shadcn@latest add https://codergallery.com/r/construction-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import ConstructionTemplate from './ConstructionTemplate';

// The whole page. Change the words inside ConstructionTemplate.jsx to fit your company.
export default function Home() {
  return <ConstructionTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Halvard Build' | Company name, used in the navbar, the copy and the big footer wordmark. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| theme | 'dark' \| 'light' | 'light' | Light is concrete and paper, dark is graphite. |
| accent | string | '#FF5B1F' | One accent colour for the crane, dimension lines and buttons. Text on it turns dark or light by itself. |
| fonts | boolean | true | Load Archivo and JetBrains Mono from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
