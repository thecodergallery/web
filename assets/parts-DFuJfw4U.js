var e=`/* Glass: see-through layers over a picture, with light on the top edge. Things glide instead of click.
   [data-mech] becomes the component's own root when the style is applied (apply.js). See docs/UI_STYLES.md. */

/* @part base */
/* Glass (docs/UI_STYLES.md). The picture behind it takes its colours from --cg-accent.
   Only set --cg-glass-backdrop: none when your page has a picture of its own there: on a plain page glass has nothing to show. */
[data-mech] {
  --g-a: var(--m-a);
  --g-ground: var(--cg-bg, #10151f);
  --g-ink: var(--cg-fg, #ffffff);
  --g-muted: var(--cg-muted, #dde3ee);
  --g-solid: var(--cg-card, #18202f);
  --g-pane: color-mix(in srgb, var(--g-solid) 66%, transparent);
  --g-well: color-mix(in srgb, var(--g-ground) 62%, transparent);
  --g-fill: color-mix(in srgb, var(--g-ink) 13%, transparent);
  --g-hover: color-mix(in srgb, var(--g-ink) 22%, transparent);
  --g-rim: color-mix(in srgb, var(--g-ink) 28%, transparent);
  --g-shine: inset 0 1px 0 rgb(255 255 255 / 0.4);
  --g-lift: 0 24px 48px -26px rgb(0 0 0 / 0.75);
  --g-blur: blur(22px) saturate(1.5);
  --m-ground: var(--g-ground);
  --m-face: var(--g-solid);
  --m-ink: var(--g-ink);
  --m-rim: var(--g-rim);
  --m-well: var(--g-well);
  --m-edge: transparent;
  --g-glide: cubic-bezier(0.2, 0.8, 0.2, 1);
  /* With a --cg-accent on the page, the shapes are quiet tones of it, dark enough to read on. Without one they are orange, blue and sky. */
  --g-tone-a: oklch(from var(--cg-accent) min(l, 0.32) min(c, 0.13) h);
  --g-tone-b: oklch(from var(--cg-accent) min(l, 0.29) min(c, 0.1) calc(h - 14));
  --g-tone-c: oklch(from var(--cg-accent) min(l, 0.33) min(c, 0.09) calc(h + 14));
  --g-shape-a: var(--g-tone-a, var(--g-a));
  --g-shape-b: var(--g-tone-b, #2f54ff);
  --g-shape-c: var(--g-tone-c, #8fd3ff);
  /* The round shape's size, and where the stripes start, and how wide the first one is. */
  --g-disc: min(300px, 34cqi);
  --g-from: 56%;
  --g-band: 22%;
  --g-backdrop: var(
    --cg-glass-backdrop,
    radial-gradient(circle at 0 100%, var(--g-shape-a) 0 var(--g-disc), transparent calc(var(--g-disc) + 1px)),
    linear-gradient(
      114deg,
      transparent var(--g-from),
      var(--g-shape-b) calc(var(--g-from) + 1px) calc(var(--g-from) + var(--g-band)),
      var(--g-shape-c) calc(var(--g-from) + var(--g-band) + 1px) calc(var(--g-from) + var(--g-band) + 8%),
      transparent calc(var(--g-from) + var(--g-band) + 8% + 1px)
    )
  );
}
[data-mech][data-theme='light'] {
  --g-tone-a: oklch(from var(--cg-accent) max(l, 0.9) min(c, 0.09) h);
  --g-tone-b: oklch(from var(--cg-accent) max(l, 0.92) min(c, 0.075) calc(h - 14));
  --g-tone-c: oklch(from var(--cg-accent) max(l, 0.9) min(c, 0.075) calc(h + 14));
  --g-ground: var(--cg-bg, #e3e9f4);
  --g-ink: var(--cg-fg, #0e1524);
  --g-muted: var(--cg-muted, #3b4760);
  --g-solid: var(--cg-card, #ffffff);
  --g-pane: color-mix(in srgb, var(--g-solid) 72%, transparent);
  --g-well: color-mix(in srgb, var(--g-ground) 62%, transparent);
  --g-fill: color-mix(in srgb, var(--g-solid) 60%, transparent);
  --g-hover: color-mix(in srgb, var(--g-solid) 90%, transparent);
  --g-rim: color-mix(in srgb, var(--g-ink) 20%, transparent);
  --g-shine: inset 0 1px 0 rgb(255 255 255 / 0.9);
  --g-lift: 0 24px 48px -28px rgb(20 35 70 / 0.55);
}
@media (prefers-reduced-transparency: reduce) {
  [data-mech][data-mech] {
    --g-pane: var(--g-solid);
    --g-blur: none;
  }
}

/* @part pane slab hatch drop */
/* Pane: a sheet of glass. */
[data-mech][data-m~='pane'],
[data-mech] [data-m~='pane'],
[data-mech] [data-m~='slab'] {
  border: 1px solid var(--g-rim);
  border-radius: 24px;
  background: var(--g-pane);
  box-shadow: var(--g-shine), var(--g-lift);
  -webkit-backdrop-filter: var(--g-blur);
  backdrop-filter: var(--g-blur);
}

/* @part pane */
/* Glass is never laid on glass: a card inside a pane is a flat tile. */
[data-mech] [data-m~='pane'] [data-m~='slab'],
[data-mech][data-m~='pane'] [data-m~='slab'] {
  border-radius: 14px;
  background: var(--g-well);
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

/* @part tile */
/* Tile: a card that moves, or one of many. Tinted, but without the blur, which is slow in numbers. */
[data-mech] [data-m~='tile'] {
  border: 1px solid var(--g-rim);
  border-radius: 20px;
  background: color-mix(in srgb, var(--g-solid) 88%, transparent);
  box-shadow: var(--g-shine);
}

/* @part tag */
/* Tag: a small label. */
[data-mech] [data-m~='tag'] {
  border: 1px solid var(--g-rim);
  background: var(--g-fill);
  color: var(--g-ink);
  box-shadow: none;
}

/* @part pill */
/* Pill: a loose line of text that lies straight on the picture. */
[data-mech] [data-m~='pill'] {
  width: fit-content;
  padding: 7px 14px;
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: color-mix(in srgb, var(--g-solid) 78%, transparent);
  color: var(--g-ink);
  -webkit-backdrop-filter: var(--g-blur);
  backdrop-filter: var(--g-blur);
}

/* @part key */
/* Key: a clear button that brightens. Inside a pane it is lighter; straight on the picture it is a pane of its own. */
[data-mech]:is([data-m~='pane'], [data-m~='slab']),
[data-mech] :is([data-m~='pane'], [data-m~='slab'], [data-m~='tile']) {
  --g-key: var(--g-fill);
  --g-key-hover: var(--g-hover);
  --g-key-blur: none;
}
[data-mech] [data-m~='key'],
[data-mech][data-m~='key'] {
  translate: none;
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: var(--g-key, var(--g-pane));
  color: var(--g-ink);
  box-shadow: var(--g-shine);
  -webkit-backdrop-filter: var(--g-key-blur, var(--g-blur));
  backdrop-filter: var(--g-key-blur, var(--g-blur));
  transition: background-color 0.3s var(--g-glide), color 0.3s var(--g-glide), scale 0.3s var(--g-glide), width 0.18s, height 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover,
  [data-mech][data-m~='key']:hover {
    background: var(--g-key-hover, color-mix(in srgb, var(--g-ink) 16%, var(--g-pane)));
    color: var(--g-ink);
  }
}
[data-mech] [data-m~='key']:active,
[data-mech][data-m~='key']:active {
  scale: 0.97;
}
[data-mech] [data-m~='key']:is([aria-pressed='true'], [aria-selected='true'], [aria-checked='true'], [aria-current]:not([aria-current='false']), [data-on]:not([data-on='false']), :has(> input:checked)) {
  border-color: transparent;
  background: color-mix(in srgb, var(--g-ink) 92%, transparent);
  color: var(--g-solid);
}
[data-mech] [data-m~='key']:is([aria-pressed='true'], [aria-selected='true'], [aria-checked='true'], [data-on]:not([data-on='false'])) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  opacity: 0.55;
  box-shadow: none;
}

/* @part main */
/* Main: the one button in the accent colour. */
[data-mech] :is([data-m~='main'], [data-main]),
[data-mech][data-m~='main'] {
  border: 1px solid color-mix(in srgb, #fff 45%, transparent);
  border-radius: 14px;
  background: var(--g-a) !important;
  color: var(--cg-on-accent, oklch(from var(--g-a) clamp(0, (0.64 - l) * 1000, 1) 0 0)) !important;
  box-shadow: var(--g-shine), 0 14px 26px -16px var(--g-a) !important;
  translate: none;
  transition: scale 0.3s var(--g-glide), filter 0.3s var(--g-glide);
}
[data-mech] :is([data-m~='main'], [data-main]):hover,
[data-mech][data-m~='main']:hover {
  background: var(--g-a) !important;
  filter: brightness(1.08);
}
[data-mech] :is([data-m~='main'], [data-main]):active,
[data-mech][data-m~='main']:active {
  scale: 0.97;
}

/* @part well field */
/* Well: a darker window in the glass. */
[data-mech] [data-m~='well'],
[data-mech] [data-m~='field'] {
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: var(--g-well);
  color: var(--g-ink);
  box-shadow: inset 0 1px 3px rgb(0 0 0 / 0.25);
}
[data-mech] :is([data-m~='well'], [data-m~='field'])::placeholder {
  color: var(--g-muted);
  opacity: 1;
}

/* @part cap */
/* Cap: a small clear tag. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--g-rim);
  border-radius: 8px;
  background: var(--g-fill);
  color: inherit;
  box-shadow: none;
}

/* @part lamp */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
}

/* @part gauge */
/* Gauge: one smooth bar. */
[data-mech] [data-m~='gauge'] {
  min-height: 4px;
  border-radius: 4px;
  -webkit-mask: none;
  mask: none;
}

/* @part gone */
[data-mech] [data-m~='gone'] {
  display: none;
}

/* @part fader */
/* Fader: a clear lozenge on a thin track. */
[data-mech] [data-m~='fader'] {
  /* Over the marks on its track. */
  position: relative;
  z-index: 1;
}
[data-mech] [data-m~='fader']:focus-visible {
  outline: none;
}
[data-mech] [data-m~='fader']:focus-visible::-webkit-slider-thumb {
  outline: 2px solid var(--g-ink);
  outline-offset: 3px;
}
[data-mech] [data-m~='fader']:focus-visible::-moz-range-thumb {
  outline: 2px solid var(--g-ink);
  outline-offset: 3px;
}
[data-mech] [data-m~='fader']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 38px;
  height: 26px;
  border: 1px solid #fff;
  border-radius: 13px;
  background: #fff;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.4);
  cursor: grab;
}
[data-mech] [data-m~='fader']::-moz-range-thumb {
  width: 36px;
  height: 24px;
  border: 1px solid #fff;
  border-radius: 13px;
  background: #fff;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.4);
  cursor: grab;
}

/* @part scene */
/* Scene: the part of a tall section that stays on screen. It carries the picture, so that doesn't slide past. */
[data-mech] [data-m~='scene'] {
  background: var(--g-backdrop), var(--g-ground);
}

/* @part belt */
/* Belt: a strip of glass that things ride on. */
[data-mech] [data-m~='belt'] {
  padding-block: 14px;
  border: 1px solid var(--g-rim);
  border-inline: 0;
  background: var(--g-pane);
  -webkit-backdrop-filter: var(--g-blur);
  backdrop-filter: var(--g-blur);
}

/* @part drum */
/* The numbers sit in the glass, without dark windows. */
[data-mech] [data-drum] {
  gap: 0;
}
[data-mech] [data-drum-col] {
  width: 0.66em;
  background: none;
  color: inherit;
  box-shadow: none;
}

/* @part hatch drop flap */
/* Things arrive by fading up into place. */
[data-mech] :is([data-m~='hatch'], [data-m~='drop'], [data-m~='flap']),
[data-mech]:is([data-m~='drop'])[open] {
  animation: g-rise 0.4s var(--g-glide) backwards;
}
@keyframes g-rise {
  from {
    opacity: 0;
    translate: 0 10px;
  }
}

/* @part base */
@media (prefers-reduced-motion: reduce) {
  [data-mech],
  [data-mech] [data-m] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};