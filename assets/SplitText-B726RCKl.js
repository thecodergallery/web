var e=`.split-text {
  margin: 0;
}

.split-text__word {
  display: inline-block;
  white-space: nowrap;
}

.split-text__piece {
  display: inline-block;
  opacity: 0;
  transition-property: opacity, transform, filter;
  transition-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1);
  will-change: opacity, transform;
}

.split-text--bottom .split-text__piece {
  transform: perspective(5em) rotateX(-90deg);
  transform-origin: top;
}

.split-text--top .split-text__piece {
  transform: perspective(5em) rotateX(90deg);
  transform-origin: bottom;
}

.split-text--blur .split-text__piece {
  filter: blur(10px);
  transform: scale(1.15);
}

.split-text.is-visible .split-text__piece {
  opacity: 1;
  transform: none;
  filter: none;
}

@media (prefers-reduced-motion: reduce) {
  .split-text__piece {
    transition: none !important;
    opacity: 1;
    transform: none;
    filter: none;
  }
}
`;export{e as default};