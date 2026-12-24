# Fitness Studio Website

A whole site for a bold fitness studio, with its own sections: a navbar that shows the class on right now, a full-screen hero that plays like a film, a disciplines band, programs with an intensity meter, a weekly class schedule with day tabs, filters, spots left and booking, coaches on cards that turn over, results that count up, monthly or yearly memberships, the space, member quotes and a free-week sign-up.

Fitness Studio Website is a free website template for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/fitness-studio-template
- Category: Templates

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/fitness-studio-template.json
npx shadcn@latest add https://codergallery.com/r/fitness-studio-template-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import FitnessStudioTemplate from './FitnessStudioTemplate';

// The whole page. Change the words inside FitnessStudioTemplate.jsx to fit your studio.
export default function Home() {
  return <FitnessStudioTemplate />;
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| brand | string | 'Kinetik' | Studio name in the navbar, the top plan, the copy and the big footer wordmark. |
| theme | 'dark' \| 'light' | 'dark' | Near-black, or chalk white. The hero, results and sign-up keep their own colours. |
| accent | string | '#D4FF3F' | One accent colour for buttons, meters, the band and the featured plan. Text on it turns dark or light by itself. |
| videoSrc | string | — | Optional video file for the hero background and the film. Without it both play a photo reel. |
| fonts | boolean | true | Load Big Shoulders Display and Manrope from Google Fonts. Set false to use your own. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| className | string | '' | Extra classes for size, font and colour. |
| onSubmit | (form, values) => void \| Promise | — | Gets every form on the page: its name (such as 'booking' or 'newsletter') and its values. Throw to show an error. Without it the page says that nothing was sent. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'default' | Decorative background gradients: default shows them, none hides them. |
