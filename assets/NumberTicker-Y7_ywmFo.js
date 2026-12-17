var e=`.number-ticker {\r
  display: inline-flex;\r
  align-items: baseline;\r
  white-space: nowrap;\r
  font-variant-numeric: tabular-nums;\r
  line-height: 1;\r
}\r
\r
.number-ticker__window {\r
  display: inline-block;\r
  height: 1em;\r
  overflow: hidden;\r
}\r
\r
.number-ticker__reel {\r
  display: flex;\r
  flex-direction: column;\r
  transition-property: transform;\r
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);\r
  will-change: transform;\r
}\r
\r
.number-ticker__reel > span {\r
  display: block;\r
  height: 1em;\r
  line-height: 1;\r
  text-align: center;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .number-ticker__reel {\r
    transition: none !important;\r
  }\r
}\r
`;export{e as default};