var e=`.feature-tabs {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--ft-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.feature-tabs[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
}
.feature-tabs * {
  box-sizing: border-box;
}
.feature-tabs :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.feature-tabs :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.feature-tabs :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.feature-tabs__inner {
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.feature-tabs h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.feature-tabs header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.feature-tabs__eyebrow,
.feature-tabs .fs-imprint,
.feature-tabs header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
  margin-bottom: 20px;
}
.feature-tabs__eyebrow:before,
.feature-tabs .fs-imprint:before,
.feature-tabs header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.feature-tabs {
  --ft-soft: var(--soft);
  --ft-line: var(--line);
  --ft-muted: var(--muted);
  --ft-fg: var(--ink);
  --ft-bg: var(--paper);
  --ft-panel: var(--soft);
}
.feature-tabs__list {
  display: flex;
  gap: 8px;
  margin: 36px 0 22px;
}
.feature-tabs .feature-tabs__tab {
  position: relative;
  flex: 1;
  text-align: left;
  padding: 14px;
  background: var(--soft);
  font-size: 15px;
  font-weight: 600;
}
.feature-tabs .feature-tabs__tab[data-active] {
  background: var(--ink);
  color: var(--paper);
}
.feature-tabs__num {
  display: block;
  font: 12px monospace;
  margin-bottom: 10px;
}
.feature-tabs__num:empty {
  display: none;
}
.feature-tabs__bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
}
.feature-tabs__fill {
  display: block;
  height: 100%;
  transform-origin: left;
}
.feature-tabs__tab[data-active] .feature-tabs__fill {
  background: var(--a);
}
.feature-tabs[data-auto] [data-active] .feature-tabs__fill {
  animation: ft-fill var(--ft-interval) linear forwards;
}
.feature-tabs[data-paused] [data-active] .feature-tabs__fill {
  animation-play-state: paused;
}
.feature-tabs__screen {
  display: grid;
  grid-template-columns: 36% 1fr;
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
}
.feature-tabs__chrome {
  grid-column: 1/-1;
  display: flex;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid var(--line);
  font-size: 13px;
  padding: 14px 20px;
}
.feature-tabs__chrome i {
  width: 9px;
  height: 9px;
  background: var(--line);
  border-radius: 50%;
}
.feature-tabs__chrome span {
  margin-left: 10px;
}
.feature-tabs .feature-tabs__detail {
  align-self: center;
  padding: 3cqw;
  font-size: clamp(20px, 2.4cqw, 32px);
  letter-spacing: -0.035em;
  line-height: 1.24;
  font-weight: 550;
}
.feature-tabs__view {
  display: grid;
  place-items: center;
  padding: 3cqw;
  min-height: 310px;
  animation: ft-in 0.4s both;
}
.feature-tabs__chrome + .feature-tabs__view {
  grid-column: 1/-1;
}
.feature-tabs__img {
  width: 100%;
  max-height: 350px;
  object-fit: contain;
}
@container (max-width:650px) {
  .feature-tabs__list {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .feature-tabs .feature-tabs__tab {
    font-size: 13px;
    padding: 10px;
  }
  .feature-tabs__screen {
    display: block;
  }
  .feature-tabs .feature-tabs__detail {
    padding: 20px;
  }
  .feature-tabs__view {
    padding: 16px;
    min-height: 240px;
  }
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
  border: solid var(--cg-ink, #121210);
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
  border-radius: 18px 18px 18px 6px;
  background: var(--ft-soft);
  font-size: 15px;
  line-height: 1.45;
  animation: ft-rise 0.45s calc(var(--d) * 110ms) both;
}

.feature-tabs__chat p[data-me] {
  align-self: flex-end;
  border-radius: 18px 18px 6px 18px;
  background: var(--ft-accent);
  color: var(--cg-ink, #121210);
}

.feature-tabs__typing {
  display: flex;
  align-self: flex-start;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 18px;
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