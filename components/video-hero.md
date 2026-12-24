# Video Hero

A full-height hero over a looping video. The headline rises word by word and a ring shows how far the film has played.

Video Hero is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/video-hero
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/video-hero.json
npx shadcn@latest add https://codergallery.com/r/video-hero-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: video-hero-soft-ts-tw.

## Usage

```jsx
import VideoHero from './VideoHero';

<VideoHero
  images={[]}
  highlightWords={[]}
  src="/video/site-loop.mp4"
  poster="/video/site-loop.jpg"
  filmSrc="/video/our-story.mp4"
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| images[].alt | string | '' | What the picture shows. Without it the picture counts as decoration. |
| images[].focus | string | '50% 50%' | CSS object-position for this image, for example 50% 30%. |
| images | (string \| { src, focus?, alt? })[] | [] | Background URLs, taking priority over src. |
| slideshow | boolean | false | Cycle multiple images. |
| interval | number | 5000 | Milliseconds per image. |
| showControls | boolean | true | Show playback and film buttons. |
| priority | boolean | false | Load the background image with high priority. Set it when the hero is at the top of the page. |
| highlightWords | string[] | [] | Exact headline words to colour with the accent. |
| Hero CSS variables | CSS | component defaults | Optional, on an ancestor: --cg-hero-title-size, --cg-hero-title-weight, --cg-hero-copy-width and --cg-hero-shade (a background, e.g. a left-to-right gradient when the copy sits on the left). |
| eyebrow | string | 'Builders since 1998' | Small label above the headline. |
| title | string | — | The headline. It rises in word by word. |
| text | string | — | The paragraph under the headline. |
| primaryLabel | string | — | Main button text. Empty hides it. |
| primaryHref | string | '#' | Main button link. |
| secondaryLabel | string | — | Second button text. Empty hides it. |
| secondaryHref | string | '#' | Second button link. |
| src | string | '' | Background video (mp4 or webm), muted and looping. Empty plays a soft moving light. |
| poster | string | — | A still shown before the video loads. |
| filmSrc | string | '' | Video for the full player, with sound. Uses src when empty. |
| filmLabel | string | 'Watch the film' | Button that opens the full player. Shown only with a video. |
| stats | { value, label }[] | 3 facts | Facts along the bottom. Empty hides the row. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| height | string | '100svh' | Minimum height of the section. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
| decoration | 'default' \| 'none' | 'none' | Decorative background gradients: default shows them, none hides them. |
