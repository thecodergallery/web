# Globe Reach

A dotted canvas globe with accent arcs between cities: drag it or turn it with the arrow keys, with every city and route also listed as text.

Globe Reach is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/globe-reach
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/globe-reach.json
npx shadcn@latest add https://codergallery.com/r/globe-reach-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: globe-reach-soft-ts-tw.

## Usage

```jsx
import GlobeReach from './GlobeReach';

<GlobeReach
  cities={[
    { id: 'ber', name: 'Berlin', lat: 52.52, lon: 13.4, note: 'Office' },
    { id: 'tor', name: 'Toronto', lat: 43.65, lon: -79.38 },
  ]}
  routes={[{ from: 'ber', to: 'tor', label: '42 ms' }]}
  dataNote=""
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Sample network' | Small line above the headline. |
| title | string | 'Close to every customer, wherever they are.' | The headline (h2). Also names the section. |
| text | string | — | Paragraph under the headline. |
| cities | GlobeCity[] | sample set | Cities: { id, name, lat, lon, note? }. The built-in ten are sample data. |
| routes | GlobeRoute[] | sample set | Arcs by city id: { from, to, label? }. Unknown ids and loops are skipped. |
| listTitle | string | 'Cities' | Heading of the city list. |
| routesTitle | string | 'Routes' | Heading of the route list. |
| dataNote | string | 'Sample cities and routes, for illustration only.' | Small note under the lists. Empty hides it. |
| emptyText | string | 'No cities yet.' | Shown when there are no cities. |
| autoRotate | boolean | true | Turn slowly by itself. Stops while the globe has focus, while a city is highlighted and for a moment after a drag or key press. |
| rotateSpeed | number | 6 | Degrees per second of the slow turn. |
| defaultPaused | boolean | false | Start with the turn and the travelling arcs paused. |
| initialLon | number | 20 | Longitude facing the viewer at first. |
| initialLat | number | 18 | Latitude facing the viewer at first (-60 to 60). |
| globeLabel | string | 'Globe' | Accessible name of the globe (a slider whose value text says where it is centred). |
| hint | string | 'Drag the globe or use the arrow keys to turn it. Home resets the view.' | Visible instructions under the globe, also its description. |
| pauseLabel | string | 'Pause globe animation' | Accessible name of the pause button. |
| height | string | — | Minimum height of the section, e.g. '100svh'. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
