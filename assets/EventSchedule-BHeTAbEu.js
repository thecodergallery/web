var e=`/* Event Schedule: flat black and white, one accent used sparingly. */
.cg-evs {
  --evs-accent: var(--cg-accent, var(--evs-accent-prop, #ff5a1f));
  --evs-strong: var(--cg-accent-text, color-mix(in oklab, var(--evs-accent) 78%, var(--evs-fg)));
  --evs-focus: var(--cg-focus, var(--evs-fg));
  --evs-on-accent: var(--cg-paper, #f4f4f5);
  --evs-display: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  --evs-mono: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  interpolate-size: allow-keywords;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  background: var(--evs-bg);
  color: var(--evs-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-evs[data-theme='dark'] {
  --evs-bg: var(--cg-bg, #0b0b0c);
  --evs-fg: var(--cg-fg, #f4f4f5);
  --evs-muted: var(--cg-muted, #a3a3ab);
  --evs-border: var(--cg-border, #2f2f35);
  --evs-control: #5e5e5e;
  --evs-hover: rgb(255 255 255 / 0.04);
  --evs-warn: #d4a72c;
}
.cg-evs[data-theme='light'] {
  --evs-bg: var(--cg-bg, #f0f0ef);
  --evs-fg: var(--cg-fg, #101011);
  --evs-muted: var(--cg-muted, #57575c);
  --evs-border: var(--cg-border, #d2d2d1);
  --evs-control: #8f8f8f;
  --evs-hover: rgb(0 0 0 / 0.03);
  --evs-warn: #946800;
}
.cg-evs *,
.cg-evs *::before,
.cg-evs *::after {
  box-sizing: border-box;
}
.cg-evs button {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.cg-evs button:focus-visible,
.cg-evs__panel:focus-visible,
.cg-evs__slot-wrap:focus-visible {
  outline: 2px solid var(--evs-focus);
  outline-offset: 2px;
}

/* Heading */
.cg-evs__head {
  display: grid;
  gap: 14px;
  max-width: 760px;
  margin-bottom: 32px;
}
.cg-evs__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
}
.cg-evs__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--evs-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-evs__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--evs-accent);
}
.cg-evs__note {
  padding: 3px 10px;
  border: 1px solid var(--evs-border);
  border-radius: 10px;
  color: var(--evs-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-evs__title {
  margin: 0;
  font-family: var(--evs-display);
  font-size: var(--cg-title-size, clamp(2.2rem, 5.4cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.035em;
  overflow-wrap: anywhere;
}
.cg-evs__text {
  margin: 0;
  max-width: 60ch;
  color: var(--evs-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* Timeline: one stop per time slot; tick height shows how many sessions start then. */
.cg-evs__signal {
  margin-bottom: 4px;
  overflow-x: auto;
  scrollbar-width: thin;
}
.cg-evs__signal[hidden] {
  display: none;
}
.cg-evs__stops {
  display: flex;
  border-bottom: 1px solid var(--evs-border);
}
.cg-evs__stops button {
  display: grid;
  flex: 1 1 0;
  justify-items: center;
  align-content: end;
  gap: 8px;
  min-width: 0;
  min-height: 72px;
  padding: 0 2px 10px;
  border: 0;
  border-radius: 6px 6px 0 0;
  background: none;
  color: var(--evs-muted);
  cursor: pointer;
  transition: color 0.15s, background-color 0.15s;
}
.cg-evs__stops button:hover,
.cg-evs__stops button[data-on] {
  background: var(--evs-hover);
  color: var(--evs-fg);
}
.cg-evs__stops button:focus-visible {
  outline-offset: -2px;
}
.cg-evs__tick {
  width: 2px;
  height: calc(8px + var(--evs-n, 1) * 6px);
  border-radius: 1px;
  background: var(--evs-control);
}
.cg-evs__stops button[data-on] .cg-evs__tick {
  background: var(--evs-fg);
}
.cg-evs__stops button[data-current] .cg-evs__tick {
  width: 4px;
  background: var(--evs-accent);
}
.cg-evs__stops button[data-current] {
  color: var(--evs-fg);
}
.cg-evs__stop-time {
  font: 500 13px/1 var(--evs-mono);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.cg-evs__readout {
  min-height: 1.6em;
  margin: 12px 0 28px;
  color: var(--evs-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-evs__readout strong {
  margin-right: 8px;
  color: var(--evs-fg);
  font-weight: 600;
}

/* Day tabs */
.cg-evs__days {
  display: flex;
  gap: 8px;
  margin: 0 -2px 18px;
  padding: 2px 2px 8px;
  overflow-x: auto;
  contain: inline-size;
  scrollbar-width: thin;
}
.cg-evs__day {
  flex: none;
  min-width: 96px;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--evs-fg);
  cursor: pointer;
}
.cg-evs__ticket {
  display: grid;
  justify-items: start;
  gap: 1px;
  height: 100%;
  padding: 12px 18px 12px 14px;
  border: 1px solid var(--evs-border);
  border-radius: 10px;
  text-align: left;
  transition: background-color 0.15s, border-color 0.15s, color 0.15s;
}
.cg-evs__day:hover .cg-evs__ticket {
  border-color: var(--evs-control);
}
.cg-evs__day[aria-selected='true'] .cg-evs__ticket {
  border-color: var(--evs-fg);
  background: var(--evs-fg);
  color: var(--evs-bg);
}
.cg-evs__wd {
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-evs__dn {
  font-family: var(--evs-display);
  font-size: 30px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.cg-evs__mo {
  font-size: 13px;
  font-weight: 500;
}
.cg-evs__dl {
  margin-top: 4px;
  color: var(--evs-muted);
  font-size: 13px;
}
.cg-evs__dstar {
  color: var(--evs-strong);
  font: 500 13px/1.3 var(--evs-mono);
}
.cg-evs__day[aria-selected='true'] :is(.cg-evs__dl, .cg-evs__dstar) {
  color: inherit;
}

/* Filters */
.cg-evs__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--evs-border);
}
.cg-evs__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.cg-evs__chip,
.cg-evs__mine {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--evs-control);
  border-radius: 10px;
  background: transparent;
  color: var(--evs-fg);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.cg-evs__chip:hover,
.cg-evs__mine:hover {
  border-color: var(--evs-fg);
}
.cg-evs__chip[aria-pressed='true'],
.cg-evs__mine[aria-pressed='true'] {
  border-color: var(--evs-fg);
  background: var(--evs-fg);
  color: var(--evs-bg);
}
.cg-evs__glyph {
  flex: none;
  color: currentColor;
}
.cg-evs__mine .cg-evs__star {
  flex: none;
  width: 16px;
  height: 16px;
}
.cg-evs__count {
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 10px;
  background: color-mix(in oklab, currentColor 14%, transparent);
  font: 600 13px/1 var(--evs-mono);
  font-variant-numeric: tabular-nums;
}
.cg-evs__star path {
  fill: transparent;
  stroke: currentColor;
  stroke-width: 1.8;
  transition: fill 0.15s;
}
.cg-evs__mine[aria-pressed='true'] .cg-evs__star path,
.cg-evs__save[aria-pressed='true'] .cg-evs__star path {
  fill: currentColor;
}

/* Day panel */
.cg-evs__panel {
  min-width: 0;
  border-radius: 10px;
}
.cg-evs__dayhead {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 14px;
  margin: 0 0 6px;
  font-family: var(--evs-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
}
.cg-evs__dayhead span {
  color: var(--evs-muted);
  font: 500 13px/1.4 var(--evs-mono);
  letter-spacing: 0;
}
.cg-evs__slots {
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-evs__slot-wrap {
  border-radius: 10px;
  scroll-margin: 24px;
}
.cg-evs__slot {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 20px;
  padding: 18px 0;
  border-top: 1px solid var(--evs-border);
}
.cg-evs__slot-wrap:first-child .cg-evs__slot {
  border-top: 0;
}
.cg-evs__at {
  display: grid;
  align-content: start;
  gap: 4px;
  margin: 0;
  padding-top: 2px;
}
.cg-evs__at time {
  font-family: var(--evs-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.cg-evs__at span {
  color: var(--evs-muted);
  font: 500 13px/1.3 var(--evs-mono);
}
/* A session with its slot to itself has room for its title on one line. */
.cg-evs__list > .cg-evs__session:only-child {
  grid-column: 1 / -1;
  max-width: 640px;
}
.cg-evs__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 12px;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Session */
.cg-evs__session {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 76px;
  min-width: 0;
  overflow: clip;
  border: 1px solid var(--evs-border);
  border-radius: 10px;
  background: var(--evs-bg);
  transition: border-color 0.2s;
}
.cg-evs__session[data-starred] {
  border-color: var(--evs-control);
  box-shadow: inset 2px 0 0 var(--evs-accent);
}
.cg-evs__session[data-live] {
  border-color: var(--evs-fg);
}
.cg-evs__session[data-past] .cg-evs__name {
  color: var(--evs-muted);
}
.cg-evs__body {
  display: grid;
  align-content: start;
  gap: 8px;
  min-width: 0;
  padding: 16px 16px 14px 18px;
}
.cg-evs__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin: 0;
  color: var(--evs-muted);
  font: 500 13px/1.4 var(--evs-mono);
}
.cg-evs__track {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--evs-fg);
  font: 600 13px/1.3 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.cg-evs__room {
  overflow-wrap: anywhere;
}
.cg-evs__live,
.cg-evs__ended {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border-radius: 10px;
  font: 600 13px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-evs__live {
  background: var(--evs-accent);
  color: var(--cg-on-accent, oklch(from var(--evs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
.cg-evs__live::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.cg-evs__ended {
  border: 1px solid var(--evs-border);
}
.cg-evs__name {
  margin: 0;
  font-family: var(--evs-display);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
  text-wrap: pretty;
}
.cg-evs__expand {
  justify-self: start;
  min-height: 32px;
  padding: 4px 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--evs-muted);
  font-size: 14px;
  line-height: 1.4;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.cg-evs__expand:hover {
  color: var(--evs-fg);
}
.cg-evs__more {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-evs__more > div {
  display: grid;
  gap: 10px;
  min-height: 0;
  overflow: hidden;
}
.cg-evs__more[aria-hidden='false'] {
  grid-template-rows: 1fr;
}
.cg-evs__people {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
}
.cg-evs__people li {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  font-size: 13.5px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-evs__people li > span:last-child {
  display: grid;
  min-width: 0;
}
.cg-evs__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--evs-border);
  border-radius: 50%;
  background: var(--evs-hover);
  font: 600 13px/1 var(--evs-mono);
}
.cg-evs__role {
  color: var(--evs-muted);
  font-size: 13px;
}
.cg-evs__desc {
  margin: 0;
  color: var(--evs-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-evs__clash {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 2px 0 0;
  padding: 8px 10px;
  border: 1px solid var(--evs-border);
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-evs__clash svg {
  flex: none;
  margin-top: 1px;
  color: var(--evs-warn);
}

/* Save column */
.cg-evs__stub {
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  align-items: end;
  gap: 8px;
  padding: 14px 8px 12px;
  border-left: 1px solid var(--evs-border);
}
.cg-evs__dur {
  align-self: start;
  color: var(--evs-muted);
  font: 500 13px/1.3 var(--evs-mono);
  text-align: center;
}
.cg-evs__save {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 3px;
  width: 58px;
  min-height: 60px;
  padding: 8px 0 6px;
  border: 1px solid var(--evs-control);
  border-radius: 10px;
  background: transparent;
  color: var(--evs-fg);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.cg-evs__save:hover {
  border-color: var(--evs-fg);
}
.cg-evs__save[aria-pressed='true'] {
  border-color: var(--evs-fg);
  background: var(--evs-fg);
  color: var(--evs-bg);
}
.cg-evs__save .cg-evs__star {
  width: 20px;
  height: 20px;
}
.cg-evs__save[aria-pressed='true'] .cg-evs__star {
  color: var(--evs-accent);
}
.cg-evs__hole,
.cg-evs__chad {
  display: none;
}
.cg-evs__save-text {
  line-height: 1.2;
}

/* Breaks and now */
.cg-evs__break {
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  gap: 14px;
  min-height: 44px;
  color: var(--evs-muted);
}
.cg-evs__break-rule {
  flex: 1 1 12px;
  min-width: 12px;
  border-top: 1px solid var(--evs-border);
}
.cg-evs__break-text {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px 10px;
  min-width: 0;
  text-align: center;
  overflow-wrap: anywhere;
}
.cg-evs__break-text strong {
  color: var(--evs-fg);
  font-size: 14px;
  font-weight: 600;
}
.cg-evs__break-text span {
  font: 500 13px/1.5 var(--evs-mono);
}
.cg-evs__now {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 8px 0;
}
.cg-evs__now-tag {
  display: inline-flex;
  flex: none;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 10px;
  background: var(--evs-accent);
  color: var(--cg-on-accent, oklch(from var(--evs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: 600 13px/1.3 var(--evs-mono);
}
.cg-evs__now-line {
  flex: 1;
  height: 1px;
  background: var(--evs-accent);
}
.cg-evs__empty {
  margin: 0;
  color: var(--evs-muted);
  font-size: 15px;
  line-height: 1.55;
}
.cg-evs__none {
  display: grid;
  justify-items: start;
  gap: 14px;
  margin-top: 14px;
  padding: 24px;
  border: 1px solid var(--evs-border);
  border-radius: 10px;
}
.cg-evs__none p {
  margin: 0;
  color: var(--evs-muted);
  font-size: 15px;
  line-height: 1.55;
}
.cg-evs__tz {
  margin: 20px 0 0;
  color: var(--evs-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-evs__sr {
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

@container (max-width: 560px) {
  .cg-evs__slot {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .cg-evs__at {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    padding-top: 0;
  }
  .cg-evs__at time {
    font-size: 20px;
  }
  .cg-evs__session {
    grid-template-columns: minmax(0, 1fr) 70px;
  }
  .cg-evs__body {
    padding: 14px 12px 12px 14px;
  }
  .cg-evs__mine {
    justify-content: center;
    width: 100%;
  }
  .cg-evs__stops button:nth-child(even):not([data-current]):not([data-on]) .cg-evs__stop-time {
    visibility: hidden;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-evs *,
  .cg-evs *::before {
    transition: none !important;
  }
}

@media (forced-colors: active) {
  .cg-evs__eyebrow::before,
  .cg-evs__tick,
  .cg-evs__now-line {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-evs__session[data-starred] {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
  .cg-evs__day[aria-selected='true'] .cg-evs__ticket,
  .cg-evs__chip[aria-pressed='true'],
  .cg-evs__mine[aria-pressed='true'],
  .cg-evs__save[aria-pressed='true'],
  .cg-evs__live,
  .cg-evs__now-tag {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='event-schedule'] {
  --m-a: var(--evs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='event-schedule'][data-theme='light'] {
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
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
[data-mech='event-schedule'] [data-m~='key'][aria-selected='true'] * {
  border-color: transparent;
  background: transparent;
  color: inherit;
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