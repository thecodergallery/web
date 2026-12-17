var e=`.keycap-cta {
  --kc-bg: var(--cg-bg, #121210);
  --kc-fg: var(--cg-fg, #ece8df);
  --kc-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --kc-key: var(--cg-paper, #ece8df);
  --kc-key-text: var(--cg-ink, #121210);
  container-type: inline-size;
  background: var(--kc-bg);
  color: var(--kc-fg);
}

.keycap-cta[data-theme='light'] {
  --kc-bg: var(--cg-bg, #d7e1eb);
  --kc-fg: var(--cg-fg, #1b2736);
  --kc-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --kc-key: #1b1b18;
  --kc-key-text: var(--cg-paper, #ece8df);
}

.keycap-cta__inner {
  /* one key unit: as big as fits, never over 96px */
  --kc-size: min(96px, calc((100cqi - 40px) / (var(--kc-units) * 1.18)));
  --kc-depth: calc(var(--kc-size) * 0.11);
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(72px, 11cqi, 140px) 20px;
  text-align: center;
}

.keycap-cta__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--kc-muted);
}

.keycap-cta__keys {
  display: flex;
  gap: calc(var(--kc-size) * 0.16);
  margin: 32px 0 0;
  padding-bottom: var(--kc-depth);
  font-size: calc(var(--kc-size) * 0.42);
  font-weight: 600;
  line-height: 1;
}

.keycap-cta__space {
  width: calc(var(--kc-size) * 0.45);
}

.keycap-cta__key {
  --kc-c: var(--kc-key);
  display: grid;
  place-items: center;
  width: var(--kc-size);
  height: var(--kc-size);
  border-radius: calc(var(--kc-size) * 0.2);
  background: var(--kc-c);
  color: var(--kc-key-text);
  cursor: pointer;
  user-select: none;
  touch-action: manipulation;
  box-shadow: 0 var(--kc-depth) 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition:
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);
}

.keycap-cta__key[data-tone='accent'] {
  --kc-c: var(--kc-accent);
  color: var(--cg-ink, #121210);
}

.keycap-cta__key[data-down] {
  transform: translateY(calc(var(--kc-depth) - 1px));
  box-shadow: 0 1px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition-duration: 40ms;
}

.keycap-cta__text {
  max-width: 30em;
  margin: 36px 0 0;
  color: var(--kc-muted);
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
  text-wrap: balance;
}

/* the call to action is an Enter key */
.keycap-cta__enter {
  --kc-c: var(--kc-accent);
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 58px;
  margin-top: 36px;
  padding: 0 28px;
  border-radius: 14px;
  background: var(--kc-c);
  color: var(--cg-ink, #121210);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 7px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition:
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);
}

.keycap-cta__enter:hover {
  transform: translateY(2px);
  box-shadow: 0 5px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
}

.keycap-cta__enter:active,
.keycap-cta__enter[data-down] {
  transform: translateY(6px);
  box-shadow: 0 1px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition-duration: 40ms;
}

.keycap-cta__enter[data-armed] {
  outline: 2px solid var(--kc-accent);
  outline-offset: 6px;
  animation: keycap-cta-ready 1.2s ease-in-out infinite;
}

.keycap-cta__enter:focus-visible {
  outline: 2px solid var(--kc-fg);
  outline-offset: 6px;
}

.keycap-cta__return {
  font-size: 1.25em;
  opacity: 0.7;
}

.keycap-cta__hint {
  margin: 24px 0 0;
  color: var(--kc-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.08em;
}

@media (hover: none) {
  .keycap-cta__hint {
    display: none;
  }
}

@container (max-width: 520px) {
  .keycap-cta__hint {
    display: none;
  }
}

.keycap-cta__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes keycap-cta-ready {
  50% {
    outline-offset: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .keycap-cta__key,
  .keycap-cta__enter {
    transition: none;
  }
  .keycap-cta__enter[data-armed] {
    animation: none;
  }
}
`;export{e as default};