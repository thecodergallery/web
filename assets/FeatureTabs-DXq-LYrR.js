var e=`.feature-tabs {
  --ft-bg: var(--cg-bg, #0a0a0a);
  --ft-fg: var(--cg-fg, #f5f5f5);
  --ft-muted: var(--cg-muted, #a3a3a3);
  --ft-line: var(--cg-border, #262626);
  --ft-panel: var(--cg-card, #0a0a0a);
  --ft-soft: rgba(255, 255, 255, 0.06);
  container-type: inline-size;
  background: var(--ft-bg);
  color: var(--ft-fg);
}

.feature-tabs[data-theme='light'] {
  --ft-bg: var(--cg-bg, #ffffff);
  --ft-fg: var(--cg-fg, #0a0a0a);
  --ft-muted: var(--cg-muted, #525252);
  --ft-line: var(--cg-border, #e5e5e5);
  --ft-panel: var(--cg-card, #ffffff);
  --ft-soft: rgba(0, 0, 0, 0.05);
}

.feature-tabs__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.feature-tabs__head {
  max-width: 720px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.feature-tabs__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--ft-accent);
}
.feature-tabs__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ft-muted);
}

.feature-tabs__title {
  margin: 18px 0 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.feature-tabs__text {
  max-width: 30em;
  margin: 18px 0 0;
  color: var(--ft-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.feature-tabs__body {
  display: grid;
  gap: clamp(28px, 4cqi, 56px);
}

.feature-tabs__list {
  display: flex;
  flex-direction: column;
}

.feature-tabs__tab {
  display: grid;
  gap: 0;
  padding: 22px 0 0;
  border: 0;
  border-top: 1px solid var(--ft-line);
  background: none;
  color: var(--ft-muted);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: color 0.3s;
}

.feature-tabs__tab:hover,
.feature-tabs__tab[data-active] {
  color: var(--ft-fg);
}

.feature-tabs__tab:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ft-fg));
  outline-offset: 4px;
  border-radius: 4px;
}

.feature-tabs__tab-title {
  display: flex;
  align-items: baseline;
  gap: 14px;
  font-size: clamp(1.125rem, 2cqi, 1.375rem);
  font-weight: 500;
  letter-spacing: -0.015em;
}

.feature-tabs__num {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.62em;
  letter-spacing: 0.06em;
  color: var(--ft-muted);
}

.feature-tabs__tab-text {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.feature-tabs__tab-text span {
  min-height: 0;
  overflow: hidden;
  padding-left: calc(clamp(1.125rem, 2cqi, 1.375rem) * 0.62 * 2.4 + 14px);
  color: var(--ft-muted);
  font-size: 15px;
  line-height: 1.55;
  opacity: 0;
  transition: opacity 0.3s;
}

.feature-tabs__tab[data-active] .feature-tabs__tab-text {
  grid-template-rows: 1fr;
}

.feature-tabs__tab[data-active] .feature-tabs__tab-text span {
  padding-top: 10px;
  opacity: 1;
  transition-delay: 0.1s;
}

.feature-tabs__bar {
  display: block;
  height: 2px;
  margin-top: 22px;
  overflow: hidden;
}

.feature-tabs__fill {
  display: block;
  height: 100%;
  background: var(--ft-accent);
  transform: scaleX(0);
  transform-origin: left;
}

.feature-tabs__tab[data-active] .feature-tabs__fill {
  transform: scaleX(1);
}

.feature-tabs[data-auto] .feature-tabs__tab[data-active] .feature-tabs__fill {
  animation: ft-fill var(--ft-interval) linear forwards;
}

.feature-tabs[data-paused] .feature-tabs__tab[data-active] .feature-tabs__fill {
  animation-play-state: paused;
}

.feature-tabs__screen {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 340px;
  overflow: hidden;
  border: 1px solid var(--ft-line);
  border-radius: 12px;
  background: var(--ft-panel);
}

.feature-tabs__chrome {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 46px;
  padding: 0 18px;
  border-bottom: 1px solid var(--ft-line);
  color: var(--ft-muted);
  font-size: 13px;
}

.feature-tabs__chrome i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ft-line);
}

.feature-tabs__chrome span {
  margin-left: 10px;
}

.feature-tabs__view {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  padding: clamp(22px, 4cqi, 40px);
  animation: ft-in 0.5s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.feature-tabs__img {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.feature-tabs__tasks {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.feature-tabs__tasks li {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--ft-soft);
  font-size: 15px;
  animation: ft-rise 0.45s calc(var(--d) * 90ms) both;
}

.feature-tabs__check {
  position: relative;
  flex: none;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--ft-line);
  border-radius: 6px;
  animation: ft-tick 0.3s calc(var(--d) * 90ms + 500ms) both;
}

.feature-tabs__check::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 2px;
  width: 5px;
  height: 10px;
  border: solid var(--cg-paper, #ffffff);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  animation: ft-pop 0.3s calc(var(--d) * 90ms + 600ms) both;
}

.feature-tabs__chart {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 24px;
}

.feature-tabs__kpi {
  display: flex;
  align-items: baseline;
  gap: 12px;
  color: var(--ft-muted);
  font-size: 14px;
}

.feature-tabs__kpi b {
  color: var(--ft-fg);
  font-size: clamp(2rem, 4cqi, 2.75rem);
  font-weight: 600;
  letter-spacing: -0.04em;
}

.feature-tabs__bars {
  display: flex;
  flex: 1;
  align-items: flex-end;
  gap: 10px;
  min-height: 160px;
  border-bottom: 1px solid var(--ft-line);
}

.feature-tabs__bars i {
  flex: 1;
  height: var(--h);
  border-radius: 6px 6px 0 0;
  background: var(--ft-soft);
  transform-origin: bottom;
  animation: ft-grow 0.7s calc(var(--d) * 70ms) cubic-bezier(0.3, 0.7, 0.2, 1) both;
}

.feature-tabs__bars i:nth-child(6) {
  background: var(--ft-accent);
}

.feature-tabs__chat {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feature-tabs__chat p {
  align-self: flex-start;
  max-width: 78%;
  margin: 0;
  padding: 12px 16px;
  border-radius: 12px 12px 12px 4px;
  background: var(--ft-soft);
  font-size: 15px;
  line-height: 1.45;
  animation: ft-rise 0.45s calc(var(--d) * 110ms) both;
}

.feature-tabs__chat p[data-me] {
  align-self: flex-end;
  border-radius: 12px 12px 4px 12px;
  background: var(--ft-fg);
  color: var(--ft-bg);
}

.feature-tabs__typing {
  display: flex;
  align-self: flex-start;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--ft-soft);
  animation: ft-rise 0.45s calc(var(--d) * 110ms) both;
}

.feature-tabs__typing i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ft-muted);
  animation: ft-dot 1.2s infinite;
}

.feature-tabs__typing i:nth-child(2) {
  animation-delay: 0.15s;
}

.feature-tabs__typing i:nth-child(3) {
  animation-delay: 0.3s;
}

.feature-tabs__code {
  display: grid;
  gap: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(13px, 1.6cqi, 15px);
}

.feature-tabs__code p {
  margin: 0;
  padding: 8px 12px;
  border-left: 2px solid transparent;
  border-radius: 6px;
  animation: ft-rise 0.4s calc(var(--d) * 90ms) both;
}

.feature-tabs__code p[data-indent] {
  margin-left: 28px;
  border-left-color: var(--ft-line);
  border-radius: 0 6px 6px 0;
}

.feature-tabs__code b {
  color: var(--ft-accent);
  font-weight: 600;
}

@container (min-width: 820px) {
  .feature-tabs__body {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    align-items: stretch;
  }
  .feature-tabs__screen {
    min-height: 440px;
  }
}

@keyframes ft-fill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes ft-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@keyframes ft-rise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@keyframes ft-grow {
  from {
    transform: scaleY(0);
  }
}

@keyframes ft-tick {
  to {
    border-color: var(--ft-accent);
    background: var(--ft-accent);
  }
}

@keyframes ft-pop {
  to {
    transform: rotate(45deg) scale(1);
  }
}

@keyframes ft-dot {
  0%,
  60%,
  100% {
    opacity: 0.35;
    transform: none;
  }
  30% {
    opacity: 1;
    transform: translateY(-3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .feature-tabs__view,
  .feature-tabs__tasks li,
  .feature-tabs__chat p,
  .feature-tabs__typing,
  .feature-tabs__code p,
  .feature-tabs__bars i,
  .feature-tabs__typing i {
    animation: none;
  }
  .feature-tabs__check,
  .feature-tabs__check::after {
    animation-duration: 0s;
    animation-delay: 0s;
  }
  .feature-tabs__tab-text,
  .feature-tabs__tab-text span {
    transition: none;
  }
}
`;export{e as default};