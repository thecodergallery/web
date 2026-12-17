var e=`.rotating-text {\r
  position: relative;\r
  display: inline-flex;\r
  vertical-align: bottom;\r
  overflow: hidden;\r
  padding-bottom: 0.08em;\r
  transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.rotating-text__measure {\r
  position: absolute;\r
  visibility: hidden;\r
  white-space: pre;\r
  pointer-events: none;\r
}\r
\r
.rotating-text__word {\r
  display: inline-flex;\r
  white-space: pre;\r
}\r
\r
.rotating-text__char {\r
  display: inline-block;\r
  animation: rotating-text-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;\r
}\r
\r
@keyframes rotating-text-in {\r
  from {\r
    transform: translateY(110%);\r
    opacity: 0;\r
    filter: blur(6px);\r
  }\r
  to {\r
    transform: none;\r
    opacity: 1;\r
    filter: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .rotating-text__char {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};