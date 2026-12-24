# Poll Card

A one-question poll: pick an option with native radios, vote, and each row grows into a bar with its percentage and vote count written out and your choice marked.

Poll Card is a free UI component for React from CoderGallery. It has no dependencies besides React, comes in JavaScript and TypeScript with plain CSS or Tailwind CSS, and is MIT licensed for personal and commercial projects.

- Page: https://codergallery.com/components/poll-card
- Category: Cards & UI

## Install

```sh
npx shadcn@latest add https://codergallery.com/r/poll-card.json
npx shadcn@latest add https://codergallery.com/r/poll-card-ts-tw.json
```

The first command adds JavaScript with plain CSS, the second TypeScript with Tailwind CSS. Use the suffix -ts for TypeScript with CSS and -tw for JavaScript with Tailwind. For another UI style, put -glass or -soft right after the slug: poll-card-soft-ts-tw.

## Usage

```jsx
import PollCard from './PollCard';

const options = [
  { id: 'tabs', label: 'Tabs' },
  { id: 'spaces', label: 'Spaces' },
];

<PollCard
  question="Tabs or spaces?"
  options={options}
  counts={{ tabs: 120, spaces: 98 }}
  onVote={async (id) => {
    const res = await fetch('/api/poll', { method: 'POST', body: JSON.stringify({ id }) });
    if (!res.ok) throw new Error('Vote failed');
    return res.json(); // { tabs: 121, spaces: 98 }
  }}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| question | string | sample question | The question. It is the fieldset legend while voting, a heading on the results, and names the card. |
| options | PollOption[] | 4 sample options | { id, label }. 2 to 10 options; only the first 10 are used. The built-in poll is sample data. |
| counts | Record<string, number> | sample counts | Votes so far per option id. Missing ids count as 0. |
| onVote | (optionId: string) => Promise<Record<string, number>> | — | Send the vote and resolve with the new counts. While it runs the button is busy; if it rejects, an error message shows and the button reads Try again. Without it the vote is added to the counts locally. |
| defaultChoice | string | — | Option picked at the start, and the marked vote with demoState="voted". |
| closed | boolean | false | Show the results only, with no voting. |
| locale | string | 'en-US' | Locale for numbers and percentages. Fixed, so server and client print the same text. |
| units | [string, string] | ['vote', 'votes'] | Singular and plural word after the counts. |
| demoState | 'idle' \| 'loading' \| 'error' \| 'voted' | 'idle' | Start in a given state, for demos and docs (scenario pages cannot pass onVote). |
| eyebrow | string | 'Community poll' | Small label above the question. Empty hides it. |
| note | string | 'Sample data' with the sample | Pill next to the eyebrow. Empty hides it. |
| voteLabel | string | 'Vote' | Button text. |
| errorText | string | a short retry message | Shown when onVote rejects. |
| emptyText | string | 'This poll has no options yet.' | Shown when options is empty. |
| theme | 'dark' \| 'light' | 'dark' | Colour theme. |
| accent | string | '#FF5A1F' | Accent colour for dots, highlights and buttons. |
| decoration | 'default' \| 'none' | 'none' | none removes the glow. |
| className | string | '' | Extra classes for size, font and colour. |
| id | string | — | Anchor for links such as #pricing. |
| CSS variables | CSS | local palette | Try Preview page palette. Inherit colours where used. Set --cg-bg, --cg-fg, --cg-muted, --cg-card, --cg-card-fg (optional), --cg-border, --cg-accent, --cg-ink and --cg-paper (optional: dark and light text on accent or ink surfaces), --cg-font-display, --cg-font-body and --cg-font-mono (numbers and small labels) on an ancestor. |
