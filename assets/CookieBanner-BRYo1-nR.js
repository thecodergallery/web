var e=`.cookie-banner {
  --ck-bg: var(--cg-bg, #1b1b18);
  --ck-fg: var(--cg-fg, #ece8df);
  --ck-muted: var(--cg-muted, rgba(236, 232, 223, 0.66));
  --ck-line: var(--cg-border, rgba(236, 232, 223, 0.16));
  --ck-soft: rgba(236, 232, 223, 0.07);
  --ck-off: rgba(236, 232, 223, 0.22);
  container-type: inline-size;
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  color: var(--ck-fg);
  pointer-events: none;
}

.cookie-banner[data-fixed] {
  position: fixed;
}

.cookie-banner[data-theme='light'] {
  --ck-bg: var(--cg-bg, #ffffff);
  --ck-fg: var(--cg-fg, #121210);
  --ck-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));
  --ck-line: var(--cg-border, rgba(18, 18, 16, 0.14));
  --ck-soft: rgba(18, 18, 16, 0.05);
  --ck-off: rgba(18, 18, 16, 0.2);
}

.cookie-banner[data-layout='card'] {
  align-items: flex-start;
}

.cookie-banner__panel {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  border: 1px solid var(--ck-line);
  border-radius: 24px;
  background: var(--ck-bg);
  box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.45);
  pointer-events: auto;
  animation: cookie-banner-in 0.5s cubic-bezier(0.2, 0.9, 0.2, 1.1);
}

.cookie-banner[data-layout='card'] .cookie-banner__panel {
  max-width: 420px;
  margin: 0;
}

.cookie-banner__panel[data-state='out'] {
  animation: cookie-banner-out 0.38s cubic-bezier(0.5, 0, 0.75, 0) forwards;
}

@keyframes cookie-banner-in {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes cookie-banner-out {
  to {
    opacity: 0;
    transform: translateY(40px) scale(0.98);
  }
}

.cookie-banner__main {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: 14px 16px;
  padding: 20px;
}

.cookie-banner__icon {
  width: 28px;
  height: 28px;
  fill: none;
  stroke: var(--ck-accent);
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: cookie-banner-wobble 1.2s 0.5s;
}

@keyframes cookie-banner-wobble {
  20% {
    transform: rotate(-14deg);
  }
  45% {
    transform: rotate(10deg);
  }
  70% {
    transform: rotate(-5deg);
  }
}

.cookie-banner__copy {
  min-width: 0;
}

.cookie-banner__title {
  margin: 2px 0 4px;
  font-size: 16px;
  font-weight: 600;
}

.cookie-banner__text {
  margin: 0;
  color: var(--ck-muted);
  font-size: 14px;
  line-height: 1.5;
}

.cookie-banner__link {
  color: var(--ck-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.cookie-banner__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  grid-column: 1 / -1;
}

.cookie-banner__ghost,
.cookie-banner__accept {
  flex: 1 1 auto;
  padding: 11px 18px;
  border-radius: 999px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.2s;
}

.cookie-banner__ghost {
  border: 1px solid var(--ck-line);
  background: transparent;
  color: inherit;
}

.cookie-banner__ghost:hover {
  background: var(--ck-soft);
}

.cookie-banner__ghost[aria-expanded='true'] {
  border-color: var(--ck-accent);
}

.cookie-banner__accept {
  border: 0;
  background: var(--ck-accent);
  color: var(--cg-ink, #121210);
}

.cookie-banner__accept:hover {
  transform: translateY(-1px);
}

.cookie-banner__ghost:focus-visible,
.cookie-banner__accept:focus-visible,
.cookie-banner__link:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ck-fg));
  outline-offset: 2px;
}

.cookie-banner__prefs {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.cookie-banner__prefs[data-open] {
  grid-template-rows: 1fr;
}

.cookie-banner__prefs-inner {
  min-height: 0;
  overflow: hidden;
}

.cookie-banner__list {
  display: grid;
  gap: 0 28px;
  margin: 0 20px;
  padding: 0;
  border-top: 1px solid var(--ck-line);
  list-style: none;
}

.cookie-banner__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--ck-line);
}

.cookie-banner__row-label {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.cookie-banner__row-text {
  margin: 2px 0 0;
  color: var(--ck-muted);
  font-size: 13px;
  line-height: 1.45;
}

.cookie-banner__switch {
  position: relative;
  flex: none;
  width: 44px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ck-off);
  cursor: pointer;
  transition: background 0.25s;
}

.cookie-banner__switch[data-on] {
  background: var(--ck-accent);
}

.cookie-banner__switch:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.cookie-banner__switch:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ck-fg));
  outline-offset: 2px;
}

.cookie-banner__knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.cookie-banner__switch[data-on] .cookie-banner__knob {
  transform: translateX(18px);
}

.cookie-banner__save-row {
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px 20px;
}

.cookie-banner__save-row .cookie-banner__accept {
  flex: 0 0 auto;
}

.cookie-banner__reopen {
  display: grid;
  place-items: center;
  align-self: flex-start;
  width: 46px;
  height: 46px;
  padding: 0;
  border: 1px solid var(--ck-line);
  border-radius: 50%;
  background: var(--ck-bg);
  color: var(--ck-accent);
  box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  pointer-events: auto;
  animation: cookie-banner-pop 0.4s cubic-bezier(0.3, 1.5, 0.5, 1);
  transition: transform 0.2s;
}

.cookie-banner__reopen:hover {
  transform: rotate(-12deg) scale(1.06);
}

.cookie-banner__reopen:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ck-fg));
  outline-offset: 2px;
}

.cookie-banner__reopen svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@keyframes cookie-banner-pop {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
}

@container (min-width: 760px) {
  .cookie-banner__main {
    grid-template-columns: 28px minmax(0, 1fr) auto;
    align-items: center;
    padding: 20px 24px;
  }

  .cookie-banner__buttons {
    grid-column: auto;
    flex-wrap: nowrap;
  }

  .cookie-banner__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0 24px;
  }

  .cookie-banner__save-row {
    padding: 16px 24px 22px;
  }

  .cookie-banner[data-layout='card'] .cookie-banner__main {
    grid-template-columns: 28px minmax(0, 1fr);
  }

  .cookie-banner[data-layout='card'] .cookie-banner__buttons {
    grid-column: 1 / -1;
    flex-wrap: wrap;
  }

  .cookie-banner[data-layout='card'] .cookie-banner__list {
    grid-template-columns: minmax(0, 1fr);
    margin: 0 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cookie-banner__panel,
  .cookie-banner__panel[data-state='out'],
  .cookie-banner__icon,
  .cookie-banner__reopen {
    animation: none;
  }

  .cookie-banner__prefs,
  .cookie-banner__knob {
    transition: none;
  }
}
`;export{e as default};