# Announcement Bar

A slim bar of messages that slide up in turn, with an optional live countdown and a close button that remembers.

Announcement Bar is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/announcement-bar
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/announcement-bar.json
npx shadcn@latest add https://codergallery.com/r/announcement-bar-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: announcement-bar-soft-ts-tw.

## Usage

```jsx
import AnnouncementBar from './AnnouncementBar';

// Put it above your navbar
<AnnouncementBar
  endsAt="2026-12-31T23:59:59"
  storageKey="offer-december"
  messages={[
    { tag: 'Offer', text: 'Free delivery on every order this week.', linkLabel: 'Shop now', href: '/shop' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| background | string | theme | Bar background colour. |
| foreground | string | theme | Bar text colour. |
| messages | Announcement[] | 3 messages | { tag?, text, linkLabel?, href? }. They take turns. |
| interval | number | 4500 | Milliseconds each message stays. |
| endsAt | string | '' | End of an offer as a date string. Shows a live countdown. |
| endsLabel | string | 'Ends in' | Words before the countdown. |
| dismissible | boolean | true | Show a close button. |
| storageKey | string | '' | Remembers a closed bar under this localStorage key. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
