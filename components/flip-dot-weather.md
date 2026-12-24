# Flip-dot Weather

The weather on a flip-dot board, like the signs on old buses. More than a thousand discs turn over to draw sun, rain, snow, fog and thunder.

Flip-dot Weather is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/flip-dot-weather
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/flip-dot-weather.json
npx shadcn@latest add https://codergallery.com/r/flip-dot-weather-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: flip-dot-weather-soft-ts-tw.

## Usage

```jsx
import FlipDotWeather from './FlipDotWeather';

<FlipDotWeather />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| place | string | 'Harbour Street' | Heading. |
| hours | WeatherHour[] | 5 sample hours | { time, temp, scene, label }. temp is always Celsius. scene is 'sun', 'night', 'partly', 'cloud', 'rain', 'storm', 'snow', 'fog' or 'wind'. |
| defaultHour | number | 0 | Hour that shows first. |
| onHourChange | (index: number) => void | — | Called when a visitor picks an hour. |
| defaultUnit | 'C' \| 'F' | 'C' | Unit that shows first. |
| readings | { label, value }[] | 3 sample readings | Up to three small readings. An empty list hides them. |
| speed | number | 1 | 1 is ten steps a second. |
| paused | boolean | false | Holds the board on a still picture. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
