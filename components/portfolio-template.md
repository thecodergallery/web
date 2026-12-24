# Portfolio Website

A personal site for an independent designer, with its own sections: a navbar with local time and when you are free, a full-width name hero with a portrait lens, stacking case studies, a filterable work index with a photo that follows the cursor, a desk story, services with a process line, a draggable lab, kind words, writing and a contact page with open months and a brief form.

Portfolio Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/portfolio-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/portfolio-template.json
npx shadcn@latest add https://codergallery.com/r/portfolio-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import PortfolioTemplate from './PortfolioTemplate';

// The whole page. Change the words inside PortfolioTemplate.jsx to fit your work.
export default function Home() {
  return <PortfolioTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Ada Reyes' | Your name: the monogram in the navbar, the big hero name you look through, and the footer. |
| email | string | — | Contact address shown on the page. Without it a sample address is made from the brand. |
| socials | { label, href }[] | 4 sample links | The links in the footer. Point each one at your own profile. |
| theme | 'dark' \| 'light' | 'light' | Soft lilac paper, or deep ink. |
| accent | string | '#AA97F6' | One accent colour for the lens ring, the highlight word, the open months and the buttons. |
| fonts | boolean | true | Load Bricolage Grotesque and IBM Plex Mono from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
