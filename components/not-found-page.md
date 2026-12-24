# 404 Page

A page-not-found screen: a giant 404 whose zero is a drawn ring with a moon going round it, plus search and links.

404 Page is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/not-found-page
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/not-found-page.json
npx shadcn@latest add https://codergallery.com/r/not-found-page-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: not-found-page-soft-ts-tw.

## Usage

```jsx
import NotFoundPage from './NotFoundPage';

// In your router, show it for any unknown address
<NotFoundPage
  links={[
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| code | string | '404' | The big number. Its middle digit becomes the ring. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| search | boolean | true | Shows a search box. |
| searchPlaceholder | string | 'Search the site' | Hint inside the search box. |
| searchAction | string | '/search' | Where the search goes, as ?q=... |
| onSearch | (query) => void | — | Gets the search words instead of going to searchAction. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '/' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '/contact' | Second button link. |
| links | PageLink[] | 4 links | { label, href }. Popular pages. Empty hides them. |
| linksLabel | string | 'Popular pages' | Label above those links. |
| height | string | '100svh' | Minimum height of the section. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
