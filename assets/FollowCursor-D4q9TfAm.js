var e=`.follow-cursor {
  position: relative;
  isolation: isolate;
}

@media (pointer: fine) {
  .follow-cursor[data-hide][data-active],
  .follow-cursor[data-hide][data-active] * {
    cursor: none !important;
  }
}

.follow-cursor__ring,
.follow-cursor__dot {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  pointer-events: none;
  border-radius: 999px;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.follow-cursor[data-active] .follow-cursor__ring,
.follow-cursor[data-active] .follow-cursor__dot {
  opacity: 1;
}

.follow-cursor__ring {
  display: grid;
  place-items: center;
  width: var(--fc-size);
  height: var(--fc-size);
  border: 1px solid var(--fc-color);
  transition:
    opacity 0.25s ease,
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.follow-cursor__dot {
  width: var(--fc-dot);
  height: var(--fc-dot);
  background: var(--fc-color);
}

/* over a link or button the ring fills softly */
.follow-cursor[data-hover] .follow-cursor__ring {
  background: color-mix(in srgb, var(--fc-color) 12%, transparent);
}

/* over a [data-cursor] element the ring becomes a solid label */
.follow-cursor[data-label] .follow-cursor__ring {
  background: var(--fc-color);
}

.follow-cursor[data-label] .follow-cursor__dot {
  opacity: 0;
}

.follow-cursor__label {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: calc(var(--fc-size) * 0.15);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--fc-label);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.follow-cursor[data-label] .follow-cursor__label {
  opacity: 1;
}

.follow-cursor[data-blend] .follow-cursor__ring,
.follow-cursor[data-blend] .follow-cursor__dot {
  mix-blend-mode: difference;
}
`;export{e as default};