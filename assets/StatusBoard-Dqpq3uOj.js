var e=`/* Status Board: flat black and white. Healthy days are neutral; only problem days carry a status colour,
   and the accent marks maintenance and small details. */
.cg-stb {
  --stb-accent: var(--cg-accent, var(--stb-accent-prop, #ff5a1f));
  --stb-focus: var(--cg-focus, var(--stb-fg));
  --stb-display: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  --stb-mono: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --stb-c: var(--stb-muted);
  --stb-h: 1;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  background: var(--stb-bg);
  color: var(--stb-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-stb[data-theme='dark'] {
  --stb-bg: var(--cg-bg, #0b0b0c);
  --stb-fg: var(--cg-fg, #f4f4f5);
  --stb-muted: var(--cg-muted, #a3a3ab);
  --stb-border: var(--cg-border, #2f2f35);
  --stb-raised: #141414;
  --stb-tint: rgb(255 255 255 / 0.04);
  --stb-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  --stb-ok: #5a5a5a;
  --stb-deg: #d4a72c;
  --stb-part: #e07b39;
  --stb-major: #e5484d;
  --stb-maint: var(--stb-accent);
}
.cg-stb[data-theme='light'] {
  --stb-bg: var(--cg-bg, #f0f0ef);
  --stb-fg: var(--cg-fg, #101011);
  --stb-muted: var(--cg-muted, #57575c);
  --stb-border: var(--cg-border, #d2d2d1);
  --stb-raised: #ffffff;
  --stb-tint: rgb(0 0 0 / 0.035);
  --stb-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  --stb-ok: #b0b0b0;
  --stb-deg: #946800;
  --stb-part: #b35309;
  --stb-major: #c5282d;
  --stb-maint: var(--stb-accent);
}
.cg-stb [data-status='operational'] {
  --stb-c: var(--stb-ok);
  --stb-h: 1;
}
.cg-stb [data-status='degraded'] {
  --stb-c: var(--stb-deg);
  --stb-h: 0.72;
}
.cg-stb [data-status='partial'] {
  --stb-c: var(--stb-part);
  --stb-h: 0.5;
}
.cg-stb [data-status='major'] {
  --stb-c: var(--stb-major);
  --stb-h: 0.28;
}
.cg-stb [data-status='maintenance'] {
  --stb-c: var(--stb-maint);
  --stb-h: 1;
}
/* Heading */
.cg-stb__head {
  display: grid;
  gap: 10px;
  max-width: 680px;
  margin-bottom: 24px;
}
.cg-stb__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.cg-stb__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--stb-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-stb__eyebrow::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--stb-accent);
}
.cg-stb__note {
  padding: 2px 8px;
  border: 1px solid var(--stb-border);
  border-radius: 6px;
  color: var(--stb-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}
.cg-stb__title {
  margin: 0;
  font-family: var(--stb-display);
  font-size: var(--cg-title-size, clamp(2.2rem, 5.4cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.cg-stb__text {
  margin: 0;
  max-width: 60ch;
  color: var(--stb-muted);
  font-size: 15.5px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* Overall banner */
.cg-stb__banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  margin-bottom: 32px;
  padding: 16px 18px;
  border: 1px solid var(--stb-border);
  border-radius: 10px;
}
.cg-stb__banner-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border: 1px solid var(--stb-border);
  border-radius: 50%;
  background: var(--stb-bg);
  color: var(--stb-c);
}
.cg-stb__banner-icon svg {
  width: 20px;
  height: 20px;
}
.cg-stb__banner[data-status='operational'] .cg-stb__banner-icon {
  color: var(--stb-fg);
}
.cg-stb__banner-text {
  display: grid;
  gap: 2px;
  flex: 1 1 14em;
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
}
.cg-stb__banner-text strong {
  font-family: var(--stb-display);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.3;
}
.cg-stb__banner-text span,
.cg-stb__asof {
  color: var(--stb-muted);
  font-size: 13.5px;
  line-height: 1.4;
}
.cg-stb__asof {
  margin: 0;
  font-variant-numeric: tabular-nums;
}

/* Day axis */
.cg-stb__axis {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
  color: var(--stb-muted);
  font-size: 13px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.cg-stb__axis-narrow {
  display: none;
}
.cg-stb__axis-line {
  flex: 1;
  min-width: 12px;
  border-top: 1px solid var(--stb-border);
}

/* Services. Day bars are bare spans (children of the slider) to keep the HTML small. */
.cg-stb__services {
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-stb__row {
  display: grid;
  gap: 8px;
  min-width: 0;
  padding: 16px 0 14px;
  border-bottom: 1px solid var(--stb-border);
}
.cg-stb__row-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  min-width: 0;
}
.cg-stb__name {
  flex: 1 1 12ch;
  min-width: 0;
  margin: 0;
  font-size: 15.5px;
  font-weight: 550;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-stb__pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px 3px 7px;
  border: 1px solid var(--stb-border);
  border-radius: 6px;
  color: var(--stb-fg);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.25;
}
.cg-stb__pill svg,
.cg-stb__tip-status svg,
.cg-stb__legend svg {
  flex: none;
  color: var(--stb-c);
}
.cg-stb__pill[data-status='operational'] svg,
.cg-stb__tip-status[data-status='operational'] svg {
  color: var(--stb-muted);
}
.cg-stb__uptime {
  color: var(--stb-muted);
  font-size: 13px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.cg-stb__desc {
  margin: -4px 0 0;
  color: var(--stb-muted);
  font-size: 13.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-stb__strip-wrap {
  position: relative;
  min-width: 0;
}
.cg-stb__strip {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  box-sizing: border-box;
  height: 44px;
  padding: 6px 0 4px;
  border-radius: 6px;
  cursor: default;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.cg-stb__strip:focus {
  outline: none;
}
.cg-stb__strip:focus-visible {
  outline: 2px solid var(--stb-focus);
  outline-offset: 3px;
}
.cg-stb__strip > span {
  flex: 1 1 0;
  min-width: 0;
  box-sizing: border-box;
  height: calc(var(--stb-h) * 100%);
  border-radius: 1px;
  background: var(--stb-c);
  transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-stb__strip > span[data-status='maintenance'] {
  background: repeating-linear-gradient(135deg, var(--stb-c) 0 2px, transparent 2px 4px);
  box-shadow: inset 0 0 0 1px var(--stb-c);
}
.cg-stb__strip > span[data-status='none'] {
  background: transparent;
  border: 1px dashed var(--stb-muted);
}
.cg-stb__strip > span[data-active] {
  outline: 2px solid var(--stb-fg);
  outline-offset: 1px;
  transform: translateY(-3px);
}
@container (width < 640px) {
  .cg-stb__strip {
    gap: 1.5px;
  }
  .cg-stb__strip > span:nth-last-child(n + 31) {
    display: none;
  }
  .cg-stb__axis-wide {
    display: none;
  }
  .cg-stb__axis-narrow {
    display: inline;
  }
}
.cg-stb__tip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 0;
  z-index: 5;
  display: grid;
  gap: 4px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(280px, 100%);
  padding: 10px 12px;
  border: 1px solid var(--stb-border);
  border-radius: 10px;
  background: var(--stb-raised);
  box-shadow: var(--stb-shadow);
  pointer-events: none;
}
.cg-stb__tip::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: var(--stb-arrow, 50%);
  width: 10px;
  height: 10px;
  border-right: 1px solid var(--stb-border);
  border-bottom: 1px solid var(--stb-border);
  background: var(--stb-raised);
  transform: translateX(-50%) rotate(45deg);
}
.cg-stb__tip-date {
  color: var(--stb-muted);
  font-size: 13px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.cg-stb__tip-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 550;
  line-height: 1.3;
}
.cg-stb__tip-uptime {
  color: var(--stb-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.cg-stb__tip-note {
  max-width: 34ch;
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-stb__help {
  margin: 12px 0 0;
  color: var(--stb-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-stb__legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
}
.cg-stb__legend li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--stb-muted);
  font-size: 13px;
  line-height: 1.3;
}
.cg-stb__legend-bar {
  flex: none;
  box-sizing: border-box;
  width: 6px;
  height: calc(var(--stb-h) * 18px);
  align-self: flex-end;
  margin-bottom: 1px;
  border-radius: 1px;
  background: var(--stb-c);
}
.cg-stb__legend-bar[data-status='maintenance'] {
  background: repeating-linear-gradient(135deg, var(--stb-c) 0 2px, transparent 2px 4px);
  box-shadow: inset 0 0 0 1px var(--stb-c);
}
.cg-stb__empty {
  margin: 0;
  padding: 18px 0;
  color: var(--stb-muted);
  font-size: 14.5px;
  line-height: 1.5;
}

/* Incidents */
.cg-stb__incidents {
  margin-top: 36px;
}
.cg-stb__inc-title {
  margin: 0 0 6px;
  color: var(--stb-fg);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}
.cg-stb__inc-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-stb__inc {
  position: relative;
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr);
  gap: 14px;
  padding: 14px 0;
}
.cg-stb__inc::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 14.5px;
  border-left: 1px solid var(--stb-border);
}
.cg-stb__inc:first-child::before {
  top: 22px;
}
.cg-stb__inc:last-child::before {
  bottom: calc(100% - 22px);
}
.cg-stb__inc:only-child::before {
  display: none;
}
.cg-stb__inc-node {
  position: relative;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  width: 30px;
  height: 30px;
  border: 1px solid var(--stb-border);
  border-radius: 50%;
  background: var(--stb-bg);
  color: var(--stb-c);
}
.cg-stb__inc[data-ongoing] .cg-stb__inc-node {
  border-color: var(--stb-c);
}
.cg-stb__inc-body {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.cg-stb__inc-name {
  margin: 4px 0 0;
  font-size: 15.5px;
  font-weight: 550;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-stb__inc-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin: 0;
}
.cg-stb__inc-state {
  color: var(--stb-muted);
  font-size: 13px;
  font-weight: 500;
}
.cg-stb__inc-when,
.cg-stb__inc-affects {
  margin: 0;
  color: var(--stb-muted);
  font-size: 13.5px;
  line-height: 1.45;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.cg-stb__inc-summary {
  margin: 0;
  max-width: 70ch;
  font-size: 14.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

@media (prefers-reduced-motion: reduce) {
  .cg-stb__strip > span {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-stb__eyebrow::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-stb__strip > span,
  .cg-stb__legend-bar {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-stb__strip > span[data-status='maintenance'],
  .cg-stb__legend-bar[data-status='maintenance'] {
    background: repeating-linear-gradient(135deg, CanvasText 0 2px, transparent 2px 4px);
    box-shadow: inset 0 0 0 1px CanvasText;
  }
  .cg-stb__strip > span[data-status='none'] {
    background: transparent;
    border-color: GrayText;
  }
  .cg-stb__strip > span[data-active] {
    outline-color: Highlight;
  }
  .cg-stb__inc::before {
    border-color: CanvasText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='status-board'] {
  --m-a: var(--stb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='status-board'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};