var e=`.scroll-highlight {
  --sh-p: 0;
  margin: 0;
}

.scroll-highlight__word {
  opacity: clamp(var(--sh-dim), calc(var(--sh-p) * var(--sh-n) - var(--i)), 1);
  transition: opacity 0.15s linear;
}

@media (prefers-reduced-motion: reduce) {
  .scroll-highlight__word {
    opacity: 1;
  }
}
`;export{e as default};