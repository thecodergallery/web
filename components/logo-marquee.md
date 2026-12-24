# Logo Marquee

A "trusted by" wall of wordmarks gliding past in two rows. Point at a logo and it lights up while the rest step back.

Logo Marquee is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/logo-marquee
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/logo-marquee.json
npx shadcn@latest add https://codergallery.com/r/logo-marquee-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: logo-marquee-soft-ts-tw.

## Usage

```jsx
import LogoMarquee from './LogoMarquee';

<LogoMarquee
  logos={['Northwind', 'Lumen', 'Halcyon', 'Kestrel', 'Orbital', 'Fieldnote']}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| fontFamily | string | per logo | Override wordmark typefaces. |
| showMarks | boolean | true | Show symbols beside the names. |
| eyebrow | string | 'Trusted by' | Small label above the heading. |
| title | string | — | The heading. Empty hides it. |
| logos | string[] | 12 names | Company names, drawn as wordmarks with their own lettering and mark. |
| rows | 1 \| 2 | 2 | Number of rows. The second runs the other way. |
| speed | number | 36 | Seconds for one full loop. Higher is slower. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
