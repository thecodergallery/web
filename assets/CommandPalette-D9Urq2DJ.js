var e=`.cg-cmdk {
  --cmdk-accent: var(--cg-accent, var(--cmdk-accent-prop, #e8552f));
  --cmdk-focus: var(--cg-focus, var(--cmdk-accent));
  --cmdk-ink: var(--cg-ink, #131316);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-cmdk[data-theme='dark'] {
  --cmdk-bg: var(--cg-card, #131316);
  --cmdk-fg: var(--cg-card-fg, var(--cg-fg, #f3f1ec));
  --cmdk-muted: var(--cg-muted, #9a978f);
  --cmdk-border: var(--cg-border, #2a2a2f);
  --cmdk-soft: color-mix(in oklab, var(--cmdk-fg) 7%, var(--cmdk-bg));
  --cmdk-shadow: 0 40px 90px -30px rgb(0 0 0 / 0.75);
}
.cg-cmdk[data-theme='light'] {
  --cmdk-bg: var(--cg-card, #ffffff);
  --cmdk-fg: var(--cg-card-fg, var(--cg-fg, #17171a));
  --cmdk-muted: var(--cg-muted, #5f5c55);
  --cmdk-border: var(--cg-border, #e3e0d8);
  --cmdk-soft: color-mix(in oklab, var(--cmdk-fg) 5%, var(--cmdk-bg));
  --cmdk-shadow: 0 40px 90px -34px rgb(40 30 20 / 0.4);
}

/* Trigger */
.cg-cmdk__trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  max-width: 100%;
  padding: 0 8px 0 14px;
  border: 1px solid var(--cmdk-border);
  border-radius: 12px;
  background: var(--cmdk-bg);
  color: var(--cmdk-muted);
  font: inherit;
  font-size: 15px;
  cursor: pointer;
  transition: border-color 0.2s ease;
}
.cg-cmdk__trigger:hover {
  border-color: color-mix(in oklab, var(--cmdk-accent) 55%, var(--cmdk-border));
}
.cg-cmdk__trigger:focus-visible,
.cg-cmdk__crumb:focus-visible,
.cg-cmdk__esc:focus-visible {
  outline: 2px solid var(--cmdk-focus);
  outline-offset: 2px;
}
.cg-cmdk__trigger-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-right: 12px;
}
.cg-cmdk__trigger-keys {
  min-width: 4.6em;
  margin-left: auto;
  text-align: center;
}

/* Dialog */
.cg-cmdk__dialog {
  box-sizing: border-box;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: min(12vh, 120px) 16px 16px;
  border: 0;
  background: transparent;
  color: var(--cmdk-fg);
  overflow: auto;
  overscroll-behavior: contain;
}
.cg-cmdk__dialog::backdrop {
  background: rgb(8 8 10 / 0.55);
  backdrop-filter: blur(3px);
}
.cg-cmdk__dialog .cg-cmdk__panel {
  margin: 0 auto;
  transition: opacity 0.22s ease, transform 0.32s cubic-bezier(0.2, 0.9, 0.2, 1);
}
@starting-style {
  .cg-cmdk__dialog[open] .cg-cmdk__panel {
    opacity: 0;
    transform: translateY(-10px) scale(0.985);
  }
}

/* Inline mode sizes itself, so it also works inside centring grid or flex parents */
.cg-cmdk--inline {
  width: min(640px, 100%);
}

/* Panel */
.cg-cmdk__panel {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: min(640px, 100%);
  max-height: min(560px, 76vh);
  container-type: inline-size;
  overflow: hidden;
  border: 1px solid var(--cmdk-border);
  border-radius: 18px;
  background: var(--cmdk-bg);
  color: var(--cmdk-fg);
  box-shadow: var(--cmdk-shadow);
  text-align: left;
}
.cg-cmdk__panel[data-inline] {
  box-shadow: none;
  max-height: 520px;
}
.cg-cmdk__panel::before {
  content: '';
  position: absolute;
  inset: -1px -1px auto;
  height: 120px;
  border-radius: inherit;
  background: radial-gradient(60% 100% at 18% 0%, color-mix(in oklab, var(--cmdk-accent) 22%, transparent), transparent 70%);
  pointer-events: none;
}
.cg-cmdk__panel[data-decoration='none']::before {
  display: none;
}

.cg-cmdk__head {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 64px;
  padding: 0 12px 0 18px;
  border-bottom: 1px solid var(--cmdk-border);
}
.cg-cmdk__head::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--cmdk-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-cmdk__head:focus-within::after {
  transform: scaleX(1);
}
.cg-cmdk__search {
  display: grid;
  flex: none;
  color: var(--cmdk-muted);
}
.cg-cmdk__crumbs {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  max-width: 46%;
  min-width: 0;
}
.cg-cmdk__crumb-root {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 0;
  background: transparent;
  color: var(--cmdk-muted);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}
.cg-cmdk__crumb-root:hover {
  color: var(--cmdk-fg);
  background: var(--cmdk-soft);
}
.cg-cmdk__crumb {
  flex: none;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  min-width: 0;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
.cg-cmdk__page {
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.2, 0.9, 0.2, 1);
}
@starting-style {
  .cg-cmdk__page {
    opacity: 0;
  }
  .cg-cmdk__page[data-dir='fwd'] {
    transform: translateX(14px);
  }
  .cg-cmdk__page[data-dir='back'] {
    transform: translateX(-14px);
  }
}
.cg-cmdk__chip {
  display: block;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--cmdk-accent);
  color: var(--cmdk-ink);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cg-cmdk__input {
  flex: 1;
  min-width: 0;
  min-height: 44px;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--cmdk-fg);
  font-family: var(--cg-font-display, inherit);
  font-size: 19px;
  letter-spacing: -0.01em;
}
.cg-cmdk__input::placeholder {
  color: var(--cmdk-muted);
  opacity: 1;
}
.cg-cmdk__esc {
  flex: none;
  min-width: 44px;
  min-height: 44px;
  padding: 0 6px;
  border: 0;
  background: transparent;
  color: var(--cmdk-muted);
  font: 500 12px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  cursor: pointer;
  border-radius: 10px;
}
.cg-cmdk__esc:hover {
  color: var(--cmdk-fg);
}

/* Results */
.cg-cmdk__scroller {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px;
  scrollbar-width: thin;
}
.cg-cmdk__marker {
  position: absolute;
  top: 0;
  left: 8px;
  right: 8px;
  height: 0;
  opacity: 0;
  border-radius: 12px;
  background: color-mix(in oklab, var(--cmdk-accent) 15%, var(--cmdk-bg));
  pointer-events: none;
  transition: transform 0.26s cubic-bezier(0.2, 0.9, 0.2, 1), height 0.26s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-cmdk__marker::before {
  content: '';
  position: absolute;
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 3px;
  border-radius: 3px;
  background: var(--cmdk-accent);
}
.cg-cmdk__list {
  position: relative;
}
.cg-cmdk__group + .cg-cmdk__group {
  margin-top: 6px;
}
.cg-cmdk__heading {
  padding: 10px 14px 6px;
  color: var(--cmdk-muted);
  font: 600 11px/1.2 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.cg-cmdk__option {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 8px 12px 8px 16px;
  border-radius: 12px;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.cg-cmdk__option[aria-disabled='true'] {
  cursor: not-allowed;
}
.cg-cmdk__option[aria-disabled='true'] .cg-cmdk__label,
.cg-cmdk__option[aria-disabled='true'] .cg-cmdk__icon {
  text-decoration: line-through;
  text-decoration-thickness: 1px;
  color: var(--cmdk-muted);
}
.cg-cmdk__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--cmdk-soft);
  color: var(--cmdk-muted);
  transition: color 0.2s ease;
}
.cg-cmdk__option[aria-selected='true'] .cg-cmdk__icon {
  color: var(--cmdk-fg);
}
.cg-cmdk__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}
.cg-cmdk__label {
  font-size: 15px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-cmdk__hint {
  color: var(--cmdk-muted);
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-cmdk__match {
  font-weight: 650;
  text-decoration: underline;
  text-decoration-color: var(--cmdk-accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}
.cg-cmdk__keys {
  display: inline-flex;
  flex: none;
  gap: 4px;
}
.cg-cmdk__more {
  flex: none;
  color: var(--cmdk-muted);
  font-size: 20px;
  line-height: 1;
}
.cg-cmdk__kbd {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--cmdk-border);
  border-bottom-width: 2px;
  border-radius: 6px;
  background: var(--cmdk-bg);
  color: var(--cmdk-muted);
  font: 500 11px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.cg-cmdk__empty {
  display: grid;
  gap: 4px;
  justify-items: center;
  padding: 40px 16px 44px;
  color: var(--cmdk-muted);
  font-size: 14px;
  text-align: center;
  overflow-wrap: anywhere;
}
.cg-cmdk__empty strong {
  color: var(--cmdk-fg);
  font-size: 16px;
  font-weight: 600;
}

.cg-cmdk__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  padding: 10px 16px;
  border-top: 1px solid var(--cmdk-border);
  color: var(--cmdk-muted);
  font-size: 12px;
}
.cg-cmdk__foot > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.cg-cmdk__count {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
.cg-cmdk__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@container (max-width: 440px) {
  .cg-cmdk__keys,
  .cg-cmdk__foot > span:not(.cg-cmdk__count) {
    display: none;
  }
  .cg-cmdk__head {
    padding-left: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-cmdk__marker,
  .cg-cmdk__icon,
  .cg-cmdk__head::after,
  .cg-cmdk__dialog .cg-cmdk__panel,
  .cg-cmdk__trigger,
  .cg-cmdk__page {
    transition: none;
  }
  @starting-style {
    .cg-cmdk__page[data-dir='fwd'],
    .cg-cmdk__page[data-dir='back'] {
      transform: none;
    }
  }
}

@media (forced-colors: active) {
  .cg-cmdk__marker,
  .cg-cmdk__panel::before {
    display: none;
  }
  .cg-cmdk__option[aria-selected='true'] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__hint,
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__more {
    color: HighlightText;
  }
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__icon,
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__kbd {
    color: HighlightText;
    background: Highlight;
    border-color: HighlightText;
  }
  .cg-cmdk__option[aria-disabled='true'] {
    color: GrayText;
  }
  .cg-cmdk__head::after {
    background: Highlight;
  }
  .cg-cmdk__chip {
    border: 1px solid ButtonText;
  }
}
`;export{e as default};