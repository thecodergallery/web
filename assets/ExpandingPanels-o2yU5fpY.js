var e=`.expanding-panels {\r
  display: flex;\r
  gap: var(--ep-gap);\r
  width: 100%;\r
  height: var(--ep-height);\r
}\r
\r
.expanding-panels__panel {\r
  position: relative;\r
  flex: 1 1 0;\r
  min-width: 56px;\r
  overflow: hidden;\r
  border-radius: 18px;\r
  cursor: pointer;\r
  outline-offset: 3px;\r
  transition: flex-grow var(--ep-duration) cubic-bezier(0.22, 1, 0.36, 1);\r
}\r
\r
.expanding-panels__panel[data-open] {\r
  flex-grow: 5;\r
  cursor: default;\r
}\r
\r
/* flat shade so text stays readable on photos */\r
.expanding-panels__shade {\r
  position: absolute;\r
  inset: 0;\r
  background: rgba(10, 10, 9, 0.45);\r
}\r
\r
.expanding-panels__index {\r
  position: absolute;\r
  top: 18px;\r
  left: 18px;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.12em;\r
  opacity: 0.7;\r
}\r
\r
.expanding-panels__spine {\r
  position: absolute;\r
  left: 50%;\r
  bottom: 22px;\r
  writing-mode: vertical-rl;\r
  transform: translateX(-50%) rotate(180deg);\r
  white-space: nowrap;\r
  font-size: 15px;\r
  font-weight: 500;\r
  letter-spacing: -0.01em;\r
  transition: opacity calc(var(--ep-duration) * 0.5) ease;\r
}\r
\r
.expanding-panels__panel[data-open] .expanding-panels__spine {\r
  opacity: 0;\r
}\r
\r
.expanding-panels__body {\r
  position: absolute;\r
  left: 24px;\r
  right: 24px;\r
  bottom: 22px;\r
  min-width: 240px;\r
  opacity: 0;\r
  transform: translateY(12px);\r
  transition:\r
    opacity calc(var(--ep-duration) * 0.4) ease,\r
    transform calc(var(--ep-duration) * 0.4) ease;\r
  pointer-events: none;\r
}\r
\r
.expanding-panels__panel[data-open] .expanding-panels__body {\r
  opacity: 1;\r
  transform: none;\r
  transition-delay: calc(var(--ep-duration) * 0.35);\r
  pointer-events: auto;\r
}\r
\r
.expanding-panels__title {\r
  margin: 0;\r
  font-size: clamp(22px, 3vw, 30px);\r
  font-weight: 600;\r
  letter-spacing: -0.03em;\r
  line-height: 1.05;\r
}\r
\r
.expanding-panels__subtitle {\r
  margin: 8px 0 0;\r
  font-size: 14px;\r
  line-height: 1.5;\r
  opacity: 0.75;\r
  max-width: 36ch;\r
}\r
\r
.expanding-panels__content {\r
  margin-top: 14px;\r
}\r
\r
@media (max-width: 640px) {\r
  .expanding-panels {\r
    flex-direction: column;\r
  }\r
  .expanding-panels__panel {\r
    min-width: 0;\r
    min-height: 48px;\r
  }\r
  .expanding-panels__spine {\r
    left: 56px;\r
    bottom: auto;\r
    top: 50%;\r
    writing-mode: horizontal-tb;\r
    transform: translateY(-50%);\r
  }\r
  .expanding-panels__index {\r
    top: 50%;\r
    transform: translateY(-50%);\r
  }\r
  .expanding-panels__panel[data-open] .expanding-panels__index {\r
    top: 18px;\r
    transform: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .expanding-panels__panel,\r
  .expanding-panels__spine,\r
  .expanding-panels__body {\r
    transition: none !important;\r
  }\r
}\r
`;export{e as default};