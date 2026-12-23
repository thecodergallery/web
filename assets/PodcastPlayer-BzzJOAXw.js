var e=`/* Podcast Player: flat black and white, one accent for the played waveform and the current marks. */
.cg-pp {
  --pp-accent: var(--cg-accent, var(--pp-accent-prop, #ff5a1f));
  --pp-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --pp-display: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  --pp-mono: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: grid;
  align-content: center;
  box-sizing: border-box;
  width: 100%;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  background: var(--pp-bg);
  color: var(--pp-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-pp[data-theme='dark'] {
  --pp-bg: var(--cg-bg, #0b0b0c);
  --pp-fg: var(--cg-fg, #f4f4f5);
  --pp-muted: var(--cg-muted, #a3a3ab);
  --pp-border: var(--cg-border, #2f2f35);
  --pp-control: #5e5e5e;
  --pp-bar: #4a4a4a;
  --pp-tint: rgb(255 255 255 / 0.04);
  --pp-art: #171717;
}
.cg-pp[data-theme='light'] {
  --pp-bg: var(--cg-bg, #f0f0ef);
  --pp-fg: var(--cg-fg, #101011);
  --pp-muted: var(--cg-muted, #57575c);
  --pp-border: var(--cg-border, #d2d2d1);
  --pp-control: #8f8f8f;
  --pp-bar: #c4c4c4;
  --pp-tint: rgb(0 0 0 / 0.035);
  --pp-art: #f5f5f5;
}
.cg-pp {
  --pp-focus: var(--cg-focus, var(--pp-fg));
}
.cg-pp *,
.cg-pp *::before,
.cg-pp *::after {
  box-sizing: border-box;
}

.cg-pp__inner {
  width: 100%;
  max-width: none;
  margin: 0 auto;
  container-type: inline-size;
}

/* Episode heading */
.cg-pp__head {
  display: grid;
  gap: 24px 40px;
  margin-bottom: clamp(28px, 4cqi, 40px);
}
@container (min-width: 640px) {
  .cg-pp__head {
    grid-template-columns: clamp(140px, 20cqi, 200px) minmax(0, 1fr);
    align-items: end;
  }
}
.cg-pp__cover {
  position: relative;
  width: min(100%, 200px);
  aspect-ratio: 1;
  overflow: clip;
  border: 1px solid var(--pp-border);
  border-radius: 10px;
  background: var(--pp-art);
  container-type: inline-size;
}
@container (min-width: 640px) {
  .cg-pp__cover {
    width: 100%;
  }
}
.cg-pp__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cg-pp__art {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10cqi;
  color: var(--pp-fg);
}
.cg-pp__art::before {
  content: '';
  position: absolute;
  top: 10cqi;
  right: 10cqi;
  width: 7cqi;
  height: 7cqi;
  background: var(--pp-accent);
}
.cg-pp__art-show {
  position: relative;
  padding-right: 12cqi;
  color: var(--pp-muted);
  font-size: 7.5cqi;
  font-weight: 500;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.cg-pp__art-ep {
  position: relative;
  align-self: flex-end;
  max-width: 100%;
  font-family: var(--pp-display);
  font-size: 15cqi;
  font-weight: 600;
  line-height: 0.95;
  letter-spacing: -0.04em;
  text-align: right;
  overflow-wrap: anywhere;
}

.cg-pp__intro {
  min-width: 0;
}
.cg-pp__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin: 0 0 14px;
}
.cg-pp__eyebrow {
  padding: 2px 8px;
  border: 1px solid var(--pp-border);
  border-radius: 6px;
  color: var(--pp-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-pp__show {
  color: var(--pp-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-pp__title {
  margin: 0;
  max-width: 22ch;
  font-family: var(--pp-display);
  font-size: var(--cg-title-size, clamp(2.2rem, 5.4cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-pp__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 0;
  margin: 14px 0 0;
  color: var(--pp-muted);
  font-size: 14px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.cg-pp__meta > span + span::before {
  content: '·';
  margin: 0 8px;
}
.cg-pp__people {
  margin: 12px 0 0;
  font-size: 15px;
  font-weight: 500;
  overflow-wrap: anywhere;
}
.cg-pp__desc {
  max-width: 62ch;
  margin: 6px 0 0;
  color: var(--pp-muted);
  font-size: 15px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* The deck: a hairline frame, no fill, no shadow */
.cg-pp__deck {
  position: relative;
  display: grid;
  gap: 20px;
  padding: clamp(18px, 3cqi, 28px);
  border: 1px solid var(--pp-border);
  border-radius: 10px;
  color: var(--pp-fg);
}
.cg-pp__top {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}
.cg-pp__play {
  display: grid;
  place-items: center;
  flex: none;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--pp-fg);
  color: var(--pp-bg);
  cursor: pointer;
  transition: opacity 0.15s ease;
}
.cg-pp__play:hover:not(:disabled) {
  opacity: 0.86;
}
.cg-pp__play:focus-visible {
  outline: 2px solid var(--pp-focus);
  outline-offset: 3px;
}
.cg-pp__play:disabled {
  border: 1px solid var(--pp-control);
  background: transparent;
  color: var(--pp-muted);
  cursor: not-allowed;
}
.cg-pp__now {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.cg-pp__onair {
  display: block;
  margin: 0;
  color: var(--pp-muted);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-pp__dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 8px;
  border: 1px solid var(--pp-muted);
  border-radius: 50%;
  vertical-align: 1px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.cg-pp[data-playing] .cg-pp__dot {
  border-color: var(--pp-accent);
  background: var(--pp-accent);
}
.cg-pp__chap-now {
  color: var(--pp-fg);
}
.cg-pp__clock {
  margin: 0;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.cg-pp__cur {
  font-size: clamp(22px, 3.4cqi, 28px);
  font-weight: 600;
  letter-spacing: -0.02em;
}
.cg-pp__of {
  color: var(--pp-muted);
  font-size: 14px;
}

/* Waveform: drawn twice, the played copy clipped by --pp-p */
.cg-pp__wave {
  position: relative;
  height: clamp(80px, 13cqi, 132px);
  margin-top: 18px;
  overflow-x: clip;
  overflow-clip-margin: 12px;
  touch-action: pan-y;
}
.cg-pp__wave:has(.cg-pp__seek:focus-visible) {
  outline: 2px solid var(--pp-focus);
  outline-offset: 8px;
  border-radius: 6px;
}
.cg-pp__layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.cg-pp__layer--base {
  fill: var(--pp-bar);
}
.cg-pp__layer--played {
  fill: var(--pp-accent);
  clip-path: inset(0 calc((1 - var(--pp-p, 0)) * 100%) 0 0);
}
.cg-pp__svg {
  display: block;
  width: 100%;
  height: 100%;
}
.cg-pp__tick {
  position: absolute;
  top: -8px;
  bottom: -8px;
  width: 1px;
  margin-left: -0.5px;
  background: var(--pp-control);
  pointer-events: none;
}
.cg-pp__head-line,
.cg-pp__ghost {
  position: absolute;
  top: -12px;
  bottom: -12px;
  left: 0;
  width: 100%;
  pointer-events: none;
  transform: translateX(calc(var(--pp-p, 0) * 100%));
}
.cg-pp__head-line::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: -1px;
  width: 2px;
  background: var(--pp-fg);
}
.cg-pp__head-line::after {
  content: '';
  position: absolute;
  top: -4px;
  left: -5px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--pp-fg);
  box-shadow: 0 0 0 2px var(--pp-bg);
}
.cg-pp__ghost {
  transform: translateX(calc(var(--pp-h, 0) * 100%));
  opacity: 0;
  transition: opacity 0.15s ease;
}
.cg-pp__wave[data-hover] .cg-pp__ghost {
  opacity: 1;
}
.cg-pp__ghost::before {
  content: '';
  position: absolute;
  top: 12px;
  bottom: 12px;
  left: -0.5px;
  width: 1px;
  background: var(--pp-muted);
}
.cg-pp__ghost-time {
  position: absolute;
  bottom: calc(100% - 4px);
  left: 0;
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--pp-fg);
  color: var(--pp-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  transform: translateX(calc(var(--pp-h, 0) * -100%));
}
.cg-pp__seek {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
  touch-action: pan-y;
}
.cg-pp__seek:disabled {
  cursor: default;
}

/* Buttons */
.cg-pp__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.cg-pp__btn,
.cg-pp__select,
.cg-pp__follow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 44px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--pp-control);
  border-radius: 10px;
  background: transparent;
  color: var(--pp-fg);
  font: inherit;
  font-size: 13.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.cg-pp__btn:hover:not(:disabled),
.cg-pp__follow:hover,
.cg-pp__select:hover:not(:disabled) {
  border-color: var(--pp-fg);
  background: var(--pp-tint);
}
.cg-pp__btn:focus-visible,
.cg-pp__select:focus-visible,
.cg-pp__follow:focus-visible {
  outline: 2px solid var(--pp-focus);
  outline-offset: 2px;
}
.cg-pp__btn:disabled,
.cg-pp__select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.cg-pp__speed {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}
.cg-pp__speed-label {
  color: var(--pp-muted);
  font-size: 13px;
}
.cg-pp__select {
  padding: 0 10px;
  background: var(--pp-bg);
  appearance: auto;
}
.cg-pp__note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--pp-tint);
  color: var(--pp-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-pp__note svg {
  flex: none;
  margin-top: 2px;
  color: var(--pp-muted);
}

/* Chapters and transcript */
.cg-pp__below {
  display: grid;
  gap: 32px 48px;
  margin-top: clamp(28px, 4cqi, 40px);
}
@container (min-width: 760px) {
  .cg-pp__below {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr);
    align-items: start;
  }
}
.cg-pp__chapters,
.cg-pp__transcript {
  min-width: 0;
}
.cg-pp__h3 {
  margin: 0;
  color: var(--pp-fg);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}
.cg-pp__chapters .cg-pp__h3 {
  margin-bottom: 12px;
}
.cg-pp__chap-list {
  max-height: 30rem;
  margin: 0;
  padding: 0 4px 0 0;
  overflow: auto;
  contain: inline-size;
  list-style: none;
  border-top: 1px solid var(--pp-border);
}
.cg-pp__chap {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 14px;
  width: 100%;
  min-height: 48px;
  padding: 12px 8px 12px 14px;
  border: 0;
  border-bottom: 1px solid var(--pp-border);
  background: transparent;
  color: var(--pp-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.cg-pp__chap::before {
  content: '';
  position: absolute;
  left: 0;
  top: -1px;
  bottom: -1px;
  width: 2px;
  background: var(--pp-accent);
  transform: scaleY(0);
  transition: transform 0.3s var(--pp-ease);
}
.cg-pp__chap[aria-current='true']::before {
  transform: scaleY(1);
}
.cg-pp__chap:hover {
  background: var(--pp-tint);
}
.cg-pp__chap:focus-visible {
  outline: 2px solid var(--pp-focus);
  outline-offset: -2px;
}
.cg-pp__chap-n {
  color: var(--pp-muted);
  font: 500 13px/1.3 var(--pp-mono);
  font-variant-numeric: tabular-nums;
}
.cg-pp__chap[aria-current='true'] .cg-pp__chap-n {
  color: var(--pp-fg);
}
.cg-pp__chap-title {
  font-size: 14.5px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-pp__chap[aria-current='true'] .cg-pp__chap-title {
  font-weight: 600;
}
.cg-pp__chap-time {
  color: var(--pp-muted);
  font-size: 13px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}

.cg-pp__tr-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 12px;
}
.cg-pp__follow {
  gap: 8px;
  min-height: 36px;
  padding: 0 12px;
}
.cg-pp__follow-box {
  position: relative;
  flex: none;
  width: 14px;
  height: 14px;
  border: 1px solid var(--pp-control);
  border-radius: 3px;
}
.cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box {
  border-color: var(--pp-fg);
  background: var(--pp-fg);
}
.cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box::after {
  content: '';
  position: absolute;
  left: 3.5px;
  top: 0.5px;
  width: 4px;
  height: 8px;
  border: solid var(--pp-bg);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
.cg-pp__box {
  position: relative;
  max-height: clamp(280px, 52vh, 440px);
  overflow: auto;
  contain: inline-size;
  border: 1px solid var(--pp-border);
  border-radius: 10px;
  color: var(--pp-fg);
}
.cg-pp__lines {
  margin: 0;
  padding: 6px;
  list-style: none;
}
.cg-pp__line-btn {
  position: relative;
  display: grid;
  grid-template-columns: 4em minmax(0, 1fr);
  gap: 12px;
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--pp-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.cg-pp__line[data-state='past'] .cg-pp__line-btn {
  color: var(--pp-muted);
}
.cg-pp__line-btn:hover {
  background: var(--pp-tint);
}
.cg-pp__line-btn[aria-current='true'] {
  background: var(--pp-tint);
  color: var(--pp-fg);
}
.cg-pp__line-btn[aria-current='true']::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 2px;
  background: var(--pp-accent);
}
.cg-pp__line-btn:focus-visible {
  outline: 2px solid var(--pp-focus);
  outline-offset: -2px;
}
.cg-pp__line-time {
  padding-top: 2px;
  color: var(--pp-muted);
  font-size: 13px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.cg-pp__line-btn[aria-current='true'] .cg-pp__line-time {
  color: var(--pp-fg);
}
.cg-pp__line-body {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.cg-pp__speaker {
  display: inline-block;
  color: inherit;
  font-size: 13px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.cg-pp__line-text {
  font-size: 15px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.cg-pp__hint {
  margin: 10px 0 0;
  color: var(--pp-muted);
  font-size: 13px;
  line-height: 1.45;
}
.cg-pp__empty {
  margin: 0;
  padding: 24px 18px;
  border: 1px dashed var(--pp-control);
  border-radius: 10px;
  color: var(--pp-muted);
  font-size: 15px;
}
.cg-pp__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cg-pp__play,
  .cg-pp__dot,
  .cg-pp__ghost,
  .cg-pp__btn,
  .cg-pp__select,
  .cg-pp__follow,
  .cg-pp__chap,
  .cg-pp__chap::before,
  .cg-pp__line-btn {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-pp__deck,
  .cg-pp__box,
  .cg-pp__cover,
  .cg-pp__eyebrow {
    border-color: CanvasText;
  }
  .cg-pp__note {
    border: 1px solid CanvasText;
  }
  .cg-pp__play {
    border: 2px solid ButtonText;
  }
  .cg-pp__btn,
  .cg-pp__select,
  .cg-pp__follow {
    border-color: ButtonText;
  }
  .cg-pp__svg,
  .cg-pp__tick,
  .cg-pp__head-line,
  .cg-pp__dot,
  .cg-pp__art::before,
  .cg-pp__chap::before,
  .cg-pp__line-btn::before,
  .cg-pp__follow-box {
    forced-color-adjust: none;
  }
  .cg-pp__layer--base {
    fill: GrayText;
  }
  .cg-pp__layer--played {
    fill: Highlight;
  }
  .cg-pp__tick,
  .cg-pp__art::before,
  .cg-pp__head-line::before,
  .cg-pp__head-line::after,
  .cg-pp__chap::before,
  .cg-pp__line-btn::before {
    background: CanvasText;
  }
  .cg-pp__head-line::after {
    box-shadow: 0 0 0 2px Canvas;
  }
  .cg-pp[data-playing] .cg-pp__dot {
    border-color: CanvasText;
    background: CanvasText;
  }
  .cg-pp__follow-box {
    border-color: ButtonText;
  }
  .cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box {
    border-color: ButtonText;
    background: ButtonText;
  }
  .cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box::after {
    border-color: ButtonFace;
  }
  .cg-pp__line-btn[aria-current='true'],
  .cg-pp__chap[aria-current='true'] {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
  .cg-pp__ghost-time {
    border: 1px solid CanvasText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='podcast-player'] {
  --m-a: var(--pp-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='podcast-player'][data-theme='light'] {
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
/* Wheel: rows turn away at the top and bottom, like a drum. */
@supports (animation-timeline: view()) {
  [data-mech] [data-m~='wheel'] {
    animation: m-wheel linear both;
    animation-timeline: view();
  }
}
@keyframes m-wheel {
  from {
    transform: perspective(700px) rotateX(-58deg);
    transform-origin: top;
  }
  16%,
  84% {
    transform: none;
  }
  to {
    transform: perspective(700px) rotateX(58deg);
    transform-origin: bottom;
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
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
[data-mech='podcast-player'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='podcast-player'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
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