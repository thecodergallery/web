var e=`.border-beam {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: var(--bb-width);
  border-radius: var(--bb-radius);
  background: rgba(255, 255, 255, 0.08);
}

/* a big rotating conic gradient, clipped to the border by the content box */
.border-beam__spin {
  position: absolute;
  z-index: -1;
  top: 50%;
  left: 50%;
  width: 200%;
  aspect-ratio: 1;
  translate: -50% -50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg 250deg,
    var(--bb-c1) 300deg,
    var(--bb-c2) 345deg,
    transparent 360deg
  );
  animation: border-beam-spin var(--bb-duration) linear infinite;
}

.border-beam__content {
  position: relative;
  height: 100%;
  border-radius: calc(var(--bb-radius) - var(--bb-width));
  background: #12171d;
}

@keyframes border-beam-spin {
  to {
    rotate: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .border-beam__spin {
    animation: none;
  }
}
`;export{e as default};