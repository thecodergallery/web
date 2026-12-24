# Video Testimonials

A wall of portrait film frames: pick one and it lifts off the wall into a captioned player with the transcript beside it, one video at a time.

Video Testimonials is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/video-testimonials
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/video-testimonials.json
npx shadcn@latest add https://codergallery.com/r/video-testimonials-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: video-testimonials-soft-ts-tw.

## Usage

```jsx
import VideoTestimonials from './VideoTestimonials';

<VideoTestimonials
  items={[
    {
      name: 'Your customer',
      role: 'What they do',
      quote: 'The line that sums up their video.',
      transcript: 'Every word they say in the video.',
      poster: '/films/customer.jpg',
      src: '/films/customer.mp4',
      captions: { src: '/films/customer.vtt', lang: 'en' },
      duration: '1:12',
    },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Sample video testimonials' | Small line above the heading. |
| title | string | 'Heard it from them, not from us.' | The heading (h2). Also names the section landmark. |
| text | string | — | The paragraph under the heading. |
| items | VideoTestimonial[] | sample set | Each { name, role?, quote, transcript?, poster?, src?, captions?: { src, lang?, label? }, duration?, sample? }. With src the frame is a "Play testimonial from …" button; without it the frame is a quote card with no play button. The quote is always shown under the frame and the transcript under "Read transcript", so the wall works without video. The built-in items are invented people with no video, tagged Sample. |
| emptyText | string | 'No testimonials yet.' | Shown when items is empty. |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
