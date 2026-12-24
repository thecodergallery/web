# Gallery Masonry

Pictures of any shape in a masonry grid with category pills, and a full-size view you can arrow through.

Gallery Masonry is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/gallery-masonry
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/gallery-masonry.json
npx shadcn@latest add https://codergallery.com/r/gallery-masonry-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: gallery-masonry-soft-ts-tw.

## Usage

```jsx
import GalleryMasonry from './GalleryMasonry';

<GalleryMasonry
  columns={{ desktop: 3, mobile: 2 }}
  images={[
    { src: '/work/kitchen.jpg', title: 'Oak kitchen', meta: '2026', cta: {label: 'View project', href: '/work/oak'}, category: 'Kitchens' },
    { src: '/work/patio.jpg', title: 'Stone patio', category: 'Outdoor' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| ctaStyle | link \| button | 'link' | Use an accent outline pill with an arrow or the original underlined link. |
| captionStyle | box \| plain | 'box' | Plain drops the box: the text lies on a soft shade at the bottom of the picture. |
| columns | { desktop?: number, mobile?: number } | { desktop: 3, mobile: 2 } | Desktop starts at 760px of container width. |
| captions | hover \| always | 'hover' | Show captions on hover and focus or keep them visible. |
| images[].meta | string | — | Secondary caption line. |
| images[].cta | { label, href } | — | Independent link below the tile. |
| eyebrow | string | 'Our work' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| images | GalleryImage[] | 10 artworks | { src?, alt?, title, category?, ratio?, color?, meta?, cta? }. Without src a flat artwork stands in. |
| images[].ratio | number | photo's own shape | Height divided by width, NOT width by height: 1.25 is tall, 0.56 is a wide 16:9 photo. The photo is cropped to it. Leave it out to show the whole photo. |
| filters | boolean | true | Category pills made from the pictures' categories. |
| allLabel | string | 'All' | Label of the pill that shows everything. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
