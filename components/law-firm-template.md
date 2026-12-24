# Law Firm Website

A whole site for a law firm, typeset like a fine legal document, with real photos: a table-of-contents menu, a full-width hero with a turning wax seal, a statement whose redactions lift as you scroll, practice areas that open like clauses, case files with outcome stamps, a pinned how-we-work story, the partners, a journal and a consultation form with live office hours.

Law Firm Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/law-firm-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/law-firm-template.json
npx shadcn@latest add https://codergallery.com/r/law-firm-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import LawFirmTemplate from './LawFirmTemplate';

// The whole page. Change the words inside LawFirmTemplate.jsx to fit your firm.
export default function Home() {
  return <LawFirmTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Hale & Mercer' | Firm name, used in the navbar, the seal and the big footer wordmark. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme for every section. |
| accent | string | '#B8432C' | One accent colour for the seal, stamps and buttons. |
| fonts | boolean | true | Load Libre Caslon and Hanken Grotesk from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
