# CoderGallery

**Free animated React components in three UI styles.** Copy the code, or install with one command.

[Browse components](https://codergallery.com/components) · [Templates](https://codergallery.com/components/templates) · [Use with AI](https://codergallery.com/ai) · [Playground](https://codergallery.com/playground)

[![The same poll card in the Mechanical, Glass and Soft styles](docs/images/ui-styles.webp)](https://codergallery.com)

- **142 components, sections and templates.** Heroes, pricing, navbars, galleries, charts, backgrounds, text animations, 404 pages and 12 full-page templates.
- **Three UI styles.** 110 components come in Mechanical, Glass and Soft. Same props, same code, another look.
- **Your stack.** Every component comes in JavaScript and TypeScript, with plain CSS or Tailwind CSS.
- **No dependencies.** A component imports React and nothing else. The code is yours to edit.
- **Made for AI tools.** An MCP server lets Claude Code, Cursor, Codex, VS Code and Lovable search and install components.

## Install a component

You need a React project with [shadcn/ui](https://ui.shadcn.com/docs/installation) set up.

```bash
npx shadcn@latest add @codergallery/usage-pricing
```

CoderGallery is in the [shadcn registry directory](https://ui.shadcn.com/docs/directory), so there is nothing to set up first.

Add an ending to the name to pick the version:

| | JavaScript | TypeScript |
|---|---|---|
| **CSS** | `usage-pricing` | `usage-pricing-ts` |
| **Tailwind CSS** | `usage-pricing-tw` | `usage-pricing-ts-tw` |

For another UI style, put `-glass` or `-soft` after the component's name, as in `usage-pricing-glass-ts-tw`.

Then use it:

```jsx
import UsagePricing from '@/components/UsagePricing/UsagePricing';

export default function Page() {
  return <UsagePricing theme="light" accent="#2F54FF" />;
}
```

Every component page on [codergallery.com](https://codergallery.com/components) has a live preview, settings, props and the full source, so you can also copy the files yourself.

## Use it with an AI tool

```bash
claude mcp add --transport http codergallery https://mcp.codergallery.com/mcp
```

Then ask for a page:

> Build a landing page for a yoga studio with CoderGallery components, in the Soft style.

Setup for Cursor, Codex, VS Code and Lovable is on [codergallery.com/ai](https://codergallery.com/ai). The server's code is in [`mcp/`](mcp).

## One look for the whole page

Set these once and every component follows:

```css
:root {
  --cg-bg: #101318;
  --cg-fg: #f8fafc;
  --cg-card: #1a202b;
  --cg-accent: #72e6bd;
  --cg-font-display: 'Your heading font', serif;
  --cg-font-body: 'Your text font', sans-serif;
}
```

All variables are in [docs/THEMING.md](docs/THEMING.md).

## Work on this repo

```bash
npm ci
npm run dev
```

| Folder | What is in it |
|---|---|
| `src/registry/components` | The components in JavaScript and CSS |
| `flavors` | The TypeScript and Tailwind versions |
| `src/ui-styles` | The Glass and Soft styles |
| `src/pages` | The website |
| `mcp` | The MCP server |
| `docs` | The design system, component standards and UI styles |

Found a bug or have an idea? [Open an issue](https://github.com/thecodergallery/web/issues). Before you change a component, read [AGENTS.md](AGENTS.md) and [docs/COMPONENT_STANDARDS.md](docs/COMPONENT_STANDARDS.md).

## License

[MIT](LICENSE). Free for personal and commercial projects.

Made by Saifullah Khan, [@codergallery](https://instagram.com/codergallery) on Instagram.
