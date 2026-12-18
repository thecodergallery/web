var e=`.typewriter {
  white-space: pre-wrap;
}

/* visible to screen readers only */
.typewriter__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.typewriter__caret {
  display: inline-block;
  margin-left: 0.06em;
  vertical-align: baseline;
  background: currentColor;
  animation: typewriter-blink 1.05s steps(1) infinite;
}

/* solid while letters are moving, blinking while it waits */
.typewriter__caret[data-typing] {
  animation: none;
}

.typewriter__caret--bar {
  width: 0.08em;
  height: 0.9em;
  transform: translateY(0.1em);
}

.typewriter__caret--block {
  width: 0.55em;
  height: 0.9em;
  transform: translateY(0.1em);
  opacity: 0.85;
}

.typewriter__caret--underscore {
  width: 0.55em;
  height: 0.08em;
}

@keyframes typewriter-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typewriter__caret {
    animation: none;
  }
}
`;export{e as default};