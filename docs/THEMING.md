# Theming

Set these on `:root` or on a wrapper. A variable you leave out keeps the component's own look.

| Variable | What it changes |
|---|---|
| `--cg-bg`, `--cg-fg`, `--cg-muted` | Page and section background, main text, secondary text |
| `--cg-card`, `--cg-card-fg` | Cards and panels, and the text on them |
| `--cg-border` | Lines and borders |
| `--cg-accent`, `--cg-on-accent` | Buttons and highlights, and the text on them |
| `--cg-ink`, `--cg-paper` | Dark text on accent fills, light text on dark fills |
| `--cg-font-display`, `--cg-font-body`, `--cg-font-mono` | Headings and big numbers, normal text, rolling numbers and small labels |
| `--cg-section-max`, `--cg-section-x`, `--cg-section-y`, `--cg-title-size` | Width, side and top spacing and heading size of page sections |
| `--cg-decoration` | `none` removes decorative gradients and glows |
| `--cg-glass-backdrop` | Glass only. `none` removes the shapes behind the panels, for a page with a picture of its own |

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
