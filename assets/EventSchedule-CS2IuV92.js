var e=`.cg-evs {
  --evs-accent: var(--cg-accent, var(--evs-accent-prop, #7c86ff));
  --evs-focus: var(--cg-focus, var(--evs-strong));
  --evs-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --evs-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --evs-tone: var(--evs-accent);
  --evs-glow: color-mix(in oklab, var(--evs-accent) 70%, transparent);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  padding: clamp(20px, 4.5vw, 56px);
  border: 1px solid var(--evs-border);
  border-radius: 28px;
  background: var(--evs-bg);
  color: var(--evs-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-evs[data-theme='dark'] {
  --evs-bg: var(--cg-bg, #0d0e1a);
  --evs-fg: var(--cg-fg, #eceefe);
  --evs-card: var(--cg-card, #151730);
  --evs-card-fg: var(--cg-card-fg, var(--cg-fg, #eceefe));
  --evs-muted: var(--cg-muted, #a3a8c9);
  --evs-border: var(--cg-border, #262a4a);
  --evs-control: #6c72aa;
  --evs-strong: var(--cg-accent-text, var(--evs-accent));
  --evs-fill: var(--evs-accent);
  --evs-on-fill: var(--cg-ink, #0d0e1a);
  --evs-warn: #f7c948;
  --evs-t0: var(--evs-accent);
  --evs-t1: #f7c948;
  --evs-t2: #5fd4c4;
  --evs-t3: #ff8a9a;
  --evs-t4: #b7e36b;
  --evs-t5: #d9a6ff;
}
.cg-evs[data-theme='light'] {
  --evs-bg: var(--cg-bg, #f7f7fc);
  --evs-fg: var(--cg-fg, #14162b);
  --evs-card: var(--cg-card, #ffffff);
  --evs-card-fg: var(--cg-card-fg, var(--cg-fg, #14162b));
  --evs-muted: var(--cg-muted, #55597a);
  --evs-border: var(--cg-border, #dcdff0);
  --evs-control: #7d82aa;
  --evs-strong: var(--cg-accent-text, color-mix(in oklab, var(--evs-accent) 60%, #10125a));
  --evs-fill: var(--evs-strong);
  --evs-on-fill: var(--cg-paper, #ffffff);
  --evs-warn: #8a6100;
  --evs-t0: var(--evs-strong);
  --evs-t1: #8a6100;
  --evs-t2: #0f7c6e;
  --evs-t3: #c2334d;
  --evs-t4: #4f7a12;
  --evs-t5: #8a3fc4;
}
.cg-evs [data-tone='0'] {
  --evs-tone: var(--evs-t0);
}
.cg-evs [data-tone='1'] {
  --evs-tone: var(--evs-t1);
}
.cg-evs [data-tone='2'] {
  --evs-tone: var(--evs-t2);
}
.cg-evs [data-tone='3'] {
  --evs-tone: var(--evs-t3);
}
.cg-evs [data-tone='4'] {
  --evs-tone: var(--evs-t4);
}
.cg-evs [data-tone='5'] {
  --evs-tone: var(--evs-t5);
}
.cg-evs::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(55% 360px at 100% 0%, color-mix(in oklab, var(--evs-accent) 24%, transparent), transparent 70%),
    radial-gradient(40% 260px at 0% 100%, color-mix(in oklab, var(--evs-accent) 10%, transparent), transparent 70%);
  pointer-events: none;
}
.cg-evs[data-decoration='none'] {
  --evs-glow: transparent;
}
.cg-evs[data-decoration='none']::before {
  display: none;
}
.cg-evs button {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.cg-evs button:focus-visible,
.cg-evs__panel:focus-visible {
  outline: 2px solid var(--evs-focus);
  outline-offset: 2px;
}

/* Heading */
.cg-evs__head {
  display: grid;
  gap: 12px;
  max-width: 760px;
  margin-bottom: 28px;
}
.cg-evs__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.cg-evs__eyebrow {
  color: var(--evs-strong);
  font: 600 12px/1.3 var(--evs-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-evs__note {
  padding: 3px 10px;
  border: 1px solid var(--evs-border);
  border-radius: 999px;
  color: var(--evs-muted);
  font-size: 12px;
  line-height: 1.4;
}
.cg-evs__title {
  margin: 0;
  font-family: var(--evs-display);
  font-size: clamp(32px, 6.2cqi, 64px);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.03em;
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

/* Day tabs: ticket stubs */
.cg-evs__days {
  display: flex;
  gap: 10px;
  margin: 0 -4px 18px;
  padding: 6px 4px 10px;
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
  border-radius: 14px;
  background: none;
  color: var(--evs-card-fg);
  cursor: pointer;
}
.cg-evs__ticket {
  display: grid;
  justify-items: start;
  gap: 1px;
  height: 100%;
  box-sizing: border-box;
  padding: 12px 20px 12px 18px;
  border-radius: 14px;
  background: var(--evs-card);
  box-shadow: inset 0 -3px 0 var(--evs-border);
  text-align: left;
  -webkit-mask:
    radial-gradient(circle 7px at 0 50%, #0000 96%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle 7px at 100% 50%, #0000 96%, #000) right / 51% 100% no-repeat;
  mask:
    radial-gradient(circle 7px at 0 50%, #0000 96%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle 7px at 100% 50%, #0000 96%, #000) right / 51% 100% no-repeat;
  transition: background-color 0.2s, transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-evs__day:hover .cg-evs__ticket {
  background: color-mix(in oklab, var(--evs-accent) 14%, var(--evs-card));
}
.cg-evs__day[aria-selected='true'] .cg-evs__ticket {
  box-shadow: none;
  background: var(--evs-fill);
  color: var(--evs-on-fill);
  transform: translateY(-3px);
}
.cg-evs__wd {
  font: 600 12px/1.3 var(--evs-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-evs__dn {
  font-family: var(--evs-display);
  font-size: 34px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.cg-evs__mo {
  font-size: 13px;
  font-weight: 600;
}
.cg-evs__dl {
  margin-top: 4px;
  color: var(--evs-muted);
  font-size: 12px;
}
.cg-evs__dstar {
  color: var(--evs-strong);
  font: 600 11.5px/1.3 var(--evs-mono);
}
.cg-evs__day[aria-selected='true'] .cg-evs__dl,
.cg-evs__day[aria-selected='true'] .cg-evs__dstar {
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
  box-sizing: border-box;
  min-height: 44px;
  max-width: 100%;
  padding: 0 16px;
  border: 1px solid var(--evs-control);
  border-radius: 999px;
  background: transparent;
  color: var(--evs-fg);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}
.cg-evs__chip .cg-evs__glyph {
  flex: none;
  color: var(--evs-tone);
}
.cg-evs__chip:hover,
.cg-evs__mine:hover {
  border-color: var(--evs-strong);
}
.cg-evs__chip[aria-pressed='true'],
.cg-evs__mine[aria-pressed='true'] {
  border-color: var(--evs-fill);
  background: var(--evs-fill);
  color: var(--evs-on-fill);
}
.cg-evs__chip[aria-pressed='true'] .cg-evs__glyph {
  color: inherit;
}
.cg-evs__mine .cg-evs__star {
  flex: none;
  width: 18px;
  height: 18px;
}
.cg-evs__mine[aria-pressed='true'] .cg-evs__star path {
  fill: currentColor;
}
.cg-evs__count {
  display: inline-grid;
  place-items: center;
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  box-sizing: border-box;
  border-radius: 999px;
  background: color-mix(in oklab, currentColor 16%, transparent);
  font: 700 12.5px/1 var(--evs-mono);
  font-variant-numeric: tabular-nums;
}

/* Day panel */
.cg-evs__panel {
  min-width: 0;
  border-radius: 12px;
}
.cg-evs__dayhead {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 14px;
  margin: 0 0 6px;
  font-family: var(--evs-display);
  font-size: 22px;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.01em;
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
.cg-evs__slot {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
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
  padding-top: 4px;
}
.cg-evs__at time {
  font-family: var(--evs-display);
  font-size: 26px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.cg-evs__at span {
  color: var(--evs-muted);
  font: 500 12px/1.3 var(--evs-mono);
}
.cg-evs__list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
}

/* Session ticket */
.cg-evs__session {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 80px;
  min-width: 0;
  overflow: clip;
  border: 1px solid var(--evs-border);
  border-left: 4px solid var(--evs-tone);
  border-radius: 16px;
  background: var(--evs-card);
  color: var(--evs-card-fg);
  transition: border-color 0.25s, box-shadow 0.25s;
}
.cg-evs__session[data-starred] {
  border-color: color-mix(in oklab, var(--evs-accent) 60%, var(--evs-border));
  border-left-color: var(--evs-tone);
  box-shadow: 0 14px 34px -22px var(--evs-glow);
}
.cg-evs__session[data-live] {
  outline: 2px solid var(--evs-fill);
  outline-offset: 1px;
}
.cg-evs__body {
  display: grid;
  align-content: start;
  gap: 9px;
  min-width: 0;
  padding: 16px 16px 16px 18px;
}
.cg-evs__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin: 0;
  color: var(--evs-muted);
  font: 500 12.5px/1.4 var(--evs-mono);
}
.cg-evs__track {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--evs-card-fg);
  font: 650 12.5px/1.3 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.cg-evs__track .cg-evs__glyph {
  flex: none;
  color: var(--evs-tone);
}
.cg-evs__room {
  overflow-wrap: anywhere;
}
.cg-evs__live,
.cg-evs__ended {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 9px;
  border-radius: 999px;
  font: 700 11px/1.4 var(--evs-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.cg-evs__live {
  background: var(--evs-fill);
  color: var(--evs-on-fill);
}
.cg-evs__live::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.cg-evs__ended {
  border: 1px dashed var(--evs-muted);
}
.cg-evs__name {
  margin: 0;
  font-family: var(--evs-display);
  font-size: 17.5px;
  font-weight: 640;
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
  text-wrap: pretty;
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
.cg-evs__people strong {
  font-weight: 600;
}
.cg-evs__avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 30px;
  height: 30px;
  box-sizing: border-box;
  border: 1px solid color-mix(in oklab, var(--evs-tone) 55%, var(--evs-card));
  border-radius: 50%;
  background: color-mix(in oklab, var(--evs-tone) 20%, var(--evs-card));
  font: 700 11px/1 var(--evs-mono);
  text-transform: uppercase;
}
.cg-evs__role {
  color: var(--evs-muted);
  font-size: 12px;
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
  border: 1px solid color-mix(in oklab, var(--evs-warn) 55%, var(--evs-border));
  border-radius: 10px;
  background: color-mix(in oklab, var(--evs-warn) 12%, var(--evs-card));
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-evs__clash svg {
  flex: none;
  margin-top: 1px;
  color: var(--evs-warn);
}

/* The stub: perforated edge, punch button */
.cg-evs__stub {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  align-items: end;
  gap: 8px;
  padding: 14px 8px 12px;
  border-left: 2px dashed color-mix(in oklab, var(--evs-muted) 45%, var(--evs-card));
  background: color-mix(in oklab, var(--evs-card-fg) 3%, var(--evs-card));
  transition: background-color 0.3s;
}
.cg-evs__stub::before,
.cg-evs__stub::after {
  content: '';
  position: absolute;
  left: -10px;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border: 1px solid var(--evs-border);
  border-radius: 50%;
  background: var(--evs-bg);
}
.cg-evs__stub::before {
  top: -9px;
}
.cg-evs__stub::after {
  bottom: -9px;
}
.cg-evs__session[data-starred] .cg-evs__stub {
  background: color-mix(in oklab, var(--evs-accent) 15%, var(--evs-card));
}
.cg-evs__dur {
  align-self: start;
  color: var(--evs-muted);
  font: 500 11.5px/1.3 var(--evs-mono);
  text-align: center;
}
.cg-evs__save {
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 3px;
  box-sizing: border-box;
  width: 60px;
  min-height: 64px;
  padding: 8px 0 6px;
  border: 1px solid var(--evs-control);
  border-radius: 14px;
  background: var(--evs-card);
  color: var(--evs-card-fg);
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;
  transition: background-color 0.25s, color 0.25s, border-color 0.25s;
}
.cg-evs__save:hover {
  border-color: var(--evs-strong);
}
.cg-evs__save[aria-pressed='true'] {
  border-color: var(--evs-fill);
  background: var(--evs-fill);
  color: var(--evs-on-fill);
}
.cg-evs__star path {
  fill: transparent;
  stroke: currentColor;
  stroke-width: 1.8;
  transition: fill 0.25s;
}
.cg-evs__save .cg-evs__star {
  transition: transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
}
.cg-evs__save[aria-pressed='true'] .cg-evs__star {
  transform: rotate(144deg);
}
.cg-evs__save[aria-pressed='true'] .cg-evs__star path {
  fill: currentColor;
}
.cg-evs__hole {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 11px;
  height: 11px;
  box-sizing: border-box;
  border: 1.5px dashed color-mix(in oklab, var(--evs-muted) 70%, transparent);
  border-radius: 50%;
  transform: scale(0.8);
  transition: transform 0.4s cubic-bezier(0.3, 1.8, 0.5, 1);
}
.cg-evs__save[aria-pressed='true'] .cg-evs__hole {
  border: 1.5px solid color-mix(in oklab, var(--evs-on-fill) 45%, transparent);
  background: var(--evs-bg);
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.45);
  transform: scale(1);
}
.cg-evs__chad {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: transparent;
}
.cg-evs__save[aria-pressed='true'] .cg-evs__chad {
  background: var(--evs-card);
  opacity: 0;
  transform: translate(4px, 34px) rotate(150deg) scale(0.9);
  transition:
    transform 0.65s cubic-bezier(0.45, 0, 0.85, 0.5),
    opacity 0.65s ease-in;
}
.cg-evs__save-text {
  line-height: 1.2;
}

/* Breaks and the now line */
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
  border-top: 1px dashed var(--evs-control);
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
  font: 500 12.5px/1.5 var(--evs-mono);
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
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--evs-fill);
  color: var(--evs-on-fill);
  font: 700 12px/1.3 var(--evs-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.cg-evs__now-line {
  flex: 1;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--evs-fill), color-mix(in oklab, var(--evs-fill) 0%, transparent));
}

/* Empty states and footnotes */
.cg-evs__empty,
.cg-evs__none p {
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
  border: 1px dashed var(--evs-control);
  border-radius: 16px;
}
.cg-evs__tz {
  margin: 20px 0 0;
  color: var(--evs-muted);
  font-size: 12.5px;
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
    font-size: 22px;
  }
  .cg-evs__session {
    grid-template-columns: minmax(0, 1fr) 72px;
  }
  .cg-evs__body {
    padding: 14px 12px 14px 14px;
  }
  .cg-evs__mine {
    width: 100%;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-evs__ticket,
  .cg-evs__chip,
  .cg-evs__mine,
  .cg-evs__session,
  .cg-evs__stub,
  .cg-evs__save,
  .cg-evs__save .cg-evs__star,
  .cg-evs__star path,
  .cg-evs__hole,
  .cg-evs__save[aria-pressed='true'] .cg-evs__chad {
    transition: none;
  }
  .cg-evs__day[aria-selected='true'] .cg-evs__ticket,
  .cg-evs__save[aria-pressed='true'] .cg-evs__star {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-evs::before,
  .cg-evs__chad,
  .cg-evs__stub::before,
  .cg-evs__stub::after {
    display: none;
  }
  .cg-evs__ticket {
    -webkit-mask: none;
    mask: none;
    border: 1px solid CanvasText;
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
  .cg-evs__session {
    border-left-width: 4px;
  }
  .cg-evs__glyph,
  .cg-evs__clash svg {
    color: CanvasText;
  }
  .cg-evs__chip[aria-pressed='true'] .cg-evs__glyph {
    color: HighlightText;
  }
  .cg-evs__hole {
    border-color: CanvasText;
  }
  .cg-evs__now-line {
    background: CanvasText;
  }
}

.cg-evs:has(canvas){--evs-t0:var(--evs-strong);--evs-t1:color-mix(in srgb,var(--evs-secondary),var(--evs-fg) 36%);--evs-t2:var(--evs-strong);--evs-t3:var(--evs-t1)}
.cg-evs[data-theme=dark]:has(canvas){--evs-bg:var(--cg-bg,#101115);--evs-card:var(--cg-card,#1a1b21);--evs-border:var(--cg-border,#35363e);--evs-muted:var(--cg-muted,#bcbcc7)}
.cg-evs:has(canvas) .cg-evs__head{max-width:none;gap:9px;margin-bottom:6px}
.cg-evs:has(canvas) .cg-evs__title{font-size:clamp(42px,7cqi,100px);letter-spacing:-.065em;font-weight:550}
.cg-evs__signal{position:relative;overflow-x:auto;scrollbar-width:thin}
.cg-evs__art{display:block;width:100%;height:clamp(145px,19cqi,260px);color:var(--evs-strong)}
.cg-evs__stops{position:absolute;inset:0;display:flex}
.cg-evs__stops button{flex:1;min-width:0;border:0;background:none;display:flex;align-items:flex-end;justify-content:center;padding:0 0 4px;color:var(--evs-fg);cursor:pointer}
.cg-evs__stops button span{background:var(--evs-bg);font:500 clamp(10px,1.2cqi,15px) var(--evs-mono);padding:3px;border-radius:4px}
.cg-evs__stops button:is(:hover,[data-current]) span,.cg-evs__readout strong{color:var(--evs-strong)}
.cg-evs__readout{margin:12px 0 22px;font-size:14px;min-height:1.6em;color:var(--evs-muted);overflow-wrap:anywhere}
.cg-evs__readout strong{margin-right:10px}
.cg-evs:has(canvas) .cg-evs__ticket{mask:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap;box-shadow:none;padding:12px;border-radius:8px}
.cg-evs:has(canvas) .cg-evs__dn{font-size:22px}
.cg-evs:has(canvas) .cg-evs__day{flex:1;min-width:94px}
.cg-evs__expand{cursor:pointer;text-align:left;background:none;border:none;padding:8px 0;color:var(--evs-muted);font-size:14px;overflow-wrap:anywhere}
.cg-evs__more{display:grid;grid-template-rows:0fr}
.cg-evs__more>div{overflow:hidden;min-height:0}
.cg-evs__more[aria-hidden=false]{grid-template-rows:1fr}
.cg-evs:has(canvas) .cg-evs__slot-wrap{position:relative;padding-left:22px;border-left:1px solid var(--evs-border)}
.cg-evs:has(canvas) .cg-evs__slot-wrap:before{content:'';position:absolute;top:30px;left:-5px;border-radius:50%;width:9px;height:9px;background:var(--evs-strong);box-shadow:0 0 14px var(--evs-glow)}
.cg-evs:has(canvas) .cg-evs__slot-wrap:focus{outline:2px solid var(--evs-strong);outline-offset:3px}
@container(max-width:560px){.cg-evs__stops button:nth-child(even):not([data-current]) span{visibility:hidden}.cg-evs__stops button span{font-size:10px}.cg-evs:has(canvas) .cg-evs__ticket{gap:4px;padding:8px}.cg-evs:has(canvas) .cg-evs__slot-wrap{padding-left:12px}}
@media(prefers-reduced-motion:no-preference){
.cg-evs:has(canvas) button{transition:transform .42s cubic-bezier(.19,1.55,.32,1)}
.cg-evs:has(canvas) button:hover{transform:translateY(-2px)}
.cg-evs:has(canvas) button:active{transform:scale(.95)}
.cg-evs__more{transition:grid-template-rows .46s cubic-bezier(.18,1.12,.4,1)}
.cg-evs:has(canvas) .cg-evs__session{animation:evs-arrive .45s cubic-bezier(.2,1.35,.35,1)}
@keyframes evs-arrive{from{opacity:0;transform:translateY(10px)}}}
.cg-evs:has(canvas) .cg-evs__list{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}.cg-evs__art{mask-image:linear-gradient(transparent,#000 14% 86%,transparent)}.cg-evs__signal .cg-evs__stops button span{visibility:visible}.cg-evs__stops button:focus-visible{outline-offset:-3px}.cg-evs__signal .cg-evs__stops button{overflow:hidden}
`;export{e as default};