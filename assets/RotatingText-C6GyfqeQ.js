var e=`.rotating-text {
  position: relative;
  display: inline-flex;
  vertical-align: bottom;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
  transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.rotating-text__measure {
  position: absolute;
  visibility: hidden;
  white-space: pre;
  pointer-events: none;
}

.rotating-text__word {
  display: inline-flex;
  white-space: pre;
}

.rotating-text__char {
  transform-origin: top;
  display: inline-block;
  animation: rotating-text-in 0.5s cubic-bezier(0.3, 1.5, 0.5, 1) both;
}

@keyframes rotating-text-in {
  from {
    transform: perspective(5em) rotateX(-90deg);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
    filter: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rotating-text__char {
  transform-origin: top;
    animation: none;
  }
}
`;export{e as default};