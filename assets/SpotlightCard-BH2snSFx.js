var e=`.spotlight-card {
  --spot-x: 50%;
  --spot-y: 50%;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border-radius: 20px;
  padding: 28px;
  background: var(--cg-card, #12171d);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

/* soft glow */
.spotlight-card::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    calc(var(--spot-size) / 2) circle at var(--spot-x) var(--spot-y),
    var(--spot-color),
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.4s ease;
}

/* border highlight */
.spotlight-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: radial-gradient(
    calc(var(--spot-size) / 3) circle at var(--spot-x) var(--spot-y),
    var(--spot-color),
    transparent 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.4s ease;
  filter: saturate(2) brightness(1.6);
}

.spotlight-card:hover::before,
.spotlight-card:hover::after {
  opacity: 1;
}
`;export{e as default};