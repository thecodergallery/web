# Wordmark Footer

A footer that ends in your brand name, page-wide. The letters lift away from the cursor.

Wordmark Footer is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/wordmark-footer
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/wordmark-footer.json
npx shadcn@latest add https://codergallery.com/r/wordmark-footer-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: wordmark-footer-soft-ts-tw.

## Usage

```jsx
import WordmarkFooter from './WordmarkFooter';

<WordmarkFooter
  columns={[
    { title: 'Product', links: [{ label: 'Pricing', href: '/pricing' }] },
    { title: 'Company', links: [{ label: 'About', href: '/about' }] },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| wordSize | number \| string | auto | Pixels or a CSS size. Omit to fit the width. A short word stops at a third of the width, so it does not fill the page. |
| clip | boolean | true | Allow the bottom edge to crop the letters. |
| word | string | 'Northwind' | The giant wordmark. Auto-fits by default. |
| tagline | string | — | Line under the small wordmark at the top. |
| columns | { title, links: { label, href? }[] }[] | 3 columns | Link columns. |
| note | string | © year Northwind | Small print at the bottom. |
| legal | { label, href? }[] | Privacy, Terms | Links beside the small print. |
| lift | number | 0.22 | How far letters rise near the cursor, in letter heights. 0 keeps them still. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
