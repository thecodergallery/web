var e=`.cg-card {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  gap: var(--card-gap);
  --card-gap: 18px;
  --card-pad: 22px;
  padding: var(--card-pad);
  text-align: left;
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  --card-accent: var(--cg-accent, #6e8bff);
  color: var(--card-fg);
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 18px;
  box-shadow: var(--card-shadow);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.cg-card[data-theme='dark'] {
  --card-bg: var(--cg-card, #14161b);
  --card-fg: var(--cg-card-fg, var(--cg-fg, #f2f1ee));
  --card-muted: var(--cg-muted, #9b9a95);
  --card-border: var(--cg-border, #2a2b31);
  --card-shadow: 0 24px 60px -32px rgb(0 0 0 / 0.7);
}

.cg-card[data-theme='light'] {
  --card-bg: var(--cg-card, #ffffff);
  --card-fg: var(--cg-card-fg, var(--cg-fg, #17171a));
  --card-muted: var(--cg-muted, #605e58);
  --card-border: var(--cg-border, #e4e2dc);
  --card-shadow: 0 24px 60px -36px rgb(30 24 16 / 0.35);
}

.cg-card:has(.cg-card__link:hover) {
  border-color: color-mix(in oklab, var(--card-accent) 45%, var(--card-border));
}

.cg-card:has(.cg-card__link:focus-visible) {
  outline: 2px solid var(--card-accent);
  outline-offset: 2px;
}

.cg-card[data-variant='plain'] {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  border-radius: 0;
}

.cg-card[data-variant='bare'] {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  border-radius: 0;
  padding: 0;
  gap: 8px;
}

.cg-card__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  align-items: start;
  column-gap: 12px;
  row-gap: 4px;
}

.cg-card__header-text {
  min-width: 0;
  grid-area: 1 / 1;
}

.cg-card__title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

.cg-card__description {
  margin: 0;
  grid-area: 2 / 1;
  color: var(--card-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.cg-card__action {
  position: relative;
  z-index: 1;
  align-self: start;
  grid-area: 1 / 2 / 3 / 3;
}

.cg-card__content {
  min-width: 0;
  font-size: 14px;
  line-height: 1.55;
}

.cg-card__section {
  margin-inline: calc(var(--card-pad) * -1);
  overflow: hidden;
}

.cg-card__section:first-child {
  margin-top: calc(var(--card-pad) * -1);
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}

.cg-card__section:last-child {
  margin-bottom: calc(var(--card-pad) * -1);
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.cg-card__section > img,
.cg-card__section > video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cg-card__footer {
  margin-inline: calc(var(--card-pad) * -1);
  margin-bottom: calc(var(--card-pad) * -1);
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px var(--card-pad);
  border-top: 1px solid var(--card-border);
  background: color-mix(in oklab, var(--card-fg) 4%, var(--card-bg));
}

.cg-card__link {
  position: relative;
  z-index: 1;
  color: inherit;
  text-decoration: none;
}

.cg-card__link::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}

@media (prefers-reduced-motion: reduce) {
  .cg-card {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-card[data-variant='default'] {
    border-color: CanvasText;
  }
}
`;export{e as default};