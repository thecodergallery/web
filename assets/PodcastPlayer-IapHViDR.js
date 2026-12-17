var e=`.cg-pp {
  --pp-accent: var(--cg-accent, var(--pp-accent-prop, #f08a50));
  --pp-on-accent: var(--cg-accent-text, var(--cg-ink, #1c0d05));
  --pp-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --pp-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --pp-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --pp-art: #1a120c;
  --pp-art-fg: #f6ede4;
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: grid;
  align-content: center;
  box-sizing: border-box;
  width: 100%;
  padding: clamp(48px, 8vw, 112px) clamp(16px, 5vw, 64px);
  background: var(--pp-bg);
  color: var(--pp-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-pp[data-theme='dark'] {
  --pp-bg: var(--cg-bg, #14100d);
  --pp-fg: var(--cg-fg, #f6ede4);
  --pp-muted: var(--cg-muted, #b9a898);
  --pp-card: var(--cg-card, #1d1712);
  --pp-card-fg: var(--cg-card-fg, var(--pp-fg));
  --pp-border: var(--cg-border, #3a2e25);
  --pp-mark: var(--pp-accent);
  --pp-played: var(--pp-accent);
  --pp-bar: color-mix(in oklab, var(--pp-card-fg) 38%, var(--pp-card));
  --pp-focus: var(--cg-focus, var(--pp-accent));
}
.cg-pp[data-theme='light'] {
  --pp-bg: var(--cg-bg, #fbf6f1);
  --pp-fg: var(--cg-fg, #24170e);
  --pp-muted: var(--cg-muted, #6d5b4d);
  --pp-card: var(--cg-card, #ffffff);
  --pp-card-fg: var(--cg-card-fg, var(--pp-fg));
  --pp-border: var(--cg-border, #e8dacd);
  --pp-mark: color-mix(in oklab, var(--pp-accent) 58%, #000);
  --pp-played: color-mix(in oklab, var(--pp-accent) 78%, #000);
  --pp-bar: color-mix(in oklab, var(--pp-card-fg) 24%, var(--pp-card));
  --pp-focus: var(--cg-focus, var(--pp-mark));
}
.cg-pp *,
.cg-pp *::before,
.cg-pp *::after {
  box-sizing: border-box;
}

/* Decoration: a warm copper studio glow behind the deck */
.cg-pp__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(55% 45% at 78% 58%, color-mix(in oklab, var(--pp-accent) 16%, transparent), transparent 70%),
    radial-gradient(35% 30% at 6% 8%, color-mix(in oklab, var(--pp-accent) 10%, transparent), transparent 70%);
}
.cg-pp[data-decoration='none'] .cg-pp__glow {
  display: none;
}

.cg-pp__inner {
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  container-type: inline-size;
}

/* Episode heading */
.cg-pp__head {
  display: grid;
  gap: 24px 40px;
  margin-bottom: clamp(28px, 4cqi, 48px);
}
@container (min-width: 640px) {
  .cg-pp__head {
    grid-template-columns: clamp(150px, 22cqi, 230px) minmax(0, 1fr);
    align-items: end;
  }
}
.cg-pp__cover {
  position: relative;
  width: min(100%, 230px);
  aspect-ratio: 1;
  overflow: clip;
  border-radius: 22px;
  background: var(--pp-art);
  container-type: inline-size;
  box-shadow:
    0 2px 4px rgb(0 0 0 / 0.35),
    0 30px 54px -26px rgb(0 0 0 / 0.65),
    0 12px 24px -16px color-mix(in oklab, var(--pp-accent) 45%, transparent);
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
  padding: 11cqi;
  color: var(--pp-art-fg);
  background: radial-gradient(90% 90% at 0% 100%, color-mix(in oklab, var(--pp-accent) 55%, var(--pp-art)), var(--pp-art) 72%);
}
.cg-pp[data-decoration='none'] .cg-pp__art {
  background: color-mix(in oklab, var(--pp-accent) 22%, var(--pp-art));
}
.cg-pp__art::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(125deg, color-mix(in oklab, white 22%, transparent) 0%, transparent 36%);
  mix-blend-mode: overlay;
  pointer-events: none;
}
.cg-pp__art::before {
  content: '';
  position: absolute;
  inset: 0;
  box-shadow: inset 0 0 0 1px color-mix(in oklab, white 10%, transparent), inset 0 -40px 50px -30px rgb(0 0 0 / 0.55);
  pointer-events: none;
}
.cg-pp__rings {
  position: absolute;
  inset: 0;
  background: repeating-radial-gradient(circle at 0% 100%, transparent 0 9cqi, color-mix(in oklab, var(--pp-accent) 45%, transparent) 9cqi calc(9cqi + 1.5px));
  opacity: 0.55;
}
.cg-pp[data-decoration='none'] .cg-pp__rings {
  display: none;
}
.cg-pp__art-show {
  position: relative;
  font: 600 8cqi/1.15 var(--pp-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-pp__art-ep {
  position: relative;
  align-self: flex-end;
  max-width: 100%;
  font-family: var(--pp-display);
  font-size: 17cqi;
  font-weight: 800;
  line-height: 0.9;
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
  gap: 8px 14px;
  margin: 0 0 16px;
}
.cg-pp__eyebrow {
  padding: 4px 10px;
  border: 1px dashed var(--pp-mark);
  border-radius: 999px;
  color: var(--pp-fg);
  font: 600 12px/1.3 var(--pp-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-pp__show {
  color: var(--pp-muted);
  font: 600 13px/1.3 var(--pp-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-pp__title {
  margin: 0;
  max-width: 20ch;
  font-family: var(--pp-display);
  font-size: clamp(34px, 6.2cqi, 74px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-pp__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 0;
  margin: 18px 0 0;
  color: var(--pp-muted);
  font: 500 14px/1.4 var(--pp-mono);
}
.cg-pp__meta > span + span::before {
  content: '·';
  margin: 0 10px;
  color: var(--pp-mark);
}
.cg-pp__people {
  margin: 10px 0 0;
  font-size: 16px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.cg-pp__desc {
  max-width: 62ch;
  margin: 10px 0 0;
  color: var(--pp-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* The deck */
.cg-pp__deck {
  position: relative;
  display: grid;
  gap: 18px;
  padding: clamp(18px, 3cqi, 32px);
  border: 1px solid var(--pp-border);
  border-radius: 28px;
  background: var(--pp-card);
  color: var(--pp-card-fg);
  box-shadow:
    0 2px 5px rgb(0 0 0 / 0.3),
    0 50px 110px -56px rgb(0 0 0 / 0.78),
    inset 0 1px 0 color-mix(in oklab, white 7%, transparent);
}
.cg-pp__top {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
}
.cg-pp__play {
  display: grid;
  place-items: center;
  flex: none;
  width: 72px;
  height: 72px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 26%, color-mix(in oklab, white 32%, var(--pp-accent)), var(--pp-accent) 68%);
  color: var(--pp-on-accent);
  cursor: pointer;
  box-shadow:
    0 0 0 0 color-mix(in oklab, var(--pp-accent) 30%, transparent),
    0 2px 4px rgb(0 0 0 / 0.3),
    0 16px 30px -14px color-mix(in oklab, var(--pp-accent) 65%, transparent),
    inset 0 1px 0 color-mix(in oklab, white 30%, transparent);
  transition: transform 0.25s var(--pp-ease), box-shadow 0.4s ease;
}
.cg-pp__play:hover:not(:disabled) {
  transform: scale(1.06) translateY(-1px);
}
.cg-pp[data-playing] .cg-pp__play {
  box-shadow:
    0 0 0 9px color-mix(in oklab, var(--pp-accent) 24%, transparent),
    0 2px 4px rgb(0 0 0 / 0.3),
    0 16px 30px -14px color-mix(in oklab, var(--pp-accent) 65%, transparent),
    inset 0 1px 0 color-mix(in oklab, white 30%, transparent);
}
.cg-pp__play:focus-visible {
  outline: 3px solid var(--pp-focus);
  outline-offset: 4px;
}
.cg-pp__play:disabled {
  background: color-mix(in oklab, var(--pp-card-fg) 14%, var(--pp-card));
  color: var(--pp-muted);
  cursor: not-allowed;
}
.cg-pp__now {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.cg-pp__onair {
  display: block;
  margin: 0;
  color: var(--pp-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-pp__dot {
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 8px;
  border: 1.5px solid var(--pp-muted);
  border-radius: 50%;
  vertical-align: 1px;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}
.cg-pp[data-playing] .cg-pp__dot {
  border-color: var(--pp-accent);
  background: var(--pp-accent);
}
.cg-pp__chap-now {
  color: var(--pp-card-fg);
}
.cg-pp__clock {
  margin: 0;
  font-family: var(--pp-mono);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.cg-pp__cur {
  font-size: clamp(24px, 4cqi, 34px);
  font-weight: 600;
  letter-spacing: -0.02em;
}
.cg-pp__of {
  color: var(--pp-muted);
  font-size: 15px;
}

/* Waveform: drawn twice, the played copy clipped by --pp-p */
.cg-pp__wave {
  position: relative;
  height: clamp(92px, 15cqi, 160px);
  margin-top: 26px;
  overflow-x: clip;
  overflow-clip-margin: 12px;
  border-radius: 14px;
  background: linear-gradient(180deg, color-mix(in oklab, var(--pp-card-fg) 7%, var(--pp-card)), color-mix(in oklab, var(--pp-card-fg) 2.5%, var(--pp-card)));
  box-shadow:
    inset 0 2px 10px rgb(0 0 0 / 0.3),
    inset 0 -1px 0 color-mix(in oklab, white 7%, transparent);
  touch-action: pan-y;
}
.cg-pp__wave:has(.cg-pp__seek:focus-visible) {
  outline: 3px solid var(--pp-focus);
  outline-offset: 8px;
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
  fill: var(--pp-played);
  clip-path: inset(0 calc((1 - var(--pp-p, 0)) * 100%) 0 0);
  filter: drop-shadow(0 0 7px color-mix(in oklab, var(--pp-played) 65%, transparent));
}
.cg-pp__svg {
  display: block;
  width: 100%;
  height: 100%;
}
.cg-pp__tick {
  position: absolute;
  top: -10px;
  bottom: -10px;
  width: 2px;
  margin-left: -1px;
  border-radius: 1px;
  background: color-mix(in oklab, var(--pp-card-fg) 55%, var(--pp-card));
  pointer-events: none;
}
.cg-pp__head-line,
.cg-pp__ghost {
  position: absolute;
  top: -14px;
  bottom: -14px;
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
  left: -1.5px;
  width: 3px;
  border-radius: 2px;
  background: var(--pp-card-fg);
}
.cg-pp__head-line::after {
  content: '';
  position: absolute;
  top: -5px;
  left: -7px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--pp-card-fg);
  box-shadow:
    0 0 0 3px var(--pp-card),
    0 3px 8px rgb(0 0 0 / 0.4),
    0 0 0 6px color-mix(in oklab, var(--pp-accent) 30%, transparent);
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
  top: 14px;
  bottom: 14px;
  left: -1px;
  width: 2px;
  background: color-mix(in oklab, var(--pp-card-fg) 70%, transparent);
}
.cg-pp__ghost-time {
  position: absolute;
  bottom: calc(100% - 6px);
  left: 0;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--pp-card-fg);
  color: var(--pp-card);
  font: 600 12px/1.3 var(--pp-mono);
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
  gap: 10px;
}
.cg-pp__btn,
.cg-pp__select,
.cg-pp__follow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid color-mix(in oklab, var(--pp-card-fg) 46%, var(--pp-card));
  border-radius: 999px;
  background: transparent;
  color: var(--pp-card-fg);
  font: inherit;
  font-size: 14px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.18);
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.cg-pp__btn:hover:not(:disabled),
.cg-pp__follow:hover,
.cg-pp__select:hover:not(:disabled) {
  background: color-mix(in oklab, var(--pp-card-fg) 8%, var(--pp-card));
  box-shadow: 0 8px 18px -12px rgb(0 0 0 / 0.5);
  transform: translateY(-1px);
}
.cg-pp__btn:focus-visible,
.cg-pp__select:focus-visible,
.cg-pp__follow:focus-visible {
  outline: 3px solid var(--pp-focus);
  outline-offset: 2px;
}
.cg-pp__btn:disabled,
.cg-pp__select:disabled {
  opacity: 0.55;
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
  font-size: 14px;
}
.cg-pp__select {
  padding: 0 14px;
  background: var(--pp-card);
  appearance: auto;
}
.cg-pp__note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0;
  padding: 12px 14px;
  border: 1px solid var(--pp-mark);
  border-radius: 14px;
  font-size: 15px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-pp__note svg {
  flex: none;
  margin-top: 2px;
  color: var(--pp-mark);
}

/* Chapters and transcript */
.cg-pp__below {
  display: grid;
  gap: 32px 40px;
  margin-top: clamp(28px, 4cqi, 44px);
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
  color: var(--pp-muted);
  font: 600 12px/1.3 var(--pp-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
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
  min-height: 52px;
  padding: 12px 10px 12px 16px;
  border: 0;
  border-bottom: 1px solid var(--pp-border);
  background: transparent;
  color: var(--pp-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.cg-pp__chap::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  bottom: 10px;
  width: 3px;
  border-radius: 2px;
  background: var(--pp-mark);
  transform: scaleY(0);
  transition: transform 0.3s var(--pp-ease);
}
.cg-pp__chap[aria-current='true']::before {
  transform: scaleY(1);
}
.cg-pp__chap[aria-current='true'] {
  background: color-mix(in oklab, var(--pp-accent) 9%, transparent);
}
.cg-pp__chap:hover {
  background: color-mix(in oklab, var(--pp-fg) 5%, transparent);
}
.cg-pp__chap:focus-visible {
  outline: 3px solid var(--pp-focus);
  outline-offset: -3px;
}
.cg-pp__chap-n {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: color-mix(in oklab, var(--pp-card-fg) 8%, var(--pp-card));
  color: var(--pp-muted);
  font: 600 12px/1.3 var(--pp-mono);
  transition: background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;
}
.cg-pp__chap[aria-current='true'] .cg-pp__chap-n {
  background: var(--pp-accent);
  color: var(--pp-on-accent);
  box-shadow: 0 6px 14px -8px color-mix(in oklab, var(--pp-accent) 70%, transparent);
}
.cg-pp__chap-title {
  font-size: 15px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-pp__chap[aria-current='true'] .cg-pp__chap-title {
  font-weight: 700;
}
.cg-pp__chap-time {
  color: var(--pp-muted);
  font: 500 13px/1.3 var(--pp-mono);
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
  gap: 10px;
  padding: 0 14px;
}
.cg-pp__follow-box {
  position: relative;
  flex: none;
  width: 16px;
  height: 16px;
  border: 1.5px solid currentColor;
  border-radius: 4px;
}
.cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box {
  border-color: var(--pp-mark);
  background: var(--pp-mark);
}
.cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 0.5px;
  width: 5px;
  height: 9px;
  border: solid var(--pp-card);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.cg-pp__box {
  position: relative;
  max-height: clamp(280px, 52vh, 460px);
  overflow: auto;
  contain: inline-size;
  border: 1px solid var(--pp-border);
  border-radius: 20px;
  background: var(--pp-card);
  color: var(--pp-card-fg);
  box-shadow:
    0 2px 4px rgb(0 0 0 / 0.22),
    0 30px 60px -36px rgb(0 0 0 / 0.6);
}
.cg-pp__lines {
  margin: 0;
  padding: 8px;
  list-style: none;
}
.cg-pp__line-btn {
  position: relative;
  display: grid;
  grid-template-columns: 4.2em minmax(0, 1fr);
  gap: 14px;
  width: 100%;
  min-height: 44px;
  padding: 12px 14px;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: var(--pp-card-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.25s ease, color 0.25s ease;
}
.cg-pp__line[data-state='past'] .cg-pp__line-btn {
  color: color-mix(in oklab, var(--pp-card-fg) 72%, var(--pp-card));
}
.cg-pp__line-btn[aria-current='true'] {
  background: color-mix(in oklab, var(--pp-accent) 16%, var(--pp-card));
  color: var(--pp-card-fg);
}
.cg-pp__line-btn[aria-current='true']::before {
  content: '';
  position: absolute;
  left: 0;
  top: 12px;
  bottom: 12px;
  width: 3px;
  border-radius: 2px;
  background: var(--pp-mark);
}
.cg-pp__line-btn:hover {
  background: color-mix(in oklab, var(--pp-card-fg) 6%, var(--pp-card));
}
.cg-pp__line-btn[aria-current='true']:hover {
  background: color-mix(in oklab, var(--pp-accent) 20%, var(--pp-card));
}
.cg-pp__line-btn:focus-visible {
  outline: 3px solid var(--pp-focus);
  outline-offset: -3px;
}
.cg-pp__line-time {
  padding-top: 2px;
  color: var(--pp-muted);
  font: 500 13px/1.4 var(--pp-mono);
  font-variant-numeric: tabular-nums;
}
.cg-pp__line-btn[aria-current='true'] .cg-pp__line-time {
  color: var(--pp-card-fg);
  font-weight: 700;
}
.cg-pp__line-body {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.cg-pp__speaker {
  display: inline-block;
  padding: 2px 9px;
  border-radius: 999px;
  background: color-mix(in oklab, var(--pp-accent) 16%, transparent);
  color: var(--pp-mark);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  overflow-wrap: anywhere;
}
.cg-pp__line-text {
  font-size: 16px;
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
  border: 1px dashed var(--pp-border);
  border-radius: 16px;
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
  .cg-pp__chap-n,
  .cg-pp__line-btn {
    transition: none;
  }
  .cg-pp__play:hover:not(:disabled) {
    transform: none;
  }
  .cg-pp__btn:hover:not(:disabled),
  .cg-pp__follow:hover,
  .cg-pp__select:hover:not(:disabled) {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-pp__glow,
  .cg-pp__rings,
  .cg-pp__art::after,
  .cg-pp__art::before {
    display: none;
  }
  .cg-pp__deck,
  .cg-pp__box,
  .cg-pp__cover,
  .cg-pp__note,
  .cg-pp__eyebrow {
    border-color: CanvasText;
  }
  .cg-pp__cover {
    border: 1px solid CanvasText;
    box-shadow: none;
  }
  .cg-pp__wave {
    background: Canvas;
    box-shadow: none;
    border: 1px solid CanvasText;
  }
  .cg-pp__chap-n {
    border: 1px solid ButtonText;
    background: Canvas;
  }
  .cg-pp__chap[aria-current='true'] .cg-pp__chap-n {
    background: Highlight;
    color: HighlightText;
  }
  .cg-pp__speaker {
    border: 1px solid ButtonText;
    background: Canvas;
    color: CanvasText;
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
    filter: none;
  }
  .cg-pp__tick,
  .cg-pp__head-line::before,
  .cg-pp__head-line::after,
  .cg-pp__chap::before,
  .cg-pp__line-btn::before {
    background: CanvasText;
  }
  .cg-pp__head-line::after {
    box-shadow: 0 0 0 3px Canvas;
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
`;export{e as default};