var e=`.card-stack {
  position: relative;
  display: grid;
  isolation: isolate;
}

/* every card sits in the same grid cell, so the stack sizes itself to its cards */
.card-stack__card {
  grid-area: 1 / 1;
  border-radius: 20px;
  transform-origin: 50% 100%;
  transition:
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s ease;
  box-shadow: 0 24px 48px -28px rgba(0, 0, 0, 0.55);
  user-select: none;
  will-change: transform;
}

.card-stack__card[data-top] {
  cursor: grab;
  touch-action: none;
}

.card-stack__card[data-moving] {
  cursor: grabbing;
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  .card-stack__card {
    transition: opacity 0.2s ease;
  }
}
`;export{e as default};