var e=`.cg-hpl {
  --hpl-accent: var(--cg-accent, var(--hpl-accent-prop, #ff5a1f));
  --hpl-ink: var(--cg-on-accent, oklch(from var(--hpl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --hpl-focus: var(--cg-focus, var(--hpl-ui));
  --hpl-glow: 0 0 60px -8px color-mix(in oklab, var(--hpl-accent) 45%, transparent);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--cg-section-y, clamp(20px, 4vw, 48px)) var(--cg-section-x, max(clamp(20px, 5vw, 56px), calc((100% - 1128px) / 2)));
  border-radius: 16px;
  background: var(--hpl-bg);
  color: var(--hpl-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  isolation: isolate;
}
/* Lift the list above later sections while its preview is out. */
.cg-hpl[data-previewing] {
  z-index: 10;
}
.cg-hpl[data-theme='dark'] {
  --hpl-bg: var(--cg-bg, #0b0b0c);
  --hpl-fg: var(--cg-fg, #f4f4f5);
  --hpl-muted: var(--cg-muted, #a3a3ab);
  --hpl-line: var(--cg-border, #2f2f35);
  --hpl-ui: var(--hpl-accent);
  --hpl-drop: 0 30px 60px -20px rgba(0, 0, 0, 0.55);
  --hpl-edge: rgba(255, 255, 255, 0.1);
}
.cg-hpl[data-theme='light'] {
  --hpl-bg: var(--cg-bg, #f0f0ef);
  --hpl-fg: var(--cg-fg, #101011);
  --hpl-muted: var(--cg-muted, #57575c);
  --hpl-line: var(--cg-border, #d2d2d1);
  --hpl-ui: color-mix(in oklab, var(--hpl-accent) 30%, #1a2200);
  --hpl-drop: 0 30px 60px -22px rgba(30, 36, 10, 0.4);
  --hpl-edge: rgba(21, 26, 11, 0.12);
}
/* Decoration: a faint accent wash in the top corner and the glow under the preview. */
.cg-hpl::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: radial-gradient(70% 55% at 100% 0%, color-mix(in oklab, var(--hpl-accent) 11%, transparent), transparent 70%);
  pointer-events: none;
}
.cg-hpl[data-decoration='none']::before {
  display: none;
}
.cg-hpl[data-decoration='none'] {
  --hpl-glow: 0 0 #0000;
}

.cg-hpl__head {
  display: grid;
  gap: 10px;
  margin-bottom: clamp(20px, 3vw, 36px);
}
.cg-hpl__eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--hpl-muted);
  font: 500 13px/1.3 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
}
.cg-hpl__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--hpl-ui);
}
.cg-hpl__heading {
  margin: 0;
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(1.25rem, 2.4vw, 1.6rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.cg-hpl__list {
  container-type: inline-size;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--hpl-line);
}
.cg-hpl__item {
  margin: 0;
  border-bottom: 1px solid var(--hpl-line);
}
.cg-hpl__row {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  grid-template-areas: 'num title meta end';
  align-items: center;
  gap: 6px clamp(12px, 2.4cqi, 28px);
  width: 100%;
  min-height: 44px;
  margin: 0;
  padding: clamp(14px, 2.4cqi, 26px) clamp(8px, 1.6cqi, 18px);
  overflow: hidden;
  border: 0;
  border-radius: 0;
  background: none;
  color: var(--hpl-fg);
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s ease;
}
/* The accent wipe that rises behind a hovered or focused row. */
.cg-hpl__row::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--hpl-accent);
  transform: scaleY(0);
  transform-origin: 50% 100%;
  transition: transform 0.42s cubic-bezier(0.7, 0, 0.2, 1);
}
.cg-hpl__num {
  grid-area: num;
  align-self: start;
  padding-top: 0.6em;
  color: var(--hpl-muted);
  font: 500 13px/1 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-variant-numeric: tabular-nums;
  transition: color 0.3s ease;
}
.cg-hpl__title {
  grid-area: title;
  justify-self: start;
  min-width: 0;
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(1.6rem, 6.6cqi, 4.5rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.035em;
  overflow-wrap: anywhere;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-hpl__meta {
  grid-area: meta;
  min-width: 0;
  max-width: 22ch;
  color: var(--hpl-muted);
  font: 500 13px/1.4 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  text-align: right;
  overflow-wrap: anywhere;
  transition: color 0.3s ease;
}
.cg-hpl__arrow {
  grid-area: end;
  width: 26px;
  height: 26px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-45deg);
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-hpl__thumb {
  grid-area: end;
  display: none;
  width: 84px;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 10px;
  background: color-mix(in oklab, var(--hpl-accent) 22%, var(--hpl-bg));
}
.cg-hpl__thumbimg,
.cg-hpl__pimg {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cg-hpl__mono {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: var(--hpl-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: 1.6rem;
  font-weight: 700;
}

@media (hover: hover) {
  .cg-hpl__row:hover {
    color: var(--hpl-ink);
  }
  .cg-hpl__row:hover::before {
    transform: scaleY(1);
  }
  .cg-hpl__row:hover .cg-hpl__num,
  .cg-hpl__row:hover .cg-hpl__meta {
    color: var(--hpl-ink);
  }
  .cg-hpl__row:hover .cg-hpl__title {
    transform: translateX(14px);
  }
  .cg-hpl__row:hover .cg-hpl__arrow {
    transform: rotate(0deg);
  }
}
.cg-hpl__row:focus-visible {
  outline: 3px solid var(--hpl-focus);
  outline-offset: 3px;
  color: var(--hpl-ink);
}
.cg-hpl__row:focus-visible::before {
  transform: scaleY(1);
}
.cg-hpl__row:focus-visible .cg-hpl__num,
.cg-hpl__row:focus-visible .cg-hpl__meta {
  color: var(--hpl-ink);
}
.cg-hpl__row:focus-visible .cg-hpl__title {
  transform: translateX(14px);
}
.cg-hpl__row:focus-visible .cg-hpl__arrow {
  transform: rotate(0deg);
}

/* Narrow lists: the meta goes under the title. */
@container (max-width: 560px) {
  .cg-hpl__row {
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas: 'num title end' 'num meta end';
  }
  .cg-hpl__meta {
    max-width: none;
    text-align: left;
  }
}

.cg-hpl__empty {
  margin: 0;
  padding: 28px 4px;
  border-top: 1px solid var(--hpl-line);
  border-bottom: 1px solid var(--hpl-line);
  color: var(--hpl-muted);
}

/* The floating preview: decoration only, positioned by JS with a transform. */
.cg-hpl__preview {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 30;
  width: min(var(--hpl-w, 300px), 62vw);
  aspect-ratio: 4 / 3;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translate3d(var(--hpl-x, 0px), var(--hpl-y, 0px), 0) rotate(var(--hpl-tilt, 0deg));
  transition:
    opacity 0.2s ease,
    visibility 0s linear 0.2s;
}
.cg-hpl__preview[data-show] {
  opacity: 1;
  visibility: visible;
  transition: opacity 0.2s ease;
}
.cg-hpl__card {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 16px;
  background: color-mix(in oklab, var(--hpl-accent) 24%, var(--hpl-bg));
  box-shadow: var(--hpl-drop), 0 0 0 1px var(--hpl-edge), var(--hpl-glow);
  transform: scale(0.92);
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-hpl__preview[data-show] .cg-hpl__card {
  transform: none;
}
.cg-hpl__pimg,
.cg-hpl__pmono {
  transition: opacity 0.25s ease;
}
@starting-style {
  .cg-hpl__pimg,
  .cg-hpl__pmono {
    opacity: 0;
  }
}
.cg-hpl__pmono {
  font-size: 5rem;
}
.cg-hpl__chip {
  position: absolute;
  left: 10px;
  bottom: 10px;
  max-width: calc(100% - 20px);
  padding: 5px 9px;
  border-radius: 10px;
  overflow: hidden;
  background: var(--hpl-accent);
  color: var(--cg-on-accent, oklch(from var(--hpl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: 600 13px/1.2 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Touch screens: no floating preview, the image sits in the row instead. */
@media (hover: none), (pointer: coarse) {
  .cg-hpl__preview {
    display: none;
  }
  .cg-hpl__thumb {
    display: block;
  }
  .cg-hpl__arrow {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-hpl__row,
  .cg-hpl__row::before,
  .cg-hpl__num,
  .cg-hpl__meta,
  .cg-hpl__title,
  .cg-hpl__arrow,
  .cg-hpl__card,
  .cg-hpl__pimg,
  .cg-hpl__pmono {
    transition: none;
  }
  .cg-hpl__card {
    transform: none;
  }
  .cg-hpl__row:hover .cg-hpl__title,
  .cg-hpl__row:focus-visible .cg-hpl__title {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-hpl::before,
  .cg-hpl__row::before,
  .cg-hpl__eyebrow::before {
    display: none;
  }
  .cg-hpl__row:hover .cg-hpl__title,
  .cg-hpl__row:focus-visible .cg-hpl__title {
    text-decoration: underline;
  }
  .cg-hpl__row:focus-visible {
    outline-color: Highlight;
  }
  .cg-hpl__card {
    border: 2px solid CanvasText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='hover-preview-list'] {
  --m-a: var(--hpl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='hover-preview-list'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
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
[data-mech='hover-preview-list'] [data-m~='row']:is(:hover, :focus-visible) [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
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