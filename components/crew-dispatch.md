# Crew Dispatch

One request goes in and a job ticket prints for everyone who will work on it. It types by itself, or visitors can send their own.

Crew Dispatch is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/crew-dispatch
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/crew-dispatch.json
npx shadcn@latest add https://codergallery.com/r/crew-dispatch-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: crew-dispatch-soft-ts-tw.

## Usage

```jsx
import CrewDispatch from './CrewDispatch';

<CrewDispatch />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| title | string | 'One request, a whole crew' | Heading. |
| prompt | string | sample request | The request typed into the field. |
| crew | CrewMember[] | 3 sample members | { role, job, tools }. One to four tickets with up to three tools each. |
| typeSpeed | number | 42 | Milliseconds per letter. |
| hold | number | 5 | Seconds the finished crew stays before it starts again. 0 plays once. |
| paused | boolean | false | Holds the scene where it is. |
| sendLabel | string | 'Send' | Text on the send key. |
| onSend | (prompt: string) => void | — | Called when a visitor sends their own request. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
