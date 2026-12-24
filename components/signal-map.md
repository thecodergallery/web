# Signal Map

Send animated signals between cities on a dotted world map. Select a city to launch a burst.

Signal Map is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/signal-map
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/signal-map.json
npx shadcn@latest add https://codergallery.com/r/signal-map-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind.

## Usage

```jsx
import SignalMap from './SignalMap';

<SignalMap
  theme="dark" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| showPause | boolean | true | The pause button. If you turn it off, offer another way to stop the motion. |
| points | SignalPoint[] | 16 cities | Each point has id, label, lat, lng and optional value. |
| routes | [string,string][] | all pairs | Allowed origin and destination IDs. |
| theme | string | auto | Map palette. Auto follows the system preference. |
| projection | string | miller | Miller, Equal Earth (natural) or equirectangular. |
| grid | string | hex | Staggered or aligned dots. |
| dotShape | string | circle | Shape of each land dot. |
| labels | string | hover | Display city names on hover, always or never. |
| accentColor | string | theme violet | Signal and marker color. |
| density | number | 150 | Dots across the map, with at least 3px spacing. |
| dotSize | number | 0.5 | Dot diameter relative to spacing. |
| rate | number | 1.2 | Signals per second. |
| travel | number | 1600 | Base travel time in milliseconds. |
| arcHeight | number | 0.3 | Arc rise relative to distance. |
| trail | number | 0.32 | Fraction of a route behind the signal. |
| rippleSize | number | 1 | Scale of the arrival ripple. |
| ocean | boolean | false | Draw faint ocean dots. |
| trace | boolean | true | Keep a fading route line. |
| ripple | boolean | true | Animate arrivals. |
| markers | boolean | true | Mark cities. |
| autoplay | boolean | true | Send signals while visible. |
| interactive | boolean | true | Enable pointer and keyboard controls. |
| height | number | auto | Fixed map height in pixels. |
| dotColor | string | theme | Land color. |
| textColor | string | theme | Label color. |
| ref | SignalMapHandle | — | Call send(from,to) or burst(from) with city IDs. |
| style | CSSProperties | — | Canvas styles. |
| className | string | '' | Extra classes for size, font and colour. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
