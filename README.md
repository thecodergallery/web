# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## One palette across a page

Turn on **Preview page palette** in a component demo to try the colours below. Set any subset of these custom properties on a wrapper or on :root. Unset values keep each component's own theme and accent. Headings, titles, large figures and wordmarks use --cg-font-display. Other text uses --cg-font-body. The display font falls back to the body override. Omit both to preserve the original typefaces. Text effects use the foreground, panels use the card colour (text on a card uses the optional --cg-card-fg, falling back to --cg-fg; dark text on accent fills uses --cg-ink and light text on ink fills uses --cg-paper; the video hero also reads --cg-hero-title-size, --cg-hero-title-weight, --cg-hero-copy-width and --cg-hero-shade) and canvas effects use the accent. Use six-digit hex for canvas and WebGL colours. Remount canvas effects after switching palettes if they sample colours on mount.

```css
.launch {
  --cg-bg: #101318;
  --cg-fg: #f8fafc;
  --cg-muted: #b1bccb;
  --cg-card: #1a202b;
  --cg-border: #354052;
  --cg-accent: #72e6bd;
  --cg-font-display: Georgia, serif;
  --cg-font-body: Arial, sans-serif;
}
```

```jsx
<main className="launch">
  <StatsBand />
  <BentoFeatures decoration="none" />
  <ContactSection decoration="none" />
  <WordmarkFooter />
</main>
```

Use the Gradients control in section demos to compare the original artwork with a flat background. Set --cg-decoration to none on the wrapper to turn off those gradients together. Check button contrast when overriding the accent.
