# Locations and Hours

A drawn map that glides to each of your places, with a live open now line, the week's hours and directions.

Locations and Hours is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/locations-hours
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/locations-hours.json
npx shadcn@latest add https://codergallery.com/r/locations-hours-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: locations-hours-soft-ts-tw.

## Usage

```jsx
import LocationsHours from './LocationsHours';

<LocationsHours
  locations={[
    {
      name: 'Main Street',
      address: '12 Main Street, Springfield',
      phone: '+1 (555) 010 2030',
      hours: ['09:00-17:00', '09:00-17:00', '09:00-17:00', '09:00-19:00', '09:00-17:00', '10:00-14:00', null],
      x: 45,
      y: 55,
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Visit us' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| locations | Location[] | 3 places | { name, area?, address, phone?, email?, hours, x?, y?, note? }. hours is 7 entries, Monday first: '09:00-17:30' or null. x and y place the pin, 0 to 100. |
| days | string[] | Monday to Sunday | Day names, Monday first. |
| directionsLabel | string | 'Get directions' | Button that opens the address in Google Maps. |
| openLabel | string | 'Open now' | Start of the status line while open. |
| closedLabel | string | 'Closed' | Start of the status line while closed. |
| twelveHour | boolean | false | Show times as 9am and 5:30pm. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
