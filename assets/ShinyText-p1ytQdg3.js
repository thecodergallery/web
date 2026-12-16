var e=`.shiny-text {
  display: inline-block;
  color: transparent;
  background-image: linear-gradient(
    110deg,
    var(--shiny-base) 0%,
    var(--shiny-base) 40%,
    var(--shiny-shine) 50%,
    var(--shiny-base) 60%,
    var(--shiny-base) 100%
  );
  background-size: 250% 100%;
  background-repeat: no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: shiny-text-sweep var(--shiny-speed, 3s) linear infinite;
}

.shiny-text.is-disabled {
  animation: none;
  background-position: 0 0;
}

@keyframes shiny-text-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .shiny-text {
    animation: none;
  }
}
`;export{e as default};