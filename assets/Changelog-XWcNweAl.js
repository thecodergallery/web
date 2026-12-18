var e=`.changelog {\r
  --cl-bg: var(--cg-bg, #121210);\r
  --cl-fg: var(--cg-fg, #ece8df);\r
  --cl-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --cl-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --cl-improved: #8fa3b8;\r
  --cl-fixed: #d98e6e;\r
  container-type: inline-size;\r
  background: var(--cl-bg);\r
  color: var(--cl-fg);\r
}\r
\r
.changelog[data-theme='light'] {\r
  --cl-bg: var(--cg-bg, #f4f1ea);\r
  --cl-fg: var(--cg-fg, #121210);\r
  --cl-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --cl-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
}\r
\r
.changelog__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.changelog__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 18px;\r
  margin-bottom: clamp(36px, 5cqi, 64px);\r
}\r
\r
.changelog__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--cl-muted);\r
}\r
\r
.changelog__title {\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.changelog__text {\r
  max-width: 28em;\r
  margin: 0;\r
  color: var(--cl-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.changelog__filters {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin-top: 6px;\r
}\r
\r
.changelog__pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 8px 16px;\r
  border: 1px solid var(--cl-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.changelog__pill[data-kind='new']::before,\r
.changelog__pill[data-kind='improved']::before,\r
.changelog__pill[data-kind='fixed']::before {\r
  content: '';\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--cl-accent);\r
}\r
\r
.changelog__pill[data-kind='improved']::before {\r
  background: var(--cl-improved);\r
}\r
\r
.changelog__pill[data-kind='fixed']::before {\r
  background: var(--cl-fixed);\r
}\r
\r
.changelog__pill[aria-pressed='true'] {\r
  border-color: var(--cl-fg);\r
  background: var(--cl-fg);\r
  color: var(--cl-bg);\r
}\r
\r
.changelog__pill:focus-visible,\r
.changelog__nav-item:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--cl-fg));\r
  outline-offset: 2px;\r
}\r
\r
.changelog__layout {\r
  display: grid;\r
  gap: 40px;\r
}\r
\r
.changelog__nav {\r
  display: none;\r
}\r
\r
.changelog__nav-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  margin: 0;\r
  padding: 0 0 0 14px;\r
  border-left: 1px solid var(--cl-line);\r
  list-style: none;\r
}\r
\r
.changelog__nav-item {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  width: 100%;\r
  padding: 10px 12px;\r
  border: 0;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--cl-muted);\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.changelog__nav-item::before {\r
  content: '';\r
  position: absolute;\r
  top: 50%;\r
  left: -15px;\r
  width: 2px;\r
  height: 0;\r
  background: var(--cl-accent);\r
  transform: translateY(-50%);\r
  transition: height 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.changelog__nav-item:hover {\r
  color: var(--cl-fg);\r
}\r
\r
.changelog__nav-item[aria-current='true'] {\r
  background: var(--cl-line);\r
  color: var(--cl-fg);\r
}\r
\r
.changelog__nav-item[aria-current='true']::before {\r
  height: 60%;\r
}\r
\r
.changelog__nav-version {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 14px;\r
  font-weight: 600;\r
}\r
\r
.changelog__nav-date {\r
  font-size: 12px;\r
  opacity: 0.94;\r
}\r
\r
.changelog__releases {\r
  display: flex;\r
  flex-direction: column;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.changelog__release {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
  padding: 32px 0;\r
  border-top: 1px solid var(--cl-line);\r
  opacity: 0;\r
  transform: translateY(18px);\r
  transition:\r
    opacity 0.6s,\r
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.changelog__release[data-seen] {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.changelog__release:first-child {\r
  padding-top: 0;\r
  border-top: 0;\r
}\r
\r
.changelog__release-head {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
}\r
\r
.changelog__version {\r
  padding: 5px 12px;\r
  border: 1px solid var(--cl-line);\r
  border-radius: 999px;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 13px;\r
  font-weight: 600;\r
}\r
\r
.changelog__version[data-latest] {\r
  border-color: var(--cl-accent);\r
  background: var(--cl-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.changelog__date {\r
  color: var(--cl-muted);\r
  font-size: 14px;\r
}\r
\r
.changelog__release-title {\r
  margin: 4px 0 0;\r
  font-size: clamp(1.4rem, 2.8cqi, 2rem);\r
  font-weight: 600;\r
  line-height: 1.1;\r
  letter-spacing: -0.03em;\r
}\r
\r
.changelog__summary {\r
  max-width: 36em;\r
  margin: 0;\r
  color: var(--cl-muted);\r
  font-size: 16px;\r
  line-height: 1.55;\r
}\r
\r
.changelog__changes {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  margin: 6px 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.changelog__change {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 14px;\r
  font-size: 16px;\r
  line-height: 1.5;\r
  animation: changelog-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;\r
  animation-delay: calc(var(--k) * 50ms);\r
}\r
\r
@keyframes changelog-in {\r
  from {\r
    opacity: 0;\r
    transform: translateX(-8px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.changelog__badge {\r
  flex: none;\r
  width: 84px;\r
  margin-top: 1px;\r
  padding: 3px 0;\r
  border-radius: 6px;\r
  background: var(--cl-accent);\r
  color: var(--cg-ink, #121210);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.08em;\r
  text-align: center;\r
  text-transform: uppercase;\r
}\r
\r
.changelog__badge[data-type='improved'] {\r
  background: var(--cl-improved);\r
}\r
\r
.changelog__badge[data-type='fixed'] {\r
  background: var(--cl-fixed);\r
}\r
\r
.changelog__empty {\r
  margin: 0;\r
  color: var(--cl-muted);\r
  font-size: 15px;\r
}\r
\r
@container (min-width: 860px) {\r
  .changelog__layout[data-nav] {\r
    grid-template-columns: 200px minmax(0, 1fr);\r
    gap: 56px;\r
  }\r
\r
  .changelog__nav {\r
    display: block;\r
    position: sticky;\r
    top: 32px;\r
    align-self: start;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .changelog__release {\r
    opacity: 1;\r
    transform: none;\r
    transition: none;\r
  }\r
\r
  .changelog__change {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};