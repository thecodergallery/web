var e=`.sign-in-panel {
  --si-bg: var(--cg-bg, #121210);
  --si-fg: var(--cg-fg, #ece8df);
  --si-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --si-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --si-card: var(--cg-card, #1b1b18);
  --si-field: var(--cg-ink, #121210);
  --si-bad: #e0876a;
  container-type: inline-size;
  background: var(--si-bg);
  color: var(--si-fg);
}

.sign-in-panel[data-theme='light'] {
  --si-bg: var(--cg-bg, #ece9ff);
  --si-fg: var(--cg-fg, #211d3a);
  --si-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --si-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --si-card: var(--cg-card, #ffffff);
  --si-field: #f4f1ea;
  --si-bad: #b5482a;
}

.sign-in-panel__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(40px, 7cqi, 96px) clamp(16px, 4cqi, 48px);
}

.sign-in-panel__card {
  display: grid;
  border: 1px solid var(--si-line);
  border-radius: 32px;
  background: var(--si-card);
  overflow: hidden;
}

.sign-in-panel__art {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  min-height: 240px;
  padding: clamp(24px, 4cqi, 44px);
  background: var(--si-accent);
  color: var(--cg-ink, #121210);
  overflow: hidden;
}

.sign-in-panel__brand {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.sign-in-panel__brand i {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: var(--cg-ink, #121210);
}

.sign-in-panel__shape {
  position: absolute;
  border-radius: 50%;
  background: var(--cg-ink, #121210);
  opacity: 0.08;
  animation: sign-in-panel-float 14s ease-in-out infinite alternate;
}

.sign-in-panel__shape[data-n='1'] {
  width: 70%;
  aspect-ratio: 1;
  right: -24%;
  top: -18%;
}

.sign-in-panel__shape[data-n='2'] {
  width: 36%;
  aspect-ratio: 1;
  right: 18%;
  top: 34%;
  opacity: 0.1;
  animation-duration: 10s;
  animation-direction: alternate-reverse;
}

@keyframes sign-in-panel-float {
  to {
    transform: translate(-6%, 8%) scale(1.06);
  }
}

.sign-in-panel__quote {
  position: relative;
  z-index: 1;
  margin: 0;
  animation: sign-in-panel-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sign-in-panel__quote-text {
  margin: 0;
  font-size: clamp(1.25rem, 2.6cqi, 1.9rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.sign-in-panel__quote-by {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 18px;
  font-size: 14px;
}

.sign-in-panel__quote-by span {
  opacity: 0.7;
}

.sign-in-panel__dots {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 6px;
}

.sign-in-panel__dots i {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--cg-ink, #121210);
  opacity: 0.25;
  transition:
    width 0.4s,
    opacity 0.4s;
}

.sign-in-panel__dots i[data-on] {
  width: 22px;
  opacity: 0.9;
}

.sign-in-panel__panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  padding: clamp(24px, 5cqi, 56px);
}

.sign-in-panel__switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border: 1px solid var(--si-line);
  border-radius: 999px;
}

.sign-in-panel__thumb {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc(50% - 4px);
  border-radius: 999px;
  background: var(--si-fg);
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sign-in-panel__switch[data-mode='signup'] .sign-in-panel__thumb {
  transform: translateX(100%);
}

.sign-in-panel__tab {
  position: relative;
  z-index: 1;
  padding: 10px 12px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--si-muted);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s;
}

.sign-in-panel__tab[aria-pressed='true'] {
  color: var(--si-bg);
}

.sign-in-panel__title {
  margin: 0;
  font-size: clamp(1.8rem, 3.6cqi, 2.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.04em;
  animation: sign-in-panel-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes sign-in-panel-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.sign-in-panel__providers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
}

.sign-in-panel__provider {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid var(--si-line);
  border-radius: 14px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 0.2s,
    transform 0.2s;
}

.sign-in-panel__provider:hover {
  border-color: var(--si-fg);
  transform: translateY(-1px);
}

.sign-in-panel__provider svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sign-in-panel__provider-letter {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--si-fg);
  color: var(--si-card);
  font-size: 12px;
  font-weight: 700;
}

.sign-in-panel__or {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--si-muted);
  font-size: 13px;
}

.sign-in-panel__or::before,
.sign-in-panel__or::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--si-line);
}

.sign-in-panel__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sign-in-panel__collapse {
  display: grid;
  grid-template-rows: 0fr;
  margin-bottom: -14px;
  opacity: 0;
  transition:
    grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    margin-bottom 0.4s,
    opacity 0.3s;
}

.sign-in-panel__collapse[data-open] {
  grid-template-rows: 1fr;
  margin-bottom: 0;
  opacity: 1;
}

.sign-in-panel__collapse-inner {
  min-height: 0;
  overflow: hidden;
}

.sign-in-panel__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sign-in-panel__label-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.sign-in-panel__label {
  font-size: 14px;
  font-weight: 500;
}

.sign-in-panel__forgot,
.sign-in-panel__fine-link {
  color: var(--si-muted);
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.sign-in-panel__forgot:hover,
.sign-in-panel__fine-link:hover {
  color: var(--si-fg);
}

.sign-in-panel__password {
  position: relative;
  display: flex;
}

.sign-in-panel__input {
  width: 100%;
  padding: 13px 16px;
  border: 1px solid var(--si-line);
  border-radius: 14px;
  background: var(--si-field);
  color: inherit;
  font: inherit;
  font-size: 16px;
  outline: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.sign-in-panel__input::placeholder {
  color: var(--si-muted);
}

.sign-in-panel__input:focus {
  border-color: var(--si-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--si-accent) 28%, transparent);
}

.sign-in-panel__password .sign-in-panel__input {
  padding-right: 50px;
}

.sign-in-panel__eye {
  position: absolute;
  top: 50%;
  right: 8px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--si-muted);
  cursor: pointer;
  transform: translateY(-50%);
}

.sign-in-panel__eye:hover {
  color: var(--si-fg);
}

.sign-in-panel__eye svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sign-in-panel__error {
  min-height: 0;
  margin: -4px 0 0;
  color: var(--si-bad);
  font-size: 14px;
}

.sign-in-panel__error:empty {
  display: none;
}

.sign-in-panel__error[data-on] {
  animation: sign-in-panel-in 0.3s;
}

.sign-in-panel__submit {
  display: grid;
  place-items: center;
  height: 50px;
  margin-top: 4px;
  border: 0;
  border-radius: 14px;
  background: var(--si-accent);
  color: var(--cg-ink, #121210);
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.sign-in-panel__submit:hover {
  transform: translateY(-1px);
}

.sign-in-panel__submit[data-sending] {
  cursor: progress;
}

.sign-in-panel__submit:focus-visible,
.sign-in-panel__provider:focus-visible,
.sign-in-panel__tab:focus-visible,
.sign-in-panel__eye:focus-visible {
  outline: 2px solid var(--si-fg);
  outline-offset: 2px;
}

.sign-in-panel__spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(18, 18, 16, 0.25);
  border-top-color: var(--cg-ink, #121210);
  border-radius: 50%;
  animation: sign-in-panel-spin 0.7s linear infinite;
}

@keyframes sign-in-panel-spin {
  to {
    transform: rotate(360deg);
  }
}

.sign-in-panel__fine {
  margin: 0;
  color: var(--si-muted);
  font-size: 13px;
  text-align: center;
}

.sign-in-panel__done {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.sign-in-panel__done-icon {
  width: 56px;
  height: 56px;
  fill: none;
  stroke: var(--si-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sign-in-panel__done-icon circle {
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  animation: sign-in-panel-draw 0.6s 0.1s forwards;
}

.sign-in-panel__done-icon path {
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: sign-in-panel-draw 0.35s 0.6s forwards;
}

@keyframes sign-in-panel-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.sign-in-panel__sub {
  max-width: 24em;
  margin: 0;
  color: var(--si-muted);
  font-size: 16px;
  line-height: 1.5;
}

.sign-in-panel__text-button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--si-accent);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

@container (min-width: 780px) {
  .sign-in-panel__card {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    min-height: 600px;
  }

  .sign-in-panel__art {
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sign-in-panel__shape,
  .sign-in-panel__quote,
  .sign-in-panel__title,
  .sign-in-panel__error[data-on] {
    animation: none;
  }

  .sign-in-panel__thumb,
  .sign-in-panel__collapse {
    transition: none;
  }

  .sign-in-panel__done-icon circle,
  .sign-in-panel__done-icon path {
    animation: none;
    stroke-dashoffset: 0;
  }
}

.sign-in-panel[data-theme='light'] {--si-field: #f7f6fc; background-image: var(--cg-decoration, linear-gradient(120deg,#ffebfa,transparent));}
.sign-in-panel[data-theme='light'] > div > div {box-shadow: 0 24px 75px -26px #3c279550;}
`;export{e as default};