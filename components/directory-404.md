# Directory 404

A missing route with a grid of alternate destinations.

Directory 404 is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/directory-404
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/directory-404.json
npx shadcn@latest add https://codergallery.com/r/directory-404-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: directory-404-soft-ts-tw.

## Usage

```jsx
import Directory404 from './Directory404';

<Directory404 />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| theme | 'light' \| 'dark' | dark | Theme for the error page. |
| accent | string | '#FF5A1F' | Accent for the error page. |
| title | string | Page missing. | Heading for the error page. |
| message | string | This address may have changed. Try one of these destinations. | Description for the error page. |
| button | string | Back to home | Button text for the error page. |
| href | string | / | Home URL for the error page. |
| path | string | /journal/field-notes | Requested path for the error page. |
| height | number | 620 | Page height for the error page. |
| showCode | boolean | true | Error code for the error page. |
| browse | string | /components | Browse URL for the error page. |
| docs | string | /components/introduction | Docs URL for the error page. |
| journal | string | /blog/ | Journal URL for the error page. |
| contact | string | /links | Links URL for the error page. |
| destinations | { label, href, icon? }[] | — | Your own cards instead of the four built-in ones. icon is an SVG path on a 24 by 24 grid. |
| className | string | — | Extra classes on the root. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
