var e=`.follow-cursor {\r
  position: relative;\r
  isolation: isolate;\r
}\r
\r
@media (pointer: fine) {\r
  .follow-cursor[data-hide][data-active],\r
  .follow-cursor[data-hide][data-active] * {\r
    cursor: none !important;\r
  }\r
}\r
\r
.follow-cursor__ring,\r
.follow-cursor__dot {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  z-index: 10;\r
  pointer-events: none;\r
  border-radius: 999px;\r
  opacity: 0;\r
  transition: opacity 0.25s ease;\r
}\r
\r
.follow-cursor[data-active] .follow-cursor__ring,\r
.follow-cursor[data-active] .follow-cursor__dot {\r
  opacity: 1;\r
}\r
\r
.follow-cursor__ring {\r
  display: grid;\r
  place-items: center;\r
  width: var(--fc-size);\r
  height: var(--fc-size);\r
  border: 1px solid var(--fc-color);\r
  transition:\r
    opacity 0.25s ease,\r
    background-color 0.25s ease,\r
    border-color 0.25s ease;\r
}\r
\r
.follow-cursor__dot {\r
  width: var(--fc-dot);\r
  height: var(--fc-dot);\r
  background: var(--fc-color);\r
}\r
\r
/* over a link or button the ring fills softly */\r
.follow-cursor[data-hover] .follow-cursor__ring {\r
  background: color-mix(in srgb, var(--fc-color) 12%, transparent);\r
}\r
\r
/* over a [data-cursor] element the ring becomes a solid label */\r
.follow-cursor[data-label] .follow-cursor__ring {\r
  background: var(--fc-color);\r
}\r
\r
.follow-cursor[data-label] .follow-cursor__dot {\r
  opacity: 0;\r
}\r
\r
.follow-cursor__label {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\r
  font-size: calc(var(--fc-size) * 0.15);\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  white-space: nowrap;\r
  color: var(--fc-label);\r
  opacity: 0;\r
  transition: opacity 0.2s ease;\r
}\r
\r
.follow-cursor[data-label] .follow-cursor__label {\r
  opacity: 1;\r
}\r
\r
.follow-cursor[data-blend] .follow-cursor__ring,\r
.follow-cursor[data-blend] .follow-cursor__dot {\r
  mix-blend-mode: difference;\r
}\r
`;export{e as default};