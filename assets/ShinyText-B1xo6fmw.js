var e=`.shiny-text {\r
  display: inline-block;\r
  color: transparent;\r
  background-image: linear-gradient(\r
    110deg,\r
    var(--shiny-base) 0%,\r
    var(--shiny-base) 40%,\r
    var(--shiny-shine) 50%,\r
    var(--shiny-base) 60%,\r
    var(--shiny-base) 100%\r
  );\r
  background-size: 250% 100%;\r
  background-repeat: no-repeat;\r
  -webkit-background-clip: text;\r
  background-clip: text;\r
  animation: shiny-text-sweep var(--shiny-speed, 3s) linear infinite;\r
}\r
\r
.shiny-text.is-disabled {\r
  animation: none;\r
  background-position: 0 0;\r
}\r
\r
@keyframes shiny-text-sweep {\r
  from {\r
    background-position: 100% 0;\r
  }\r
  to {\r
    background-position: 0% 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .shiny-text {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};