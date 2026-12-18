var e=`.cg-vt {
  --vt-accent: var(--cg-accent, var(--vt-accent-prop, #f26be8));
  --vt-on-accent: var(--cg-accent-text, var(--cg-ink, #1d0a1b));
  --vt-film: #0d080e;
  --vt-film-fg: #f8eef6;
  --vt-film-muted: #bfaebd;
  --vt-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --vt-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --vt-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: grid;
  align-content: center;
  box-sizing: border-box;
  width: 100%;
  padding: clamp(48px, 8vw, 112px) clamp(16px, 5vw, 64px);
  background: var(--vt-bg);
  color: var(--vt-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-vt[data-theme='dark'] {
  --vt-bg: var(--cg-bg, #0f0a10);
  --vt-fg: var(--cg-fg, #f8eef6);
  --vt-muted: var(--cg-muted, #b7a3b3);
  --vt-card: var(--cg-card, #1a121b);
  --vt-card-fg: var(--cg-card-fg, var(--vt-fg));
  --vt-border: var(--cg-border, #3b2a3a);
  --vt-mark: var(--vt-accent);
  --vt-focus: var(--cg-focus, var(--vt-accent));
  --vt-shadow: 0 50px 120px -40px rgb(0 0 0 / 0.8);
}
.cg-vt[data-theme='light'] {
  --vt-bg: var(--cg-bg, #fbf6f9);
  --vt-fg: var(--cg-fg, #1f1020);
  --vt-muted: var(--cg-muted, #6c5869);
  --vt-card: var(--cg-card, #ffffff);
  --vt-card-fg: var(--cg-card-fg, var(--vt-fg));
  --vt-border: var(--cg-border, #ead8e6);
  --vt-mark: color-mix(in oklab, var(--vt-accent) 55%, #000);
  --vt-focus: var(--cg-focus, var(--vt-mark));
  --vt-shadow: 0 50px 120px -50px rgb(40 10 36 / 0.45);
}
.cg-vt *,
.cg-vt *::before,
.cg-vt *::after {
  box-sizing: border-box;
}

/* Decoration: a soft fuchsia projector glow in two corners */
.cg-vt__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(48% 40% at 88% 0%, color-mix(in oklab, var(--vt-accent) 18%, transparent), transparent 70%),
    radial-gradient(40% 36% at 0% 100%, color-mix(in oklab, var(--vt-accent) 10%, transparent), transparent 70%);
}
.cg-vt[data-decoration='none'] .cg-vt__glow {
  display: none;
}

.cg-vt__inner {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  container-type: inline-size;
}

/* Heading */
.cg-vt__head {
  display: grid;
  gap: 24px;
  margin-bottom: clamp(32px, 5cqi, 64px);
}
@container (min-width: 760px) {
  .cg-vt__head {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}
.cg-vt__intro {
  min-width: 0;
}
.cg-vt__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 18px;
  color: var(--vt-muted);
  font: 600 12px/1.3 var(--vt-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-vt__eyebrow::before {
  content: '';
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--vt-mark);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--vt-accent) 22%, transparent);
}
.cg-vt__title {
  margin: 0;
  max-width: 16ch;
  font-family: var(--vt-display);
  font-size: clamp(34px, 6.4cqi, 78px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-vt__text {
  max-width: 52ch;
  margin: 20px 0 0;
  color: var(--vt-muted);
  font-size: clamp(16px, 2cqi, 18px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-vt__count {
  display: grid;
  gap: 4px;
  margin: 0;
  padding-left: 16px;
  border-left: 2px solid var(--vt-mark);
}
.cg-vt__count-n {
  font-family: var(--vt-display);
  font-size: 24px;
  font-weight: 650;
  letter-spacing: -0.02em;
}
.cg-vt__count-v {
  color: var(--vt-muted);
  font-size: 14px;
}

/* The wall: portrait film frames, every other one dropped half a step */
.cg-vt__wall {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 228px), 1fr));
  gap: 40px clamp(16px, 2.4cqi, 28px);
  margin: 0;
  padding: 0;
  list-style: none;
}
@container (min-width: 520px) {
  .cg-vt__wall {
    row-gap: 56px;
    padding-bottom: 32px;
  }
  .cg-vt__item:nth-child(even) {
    transform: translateY(32px);
  }
}
.cg-vt__item {
  min-width: 0;
}
.cg-vt__tile {
  display: grid;
  gap: 16px;
  min-width: 0;
}

.cg-vt__poster {
  --vt-chip-bg: var(--vt-film);
  --vt-chip-fg: var(--vt-film-fg);
  --vt-perf: rgb(255 255 255 / 0.16);
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  margin: 0;
  padding: 0;
  overflow: clip;
  container-type: inline-size;
  border: 1px solid transparent;
  border-radius: 18px;
  background: var(--vt-film);
  color: var(--vt-film-fg);
  font: inherit;
  text-align: left;
  transition: transform 0.45s var(--vt-ease), opacity 0.2s ease;
}
button.cg-vt__poster {
  cursor: pointer;
}
button.cg-vt__poster:hover {
  transform: translateY(-4px);
}
button.cg-vt__poster:focus-visible {
  outline: 3px solid var(--vt-focus);
  outline-offset: 4px;
}
.cg-vt__poster[data-lifted] {
  opacity: 0;
}

/* Poster art (also used by the player stage) */
.cg-vt__art {
  position: absolute;
  inset: 0;
  display: block;
  background:
    radial-gradient(110% 75% at 18% 8%, color-mix(in oklab, var(--vt-accent) 62%, transparent), transparent 62%),
    linear-gradient(165deg, color-mix(in oklab, var(--vt-accent) 30%, #1b0c1c), var(--vt-film) 78%);
  transition: transform 0.7s var(--vt-ease);
}
.cg-vt__art[data-tone='1'] {
  background:
    radial-gradient(90% 70% at 92% 88%, color-mix(in oklab, var(--vt-accent) 58%, transparent), transparent 66%),
    linear-gradient(200deg, #2a1230, var(--vt-film) 80%);
}
.cg-vt__art[data-tone='2'] {
  background:
    radial-gradient(70% 50% at 50% 34%, color-mix(in oklab, var(--vt-accent) 45%, #ffe3c4), transparent 72%),
    linear-gradient(180deg, #1c0e1d, var(--vt-film));
}
.cg-vt__art[data-tone='3'] {
  background:
    linear-gradient(120deg, transparent 38%, color-mix(in oklab, var(--vt-accent) 40%, transparent) 50%, transparent 62%),
    linear-gradient(160deg, #301633, var(--vt-film) 70%);
}
.cg-vt__art[data-tone='4'] {
  background:
    radial-gradient(120% 60% at 0% 100%, color-mix(in oklab, var(--vt-accent) 52%, #ffb38a), transparent 60%),
    linear-gradient(20deg, #24102a, var(--vt-film) 72%);
}
.cg-vt[data-decoration='none'] .cg-vt__art {
  background: color-mix(in oklab, var(--vt-accent) 16%, var(--vt-film));
}
button.cg-vt__poster:hover .cg-vt__art {
  transform: scale(1.05);
}
.cg-vt__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cg-vt__mono {
  position: absolute;
  left: 9%;
  top: 16%;
  color: transparent;
  font-family: var(--vt-display);
  font-size: 44cqi;
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.06em;
  -webkit-text-stroke: 1.5px rgb(255 255 255 / 0.5);
  white-space: nowrap;
}

/* Sprocket marks down both edges */
.cg-vt__perf {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    repeating-linear-gradient(to bottom, var(--vt-perf) 0 7px, transparent 7px 16px),
    repeating-linear-gradient(to bottom, var(--vt-perf) 0 7px, transparent 7px 16px);
  background-size: 5px 100%, 5px 100%;
  background-position: 6px 0, calc(100% - 6px) 0;
  background-repeat: no-repeat;
}
.cg-vt[data-decoration='none'] .cg-vt__perf {
  display: none;
}

.cg-vt__tags {
  position: absolute;
  top: 14px;
  left: 20px;
  right: 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
}
.cg-vt__code,
.cg-vt__tag {
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--vt-chip-bg);
  color: var(--vt-chip-fg);
  font: 600 11px/1.3 var(--vt-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-vt__tag {
  border: 1px dashed var(--vt-mark);
}

/* Decorative poster text is drawn by CSS so it stays out of the button's accessible name */
.cg-vt__pt::before {
  content: attr(data-t);
}

.cg-vt__play {
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 18px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.cg-vt__disc {
  display: grid;
  place-items: center;
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--vt-accent);
  color: var(--vt-on-accent);
  box-shadow: 0 0 0 6px color-mix(in oklab, var(--vt-accent) 24%, transparent);
  transition: transform 0.35s var(--vt-ease);
}
.cg-vt__disc svg {
  margin-left: 3px;
}
button.cg-vt__poster:hover .cg-vt__disc {
  transform: scale(1.08);
}
.cg-vt__play-text {
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--vt-film);
  color: var(--vt-film-fg);
  font-size: 14px;
  font-weight: 650;
}
.cg-vt__dur {
  color: var(--vt-film-muted);
  font-weight: 500;
}

/* Quote card: an item with no video */
.cg-vt__card {
  --vt-chip-bg: color-mix(in oklab, var(--vt-card-fg) 8%, var(--vt-card));
  --vt-chip-fg: var(--vt-card-fg);
  --vt-perf: color-mix(in oklab, var(--vt-card-fg) 14%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 64px 24px 26px;
  border-color: var(--vt-border);
  background:
    radial-gradient(80% 60% at 100% 0%, color-mix(in oklab, var(--vt-accent) 14%, transparent), transparent 70%),
    var(--vt-card);
  color: var(--vt-card-fg);
}
.cg-vt__card[data-tone='1'],
.cg-vt__card[data-tone='3'] {
  background:
    radial-gradient(80% 60% at 0% 100%, color-mix(in oklab, var(--vt-accent) 12%, transparent), transparent 70%),
    var(--vt-card);
}
.cg-vt[data-decoration='none'] .cg-vt__card {
  background: var(--vt-card);
}
.cg-vt__mark {
  display: block;
  height: 0.5em;
  color: var(--vt-mark);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 88px;
  line-height: 0.9;
}
.cg-vt__card-quote {
  margin: 12px 0 0;
}
.cg-vt__card-quote p {
  margin: 0;
  font-family: var(--vt-display);
  font-size: clamp(18px, 8cqi, 22px);
  font-weight: 550;
  line-height: 1.35;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

/* Text under the frame */
.cg-vt__meta {
  display: grid;
  gap: 4px;
  min-width: 0;
  padding: 0 4px;
}
.cg-vt__quote {
  margin: 0 0 8px;
}
.cg-vt__quote p {
  margin: 0;
  font-family: var(--vt-display);
  font-size: 17px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-vt__name {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0;
  font-size: 15px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.cg-vt__name::before {
  content: '';
  flex: none;
  width: 18px;
  height: 2px;
  align-self: center;
  background: var(--vt-mark);
}
.cg-vt__role {
  margin: 0;
  color: var(--vt-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-vt__meta .cg-vt__role {
  padding-left: 28px;
}
.cg-vt__details {
  margin-top: 4px;
}
.cg-vt__summary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 4px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--vt-mark);
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
  list-style: none;
  cursor: pointer;
}
.cg-vt__summary::-webkit-details-marker {
  display: none;
}
.cg-vt__summary::after {
  content: '+';
  font-family: var(--vt-mono);
  transition: transform 0.25s var(--vt-ease);
}
.cg-vt__details[open] .cg-vt__summary::after {
  transform: rotate(45deg);
}
.cg-vt__summary:focus-visible {
  outline: 3px solid var(--vt-focus);
  outline-offset: 2px;
}
.cg-vt__transcript-text {
  margin: 4px 0 0;
  color: var(--vt-muted);
  font-size: 15px;
  line-height: 1.6;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.cg-vt__empty {
  margin: 0;
  padding: 48px 24px;
  border: 1px dashed var(--vt-border);
  border-radius: 18px;
  color: var(--vt-muted);
  text-align: center;
}

/* The player */
.cg-vt__dialog {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: clamp(12px, 3vw, 40px);
  overflow: auto;
  overscroll-behavior: contain;
  border: 0;
  background: transparent;
  color: var(--vt-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-vt__dialog[open] {
  display: grid;
  place-items: center;
}
.cg-vt__dialog::backdrop {
  background: transparent;
}
.cg-vt__scrim {
  position: fixed;
  inset: 0;
  background: rgb(10 5 11 / 0.84);
  backdrop-filter: blur(6px);
}
.cg-vt__panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px 32px;
  isolation: isolate;
  width: min(1080px, 100%);
  padding: clamp(14px, 2.4vw, 28px);
  color: var(--vt-card-fg);
}
.cg-vt__sheet {
  position: absolute;
  inset: 0;
  z-index: -1;
  border: 1px solid var(--vt-border);
  border-radius: 26px;
  background: var(--vt-card);
  box-shadow: var(--vt-shadow);
}
@media (min-width: 820px) {
  .cg-vt__panel {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .cg-vt__bar {
    grid-column: 1 / -1;
  }
}
.cg-vt__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
}
.cg-vt__bar-code {
  --vt-chip-bg: transparent;
  --vt-chip-fg: var(--vt-card-fg);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--vt-muted);
  font: 600 12px/1.3 var(--vt-mono);
  letter-spacing: 0.14em;
}
.cg-vt__stage {
  position: relative;
  justify-self: center;
  width: min(100%, 520px, calc((100dvh - 160px) * 0.8));
  min-width: min(100%, 240px);
  aspect-ratio: 4 / 5;
  overflow: clip;
  container-type: inline-size;
  border-radius: 18px;
  background: var(--vt-film);
  color: var(--vt-film-fg);
  transform-origin: 0 0;
}
@media (min-width: 820px) {
  .cg-vt__stage {
    width: min(460px, 44vw, calc((100dvh - 160px) * 0.8));
  }
}
.cg-vt__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: transparent;
}
.cg-vt__stage[data-ready] .cg-vt__video {
  background: var(--vt-film);
}
.cg-vt__error {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  margin: 0;
  padding: 12px 14px;
  border: 1px solid var(--vt-accent);
  border-radius: 12px;
  background: var(--vt-film);
  color: var(--vt-film-fg);
  font-size: 15px;
  line-height: 1.45;
}
.cg-vt__aside {
  display: grid;
  align-content: start;
  gap: 10px;
  min-width: 0;
}
.cg-vt__d-name {
  margin: 0;
  font-family: var(--vt-display);
  font-size: clamp(26px, 3.4vw, 40px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.cg-vt__d-quote {
  margin: 10px 0 0;
  padding-left: 16px;
  border-left: 3px solid var(--vt-mark);
}
.cg-vt__d-quote p {
  margin: 0;
  font-family: var(--vt-display);
  font-size: clamp(19px, 2vw, 24px);
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-vt__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.cg-vt__nav {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cg-vt__note {
  flex: 1 1 16em;
  margin: 0;
  color: var(--vt-muted);
  font-size: 14px;
  line-height: 1.45;
}
.cg-vt__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid color-mix(in oklab, var(--vt-card-fg) 46%, var(--vt-card));
  border-radius: 999px;
  background: transparent;
  color: var(--vt-card-fg);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.cg-vt__btn:hover {
  background: color-mix(in oklab, var(--vt-card-fg) 8%, var(--vt-card));
}
.cg-vt__btn:focus-visible {
  outline: 3px solid var(--vt-focus);
  outline-offset: 2px;
}
.cg-vt__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.cg-vt__cc[aria-pressed='true'] {
  border-color: var(--vt-accent);
  background: var(--vt-accent);
  color: var(--vt-on-accent);
}
.cg-vt__cc-icon {
  padding: 1px 4px;
  border: 1.5px solid currentColor;
  border-radius: 4px;
  font: 700 10px/1.2 var(--vt-mono);
}
.cg-vt__transcript {
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--vt-border);
}
.cg-vt__label {
  margin: 0;
  color: var(--vt-muted);
  font: 600 11px/1.3 var(--vt-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.cg-vt__aside .cg-vt__transcript-text {
  font-size: 16px;
}
.cg-vt__sr {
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
  .cg-vt__poster,
  .cg-vt__art,
  .cg-vt__disc,
  .cg-vt__btn,
  .cg-vt__summary::after {
    transition: none;
  }
  button.cg-vt__poster:hover,
  button.cg-vt__poster:hover .cg-vt__art,
  button.cg-vt__poster:hover .cg-vt__disc {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-vt__glow,
  .cg-vt__perf,
  .cg-vt__mono {
    display: none;
  }
  .cg-vt__poster {
    border-color: CanvasText;
  }
  button.cg-vt__poster {
    border-color: ButtonText;
  }
  .cg-vt__eyebrow::before,
  .cg-vt__name::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-vt__count,
  .cg-vt__d-quote,
  .cg-vt__tag,
  .cg-vt__error {
    border-color: CanvasText;
  }
  .cg-vt__disc {
    border: 2px solid ButtonText;
  }
  .cg-vt__btn {
    border-color: ButtonText;
  }
  .cg-vt__cc[aria-pressed='true'] {
    border-width: 3px;
  }
  .cg-vt__sheet {
    border-color: CanvasText;
  }
  .cg-vt__scrim {
    backdrop-filter: none;
  }
}
`;export{e as default};