# Changelog

Release notes marked New, Improved or Fixed, with filter pills and a sticky list of versions that follows along.

Changelog is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/changelog
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/changelog.json
npx shadcn@latest add https://codergallery.com/r/changelog-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: changelog-soft-ts-tw.

## Usage

```jsx
import Changelog from './Changelog';

<Changelog
  releases={[
    {
      version: '2.4.0',
      date: 'Dec 10, 2026',
      title: 'Shared views',
      changes: [
        { type: 'new', text: 'Share a view with a link.' },
        { type: 'fixed', text: 'Due dates no longer shift across time zones.' },
      ],
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Changelog' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| releases | Release[] | 4 releases | Newest first: { version, date, title?, summary?, changes }. Each change is { type: 'new' \| 'improved' \| 'fixed', text }. |
| filters | boolean | true | Show the New, Improved and Fixed pills. |
| nav | boolean | true | Show the sticky list of versions on wide screens. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
