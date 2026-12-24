# Status Board

A status page section: overall banner, a daily uptime skyline per service with keyboard, hover and tap details, and the incident history, every status shown by icon and text.

Status Board is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/status-board
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/status-board.json
npx shadcn@latest add https://codergallery.com/r/status-board-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: status-board-soft-ts-tw.

## Usage

```jsx
import StatusBoard from './StatusBoard';

<StatusBoard
  endDate="2026-12-16"
  services={[
    { id: 'api', name: 'API', history: [{ date: '2026-12-15', status: 'operational', uptime: 100 }, { date: '2026-12-16', status: 'degraded', uptime: 99.8 }] },
    { id: 'web', name: 'Website', status: 'operational' },
  ]}
  incidents={[
    { id: 'i1', title: 'Slow API responses', impact: 'degraded', start: '2026-12-16T08:12:00Z', services: ['api'], state: 'Monitoring' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'System status' | The heading (also names the section landmark). |
| description | string | mentions the number of days | Line under the heading. |
| note | string | 'Sample data' with the sample services | Pill next to the eyebrow. Empty hides it. |
| services | StatusService[] | 6 sample services | { id, name, description?, status?, history? }. history is oldest first: { date?: 'YYYY-MM-DD', status, uptime?, note? } or a bare status. Without dates, days line up from the end. status defaults to the last day's. |
| incidents | StatusIncident[] | 5 sample incidents | { id, title, impact, start, end?, services?, state?, summary? }. start/end are ISO date-times; no end = ongoing. Shown newest first. |
| days | number | 90 | Days of history. Containers under 640 px draw the last 30. |
| endDate | string | newest date in the data | Last day shown, 'YYYY-MM-DD'. The component never reads the clock. |
| locale | string | 'en-US' | Fixed locale for dates and percentages (same text on server and client). |
| timeZone | string | 'UTC' | Time zone for incident times. |
| statusLabels | Partial<Record<ServiceStatus, string>> | — | Rename 'operational' \| 'degraded' \| 'partial' \| 'major' \| 'maintenance', e.g. for another language. |
| incidentLimit | number | 10 | How many incidents to list. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
