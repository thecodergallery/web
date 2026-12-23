var e=`/* Video Testimonials: flat black and white, one accent for small marks only. */
.cg-vt {
  --vt-accent: var(--cg-accent, var(--vt-accent-prop, #2563eb));
  --vt-film: #141414;
  --vt-film-fg: #f5f5f5;
  --vt-film-muted: #a3a3a3;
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
  padding: clamp(40px, 7vw, 96px) clamp(16px, 5vw, 64px);
  background: var(--vt-bg);
  color: var(--vt-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-vt[data-theme='dark'] {
  --vt-bg: var(--cg-bg, #0a0a0a);
  --vt-fg: var(--cg-fg, #f5f5f5);
  --vt-muted: var(--cg-muted, #a3a3a3);
  --vt-border: var(--cg-border, #262626);
  --vt-control: #5e5e5e;
  --vt-tint: rgb(255 255 255 / 0.04);
}
.cg-vt[data-theme='light'] {
  --vt-bg: var(--cg-bg, #ffffff);
  --vt-fg: var(--cg-fg, #0a0a0a);
  --vt-muted: var(--cg-muted, #525252);
  --vt-border: var(--cg-border, #e5e5e5);
  --vt-control: #8f8f8f;
  --vt-tint: rgb(0 0 0 / 0.035);
}
.cg-vt {
  --vt-card: var(--vt-bg);
  --vt-card-fg: var(--vt-fg);
  --vt-focus: var(--cg-focus, var(--vt-fg));
}
.cg-vt *,
.cg-vt *::before,
.cg-vt *::after {
  box-sizing: border-box;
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
  margin-bottom: clamp(28px, 4cqi, 48px);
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
  margin: 0 0 14px;
  color: var(--vt-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-vt__eyebrow::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--vt-accent);
}
.cg-vt__title {
  margin: 0;
  max-width: 18ch;
  font-family: var(--vt-display);
  font-size: clamp(30px, 5cqi, 52px);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-vt__text {
  max-width: 56ch;
  margin: 14px 0 0;
  color: var(--vt-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-vt__count {
  display: grid;
  gap: 4px;
  margin: 0;
  padding-left: 16px;
  border-left: 1px solid var(--vt-border);
}
.cg-vt__count-n {
  font-family: var(--vt-display);
  font-size: 22px;
  font-weight: 600;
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
    row-gap: 48px;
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
  --vt-chip-fg: var(--vt-film-muted);
  --vt-chip-line: rgb(255 255 255 / 0.16);
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  margin: 0;
  padding: 0;
  overflow: clip;
  container-type: inline-size;
  border: 1px solid var(--vt-border);
  border-radius: 12px;
  background: var(--vt-film);
  color: var(--vt-film-fg);
  font: inherit;
  text-align: left;
  transition: transform 0.45s var(--vt-ease), opacity 0.2s ease;
}
button.cg-vt__poster {
  cursor: pointer;
}
button.cg-vt__poster:focus-visible {
  outline: 2px solid var(--vt-focus);
  outline-offset: 3px;
}
.cg-vt__poster[data-lifted] {
  opacity: 0;
}

/* Poster art (also used by the player stage) */
.cg-vt__art {
  position: absolute;
  inset: 0;
  display: block;
  background: var(--vt-film);
  transition: transform 0.6s var(--vt-ease);
}
.cg-vt__art[data-tone='1'] {
  background: #181818;
}
.cg-vt__art[data-tone='2'] {
  background: #1c1c1c;
}
.cg-vt__art[data-tone='3'] {
  background: #121212;
}
.cg-vt__art[data-tone='4'] {
  background: #1a1a1a;
}
button.cg-vt__poster:hover .cg-vt__art {
  transform: scale(1.03);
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
  font-weight: 600;
  line-height: 0.9;
  letter-spacing: -0.06em;
  -webkit-text-stroke: 1px rgb(255 255 255 / 0.28);
  white-space: nowrap;
}

.cg-vt__tags {
  position: absolute;
  top: 14px;
  left: 16px;
  right: 16px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
}
.cg-vt__code,
.cg-vt__tag {
  padding: 2px 7px;
  border: 1px solid var(--vt-chip-line);
  border-radius: 6px;
  background: var(--vt-chip-bg);
  color: var(--vt-chip-fg);
  font: 500 11px/1.5 var(--vt-mono);
  letter-spacing: 0.02em;
}

/* Decorative poster text is drawn by CSS so it stays out of the button's accessible name */
.cg-vt__pt::before {
  content: attr(data-t);
}

.cg-vt__play {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.cg-vt__disc {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--vt-film-fg);
  color: var(--vt-film);
  transition: opacity 0.15s ease;
}
.cg-vt__disc svg {
  margin-left: 3px;
}
button.cg-vt__poster:hover .cg-vt__disc {
  opacity: 0.86;
}
.cg-vt__play-text {
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--vt-film);
  color: var(--vt-film-fg);
  font-size: 13.5px;
  font-weight: 500;
}
.cg-vt__dur {
  color: var(--vt-film-muted);
  font-weight: 500;
}

/* Quote card: an item with no video */
.cg-vt__card {
  --vt-chip-bg: transparent;
  --vt-chip-fg: var(--vt-muted);
  --vt-chip-line: var(--vt-border);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 56px 22px 24px;
  border-color: var(--vt-border);
  background: var(--vt-bg);
  color: var(--vt-fg);
}
.cg-vt__mark {
  display: block;
  height: 0.5em;
  color: var(--vt-accent);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 72px;
  line-height: 0.9;
}
.cg-vt__card-quote {
  margin: 12px 0 0;
}
.cg-vt__card-quote p {
  margin: 0;
  font-family: var(--vt-display);
  font-size: clamp(17px, 7.6cqi, 20px);
  font-weight: 500;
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
  font-size: 16px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-vt__name {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.cg-vt__name::before {
  content: '';
  flex: none;
  width: 16px;
  height: 1px;
  align-self: center;
  background: var(--vt-control);
}
.cg-vt__role {
  margin: 0;
  color: var(--vt-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-vt__meta .cg-vt__role {
  padding-left: 26px;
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
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--vt-control);
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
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
.cg-vt__summary:hover {
  text-decoration-color: var(--vt-fg);
}
.cg-vt__summary:focus-visible {
  outline: 2px solid var(--vt-focus);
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
  border: 1px dashed var(--vt-control);
  border-radius: 12px;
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
  background: rgb(0 0 0 / 0.72);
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
  border-radius: 12px;
  background: var(--vt-bg);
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
  --vt-chip-fg: var(--vt-muted);
  --vt-chip-line: var(--vt-border);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--vt-muted);
  font: 500 12px/1.3 var(--vt-mono);
  letter-spacing: 0.02em;
}
.cg-vt__stage {
  position: relative;
  justify-self: center;
  width: min(100%, 520px, calc((100dvh - 160px) * 0.8));
  min-width: min(100%, 240px);
  aspect-ratio: 4 / 5;
  overflow: clip;
  container-type: inline-size;
  border-radius: 12px;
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
  border: 1px solid rgb(255 255 255 / 0.2);
  border-radius: 8px;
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
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.cg-vt__d-quote {
  margin: 10px 0 0;
  padding-left: 16px;
  border-left: 2px solid var(--vt-accent);
}
.cg-vt__d-quote p {
  margin: 0;
  font-family: var(--vt-display);
  font-size: clamp(18px, 1.8vw, 21px);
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
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--vt-control);
  border-radius: 8px;
  background: transparent;
  color: var(--vt-fg);
  font: inherit;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.cg-vt__btn:hover {
  border-color: var(--vt-fg);
  background: var(--vt-tint);
}
.cg-vt__btn:focus-visible {
  outline: 2px solid var(--vt-focus);
  outline-offset: 2px;
}
.cg-vt__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.cg-vt__cc[aria-pressed='true'] {
  border-color: var(--vt-fg);
  background: var(--vt-fg);
  color: var(--vt-bg);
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
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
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
  button.cg-vt__poster:hover .cg-vt__art {
    transform: none;
  }
}

@media (forced-colors: active) {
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