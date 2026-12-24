# Odometer Pricing

Pricing plans as big keys: the one you pick stays pressed in. Throw the Monthly / Yearly lever and every price rolls on its number drums.

Odometer Pricing is a free page section for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/odometer-pricing
- Category: Sections

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/odometer-pricing.json
npx shadcn@latest add https://codergallery.com/r/odometer-pricing-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: odometer-pricing-soft-ts-tw.

## Usage

```jsx
import OdometerPricing from './OdometerPricing';

<OdometerPricing
  plans={[
    { name: 'Starter', monthly: 0, yearly: 0, features: ['3 projects'], cta: 'Start free' },
    { name: 'Pro', monthly: 24, yearly: 19, features: ['Unlimited projects'], cta: 'Try Pro', featured: true },
    { name: 'Business', monthly: 119, yearly: 95, features: ['Single sign-on'], cta: 'Talk to us' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| eyebrow | string | 'Pricing' | Small label above the heading. |
| title | string | — | The heading. |
| text | string | — | The paragraph under the heading. |
| plans | PricingPlan[] | 3 plans | { name, monthly, yearly, description?, features?, cta?, href?, featured? }. The featured plan starts pressed in. yearly is the monthly price when paid yearly. |
| currency | string | '$' | Shown before every price. |
| yearlyNote | string | 'Save 20%' | Note beside Yearly. Empty hides it. |
| defaultPeriod | 'monthly' \| 'yearly' | 'monthly' | Which prices show first. |
| onPlanChange | (plan: PricingPlan) => void | — | Called when a visitor picks a plan. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
