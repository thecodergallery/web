# Onboarding Checklist

A getting-started card: steps with native checkboxes that expand to a short how-to and an action, a segmented progress ring, a small finish burst and a dismiss button once everything is done.

Onboarding Checklist is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/onboarding-checklist
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/onboarding-checklist.json
npx shadcn@latest add https://codergallery.com/r/onboarding-checklist-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: onboarding-checklist-soft-ts-tw.

## Usage

```jsx
import { useState } from 'react';
import OnboardingChecklist from './OnboardingChecklist';

const steps = [
  { id: 'profile', title: 'Complete your profile', meta: '1 min', description: 'Add a photo and your role.', action: 'Edit profile', href: '/settings/profile' },
  { id: 'invite', title: 'Invite your team', description: 'They get an email with a link.', action: 'Invite people' },
  { id: 'project', title: 'Create a project', description: 'Start blank or from a template.', action: 'New project' },
];

export function GettingStarted() {
  const [done, setDone] = useState([]);
  return (
    <OnboardingChecklist
      steps={steps}
      completed={done}
      onChange={setDone}
      onAction={(id) => console.log('run', id)}
      onDismiss={() => localStorage.setItem('onboarding-hidden', '1')}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| steps | OnboardingStep[] | 5 sample steps | { id, title, description?, action?, href?, meta? }. description is the how-to shown when the step is open; action is the button text (a link when href is set); meta is a quiet label such as "2 min". The built-in steps are sample data. |
| completed | string[] | — | Controlled list of done step ids. Use with onChange. |
| defaultCompleted | string[] | [] (['workspace'] with the sample) | Done step ids at the start (uncontrolled). |
| onChange | (ids: string[]) => void | — | Called with the new list of done ids when a checkbox or an action changes it. |
| onAction | (id: string) => void | — | Called when a step's action button is used. Optional: without it the button just marks the step done. |
| completeOnAction | boolean | true | Mark a step done when its action is used. |
| autoAdvance | boolean | true | After ticking the open step, open the next step that is not done. |
| defaultOpen | string \| null | first step not done | Step expanded at the start. null opens none. |
| dismissible | 'complete' \| 'always' \| 'never' | 'complete' | When the Dismiss button shows. Its space is kept, so nothing moves when it appears. |
| onDismiss | () => void | — | Called after the card fades out and hides. |
| eyebrow | string | 'Getting started' | Small label above the heading. |
| title | string | 'Set up your workspace' | Heading; also names the card landmark. |
| text | string | — | Line under the heading. |
| completeTitle | string | 'You are all set' | Heading once every step is done. |
| completeText | string | — | Line under the heading once every step is done. |
| note | string | 'Sample steps' with the sample | Pill next to the eyebrow. Empty hides it. |
| emptyText | string | 'No steps yet.' | Shown when steps is empty. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'none' | none removes the glow, hairline and finish burst. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
