var e=`.newsletter-signup {
  --nl-bg: var(--cg-bg, #121210);
  --nl-fg: var(--cg-fg, #ece8df);
  --nl-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --nl-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --nl-card: var(--cg-card, #1b1b18);
  --nl-field: var(--cg-ink, #121210);
  --nl-bad: #e0876a;
  container-type: inline-size;
  background: var(--nl-bg);
  color: var(--nl-fg);
}

.newsletter-signup[data-theme='light'] {
  --nl-bg: var(--cg-bg, #ffe3b7);
  --nl-fg: var(--cg-fg, #4b301f);
  --nl-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --nl-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --nl-card: var(--cg-card, #ffffff);
  --nl-field: #f4f1ea;
  --nl-bad: #b5482a;
}

.newsletter-signup__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.newsletter-signup__card {
  display: grid;
  gap: clamp(32px, 5cqi, 64px);
  padding: clamp(24px, 5cqi, 64px);
  border: 1px solid var(--nl-line);
  border-radius: 32px;
  background: var(--nl-card);
}

.newsletter-signup__main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  min-width: 0;
}

.newsletter-signup__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--nl-muted);
}

.newsletter-signup__title {
  max-width: 11em;
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.newsletter-signup__text {
  max-width: 28em;
  margin: 0;
  color: var(--nl-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.newsletter-signup__form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 480px;
  margin-top: 8px;
}

.newsletter-signup__field {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border: 1px solid var(--nl-line);
  border-radius: 999px;
  background: var(--nl-field);
  transition: border-color 0.2s;
}

.newsletter-signup__field:focus-within {
  outline: 2px solid var(--cg-focus,var(--nl-fg));
  outline-offset: 2px;
  border-color: var(--cg-focus,var(--nl-fg));
}

.newsletter-signup__field[data-bad] {
  border-color: var(--nl-bad);
}

.newsletter-signup__field[data-shake='a'] {
  animation: newsletter-signup-shake-a 0.4s;
}

.newsletter-signup__field[data-shake='b'] {
  animation: newsletter-signup-shake-b 0.4s;
}

@keyframes newsletter-signup-shake-a {
  20%,
  60% {
    transform: translateX(-6px);
  }
  40%,
  80% {
    transform: translateX(6px);
  }
}

@keyframes newsletter-signup-shake-b {
  20%,
  60% {
    transform: translateX(-6px);
  }
  40%,
  80% {
    transform: translateX(6px);
  }
}

.newsletter-signup__input {
  flex: 1;
  min-width: 0;
  padding: 10px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 16px;
  outline: none;
}

.newsletter-signup__input:focus,
.newsletter-signup__input:focus-visible {
  outline: none;
}

.newsletter-signup__input::placeholder {
  color: var(--nl-muted);
}

.newsletter-signup__button {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 8px;
  padding: 12px 18px 12px 20px;
  border: 0;
  border-radius: 999px;
  background: var(--nl-accent);
  color: var(--cg-ink, #121210);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s;
}

.newsletter-signup__button:hover {
  transform: translateY(-1px);
}

.newsletter-signup__button:focus-visible {
  outline: 2px solid var(--nl-fg);
  outline-offset: 3px;
}

.newsletter-signup__plane {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s;
}

.newsletter-signup__button:hover .newsletter-signup__plane {
  transform: translate(2px, -2px) rotate(-8deg);
}

.newsletter-signup__button[data-sending] {
  cursor: progress;
}

.newsletter-signup__button[data-sending] .newsletter-signup__plane {
  animation: newsletter-signup-fly 1s cubic-bezier(0.5, 0, 0.75, 0) infinite;
}

@keyframes newsletter-signup-fly {
  0% {
    transform: none;
    opacity: 1;
  }
  60% {
    transform: translate(26px, -26px) rotate(-12deg);
    opacity: 0;
  }
  61% {
    transform: translate(-22px, 22px);
    opacity: 0;
  }
  100% {
    transform: none;
    opacity: 1;
  }
}

.newsletter-signup__note {
  margin: 0 0 0 18px;
  color: var(--nl-muted);
  font-size: 13px;
}

.newsletter-signup__note[data-bad] {
  color: var(--nl-bad);
}

.newsletter-signup__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.newsletter-signup__done {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  max-width: 480px;
  margin-top: 8px;
  padding: 16px 18px;
  border: 1px solid var(--nl-line);
  border-radius: 22px;
  animation: newsletter-signup-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes newsletter-signup-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.newsletter-signup__done-icon {
  flex: none;
  width: 44px;
  height: 44px;
  fill: none;
  stroke: var(--nl-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.newsletter-signup__done-icon circle {
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  animation: newsletter-signup-draw 0.6s 0.1s forwards;
}

.newsletter-signup__done-icon path {
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: newsletter-signup-draw 0.35s 0.6s forwards;
}

@keyframes newsletter-signup-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.newsletter-signup__done-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.newsletter-signup__done-text {
  margin: 4px 0 0;
  color: var(--nl-muted);
  font-size: 14px;
  line-height: 1.5;
}

.newsletter-signup__proof {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
  color: var(--nl-muted);
  font-size: 14px;
}

.newsletter-signup__proof strong {
  color: var(--nl-fg);
  font-weight: 600;
}

.newsletter-signup__faces {
  display: flex;
}

.newsletter-signup__faces i {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin-left: -8px;
  border: 2px solid var(--nl-card);
  border-radius: 50%;
  color: var(--cg-ink, #121210);
  font-size: 10px;
  font-style: normal;
  font-weight: 700;
}

.newsletter-signup__faces i:first-child {
  margin-left: 0;
}

.newsletter-signup__issues {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.newsletter-signup__issues-label {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--nl-muted);
}

.newsletter-signup__list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.newsletter-signup__issue {
  border-top: 1px solid var(--nl-line);
}

.newsletter-signup__issue:last-child {
  border-bottom: 1px solid var(--nl-line);
}

.newsletter-signup__issue-link {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 6px 16px;
  padding: 18px 4px;
  color: inherit;
  text-decoration: none;
}

.newsletter-signup__issue-meta {
  display: flex;
  gap: 12px;
  grid-column: 1 / -1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--nl-muted);
}

.newsletter-signup__issue-title {
  font-size: 17px;
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.newsletter-signup__issue-arrow {
  align-self: center;
  color: var(--nl-accent);
  opacity: 0;
  transform: translateX(-8px);
  transition:
    opacity 0.25s,
    transform 0.25s;
}

.newsletter-signup__issue-link:hover .newsletter-signup__issue-arrow,
.newsletter-signup__issue-link:focus-visible .newsletter-signup__issue-arrow {
  opacity: 1;
  transform: none;
}

@container (min-width: 720px) {
  .newsletter-signup__card {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    align-items: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .newsletter-signup__field[data-shake],
  .newsletter-signup__done,
  .newsletter-signup__button[data-sending] .newsletter-signup__plane {
    animation: none;
  }

  .newsletter-signup__done-icon circle,
  .newsletter-signup__done-icon path {
    animation: none;
    stroke-dashoffset: 0;
  }
}

.newsletter-signup[data-theme='light'] {--nl-card: var(--cg-card, #fffaf1); --nl-field: #fff;}
.newsletter-signup h2 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}
.newsletter-signup[data-theme='light'] > div > div {border: 2px solid var(--nl-fg); border-radius: 8px; box-shadow: 7px 7px var(--nl-fg);}
`;export{e as default};