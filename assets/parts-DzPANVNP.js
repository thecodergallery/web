var e=`/* Soft: one calm material, raised and hollowed with light from the top left. Things squash when you press them.
   [data-mech] becomes the component's own root when the style is applied (apply.js). See docs/UI_STYLES.md. */

/* @part base */
/* Soft (docs/UI_STYLES.md). Shadows give the shape, a thin line gives the edge, so buttons stay easy to see. */
[data-mech] {
  --s-a: var(--m-a);
  --s-on: var(--cg-on-accent, oklch(from var(--s-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --s-ground: var(--cg-bg, #1c1d21);
  --s-face: var(--cg-card, #282a30);
  --s-ink: var(--cg-fg, #f5f5f7);
  --s-muted: var(--cg-muted, #b9bbc4);
  --s-hollow: color-mix(in srgb, var(--s-ground) 82%, #000);
  --s-hover: color-mix(in srgb, var(--s-face), var(--s-ink) 7%);
  --s-picked: color-mix(in srgb, var(--s-face), var(--s-a) 17%);
  --s-rim: color-mix(in srgb, var(--s-ink) 15%, transparent);
  /* The edge of something you type in or switch. */
  --s-edge: color-mix(in srgb, var(--s-ink) 46%, transparent);
  --s-light: rgb(255 255 255 / 0.055);
  --s-dark: rgb(0 0 0 / 0.42);
  --s-raise: -5px -5px 14px var(--s-light), 8px 10px 24px var(--s-dark);
  --s-lift: -2px -2px 6px var(--s-light), 3px 4px 10px var(--s-dark);
  --s-sink: inset 3px 3px 8px var(--s-dark), inset -2px -2px 6px var(--s-light);
  /* For a dialog over a dimmed page: no light edge, which would glow there. */
  --s-float: 0 28px 64px -18px rgb(0 0 0 / 0.5);
  --s-spring: cubic-bezier(0.34, 1.7, 0.5, 1);
  --m-ground: var(--s-ground);
  --m-face: var(--s-face);
  --m-ink: var(--s-ink);
  --m-rim: var(--s-rim);
  --m-well: var(--s-hollow);
  --m-edge: transparent;
}
[data-mech][data-theme='light'] {
  --s-ground: var(--cg-bg, #ebebef);
  --s-face: var(--cg-card, #f8f8fa);
  --s-ink: var(--cg-fg, #1b1c22);
  --s-muted: var(--cg-muted, #54565f);
  --s-hollow: color-mix(in srgb, var(--s-ground) 97%, #1b1c22);
  --s-hover: #fff;
  --s-picked: color-mix(in srgb, var(--s-face), var(--s-a) 12%);
  --s-light: rgb(255 255 255 / 0.95);
  --s-dark: rgb(38 40 60 / 0.16);
}

/* @part pane slab hatch drop */
/* Pane: a cushion that rises out of the page. */
[data-mech][data-m~='pane'],
[data-mech] [data-m~='pane'],
[data-mech] [data-m~='slab'] {
  border: 1px solid var(--s-rim);
  border-radius: 28px;
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: var(--s-raise);
}

/* @part pane */
/* A cushion doesn't lie on a cushion: a card inside a pane is a shallow hollow. */
[data-mech] [data-m~='pane'] [data-m~='slab'],
[data-mech][data-m~='pane'] [data-m~='slab'] {
  border-radius: 20px;
  background: color-mix(in srgb, var(--s-face), var(--s-ground) 55%);
  box-shadow: none;
}

/* @part tile */
[data-mech] [data-m~='tile'] {
  border: 1px solid var(--s-rim);
  border-radius: 24px;
  background: var(--s-face);
  box-shadow: var(--s-lift);
}

/* @part tag */
/* Tag: a small round label. */
[data-mech] [data-m~='tag'] {
  border: 1px solid var(--s-rim);
  border-radius: 999px;
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: none;
}

/* @part pill */
[data-mech] [data-m~='pill'] {
  color: var(--s-ink);
}

/* @part key */
/* Key: a small cushion. It squashes while you press it and stays hollow, in a wash of the accent, when it is on. */
[data-mech] [data-m~='key'],
[data-mech][data-m~='key'] {
  translate: none;
  border: 1px solid color-mix(in srgb, var(--s-ink) 24%, transparent);
  border-radius: 18px;
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: var(--s-lift);
  transition: background-color 0.2s, border-color 0.2s, box-shadow 0.2s, scale 0.35s var(--s-spring), width 0.18s, height 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover,
  [data-mech][data-m~='key']:hover {
    background: var(--s-hover);
    color: var(--s-ink);
  }
}
[data-mech] [data-m~='key']:active,
[data-mech][data-m~='key']:active {
  box-shadow: var(--s-sink);
  scale: 1.02 0.92;
}
[data-mech] [data-m~='key']:is([aria-pressed='true'], [aria-selected='true'], [aria-checked='true'], [aria-current]:not([aria-current='false']), [data-on]:not([data-on='false']), :has(> input:checked)) {
  border-color: var(--s-a);
  background: var(--s-picked);
  color: var(--s-ink);
  box-shadow: inset 0 0 0 1px var(--s-a);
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
  border: 1px solid var(--s-a);
  border-radius: 18px;
  background: var(--s-a) !important;
  color: var(--s-on) !important;
  box-shadow: inset 0 1px 1px rgb(255 255 255 / 0.35), 0 10px 22px -10px var(--s-a) !important;
  translate: none;
  transition: scale 0.35s var(--s-spring), filter 0.2s;
}
[data-mech] :is([data-m~='main'], [data-main]):hover,
[data-mech][data-m~='main']:hover {
  background: var(--s-a) !important;
  filter: brightness(1.06);
}
[data-mech] :is([data-m~='main'], [data-main]):active,
[data-mech][data-m~='main']:active {
  scale: 1.02 0.92;
}

/* @part well */
/* Well: a hollow pressed into the surface. */
[data-mech] [data-m~='well'] {
  border: 1px solid var(--s-rim);
  border-radius: 20px;
  background: var(--s-hollow);
  color: var(--s-ink);
  box-shadow: var(--s-sink);
}

/* @part field */
/* Field: a hollow you type in, with an edge you can't miss. */
[data-mech] [data-m~='field'],
[data-mech] :is(input, textarea, select)[data-m~='well'] {
  border: 1px solid var(--s-edge);
  border-radius: 18px;
  background: var(--s-hollow);
  color: var(--s-ink);
  box-shadow: var(--s-sink);
}
[data-mech] :is([data-m~='well'], [data-m~='field'])::placeholder {
  color: var(--s-muted);
  opacity: 1;
}

/* @part cap */
/* Cap: a small round tag. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--s-rim);
  border-radius: 10px;
  background: color-mix(in srgb, var(--s-face), var(--s-ground) 55%);
  color: inherit;
  box-shadow: none;
}

/* @part lamp */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: none;
}

/* @part gauge */
/* Gauge: one smooth, round bar. */
[data-mech] [data-m~='gauge'] {
  min-height: 6px;
  border-radius: 6px;
  -webkit-mask: none;
  mask: none;
}

/* @part pins */
/* Pins: a row of round beads that fill in, then a dot at the end when there are enough. */
[data-mech] [data-m~='pins'] {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr)) 16px;
  align-items: center;
  gap: 6px;
  height: auto;
  margin-top: 14px;
  padding: 0;
  border: 0;
  background: none;
}
[data-mech] [data-m~='pins'] > ::after {
  display: none;
}
[data-mech] [data-m~='pins'] > * {
  height: 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--s-ink) 20%, transparent);
  transition: background-color 0.2s, scale 0.35s var(--s-spring);
}
[data-mech] [data-m~='pins'] > b {
  height: 16px;
}
[data-mech] [data-m~='pins'] > [data-up],
[data-mech] [data-m~='pins'][data-open] > b {
  background: var(--s-a);
}
[data-mech] [data-m~='pins'][data-open] > b {
  scale: 1.15;
}

/* @part lever knob */
/* Lever: a round switch in a hollow track. */
[data-mech] [data-m~='lever'] {
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--s-edge), var(--s-sink);
}
[data-mech] [data-m~='knob'] {
  border-radius: 999px;
  box-shadow: 0 2px 6px var(--s-dark);
  transition: transform 0.35s var(--s-spring), translate 0.35s var(--s-spring), left 0.35s var(--s-spring), background-color 0.2s;
}

/* @part socket */
/* Socket: a tick box. A round bead sits in it when it is on. */
[data-mech] [data-m~='socket'] {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  flex: none;
  width: 24px;
  height: 24px;
  margin: 0;
  border: 1px solid var(--s-edge);
  border-radius: 9px;
  background: var(--s-hollow);
  box-shadow: inset 1px 2px 4px var(--s-dark);
  cursor: pointer;
}
[data-mech] [data-m~='socket'][type='radio'] {
  border-radius: 50%;
}
[data-mech] [data-m~='socket']::before {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 5px;
  background: var(--s-a);
  transform: scale(0);
  transition: transform 0.35s var(--s-spring);
}
[data-mech] [data-m~='socket'][type='radio']::before {
  border-radius: 50%;
}
[data-mech] [data-m~='socket']:checked::before {
  transform: none;
}

/* @part seam */
/* No seam: pictures and numbers are whole. */
[data-mech] [data-m~='seam']::after {
  display: none;
}

/* @part grip knurl */
/* Grip: smooth, without ridges. */
[data-mech] [data-m~='grip'] {
  background-image: none;
}

/* @part rail */
[data-mech] [data-m~='rail'] {
  border-radius: 999px;
  background: var(--s-rim);
}

/* @part belt */
/* Belt: a hollow strip that things ride along. */
[data-mech] [data-m~='belt'] {
  padding-block: 14px;
  border: 1px solid var(--s-rim);
  border-inline: 0;
  background: var(--s-hollow);
  box-shadow: inset 0 4px 10px -4px var(--s-dark), inset 0 -4px 10px -6px var(--s-dark);
}

/* @part gone */
[data-mech] [data-m~='gone'] {
  display: none;
}

/* @part fader */
/* Fader: a round knob on a track. */
[data-mech] [data-m~='fader'] {
  position: relative;
  z-index: 1;
}
[data-mech] [data-m~='fader']:focus-visible {
  outline: none;
}
[data-mech] [data-m~='fader']:focus-visible::-webkit-slider-thumb {
  outline: 2px solid var(--s-ink);
  outline-offset: 3px;
}
[data-mech] [data-m~='fader']:focus-visible::-moz-range-thumb {
  outline: 2px solid var(--s-ink);
  outline-offset: 3px;
}
[data-mech] [data-m~='fader']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 30px;
  height: 30px;
  border: 8px solid #fff;
  border-radius: 50%;
  background: var(--s-a);
  box-shadow: 0 0 0 1px var(--s-edge), 0 4px 10px var(--s-dark);
  cursor: grab;
}
[data-mech] [data-m~='fader']::-moz-range-thumb {
  box-sizing: border-box;
  width: 30px;
  height: 30px;
  border: 8px solid #fff;
  border-radius: 50%;
  background: var(--s-a);
  box-shadow: 0 0 0 1px var(--s-edge), 0 4px 10px var(--s-dark);
  cursor: grab;
}

/* @part drum */
/* The numbers stand in the open, without dark windows. */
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
/* Things arrive with a small bounce. */
[data-mech] :is([data-m~='hatch'], [data-m~='drop'], [data-m~='flap']),
[data-mech]:is([data-m~='drop'])[open] {
  transform-origin: center;
  animation: s-pop 0.42s var(--s-spring) backwards;
}
@keyframes s-pop {
  from {
    opacity: 0;
    scale: 0.96;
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