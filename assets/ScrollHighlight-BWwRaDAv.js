var e=`.scroll-highlight {\r
  --sh-p: 0;\r
  margin: 0;\r
}\r
\r
.scroll-highlight__word {\r
  opacity: clamp(var(--sh-dim), calc(var(--sh-p) * var(--sh-n) - var(--i)), 1);\r
  transition: opacity 0.15s linear;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .scroll-highlight__word {\r
    opacity: 1;\r
  }\r
}\r
`;export{e as default};