var e=`.cg-ctabs {
  --ctabs-accent: var(--cg-accent, var(--ctabs-accent-prop, #2ee6c5));
  --ctabs-focus: var(--cg-focus, var(--ctabs-accent));
  --ctabs-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid var(--ctabs-border);
  border-radius: 18px;
  background: var(--ctabs-bg);
  color: var(--ctabs-fg);
  box-shadow: var(--ctabs-shadow);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-ctabs[data-theme='dark'] {
  --ctabs-bg: var(--cg-card, #0e1719);
  --ctabs-fg: var(--cg-card-fg, var(--cg-fg, #e9f1f2));
  --ctabs-muted: var(--cg-muted, #93a4a8);
  --ctabs-border: var(--cg-border, #1f2c2f);
  --ctabs-code: color-mix(in oklab, var(--ctabs-bg) 82%, #000);
  --ctabs-strong: color-mix(in oklab, var(--ctabs-accent) 75%, #fff);
  --ctabs-danger: #ff9e8f;
  --ctabs-shadow: 0 30px 70px -40px rgb(0 0 0 / 0.8);
  --ctabs-t-keyword: #8fd3ff;
  --ctabs-t-string: #a6e9b9;
  --ctabs-t-comment: #7f9599;
  --ctabs-t-number: #f3c58f;
  --ctabs-t-fn: #5ee8d3;
  --ctabs-t-type: #c9b2ff;
  --ctabs-t-prop: #a9c4ff;
  --ctabs-t-punct: #9aabb0;
  --ctabs-t-plain: #dfe9eb;
}
.cg-ctabs[data-theme='light'] {
  --ctabs-bg: var(--cg-card, #ffffff);
  --ctabs-fg: var(--cg-card-fg, var(--cg-fg, #121b1d));
  --ctabs-muted: var(--cg-muted, #566569);
  --ctabs-border: var(--cg-border, #dfe5e5);
  --ctabs-code: color-mix(in oklab, var(--ctabs-bg) 96%, #0f3a36);
  --ctabs-strong: color-mix(in oklab, var(--ctabs-accent) 60%, #000);
  --ctabs-danger: #b42318;
  --ctabs-shadow: 0 30px 70px -44px rgb(16 50 46 / 0.35);
  --ctabs-t-keyword: #0a5c9e;
  --ctabs-t-string: #17703f;
  --ctabs-t-comment: #53636a;
  --ctabs-t-number: #984a00;
  --ctabs-t-fn: #00706a;
  --ctabs-t-type: #6538c9;
  --ctabs-t-prop: #2d55a0;
  --ctabs-t-punct: #4f5f63;
  --ctabs-t-plain: #182326;
}
.cg-ctabs::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(70% 120px at 100% 0%, color-mix(in oklab, var(--ctabs-accent) 16%, transparent), transparent 75%),
    linear-gradient(90deg, transparent 10%, color-mix(in oklab, var(--ctabs-accent) 55%, transparent) 50%, transparent 90%) top / 100% 1px no-repeat;
  pointer-events: none;
}
.cg-ctabs[data-decoration='none']::before {
  display: none;
}

/* Tab bar */
.cg-ctabs__bar {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 6px 8px 0;
  border-bottom: 1px solid var(--ctabs-border);
}
.cg-ctabs__tabs {
  contain: inline-size;
  position: relative;
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  overscroll-behavior-x: contain;
}
.cg-ctabs__tab {
  flex: none;
  min-height: 44px;
  max-width: 260px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px 10px 0 0;
  background: transparent;
  color: var(--ctabs-muted);
  font: 500 13px/1.2 var(--ctabs-mono);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}
.cg-ctabs__tab:hover {
  color: var(--ctabs-fg);
}
.cg-ctabs__tab[aria-selected='true'] {
  color: var(--ctabs-fg);
  background: color-mix(in oklab, var(--ctabs-accent) 9%, transparent);
}
.cg-ctabs__tab:focus-visible {
  outline: 2px solid var(--ctabs-focus);
  outline-offset: -3px;
}
.cg-ctabs__marker {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100px;
  height: 2px;
  border-radius: 2px;
  background: var(--ctabs-accent);
  box-shadow: 0 0 12px color-mix(in oklab, var(--ctabs-accent) 70%, transparent);
  opacity: 0;
  transform-origin: left;
  pointer-events: none;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}
.cg-ctabs[data-decoration='none'] .cg-ctabs__marker {
  box-shadow: none;
}

/* Copy */
.cg-ctabs__copy {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 44px;
  min-height: 44px;
  margin-bottom: 4px;
  padding: 0 12px;
  border: 1px solid var(--ctabs-border);
  border-radius: 11px;
  background: transparent;
  color: var(--ctabs-muted);
  font: 500 13px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-ctabs__copy:hover {
  color: var(--ctabs-fg);
  border-color: color-mix(in oklab, var(--ctabs-accent) 60%, var(--ctabs-border));
}
.cg-ctabs__copy:focus-visible,
.cg-ctabs__scroller:focus-visible {
  outline: 2px solid var(--ctabs-focus);
  outline-offset: -2px;
}
.cg-ctabs__copy[data-state='copied'] {
  color: var(--ctabs-strong);
  border-color: var(--ctabs-strong);
}
.cg-ctabs__copy[data-state='failed'] {
  color: var(--ctabs-danger);
  border-color: var(--ctabs-danger);
}
.cg-ctabs__fail {
  margin: 0;
  padding: 10px 16px;
  border-bottom: 1px solid var(--ctabs-border);
  background: color-mix(in oklab, var(--ctabs-danger) 12%, var(--ctabs-bg));
  color: var(--ctabs-fg);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-ctabs__kbd {
  display: inline-block;
  padding: 1px 6px;
  border: 1px solid var(--ctabs-border);
  border-bottom-width: 2px;
  border-radius: 6px;
  background: var(--ctabs-bg);
  font: 500 12px/1.4 var(--ctabs-mono);
}
.cg-ctabs__empty {
  margin: 0;
  padding: 40px 16px;
  color: var(--ctabs-muted);
  font-size: 14px;
  text-align: center;
}

/* Panel */
.cg-ctabs__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 38px;
  padding: 0 16px;
  background: var(--ctabs-code);
  border-bottom: 1px dashed var(--ctabs-border);
}
.cg-ctabs__file {
  flex: 1;
  min-width: 0;
  color: var(--ctabs-muted);
  font: 12.5px/1.4 var(--ctabs-mono);
  overflow-wrap: anywhere;
}
.cg-ctabs__lang {
  flex: none;
  padding: 3px 8px;
  border: 1px solid var(--ctabs-border);
  border-radius: 999px;
  color: var(--ctabs-muted);
  font: 600 10.5px/1.2 var(--ctabs-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-ctabs__scroller {
  contain: inline-size;
  overflow: auto;
  overscroll-behavior-x: contain;
  background: var(--ctabs-code);
  font: 13.5px/1.7 var(--ctabs-mono);
  scrollbar-width: thin;
  border-radius: 0 0 17px 17px;
}
.cg-ctabs__grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: max-content;
  padding: 14px 0;
}
.cg-ctabs__grid[data-numbered] {
  grid-template-columns: auto minmax(0, 1fr);
}
.cg-ctabs__marks {
  position: absolute;
  inset: 14px 0 auto;
  pointer-events: none;
}
.cg-ctabs__mark {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(var(--line) * 1lh);
  height: 1lh;
  background: color-mix(in oklab, var(--ctabs-accent) 14%, var(--ctabs-code));
  box-shadow: inset 3px 0 0 var(--ctabs-accent);
}
.cg-ctabs__gutter {
  position: sticky;
  left: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding: 0 0 0 0;
  background: var(--ctabs-code);
  color: var(--ctabs-muted);
  text-align: right;
  user-select: none;
  -webkit-user-select: none;
}
.cg-ctabs__num {
  display: block;
  padding: 0 14px 0 18px;
  font-variant-numeric: tabular-nums;
}
.cg-ctabs__num[data-hl] {
  background: color-mix(in oklab, var(--ctabs-accent) 14%, var(--ctabs-code));
  box-shadow: inset 3px 0 0 var(--ctabs-accent);
  color: var(--ctabs-fg);
}
.cg-ctabs__pre {
  position: relative;
  z-index: 1;
  margin: 0;
  padding: 0 24px 0 18px;
  font: inherit;
  white-space: pre;
  tab-size: 2;
}
.cg-ctabs__code {
  font: inherit;
  color: var(--ctabs-t-plain);
}
.cg-ctabs__code::selection,
.cg-ctabs__code *::selection {
  background: color-mix(in oklab, var(--ctabs-accent) 38%, transparent);
}
.cg-ctabs__tok[data-k='keyword'] { color: var(--ctabs-t-keyword); }
.cg-ctabs__tok[data-k='string'] { color: var(--ctabs-t-string); }
.cg-ctabs__tok[data-k='comment'] { color: var(--ctabs-t-comment); font-style: italic; }
.cg-ctabs__tok[data-k='number'] { color: var(--ctabs-t-number); }
.cg-ctabs__tok[data-k='fn'] { color: var(--ctabs-t-fn); }
.cg-ctabs__tok[data-k='type'] { color: var(--ctabs-t-type); }
.cg-ctabs__tok[data-k='prop'] { color: var(--ctabs-t-prop); }
.cg-ctabs__tok[data-k='punct'] { color: var(--ctabs-t-punct); }

.cg-ctabs__sr {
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

@media (prefers-reduced-motion: reduce) {
  .cg-ctabs__marker,
  .cg-ctabs__tab,
  .cg-ctabs__copy {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-ctabs::before {
    display: none;
  }
  .cg-ctabs__marker {
    background: Highlight;
    box-shadow: none;
  }
  .cg-ctabs__tab[aria-selected='true'] {
    color: Highlight;
  }
  .cg-ctabs__mark {
    forced-color-adjust: none;
    background: transparent;
    border-block: 1px solid Highlight;
    box-shadow: inset 3px 0 0 Highlight;
  }
  .cg-ctabs__num[data-hl] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
    box-shadow: none;
  }
}
`;export{e as default};