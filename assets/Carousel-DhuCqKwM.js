var e=`.cg-carousel {
  position: relative;
  width: 100%;
  max-width: 36rem;
  user-select: none;
}

.cg-carousel__viewport {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  aspect-ratio: 16 / 9;
  touch-action: pan-y;
  outline: none;
}

.cg-carousel__viewport:focus-visible {
  box-shadow: inset 0 0 0 2px var(--cg-accent, #6e8bff);
}

.cg-carousel__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* row */
.cg-carousel__track {
  display: flex;
  height: 100%;
}

.cg-carousel__slide {
  flex: none;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}

/* centered */
.cg-carousel__centered-track {
  display: flex;
  align-items: center;
  height: 100%;
}

.cg-carousel__centered-slide {
  flex: none;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
  display: grid;
  place-items: center;
}

/* stacked */
.cg-carousel__card {
  position: absolute;
  inset: 0 0 32px; /* room for the cards behind to show below the top one */
  transform-origin: bottom;
  display: grid;
  place-items: center;
  border-radius: 16px;
  overflow: hidden;
}

/* controls */
.cg-carousel__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
}

.cg-carousel__nav {
  border: 0;
  color: inherit;
  background: none;
  padding: 8px;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
}

.cg-carousel__nav:hover:not(:disabled) {
  background: color-mix(in oklab, currentColor 10%, transparent);
}

.cg-carousel__nav:disabled {
  opacity: 0.35;
  cursor: default;
}

.cg-carousel__play {
  border: 0;
  color: inherit;
  background: none;
  padding: 8px;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
}

.cg-carousel__status {
  font-size: 14px;
}

.cg-carousel__dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.cg-carousel__dot {
  height: 8px;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: width 0.3s ease, background-color 0.3s ease;
}

@media (prefers-reduced-motion: reduce) {
  .cg-carousel__dot {
    transition: none;
  }
}
`;export{e as default};