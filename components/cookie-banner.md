# Cookie Banner

A consent bar that slides up with Accept, Reject and switches for each kind of cookie, and remembers the choice.

Cookie Banner is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/cookie-banner
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/cookie-banner.json
npx shadcn@latest add https://codergallery.com/r/cookie-banner-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: cookie-banner-soft-ts-tw.

## Usage

```jsx
import CookieBanner from './CookieBanner';

// Put it once in your app layout
<CookieBanner
  onConsent={(consent) => {
    if (consent.analytics) loadAnalytics();
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| title | string | 'We use cookies' | The heading. |
| text | string | — | The paragraph, followed by the policy link. |
| policyLabel | string | 'Cookie policy' | Link text. Empty hides it. |
| policyHref | string | '/cookies' | Where the policy link goes. |
| acceptLabel | string | 'Accept all' | Accept button text. |
| rejectLabel | string | 'Reject' | Reject button text. |
| settingsLabel | string | 'Preferences' | Button that opens the switches. |
| saveLabel | string | 'Save choices' | Button under the switches. |
| categories | CookieCategory[] | 4 kinds | { key, label, text?, required? }. |
| layout | 'bar' \| 'card' | 'bar' | A wide bar, or a card in the bottom-left corner. |
| fixed | boolean | true | Pins it to the screen. Turn off to place it inside a positioned box. |
| delay | number | 600 | Milliseconds before it slides up. |
| storageKey | string | 'cookie-consent' | localStorage key for the choice. Empty forgets it on reload. |
| reopenButton | boolean | true | A small cookie button to change the choice later. |
| onConsent | (consent) => void | — | Gets { necessary: true, analytics: false, ... }. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
