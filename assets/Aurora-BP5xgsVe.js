var e=`.aurora {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.aurora__layer {
  position: absolute;
  inset: -20%;
  z-index: -1;
  filter: blur(var(--aurora-blur, 80px));
  opacity: var(--aurora-opacity, 0.65);
  pointer-events: none;
}

.aurora__blob {
  position: absolute;
  width: 55%;
  aspect-ratio: 1;
  border-radius: 50%;
  mix-blend-mode: screen;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

.aurora__blob--1 {
  top: 5%;
  left: 5%;
  animation-name: aurora-drift-1;
}

.aurora__blob--2 {
  top: 15%;
  right: 0%;
  animation-name: aurora-drift-2;
}

.aurora__blob--3 {
  bottom: 0%;
  left: 25%;
  animation-name: aurora-drift-3;
}

.aurora__content {
  position: relative;
  height: 100%;
}

@keyframes aurora-drift-1 {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(25%, 15%) scale(1.15); }
  100% { transform: translate(10%, 30%) scale(0.9); }
}

@keyframes aurora-drift-2 {
  0% { transform: translate(0, 0) scale(1.1); }
  50% { transform: translate(-30%, 10%) scale(0.9); }
  100% { transform: translate(-10%, 25%) scale(1.2); }
}

@keyframes aurora-drift-3 {
  0% { transform: translate(0, 0) scale(0.95); }
  50% { transform: translate(20%, -25%) scale(1.2); }
  100% { transform: translate(-20%, -10%) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .aurora__blob {
    animation: none;
  }
}
`;export{e as default};