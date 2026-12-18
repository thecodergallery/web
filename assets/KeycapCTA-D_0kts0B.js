var e=`.keycap-cta {\r
  --kc-bg: var(--cg-bg, #121210);\r
  --kc-fg: var(--cg-fg, #ece8df);\r
  --kc-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --kc-key: var(--cg-paper, #ece8df);\r
  --kc-key-text: var(--cg-ink, #121210);\r
  container-type: inline-size;\r
  background: var(--kc-bg);\r
  color: var(--kc-fg);\r
}\r
\r
.keycap-cta[data-theme='light'] {\r
  --kc-bg: var(--cg-bg, #d7e1eb);\r
  --kc-fg: var(--cg-fg, #1b2736);\r
  --kc-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --kc-key: #1b1b18;\r
  --kc-key-text: var(--cg-paper, #ece8df);\r
}\r
\r
.keycap-cta__inner {\r
  /* one key unit: as big as fits, never over 96px */\r
  --kc-size: min(96px, calc((100cqi - 40px) / (var(--kc-units) * 1.18)));\r
  --kc-depth: calc(var(--kc-size) * 0.11);\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(72px, 11cqi, 140px) 20px;\r
  text-align: center;\r
}\r
\r
.keycap-cta__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--kc-muted);\r
}\r
\r
.keycap-cta__keys {\r
  display: flex;\r
  gap: calc(var(--kc-size) * 0.16);\r
  margin: 32px 0 0;\r
  padding-bottom: var(--kc-depth);\r
  font-size: calc(var(--kc-size) * 0.42);\r
  font-weight: 600;\r
  line-height: 1;\r
}\r
\r
.keycap-cta__space {\r
  width: calc(var(--kc-size) * 0.45);\r
}\r
\r
.keycap-cta__key {\r
  --kc-c: var(--kc-key);\r
  display: grid;\r
  place-items: center;\r
  width: var(--kc-size);\r
  height: var(--kc-size);\r
  border-radius: calc(var(--kc-size) * 0.2);\r
  background: var(--kc-c);\r
  color: var(--kc-key-text);\r
  cursor: pointer;\r
  user-select: none;\r
  touch-action: manipulation;\r
  box-shadow: 0 var(--kc-depth) 0 color-mix(in srgb, var(--kc-c) 66%, #000);\r
  transition:\r
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),\r
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);\r
}\r
\r
.keycap-cta__key[data-tone='accent'] {\r
  --kc-c: var(--kc-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.keycap-cta__key[data-down] {\r
  transform: translateY(calc(var(--kc-depth) - 1px));\r
  box-shadow: 0 1px 0 color-mix(in srgb, var(--kc-c) 66%, #000);\r
  transition-duration: 40ms;\r
}\r
\r
.keycap-cta__text {\r
  max-width: 30em;\r
  margin: 36px 0 0;\r
  color: var(--kc-muted);\r
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);\r
  line-height: 1.55;\r
  text-wrap: balance;\r
}\r
\r
/* the call to action is an Enter key */\r
.keycap-cta__enter {\r
  --kc-c: var(--kc-accent);\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 14px;\r
  height: 58px;\r
  margin-top: 36px;\r
  padding: 0 28px;\r
  border-radius: 14px;\r
  background: var(--kc-c);\r
  color: var(--cg-ink, #121210);\r
  font-size: 16px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  box-shadow: 0 7px 0 color-mix(in srgb, var(--kc-c) 66%, #000);\r
  transition:\r
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),\r
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);\r
}\r
\r
.keycap-cta__enter:hover {\r
  transform: translateY(2px);\r
  box-shadow: 0 5px 0 color-mix(in srgb, var(--kc-c) 66%, #000);\r
}\r
\r
.keycap-cta__enter:active,\r
.keycap-cta__enter[data-down] {\r
  transform: translateY(6px);\r
  box-shadow: 0 1px 0 color-mix(in srgb, var(--kc-c) 66%, #000);\r
  transition-duration: 40ms;\r
}\r
\r
.keycap-cta__enter[data-armed] {\r
  outline: 2px solid var(--kc-accent);\r
  outline-offset: 6px;\r
  animation: keycap-cta-ready 1.2s ease-in-out infinite;\r
}\r
\r
.keycap-cta__enter:focus-visible {\r
  outline: 2px solid var(--kc-fg);\r
  outline-offset: 6px;\r
}\r
\r
.keycap-cta__return {\r
  font-size: 1.25em;\r
  opacity: 0.7;\r
}\r
\r
.keycap-cta__hint {\r
  margin: 24px 0 0;\r
  color: var(--kc-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.08em;\r
}\r
\r
@media (hover: none) {\r
  .keycap-cta__hint {\r
    display: none;\r
  }\r
}\r
\r
@container (max-width: 520px) {\r
  .keycap-cta__hint {\r
    display: none;\r
  }\r
}\r
\r
.keycap-cta__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
@keyframes keycap-cta-ready {\r
  50% {\r
    outline-offset: 10px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .keycap-cta__key,\r
  .keycap-cta__enter {\r
    transition: none;\r
  }\r
  .keycap-cta__enter[data-armed] {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};