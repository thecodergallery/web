# Morphing Navbar

A full-width header that shrinks into a floating pill as you scroll, with a big dropdown menu.

Morphing Navbar is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/morphing-navbar
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/morphing-navbar.json
npx shadcn@latest add https://codergallery.com/r/morphing-navbar-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: morphing-navbar-soft-ts-tw.

## Usage

```jsx
import MorphingNavbar from './MorphingNavbar';

<MorphingNavbar
  links={[
    { label: 'Product', items: [{ title: 'Editor', text: 'Write and design in one place.', href: '/editor' }] },
    { label: 'Pricing', href: '/pricing' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| logo | ReactNode | — | Replaces the initial and name inside the brand link. |
| transparentAtTop | boolean | false | No bar until the scroll threshold: the menu lies on the first section, for example a hero photo. |
| mobileBreakpoint | number | 760 | Container width in pixels below which the menu collapses. |
| showCtaOnMobile | boolean | undefined | Auto hides the bar CTA through 400px. False also hides the drawer CTA. |
| brand | string | 'Northwind' | Your name, at the left. |
| brandHref | string | '#' | Where the brand links. |
| links | NavLink[] | 4 links | { label, href?, items?, featured? }. A link with items opens a big menu; featured adds an accent card to it. |
| ctaLabel | string | 'Get started' | Button text. Empty hides it. |
| ctaHref | string | '#' | Where the button goes. |
| signInLabel | string | 'Sign in' | Quiet link before the button. Empty hides it. |
| signInHref | string | '#' | Where the sign-in link goes. |
| threshold | number | 40 | Pixels scrolled before the bar turns into a floating pill. |
| scrollContainer | RefObject | window | Optional scrolling element. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
