var e=`.before-after {\r
  --ba-bg: var(--cg-bg, #121210);\r
  --ba-fg: var(--cg-fg, #ece8df);\r
  --ba-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --ba-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  container-type: inline-size;\r
  background: var(--ba-bg);\r
  color: var(--ba-fg);\r
}\r
\r
.before-after[data-theme='light'] {\r
  --ba-bg: var(--cg-bg, #f4f1ea);\r
  --ba-fg: var(--cg-fg, #121210);\r
  --ba-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --ba-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
}\r
\r
.before-after__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.before-after__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 18px;\r
  margin-bottom: clamp(32px, 5cqi, 56px);\r
  text-align: center;\r
}\r
\r
.before-after__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--ba-muted);\r
}\r
\r
.before-after__title {\r
  max-width: 14em;\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.before-after__text {\r
  max-width: 30em;\r
  margin: 0;\r
  color: var(--ba-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.before-after__frame {\r
  position: relative;\r
  container-type: inline-size;\r
  aspect-ratio: 4 / 5;\r
  border: 1px solid var(--ba-line);\r
  border-radius: 24px;\r
  overflow: hidden;\r
  cursor: ew-resize;\r
  user-select: none;\r
  touch-action: pan-y;\r
}\r
\r
.before-after__layer {\r
  position: absolute;\r
  inset: 0;\r
}\r
\r
.before-after__layer[data-before] {\r
  clip-path: inset(0 calc(100% - var(--pos)) 0 0);\r
}\r
\r
.before-after__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  object-position: top;\r
  pointer-events: none;\r
}\r
\r
.before-after__label {\r
  position: absolute;\r
  bottom: 16px;\r
  padding: 6px 12px;\r
  border-radius: 999px;\r
  background: rgba(18, 18, 16, 0.72);\r
  color: var(--cg-paper, #ece8df);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  pointer-events: none;\r
  transition: opacity 0.2s;\r
}\r
\r
.before-after__label[data-side='before'] {\r
  left: 16px;\r
}\r
\r
.before-after__label[data-side='after'] {\r
  right: 16px;\r
}\r
\r
.before-after__label[data-hide] {\r
  opacity: 0;\r
}\r
\r
.before-after__divider {\r
  position: absolute;\r
  top: 0;\r
  bottom: 0;\r
  left: var(--pos);\r
  width: 2px;\r
  margin-left: -1px;\r
  background: var(--ba-accent);\r
}\r
\r
.before-after__handle {\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  display: grid;\r
  place-items: center;\r
  width: 48px;\r
  height: 48px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 50%;\r
  background: var(--ba-accent);\r
  color: var(--cg-ink, #121210);\r
  cursor: ew-resize;\r
  transform: translate(-50%, -50%);\r
  transition: transform 0.2s;\r
}\r
\r
.before-after__frame[data-dragging] .before-after__handle {\r
  transform: translate(-50%, -50%) scale(1.12);\r
}\r
\r
.before-after__handle:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--cg-ink,#121210)); box-shadow:0 0 0 6px #fff;\r
  outline-offset: 3px;\r
}\r
\r
.before-after__handle svg {\r
  width: 22px;\r
  height: 22px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.before-after__changes {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 10px 28px;\r
  margin: 28px 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.before-after__change {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 15px;\r
}\r
\r
.before-after__tick {\r
  flex: none;\r
  width: 22px;\r
  height: 22px;\r
  padding: 3px;\r
  border-radius: 50%;\r
  background: var(--ba-accent);\r
  fill: none;\r
  stroke: var(--cg-ink, #121210);\r
  stroke-width: 2.4;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
/* The drawn old site */\r
.before-after__old {\r
  height: 100%;\r
  background: #ffffff;\r
  color: #000000;\r
  font-family: 'Times New Roman', Times, serif;\r
  font-size: 3.2cqi;\r
  overflow: hidden;\r
}\r
\r
.before-after__old-banner {\r
  padding: 4cqi 3cqi;\r
  background: #1f3f9a;\r
  color: #ffff66;\r
  font-size: 5.4cqi;\r
  font-weight: 700;\r
  text-align: center;\r
}\r
\r
.before-after__old-links {\r
  padding: 1.6cqi 2cqi;\r
  background: #c8c8c8;\r
  color: #0000ee;\r
  font-size: 2.8cqi;\r
  text-align: center;\r
}\r
\r
.before-after__old-body {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 3cqi;\r
  padding: 4cqi;\r
}\r
\r
.before-after__old-photo {\r
  display: grid;\r
  place-items: center;\r
  height: 30cqi;\r
  border: 2px dashed #888888;\r
  background: #e5e5e5;\r
  color: #666666;\r
}\r
\r
.before-after__old-copy p {\r
  margin: 0 0 2.4cqi;\r
  line-height: 1.3;\r
}\r
\r
.before-after__old-copy .before-after__old-call {\r
  color: #cc0000;\r
  font-weight: 700;\r
  font-size: 4cqi;\r
  text-align: center;\r
}\r
\r
.before-after__old-foot {\r
  padding: 2cqi;\r
  color: #777777;\r
  font-size: 2.2cqi;\r
  text-align: center;\r
}\r
\r
/* The drawn redesign */\r
.before-after__new {\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  background: #1b1b18;\r
  color: var(--cg-paper, #ece8df);\r
  font-family: inherit;\r
  overflow: hidden;\r
}\r
\r
.before-after__new-nav {\r
  display: flex;\r
  align-items: center;\r
  gap: 4cqi;\r
  padding: 4cqi 5cqi;\r
  font-size: 2.8cqi;\r
}\r
\r
.before-after__new-nav b {\r
  margin-right: auto;\r
  font-size: 3.6cqi;\r
  letter-spacing: -0.03em;\r
}\r
\r
.before-after__new-nav span {\r
  display: none;\r
  opacity: 0.6;\r
}\r
\r
.before-after__new-nav em,\r
.before-after__new-copy em {\r
  padding: 1.6cqi 3.4cqi;\r
  border-radius: 999px;\r
  background: var(--ba-accent);\r
  color: var(--cg-ink, #121210);\r
  font-style: normal;\r
  font-weight: 600;\r
}\r
\r
.before-after__new-hero {\r
  display: flex;\r
  flex: 1;\r
  flex-direction: column;\r
  gap: 6cqi;\r
  padding: 4cqi 5cqi 6cqi;\r
}\r
\r
.before-after__new-copy {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 3cqi;\r
}\r
\r
.before-after__new-chip {\r
  padding: 1.2cqi 2.6cqi;\r
  border: 1px solid rgba(236, 232, 223, 0.2);\r
  border-radius: 999px;\r
  font-size: 2.6cqi;\r
}\r
\r
.before-after__new-copy strong {\r
  font-size: 9cqi;\r
  font-weight: 600;\r
  line-height: 0.98;\r
  letter-spacing: -0.05em;\r
}\r
\r
.before-after__new-copy p {\r
  max-width: 24em;\r
  margin: 0;\r
  opacity: 0.65;\r
  font-size: 3.2cqi;\r
  line-height: 1.4;\r
}\r
\r
.before-after__new-copy em {\r
  font-size: 3cqi;\r
}\r
\r
.before-after__new-art {\r
  position: relative;\r
  flex: 1;\r
  min-height: 24cqi;\r
  border-radius: 4cqi;\r
  background: var(--ba-accent);\r
  overflow: hidden;\r
}\r
\r
.before-after__new-art i {\r
  position: absolute;\r
  border-radius: 50%;\r
  background: var(--cg-ink, #121210);\r
  opacity: 0.12;\r
}\r
\r
.before-after__new-art i:first-child {\r
  width: 60%;\r
  aspect-ratio: 1;\r
  right: -12%;\r
  bottom: -30%;\r
}\r
\r
.before-after__new-art i:last-child {\r
  width: 28%;\r
  aspect-ratio: 1;\r
  left: 10%;\r
  top: 14%;\r
  opacity: 0.2;\r
}\r
\r
@container (min-width: 640px) {\r
  .before-after__frame {\r
    aspect-ratio: 16 / 10;\r
  }\r
\r
  .before-after__old {\r
    font-size: 1.7cqi;\r
  }\r
\r
  .before-after__old-banner {\r
    padding: 2.2cqi;\r
    font-size: 3.2cqi;\r
  }\r
\r
  .before-after__old-links {\r
    padding: 0.9cqi;\r
    font-size: 1.6cqi;\r
  }\r
\r
  .before-after__old-body {\r
    flex-direction: row;\r
    gap: 2.4cqi;\r
    padding: 2.4cqi 3cqi;\r
  }\r
\r
  .before-after__old-photo {\r
    flex: none;\r
    width: 34%;\r
    height: 20cqi;\r
  }\r
\r
  .before-after__old-copy p {\r
    margin-bottom: 1.4cqi;\r
  }\r
\r
  .before-after__old-copy .before-after__old-call {\r
    font-size: 2.4cqi;\r
  }\r
\r
  .before-after__old-foot {\r
    font-size: 1.3cqi;\r
  }\r
\r
  .before-after__new-nav {\r
    gap: 2.6cqi;\r
    padding: 2.4cqi 3.4cqi;\r
    font-size: 1.5cqi;\r
  }\r
\r
  .before-after__new-nav b {\r
    font-size: 2cqi;\r
  }\r
\r
  .before-after__new-nav span {\r
    display: inline;\r
  }\r
\r
  .before-after__new-nav em,\r
  .before-after__new-copy em {\r
    padding: 0.9cqi 2cqi;\r
  }\r
\r
  .before-after__new-hero {\r
    flex-direction: row;\r
    align-items: stretch;\r
    gap: 3.4cqi;\r
    padding: 2.4cqi 3.4cqi 3.4cqi;\r
  }\r
\r
  .before-after__new-copy {\r
    flex: 1;\r
    justify-content: center;\r
    gap: 1.8cqi;\r
  }\r
\r
  .before-after__new-chip {\r
    padding: 0.6cqi 1.4cqi;\r
    font-size: 1.3cqi;\r
  }\r
\r
  .before-after__new-copy strong {\r
    font-size: 5.6cqi;\r
  }\r
\r
  .before-after__new-copy p {\r
    font-size: 1.7cqi;\r
  }\r
\r
  .before-after__new-copy em {\r
    font-size: 1.6cqi;\r
  }\r
\r
  .before-after__new-art {\r
    flex: 0.9;\r
    border-radius: 2cqi;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .before-after__handle,\r
  .before-after__label {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};