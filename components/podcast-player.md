# Podcast Player

An episode section: a big waveform player over native audio, chapters, playback speed and a transcript that follows along line by line.

Podcast Player is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/podcast-player
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/podcast-player.json
npx shadcn@latest add https://codergallery.com/r/podcast-player-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: podcast-player-soft-ts-tw.

## Usage

```jsx
import PodcastPlayer from './PodcastPlayer';

<PodcastPlayer
  show="The Workshop"
  episode="Episode 7"
  title="How we price small jobs"
  src="/audio/episode-7.mp3"
  duration={2460}
  peaks={peaks} // e.g. from audiowaveform or wavesurfer's exported peaks
  chapters={[
    { start: 0, title: 'Intro' },
    { start: 312, title: 'The minimum charge' },
  ]}
  transcript={[
    { start: 0, speaker: 'Mara', text: 'Welcome back to the workshop.' },
    { start: 14, speaker: 'Oren', text: 'Today: pricing the small jobs.' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Sample episode' | Small pill above the show name. Empty hides it. |
| show | string | 'Field Notes on Making' | Show name (also printed on the drawn cover). |
| episode | string | 'Episode 18' | Episode label. |
| title | string | — | Episode title (also names the section landmark). |
| people | string | — | Hosts and guests line. |
| description | string | — | Short episode description. |
| date | string | — | Display date as plain text, e.g. 'March 4, 2026', so server and client print the same. |
| cover | string | — | Cover image URL. Without one the cover is drawn with CSS. |
| src | string | — | Audio file. Plays only when the visitor presses play (no autoplay). Without one the player says "Audio not available" and chapters and transcript still work. |
| duration | number | last chapter or line + 60 s | Length in seconds, used until the audio reports its own (and when there is no audio). |
| peaks | number[] | sample peaks | Waveform peaks 0–1, any length; downsampled to at most 112 bars and normalised. |
| chapters | { start, title }[] | 6 sample chapters | Start in seconds. Clickable to seek; the current one is marked and shown as ticks on the waveform. |
| transcript | { start, speaker?, text }[] | 15 sample lines | Start in seconds. The current line lights up and follows playback inside its own scroll box; scrolling the box stops following until "Follow playback" is pressed. |
| speeds | number[] | [0.75, 1, 1.25, 1.5, 1.75, 2] | Choices in the native speed select. |
| unavailableText | string | 'Audio not available in this sample…' | Message shown when there is no src. |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
