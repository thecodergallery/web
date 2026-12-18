var e=`.zoom-reveal {
  position: relative;
  width: 100%;
}

.zoom-reveal__stage {
  --zr-x: 36%;
  --zr-y: 36%;
  --zr-r: 24px;
  --zr-gap: 14%;
  --zr-shift: 0px;
  --zr-p: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow: hidden;
  /* the words size to the scene, not the viewport, so they fit any box */
  container-type: inline-size;
}

.zoom-reveal__words {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  pointer-events: none;
}

.zoom-reveal__word {
  position: absolute;
  font-size: clamp(1.5rem, 9cqi, 6rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
  opacity: calc(1 - var(--zr-p) * 1.4);
}

.zoom-reveal__word--left {
  right: calc(50% + var(--zr-gap) + 0.3em);
  transform: translateX(calc(var(--zr-shift) * -1));
}

.zoom-reveal__word--right {
  left: calc(50% + var(--zr-gap) + 0.3em);
  transform: translateX(var(--zr-shift));
}

.zoom-reveal__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* the window: full size, clipped down to a small rounded rectangle */
.zoom-reveal__window {
  position: absolute;
  inset: 0;
  clip-path: inset(var(--zr-y) var(--zr-x) round var(--zr-r));
}
`;export{e as default};