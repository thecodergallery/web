var e=`.cg-stb {
  --stb-accent: var(--cg-accent, var(--stb-accent-prop, #a9c1d9));
  --stb-focus: var(--cg-focus, var(--stb-strong));
  --stb-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --stb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --stb-c: var(--stb-muted);
  --stb-h: 1;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  padding: clamp(20px, 4.5vw, 48px);
  border: 1px solid var(--stb-border);
  border-radius: 24px;
  background: var(--stb-bg);
  color: var(--stb-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-stb[data-theme='dark'] {
  --stb-bg: var(--cg-card, #0f1216);
  --stb-fg: var(--cg-card-fg, var(--cg-fg, #e8edf2));
  --stb-muted: var(--cg-muted, #9aa6b2);
  --stb-border: var(--cg-border, #232a32);
  --stb-strong: var(--cg-accent-text, var(--stb-accent));
  --stb-raised: color-mix(in oklab, var(--stb-fg) 5%, var(--stb-bg));
  --stb-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.8);
  --stb-ok: #3ccf8e;
  --stb-deg: #e3c546;
  --stb-part: #ff9a4d;
  --stb-major: #ff6b6b;
  --stb-maint: #63a9ff;
}
.cg-stb[data-theme='light'] {
  --stb-bg: var(--cg-card, #ffffff);
  --stb-fg: var(--cg-card-fg, var(--cg-fg, #121820));
  --stb-muted: var(--cg-muted, #55616e);
  --stb-border: var(--cg-border, #dfe5eb);
  --stb-strong: var(--cg-accent-text, color-mix(in oklab, var(--stb-accent) 55%, #0b1520));
  --stb-raised: var(--stb-bg);
  --stb-shadow: 0 18px 40px -20px rgb(20 40 60 / 0.35);
  --stb-ok: #12804f;
  --stb-deg: #8a6a00;
  --stb-part: #b0500c;
  --stb-major: #c62828;
  --stb-maint: #1f63c6;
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
.cg-stb::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(70% 260px at 0% 0%, color-mix(in oklab, var(--stb-accent) 15%, transparent), transparent 72%),
    repeating-linear-gradient(0deg, color-mix(in oklab, var(--stb-accent) 5%, transparent) 0 1px, transparent 1px 6px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 300px);
  mask-image: linear-gradient(to bottom, #000, transparent 300px);
  pointer-events: none;
}
.cg-stb[data-decoration='none']::before {
  display: none;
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
  color: var(--stb-strong);
  font: 600 12px/1.3 var(--stb-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.cg-stb__note {
  padding: 3px 10px;
  border: 1px solid var(--stb-border);
  border-radius: 999px;
  color: var(--stb-muted);
  font-size: 12px;
  line-height: 1.4;
}
.cg-stb__title {
  margin: 0;
  font-family: var(--stb-display);
  font-size: clamp(28px, 4.6cqi, 44px);
  font-weight: 650;
  line-height: 1.08;
  letter-spacing: -0.02em;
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
  margin-bottom: 28px;
  padding: 16px 18px;
  border: 1px solid color-mix(in oklab, var(--stb-c) 45%, var(--stb-border));
  border-radius: 16px;
  background: color-mix(in oklab, var(--stb-c) 12%, var(--stb-bg));
}
.cg-stb__banner-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--stb-bg);
  color: var(--stb-c);
}
.cg-stb__banner-icon svg {
  width: 24px;
  height: 24px;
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
  font-size: 19px;
  font-weight: 650;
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
  font: 500 12px/1.3 var(--stb-mono);
  font-variant-numeric: tabular-nums;
}
.cg-stb__axis-narrow {
  display: none;
}
.cg-stb__axis-line {
  flex: 1;
  min-width: 12px;
  border-top: 1px dashed var(--stb-border);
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
  font-size: 16px;
  font-weight: 620;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-stb__pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px 4px 8px;
  border: 1px solid color-mix(in oklab, var(--stb-c) 40%, var(--stb-border));
  border-radius: 999px;
  background: color-mix(in oklab, var(--stb-c) 12%, var(--stb-bg));
  color: var(--stb-fg);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
}
.cg-stb__pill svg,
.cg-stb__tip-status svg,
.cg-stb__legend svg {
  flex: none;
  color: var(--stb-c);
}
.cg-stb__uptime {
  color: var(--stb-muted);
  font: 500 12.5px/1.4 var(--stb-mono);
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
  border-radius: 2px;
  background: var(--stb-c);
  transition: transform 0.18s cubic-bezier(0.2, 0.9, 0.2, 1);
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
  border-radius: 12px;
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
  font: 500 12px/1.3 var(--stb-mono);
}
.cg-stb__tip-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 620;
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
  font-size: 12.5px;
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
  border-radius: 2px;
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
  color: var(--stb-muted);
  font: 600 12px/1.3 var(--stb-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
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
  border: 1.5px solid var(--stb-c);
  border-radius: 50%;
  background: var(--stb-bg);
  color: var(--stb-c);
}
.cg-stb__inc[data-ongoing] .cg-stb__inc-node {
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--stb-c) 22%, transparent);
}
.cg-stb__inc-body {
  display: grid;
  gap: 6px;
  min-width: 0;
}
.cg-stb__inc-name {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 620;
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
  font-weight: 600;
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
  .cg-stb::before {
    display: none;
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
`;export{e as default};