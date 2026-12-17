var e=`.rotating-text {
  position: relative;
  display: inline-flex;
  vertical-align: bottom;
  overflow: hidden;
  padding-bottom: 0.08em;
  transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.rotating-text__measure {
  position: absolute;
  visibility: hidden;
  white-space: pre;
  pointer-events: none;
}

.rotating-text__word {
  display: inline-flex;
  white-space: pre;
}

.rotating-text__char {
  display: inline-block;
  animation: rotating-text-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes rotating-text-in {
  from {
    transform: translateY(110%);
    opacity: 0;
    filter: blur(6px);
  }
  to {
    transform: none;
    opacity: 1;
    filter: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rotating-text__char {
    animation: none;
  }
}
`;export{e as default};