var e=`.cg-drop {
  --drop-accent: var(--cg-accent, var(--drop-accent-prop, #ff5a1f));
  --drop-focus: var(--cg-focus, var(--drop-strong));
  --drop-ink: var(--cg-on-accent, oklch(from var(--drop-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 640px;
  container-type: inline-size;
  color: var(--drop-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-drop[data-theme='dark'] {
  --drop-bg: var(--cg-card, #232328);
  --drop-fg: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --drop-muted: var(--cg-muted, #a3a3ab);
  --drop-border: var(--cg-border, #2f2f35);
  --drop-strong: var(--drop-accent);
  --drop-danger: #ff8f8f;
  --drop-track: color-mix(in oklab, var(--drop-fg) 12%, var(--drop-bg));
}
.cg-drop[data-theme='light'] {
  --drop-bg: var(--cg-card, #ffffff);
  --drop-fg: var(--cg-card-fg, var(--cg-fg, #101011));
  --drop-muted: var(--cg-muted, #57575c);
  --drop-border: var(--cg-border, #d2d2d1);
  --drop-strong: color-mix(in oklab, var(--drop-accent) 66%, #000);
  --drop-danger: #c42b2b;
  --drop-track: color-mix(in oklab, var(--drop-fg) 10%, var(--drop-bg));
}

/* Drop area */
.cg-drop__zone {
  position: relative;
  border-radius: var(--drop-radius);
}
.cg-drop__zone::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;

  opacity: 0.5;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.cg-drop[data-decoration='none'] .cg-drop__zone::before {
  display: none;
}
.cg-drop__zone[data-dragging]::before {
  opacity: 1;
}
.cg-drop__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
  opacity: 0;
}
.cg-drop__button {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  min-height: var(--drop-height);
  padding: 28px 20px;
  border: 1.5px dashed color-mix(in oklab, var(--drop-strong) 55%, var(--drop-border));
  border-radius: var(--drop-radius);
  background: color-mix(in oklab, var(--drop-bg) 92%, transparent);
  color: var(--drop-fg);
  font: inherit;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-drop__button:hover {
  border-color: var(--drop-strong);
}
.cg-drop__button:focus-visible {
  outline: 2px solid var(--drop-focus);
  outline-offset: 3px;
}
.cg-drop__button:disabled {
  cursor: not-allowed;
  border-style: solid;
  border-color: var(--drop-border);
  color: var(--drop-muted);
}
.cg-drop__zone[data-dragging] .cg-drop__button {
  border-style: solid;
  border-color: var(--drop-strong);
  background: color-mix(in oklab, var(--drop-accent) 10%, var(--drop-bg));
}
.cg-drop__badge {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 4px;
  border-radius: 16px;
  background: var(--drop-accent);
  color: var(--cg-on-accent, oklch(from var(--drop-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: none;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-drop[data-decoration='none'] .cg-drop__badge {
  box-shadow: none;
}
.cg-drop__button:disabled .cg-drop__badge {
  background: var(--drop-track);
  color: var(--drop-muted);
}
.cg-drop__zone[data-dragging] .cg-drop__badge {
  transform: translateY(-6px) scale(1.06);
}
.cg-drop__title {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-drop__hint {
  max-width: 44ch;
  color: var(--drop-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-drop__demo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--drop-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-drop__dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--drop-strong);
}

/* File list */
.cg-drop__list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-drop__row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 72px;
  box-sizing: border-box;
  padding: 10px 8px 10px 10px;
  border: 1px solid var(--drop-border);
  border-radius: 16px;
  background: var(--drop-bg);
}
.cg-drop__row[data-status='invalid'],
.cg-drop__row[data-status='error'] {
  border-color: color-mix(in oklab, var(--drop-danger) 55%, var(--drop-border));
}
.cg-drop__thumb {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: var(--drop-track);
  overflow: hidden;
}
.cg-drop__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cg-drop__ext {
  color: var(--drop-muted);
  font: 600 13px/1 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.04em;
}
.cg-drop__check {
  position: absolute;
  right: 3px;
  bottom: 3px;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--drop-accent);
  color: var(--cg-on-accent, oklch(from var(--drop-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
.cg-drop__info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.cg-drop__name {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  font-size: 15px;
  font-weight: 550;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-drop__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  color: var(--drop-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-drop__size {
  font-variant-numeric: tabular-nums;
}
.cg-drop__status {
  min-width: 0;
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}
.cg-drop__row[data-status='done'] .cg-drop__status {
  color: var(--drop-strong);
  font-weight: 600;
}
.cg-drop__row[data-status='invalid'] .cg-drop__status,
.cg-drop__row[data-status='error'] .cg-drop__status {
  color: var(--drop-danger);
}
.cg-drop__bar {
  position: relative;
  display: block;
  height: 6px;
  margin-top: 2px;
  border-radius: 6px;
  background: var(--drop-track);
  overflow: hidden;
}
.cg-drop__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--drop-strong);
  transform: scaleX(calc(var(--drop-p, 0) / 100));
  transform-origin: left;
  transition: transform 0.3s ease;
}
.cg-drop__row[data-status='error'] .cg-drop__fill {
  background: var(--drop-danger);
}
.cg-drop__row[data-status='canceled'] .cg-drop__fill {
  background: var(--drop-muted);
}
.cg-drop__actions {
  display: flex;
  flex: none;
  gap: 2px;
}
.cg-drop__act {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--drop-muted);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}
.cg-drop__act:hover {
  color: var(--drop-fg);
  background: var(--drop-track);
}
.cg-drop__act:focus-visible {
  outline: 2px solid var(--drop-focus);
  outline-offset: 1px;
}
.cg-drop__sr {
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

@container (max-width: 380px) {
  .cg-drop__button {
    min-height: 170px;
    padding: 22px 14px;
  }
  .cg-drop__thumb {
    width: 40px;
    height: 40px;
  }
  .cg-drop__row {
    gap: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-drop__zone::before,
  .cg-drop__button,
  .cg-drop__badge,
  .cg-drop__fill,
  .cg-drop__act {
    transition: none;
  }
  .cg-drop__zone[data-dragging] .cg-drop__badge {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-drop__zone::before {
    display: none;
  }
  .cg-drop__button,
  .cg-drop__row {
    border-color: CanvasText;
  }
  .cg-drop__zone[data-dragging] .cg-drop__button {
    border-color: Highlight;
    border-width: 3px;
  }
  .cg-drop__badge,
  .cg-drop__check,
  .cg-drop__dot {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-drop__bar {
    border: 1px solid CanvasText;
  }
  .cg-drop__fill {
    forced-color-adjust: none;
    background: Highlight;
  }
  .cg-drop__act {
    border: 1px solid ButtonText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='upload-dropzone'] {
  --m-a: var(--drop-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='upload-dropzone'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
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
[data-mech='upload-dropzone'] [data-dragging] [data-m~='well'] {
  box-shadow: inset 0 10px 22px rgb(0 0 0 / 0.5);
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