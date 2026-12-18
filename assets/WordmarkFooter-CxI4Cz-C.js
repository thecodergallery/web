var e=`.wordmark-footer {
  --wf-bg: var(--cg-bg, #14284a);
  --wf-fg: var(--cg-fg, #fffaee);
  --wf-muted: var(--cg-muted, rgba(236, 232, 223, 0.6));
  --wf-line: var(--cg-border, rgba(236, 232, 223, 0.12));
  container-type: inline-size;
  overflow: hidden;
  background: var(--wf-bg);
  color: var(--wf-fg);
}

.wordmark-footer[data-theme='light'] {
  --wf-bg: var(--cg-bg, #f4f1ea);
  --wf-fg: var(--cg-fg, #121210);
  --wf-muted: var(--cg-muted, rgba(18, 18, 16, 0.6));
  --wf-line: var(--cg-border, rgba(18, 18, 16, 0.12));
}

.wordmark-footer__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(56px, 8cqi, 100px) clamp(20px, 5cqi, 56px) 0;
}

.wordmark-footer__top {
  display: grid;
  gap: 44px;
}

@container (min-width: 720px) {
  .wordmark-footer__top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
  }
}

.wordmark-footer__tagline {
  max-width: 22em;
  margin: 0;
  font-size: clamp(1.25rem, 2.2cqi, 1.625rem);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.wordmark-footer__cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 32px 24px;
}

.wordmark-footer__col-title {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--wf-muted);
}

.wordmark-footer__col ul {
  display: grid;
  gap: 10px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.wordmark-footer a {
  color: inherit;
  font-size: 15px;
  text-decoration: none;
  transition: color 0.2s;
}

.wordmark-footer a:hover {
  color: var(--wf-accent);
}

.wordmark-footer a:focus-visible {
  outline: 2px solid var(--cg-focus,var(--wf-fg));
  outline-offset: 3px;
  border-radius: 3px;
}

.wordmark-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  margin-top: clamp(44px, 6cqi, 72px);
  padding-top: 22px;
  border-top: 1px solid var(--wf-line);
  color: var(--wf-muted);
  font-size: 13px;
}

.wordmark-footer__links {
  display: flex;
  gap: 20px;
}

.wordmark-footer__links a {
  font-size: 13px;
}

/* the giant word: JS sets the exact size, this is the first guess */
.wordmark-footer__word {
  margin: clamp(12px, 2cqi, 28px) clamp(12px, 2.5cqi, 36px) 0;
  font-size: calc((100cqi - 5cqi) / (var(--wf-n) * 0.58));
  font-weight: 700;
  line-height: 0.78;
  letter-spacing: -0.055em;
  white-space: nowrap;
  user-select: none;
  touch-action: pan-y;
}

.wordmark-footer__ink {
  display: inline-flex;
  padding-top: 0.14em;
}

.wordmark-footer__word [data-wf-letter] {
  display: inline-block;
  color: color-mix(in srgb, var(--wf-accent) var(--wf-t, 0%), var(--wf-fg));
  transform: translateY(calc(var(--wf-up, 0) * -1em));
  will-change: transform;
}
`;export{e as default};