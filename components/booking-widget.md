# Booking Widget

An appointment section: pick a service, a day on the calendar and a free time, then a drawn tick confirms it.

Booking Widget is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/booking-widget
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/booking-widget.json
npx shadcn@latest add https://codergallery.com/r/booking-widget-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: booking-widget-soft-ts-tw.

## Usage

```jsx
import BookingWidget from './BookingWidget';

<BookingWidget
  mode="arc"
  secondary="#ffb37a"
  services={[{ name: 'Check-up and clean', duration: '45 min', price: '$120' }]}
  closedDays={[0, 6]}
  isTaken={(date, time) => bookedTimes.has(`${date.toDateString()} ${time}`)}
  onBook={async ({ service, date, time }) => {
    await fetch('/api/bookings', { method: 'POST', body: JSON.stringify({ service: service.name, date, time }) });
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| mode | arc \| ring | arc | Visual arrangement. |
| secondary | string | #ffb37a | Second effect colour (hex). |
| ticks | number | 72 | Dial graduations. |
| speed | number | 1 | Motion speed. |
| intensity | number | 1 | Dial pulse amplitude. |
| response | number | 1 | Pointer influence. |
| glow | number | 0.6 | Light strength. |
| grain | number | 0.25 | Texture opacity. |
| eyebrow | string | 'Book online' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| services | Service[] | 4 services | { name, duration?, price? }. |
| times | string[] | 9 times | Times offered each open day, as shown. |
| closedDays | number[] | [0] | Days of the week you are closed: 0 is Sunday, 6 is Saturday. |
| daysAhead | number | 60 | How many days ahead people can book. |
| isTaken | (date, time) => boolean | demo | Return true when a time is already taken. |
| note | string | — | Small line under the services. Empty hides it. |
| buttonLabel | string | 'Book appointment' | Button text. |
| onBook | (booking) => void \| Promise | — | Gets { service, date, time }. Throw to show an error. Without it the form only pretends. |
| locale | string | 'en-US' | Locale for month and day names. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
