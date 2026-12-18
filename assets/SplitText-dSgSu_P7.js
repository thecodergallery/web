var e=`.split-text {\r
  margin: 0;\r
}\r
\r
.split-text__word {\r
  display: inline-block;\r
  white-space: nowrap;\r
}\r
\r
.split-text__piece {\r
  display: inline-block;\r
  opacity: 0;\r
  transition-property: opacity, transform, filter;\r
  transition-timing-function: cubic-bezier(0.2, 0.65, 0.3, 1);\r
  will-change: opacity, transform;\r
}\r
\r
.split-text--bottom .split-text__piece {\r
  transform: translateY(0.6em);\r
}\r
\r
.split-text--top .split-text__piece {\r
  transform: translateY(-0.6em);\r
}\r
\r
.split-text--blur .split-text__piece {\r
  filter: blur(10px);\r
  transform: scale(1.15);\r
}\r
\r
.split-text.is-visible .split-text__piece {\r
  opacity: 1;\r
  transform: none;\r
  filter: none;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .split-text__piece {\r
    transition: none !important;\r
    opacity: 1;\r
    transform: none;\r
    filter: none;\r
  }\r
}\r
`;export{e as default};