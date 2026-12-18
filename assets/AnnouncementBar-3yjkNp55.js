var e=`.announcement-bar {\r
  --ab-bg: var(--cg-bg, #1b1b18);\r
  --ab-fg: var(--cg-fg, #ece8df);\r
  --ab-muted: var(--cg-muted, rgba(236, 232, 223, 0.6));\r
  --ab-line: var(--cg-border, rgba(236, 232, 223, 0.12));\r
  --ab-ink: var(--cg-ink, #121210);\r
  display: grid;\r
  grid-template-rows: 1fr;\r
  container-type: inline-size;\r
  background: var(--ab-bg);\r
  color: var(--ab-fg);\r
  transition: grid-template-rows 0.45s cubic-bezier(0.65, 0, 0.25, 1);\r
}\r
\r
.announcement-bar[data-theme='light'] {\r
  --ab-bg: var(--cg-bg, #121210);\r
  --ab-fg: var(--cg-fg, #f4f1ea);\r
  --ab-muted: var(--cg-muted, rgba(244, 241, 234, 0.62));\r
  --ab-line: var(--cg-border, rgba(244, 241, 234, 0.14));\r
}\r
\r
.announcement-bar[data-closed] {\r
  grid-template-rows: 0fr;\r
}\r
\r
.announcement-bar__clip {\r
  min-height: 0;\r
  overflow: hidden;\r
  border-bottom: 1px solid var(--ab-line);\r
  transition: border-color 0.45s;\r
}\r
\r
.announcement-bar[data-closed] .announcement-bar__clip {\r
  border-bottom-color: transparent;\r
}\r
\r
.announcement-bar__inner {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  max-width: 1320px;\r
  min-height: 44px;\r
  margin: 0 auto;\r
  padding: 0 clamp(12px, 3cqi, 32px);\r
}\r
\r
.announcement-bar__track {\r
  display: grid;\r
  flex: 1;\r
  min-width: 0;\r
  overflow: hidden;\r
}\r
\r
.announcement-bar__message {\r
  grid-area: 1 / 1;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  min-width: 0;\r
  margin: 0;\r
  padding: 10px 0;\r
  font-size: 14px;\r
  line-height: 1.35;\r
  transition:\r
    transform 0.6s cubic-bezier(0.65, 0, 0.25, 1),\r
    opacity 0.6s;\r
}\r
\r
.announcement-bar__message[data-state='in'] {\r
  opacity: 0;\r
  transform: translateY(100%);\r
  pointer-events: none;\r
}\r
\r
.announcement-bar__message[data-state='out'] {\r
  opacity: 0;\r
  transform: translateY(-100%);\r
  pointer-events: none;\r
}\r
\r
.announcement-bar__tag {\r
  flex: none;\r
  padding: 3px 9px;\r
  border-radius: 999px;\r
  background: var(--ab-accent);\r
  color: var(--ab-ink);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
\r
.announcement-bar__text {\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.announcement-bar__link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  flex: none;\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--ab-fg) 68%,var(--ab-accent)));\r
  font-weight: 600;\r
  text-decoration: none;\r
  white-space: nowrap;\r
}\r
\r
.announcement-bar__arrow {\r
  transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);\r
}\r
\r
.announcement-bar__link:hover .announcement-bar__arrow {\r
  transform: translateX(4px);\r
}\r
\r
.announcement-bar__count {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  flex: none;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.announcement-bar__count-label {\r
  margin-right: 4px;\r
  color: var(--ab-muted);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
\r
.announcement-bar__unit {\r
  padding: 3px 6px;\r
  border: 1px solid var(--ab-line);\r
  border-radius: 6px;\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--ab-fg) 68%,var(--ab-accent)));\r
}\r
\r
.announcement-bar__unit-name {\r
  margin-left: 1px;\r
  color: var(--ab-muted);\r
}\r
\r
.announcement-bar__close {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 30px;\r
  height: 30px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 50%;\r
  background: none;\r
  color: var(--ab-muted);\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.announcement-bar__close:hover {\r
  background: var(--ab-line);\r
  color: var(--ab-fg);\r
}\r
\r
.announcement-bar__close-icon {\r
  width: 16px;\r
  height: 16px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
}\r
\r
@container (max-width: 640px) {\r
  .announcement-bar__count {\r
    display: none;\r
  }\r
\r
  .announcement-bar__message {\r
    justify-content: flex-start;\r
    font-size: 13px;\r
  }\r
}\r
\r
@container (max-width: 420px) {\r
  .announcement-bar__tag {\r
    display: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .announcement-bar,\r
  .announcement-bar__message {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};