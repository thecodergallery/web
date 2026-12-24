# Event Schedule

A conference agenda section: a timeline to jump to any time, day tabs, track filters, parallel sessions by time slot, and a Save star that builds My schedule and flags clashes.

Event Schedule is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/event-schedule
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/event-schedule.json
npx shadcn@latest add https://codergallery.com/r/event-schedule-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: event-schedule-soft-ts-tw.

## Usage

```jsx
import EventSchedule from './EventSchedule';

<EventSchedule

  tracks={[{ id: 'main', name: 'Main stage' }, { id: 'lab', name: 'Lab' }]}
  sessions={[
    { id: 'key', title: 'Opening keynote', start: '2027-06-08T09:15:00+01:00', end: '2027-06-08T10:00:00+01:00', track: 'main', room: 'Hall A', speakers: [{ name: 'Ada Okonkwo' }] },
    { id: 'lunch', title: 'Lunch', start: '2027-06-08T12:00:00+01:00', end: '2027-06-08T13:00:00+01:00', kind: 'break' },
  ]}
  onStarChange={(ids) => localStorage.setItem('my-schedule', JSON.stringify(ids))}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'Programme' | The heading (also names the section landmark and the day tabs). |
| eyebrow | string | sample event name, else 'Schedule' | Small label above the heading. Empty string hides it. |
| description | string | a sample line with the sample sessions | Line under the heading. |
| note | string | 'Sample data' with the sample sessions | Pill next to the eyebrow. Empty hides it. |
| sessions | ScheduleSession[] | 20 sample sessions over 3 days | { id, title, start, end?, track?, room?, speakers?: { name, role? }[], description?, kind?: 'session' \| 'break' }. start/end are ISO date-times with an offset. Breaks can't be starred and hide while a filter is on. |
| tracks | ScheduleTrack[] | 4 sample tracks | { id, name } in display order. Each track gets its own shape; unknown ids used by sessions are added by id. |
| days | ScheduleDay[] | the days that have sessions | { date: 'YYYY-MM-DD', label? } in order, e.g. to show an empty day or name a day 'Workshops'. |
| timeZone | string | 'UTC' | Time zone for printing times and splitting sessions into days. Fixed, so server and client print the same text. |
| locale | string | 'en-GB' | Fixed locale for dates and times. |
| now | string | — | Sample uses 09:35 UTC on day one. For custom sessions, pass an ISO date-time to draw the Now line and mark sessions on now / ended. The component never reads the clock. |
| starred | string[] | — | Starred session ids (controlled). |
| defaultStarred | string[] | [] | Starred ids at first render (uncontrolled). |
| onStarChange | (starred: string[], change: { id, starred }) => void | — | Called on every star toggle with the new list. |
| defaultDay | string | day of now, else the first day | 'YYYY-MM-DD' of the tab to open first. |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
