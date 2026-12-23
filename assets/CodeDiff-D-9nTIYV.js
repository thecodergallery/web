var e=`.cg-cdiff {
  --cdiff-accent: var(--cg-accent, var(--cdiff-accent-prop, #ff5a1f));
  --cdiff-focus: var(--cg-focus, var(--cdiff-accent));
  --cdiff-mono: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  min-width: 0;
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-cdiff[data-theme='dark'] {
  --cdiff-bg: var(--cg-card, #232328);
  --cdiff-fg: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --cdiff-muted: var(--cg-muted, #a3a3ab);
  --cdiff-border: var(--cg-border, #2f2f35);
  --cdiff-code: color-mix(in oklab, var(--cdiff-bg) 70%, #000);
  --cdiff-strong: color-mix(in oklab, var(--cdiff-accent) 62%, #fff);
  --cdiff-add-fg: #7ee2a0;
  --cdiff-add-bg: color-mix(in oklab, #3fb950 16%, var(--cdiff-code));
  --cdiff-add-gut: color-mix(in oklab, #3fb950 26%, var(--cdiff-code));
  --cdiff-del-fg: #ff9a9a;
  --cdiff-del-bg: color-mix(in oklab, #f85149 16%, var(--cdiff-code));
  --cdiff-del-gut: color-mix(in oklab, #f85149 26%, var(--cdiff-code));
  --cdiff-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}
.cg-cdiff[data-theme='light'] {
  --cdiff-bg: var(--cg-card, #ffffff);
  --cdiff-fg: var(--cg-card-fg, var(--cg-fg, #101011));
  --cdiff-muted: var(--cg-muted, #57575c);
  --cdiff-border: var(--cg-border, #d2d2d1);
  --cdiff-code: var(--cdiff-bg);
  --cdiff-strong: color-mix(in oklab, var(--cdiff-accent) 80%, #000);
  --cdiff-add-fg: #116329;
  --cdiff-add-bg: color-mix(in oklab, #2da44e 12%, var(--cdiff-code));
  --cdiff-add-gut: color-mix(in oklab, #2da44e 22%, var(--cdiff-code));
  --cdiff-del-fg: #a40e26;
  --cdiff-del-bg: color-mix(in oklab, #cf222e 10%, var(--cdiff-code));
  --cdiff-del-gut: color-mix(in oklab, #cf222e 18%, var(--cdiff-code));
  --cdiff-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}

.cg-cdiff__card {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--cdiff-border);
  border-radius: 16px;
  background: var(--cdiff-bg);
  color: var(--cdiff-fg);
  box-shadow: var(--cdiff-shadow);
}
.cg-cdiff__card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 140px;
  z-index: -1;
  background:
    radial-gradient(60% 130px at 100% 0%, color-mix(in oklab, var(--cdiff-accent) 22%, transparent), transparent 75%),
    linear-gradient(90deg, transparent 5%, color-mix(in oklab, var(--cdiff-accent) 65%, transparent) 60%, transparent) top / 100% 1px no-repeat;
  pointer-events: none;
}
.cg-cdiff[data-decoration='none'] .cg-cdiff__card::before {
  display: none;
}

/* Header */
.cg-cdiff__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 12px 12px 12px 18px;
  border-bottom: 1px solid var(--cdiff-border);
}
.cg-cdiff__info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  min-width: 0;
}
.cg-cdiff__file {
  min-width: 0;
  font: 600 13.5px/1.4 var(--cdiff-mono);
  overflow-wrap: anywhere;
}
.cg-cdiff__note {
  padding: 3px 9px;
  border: 1px solid var(--cdiff-border);
  border-radius: 10px;
  color: var(--cdiff-muted);
  font-size: 13px;
  line-height: 1.3;
}
.cg-cdiff__stats {
  display: inline-flex;
  gap: 8px;
  font: 600 13px/1 var(--cdiff-mono);
  font-variant-numeric: tabular-nums;
}
.cg-cdiff__stat[data-kind='add'] {
  color: var(--cdiff-add-fg);
}
.cg-cdiff__stat[data-kind='del'] {
  color: var(--cdiff-del-fg);
}
.cg-cdiff__tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cg-cdiff__switch {
  display: inline-flex;
  border: 1px solid var(--cdiff-border);
  border-radius: 10px;
  overflow: hidden;
}
.cg-cdiff__opt,
.cg-cdiff__copy,
.cg-cdiff__hide {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 44px;
  min-width: 44px;
  padding: 0 14px;
  border: 0;
  background: transparent;
  color: var(--cdiff-muted);
  font: 550 13px/1 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}
.cg-cdiff__opt + .cg-cdiff__opt {
  border-left: 1px solid var(--cdiff-border);
}
.cg-cdiff__opt:hover,
.cg-cdiff__copy:hover,
.cg-cdiff__hide:hover {
  color: var(--cdiff-fg);
}
.cg-cdiff__opt[aria-pressed='true'] {
  background: var(--cdiff-accent);
  color: var(--cg-on-accent, oklch(from var(--cdiff-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
.cg-cdiff__copy,
.cg-cdiff__hide {
  border: 1px solid var(--cdiff-border);
  border-radius: 10px;
}
.cg-cdiff__copy[data-state='copied'] {
  border-color: var(--cdiff-strong);
  color: var(--cdiff-strong);
}
.cg-cdiff__copy[data-state='failed'] {
  border-color: var(--cdiff-del-fg);
  color: var(--cdiff-del-fg);
}
.cg-cdiff__opt:focus-visible,
.cg-cdiff__copy:focus-visible,
.cg-cdiff__hide:focus-visible,
.cg-cdiff__expand:focus-visible,
.cg-cdiff__box:focus-visible {
  outline: 2px solid var(--cdiff-focus);
  outline-offset: -2px;
}

/* Copy fallback */
.cg-cdiff__fail {
  display: grid;
  gap: 10px;
  padding: 12px 18px 14px;
  border-bottom: 1px solid var(--cdiff-border);
  background: color-mix(in oklab, var(--cdiff-del-fg) 10%, var(--cdiff-bg));
}
.cg-cdiff__fail-text {
  font-size: 13.5px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-cdiff__kbd {
  display: inline-block;
  padding: 1px 6px;
  border: 1px solid var(--cdiff-border);
  border-bottom-width: 2px;
  border-radius: 6px;
  background: var(--cdiff-bg);
  font: 500 13px/1.4 var(--cdiff-mono);
}
.cg-cdiff__box {
  box-sizing: border-box;
  width: 100%;
  min-height: 88px;
  max-height: 200px;
  padding: 10px 12px;
  border: 1px solid var(--cdiff-border);
  border-radius: 10px;
  background: var(--cdiff-code);
  color: var(--cdiff-fg);
  font: 13px/1.6 var(--cdiff-mono);
  white-space: pre;
  resize: vertical;
}
.cg-cdiff__hide {
  justify-self: start;
}

.cg-cdiff__narrow,
.cg-cdiff__empty {
  margin: 0;
  padding: 10px 18px;
  border-bottom: 1px solid var(--cdiff-border);
  color: var(--cdiff-muted);
  font-size: 13px;
  line-height: 1.5;
}
.cg-cdiff__empty {
  color: var(--cdiff-fg);
}

/* Code */
.cg-cdiff__body {
  contain: inline-size;
  overflow-x: hidden;
  overflow-y: auto;
  background: var(--cdiff-code);
  scrollbar-width: thin;
}
.cg-cdiff__pane {
  contain: inline-size;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
}
.cg-cdiff__pane:focus-visible {
  outline: 2px solid var(--cdiff-focus);
  outline-offset: -2px;
}
.cg-cdiff__rows {
  display: grid;
  width: max-content;
  min-width: 100%;
  padding: 8px 0;
  font: 13px/1.7 var(--cdiff-mono);
}
.cg-cdiff__line {
  display: flex;
  min-height: 1lh;
}
.cg-cdiff__gutter {
  position: sticky;
  left: 0;
  z-index: 1;
  display: flex;
  flex: none;
  background: var(--cdiff-code);
  color: var(--cdiff-muted);
  user-select: none;
}
.cg-cdiff__no {
  box-sizing: content-box;
  width: calc(var(--cdiff-digits, 2) * 1ch);
  padding: 0 8px 0 12px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.cg-cdiff__sign {
  width: 2ch;
  padding-right: 4px;
  text-align: center;
  font-weight: 700;
}
.cg-cdiff__src {
  flex: 1 0 auto;
  padding-right: 24px;
  white-space: pre;
  tab-size: 4;
  color: var(--cdiff-fg);
}
.cg-cdiff__line[data-kind='add'] {
  background: var(--cdiff-add-bg);
}
.cg-cdiff__line[data-kind='add'] .cg-cdiff__gutter {
  background: var(--cdiff-add-gut);
  box-shadow: inset 3px 0 0 var(--cdiff-add-fg);
}
.cg-cdiff__line[data-kind='add'] .cg-cdiff__sign {
  color: var(--cdiff-add-fg);
}
.cg-cdiff__line[data-kind='del'] {
  background: var(--cdiff-del-bg);
}
.cg-cdiff__line[data-kind='del'] .cg-cdiff__gutter {
  background: var(--cdiff-del-gut);
  box-shadow: inset 3px 0 0 var(--cdiff-del-fg);
}
.cg-cdiff__line[data-kind='del'] .cg-cdiff__sign {
  color: var(--cdiff-del-fg);
}
.cg-cdiff__line[data-kind='none'] {
  background: repeating-linear-gradient(135deg, transparent 0 6px, color-mix(in oklab, var(--cdiff-fg) 6%, transparent) 6px 7px);
}
.cg-cdiff__line[data-kind='none'] .cg-cdiff__gutter {
  background: transparent;
}
.cg-cdiff__gap {
  display: flex;
  min-height: 44px;
  margin: 2px 0;
  border-block: 1px dashed var(--cdiff-border);
  background: color-mix(in oklab, var(--cdiff-accent) 7%, var(--cdiff-code));
}
.cg-cdiff__expand {
  position: sticky;
  left: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
  border: 0;
  background: transparent;
  color: var(--cdiff-strong);
  font: 550 13px/1 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  white-space: nowrap;
  cursor: pointer;
}
.cg-cdiff__expand:hover {
  color: var(--cdiff-fg);
}
.cg-cdiff__expand[data-ghost] {
  color: var(--cdiff-muted);
  cursor: default;
}
.cg-cdiff__split {
  display: none;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}
.cg-cdiff__col {
  min-width: 0;
}
.cg-cdiff__col + .cg-cdiff__col {
  border-left: 1px solid var(--cdiff-border);
}
.cg-cdiff__side {
  margin: 0;
  padding: 8px 14px;
  border-bottom: 1px solid var(--cdiff-border);
  color: var(--cdiff-muted);
  font: 600 13px/1.3 var(--cdiff-mono);
}
.cg-cdiff__sr {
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

/* Side by side only when the component itself is wide enough. */
@container (min-width: 640px) {
  .cg-cdiff__split {
    display: grid;
  }
  .cg-cdiff__unified[data-fallback],
  .cg-cdiff__narrow {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-cdiff__opt,
  .cg-cdiff__copy,
  .cg-cdiff__hide {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-cdiff__card::before {
    display: none;
  }
  .cg-cdiff__opt[aria-pressed='true'] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-cdiff__line[data-kind='add'] .cg-cdiff__gutter,
  .cg-cdiff__line[data-kind='del'] .cg-cdiff__gutter {
    box-shadow: none;
    border-left: 3px solid CanvasText;
  }
  .cg-cdiff__line[data-kind='none'] {
    background: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='code-diff'] {
  --m-a: var(--cdiff-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='code-diff'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};