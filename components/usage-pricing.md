# Usage Pricing

A usage-based pricing section: native range sliders for seats, API calls or storage drive a live monthly estimate, the best-fitting plan and a price for every plan.

Usage Pricing is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/usage-pricing
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/usage-pricing.json
npx shadcn@latest add https://codergallery.com/r/usage-pricing-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: usage-pricing-soft-ts-tw.

## Usage

```jsx
import UsagePricing, { priceFor } from './UsagePricing';

<UsagePricing
  meters={[
    { id: 'seats', label: 'Seats', unit: 'seats', unitOne: 'seat', min: 1, max: 100, defaultValue: 5 },
    { id: 'calls', label: 'API calls', unit: 'calls', stops: [0, 10000, 100000, 1000000] },
  ]}
  plans={[
    { id: 'free', name: 'Free', base: 0, included: { seats: 1, calls: 10000 }, limits: { seats: 1, calls: 10000 } },
    { id: 'team', name: 'Team', base: 29, included: { seats: 3, calls: 100000 },
      rates: { seats: { price: 10 }, calls: { per: 1000, tiers: [{ upTo: 400000, price: 0.6 }, { price: 0.4 }] } } },
    { id: 'enterprise', name: 'Enterprise', base: 0, custom: true, cta: 'Talk to sales', href: '/contact' },
  ]}
/>

// The same maths without the UI:
// priceFor({ seats: 5, calls: 250000 }, plans) -> { quotes: [...], recommended: 'team' }
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Pricing' | Small label above the heading. |
| title | string | — | The heading (also names the section landmark). |
| text | string | — | Paragraph under the heading. |
| note | string | 'Sample pricing' with the sample plans | Pill next to the eyebrow. Empty hides it. |
| meters | UsageMeter[] | sample seats, API calls, storage | 1–4 sliders: { id, label, unit?, unitOne?, min?, max?, step?, stops?, defaultValue? }. stops snaps to fixed values (10K, 100K, 1M…). Native <input type="range"> with a visible label and output. |
| plans | UsagePlan[] | 4 sample plans | { id, name, base, description?, included?, rates?, limits?, maxPrice?, custom?, cta?, href? }. rates[meter] = { per?, price? } or { per?, tiers: [{ upTo?, price }] } (graduated). limits rule a plan out; maxPrice caps the bill; custom = price on request. The built-in plans are sample prices. |
| currency | string | 'USD' | ISO 4217 code. |
| locale | string | 'en-US' | Fixed locale for every number, so server and client print the same text. |
| defaultUsage | Record<string, number> | — | Starting value per meter id. |
| onUsageChange | (usage, result) => void | — | Called on every slider change with the usage and priceFor() result. |
| onChoose | (planId, usage) => void | — | Called by the recommended plan's button when that plan has no href. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
